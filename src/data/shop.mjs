// Tienda: los productos se leen de contenido-sitio.txt (sección TIENDA), que se edita a mano.
// Las imágenes viven en src/assets/img/tienda/ y se publican tal cual (sin recomprimir).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { imageSize } from '../lib/image-size.mjs';

const root = new URL('../../', import.meta.url).pathname;
const imgDir = join(root, 'src/assets/img/tienda');

// Categorías (las etiquetas del archivo de contenido se comparan sin distinguir mayúsculas).
// Los filtros solo muestran las categorías que tienen al menos un producto.
export const categories = [
  { key: 'canva', label: { es: 'Plantillas de Canva', en: 'Canva templates' } },
  { key: 'invitaciones', label: { es: 'Invitaciones digitales', en: 'Digital invitations' } },
  { key: 'video', label: { es: 'Plantillas de video', en: 'Video templates' } },
  { key: 'digital', label: { es: 'Productos digitales', en: 'Digital products' } },
  { key: 'kits', label: { es: 'Kits de marca', en: 'Brand kits' } },
  { key: 'gratis', label: { es: 'Recursos gratuitos', en: 'Free resources' } },
];

const catKey = (label) => {
  const c = categories.find((x) => x.label.es.toLowerCase() === label.trim().toLowerCase() || x.label.en.toLowerCase() === label.trim().toLowerCase());
  if (!c) throw new Error(`contenido-sitio.txt: categoría desconocida "${label}"`);
  return c.key;
};

// Busca el archivo de una imagen por su nombre, con cualquier extensión (.png, .webp, .jpg).
const files = existsSync(imgDir) ? readdirSync(imgDir) : [];
function findImage(name) {
  const base = name.trim().replace(/\.(png|webp|jpe?g)$/i, '');
  const file = files.find((f) => f.replace(/\.(png|webp|jpe?g)$/i, '') === base);
  if (!file) return null;
  const { w, h } = imageSize(join(imgDir, file));
  return { src: `/assets/img/tienda/${file}`, w, h };
}

function parse() {
  const text = readFileSync(join(root, 'contenido-sitio.txt'), 'utf8');
  const section = (text.split('=== TIENDA ===')[1] || '').split(/\n=== /)[0];
  const blocks = section.split(/^\[PRODUCTO\]\s*$/m).slice(1);
  return blocks.map((block) => {
    const f = {};
    for (const line of block.split('\n')) {
      if (/^\s*#/.test(line)) continue;
      const m = line.match(/^\s*([a-záéíóúñ_]+)\s*:\s*(.*)$/i);
      if (m) f[m[1].toLowerCase()] = m[2].trim();
    }
    if (!f.nombre) return null;
    const names = (f.imagenes || '').split(',').map((s) => s.trim()).filter(Boolean);
    const focus = (f.enfoque || '').split(',').map((s) => s.trim());
    const wanted = names.map((n, k) => ({ name: n, focus: focus[k] || '50% 50%', file: findImage(n) }));
    return {
      category: catKey(f.categoria || ''),
      name: { es: f.nombre, en: f.nombre_en || f.nombre },
      url: f.enlace || '',
      price: f.precio || '',
      action: /^descarg|^download/i.test(f.boton || '') ? 'descargar' : 'comprar',
      images: wanted.filter((x) => x.file),       // las que ya existen
      missing: wanted.filter((x) => !x.file).map((x) => x.name),
    };
  }).filter(Boolean);
}

export const products = parse();
