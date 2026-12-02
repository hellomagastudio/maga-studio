// Generador estático de Maga Studio. Sin dependencias: `node build.mjs`.
// Genera el sitio en español (raíz) y en inglés (/en/) dentro de dist/.
import { rmSync, mkdirSync, writeFileSync, cpSync, readFileSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from './src/data/site.mjs';
import { featured, usedImageIds } from './src/data/brands.mjs';
import { services } from './src/data/services.mjs';
import { products } from './src/data/shop.mjs';
for (const sv of services) if (sv.image?.startsWith('pf/')) usedImageIds.add(sv.image.slice(3));
import { LANGS, makeCtx } from './src/i18n.mjs';
import { home } from './src/pages/home.mjs';
import { workIndex, caseStudy, socialPage, videoPage } from './src/pages/work.mjs';
import { servicesPage } from './src/pages/services.mjs';
import { contactPage, notFound } from './src/pages/contact.mjs';
import { shopPage } from './src/pages/shop.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');

const version = createHash('sha1')
  .update(readFileSync(join(src, 'assets/css/main.css')))
  .update(readFileSync(join(src, 'assets/js/main.js')))
  .digest('hex')
  .slice(0, 8);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });
cpSync(join(src, 'static'), out, { recursive: true });
// Portafolio: se copia cada imagen ORIGINAL usada, byte a byte (sin reducir ni recomprimir).
const pf = JSON.parse(readFileSync(join(src, 'data/portfolio.json'), 'utf8'));
mkdirSync(join(out, 'assets/img/pf'), { recursive: true });
const originals = join(root, 'originales/maga-portafolio');
for (const im of [...pf.brands.flatMap((b) => b.images).filter((im) => usedImageIds.has(im.id)), ...pf.social]) {
  copyFileSync(join(originals, im.original), join(out, 'assets/img/pf', im.file));
}

const routes = (ctx) => [
  ['/', () => home(ctx)],
  ['/proyectos/', () => workIndex(ctx)],
  ['/proyectos/social-media/', () => socialPage(ctx)],
  ['/proyectos/edicion-de-video/', () => videoPage(ctx)],
  ...featured.map((b) => [`/proyectos/${b.slug}/`, () => caseStudy(ctx, b)]),
  ['/servicios/', () => servicesPage(ctx)],
  ['/tienda/', () => shopPage(ctx)],
  ['/contacto/', () => contactPage(ctx)],
];

const all = [];
for (const lang of LANGS) {
  const ctx = makeCtx(lang, version);
  for (const [path, render] of routes(ctx)) {
    const full = ctx.u(path);
    mkdirSync(join(out, full), { recursive: true });
    writeFileSync(join(out, full, 'index.html'), render());
    all.push(full);
  }
}
writeFileSync(join(out, '404.html'), notFound(makeCtx('es', version)));
writeFileSync(join(out, 'en/404.html'), notFound(makeCtx('en', version)));

// /sobre-mi/ ya no existe: su contenido vive en el inicio. Redirección para enlaces antiguos
// (regla del servidor en _redirects + página de respaldo que no entra al sitemap).
const redirects = [['/sobre-mi/', '/#sobre-mi'], ['/en/sobre-mi/', '/en/#about']];
writeFileSync(join(out, '_redirects'), redirects.flatMap(([from, to]) => [`${from} ${to} 301`, `${from.replace(/\/$/, '')} ${to} 301`]).join('\n') + '\n');
for (const [from, to] of redirects) {
  mkdirSync(join(out, from), { recursive: true });
  writeFileSync(join(out, from, 'index.html'), `<!doctype html><html lang="${from.startsWith('/en/') ? 'en' : 'es'}"><head><meta charset="utf-8"><title>Maga Studio</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${site.url}${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><a href="${to}">Maga Studio</a></body></html>\n`);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
// GitHub Pages: dominio propio y sin procesado de Jekyll (respeta carpetas y archivos tal cual)
writeFileSync(join(out, 'CNAME'), new URL(site.url).host + '\n');
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
for (const p of products) if (p.missing.length) console.log(`  · Tienda: falta la imagen ${p.missing.join(', ')} (${p.name.es})`);
console.log(`✓ ${all.length + 1} páginas generadas en dist/ (ES + EN, v${version})`);
