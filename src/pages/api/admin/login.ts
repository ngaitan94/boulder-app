import type { APIRoute } from 'astro';
import {
  adminSessionCookieValue,
  getAdminSecret,
  timingSafeEqualString,
} from '@/lib/security';

export const POST: APIRoute = async ({ request, cookies }) => {
  let body: { token?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'JSON inválido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const submitted = typeof body.token === 'string' ? body.token : '';
  let secret: string;
  try {
    secret = getAdminSecret();
  } catch {
    return new Response(JSON.stringify({ error: 'Servicio no configurado' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!timingSafeEqualString(submitted, secret)) {
    return new Response(JSON.stringify({ error: 'Token inválido' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  cookies.set('admin_session', adminSessionCookieValue(secret), {
    path: '/',
    httpOnly: true,
    sameSite: 'strict',
    secure: import.meta.env.PROD,
    maxAge: 60 * 60 * 8,
  });
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
