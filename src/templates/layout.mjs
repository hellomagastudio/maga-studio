import { site } from '../data/site.mjs';
import { header, footer, esc, star } from './components.mjs';

/**
 * Documento base. path = ruta sin prefijo de idioma (p. ej. '/servicios/').
 */
export function layout(ctx, { title, description, path, body, bodyClass = '', ogImage = '/assets/brand/og.jpg', jsonld = [], noindex = false }) {
  const { lang, t } = ctx;
  const fullTitle = path === '/' ? `Maga Studio — ${ctx.pick(site.tagline)}` : `${title} — Maga Studio`;
  const url = site.url + ctx.u(path);
  const desc = description || ctx.pick(site.description);
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#studio`,
    name: site.name,
    url: site.url,
    description: ctx.pick(site.description),
    email: site.email,
    image: site.url + '/assets/brand/og.jpg',
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'CO' },
    founder: { '@type': 'Person', name: site.founder, jobTitle: t('Diseñadora de marcas', 'Brand designer') },
    sameAs: site.social.map((s) => s.url),
  };
  const ld = [org, ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');

  return `<!doctype html>
<html lang="${lang === 'en' ? 'en' : 'es-CO'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${site.url}${path}">
<link rel="alternate" hreflang="en" href="${site.url}/en${path}">
<link rel="alternate" hreflang="x-default" href="${site.url}${path}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#2F171E">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_CO'}">
<meta property="og:site_name" content="Maga Studio">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/instrument-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=${ctx.version}">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>
<body class="${bodyClass}" id="top">
<a class="skip-link" href="#main">${t('Saltar al contenido', 'Skip to content')}</a>
${header(ctx, path)}
<main id="main">
${body}
</main>
${footer(ctx)}
<div class="cursor" aria-hidden="true">${star({ size: 22 })}</div>
<script src="/assets/js/main.js?v=${ctx.version}" defer></script>
</body>
</html>
`;
}
