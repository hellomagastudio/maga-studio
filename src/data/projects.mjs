// Proyectos y casos de estudio.
// Todo el contenido sale del material publicado en el sitio anterior
// (nombres, productos y textos visibles en las piezas). Revisa y amplía
// "context", "concept" y "solution" con la información real de cada encargo.
//
// discipline: identidad | packaging | digital | social | video
// gallery: filas con layout "full" | "pair" | "pair-offset" | "trio"

export const projects = [
  {
    slug: 'champagne-pages',
    name: 'Champagne Pages',
    industry: 'Papelería y planners',
    categories: ['Identidad de marca', 'Monograma', 'Diseño editorial'],
    discipline: ['identidad', 'digital'],
    summary: 'Identidad y monograma para una línea de planners y journals.',
    theme: { bg: '#3a151b', fg: '#efe4e2', accent: '#a9c6e3' },
    cover: 'champagne-planners',
    hero: 'champagne-logo',
    context:
      'Champagne Pages es una marca de planners y journals: Weekly Planner, Daily Wellness Planner, Dream Life Planner y un Manifestation Journal en formato digital. La identidad tenía que funcionar igual de bien en una portada impresa que en la pantalla de una tablet.',
    concept:
      'El monograma superpone las dos iniciales para que se lean fluidas y equilibradas, sin perder legibilidad. Las curvas se refinaron para reflejar la suavidad y la elegancia de la marca, mientras el trazo vertical de la “P” ancla la composición y le da estabilidad.',
    solution:
      'Un marco envolvente convierte el monograma en un sello: más icónico y contenido, listo para aplicaciones pequeñas como íconos de app, portadas o detalles sutiles. El logotipo en versales de alto contraste convive con una paleta de vino profundo, azul empolvado, rosa antiguo y verde oliva.',
    applications: ['Logotipo', 'Monograma sello', 'Portadas de planners', 'Journal digital'],
    gallery: [
      { layout: 'full', images: ['champagne-logo'] },
      { layout: 'full', images: ['champagne-monogram'] },
      { layout: 'pair-offset', images: ['champagne-tablet', 'champagne-planners'] },
    ],
  },
  {
    slug: 'the-habit-base',
    name: 'The Habit Base',
    industry: 'Bienestar',
    categories: ['Identidad de marca', 'Diseño editorial', 'Social media'],
    discipline: ['identidad', 'social'],
    summary: 'Una marca de bienestar construida alrededor de los hábitos.',
    theme: { bg: '#3f432e', fg: '#eeeadd', accent: '#d9cdb4' },
    cover: 'habit-book',
    hero: 'habit-logo',
    context:
      'The Habit Base es una marca de bienestar centrada en los hábitos. Su identidad acompaña un wellness book y una línea de contenido para redes con mensajes como “Mind. Body. Soul. Aligned.”',
    concept:
      'Verde oliva, tonos tierra y círculos concéntricos que remiten a los ciclos y a la rutina. El logotipo combina una serif de alto contraste con un trazo caligráfico en la palabra “Habit”, como una firma.',
    solution:
      'El sistema va del objeto impreso —una portada en lino donde el círculo es el único gráfico— a una retícula de piezas para Instagram que alterna fotografía, frases tipográficas y diagramas circulares.',
    applications: ['Logotipo', 'Wellness book', 'Sistema para Instagram'],
    gallery: [
      { layout: 'full', images: ['habit-logo'] },
      { layout: 'full', images: ['habit-book'] },
      { layout: 'full', images: ['habit-social'] },
    ],
  },
  {
    slug: 'bare-skin',
    name: 'Bare Skin',
    industry: 'Skincare',
    categories: ['Identidad de marca', 'Packaging', 'Social media'],
    discipline: ['identidad', 'packaging', 'social'],
    summary: 'Una rutina simple, una marca que se dice en voz baja.',
    theme: { bg: '#e6e2dc', fg: '#1d1b1a', accent: '#1d1b1a' },
    cover: 'bare-serum',
    focus: '22% 50%',
    hero: 'bare-logo',
    context:
      'Bare Skin es una línea de cuidado facial de cuatro productos —Gentle Cleanser, Essence Serum, Bean Cream y Daily Protection— planteada como “una rutina simple para cada tipo de piel”.',
    concept:
      '“Calm starts with less.” Un logotipo en minúsculas, redondo y directo, y una paleta de blancos, grises cálidos y negro que le deja todo el protagonismo a la piel.',
    solution:
      'El packaging combina una sans limpia con una serif itálica para el nombre de cada producto. El sistema se traslada a historias de Instagram con fotografía cercana y titulares cortos.',
    applications: ['Logotipo', 'Packaging', 'Historias de Instagram', 'Piezas de campaña'],
    gallery: [
      { layout: 'full', images: ['bare-logo'] },
      { layout: 'full', images: ['bare-serum'] },
      { layout: 'pair', images: ['bare-routine', 'bare-stories'] },
    ],
  },
  {
    slug: 'aire',
    name: 'Aire',
    industry: 'Lifestyle',
    categories: ['Identidad de marca', 'Papelería', 'Moodboard'],
    discipline: ['identidad'],
    summary: 'Una identidad que respira: ligera, serena, casi táctil.',
    theme: { bg: '#a3adb5', fg: '#1f2429', accent: '#f1efe9' },
    cover: 'aire-cards',
    hero: 'aire-logo',
    context:
      'Aire nace de un moodboard de lifestyle: luz natural, lino, agua, espacios de trabajo tranquilos y una paleta de azules grisáceos y crema.',
    concept:
      'El nombre pide ligereza. El logotipo usa una serif de contraste fino con una “A” caligráfica que respira, y un monograma circular para las aplicaciones más pequeñas.',
    solution:
      'Papelería en relieve sobre papel crema y azul, donde el logotipo se lee más por textura que por color.',
    applications: ['Moodboard', 'Logotipo', 'Monograma', 'Papelería en relieve'],
    gallery: [
      { layout: 'full', images: ['aire-logo'] },
      { layout: 'full', images: ['aire-moodboard'] },
      { layout: 'pair-offset', images: ['aire-cards', 'aire-logo-blue'] },
    ],
  },
  {
    slug: 'onar',
    name: 'Onar',
    industry: 'Belleza y cuidado personal',
    categories: ['Identidad de marca', 'Packaging', 'Papelería'],
    discipline: ['identidad', 'packaging'],
    summary: '“Shine your beauty”: una marca sobria que habla de brillo.',
    theme: { bg: '#25292c', fg: '#ecebe8', accent: '#cfcac2' },
    cover: 'onar-products',
    hero: 'onar-cards',
    context:
      'Onar —“Shine your beauty”— es una marca de cuidado personal con crema, tubo, frasco dispensador y jabón.',
    concept:
      'Un logotipo de alto contraste en minúsculas que se puede apilar (“on / ar”) y un pequeño destello como símbolo. Blanco, negro y gris piedra: una paleta sobria para una marca que habla de brillo.',
    solution:
      'El packaging alterna bloques de blanco y negro entre envases y cajas, y la versión apilada del logotipo funciona como sello en tarjetas y frentes de caja.',
    applications: ['Logotipo', 'Packaging', 'Tarjetas'],
    gallery: [
      { layout: 'full', images: ['onar-products'] },
      { layout: 'full', images: ['onar-lineup'] },
      { layout: 'full', images: ['onar-cards'] },
    ],
  },
  {
    slug: 'botanical-repair',
    name: 'Botanical Repair',
    industry: 'Cuidado capilar natural',
    categories: ['Diseño de empaque'],
    discipline: ['packaging'],
    summary: 'Empaque con alma de herbolario para una línea capilar natural.',
    theme: { bg: '#8b947d', fg: '#f4f2ea', accent: '#f4f2ea' },
    cover: 'botanical-box',
    hero: 'botanical-bottle',
    context:
      'Empaque para un sérum capilar reparador y un agua de rosas, ambos con ingredientes 100 % naturales: aceite de argán, extracto de romero, vitamina E, lavanda y ortiga.',
    concept:
      'Ilustración botánica de línea fina y un monograma dentro de un arco: un lenguaje de herbolario, delicado y honesto.',
    solution:
      'Una caja troquelada con ilustraciones que recorren todas sus caras y la información organizada con una jerarquía clara. La etiqueta del frasco repite el monograma y las ilustraciones para que la línea se reconozca como familia.',
    applications: ['Caja plegable', 'Etiqueta', 'Monograma'],
    gallery: [{ layout: 'pair-offset', images: ['botanical-box', 'botanical-bottle'] }],
  },
  {
    slug: 'astro',
    name: 'Astro',
    industry: 'Joyería',
    categories: ['Diseño digital', 'Landing page'],
    discipline: ['digital'],
    summary: 'Una landing page cálida y táctil para una marca de joyería.',
    theme: { bg: '#d8cec6', fg: '#2a2421', accent: '#6f6a55' },
    cover: 'astro-desktop',
    hero: 'astro-phone',
    context:
      'Landing page para Astro, una marca de joyería: nueva colección, piezas destacadas, cuidado de las joyas, novedades y una cápsula de joyas.',
    concept:
      'Una dirección de arte cálida y táctil —manos, oro, lino— y una tipografía fina que deja respirar al producto.',
    solution:
      'Secciones modulares en arena, crema y verde oliva, y un diseño que se adapta a móvil sin perder el ritmo editorial.',
    applications: ['Landing page desktop', 'Versión móvil'],
    gallery: [
      { layout: 'full', images: ['astro-desktop'] },
      { layout: 'pair', images: ['astro-full', 'astro-phone'] },
    ],
  },
];

// Colecciones: Social media y Edición de video.
export const social = {
  slug: 'social-media',
  name: 'Social media',
  industry: 'Varios nichos',
  categories: ['Dirección de arte', 'Diseño para redes'],
  discipline: ['social'],
  summary: 'Sistemas de contenido para Instagram con una línea visual propia para cada nicho.',
  theme: { bg: '#e6e3da', fg: '#2a1a1e', accent: '#47252f' },
  cover: 'social-hero',
  intro:
    'Cada nicho pide un tono distinto. Estas colecciones muestran cómo una misma retícula puede sentirse íntima, energética, aspiracional o espontánea según la tipografía, el color y la fotografía.',
  groups: [
    { title: 'Podcast', note: 'Redes sociales → podcast', images: ['podcast-1', 'podcast-2', 'podcast-3', 'podcast-4', 'podcast-5', 'podcast-6'] },
    { title: 'Fitness & wellness', note: 'Fitness → wellness', images: ['fitness-1', 'fitness-2', 'fitness-3', 'fitness-4', 'fitness-5', 'fitness-6'] },
    { title: 'Marca personal', note: 'Contenido educativo y de autoridad', images: ['personal-1', 'personal-2', 'personal-3', 'personal-4', 'personal-5', 'personal-6', 'personal-7', 'personal-8', 'personal-9'] },
    { title: 'Lifestyle', note: 'Viajes y día a día · Medellín', images: ['lifestyle-1', 'lifestyle-2', 'lifestyle-3', 'lifestyle-4', 'lifestyle-5', 'lifestyle-6'] },
  ],
};

export const reels = {
  slug: 'edicion-de-video',
  name: 'Edición de video',
  industry: 'Varios nichos',
  categories: ['Dirección de arte', 'Reels'],
  discipline: ['video'],
  summary: 'Reels verticales: ritmo, subtítulos y tipografía en movimiento.',
  theme: { bg: '#2a1a1e', fg: '#f3f1ea', accent: '#c9aecb' },
  cover: 'reel-ecommerce',
  intro:
    'Nueve formatos, nueve ritmos. De tutoriales y unboxing a voice over y piezas para e-commerce: edición pensada para retener, con subtítulos y tipografía integrados en la imagen.',
  items: [
    { slug: 'tutoriales', label: 'Tutoriales' },
    { slug: 'contenido', label: 'Contenido' },
    { slug: 'unboxing', label: 'Unboxing' },
    { slug: 'voice-over', label: 'Voice over' },
    { slug: 'promocion', label: 'Promoción' },
    { slug: 'bienestar', label: 'Bienestar' },
    { slug: 'moda-lifestyle', label: 'Moda & lifestyle' },
    { slug: 'inspiracional', label: 'Inspiracional' },
    { slug: 'ecommerce', label: 'E-commerce' },
  ],
};

export const disciplines = [
  { key: 'all', label: 'Todo' },
  { key: 'identidad', label: 'Identidad' },
  { key: 'packaging', label: 'Packaging' },
  { key: 'digital', label: 'Digital' },
  { key: 'social', label: 'Social media' },
  { key: 'video', label: 'Video' },
];
