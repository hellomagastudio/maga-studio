// Generador estático de Maga Studio. Sin dependencias: `node build.mjs`.
// Genera el sitio en español (raíz) y en inglés (/en/) dentro de dist/.
import { rmSync, mkdirSync, writeFileSync, cpSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from './src/data/site.mjs';
import { brands, hiddenSlugs } from './src/data/brands.mjs';
import { LANGS, makeCtx } from './src/i18n.mjs';
import { home } from './src/pages/home.mjs';
import { workIndex, caseStudy, socialPage, videoPage } from './src/pages/work.mjs';
import { servicesPage } from './src/pages/services.mjs';
import { aboutPage } from './src/pages/about.mjs';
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
// Las marcas ocultas no se publican: se retiran sus imágenes de dist/.
for (const f of readdirSync(join(out, 'assets/img/pf'))) {
  if (hiddenSlugs.some((s) => f.startsWith(s + '-'))) rmSync(join(out, 'assets/img/pf', f));
}

const routes = (ctx) => [
  ['/', () => home(ctx)],
  ['/proyectos/', () => workIndex(ctx)],
  ['/proyectos/social-media/', () => socialPage(ctx)],
  ['/proyectos/edicion-de-video/', () => videoPage(ctx)],
  ...brands.map((b) => [`/proyectos/${b.slug}/`, () => caseStudy(ctx, b)]),
  ['/servicios/', () => servicesPage(ctx)],
  ['/tienda/', () => shopPage(ctx)],
  ['/sobre-mi/', () => aboutPage(ctx)],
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

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`✓ ${all.length + 1} páginas generadas en dist/ (ES + EN, v${version})`);
