import { site } from '../data/site.mjs';
import { header, footer, esc } from './components.mjs';

/**
 * Documento base. Todas las páginas pasan por aquí: SEO, Open Graph,
 * datos estructurados, fuentes precargadas y scripts.
 */
export function layout({ title, description, path, body, current, bodyClass = '', ogImage = '/assets/brand/og.jpg', jsonld = [], version = '1', theme = '#47252f', noindex = false }) {
  const fullTitle = path === '/' ? `${site.name} — ${site.tagline}` : `${title} — ${site.name}`;
  const url = site.url + path;
  const desc = description || site.description;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#studio`,
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    image: site.url + '/assets/brand/og.jpg',
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'CO' },
    founder: { '@type': 'Person', name: site.founder, jobTitle: 'Diseñadora gráfica y directora creativa' },
    sameAs: site.social.map((s) => s.url),
    knowsAbout: ['Identidad de marca', 'Diseño de empaques', 'Dirección de arte', 'Diseño digital'],
  };
  const ld = [org, ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');

  return `<!doctype html>
<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="${theme}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${site.locale}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/instrument-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=${version}">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>
<body class="${bodyClass}" id="top">
<a class="skip-link" href="#main">Saltar al contenido</a>
${header(current)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/main.js?v=${version}" defer></script>
</body>
</html>
`;
}
