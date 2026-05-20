import { a3 as createComponent, ab as maybeRenderHead, $ as addAttribute, am as renderTemplate, a2 as createAstro, ae as renderComponent, aj as renderScript, ag as renderHead, ak as renderSlot } from './astro/server_B6tyLVbl.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                */

const $$Astro$4 = createAstro();
const $$Brand = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Brand;
  const { src, alt = "Logotipo", href = "/", variant = "default" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")}${addAttribute(["brand", { "brand--header": variant === "header" }], "class:list")} data-astro-cid-7eczacpb> <img${addAttribute(src, "src")}${addAttribute(alt, "alt")} width="220" height="110" decoding="async" data-astro-cid-7eczacpb> </a> `;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Brand.astro", void 0);

const site = {
  name: "El Puente",
  tagline: "Escalada en el centro del valle: boulder, iniciación y reserva online. Quinchos, kayaks y yoga en el mismo campus.",
  email: "info@centroescalada.cl",
  phone: "+56 9 1234 5678",
  phoneWhatsapp: "56912345678",
  address: "Av. Principal 123, Santiago",
  hours: "Lun–Dom 10:00–22:00",
  logo: "/logo_el-puente.png",
  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    tiktok: "https://tiktok.com/"
  },
  nav: [
    { label: "Inicio", href: "/" },
    { label: "Reservar", href: "/reservar" },
    { label: "Mis reservas", href: "/mis-reservas" }
  ],
  footerLinks: [
    { label: "Inicio", href: "/" },
    { label: "Reservar", href: "/reservar" },
    { label: "Mis reservas", href: "/mis-reservas" },
    { label: "Términos y condiciones", href: "/terminos-y-condiciones" }
  ]
};

const $$Astro$3 = createAstro();
const $$SocialLinks = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$SocialLinks;
  const { size = 28 } = Astro2.props;
  const networks = [
    { key: "instagram", href: site.social.instagram, label: "Instagram" },
    { key: "linkedin", href: site.social.linkedin, label: "LinkedIn" },
    { key: "tiktok", href: site.social.tiktok, label: "TikTok" }
  ];
  return renderTemplate`${maybeRenderHead()}<div class="social-links" data-astro-cid-zamss57n> ${networks.map(({ key, href, label }) => renderTemplate`<a${addAttribute(href, "href")} target="_blank" rel="noopener noreferrer"${addAttribute(label, "aria-label")} data-astro-cid-zamss57n> ${key === "instagram" && renderTemplate`<svg xmlns="http://www.w3.org/2000/svg"${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-zamss57n> <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" data-astro-cid-zamss57n></path> <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" data-astro-cid-zamss57n></path> <path d="M16.5 7.5l0 .01" data-astro-cid-zamss57n></path> </svg>`} ${key === "linkedin" && renderTemplate`<svg xmlns="http://www.w3.org/2000/svg"${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-zamss57n> <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" data-astro-cid-zamss57n></path> <path d="M8 11l0 5" data-astro-cid-zamss57n></path> <path d="M8 8l0 .01" data-astro-cid-zamss57n></path> <path d="M12 16l0 -5" data-astro-cid-zamss57n></path> <path d="M16 16v-3a2 2 0 0 0 -4 0" data-astro-cid-zamss57n></path> </svg>`} ${key === "tiktok" && renderTemplate`<svg xmlns="http://www.w3.org/2000/svg"${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-zamss57n> <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" data-astro-cid-zamss57n></path> </svg>`} </a>`)} </div> `;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/SocialLinks.astro", void 0);

const $$Astro$2 = createAstro();
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Header;
  const currentPath = Astro2.url.pathname;
  const overlay = currentPath === "/";
  return renderTemplate`${maybeRenderHead()}<header${addAttribute(["header", { "header--overlay": overlay }], "class:list")} id="site-header" data-astro-cid-3ef6ksr2> <div class="topbar" data-astro-cid-3ef6ksr2> <div class="main-wrapper flex-row flex-align-center" data-astro-cid-3ef6ksr2> <div class="contact" data-astro-cid-3ef6ksr2> <a${addAttribute(`mailto:${site.email}`, "href")} data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" data-astro-cid-3ef6ksr2></path> <path d="M3 7l9 6l9 -6" data-astro-cid-3ef6ksr2></path> </svg> ${site.email} </a> <a${addAttribute(`tel:${site.phone.replace(/\s/g, "")}`, "href")} data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" data-astro-cid-3ef6ksr2></path> </svg> ${site.phone} </a> </div> <div class="social flex-row" data-astro-cid-3ef6ksr2> <span class="title" data-astro-cid-3ef6ksr2>Síguenos:</span> ${renderComponent($$result, "SocialLinks", $$SocialLinks, { "size": 20, "data-astro-cid-3ef6ksr2": true })} </div> </div> </div> <nav class="navbar" data-astro-cid-3ef6ksr2> <div class="wrapper main-wrapper" data-astro-cid-3ef6ksr2> ${renderComponent($$result, "Brand", $$Brand, { "src": site.logo, "href": "/", "alt": site.name, "variant": "header", "data-astro-cid-3ef6ksr2": true })} <ul class="list" id="nav-list" data-astro-cid-3ef6ksr2> ${site.nav.map(({ label, href }) => renderTemplate`<li class="item" data-astro-cid-3ef6ksr2> <a${addAttribute(href, "href")}${addAttribute(["link", { active: currentPath === href || href !== "/" && currentPath.startsWith(href) }], "class:list")} data-astro-cid-3ef6ksr2> ${label} </a> </li>`)} <li class="item cta" data-astro-cid-3ef6ksr2> <a href="/reservar" class="link link--cta btn--rock btn--rock-d" data-astro-cid-3ef6ksr2>
Reservar ahora
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-astro-cid-3ef6ksr2> <path d="M5 12h14" data-astro-cid-3ef6ksr2></path><path d="M13 6l6 6-6 6" data-astro-cid-3ef6ksr2></path> </svg> </a> </li> </ul> <div class="switch" data-astro-cid-3ef6ksr2> <button class="active" id="open-menu-button" aria-label="Abrir menú" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M4 6h16" data-astro-cid-3ef6ksr2></path><path d="M7 12h13" data-astro-cid-3ef6ksr2></path><path d="M10 18h10" data-astro-cid-3ef6ksr2></path> </svg> </button> <button id="close-menu-button" aria-label="Cerrar menú" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M18 6l-12 12" data-astro-cid-3ef6ksr2></path><path d="M6 6l12 12" data-astro-cid-3ef6ksr2></path> </svg> </button> </div> </div> </nav> </header>  ${renderScript($$result, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Header.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer class="footer" data-astro-cid-sz7xmlte> <div class="wrapper main-wrapper" data-astro-cid-sz7xmlte> <div class="column" data-astro-cid-sz7xmlte> ${renderComponent($$result, "Brand", $$Brand, { "src": site.logo, "href": "/", "alt": site.name, "data-astro-cid-sz7xmlte": true })} <p class="tagline" data-astro-cid-sz7xmlte>${site.tagline}</p> ${renderComponent($$result, "SocialLinks", $$SocialLinks, { "size": 24, "data-astro-cid-sz7xmlte": true })} </div> <div class="column" data-astro-cid-sz7xmlte> <h2 data-astro-cid-sz7xmlte>Contacto</h2> <ul data-astro-cid-sz7xmlte> <li data-astro-cid-sz7xmlte> <a${addAttribute(`https://maps.google.com/?q=${encodeURIComponent(site.address)}`, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" data-astro-cid-sz7xmlte><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" data-astro-cid-sz7xmlte></path><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" data-astro-cid-sz7xmlte></path></svg> ${site.address} </a> </li> <li data-astro-cid-sz7xmlte> <span class="contact-line" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" data-astro-cid-sz7xmlte><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" data-astro-cid-sz7xmlte></path><path d="M12 7v5" data-astro-cid-sz7xmlte></path><path d="M12 12l-2 -3" data-astro-cid-sz7xmlte></path></svg> ${site.hours} </span> </li> <li data-astro-cid-sz7xmlte> <a${addAttribute(`mailto:${site.email}`, "href")} data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" data-astro-cid-sz7xmlte><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" data-astro-cid-sz7xmlte></path><path d="M3 7l9 6l9 -6" data-astro-cid-sz7xmlte></path></svg> ${site.email} </a> </li> <li data-astro-cid-sz7xmlte> <a${addAttribute(`tel:${site.phone.replace(/\s/g, "")}`, "href")} data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" data-astro-cid-sz7xmlte><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" data-astro-cid-sz7xmlte></path></svg> ${site.phone} </a> </li> </ul> </div> <div class="column" data-astro-cid-sz7xmlte> <h2 data-astro-cid-sz7xmlte>Reservas</h2> <ul data-astro-cid-sz7xmlte> ${site.footerLinks.map(({ label, href }) => renderTemplate`<li data-astro-cid-sz7xmlte><a${addAttribute(href, "href")} data-astro-cid-sz7xmlte>${label}</a></li>`)} </ul> </div> </div> </footer> `;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Footer.astro", void 0);

const $$Copyright = createComponent(($$result, $$props, $$slots) => {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`${maybeRenderHead()}<section class="copyright" data-astro-cid-55hnotdj> <div class="wrapper main-wrapper" data-astro-cid-55hnotdj> <p data-astro-cid-55hnotdj>© ${year} ${site.name}. Todos los derechos reservados.</p> </div> </section> `;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Copyright.astro", void 0);

const $$Socialbar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<aside class="socialbar" aria-label="Redes sociales" data-astro-cid-qzhlhlxf> ${renderComponent($$result, "SocialLinks", $$SocialLinks, { "size": 32, "data-astro-cid-qzhlhlxf": true })} </aside>  ${renderScript($$result, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Socialbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/Socialbar.astro", void 0);

const $$Astro$1 = createAstro();
const $$WhatsappButton = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$WhatsappButton;
  const { phone = "56999999999" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="whatsapp-button" data-astro-cid-viyaqlii> <a${addAttribute(`https://wa.me/${phone}`, "href")} target="_blank" data-astro-cid-viyaqlii> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-viyaqlii> <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" data-astro-cid-viyaqlii></path> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" data-astro-cid-viyaqlii></path> </svg> </a> </div>  ${renderScript($$result, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/WhatsappButton.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/WhatsappButton.astro", void 0);

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title = site.name, description } = Astro2.props;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="description"${addAttribute(description, "content")}><title>${title}</title>${renderHead()}</head> <body> ${renderComponent($$result, "Header", $$Header, {})} ${renderSlot($$result, $$slots["default"])} ${renderComponent($$result, "Footer", $$Footer, {})} ${renderComponent($$result, "Copyright", $$Copyright, {})} ${renderComponent($$result, "Socialbar", $$Socialbar, {})} ${renderComponent($$result, "WhatsappButton", $$WhatsappButton, { "phone": site.phoneWhatsapp })} </body></html>`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/layouts/Layout.astro", void 0);

export { $$Layout as $, site as s };
