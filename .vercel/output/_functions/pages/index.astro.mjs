import { a3 as createComponent, ab as maybeRenderHead, $ as addAttribute, ae as renderComponent, am as renderTemplate, ao as spreadAttributes, aj as renderScript } from '../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { s as site, $ as $$Layout } from '../chunks/Layout_BwlCaXxg.mjs';
import { $ as $$Button } from '../chunks/Button_DexIbCRH.mjs';
/* empty css                                 */
import 'clsx';
export { renderers } from '../renderers.mjs';

const homeImages = {
  hero: "/images/insp/hero-muro.jpg",
  heroAccent: "/images/insp/boulder-indoor.jpg",
  mosaic: {
    b: { src: "/images/insp/hero-muro.jpg", alt: "Escaladores en el muro outdoor del centro" },
    c: { src: "/images/insp/ninos-valle.jpg", alt: "Zona infantil y juegos en el valle" },
    d: { src: "/images/insp/campus-valle.jpg", alt: "Vista del campus con muro y zona familiar" },
    e: { src: "/images/insp/familia-rio.jpg", alt: "Espacio familiar junto al río" }
  },
  cards: {
    climb: { src: "/images/insp/boulder-indoor.jpg", alt: "Boulder e iniciación en muro" },
    pros: { src: "/images/insp/campus-valle.jpg", alt: "Instalaciones y sesiones con monitores" },
    family: { src: "/images/insp/ninos-valle.jpg", alt: "Sesiones familiares y menores" },
    quinchos: { src: "/images/insp/familia-rio.jpg", alt: "Quinchos y pérgolas junto al río" },
    kayak: { src: "/images/insp/familia-rio.jpg", alt: "Kayaks en el río del valle" },
    yoga: { src: "/images/insp/comunidad-deck.jpg", alt: "Clases de yoga al aire libre en el deck" }
  }
};

const $$BookingHero = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="booking-hero film-grain" data-astro-cid-kyaa62oa> <div class="booking-hero__visual" aria-hidden="true" data-astro-cid-kyaa62oa> <img class="booking-hero__photo booking-hero__photo--main"${addAttribute(homeImages.hero, "src")} alt="" loading="eager" fetchpriority="high" decoding="async" data-astro-cid-kyaa62oa> <img class="booking-hero__photo booking-hero__photo--accent"${addAttribute(homeImages.heroAccent, "src")} alt="" loading="lazy" decoding="async" data-astro-cid-kyaa62oa> <div class="booking-hero__scrim" data-astro-cid-kyaa62oa></div> </div> <div class="main-wrapper booking-hero__inner" data-astro-cid-kyaa62oa> <div class="booking-hero__content" data-astro-cid-kyaa62oa> <div class="booking-hero__meta" data-astro-cid-kyaa62oa> <span class="booking-hero__eyebrow" data-astro-cid-kyaa62oa>Escalada · Quinchos · Kayak · Yoga</span> <span class="grade-badge grade-badge--orange" data-astro-cid-kyaa62oa>V0 — V8+</span> </div> <h1 data-astro-cid-kyaa62oa>Sube al muro.<br data-astro-cid-kyaa62oa>Reserva tu bloque.</h1> <p data-astro-cid-kyaa62oa>
Centro de escalada en el valle: reserva tu bloque en el muro y suma quinchos, kayaks o yoga para armar el día
        completo en un solo lugar.
</p> <div class="booking-hero__actions" data-astro-cid-kyaa62oa> ${renderComponent($$result, "Button", $$Button, { "href": "/reservar", "size": "lg", "data-astro-cid-kyaa62oa": true }, { "default": ($$result2) => renderTemplate`Reservar bloque` })} ${renderComponent($$result, "Button", $$Button, { "href": "/mis-reservas", "variant": "secondary", "size": "lg", "data-astro-cid-kyaa62oa": true }, { "default": ($$result2) => renderTemplate`Mis reservas` })} </div> <ul class="booking-hero__stats" data-astro-cid-kyaa62oa> <li data-astro-cid-kyaa62oa><strong data-astro-cid-kyaa62oa>Escalada</strong><span data-astro-cid-kyaa62oa>Boulder y sesiones guiadas</span></li> <li data-astro-cid-kyaa62oa><strong data-astro-cid-kyaa62oa>Quinchos</strong><span data-astro-cid-kyaa62oa>Pérgolas y picnic</span></li> <li data-astro-cid-kyaa62oa><strong data-astro-cid-kyaa62oa>Valle</strong><span data-astro-cid-kyaa62oa>Kayak y yoga al aire libre</span></li> </ul> </div> </div> </section> `;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/BookingHero.astro", void 0);

const mail = (subject) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
const homeServices = [
  {
    tag: "Actividad principal",
    tape: "orange",
    title: "Escalada",
    highlight: "Boulder indoor y outdoor",
    text: "Muro de bloque, iniciación en roca y sesiones guiadas para adultos, menores y familias. Reserva tu franja con cupo en tiempo real.",
    image: homeImages.cards.climb,
    cta: "Reservar sesión",
    href: "/reservar"
  },
  {
    tag: "Espacio",
    tape: "green",
    title: "Quinchos",
    highlight: "Pérgolas y picnic",
    text: "Arriendo de quinchos con mesa, parrilla y vista al valle. Ideal para cumpleaños, equipos o descanso después de escalar.",
    image: homeImages.cards.quinchos,
    cta: "Consultar arriendo",
    href: mail("Quinchos")
  },
  {
    tag: "Río",
    tape: "blue",
    title: "Kayaks",
    highlight: "Salidas en el río",
    text: "Paseos en kayak por el tramo del valle, con equipo y orientación básica. Actividad sujeta a clima y cupo del día.",
    image: homeImages.cards.kayak,
    cta: "Consultar kayak",
    href: mail("Kayaks")
  },
  {
    tag: "Bienestar",
    tape: "red",
    title: "Yoga",
    highlight: "Clases al aire libre",
    text: "Sesiones de yoga en deck y zonas verdes del campus. Horarios y niveles según calendario semanal.",
    image: homeImages.cards.yoga,
    cta: "Consultar yoga",
    href: mail("Yoga")
  }
];
const homeActivities = [
  {
    tag: "Adultos",
    tape: "orange",
    title: "Boulder guiado",
    duration: "90 min",
    ages: "Desde 14 años",
    capacity: "Hasta 8 personas",
    text: "Sesión en muro indoor y outdoor con monitor. Ideal si ya escalas o quieres probar el bloque con técnica.",
    image: homeImages.cards.climb,
    cta: "Reservar adultos"
  },
  {
    tag: "Niños",
    tape: "green",
    title: "Iniciación 6–12",
    duration: "60 min",
    ages: "6 a 12 años",
    capacity: "Grupos reducidos",
    text: "Primera experiencia en roca con monitor dedicado. Juegos, confianza y seguridad en el valle.",
    image: homeImages.cards.pros,
    cta: "Reservar menores"
  },
  {
    tag: "Familia",
    tape: "blue",
    title: "Sesión familiar",
    duration: "90 min",
    ages: "Desde 6 años",
    capacity: "Hasta 10 personas",
    text: "Actividad mixta para familias: muro, zona infantil y tiempo al aire libre. Menores con tutor en la reserva.",
    image: homeImages.cards.family,
    cta: "Reservar en familia"
  }
];
const homeSteps = [
  {
    title: "Elige tu bloque",
    text: "Sesión de escalada, tipo de reserva y día que te acomode."
  },
  {
    title: "Afina la franja",
    text: "Cupo en tiempo real, horario y datos de contacto."
  },
  {
    title: "Guarda tu código",
    text: "Token para consultar o cancelar cuando quieras."
  }
];
const homeCampusPoints = [
  { label: "Escalada", value: "Boulder indoor y outdoor con reserva online" },
  { label: "Quinchos", value: "Pérgolas, parrilla y picnic en el valle" },
  { label: "Kayaks", value: "Salidas en el río según clima y cupo" },
  { label: "Yoga", value: "Clases al aire libre en deck y zonas verdes" }
];
const homeGallery = [
  homeImages.mosaic.b,
  homeImages.mosaic.c,
  homeImages.mosaic.e
];

const $$ServicesMarquee = createComponent(($$result, $$props, $$slots) => {
  const items = homeServices.map(({ title, highlight, tape }) => ({
    title,
    highlight,
    tape
  }));
  const loop = [...items, ...items];
  return renderTemplate`${maybeRenderHead()}<section class="services-marquee" aria-label="Servicios del centro"> <div class="services-marquee__viewport"> <ul class="services-marquee__track"> ${loop.map(({ title, highlight, tape }, i) => renderTemplate`<li class="services-marquee__item"${addAttribute(tape, "data-tape")}${spreadAttributes(i >= items.length ? { "aria-hidden": "true" } : {})}> <span class="services-marquee__dot" aria-hidden="true"></span> <span class="services-marquee__title">${title}</span> <span class="services-marquee__sep" aria-hidden="true">·</span> <span class="services-marquee__highlight">${highlight}</span> </li>`)} </ul> </div> </section>`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/ServicesMarquee.astro", void 0);

const $$HomeCampusVisual = createComponent(($$result, $$props, $$slots) => {
  const campusSlides = [
    { src: homeImages.mosaic.d.src, alt: homeImages.mosaic.d.alt },
    ...homeGallery.map((img) => ({ src: img.src, alt: img.alt }))
  ];
  return renderTemplate`${maybeRenderHead()}<div class="home-campus__visual"> <div class="home-campus__layout home-campus__layout--desktop"> <figure class="photo-frame shape-soft home-campus__hero"> <img${addAttribute(homeImages.mosaic.d.src, "src")}${addAttribute(homeImages.mosaic.d.alt, "alt")} width="960" height="640" loading="lazy" decoding="async"> </figure> <div class="home-campus__thumbs"> ${homeGallery.map((img) => renderTemplate`<figure class="photo-frame shape-soft"> <img${addAttribute(img.src, "src")}${addAttribute(img.alt, "alt")} width="400" height="300" loading="lazy" decoding="async"> </figure>`)} </div> </div> <div class="home-campus__layout home-campus__layout--carousel swiper home-campus-swiper" id="home-campus-swiper"${addAttribute(campusSlides.length, "data-slide-count")} aria-roledescription="carousel" aria-label="Galería del campus"> <div class="swiper-wrapper"> ${campusSlides.map((slide) => renderTemplate`<div class="swiper-slide"> <figure class="photo-frame shape-soft home-campus-swiper__slide"> <img${addAttribute(slide.src, "src")}${addAttribute(slide.alt, "alt")} width="960" height="640" loading="lazy" decoding="async"> </figure> </div>`)} </div> <div class="swiper-pagination home-campus-swiper__pagination"></div> </div> </div> ${renderScript($$result, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/HomeCampusVisual.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/HomeCampusVisual.astro", void 0);

const $$HomeContent = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="home-content"> <section class="home-band home-band--services" aria-labelledby="home-services-title"> <div class="main-wrapper"> <header class="home-head"> <span class="grade-badge grade-badge--orange">Servicios</span> <h2 id="home-services-title">Escalada en el centro del valle</h2> <p class="page-intro">
El muro y las sesiones guiadas son el corazón del campus. Además puedes arrendar quinchos, salir en kayak por
          el río y sumarte a clases de yoga al aire libre.
</p> </header> <ul class="feature-grid home-services"> ${homeServices.map(({ tag, tape, title, highlight, text, image, cta, href }) => renderTemplate`<li${addAttribute(["feature-card", "route-tape", `route-tape--${tape}`], "class:list")}> <div class="feature-card__media photo-frame shape-soft"> <img${addAttribute(image.src, "src")}${addAttribute(image.alt, "alt")} width="640" height="400" loading="lazy" decoding="async"> </div> <div class="feature-card__body"> <span class="home-tag">${tag}</span> <h3>${title}</h3> <p class="home-service-highlight">${highlight}</p> <p>${text}</p> ${renderComponent($$result, "Button", $$Button, { "href": href, "variant": href === "/reservar" ? "outline" : "secondary", "size": "md" }, { "default": ($$result2) => renderTemplate`${cta}` })} </div> </li>`)} </ul> </div> </section> <section class="home-band home-band--sessions" aria-labelledby="home-activities-title"> <div class="main-wrapper"> <header class="home-head"> <span class="grade-badge grade-badge--orange">Escalada</span> <h2 id="home-activities-title">Sesiones con reserva online</h2> <p class="page-intro">
Tres formatos en el muro: adultos, menores con tutor y familia. Franjas de mañana y tarde con cupo al día.
</p> </header> <ul class="feature-grid home-sessions"> ${homeActivities.map(({ tag, tape, title, duration, ages, capacity, text, image, cta }) => renderTemplate`<li${addAttribute(["feature-card", "route-tape", `route-tape--${tape}`], "class:list")}> <div class="feature-card__media photo-frame shape-soft"> <img${addAttribute(image.src, "src")}${addAttribute(image.alt, "alt")} width="640" height="400" loading="lazy" decoding="async"> </div> <div class="feature-card__body"> <span class="home-tag">${tag}</span> <h3>${title}</h3> <div class="home-pills" aria-label="Detalles de la sesión"> <span class="home-pill home-pill--accent">${duration}</span> <span class="home-pill">${ages}</span> <span class="home-pill">${capacity}</span> </div> <p>${text}</p> ${renderComponent($$result, "Button", $$Button, { "href": "/reservar", "variant": "outline", "size": "md" }, { "default": ($$result2) => renderTemplate`${cta}` })} </div> </li>`)} </ul> </div> </section> <section class="home-band home-band--campus" aria-labelledby="home-campus-title"> <div class="main-wrapper home-campus"> <div class="home-campus__text"> <header class="home-head"> <span class="grade-badge">El campus</span> <h2 id="home-campus-title">Más que un muro</h2> <p class="page-intro">
Campus rural con escalada como eje: muro de boulder, quinchos junto al río, salidas en kayak y yoga en
            espacios abiertos para completar el día.
</p> </header> <ul class="home-stats"> ${homeCampusPoints.map(({ label, value }, i) => renderTemplate`<li${addAttribute([`home-stats__item`, `home-stats__item--${i + 1}`], "class:list")}> <strong>${label}</strong> <span>${value}</span> </li>`)} </ul> </div> ${renderComponent($$result, "HomeCampusVisual", $$HomeCampusVisual, {})} </div> </section> <section class="home-band home-band--flow" aria-labelledby="home-steps-title"> <div class="main-wrapper"> <header class="home-head home-head--center"> <span class="grade-badge grade-badge--orange">Reserva online</span> <h2 id="home-steps-title">Tres pasos y listo</h2> <p class="page-intro">
Mismo flujo para adultos, menores con tutor y familias. Confirmación al momento y código de acceso después.
</p> </header> <ol class="home-flow"> ${homeSteps.map(({ title, text }, i) => renderTemplate`<li class="home-flow__step"> <span class="home-flow__num" aria-hidden="true">${i + 1}</span> <h3>${title}</h3> <p>${text}</p> </li>`)} </ol> </div> </section> <section class="home-band home-band--visit" aria-labelledby="home-visit-title"> <div class="main-wrapper"> <div class="booking-card home-visit-card"> <header class="home-visit-card__head"> <span class="grade-badge grade-badge--orange">Visítanos</span> <h2 id="home-visit-title">Planifica tu día en el valle</h2> </header> <dl class="home-visit-grid"> <div> <dt>Horario</dt> <dd>${site.hours}</dd> </div> <div> <dt>Dirección</dt> <dd> <a${addAttribute(`https://maps.google.com/?q=${encodeURIComponent(site.address)}`, "href")} target="_blank" rel="noopener noreferrer"> ${site.address} </a> </dd> </div> <div> <dt>Contacto</dt> <dd> <a${addAttribute(`mailto:${site.email}`, "href")}>${site.email}</a> <br> <a${addAttribute(`tel:${site.phone.replace(/\s/g, "")}`, "href")}>${site.phone}</a> </dd> </div> </dl> <p class="home-visit-card__note">
Franjas de mañana y tarde, lunes a sábado. Domingo cerrado salvo eventos publicados.
</p> </div> </div> </section> <section class="home-band home-band--cta" aria-labelledby="home-cta-title"> <div class="main-wrapper home-cta"> <h2 id="home-cta-title">¿Listo para el primer bloque?</h2> <p class="page-intro">Reserva en minutos o recupera tu código si ya tienes sesión confirmada.</p> <div class="home-cta__actions"> ${renderComponent($$result, "Button", $$Button, { "href": "/reservar", "size": "lg" }, { "default": ($$result2) => renderTemplate`Reservar bloque` })} ${renderComponent($$result, "Button", $$Button, { "href": "/mis-reservas", "variant": "outline", "size": "lg" }, { "default": ($$result2) => renderTemplate`Mis reservas` })} </div> </div> </section> </div>`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/components/HomeContent.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${site.name} \u2014 Escalada, quinchos y valle`, "description": site.tagline }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "BookingHero", $$BookingHero, {})} ${renderComponent($$result2, "ServicesMarquee", $$ServicesMarquee, {})} ${renderComponent($$result2, "HomeContent", $$HomeContent, {})} ` })}`;
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/index.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
