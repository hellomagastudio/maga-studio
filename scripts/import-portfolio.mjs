// Importa la carpeta de originales (maga-portafolio) al sitio.
// - Crea src/data/portfolio.json con marcas, disciplinas, medidas y archivo de cada imagen.
// - No convierte nada: build.mjs copia cada ORIGINAL tal cual, byte a byte, a dist/assets/img/pf/<id>.<ext>
//   (sin reducir, sin recomprimir y sin cambiar de formato: webp y jpg se conservan).
// Uso: node scripts/import-portfolio.mjs   (requiere ImageMagick para leer las medidas)
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'originales/maga-portafolio');

const KIND = { identidad: 'branding', empaque: 'packaging', papeleria: 'papeleria', digital: 'digital', redes: 'redes' };
const isImg = (f) => /\.(webp|jpe?g|png|gif)$/i.test(f); // gif: animaciones (se publican tal cual)

async function size(file) {
  const { stdout } = await run('identify', ['-ping', '-format', '%w %h', file + '[0]']);
  return stdout.trim().split(' ').map(Number);
}

async function meta(file, id) {
  const [w, h] = await size(file);
  const ext = extname(file).toLowerCase().replace('.jpeg', '.jpg');
  return { id, w, h, file: id + ext };
}

const brands = [];
const brandDir = join(src, '01-marcas');
for (const folder of readdirSync(brandDir).sort()) {
  const dir = join(brandDir, folder);
  const [, order, slug] = folder.match(/^(\d+)-(.+)$/);
  const info = existsSync(join(dir, 'info.txt')) ? readFileSync(join(dir, 'info.txt'), 'utf8') : '';
  const field = (k) => (info.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'mi')) || [])[1]?.trim() || '';
  const name = (field('Marca') || slug).replace(/\s*\(.*\)\s*$/, '');
  const images = [];
  for (const [i, f] of readdirSync(dir).filter(isImg).sort().entries()) {
    const kind = (f.match(/-(identidad|empaque|papeleria|digital|redes)-\d+\./) || [])[1] || 'identidad';
    const m = await meta(join(dir, f), `${slug}-${String(i + 1).padStart(2, '0')}`);
    images.push({ ...m, kind: KIND[kind], original: `01-marcas/${folder}/${f}` });
  }
  brands.push({ slug, order: Number(order), name, disciplines: [...new Set(images.map((im) => im.kind))], images });
}

const social = [];
for (const f of readdirSync(join(src, '02-redes-sociales')).filter(isImg).sort()) {
  const id = 'redes-' + f.replace(/\.[a-z]+$/i, '').replace(/-redes-(\d+)$/, '-$1');
  social.push({ ...(await meta(join(src, '02-redes-sociales', f), id)), original: `02-redes-sociales/${f}` });
}

writeFileSync(join(root, 'src/data/portfolio.json'), JSON.stringify({ brands, social }, null, 1));
console.log(`✓ ${brands.length} marcas, ${brands.reduce((a, b) => a + b.images.length, 0)} imágenes, ${social.length} piezas de redes`);
