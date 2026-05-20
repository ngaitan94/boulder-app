import { d as listBookingsForDate } from '../../../chunks/service_CaaFITO5.mjs';
import { d as isValidDateParam } from '../../../chunks/security_7hRV8B7-.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ url }) => {
  const date = url.searchParams.get("date") ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  if (!isValidDateParam(date)) {
    return new Response(JSON.stringify({ error: "date inválida" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  return new Response(JSON.stringify({ bookings: await listBookingsForDate(date) }), {
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
