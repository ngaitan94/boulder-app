import { d as defineMiddleware, s as sequence } from './chunks/index_D7OmKd7A.mjs';
import { r as rejectOversizedJson, g as getAdminSecret, v as verifyAdminSession, b as clientIp, c as checkRateLimit, S as SECURITY_HEADERS } from './chunks/security_7hRV8B7-.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_hOhqkcD_.mjs';
import 'piccolore';
import './chunks/astro/server_B6tyLVbl.mjs';
import 'clsx';

const ADMIN_COOKIE = "admin_session";
const onRequest$1 = defineMiddleware(async (context, next) => {
  const path = context.url.pathname;
  const method = context.request.method;
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    const tooLarge = rejectOversizedJson(context.request);
    if (tooLarge) return tooLarge;
  }
  const isAdminApi = path.startsWith("/api/admin") && path !== "/api/admin/login";
  const isAdminPage = path.startsWith("/admin") && path !== "/admin/login";
  if (isAdminApi || isAdminPage) {
    let secret;
    try {
      secret = getAdminSecret();
    } catch {
      return new Response("Configuración de administración incompleta", { status: 503 });
    }
    const cookie = context.cookies.get(ADMIN_COOKIE)?.value;
    if (!verifyAdminSession(cookie, secret)) {
      if (isAdminApi) {
        return new Response(JSON.stringify({ error: "No autorizado" }), {
          status: 401,
          headers: { "Content-Type": "application/json" }
        });
      }
      return context.redirect("/admin/login");
    }
  }
  if (path === "/api/admin/login" && method === "POST") {
    const ip = clientIp(context.request);
    const limited = checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1e3);
    if (!limited.ok) {
      return new Response(JSON.stringify({ error: "Demasiados intentos. Espera un momento." }), {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(limited.retryAfterSec)
        }
      });
    }
  }
  if (path === "/api/bookings" && method === "POST") {
    const ip = clientIp(context.request);
    const limited = checkRateLimit(`booking-create:${ip}`, 20, 60 * 60 * 1e3);
    if (!limited.ok) {
      return new Response(JSON.stringify({ error: "Demasiadas reservas desde esta IP." }), {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(limited.retryAfterSec)
        }
      });
    }
  }
  const response = await next();
  for (const [header, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(header, value);
  }
  return response;
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
