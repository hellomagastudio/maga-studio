// Generador estático de Maga Studio. Sin dependencias: `node build.mjs`.
// Compila las páginas de src/pages a HTML en dist/ y copia los recursos.
import { rmSync, mkdirSync, writeFileSync, cpSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from './src/data/site.mjs';
import { projects } from './src/data/projects.mjs';
import { home } from './src/pages/home.mjs';
import { workIndex, caseStudy, socialPage, videoPage } from './src/pages/work.mjs';
import { servicesPage } from './src/pages/services.mjs';
import { aboutPage } from './src/pages/about.mjs';
import { contactPage, notFound } from './src/pages/contact.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');

const version = createHash('sha1')
  .update(readFileSync(join(src, 'assets/css/main.css')))
  .update(readFileSync(join(src, 'assets/js/main.js')))
  .digest('hex')
  .slice(0, 8);
const ctx = { version };

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });
cpSync(join(src, 'static'), out, { recursive: true });

const pages = [
  ['/', home(ctx)],
  ['/proyectos/', workIndex(ctx)],
  ['/proyectos/social-media/', socialPage(ctx)],
  ['/proyectos/edicion-de-video/', videoPage(ctx)],
  ...projects.map((p) => [`/proyectos/${p.slug}/`, caseStudy(p, ctx)]),
  ['/servicios/', servicesPage(ctx)],
  ['/sobre-mi/', aboutPage(ctx)],
  ['/contacto/', contactPage(ctx)],
];

for (const [path, html] of pages) {
  const dir = join(out, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}
writeFileSync(join(out, '404.html'), notFound(ctx));

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p]) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p.split('/').length > 3 ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`,
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`✓ ${pages.length + 1} páginas generadas en dist/ (v${version})`);
