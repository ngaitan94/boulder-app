import { defineMiddleware } from 'astro:middleware';
import {
  checkRateLimit,
  clientIp,
  getAdminSecret,
  rejectOversizedJson,
  SECURITY_HEADERS,
  verifyAdminSession,
} from '@/lib/security';

const ADMIN_COOKIE = 'admin_session';

export const onRequest = defineMiddleware(async (context, next) => {
  const path = context.url.pathname;
  const method = context.request.method;

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    const tooLarge = rejectOversizedJson(context.request);
    if (tooLarge) return tooLarge;
  }

  const isAdminApi = path.startsWith('/api/admin') && path !== '/api/admin/login';
  const isAdminPage = path.startsWith('/admin') && path !== '/admin/login';

  if (isAdminApi || isAdminPage) {
    let secret: string;
    try {
      secret = getAdminSecret();
    } catch {
      return new Response('Configuración de administración incompleta', { status: 503 });
    }
    const cookie = context.cookies.get(ADMIN_COOKIE)?.value;
    if (!verifyAdminSession(cookie, secret)) {
      if (isAdminApi) {
        return new Response(JSON.stringify({ error: 'No autorizado' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return context.redirect('/admin/login');
    }
  }

  if (path === '/api/admin/login' && method === 'POST') {
    const ip = clientIp(context.request);
    const limited = checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000);
    if (!limited.ok) {
      return new Response(JSON.stringify({ error: 'Demasiados intentos. Espera un momento.' }), {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(limited.retryAfterSec),
        },
      });
    }
  }

  if (path === '/api/bookings' && method === 'POST') {
    const ip = clientIp(context.request);
    const limited = checkRateLimit(`booking-create:${ip}`, 20, 60 * 60 * 1000);
    if (!limited.ok) {
      return new Response(JSON.stringify({ error: 'Demasiadas reservas desde esta IP.' }), {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(limited.retryAfterSec),
        },
      });
    }
  }

  const response = await next();
  for (const [header, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(header, value);
  }
  return response;
});
