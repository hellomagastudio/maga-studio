// Importa la carpeta de originales (maga-portafolio) al sitio.
// - Genera WebP en varios anchos para cada imagen (src/assets/img/pf/).
// - Crea src/data/portfolio.json con marcas, disciplinas e imágenes.
// Los originales se conservan intactos en originales/maga-portafolio.
// Uso: node scripts/import-portfolio.mjs   (requiere ImageMagick)
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'originales/maga-portafolio');
const out = join(root, 'src/assets/img/pf');
mkdirSync(out, { recursive: true });

const WIDTHS = [480, 800, 1200, 1800, 2400];
const KIND = { identidad: 'branding', empaque: 'packaging', papeleria: 'papeleria', digital: 'digital', redes: 'redes' };
const isImg = (f) => /\.(webp|jpe?g|png)$/i.test(f);
const jobs = [];

async function size(file) {
  const { stdout } = await run('identify', ['-format', '%w %h', file + '[0]']);
  return stdout.trim().split(' ').map(Number);
}

async function renditions(file, id) {
  const [w, h] = await size(file);
  const widths = [...new Set([...WIDTHS.filter((x) => x < w), Math.min(w, 2400)])].sort((a, b) => a - b);
  for (const rw of widths) {
    const dest = join(out, `${id}-${rw}.webp`);
    if (!existsSync(dest)) jobs.push(() => run('convert', [file + '[0]', '-strip', '-colorspace', 'sRGB', '-resize', `${rw}x`, '-quality', '80', '-define', 'webp:method=5', dest]));
  }
  return { id, w, h, widths };
}

const brands = [];
const brandDir = join(src, '01-marcas');
for (const folder of readdirSync(brandDir).sort()) {
  const dir = join(brandDir, folder);
  const [, order, slug] = folder.match(/^(\d+)-(.+)$/);
  const info = existsSync(join(dir, 'info.txt')) ? readFileSync(join(dir, 'info.txt'), 'utf8') : '';
  const field = (k) => (info.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'mi')) || [])[1]?.trim() || '';
  const name = (field('Marca') || slug).replace(/\s*\(.*\)\s*$/, '');
  const files = readdirSync(dir).filter(isImg).sort();
  const images = [];
  for (const [i, f] of files.entries()) {
    const kind = (f.match(/-(identidad|empaque|papeleria|digital|redes)-\d+\./) || [])[1] || 'identidad';
    const meta = await renditions(join(dir, f), `${slug}-${String(i + 1).padStart(2, '0')}`);
    images.push({ ...meta, kind: KIND[kind], original: `01-marcas/${folder}/${f}` });
  }
  const disciplines = [...new Set(images.map((im) => im.kind))];
  brands.push({
    slug, order: Number(order), name, disciplines, images,
    info: { industria: field('Industria'), categoria: field('Categoria'), ano: field('Ano'), cliente: field('Cliente \\(se puede mostrar\\?\\)'), contexto: '', concepto: '', solucion: '' },
  });
}

const social = [];
for (const f of readdirSync(join(src, '02-redes-sociales')).filter(isImg).sort()) {
  const id = 'redes-' + f.replace(/\.[a-z]+$/i, '').replace(/-redes-(\d+)$/, '-$1');
  social.push(await renditions(join(src, '02-redes-sociales', f), id));
}

// Conversión en paralelo
const POOL = 6;
let done = 0;
await Promise.all(Array.from({ length: POOL }, async () => {
  while (jobs.length) { await jobs.shift()(); done++; }
}));

writeFileSync(join(root, 'src/data/portfolio.json'), JSON.stringify({ brands, social }, null, 1));
console.log(`✓ ${brands.length} marcas, ${brands.reduce((a, b) => a + b.images.length, 0)} imágenes, ${social.length} piezas de redes, ${done} renditions nuevas`);
