// Marcas del portafolio.
// Las imágenes y disciplinas salen de src/data/portfolio.json (generado por
// scripts/import-portfolio.mjs desde originales/maga-portafolio).
// Aquí se edita lo editorial: orden destacado, portada y textos.
// Un campo vacío ('') se muestra en el sitio como "Por completar".
import { readFileSync } from 'node:fs';

const raw = JSON.parse(readFileSync(new URL('./portfolio.json', import.meta.url), 'utf8'));

// Marcas que NO se publican (sus archivos siguen en originales/, solo salen del sitio).
export const hiddenSlugs = ['banana-brunch', 'reinvent', 'academy-coffee-y-teas', 'boemia', 'bachelorella', 'roma', 'vesta-jewelry'];

// Los 12 casos que se muestran primero (en este orden). El resto va a "Más marcas".
export const featuredOrder = [
  'champagne-pages', 'ouro', 'intro-glow', 'bare-skin',
  'atelaye', 'the-habit-base', 'costal-colombia', 'inner-elixir',
  'aire', 'anmei-zhu', 'job1stop', 'aura-coffee',
];

// Portada: número de imagen dentro de la carpeta (1 = primera, en orden alfabético).
// Se elige la imagen más limpia y representativa: logo o producto principal.
const covers = {
  'bare-skin': 4, aire: 2, almazen: 4, astro: 2, 'aura-coffee': 2, 'anmei-zhu': 2,
  'champagne-pages': 3, job1stop: 1, 'luxe-styling': 3, 'melu-bonilla': 1, onar: 2, ouro: 3, 'roam-society': 2,
};
// Marcas que muestran solo la portada, sin galería.
const coverOnly = ['aura-coffee', 'job1stop'];
// Punto focal de la portada cuando se recorta (object-position). Por defecto, centro.
const focus = { 'roam-society': '50% 0%', pinou: '28% 50%' };

// Textos por marca. Completa: industria, ano, cliente, resumen, contexto, concepto, solucion.
// cover: índice de la imagen de portada (1 = primera). hover: imagen que aparece al pasar el mouse.
const editorial = {
  'champagne-pages': {
    industria: { es: 'Papelería y planners', en: 'Stationery & planners' },
    resumen: { es: 'Identidad y monograma para una línea de planners y journals.', en: 'Identity and monogram for a line of planners and journals.' },
    contexto: {
      es: 'Champagne Pages es una marca de planners y journals: Weekly Planner, Daily Wellness Planner, Dream Life Planner y un Manifestation Journal digital. La identidad tenía que funcionar igual de bien en una portada impresa que en una tablet.',
      en: 'Champagne Pages is a brand of planners and journals: Weekly Planner, Daily Wellness Planner, Dream Life Planner and a digital Manifestation Journal. The identity had to work just as well on a printed cover as on a tablet.',
    },
    concepto: {
      es: 'El monograma superpone las dos iniciales para que se lean fluidas y equilibradas sin perder legibilidad. El trazo vertical de la “P” ancla la composición y le da estabilidad.',
      en: 'The monogram layers both initials so they read fluid and balanced without losing legibility. The vertical stroke of the “P” anchors the composition and gives it stability.',
    },
    solucion: {
      es: 'Un marco envolvente convierte el monograma en un sello, listo para íconos de app, portadas o detalles sutiles. El logotipo en versales de alto contraste convive con vino profundo, azul empolvado, rosa antiguo y verde oliva.',
      en: 'An enclosing frame turns the monogram into a seal, ready for app icons, covers or subtle details. The high-contrast capital logotype lives alongside deep wine, powder blue, dusty rose and olive green.',
    },
  },
  'the-habit-base': {
    industria: { es: 'Bienestar', en: 'Wellness' },
    resumen: { es: 'Una marca de bienestar construida alrededor de los hábitos.', en: 'A wellness brand built around habits.' },
    contexto: {
      es: 'The Habit Base es una marca de bienestar centrada en los hábitos. Su identidad acompaña un wellness book y una línea de contenido para redes.',
      en: 'The Habit Base is a wellness brand centred on habits. Its identity carries a wellness book and a line of social content.',
    },
    concepto: {
      es: 'Verde oliva, tonos tierra y círculos concéntricos que remiten a los ciclos y a la rutina. El logotipo combina una serif de alto contraste con un trazo caligráfico en “Habit”.',
      en: 'Olive green, earth tones and concentric circles that speak of cycles and routine. The logotype pairs a high-contrast serif with a calligraphic stroke on “Habit”.',
    },
    solucion: {
      es: 'El sistema va del objeto impreso, una portada en lino con el círculo como único gráfico, a una retícula de piezas para Instagram que alterna fotografía y frases.',
      en: 'The system moves from the printed object, a linen cover with the circle as its only graphic, to an Instagram grid that alternates photography and quotes.',
    },
  },
  'bare-skin': {
    industria: { es: 'Skincare', en: 'Skincare' },
    resumen: { es: 'Una rutina simple, una marca que se dice en voz baja.', en: 'A simple routine, a brand that speaks softly.' },
    contexto: {
      es: 'Bare Skin es una línea de cuidado facial de cuatro productos: Gentle Cleanser, Essence Serum, Bean Cream y Daily Protection.',
      en: 'Bare Skin is a four-product skincare line: Gentle Cleanser, Essence Serum, Bean Cream and Daily Protection.',
    },
    concepto: {
      es: '“Calm starts with less.” Un logotipo en minúsculas, redondo y directo, y una paleta de blancos, grises cálidos y negro que deja el protagonismo a la piel.',
      en: '“Calm starts with less.” A rounded, direct lowercase logotype and a palette of whites, warm greys and black that lets the skin lead.',
    },
    solucion: {
      es: 'El packaging combina una sans limpia con una serif itálica para el nombre de cada producto, y el sistema se traslada a historias de Instagram.',
      en: 'The packaging pairs a clean sans with an italic serif for each product name, and the system carries over to Instagram stories.',
    },
  },
  aire: {
    industria: { es: 'Lifestyle', en: 'Lifestyle' },
    resumen: { es: 'Una identidad ligera, serena, casi táctil.', en: 'A light, calm, almost tactile identity.' },
    contexto: { es: 'Aire nace de un moodboard de lifestyle: luz natural, lino, agua y una paleta de azules grisáceos y crema.', en: 'Aire grows from a lifestyle moodboard: natural light, linen, water and a palette of greyish blues and cream.' },
    concepto: { es: 'El logotipo usa una serif de contraste fino con una “A” caligráfica, y un monograma circular para las aplicaciones pequeñas.', en: 'The logotype uses a fine-contrast serif with a calligraphic “A”, plus a circular monogram for small applications.' },
    solucion: { es: 'Papelería en relieve sobre papel crema y azul, donde el logotipo se lee más por textura que por color.', en: 'Embossed stationery on cream and blue paper, where the logo reads through texture more than colour.' },
  },
  onar: {
    industria: { es: 'Belleza y cuidado personal', en: 'Beauty & personal care' },
    resumen: { es: '“Shine your beauty”: una marca sobria que habla de brillo.', en: '“Shine your beauty”: a restrained brand about radiance.' },
    contexto: { es: 'Onar es una marca de cuidado personal con crema, tubo, frasco dispensador y jabón.', en: 'Onar is a personal-care brand with a cream, a tube, a pump bottle and a soap.' },
    concepto: { es: 'Un logotipo en minúsculas que se puede apilar (“on / ar”) y un pequeño destello como símbolo, en blanco, negro y gris piedra.', en: 'A lowercase logotype that stacks (“on / ar”) and a small sparkle as its symbol, in white, black and stone grey.' },
    solucion: { es: 'El packaging alterna bloques de blanco y negro entre envases y cajas; la versión apilada funciona como sello.', en: 'The packaging alternates black and white blocks across bottles and boxes; the stacked version works as a seal.' },
  },
  'botanical-repair': {
    industria: { es: 'Cuidado capilar natural', en: 'Natural hair care' },
    resumen: { es: 'Empaque con alma de herbolario para una línea capilar natural.', en: 'Herbalist-spirited packaging for a natural hair-care line.' },
    contexto: { es: 'Empaque para un sérum capilar reparador y un agua de rosas con ingredientes 100 % naturales.', en: 'Packaging for a repairing hair serum and a rosewater with 100% natural ingredients.' },
    concepto: { es: 'Ilustración botánica de línea fina y un monograma dentro de un arco.', en: 'Fine-line botanical illustration and a monogram inside an arch.' },
    solucion: { es: 'Una caja troquelada con ilustraciones en todas sus caras y una etiqueta que repite el monograma para que la línea se reconozca como familia.', en: 'A die-cut box illustrated on every side and a label that repeats the monogram so the line reads as one family.' },
  },
  astro: {
    industria: { es: 'Joyería', en: 'Jewellery' },
    resumen: { es: 'Una landing page cálida y táctil para una marca de joyería.', en: 'A warm, tactile landing page for a jewellery brand.' },
    contexto: { es: 'Landing page para Astro: nueva colección, piezas destacadas, cuidado de las joyas y novedades.', en: 'Landing page for Astro: new collection, featured pieces, jewellery care and new arrivals.' },
    concepto: { es: 'Manos, oro y lino, con una tipografía fina que deja respirar el producto.', en: 'Hands, gold and linen, with a fine typeface that lets the product breathe.' },
    solucion: { es: 'Secciones modulares en arena, crema y verde oliva, adaptadas a móvil sin perder el ritmo editorial.', en: 'Modular sections in sand, cream and olive, adapted to mobile without losing the editorial rhythm.' },
  },
};

export const disciplineLabel = {
  branding: { es: 'Branding', en: 'Branding' },
  packaging: { es: 'Packaging', en: 'Packaging' },
  papeleria: { es: 'Papelería', en: 'Stationery' },
  digital: { es: 'Digital', en: 'Digital' },
  redes: { es: 'Redes sociales', en: 'Social media' },
};

// Grupo principal para filtrar: branding, packaging u otros.
const group = (d) => (d === 'branding' || d === 'packaging' ? d : 'otros');

export const brands = raw.brands.filter((b) => !hiddenSlugs.includes(b.slug)).map((b) => {
  const e = editorial[b.slug] || {};
  const cover = b.images[(covers[b.slug] || 1) - 1];
  const images = coverOnly.includes(b.slug) ? [cover] : b.images;
  const hover = images.find((im) => im.id !== cover.id) || null;
  return {
    ...b,
    images,
    cover,
    hover,
    focus: focus[b.slug] || '50% 50%',
    groups: [...new Set(b.disciplines.map(group))],
    featured: featuredOrder.includes(b.slug),
    industria: e.industria || '',
    ano: e.ano || '',
    cliente: e.cliente || '',
    resumen: e.resumen || '',
    contexto: e.contexto || '',
    concepto: e.concepto || '',
    solucion: e.solucion || '',
  };
});

export const featured = featuredOrder.map((s) => brands.find((b) => b.slug === s)).filter(Boolean);
export const more = brands.filter((b) => !b.featured);
export const bySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));
export const socialExtra = raw.social;
