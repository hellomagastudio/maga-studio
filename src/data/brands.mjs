// Marcas del portafolio.
// Las imágenes salen de src/data/portfolio.json (generado por scripts/import-portfolio.mjs
// desde originales/maga-portafolio). Los textos de cada caso viven en ./projects-content.mjs.
import { readFileSync } from 'node:fs';
import { content } from './projects-content.mjs';

const raw = JSON.parse(readFileSync(new URL('./portfolio.json', import.meta.url), 'utf8'));

// Las 8 marcas destacadas (en este orden). Son las únicas con página interna.
export const featuredOrder = [
  'champagne-pages', 'ouro', 'intro-glow', 'bare-skin',
  'atelaye', 'the-habit-base', 'aire', 'inner-elixir',
];

// "Otros proyectos": galería sin página interna.
// El orden alterna tonos (oscuros, claros y de color) para que nunca queden juntas
// dos portadas parecidas en 2, 3 ni 4 columnas. Portada = mockup; hover = logo cuando existe.
// cover / hover: nombre del archivo original (sin extensión) dentro de la carpeta de la marca.
export const others = [
  { slug: 'almazen', cover: 'almazen-empaque-01', hover: 'almazen-identidad-03' },
  { slug: 'astro', cover: 'astro-digital-01', hover: 'astro-digital-02' },
  { slug: 'botanical-repair', cover: 'botanical-repair-empaque-03', hover: 'botanical-repair-empaque-01' },
  { slug: 'hayan', cover: 'hayan-empaque-01' },
  { slug: 'luxe-styling', cover: 'luxe-styling-identidad-02', hover: 'luxe-styling-identidad-01' },
  { slug: 'anka', cover: 'anka-empaque-01', hover: 'anka-empaque-02' },
  { slug: 'kooch-y-co', cover: 'kooch-y-co-empaque-01' },
  { slug: 'roam-society', cover: 'roam-society-identidad-01', hover: 'roam-society-identidad-02', hoverFocus: '50% 0%' },
  { slug: 'koala-drinks', cover: 'koala-drinks-empaque-01', hover: 'koala-drinks-identidad-01' },
  { slug: 'mylk-mate', cover: 'mylk-mate-empaque-01', hover: 'mylk-mate-identidad-01' },
  { slug: 'peppy-ram', cover: 'peppy-ram-empaque-01', hover: 'peppy-ram-empaque-02' },
  { slug: 'ne-y-sens', cover: 'ne-y-sens-empaque-01' },
  { slug: 'nuo-gallery', cover: 'nuo-gallery-identidad-01', hover: 'nuo-gallery-identidad-03' },
  { slug: 'melu-bonilla', cover: 'melu-bonilla-identidad-01', hover: 'melu-bonilla-identidad-02' },
];

// Portada de las destacadas: número de imagen dentro de la carpeta (1 = primera, en orden alfabético).
const covers = { 'bare-skin': 4, aire: 2, 'champagne-pages': 1, ouro: 3 };

// Todo lo que no está en estas dos listas no se publica (sus archivos siguen en originales/).
const published = new Set([...featuredOrder, ...others.map((o) => o.slug)]);
export const hiddenSlugs = raw.brands.map((b) => b.slug).filter((s) => !published.has(s));

export const disciplineLabel = {
  branding: { es: 'Branding', en: 'Branding' },
  packaging: { es: 'Packaging', en: 'Packaging' },
  papeleria: { es: 'Papelería', en: 'Stationery' },
  digital: { es: 'Digital', en: 'Digital' },
  redes: { es: 'Redes sociales', en: 'Social media' },
};
// Grupo para los filtros de la galería: branding, packaging u otros.
const group = (d) => (d === 'branding' || d === 'packaging' ? d : 'otros');

const base = (im) => im.original.split('/').pop().replace(/\.[a-z]+$/i, '');
// Galería tipo moodboard (opcional): filas de imágenes a la misma altura, cada una en su formato
// original (sin recortes). Nombres = archivo original sin extensión; { name, ratio } muestra esa imagen
// en otro formato y { name, zoom } la acerca desde el centro (recortes solo en pantalla: el archivo se publica completo).
const moodboards = {
  'champagne-pages': [
    [{ name: 'champagne-pages-identidad-18', zoom: 1.4 }, 'champagne-pages-identidad-14'],
    [{ name: 'champagne-pages-identidad-08', ratio: 21 / 9 }],
    ['champagne-pages-identidad-05', 'champagne-pages-identidad-06', 'champagne-pages-identidad-13'],
    ['champagne-pages-identidad-17', 'champagne-pages-identidad-16', 'champagne-pages-identidad-15'],
  ],
};

// Texto alternativo de cada imagen (SEO y accesibilidad). Sin texto, la imagen usa el nombre de la marca.
const alts = {
  'champagne-pages-identidad-18': { es: 'Monograma CP de Champagne Pages en letras caligráficas color vino dentro de un marco ovalado, sobre fondo azul claro.', en: 'CP monogram logo in burgundy calligraphic letters inside an oval frame on a light blue background.' },
  'champagne-pages-identidad-14': { es: 'Dos planners de espiral sobre una base color vino: uno azul claro con lunares vino y otro con rayas vino y rosa y el monograma CP, junto a clips, tijeras y café.', en: 'Two spiral planners on a burgundy desk mat: one light blue with burgundy polka dots, one with burgundy and pink stripes and a CP monogram, with paper clips, scissors and coffee.' },
  'champagne-pages-identidad-08': { es: 'Logotipo de Champagne Pages en letras serif azul claro con detalles caligráficos sobre fondo vino.', en: 'Champagne Pages wordmark logo in light blue serif letters with calligraphic details on a burgundy background.' },
  'champagne-pages-identidad-05': { es: 'Mujer sonriente sosteniendo dos cuadernos de Champagne Pages: un Daily Planner con rayas vino y rosa y un Manifestation Journal azul claro.', en: 'Smiling woman holding two journals: a burgundy and pink striped Daily Planner and a light blue Manifestation Journal by Champagne Pages.' },
  'champagne-pages-identidad-06': { es: 'Mano colocando una tarjeta de calendario de escritorio de enero de 2026 con forma de arco, monograma CP y borde a cuadros vino y azul, sobre una base de madera.', en: 'Hand placing a desk calendar card for January 2026 with an arch design, CP monogram and burgundy and blue checkered border on a wooden stand.' },
  'champagne-pages-identidad-13': { es: 'iPad con la portada del planner digital «weekly» con rayas a cuadros vino, rosa y crema, junto a un tubo rosa y un lápiz azul claro.', en: 'iPad showing a "weekly" digital planner cover with burgundy, pink and cream checkered stripes, next to a pink lip tube and a light blue stylus.' },
  'champagne-pages-identidad-17': { es: 'Stickers de planner rosa, verde, vino y azul claro con frases como «Happy Bday», «To Do», «Slow down» y «Time to pop the champagne» sobre fondo de rayas rosa y vino.', en: 'Pink, green, burgundy and light blue planner stickers with phrases like "Happy Bday", "To Do", "Slow down" and "Time to pop the champagne" on a pink and burgundy striped background.' },
  'champagne-pages-identidad-16': { es: 'Primer plano de una plancha de stickers de Champagne Pages con encabezado vino y stickers rosa, azul y verde como «Me time», «Day off», «Self care» y «Note to self».', en: 'Close-up of a Champagne Pages sticker sheet with a burgundy header and pink, blue and green planner stickers such as "Me time", "Day off", "Self care" and "Note to self".' },
  'champagne-pages-identidad-15': { es: 'Caja de envío color vino abierta con papel de seda azul claro de lunares vino, cerrado con un sticker redondo con el monograma CP.', en: 'Open burgundy mailer box with light blue polka-dot tissue paper sealed with a round burgundy sticker showing the CP monogram.' },
};

const empty = { category: { es: '', en: '' }, line: { es: '', en: '' }, text: { es: [], en: [] } };

export const featured = featuredOrder.map((slug) => {
  const b = raw.brands.find((x) => x.slug === slug);
  const cover = b.images[(covers[slug] || 1) - 1];
  const mood = moodboards[slug]?.map((row) => row.map((entry) => {
    const { name, ratio, zoom } = typeof entry === 'string' ? { name: entry } : entry;
    const im = b.images.find((x) => base(x) === name);
    if (!im) throw new Error(`moodboard ${slug}: no existe la imagen ${name}`);
    return { ...im, ratio, zoom, alt: alts[name] };
  }));
  return { ...b, cover, images: b.images, mood, focus: '50% 50%', page: true, ...(content[slug] || empty) };
});

export const more = others.map((o) => {
  const b = raw.brands.find((x) => x.slug === o.slug);
  const find = (name) => b.images.find((im) => base(im) === name);
  return { ...b, cover: find(o.cover), hover: o.hover ? find(o.hover) : null, focus: '50% 50%', hoverFocus: o.hoverFocus || '50% 50%', groups: [...new Set(b.disciplines.map(group))], page: false };
});

export const brands = [...featured, ...more];
export const bySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));

// Imágenes que el sitio publica (el resto de cada carpeta no se copia al build).
export const usedImageIds = new Set([
  ...featured.flatMap((b) => b.images.map((im) => im.id)),
  ...more.flatMap((b) => [b.cover, b.hover].filter(Boolean).map((im) => im.id)),
]);
