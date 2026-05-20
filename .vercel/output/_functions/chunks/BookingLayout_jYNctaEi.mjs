import { a3 as createComponent, ae as renderComponent, am as renderTemplate, a2 as createAstro, ab as maybeRenderHead, $ as addAttribute, ak as renderSlot } from './astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$Layout } from './Layout_BwlCaXxg.mjs';

const $$Astro = createAstro();
const $$BookingLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BookingLayout;
  const { title, description, narrow = true } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title, "description": description }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="booking-page"> <div${addAttribute(["main-wrapper", "booking-section", { "booking-section--narrow": narrow }], "class:list")}> ${renderSlot($$result2, $$slots["default"])} </div> </div> ` })}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/layouts/BookingLayout.astro", void 0);

export { $$BookingLayout as $ };
