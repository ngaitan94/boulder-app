import { a3 as createComponent, ae as renderComponent, am as renderTemplate, ab as maybeRenderHead } from '../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_BwlCaXxg.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Admin" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="main-wrapper booking-section"> <h1>Administración</h1> <p class="page-intro">Gestiona las reservas del centro de escalada.</p> <div class="booking-toolbar"> <a href="/admin/reservas" class="btn-submit" style="text-decoration:none;">Reservas del día</a> <a href="/reservar" class="btn-submit secondary" style="text-decoration:none;">Ver web pública</a> </div> </section> ` })}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/admin/index.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/admin/index.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
