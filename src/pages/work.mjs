import { layout } from '../templates/layout.mjs';
import { img, arrow, ctaBlock, esc, projectCard, ratio } from '../templates/components.mjs';
import { projects, social, reels, disciplines } from '../data/projects.mjs';
import { site } from '../data/site.mjs';

const all = [...projects, social, reels];

/* ---------- Índice de proyectos ---------- */
export function workIndex(ctx) {
  // Ritmo editorial: cada tarjeta ocupa un ancho distinto en la retícula.
  const rhythm = ['w7', 'w5 drop', 'w5', 'w7 drop-sm', 'w6', 'w6 drop', 'w8', 'w4 drop', 'w12'];
  const sizes = { w4: '(min-width: 900px) 33vw, 94vw', w5: '(min-width: 900px) 42vw, 94vw', w6: '(min-width: 900px) 50vw, 94vw', w7: '(min-width: 900px) 58vw, 94vw', w8: '(min-width: 900px) 66vw, 94vw', w12: '94vw' };
  const cards = all
    .map((p, i) => {
      const r = rhythm[i % rhythm.length];
      return projectCard(p, { index: String(i + 1).padStart(2, '0'), cls: `reveal ${r}`, sizes: sizes[r.split(' ')[0]], eager: i < 2 });
    })
    .join('');

  const body = `
<section class="page-hero page-hero--band page-hero--lila container">
  <p class="label reveal">Selected work — ${all.length} proyectos</p>
  <h1 class="page-hero__title reveal">Proyectos</h1>
  <p class="page-hero__lead reveal">Identidades, empaques, piezas digitales y contenido. Una selección del trabajo de Maga Studio, presentada como merece cada marca.</p>
</section>
<section class="container work-index" aria-labelledby="work-list-title">
  <h2 class="visually-hidden" id="work-list-title">Lista de proyectos</h2>
  <div class="filters reveal" role="group" aria-label="Filtrar por disciplina" data-filters>
    ${disciplines.map((d, i) => `<button type="button" class="filter${i === 0 ? ' is-active' : ''}" data-filter="${d.key}" aria-pressed="${i === 0}">${d.label}</button>`).join('')}
  </div>
  <p class="visually-hidden" aria-live="polite" data-filter-status></p>
  <div class="work-grid" data-work-grid>${cards}</div>
</section>
${ctaBlock()}`;

  return layout({
    title: 'Proyectos',
    description: 'Proyectos de identidad de marca, diseño de empaques, diseño digital, social media y edición de video de Maga Studio.',
    path: '/proyectos/',
    current: '/proyectos/',
    bodyClass: 'page-work',
    version: ctx.version,
    body,
  });
}

/* ---------- Galería ---------- */
function galleryRow(row, theme) {
  const sizesFor = { full: '(min-width: 1400px) 1320px, 94vw', pair: '(min-width: 900px) 47vw, 94vw', 'pair-offset': '(min-width: 900px) 47vw, 94vw', trio: '(min-width: 900px) 31vw, 94vw', single: '(min-width: 900px) 50vw, 94vw' };
  const figs = row.images
    .map(
      (n) => `<figure class="gallery__item reveal" style="--bg:${theme.bg};--ar:${ratio(n)}">
      <button class="zoomable" type="button" data-lightbox="${n}" aria-label="Ampliar imagen">${img(n, { sizes: sizesFor[row.layout] })}</button>
    </figure>`,
    )
    .join('');
  return `<div class="gallery gallery--${row.layout}">${figs}</div>`;
}

function nextOf(slug) {
  const i = all.findIndex((p) => p.slug === slug);
  return all[(i + 1) % all.length];
}

function nextBlock(p) {
  const n = nextOf(p.slug);
  return `
<nav class="next" aria-label="Siguiente proyecto" style="--next-bg:${n.theme.bg};--next-fg:${n.theme.fg}">
  <a href="/proyectos/${n.slug}/" class="next__link">
    <span class="label">Siguiente proyecto</span>
    <span class="next__title">${esc(n.name)} ${arrow('next__arrow')}</span>
    <span class="next__cat">${esc(n.categories.join(' · '))}</span>
    <span class="next__media">${img(n.cover, { sizes: '(min-width: 900px) 40vw, 90vw', alt: '' })}</span>
  </a>
</nav>`;
}

function caseHero(p, heroImage) {
  return `
<header class="case-hero" style="--case-bg:${p.theme.bg};--case-fg:${p.theme.fg};--case-accent:${p.theme.accent}">
  <div class="container case-hero__grid">
    <nav class="breadcrumb" aria-label="Ruta"><a href="/proyectos/">Proyectos</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.name)}</span></nav>
    <h1 class="case-hero__title" style="view-transition-name: title-${p.slug}">${esc(p.name)}</h1>
    <p class="case-hero__summary">${esc(p.summary)}</p>
    <figure class="case-hero__media">${img(heroImage, { sizes: '(min-width: 1400px) 1320px, 94vw', eager: true, priority: true })}</figure>
  </div>
</header>`;
}

function metaList(p, extra = []) {
  const rows = [
    ['Proyecto', p.name],
    ['Industria', p.industry],
    ['Categoría', p.categories.join(', ')],
    ...extra,
  ];
  return `<dl class="case-meta">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}

function caseLd(p) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.name,
    about: p.industry,
    genre: p.categories.join(', '),
    description: p.summary,
    url: `${site.url}/proyectos/${p.slug}/`,
    image: `${site.url}/assets/img/${p.cover}-1200.webp`,
    creator: { '@id': `${site.url}/#studio` },
  };
}

function crumbsLd(p) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Proyectos', item: site.url + '/proyectos/' },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${site.url}/proyectos/${p.slug}/` },
    ],
  };
}

/* ---------- Caso de estudio ---------- */
export function caseStudy(p, ctx) {
  // La imagen del hero no se repite en la galería.
  const rows = p.gallery
    .map((r) => {
      const images = r.images.filter((n) => n !== p.hero);
      return { layout: images.length === 1 && r.images.length > 1 ? 'single' : r.layout, images };
    })
    .filter((r) => r.images.length);
  const [first, ...rest] = rows;
  const body = `
<article class="case">
  ${caseHero(p, p.hero)}
  <section class="container case-intro">
    ${metaList(p, [['Aplicaciones', p.applications.join(', ')]])}
    <div class="case-text">
      <div class="case-text__block reveal"><h2 class="label">(A) Contexto</h2><p>${esc(p.context)}</p></div>
      <div class="case-text__block reveal"><h2 class="label">(B) Concepto creativo</h2><p>${esc(p.concept)}</p></div>
    </div>
  </section>
  <section class="container case-gallery" aria-label="Galería de aplicaciones">
    ${first ? galleryRow(first, p.theme) : ''}
    <div class="case-text case-text--solo">
      <div class="case-text__block reveal"><h2 class="label">(C) Solución visual</h2><p class="case-text__big">${esc(p.solution)}</p></div>
    </div>
    ${rest.map((r) => galleryRow(r, p.theme)).join('')}
  </section>
  ${nextBlock(p)}
</article>
${lightbox()}`;
  return layout({
    title: `${p.name} — ${p.categories[0]}`,
    description: `${p.name} (${p.industry}): ${p.summary} Caso de estudio de Maga Studio.`,
    path: `/proyectos/${p.slug}/`,
    current: '/proyectos/',
    bodyClass: 'page-case',
    version: ctx.version,
    ogImage: `/assets/img/${p.cover}-1200.webp`,
    theme: p.theme.bg,
    jsonld: [caseLd(p), crumbsLd(p)],
    body,
  });
}

/* ---------- Social media ---------- */
export function socialPage(ctx) {
  const p = social;
  const groups = p.groups
    .map(
      (g, gi) => `
  <section class="collection" aria-labelledby="g-${gi}">
    <header class="collection__head reveal">
      <span class="collection__n">0${gi + 1}</span>
      <h2 class="collection__title" id="g-${gi}">${esc(g.title)}</h2>
      <p class="collection__note">${esc(g.note)}</p>
    </header>
    <div class="post-grid post-grid--${g.images.length === 9 ? 'nine' : 'six'}">
      ${g.images.map((n) => `<figure class="post reveal"><button class="zoomable" type="button" data-lightbox="${n}" aria-label="Ampliar publicación">${img(n, { sizes: '(min-width: 900px) 30vw, 46vw' })}</button></figure>`).join('')}
    </div>
  </section>`,
    )
    .join('');
  const body = `
<article class="case">
  ${caseHero(p, 'social-hero')}
  <section class="container case-intro">
    ${metaList(p, [['Formatos', 'Publicaciones, carruseles e historias']])}
    <div class="case-text"><div class="case-text__block reveal"><h2 class="label">Sobre esta colección</h2><p>${esc(p.intro)}</p></div></div>
  </section>
  <div class="container">${groups}</div>
  ${nextBlock(p)}
</article>
${lightbox()}`;
  return layout({
    title: 'Social media',
    description: 'Diseño para redes sociales: sistemas de contenido para podcast, fitness y wellness, marca personal y lifestyle. Maga Studio.',
    path: `/proyectos/${p.slug}/`,
    current: '/proyectos/',
    bodyClass: 'page-case page-social',
    version: ctx.version,
    ogImage: '/assets/img/social-hero-1200.webp',
    theme: p.theme.bg,
    jsonld: [caseLd(p), crumbsLd(p)],
    body,
  });
}

/* ---------- Edición de video ---------- */
export function videoPage(ctx) {
  const p = reels;
  const items = p.items
    .map(
      (r, i) => `
    <figure class="reel reveal">
      <figcaption class="reel__label"><span>${String(i + 1).padStart(2, '0')}</span> ${esc(r.label)}</figcaption>
      <div class="reel__frame" data-reel>
        <video playsinline preload="none" poster="/assets/img/reel-${r.slug}-720.webp" data-src="/assets/video/${r.slug}.mp4" aria-label="Reel: ${esc(r.label)}"></video>
        <button type="button" class="reel__play" data-reel-play aria-label="Reproducir reel: ${esc(r.label)}"><span aria-hidden="true">▶</span></button>
      </div>
    </figure>`,
    )
    .join('');
  const body = `
<article class="case">
  <header class="case-hero case-hero--video" style="--case-bg:${p.theme.bg};--case-fg:${p.theme.fg};--case-accent:${p.theme.accent}">
    <div class="container case-hero__grid">
      <nav class="breadcrumb" aria-label="Ruta"><a href="/proyectos/">Proyectos</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.name)}</span></nav>
      <h1 class="case-hero__title" style="view-transition-name: title-${p.slug}">${esc(p.name)}</h1>
      <p class="case-hero__summary">${esc(p.summary)}</p>
    </div>
  </header>
  <section class="container case-intro">
    ${metaList(p, [['Formato', 'Reels verticales 9:16']])}
    <div class="case-text"><div class="case-text__block reveal"><h2 class="label">Sobre esta colección</h2><p>${esc(p.intro)}</p></div></div>
  </section>
  <section class="container reels" aria-label="Reels">${items}</section>
  ${nextBlock(p)}
</article>`;
  return layout({
    title: 'Edición de video',
    description: 'Edición de video y reels verticales: tutoriales, unboxing, voice over, promoción, bienestar, moda, inspiracional y e-commerce. Maga Studio.',
    path: `/proyectos/${p.slug}/`,
    current: '/proyectos/',
    bodyClass: 'page-case page-video',
    version: ctx.version,
    ogImage: '/assets/img/reel-ecommerce-720.webp',
    theme: p.theme.bg,
    jsonld: [caseLd(p), crumbsLd(p)],
    body,
  });
}

export function lightbox() {
  return `
<dialog class="lightbox" data-lightbox-dialog aria-label="Imagen ampliada">
  <button type="button" class="lightbox__close" data-lightbox-close aria-label="Cerrar">Cerrar ✕</button>
  <img alt="" data-lightbox-img>
</dialog>`;
}
