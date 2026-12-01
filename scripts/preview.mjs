// Genera una copia de dist/ con rutas relativas para previsualizar el sitio
// fuera de un servidor web (p. ej. una vista previa alojada). Uso: node scripts/preview.mjs <salida>
import { cpSync, rmSync, readFileSync, writeFileSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = process.argv[2];
const MAXW = 1200;
rmSync(out, { recursive: true, force: true });
cpSync(join(root, 'dist'), out, { recursive: true });
for (const f of ['404.html', '_headers', 'sitemap.xml', 'robots.txt', 'site.webmanifest', 'icon-512.png', 'apple-touch-icon.png', 'assets/brand/og.jpg']) rmSync(join(out, f), { force: true });
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const used = new Set();
const fix = (url, pre) => {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  const m = url.match(/^([^?#]*)(.*)$/);
  let path = m[1];
  if (path.endsWith('/')) path += 'index.html';
  path = path.replace(/^\//, '');
  used.add(path);
  return pre + path + m[2];
};
for (const file of walk(out).filter((f) => f.endsWith('.html'))) {
  const pre = relative(dirname(file), out).split('\\').join('/');
  const p = pre ? pre + '/' : '';
  let html = readFileSync(file, 'utf8');
  // Una sola versión por imagen (la mayor ≤ MAXW) para aligerar la vista previa.
  const best = (set) => {
    const items = set.split(', ').map((x) => x.split(' ')).map(([u, w]) => [u, parseInt(w)]);
    const ok = items.filter(([, w]) => w <= MAXW);
    return (ok.length ? ok.at(-1) : items[0])[0];
  };
  html = html.replace(/<img([^>]*?) src="([^"]+)" srcset="([^"]+)"/g, (_, pre, src, set) => {
    const one = best(set);
    return `<img${pre} src="${fix(one, p)}"`;
  });
  html = html.replace(/ sizes="[^"]*"/g, '');
  html = html.replace(/ (href|src|poster|data-src)="(\/[^"]*)"/g, (_, a, u) => ` ${a}="${fix(u, p)}"`);
  html = html.replace(/ data-endpoint="[^"]*"/, ' data-endpoint=""');
  html = html.replace(/<link rel="(canonical|manifest|apple-touch-icon)"[^>]*>\n?/g, '');
  if (file === join(out, 'index.html')) {
    // La página principal se envuelve en un esqueleto al publicarse: solo cabecera + contenido.
    html = html.replace(/<!doctype html>\s*<html[^>]*>\s*<head>/i, '').replace(/<\/head>\s*<body[^>]*>/i, '').replace(/<\/body>\s*<\/html>\s*$/i, '');
    html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="claude:viewport-fit-sides" content="cover">');
  }
  writeFileSync(file, html);
}
let css = readFileSync(join(out, 'assets/css/main.css'), 'utf8');
css = css.replace(/url\('\/assets\/fonts\//g, "url('../fonts/");
writeFileSync(join(out, 'assets/css/main.css'), css);
['assets/css/main.css', 'assets/js/main.js', 'assets/fonts/instrument-serif-latin-400-italic.woff2', 'assets/fonts/instrument-sans-latin-500-normal.woff2', 'assets/fonts/instrument-serif-latin-400-normal.woff2', 'assets/fonts/instrument-sans-latin-400-normal.woff2'].forEach((f) => used.add(f));
let removed = 0;
for (const f of walk(join(out, 'assets'))) {
  const rel = relative(out, f).split('\\').join('/');
  if (!used.has(rel)) { unlinkSync(f); removed++; }
}
const files = walk(out);
console.log(`preview: ${files.length} archivos, ${(files.reduce((a, f) => a + statSync(f).size, 0) / 1e6).toFixed(1)} MB (eliminados ${removed})`);
