// Imágenes del sitio que no vienen del portafolio (publicaciones por nicho, portadas de reels,
// retrato e insignia de Canva), siempre en su resolución original:
// - JPG y WebP se copian tal cual, byte a byte.
// - PNG se convierte a WebP SIN PÉRDIDA (mismos píxeles, conserva la transparencia).
// Genera src/data/images.json con el archivo y las medidas de cada imagen.
// Uso: node scripts/site-originals.mjs <carpeta-raw>   (la exportación original de Canva: media/ y video/)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = process.argv[2];
if (!raw) throw new Error('Indica la carpeta raw de la exportación de Canva');
const out = join(root, 'src/assets/img');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const size = (f) => execFileSync('identify', ['-ping', '-format', '%w %h', f + '[0]']).toString().split(' ').map(Number);
const manifest = {};

function add(name, file) {
  const [w, h] = size(file);
  const ext = extname(file).toLowerCase();
  let dest;
  if (ext === '.png') {
    dest = `${name}.webp`;
    execFileSync('convert', [file, '-define', 'webp:lossless=true', '-define', 'webp:exact=true', '-quality', '100', join(out, dest)]);
  } else {
    dest = name + ext.replace('.jpeg', '.jpg');
    copyFileSync(file, join(out, dest));
  }
  manifest[name] = { file: dest, w, h };
}

const map = JSON.parse(readFileSync(join(root, 'scripts/asset-map.json'), 'utf8'));
for (const [name, file] of Object.entries(map)) if (name !== 'leis') add(name, join(raw, 'media', file));
for (const r of JSON.parse(readFileSync(join(root, 'scripts/reels.json'), 'utf8'))) add(`reel-${r.slug}`, join(raw, 'video', r.poster));
add('leis', join(root, 'originales/maga-portafolio/05-sobre-mi/leis-foto.jpg'));
for (const f of readdirSync(join(root, 'originales/tienda'))) add('tienda-' + f.replace(/\.[a-z]+$/i, ''), join(root, 'originales/tienda', f));

// Insignia Canva Creator LATAM: PNG con transparencia → WebP sin pérdida
const badge = join(root, 'originales/maga-portafolio/05-sobre-mi/canva-creator-latam.png');
execFileSync('convert', [badge, '-define', 'webp:lossless=true', '-define', 'webp:exact=true', '-quality', '100', join(root, 'src/assets/brand/canva-creator-latam.webp')]);

writeFileSync(join(root, 'src/data/images.json'), JSON.stringify(manifest, null, 1));
console.log('imágenes:', Object.keys(manifest).length);
