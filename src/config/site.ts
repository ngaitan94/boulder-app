export const site = {
  name: 'El Puente',
  tagline:
    'Escalada en el centro del valle: boulder, iniciación y reserva online. Quinchos, kayaks y yoga en el mismo campus.',
  email: 'info@centroescalada.cl',
  phone: '+56 9 1234 5678',
  phoneWhatsapp: '56912345678',
  address: 'Av. Principal 123, Santiago',
  hours: 'Lun–Dom 10:00–22:00',
  logo: '/logo_el-puente.png',
  social: {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    tiktok: 'https://tiktok.com/',
  },
  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Reservar', href: '/reservar' },
    { label: 'Mis reservas', href: '/mis-reservas' },
  ],
  footerLinks: [
    { label: 'Inicio', href: '/' },
    { label: 'Reservar', href: '/reservar' },
    { label: 'Mis reservas', href: '/mis-reservas' },
    { label: 'Términos y condiciones', href: '/terminos-y-condiciones' },
  ],
} as const;
