// Datos globales del sitio. Edita aquí contacto, redes y navegación.
export const site = {
  name: 'Maga Studio',
  url: 'https://magastudio.xyz',
  locale: 'es_CO',
  lang: 'es-CO',
  tagline: 'Estudio boutique de branding y dirección de arte',
  description:
    'Maga Studio es un estudio boutique de branding y dirección de arte en Medellín. Identidad de marca, diseño de empaques, dirección de arte y diseño digital.',
  founder: 'Leis',
  city: 'Medellín',
  country: 'Colombia',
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
  // Ruta a tu CV en PDF (p. ej. '/assets/cv-leis.pdf'). Vacío = el botón no aparece.
  cvUrl: '',
  nav: [
    { label: 'Proyectos', href: '/proyectos/' },
    { label: 'Redes', href: '/proyectos/social-media/' },
    { label: 'Video', href: '/proyectos/edicion-de-video/' },
    { label: 'Servicios', href: '/servicios/' },
    { label: 'Sobre mí', href: '/sobre-mi/' },
  ],
};
