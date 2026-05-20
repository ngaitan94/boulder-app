import { a3 as createComponent, ae as renderComponent, am as renderTemplate, ab as maybeRenderHead } from '../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_BwlCaXxg.mjs';
import { $ as $$Button } from '../chunks/Button_DexIbCRH.mjs';
/* empty css                               */
export { renderers } from '../renderers.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "404 - P\xE1gina no encontrada", "data-astro-cid-zetdm5md": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="main-wrapper booking-section hero-error" data-astro-cid-zetdm5md> <h1 data-astro-cid-zetdm5md>404</h1> <p class="page-intro" data-astro-cid-zetdm5md>La página que buscas no existe o fue movida.</p> <div class="actions" data-astro-cid-zetdm5md> ${renderComponent($$result2, "Button", $$Button, { "href": "/", "size": "lg", "data-astro-cid-zetdm5md": true }, { "default": ($$result3) => renderTemplate`Ir al inicio` })} ${renderComponent($$result2, "Button", $$Button, { "href": "/reservar", "variant": "outline", "size": "lg", "data-astro-cid-zetdm5md": true }, { "default": ($$result3) => renderTemplate`Reservar` })} </div> </section> ` })} `;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/404.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$404,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
