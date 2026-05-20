import { createHmac, timingSafeEqual } from 'node:crypto';

export const ACCESS_TOKEN_RE = /^[a-f0-9]{48}$/i;
export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const MAX_JSON_BYTES = 32_768;
export const DEFAULT_ADMIN_TOKEN = 'dev-admin-change-me';

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function getAdminSecret(): string {
  const token = import.meta.env.ADMIN_TOKEN || DEFAULT_ADMIN_TOKEN;
  if (import.meta.env.PROD && (!import.meta.env.ADMIN_TOKEN || token === DEFAULT_ADMIN_TOKEN)) {
    throw new Error('ADMIN_TOKEN must be set to a strong secret in production');
  }
  return token;
}

export function adminSessionCookieValue(secret: string): string {
  return createHmac('sha256', secret).update('boulder-admin-session-v1').digest('hex');
}

export function verifyAdminSession(cookie: string | undefined, secret: string): boolean {
  if (!cookie) return false;
  const expected = adminSessionCookieValue(secret);
  return timingSafeEqualString(cookie, expected);
}

export function timingSafeEqualString(a: string, b: string): boolean {
  try {
    const left = Buffer.from(a, 'utf8');
    const right = Buffer.from(b, 'utf8');
    if (left.length !== right.length) return false;
    return timingSafeEqual(left, right);
  } catch {
    return false;
  }
}

export function isValidAccessToken(token: string): boolean {
  return ACCESS_TOKEN_RE.test(token);
}

export function isValidUuid(value: string): boolean {
  return UUID_RE.test(value);
}

export function isValidDateParam(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip') || 'unknown';
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  if (bucket.count >= limit) {
    return { ok: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  bucket.count += 1;
  return { ok: true };
}

export function rejectOversizedJson(request: Request): Response | null {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_JSON_BYTES) {
    return new Response(JSON.stringify({ error: 'Cuerpo demasiado grande' }), {
      status: 413,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return null;
}

export const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};
