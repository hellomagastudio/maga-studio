// Servicios ("¿Por dónde empezamos?") y proceso ("Mi proceso creativo").
// image: id de una imagen real del portafolio (src/assets/img/pf) o de la carpeta img.
// No hay precios: el valor se define en cada propuesta.
export const services = [
  {
    slug: 'branding',
    legacy: ['identidad-de-marca'],
    name: { es: 'Branding', en: 'Branding' },
    lead: {
      es: 'Una identidad completa que nace de tu estrategia: quién eres, cómo hablas y qué quieres transmitir.',
      en: 'A complete identity born from your strategy: who you are, how you speak and what you want to convey.',
    },
    description: {
      es: 'Parto de tus valores y tus referencias para construir un sistema visual coherente y fácil de aplicar, desde el logotipo hasta la guía de marca.',
      en: 'I start from your values and references to build a coherent visual system that is easy to use, from the logo to the brand guide.',
    },
    includes: {
      es: ['Estrategia y concepto creativo', 'Moodboard', 'Logotipo y variaciones', 'Paleta de color y tipografía', 'Aplicaciones y papelería', 'Guía de marca'],
      en: ['Strategy and creative concept', 'Moodboard', 'Logo and variations', 'Colour palette and typography', 'Applications and stationery', 'Brand guide'],
    },
    // Imagen pendiente: deja '' para mostrar el espacio vacío con la proporción de la tarjeta.
    image: '',
    projects: ['champagne-pages', 'intro-glow'],
  },
  {
    slug: 'redes-sociales',
    legacy: ['direccion-de-arte'],
    name: { es: 'Redes sociales', en: 'Social media' },
    lead: {
      es: 'Una línea gráfica y plantillas para que todo lo que publicas se vea como tu marca.',
      en: 'A visual line and templates so everything you post looks like your brand.',
    },
    description: {
      es: 'Diseño la dirección de arte de tu feed por nicho y objetivo: publicaciones, carruseles e historias listas para usar.',
      en: 'I design your feed’s art direction by niche and goal: posts, carousels and stories ready to use.',
    },
    includes: {
      es: ['Dirección de arte para redes', 'Plantillas de publicaciones e historias', 'Carruseles', 'Guía de uso'],
      en: ['Social media art direction', 'Post and story templates', 'Carousels', 'Usage guide'],
    },
    image: 'pf/redes-plantillas-instagram-03',
    projects: ['social-media', 'the-habit-base', 'bare-skin'],
  },
  {
    slug: 'disenos-personalizados',
    legacy: ['diseno-de-empaques', 'diseno-digital'],
    name: { es: 'Diseños personalizados', en: 'Custom design' },
    lead: {
      es: 'Packaging, papelería, piezas digitales y web, hechos a la medida de tu marca.',
      en: 'Packaging, stationery, digital pieces and web, made to fit your brand.',
    },
    description: {
      es: 'Cajas, etiquetas, tarjetas, landing pages y piezas para campañas que se sienten especiales y funcionan en el mundo real.',
      en: 'Boxes, labels, cards, landing pages and campaign pieces that feel special and work in the real world.',
    },
    includes: {
      es: ['Packaging y etiquetas', 'Papelería', 'Piezas digitales', 'Landing pages y web', 'Mockups de presentación'],
      en: ['Packaging and labels', 'Stationery', 'Digital pieces', 'Landing pages and web', 'Presentation mockups'],
    },
    // Imagen pendiente: deja '' para mostrar el espacio vacío con la proporción de la tarjeta.
    image: '',
    projects: ['ouro', 'atelaye'],
  },
  {
    slug: 'edicion-de-video',
    legacy: [],
    name: { es: 'Edición de video', en: 'Video editing' },
    lead: {
      es: 'Reels con ritmo, subtítulos y tipografía en movimiento.',
      en: 'Reels with rhythm, subtitles and moving type.',
    },
    description: {
      es: 'Edito piezas verticales para redes: tutoriales, unboxing, voice over, promoción y contenido de marca.',
      en: 'I edit vertical pieces for social: tutorials, unboxings, voice-overs, promos and brand content.',
    },
    includes: {
      es: ['Edición de reels', 'Subtítulos y tipografía animada', 'Portadas', 'Adaptación de formatos'],
      en: ['Reel editing', 'Subtitles and animated type', 'Covers', 'Format adaptation'],
    },
    image: 'reel-ecommerce',
    projects: ['edicion-de-video'],
  },
];

export const legacyService = Object.fromEntries(services.flatMap((s) => s.legacy.map((l) => [l, s.slug])));

export const processIntro = {
  es: 'Las grandes marcas empiezan con una idea. Nuestro proceso combina estrategia, exploración y diseño para transformarla en una identidad visual con propósito y personalidad.',
  en: 'Great brands start with an idea. Our process blends strategy, exploration and design to turn it into a visual identity with purpose and personality.',
};

export const process = [
  {
    title: { es: 'Descubrimiento', en: 'Discovery' },
    subtitle: { es: 'Comenzamos con una conversación.', en: 'It all starts with a conversation.' },
    text: {
      es: 'Conocemos tu marca, su historia, sus objetivos y lo que quieres transmitir. A través de un brief inicial definimos las bases y necesidades del proyecto.',
      en: 'We get to know your brand, its story, its goals and what you want to say. With an initial brief we set the foundations and needs of the project.',
    },
  },
  {
    title: { es: 'Dirección creativa', en: 'Creative direction' },
    subtitle: { es: 'Encontramos el concepto perfecto.', en: 'We find the perfect concept.' },
    text: {
      es: 'Investigamos tu mercado, exploramos referencias y construimos una dirección visual que conecta la esencia de tu marca con una propuesta diferenciadora.',
      en: 'We research your market, explore references and build a visual direction that connects the essence of your brand with a proposal that stands out.',
    },
  },
  {
    title: { es: 'Desarrollo visual', en: 'Visual development' },
    subtitle: { es: 'Convertimos las ideas en identidad.', en: 'We turn ideas into identity.' },
    text: {
      es: 'Diseñamos y desarrollamos la propuesta visual, trabajando cada elemento con intención. Presentamos el concepto y refinamos los detalles a través de rondas de revisión.',
      en: 'We design and develop the visual proposal, crafting every element with intention. We present the concept and refine the details through rounds of feedback.',
    },
  },
  {
    title: { es: 'Entrega final', en: 'Final delivery' },
    subtitle: { es: 'Tu proyecto está listo para ver el mundo.', en: 'Your project is ready to meet the world.' },
    text: {
      es: 'Organizamos y entregamos los archivos finales, las versiones de tu identidad y una guía de uso para que puedas implementar tu marca con coherencia y confianza.',
      en: 'We organise and deliver the final files, every version of your identity and a usage guide so you can roll out your brand with consistency and confidence.',
    },
  },
];

// Cinta de servicios
export const ribbon = {
  es: ['Branding', 'Packaging', 'Dirección de arte', 'Redes sociales', 'Edición de video', 'Papelería', 'Diseño web'],
  en: ['Branding', 'Packaging', 'Art direction', 'Social media', 'Video editing', 'Stationery', 'Web design'],
};
