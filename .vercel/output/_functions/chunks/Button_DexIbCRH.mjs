import { a3 as createComponent, ab as maybeRenderHead, $ as addAttribute, ak as renderSlot, am as renderTemplate, a2 as createAstro } from './astro/server_B6tyLVbl.mjs';
import 'piccolore';
import 'clsx';

const $$Astro = createAstro();
const $$Button = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Button;
  const { href = "#", clase = "", variant = "primary", size = "md", hold, rock } = Astro2.props;
  const rockByVariant = {
    primary: "a",
    secondary: "f",
    outline: "e"
  };
  const rockShape = rock ?? hold ?? rockByVariant[variant];
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")}${addAttribute([
    "btn",
    `btn--${variant}`,
    `btn--${size}`,
    `btn--rock`,
    `btn--rock-${rockShape}`,
    clase
  ], "class:list")}> ${renderSlot($$result, $$slots["default"])} </a>`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Button.astro", void 0);

export { $$Button as $ };
