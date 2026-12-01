// Datos globales del sitio. Edita aquí contacto, redes y navegación.
export const site = {
  name: 'Maga Studio',
  url: 'https://magastudio.xyz',
  founder: 'Leis',
  city: 'Medellín',
  country: { es: 'Colombia', en: 'Colombia' },
  tagline: { es: 'Branding y dirección de arte', en: 'Branding & art direction' },
  description: {
    es: 'Maga Studio es el estudio de branding de Leis en Medellín: identidad de marca, packaging, redes sociales, diseños personalizados y edición de video.',
    en: 'Maga Studio is Leis’s branding studio in Medellín: brand identity, packaging, social media, custom design and video editing.',
  },
  email: 'hellomagastudio@gmail.com',
  personalEmail: 'withloveleis@gmail.com',
  // Endpoint del formulario (FormSubmit, sin backend propio).
  // El primer envío dispara un correo de activación a la dirección indicada.
  formEndpoint: 'https://formsubmit.co/ajax/hellomagastudio@gmail.com',
  social: [
    { label: 'Instagram', handle: '@hellomagastudio', url: 'https://www.instagram.com/hellomagastudio/' },
    { label: 'Telegram', handle: 'Leis_fereira', url: 'https://t.me/Leis_fereira' },
    { label: 'Fiverr', handle: 'leis123', url: 'https://www.fiverr.com/sellers/leis123' },
  ],
  // Ruta a tu CV en PDF (p. ej. '/assets/cv-leis.pdf'). Vacío = se muestra el espacio por completar.
  cvUrl: '',
  // Imagen de la insignia Canva Creator LATAM (p. ej. '/assets/brand/canva-creator.png'). Vacío = espacio por completar.
  // Agenda de proyectos (indicador del inicio). status: 'abierta' | 'pocos' | 'completa' | '' (vacío = por completar)
  availability: [
    { es: 'Enero', en: 'January', status: '' },
    { es: 'Febrero', en: 'February', status: '' },
    { es: 'Marzo', en: 'March', status: '' },
  ],
  canvaBadge: '/assets/brand/canva-creator-latam.webp',
  nav: [
    { label: { es: 'Proyectos', en: 'Work' }, href: '/proyectos/' },
    { label: { es: 'Servicios', en: 'Services' }, href: '/servicios/' },
    { label: { es: 'Tienda', en: 'Shop' }, href: '/tienda/' },
    { label: { es: 'Sobre mí', en: 'About' }, href: '/sobre-mi/' },
  ],
  cta: { label: { es: 'Pide un deseo', en: 'Make a wish' }, href: '/contacto/' },
};
