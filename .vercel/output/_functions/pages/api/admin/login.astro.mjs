import { g as getAdminSecret, t as timingSafeEqualString, a as adminSessionCookieValue } from '../../../chunks/security_7hRV8B7-.mjs';
export { renderers } from '../../../renderers.mjs';

const POST = async ({ request, cookies }) => {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "JSON inválido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  const submitted = typeof body.token === "string" ? body.token : "";
  let secret;
  try {
    secret = getAdminSecret();
  } catch {
    return new Response(JSON.stringify({ error: "Servicio no configurado" }), {
      status: 503,
      headers: { "Content-Type": "application/json" }
    });
  }
  if (!timingSafeEqualString(submitted, secret)) {
    return new Response(JSON.stringify({ error: "Token inválido" }), {
      status: 401,
      headers: { "Content-Type": "application/json" }
    });
  }
  cookies.set("admin_session", adminSessionCookieValue(secret), {
    path: "/",
    httpOnly: true,
    sameSite: "strict",
    secure: true,
    maxAge: 60 * 60 * 8
  });
  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
