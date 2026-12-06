import { layout } from '../templates/layout.mjs';
import { img, arrow, esc, brandCard, stacks, reelsGrid, closing } from '../templates/components.mjs';
import { featured, more } from '../data/brands.mjs';
import { social, reels } from '../data/collections.mjs';
import { site } from '../data/site.mjs';

const lightbox = (ctx) => `
<dialog class="lightbox" data-lightbox-dialog aria-label="${ctx.t('Imagen ampliada', 'Enlarged image')}">
  <button type="button" class="lightbox__close" data-lightbox-close>${ctx.t('Cerrar', 'Close')} ✕</button>
  <img alt="" data-lightbox-img>
  <button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="${ctx.t('Imagen anterior', 'Previous image')}">${arrow('arrow lightbox__arrow--prev')}</button>
  <button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="${ctx.t('Imagen siguiente', 'Next image')}">${arrow()}</button>
  <p class="lightbox__count" data-lightbox-count aria-live="polite"></p>
</dialog>`;

const crumbs = (ctx, name, slug) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: ctx.t('Inicio', 'Home'), item: site.url + ctx.u('/') },
    { '@type': 'ListItem', position: 2, name: ctx.t('Proyectos', 'Work'), item: site.url + ctx.u('/proyectos/') },
    { '@type': 'ListItem', position: 3, name, item: site.url + ctx.u(`/proyectos/${slug}/`) },
  ],
});

/* ---------- Índice de proyectos (portafolio) ---------- */
// Posiciones del collage del hero (imágenes cuadradas): [izquierda %, arriba %, ancho vw, velocidad parallax]
// Tamaños un 15 % mayores que la versión anterior.
const COLLAGE = [
  [3, 6, 10.9, 0.12], [62, 2, 9.8, -0.08], [84, 26, 10.9, 0.16], [21, 63, 10.4, -0.1],
  [5, 64, 10.9, 0.06], [45, 76, 9.8, 0.14], [69, 60, 10.9, -0.12], [33, 3, 8, 0.1],
];
// Fondo del hero: portada destacada clara y de alta resolución, sin texto grande al centro (Ouro, 4800 px).
const HERO_BG = featured.find((b) => b.slug === 'ouro');
const FIVERR = 'https://www.fiverr.com/users/leis123/portfolio';

export function workIndex(ctx) {
  const { t, u, pick } = ctx;
  const filters = [
    ['all', t('Todo', 'All')],
    ['branding', 'Branding'],
    ['packaging', 'Packaging'],
    ['otros', t('Otros: papelería y digital', 'Other: stationery & digital')],
  ];
  const collage = featured.slice(0, COLLAGE.length).map((b, i) => {
    const [x, y, w, s] = COLLAGE[i];
    return `<a class="collage__item" href="${u(`/proyectos/${b.slug}/`)}" style="--x:${x}%;--y:${y}%;--w:${w}vw;--s:${s};--focus:${b.focus}" data-parallax tabindex="-1" aria-hidden="true">${img(ctx, 'pf/' + b.cover.id, { alt: '' })}</a>`;
  }).join('');
  const slide = (b) => `
    <article class="slide">
      <a class="slide__media" href="${u(`/proyectos/${b.slug}/`)}" tabindex="-1" aria-hidden="true" style="--focus:${b.focus}">${img(ctx, 'pf/' + b.cover.id, { alt: '' })}</a>
      <h3 class="slide__name" style="view-transition-name: t-${b.slug}">${esc(b.name)}</h3>
      ${pick(b.category) ? `<p class="slide__ind">${esc(pick(b.category))}</p>` : ''}
      ${pick(b.line) ? `<p class="slide__desc">${esc(pick(b.line))}</p>` : ''}
      <a class="slide__link link" href="${u(`/proyectos/${b.slug}/`)}">${t('Ver proyecto', 'View project')} ${arrow()}<span class="visually-hidden">: ${esc(b.name)}</span></a>
    </article>`;

  const body = `
<section class="band band--cream folio-hero" aria-labelledby="folio-title">
  <div class="folio-hero__bg" aria-hidden="true">${img(ctx, 'pf/' + HERO_BG.cover.id, { alt: '', eager: true })}</div>
  <div class="collage" aria-hidden="true">${collage}</div>
  <div class="container folio-hero__inner">
    <p class="label reveal">[ ${t('Portafolio', 'Portfolio')} ]</p>
    <h1 class="display folio-hero__title reveal" id="folio-title">${t('Mi <em>portafolio</em>', 'My <em>portfolio</em>')}</h1>
  </div>
</section>

<section class="band band--lila" aria-labelledby="designed-title">
  <div class="container">
    <p class="label reveal">[ ${t('Proyectos', 'Projects')} ]</p>
    <h2 class="h1 folio-title reveal" id="designed-title">${t('Marcas que <em>diseñé</em>', 'Brands I <em>designed</em>')}</h2>
  </div>
  <div class="slider" data-slider>
    <div class="slider__track" data-slider-track tabindex="0" aria-label="${t('Casos destacados (desliza horizontalmente)', 'Featured cases (scroll horizontally)')}">${featured.map(slide).join('')}</div>
    <div class="container slider__foot">
      <div class="slider__bar" aria-hidden="true"><span data-slider-thumb></span></div>
      <p class="slider__hint">${t('Desliza para ver más', 'Swipe to see more')} ${arrow()}</p>
    </div>
  </div>
</section>

<section class="band band--dark work-index" aria-labelledby="more-title">
  <div class="container">
    <header class="band-head band-head--split">
      <div>
        <p class="label reveal">[ ${t('Galería', 'Gallery')} ]</p>
        <h2 class="h1 reveal" id="more-title">${t('Otros <em>proyectos</em>', 'Other <em>projects</em>')}</h2>
      </div>
      <div class="filters filters--light" role="group" aria-label="${t('Filtrar por disciplina', 'Filter by discipline')}" data-filters>
        ${filters.map(([k, l], i) => `<button type="button" class="filter${i === 0 ? ' is-active' : ''}" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
      </div>
    </header>
    <p class="visually-hidden" aria-live="polite" data-filter-status></p>
    <div class="work-group" data-group>
      <div class="more-grid">${more.map((b) => `<div class="reveal" data-card>${brandCard(ctx, b, { size: 'sm' })}</div>`).join('')}</div>
    </div>
    <div class="center-row">
      <a class="btn btn--lila" href="${FIVERR}" target="_blank" rel="noopener">${t('Ver en Fiverr', 'See on Fiverr')} ${arrow()}</a>
    </div>
    <header class="band-head folio-collections"><p class="label reveal">[ ${t('Colecciones', 'Collections')} ]</p><h2 class="h2 reveal" id="col-title">${t('Redes y <em>video</em>', 'Social & <em>video</em>')}</h2></header>
    <div class="collections">
      <a class="collection-card reveal" href="${u('/proyectos/social-media/')}">
        <span class="collection-card__media">${img(ctx, 'podcast-1', { alt: '' })}${img(ctx, 'fitness-1', { alt: '' })}</span>
        <span class="h3">${pick(social.name)}</span><span class="link link--light">${t('Ver más', 'See more')} ${arrow()}</span>
      </a>
      <a class="collection-card reveal" href="${u('/proyectos/edicion-de-video/')}">
        <span class="collection-card__media">${img(ctx, 'reel-unboxing', { alt: '' })}${img(ctx, 'reel-moda-lifestyle', { alt: '' })}</span>
        <span class="h3">${pick(reels.name)}</span><span class="link link--light">${t('Ver reels', 'See reels')} ${arrow()}</span>
      </a>
    </div>
  </div>
</section>

${closing(ctx)}`;
  return layout(ctx, {
    title: t('Portafolio', 'Portfolio'),
    description: t('Portafolio de Maga Studio: marcas diseñadas por Leis, entre branding, packaging y diseños personalizados.', 'Maga Studio portfolio: brands designed by Leis across branding, packaging and custom design.'),
    path: '/proyectos/',
    bodyClass: 'page-work',
    body,
  });
}

/* ---------- Página interna de proyecto (estructura editorial tipo ficha) ---------- */
export function caseStudy(ctx, b) {
  const { t, u, pick } = ctx;
  const idx = featured.indexOf(b);
  const prev = featured[(idx - 1 + featured.length) % featured.length];
  const next = featured[(idx + 1) % featured.length];
  const category = pick(b.category);
  const text = (pick(b.text) || []).filter(Boolean);
  // Galería: todas en 4:3 en cuadrícula pareja; las muy verticales van completas, aparte.
  // Las verticales moderadas (fotos 4:5 o 3:4) van en pareja, en vertical, para no recortarlas a 4:3.
  const isTall = (im) => im.h / im.w > 1.6;
  const isPortrait = (im) => im.h / im.w > 1.1 && !isTall(im);
  const ordered = [b.cover, ...b.images.filter((im) => im.id !== b.cover.id)];
  const grid = ordered.filter((im) => !isTall(im) && !isPortrait(im));
  const portraits = ordered.filter(isPortrait);
  const tall = ordered.filter(isTall);
  const figure = (im, cls) => `<figure class="${cls} reveal">
      <button class="zoomable" type="button" data-lightbox aria-label="${t('Ampliar imagen', 'Enlarge image')}">${img(ctx, 'pf/' + im.id, { alt: im.alt ? pick(im.alt) : b.name })}</button>
    </figure>`;
  const body = `
<article class="case">
  <header class="band band--cream case-head">
    <div class="container case-head__grid">
      <div class="case-head__main">
        <nav class="breadcrumb" aria-label="${t('Ruta', 'Breadcrumb')}"><a href="${u('/proyectos/')}">${t('Proyectos', 'Work')}</a> / <span aria-current="page">${esc(b.name)}</span></nav>
        <p class="label">[ ${t('Proyecto', 'Project')} ${String(idx + 1).padStart(2, '0')} ]</p>
        <h1 class="display case-head__title" style="view-transition-name: t-${b.slug}">${esc(b.name)}</h1>
        ${category ? `<p class="case-head__cat">${esc(category)}</p>` : ''}
      </div>
      ${text.length ? `<div class="case-head__text" lang="${ctx.lang}">${text.map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
    </div>
  </header>
  <section class="band band--cream case-body" aria-label="${t('Galería', 'Gallery')}">
    <div class="container">
      ${b.mood ? b.mood.map((row) => `<div class="case-mood">${row.map((im) => figure(im, 'case-fig').replace('<figure class="case-fig', `<figure style="--r:${(im.ratio || im.w / im.h).toFixed(4)}${im.zoom ? `;--z:${im.zoom}` : ''}" class="case-fig${im.ratio ? ' case-fig--crop' : ''}${im.zoom ? ' case-fig--zoom' : ''}`)).join('')}</div>`).join('') : `<div class="case-grid${portraits.length && grid.length % 2 ? ' case-grid--wide-last' : ''}">${grid.map((im) => figure(im, 'case-fig')).join('')}</div>
      ${portraits.length ? `<div class="case-pair">${portraits.map((im) => figure(im, 'case-fig')).join('')}</div>` : ''}`}
      ${tall.length ? `<div class="case-tall">${tall.map((im) => figure(im, 'case-fig case-fig--tall')).join('')}</div>` : ''}
    </div>
  </section>
  <nav class="band band--lila case-nav" aria-label="${t('Más proyectos', 'More projects')}">
    <div class="container case-nav__grid">
      <a class="case-nav__link" href="${u(`/proyectos/${prev.slug}/`)}"><span class="label">← ${t('Anterior', 'Previous')}</span><span class="h2">${esc(prev.name)}</span></a>
      <div class="case-nav__center">
        <a class="btn btn--dark" href="${u('/contacto/')}">${t('Quiero una marca así', 'I want a brand like this')} ${arrow()}</a>
        <a class="link" href="${u('/proyectos/')}">${t('Volver a proyectos', 'Back to projects')}</a>
      </div>
      <a class="case-nav__link case-nav__link--next" href="${u(`/proyectos/${next.slug}/`)}"><span class="label">${t('Siguiente', 'Next')} →</span><span class="h2">${esc(next.name)}</span></a>
    </div>
  </nav>
</article>
${lightbox(ctx)}`;
  return layout(ctx, {
    title: category ? `${b.name} — ${category}` : b.name,
    description: t(`${b.name}${category ? ` (${category.toLowerCase()})` : ''}: proyecto de Maga Studio.`, `${b.name}${category ? ` (${category.toLowerCase()})` : ''}: a Maga Studio project.`),
    path: `/proyectos/${b.slug}/`,
    bodyClass: 'page-case',
    ogImage: `/assets/img/pf/${b.cover.file}`,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'CreativeWork', name: b.name, ...(category ? { genre: category } : {}), url: site.url + u(`/proyectos/${b.slug}/`), creator: { '@id': `${site.url}/#studio` } },
      crumbs(ctx, b.name, b.slug),
    ],
    body,
  });
}

/* ---------- Redes sociales ---------- */
export function socialPage(ctx) {
  const { t, pick } = ctx;
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <nav class="breadcrumb" aria-label="${t('Ruta', 'Breadcrumb')}"><a href="${ctx.u('/proyectos/')}">${t('Proyectos', 'Work')}</a> / <span aria-current="page">${pick(social.name)}</span></nav>
    <h1 class="display reveal" style="view-transition-name: t-social-media">${t('Redes <em>sociales</em>', 'Social <em>media</em>')}</h1>
    <p class="lead page-hero__lead reveal">${pick(social.intro)}</p>
  </div>
</section>
<section class="band band--cream" aria-labelledby="niches-title">
  <div class="container"><h2 class="visually-hidden" id="niches-title">${t('Nichos', 'Niches')}</h2>${stacks(ctx)}</div>
</section>
${closing(ctx, { title: t('¿Tu feed necesita <em>magia</em>?', 'Does your feed need <em>magic</em>?'), tone: 'dark' })}`;
  return layout(ctx, {
    title: pick(social.name),
    description: t('Diseño para redes sociales por nichos: podcast, fitness y wellness, marca personal, lifestyle y plantillas.', 'Social media design by niche: podcast, fitness & wellness, personal brand, lifestyle and templates.'),
    path: '/proyectos/social-media/',
    bodyClass: 'page-social',
    jsonld: [crumbs(ctx, pick(social.name), 'social-media')],
    body,
  });
}

/* ---------- Edición de video ---------- */
export function videoPage(ctx) {
  const { t, pick } = ctx;
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <nav class="breadcrumb" aria-label="${t('Ruta', 'Breadcrumb')}"><a href="${ctx.u('/proyectos/')}">${t('Proyectos', 'Work')}</a> / <span aria-current="page">${pick(reels.name)}</span></nav>
    <h1 class="display reveal" style="view-transition-name: t-edicion-de-video">${t('Edición de <em>video</em>', 'Video <em>editing</em>')}</h1>
    <p class="lead page-hero__lead reveal">${pick(reels.intro)}</p>
  </div>
</section>
<section class="band band--dark band--flush" aria-label="Reels">
  <div class="container">${reelsGrid(ctx)}</div>
</section>
${closing(ctx)}`;
  return layout(ctx, {
    title: pick(reels.name),
    description: t('Edición de reels: tutoriales, unboxing, voice over, promoción, bienestar, moda, inspiracional y e-commerce.', 'Reel editing: tutorials, unboxing, voice-over, promo, wellbeing, fashion, inspirational and e-commerce.'),
    path: '/proyectos/edicion-de-video/',
    bodyClass: 'page-video',
    jsonld: [crumbs(ctx, pick(reels.name), 'edicion-de-video')],
    body,
  });
}
