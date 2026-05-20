import { a3 as createComponent, ae as renderComponent, am as renderTemplate, a2 as createAstro, l as Fragment, ab as maybeRenderHead } from '../../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$BookingLayout } from '../../chunks/BookingLayout_jYNctaEi.mjs';
import { $ as $$Button } from '../../chunks/Button_DexIbCRH.mjs';
import { g as getBookingByToken } from '../../chunks/service_CaaFITO5.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Confirmacion = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Confirmacion;
  const token = Astro2.url.searchParams.get("token") ?? "";
  const raw = token ? await getBookingByToken(token) : null;
  const data = raw;
  return renderTemplate`${renderComponent($$result, "BookingLayout", $$BookingLayout, { "title": "Reserva confirmada", "description": "Confirmaci\xF3n de reserva" }, { "default": async ($$result2) => renderTemplate`${data ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate` ${maybeRenderHead()}<div class="booking-msg success"> <h1>¡Reserva confirmada!</h1> <p>Guarda el código de abajo. Lo necesitarás para consultar o cancelar tu reserva en cualquier momento.</p> </div> <div class="booking-card booking-detail"> <h2>Detalle de la reserva</h2> <p><strong>Actividad:</strong> ${data.slot?.activity_name}</p> <p><strong>Fecha:</strong> ${new Date(data.slot?.starts_at).toLocaleString("es-CL", { dateStyle: "full", timeStyle: "short" })}</p> <p><strong>Contacto:</strong> ${data.booking.contact_name} · ${data.booking.contact_email}</p> ${data.participants?.length > 0 && renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": async ($$result4) => renderTemplate` <h3>Participantes</h3> <ul> ${data.participants.map((p) => renderTemplate`<li>${p.full_name}</li>`)} </ul> ` })}`} <p><strong>Código de reserva</strong></p> <code>${token}</code> <div class="actions"> ${renderComponent($$result3, "Button", $$Button, { "href": `/mis-reservas?token=${encodeURIComponent(token)}` }, { "default": async ($$result4) => renderTemplate`Ver en Mis reservas` })} ${renderComponent($$result3, "Button", $$Button, { "href": "/reservar", "variant": "outline" }, { "default": async ($$result4) => renderTemplate`Nueva reserva` })} </div> </div> ` })}` : renderTemplate`<div class="booking-msg error"> <h1>Reserva no encontrada</h1> <p>El enlace no es válido o la reserva ya no existe. Comprueba el código o haz una nueva reserva.</p> <div class="actions"> ${renderComponent($$result2, "Button", $$Button, { "href": "/reservar" }, { "default": async ($$result3) => renderTemplate`Hacer una reserva` })} ${renderComponent($$result2, "Button", $$Button, { "href": "/mis-reservas", "variant": "outline" }, { "default": async ($$result3) => renderTemplate`Buscar con código` })} </div> </div>`}` })}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/reservar/confirmacion.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/reservar/confirmacion.astro";
const $$url = "/reservar/confirmacion";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Confirmacion,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
