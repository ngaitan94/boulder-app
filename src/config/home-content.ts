import { homeImages } from '@/config/home-images';
import { site } from '@/config/site';

const mail = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

/** Servicios del centro: escalada como eje y complementos en el campus */
export const homeServices = [
  {
    tag: 'Actividad principal',
    tape: 'orange' as const,
    title: 'Escalada',
    highlight: 'Boulder indoor y outdoor',
    text: 'Muro de bloque, iniciación en roca y sesiones guiadas para adultos, menores y familias. Reserva tu franja con cupo en tiempo real.',
    image: homeImages.cards.climb,
    cta: 'Reservar sesión',
    href: '/reservar',
  },
  {
    tag: 'Espacio',
    tape: 'green' as const,
    title: 'Quinchos',
    highlight: 'Pérgolas y picnic',
    text: 'Arriendo de quinchos con mesa, parrilla y vista al valle. Ideal para cumpleaños, equipos o descanso después de escalar.',
    image: homeImages.cards.quinchos,
    cta: 'Consultar arriendo',
    href: mail('Quinchos'),
  },
  {
    tag: 'Río',
    tape: 'blue' as const,
    title: 'Kayaks',
    highlight: 'Salidas en el río',
    text: 'Paseos en kayak por el tramo del valle, con equipo y orientación básica. Actividad sujeta a clima y cupo del día.',
    image: homeImages.cards.kayak,
    cta: 'Consultar kayak',
    href: mail('Kayaks'),
  },
  {
    tag: 'Bienestar',
    tape: 'red' as const,
    title: 'Yoga',
    highlight: 'Clases al aire libre',
    text: 'Sesiones de yoga en deck y zonas verdes del campus. Horarios y niveles según calendario semanal.',
    image: homeImages.cards.yoga,
    cta: 'Consultar yoga',
    href: mail('Yoga'),
  },
] as const;

export const homeActivities = [
  {
    tag: 'Adultos',
    tape: 'orange' as const,
    title: 'Boulder guiado',
    duration: '90 min',
    ages: 'Desde 14 años',
    capacity: 'Hasta 8 personas',
    text: 'Sesión en muro indoor y outdoor con monitor. Ideal si ya escalas o quieres probar el bloque con técnica.',
    image: homeImages.cards.climb,
    cta: 'Reservar adultos',
  },
  {
    tag: 'Niños',
    tape: 'green' as const,
    title: 'Iniciación 6–12',
    duration: '60 min',
    ages: '6 a 12 años',
    capacity: 'Grupos reducidos',
    text: 'Primera experiencia en roca con monitor dedicado. Juegos, confianza y seguridad en el valle.',
    image: homeImages.cards.pros,
    cta: 'Reservar menores',
  },
  {
    tag: 'Familia',
    tape: 'blue' as const,
    title: 'Sesión familiar',
    duration: '90 min',
    ages: 'Desde 6 años',
    capacity: 'Hasta 10 personas',
    text: 'Actividad mixta para familias: muro, zona infantil y tiempo al aire libre. Menores con tutor en la reserva.',
    image: homeImages.cards.family,
    cta: 'Reservar en familia',
  },
] as const;

export const homeSteps = [
  {
    title: 'Elige tu bloque',
    text: 'Sesión de escalada, tipo de reserva y día que te acomode.',
  },
  {
    title: 'Afina la franja',
    text: 'Cupo en tiempo real, horario y datos de contacto.',
  },
  {
    title: 'Guarda tu código',
    text: 'Token para consultar o cancelar cuando quieras.',
  },
] as const;

export const homeCampusPoints = [
  { label: 'Escalada', value: 'Boulder indoor y outdoor con reserva online' },
  { label: 'Quinchos', value: 'Pérgolas, parrilla y picnic en el valle' },
  { label: 'Kayaks', value: 'Salidas en el río según clima y cupo' },
  { label: 'Yoga', value: 'Clases al aire libre en deck y zonas verdes' },
] as const;

export const homeGallery = [
  homeImages.mosaic.b,
  homeImages.mosaic.c,
  homeImages.mosaic.e,
] as const;
