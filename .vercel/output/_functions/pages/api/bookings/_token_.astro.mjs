import { c as cancelBooking, B as BookingError, g as getBookingByToken } from '../../../chunks/service_CaaFITO5.mjs';
import { i as isValidAccessToken } from '../../../chunks/security_7hRV8B7-.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ params }) => {
  const token = params.token ?? "";
  if (!isValidAccessToken(token)) {
    return new Response(JSON.stringify({ error: "Código inválido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  const data = await getBookingByToken(token);
  if (!data) {
    return new Response(JSON.stringify({ error: "No encontrada" }), {
      status: 404,
      headers: { "Content-Type": "application/json" }
    });
  }
  return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
};
const DELETE = async ({ params }) => {
  const token = params.token ?? "";
  if (!isValidAccessToken(token)) {
    return new Response(JSON.stringify({ error: "Código inválido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    await cancelBooking(token, "user");
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (e) {
    if (e instanceof BookingError) {
      return new Response(JSON.stringify({ error: e.message }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({ error: "Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
