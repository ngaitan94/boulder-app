import { b as listAvailableSlots } from '../../chunks/service_CaaFITO5.mjs';
import { e as isValidUuid, d as isValidDateParam } from '../../chunks/security_7hRV8B7-.mjs';
export { renderers } from '../../renderers.mjs';

const GET = async ({ url }) => {
  const activityId = url.searchParams.get("activity_id");
  const date = url.searchParams.get("date") ?? void 0;
  if (!activityId || !isValidUuid(activityId)) {
    return new Response(JSON.stringify({ error: "activity_id inválido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  if (date && !isValidDateParam(date)) {
    return new Response(JSON.stringify({ error: "date inválida" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
  const slots = await listAvailableSlots(activityId, date);
  return new Response(JSON.stringify({ slots }), {
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
