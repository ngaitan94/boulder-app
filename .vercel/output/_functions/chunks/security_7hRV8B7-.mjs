import { timingSafeEqual, createHmac } from 'node:crypto';

const ACCESS_TOKEN_RE = /^[a-f0-9]{48}$/i;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_JSON_BYTES = 32768;
const rateBuckets = /* @__PURE__ */ new Map();
function getAdminSecret() {
  {
    throw new Error("ADMIN_TOKEN must be set to a strong secret in production");
  }
}
function adminSessionCookieValue(secret) {
  return createHmac("sha256", secret).update("boulder-admin-session-v1").digest("hex");
}
function verifyAdminSession(cookie, secret) {
  if (!cookie) return false;
  const expected = adminSessionCookieValue(secret);
  return timingSafeEqualString(cookie, expected);
}
function timingSafeEqualString(a, b) {
  try {
    const left = Buffer.from(a, "utf8");
    const right = Buffer.from(b, "utf8");
    if (left.length !== right.length) return false;
    return timingSafeEqual(left, right);
  } catch {
    return false;
  }
}
function isValidAccessToken(token) {
  return ACCESS_TOKEN_RE.test(token);
}
function isValidUuid(value) {
  return UUID_RE.test(value);
}
function isValidDateParam(value) {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}
function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}
function checkRateLimit(key, limit, windowMs) {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  if (bucket.count >= limit) {
    return { ok: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1e3) };
  }
  bucket.count += 1;
  return { ok: true };
}
function rejectOversizedJson(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_JSON_BYTES) {
    return new Response(JSON.stringify({ error: "Cuerpo demasiado grande" }), {
      status: 413,
      headers: { "Content-Type": "application/json" }
    });
  }
  return null;
}
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
};

export { SECURITY_HEADERS as S, adminSessionCookieValue as a, clientIp as b, checkRateLimit as c, isValidDateParam as d, isValidUuid as e, getAdminSecret as g, isValidAccessToken as i, rejectOversizedJson as r, timingSafeEqualString as t, verifyAdminSession as v };
