import { layout } from '../templates/layout.mjs';
import { img, imgMeta, arrow, esc, star, brandCard, stacks, todo, fill, closing } from '../templates/components.mjs';
import { brands, featured, more, disciplineLabel } from '../data/brands.mjs';
import { social, reels } from '../data/collections.mjs';
import { site } from '../data/site.mjs';

const lightbox = (ctx) => `
<dialog class="lightbox" data-lightbox-dialog aria-label="${ctx.t('Imagen ampliada', 'Enlarged image')}">
  <button type="button" class="lightbox__close" data-lightbox-close>${ctx.t('Cerrar', 'Close')} ✕</button>
  <img alt="" data-lightbox-img>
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

/* ---------- Índice de proyectos ---------- */
export function workIndex(ctx) {
  const { t, u } = ctx;
  const pairs = [];
  for (let i = 0; i < featured.length; i += 2) pairs.push(featured.slice(i, i + 2));
  const filters = [
    ['all', t('Todo', 'All')],
    ['branding', 'Branding'],
    ['packaging', 'Packaging'],
    ['otros', t('Otros: papelería y digital', 'Other: stationery & digital')],
  ];
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <p class="label reveal">${t('Portafolio', 'Portfolio')} · ${brands.length} ${t('marcas', 'brands')}</p>
    <h1 class="display reveal">${t('Marcas <em>diseñadas</em>', 'Designed <em>brands</em>')}</h1>
    <p class="lead page-hero__lead reveal">${t('Branding, packaging y piezas personalizadas. Primero, una selección de casos; después, todas las demás marcas.', 'Branding, packaging and custom pieces. First a selection of case studies, then every other brand.')}</p>
  </div>
</section>
<section class="band band--cream work-index">
  <div class="container">
    <div class="filters" role="group" aria-label="${t('Filtrar por disciplina', 'Filter by discipline')}" data-filters>
      ${filters.map(([k, l], i) => `<button type="button" class="filter${i === 0 ? ' is-active' : ''}" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
    </div>
    <p class="visually-hidden" aria-live="polite" data-filter-status></p>

    <section class="work-group" aria-labelledby="featured-title" data-group>
      <h2 class="label work-group__title" id="featured-title">${t('Casos destacados', 'Featured cases')}</h2>
      ${pairs.map((p, r) => `<div class="pair${r % 2 ? ' pair--flip' : ''}">${p.map((b, k) => `<div class="reveal" data-card>${brandCard(ctx, b, { index: String(r * 2 + k + 1).padStart(2, '0'), size: k === 0 ? 'lg' : 'md', eager: r === 0 })}</div>`).join('')}</div>`).join('')}
    </section>

    <section class="work-group" aria-labelledby="more-title" data-group>
      <h2 class="h2 work-group__head" id="more-title">${t('Más <em>marcas</em>', 'More <em>brands</em>')}</h2>
      <div class="more-grid">${more.map((b) => `<div class="reveal" data-card>${brandCard(ctx, b, { size: 'sm' })}</div>`).join('')}</div>
    </section>
  </div>
</section>
<section class="band band--dark" aria-labelledby="col-title">
  <div class="container">
    <header class="band-head"><h2 class="h2 reveal" id="col-title">${t('Colecciones', 'Collections')}</h2></header>
    <div class="collections">
      <a class="collection-card reveal" href="${u('/proyectos/social-media/')}">
        <span class="collection-card__media">${img(ctx, 'podcast-1', { sizes: '(min-width: 900px) 22vw, 45vw', alt: '' })}${img(ctx, 'fitness-1', { sizes: '(min-width: 900px) 22vw, 45vw', alt: '' })}</span>
        <span class="h3">${ctx.pick(social.name)}</span><span class="link link--light">${t('Ver por nichos', 'Browse by niche')} ${arrow()}</span>
      </a>
      <a class="collection-card reveal" href="${u('/proyectos/edicion-de-video/')}">
        <span class="collection-card__media">${img(ctx, 'reel-unboxing', { sizes: '(min-width: 900px) 22vw, 45vw', alt: '' })}${img(ctx, 'reel-moda-lifestyle', { sizes: '(min-width: 900px) 22vw, 45vw', alt: '' })}</span>
        <span class="h3">${ctx.pick(reels.name)}</span><span class="link link--light">${t('Ver reels', 'See reels')} ${arrow()}</span>
      </a>
    </div>
  </div>
</section>
${closing(ctx)}`;
  return layout(ctx, {
    title: t('Proyectos', 'Work'),
    description: t('Portafolio de Maga Studio: casos de branding, packaging y diseños personalizados.', 'Maga Studio portfolio: branding, packaging and custom design case studies.'),
    path: '/proyectos/',
    bodyClass: 'page-work',
    body,
  });
}

/* ---------- Caso de estudio ---------- */
function galleryRows(images) {
  // Ritmo editorial: completa, par, completa, par…  Los pares se recortan a la misma proporción.
  const rows = [];
  let i = 0, full = true;
  while (i < images.length) {
    if (full || i === images.length - 1) { rows.push({ type: 'full', items: [images[i]] }); i += 1; }
    else { rows.push({ type: 'pair', items: images.slice(i, i + 2) }); i += 2; }
    full = !full;
  }
  return rows;
}

export function caseStudy(ctx, b) {
  const { t, u, pick } = ctx;
  const idx = brands.indexOf(b);
  const prev = brands[(idx - 1 + brands.length) % brands.length];
  const next = brands[(idx + 1) % brands.length];
  const tags = b.disciplines.map((d) => pick(disciplineLabel[d])).join(' · ');
  const figure = (im, sizes, extra = '') => {
    const tall = im.h / im.w > 2.2;
    return `<figure class="case-fig reveal${im.kind === 'branding' ? ' anim-logo' : ''}${tall ? ' case-fig--tall' : ''}${extra}"${im.id === b.cover.id ? ` style="--focus:${b.focus}"` : ''}>
      <button class="zoomable" type="button" data-lightbox aria-label="${t('Ampliar imagen', 'Enlarge image')}">${img(ctx, 'pf/' + im.id, { sizes })}</button>
    </figure>`;
  };
  const rest = b.images.filter((im) => im.id !== b.cover.id);
  const body = `
<article class="case">
  <header class="band band--dark case-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="${t('Ruta', 'Breadcrumb')}"><a href="${u('/proyectos/')}">${t('Proyectos', 'Work')}</a> / <span aria-current="page">${esc(b.name)}</span></nav>
      <p class="label">${t('Caso', 'Case')} ${String(idx + 1).padStart(2, '0')} / ${brands.length} · ${tags}</p>
      <h1 class="h1 case-hero__title" style="view-transition-name: t-${b.slug}">${esc(b.name)}</h1>
      <p class="lead case-hero__lead">${b.resumen ? esc(pick(b.resumen)) : todo(ctx, t('resumen en una línea', 'one-line summary'))}</p>
    </div>
  </header>
  <div class="case-cover">
    <div class="container">${figure(b.cover, '(min-width: 1400px) 1320px, 94vw', ' case-fig--cover')}</div>
  </div>
  <section class="band band--cream case-body">
    <div class="container">
      <dl class="case-meta">
        <div><dt>${t('Cliente', 'Client')}</dt><dd>${fill(ctx, b.cliente, t('¿se puede mostrar?', 'can it be shown?'))}</dd></div>
        <div><dt>${t('Industria', 'Industry')}</dt><dd>${fill(ctx, b.industria, t('industria', 'industry'))}</dd></div>
        <div><dt>${t('Año', 'Year')}</dt><dd>${fill(ctx, b.ano, t('año', 'year'))}</dd></div>
        <div><dt>${t('Disciplinas', 'Disciplines')}</dt><dd>${tags}</dd></div>
      </dl>
      <div class="case-text">
        <div class="reveal"><h2 class="label">${t('Contexto', 'Context')}</h2><p>${fill(ctx, b.contexto, t('contexto del proyecto', 'project context'))}</p></div>
        <div class="reveal"><h2 class="label">${t('Concepto', 'Concept')}</h2><p>${fill(ctx, b.concepto, t('concepto creativo', 'creative concept'))}</p></div>
        <div class="reveal"><h2 class="label">${t('Solución visual', 'Visual solution')}</h2><p>${fill(ctx, b.solucion, t('solución visual', 'visual solution'))}</p></div>
      </div>
      <div class="case-gallery">
        ${galleryRows(rest).map((r) => `<div class="gallery gallery--${r.type}">${r.items.map((im) => figure(im, r.type === 'full' ? '(min-width: 1400px) 1320px, 94vw' : '(min-width: 900px) 47vw, 94vw')).join('')}</div>`).join('')}
      </div>
    </div>
  </section>
  <nav class="band band--lila case-nav" aria-label="${t('Más casos', 'More cases')}">
    <div class="container case-nav__grid">
      <a class="case-nav__link" href="${u(`/proyectos/${prev.slug}/`)}"><span class="label">← ${t('Anterior', 'Previous')}</span><span class="h2">${esc(prev.name)}</span></a>
      <a class="case-nav__all link" href="${u('/proyectos/')}">${t('Todas las marcas', 'All brands')}</a>
      <a class="case-nav__link case-nav__link--next" href="${u(`/proyectos/${next.slug}/`)}"><span class="label">${t('Siguiente', 'Next')} →</span><span class="h2">${esc(next.name)}</span></a>
    </div>
  </nav>
</article>
${lightbox(ctx)}`;
  return layout(ctx, {
    title: `${b.name} — ${tags}`,
    description: t(`${b.name}: caso de estudio de ${tags.toLowerCase()} por Maga Studio.`, `${b.name}: ${tags.toLowerCase()} case study by Maga Studio.`),
    path: `/proyectos/${b.slug}/`,
    bodyClass: 'page-case',
    ogImage: `/assets/img/pf/${b.cover.id}-1200.webp`.replace(/-1200\.webp$/, `-${imgMeta('pf/' + b.cover.id).widths.find((w) => w >= 1200) ?? imgMeta('pf/' + b.cover.id).widths.at(-1)}.webp`),
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'CreativeWork', name: b.name, genre: tags, url: site.url + u(`/proyectos/${b.slug}/`), creator: { '@id': `${site.url}/#studio` } },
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
<section class="band band--lila" aria-labelledby="niches-title">
  <div class="container"><h2 class="visually-hidden" id="niches-title">${t('Nichos', 'Niches')}</h2>${stacks(ctx)}</div>
</section>
${closing(ctx, { title: t('¿Tu feed necesita <em>magia</em>?', 'Does your feed need <em>magic</em>?') })}`;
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
  const items = reels.items
    .map(
      (r, i) => `<figure class="reel reveal">
      <div class="reel__frame" data-reel>
        <video playsinline muted loop preload="none" poster="/assets/img/reel-${r.slug}-720.webp" data-src="/assets/video/${r.slug}.mp4" aria-label="Reel: ${esc(pick(r.label))}"></video>
        <button type="button" class="reel__play" data-reel-play aria-label="${t('Reproducir con sonido', 'Play with sound')}: ${esc(pick(r.label))}"><span aria-hidden="true">▶</span></button>
      </div>
      <figcaption class="reel__label"><span>${String(i + 1).padStart(2, '0')}</span> ${esc(pick(r.label))}</figcaption>
    </figure>`,
    )
    .join('');
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <nav class="breadcrumb" aria-label="${t('Ruta', 'Breadcrumb')}"><a href="${ctx.u('/proyectos/')}">${t('Proyectos', 'Work')}</a> / <span aria-current="page">${pick(reels.name)}</span></nav>
    <h1 class="display reveal" style="view-transition-name: t-edicion-de-video">${t('Edición de <em>video</em>', 'Video <em>editing</em>')}</h1>
    <p class="lead page-hero__lead reveal">${pick(reels.intro)}</p>
  </div>
</section>
<section class="band band--dark band--flush" aria-label="Reels">
  <div class="container reels-grid">${items}</div>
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
