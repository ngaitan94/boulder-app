/**
 * Selección de imágenes INPIRACION (análisis mayo 2026)
 *
 * hero-muro      → home.webp: muro outdoor, escaladores, colores de marca (hero)
 * boulder-indoor → muro indoor, volumen rojo, presas neón (bloque / escalada)
 * campus-valle   → vista general: muro + zona niños + picnic (profes / valle)
 * ninos-valle    → estructura infantil + juegos gigantes (niños)
 * familia-rio    → pergola y mesa junto al río (padres / familia)
 * comunidad-deck → deck al atardecer (comunidad / lifestyle)
 */
export const homeImages = {
  hero: '/images/insp/hero-muro.jpg',
  heroAccent: '/images/insp/boulder-indoor.jpg',
  mosaic: {
    a: { src: '/images/insp/boulder-indoor.jpg', alt: 'Detalle de muro boulder con presas de colores' },
    b: { src: '/images/insp/hero-muro.jpg', alt: 'Escaladores en el muro outdoor del centro' },
    c: { src: '/images/insp/ninos-valle.jpg', alt: 'Zona infantil y juegos en el valle' },
    d: { src: '/images/insp/campus-valle.jpg', alt: 'Vista del campus con muro y zona familiar' },
    e: { src: '/images/insp/familia-rio.jpg', alt: 'Espacio familiar junto al río' },
  },
  cards: {
    climb: { src: '/images/insp/boulder-indoor.jpg', alt: 'Boulder e iniciación en muro' },
    pros: { src: '/images/insp/campus-valle.jpg', alt: 'Instalaciones y sesiones con monitores' },
    family: { src: '/images/insp/ninos-valle.jpg', alt: 'Sesiones familiares y menores' },
    quinchos: { src: '/images/insp/familia-rio.jpg', alt: 'Quinchos y pérgolas junto al río' },
    kayak: { src: '/images/insp/familia-rio.jpg', alt: 'Kayaks en el río del valle' },
    yoga: { src: '/images/insp/comunidad-deck.jpg', alt: 'Clases de yoga al aire libre en el deck' },
  },
} as const;
