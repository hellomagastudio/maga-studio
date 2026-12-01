// Servicios del estudio. "image" usa los nombres de src/data/images.json.
export const services = [
  {
    slug: 'identidad-de-marca',
    number: '01',
    name: 'Identidad de marca',
    short: 'Logotipo, monograma, color y tipografía: el sistema que hace que tu marca se reconozca en cualquier lugar.',
    description:
      'Partimos de quién eres y a quién quieres llegar para construir una identidad con concepto, no solo un logotipo bonito. El resultado es un sistema completo, coherente y fácil de aplicar.',
    deliverables: ['Concepto creativo y moodboard', 'Logotipo y variaciones', 'Monograma o símbolo', 'Paleta de color y tipografía', 'Papelería y aplicaciones', 'Guía de uso de marca'],
    image: 'champagne-logo',
    projects: ['champagne-pages', 'aire', 'the-habit-base'],
  },
  {
    slug: 'diseno-de-empaques',
    number: '02',
    name: 'Diseño de empaques',
    short: 'Cajas, etiquetas y sistemas de línea que se ven tan bien en el estante como en una foto de producto.',
    description:
      'El empaque es el primer contacto físico con tu marca. Diseñamos piezas que organizan bien la información, se sienten especiales en la mano y funcionan como familia cuando la línea crece.',
    deliverables: ['Arquitectura de línea', 'Diseño de cajas y etiquetas', 'Troqueles listos para imprenta', 'Mockups de presentación', 'Adaptación a nuevas referencias'],
    image: 'botanical-box',
    projects: ['botanical-repair', 'onar', 'bare-skin'],
  },
  {
    slug: 'direccion-de-arte',
    number: '03',
    name: 'Dirección de arte',
    short: 'La mirada que une fotografía, video y contenido para que todo lo que publica tu marca hable el mismo idioma.',
    description:
      'Definimos cómo se ve y cómo se mueve tu marca en redes: moodboards, líneas gráficas, plantillas y edición de reels con ritmo, subtítulos y tipografía integrada.',
    deliverables: ['Moodboards y dirección visual', 'Línea gráfica para redes', 'Plantillas para Instagram', 'Edición de video y reels', 'Guías para sesiones de foto'],
    image: 'habit-social',
    projects: ['social-media', 'edicion-de-video', 'the-habit-base'],
  },
  {
    slug: 'diseno-digital',
    number: '04',
    name: 'Diseño digital',
    short: 'Landing pages y piezas digitales con la misma sensibilidad editorial que una pieza impresa.',
    description:
      'Llevamos tu identidad a la pantalla: landing pages responsive, productos digitales como planners y journals, y recursos para campañas que convierten sin perder estética.',
    deliverables: ['Landing pages y sitios web', 'Diseño responsive', 'Productos digitales', 'Presentaciones y documentos', 'Piezas para campañas'],
    image: 'astro-desktop',
    projects: ['astro', 'champagne-pages'],
  },
];

export const process = [
  { n: '01', title: 'Escuchar', text: 'Una conversación para entender tu marca, tu público y lo que necesitas lograr.' },
  { n: '02', title: 'Explorar', text: 'Moodboard y concepto creativo: la dirección antes del diseño.' },
  { n: '03', title: 'Diseñar', text: 'Desarrollamos la propuesta y la afinamos contigo en rondas claras.' },
  { n: '04', title: 'Entregar', text: 'Archivos finales organizados y una guía para usarlos con confianza.' },
];
