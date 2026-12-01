import { readFileSync } from 'node:fs';
import { site } from '../data/site.mjs';
import { brands, disciplineLabel } from '../data/brands.mjs';
import { social, reels } from '../data/collections.mjs';
import { process, ribbon } from '../data/services.mjs';

/* ---------- Registro de imágenes ----------
   - 'nombre'     → src/assets/img/nombre-<w>.webp (redes, reels, retrato, estrellas)
   - 'pf/<id>'    → src/assets/img/pf/<id>-<w>.webp (portafolio importado del Drive) */
const base = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url), 'utf8'));
const pf = JSON.parse(readFileSync(new URL('../data/portfolio.json', import.meta.url), 'utf8'));
const registry = { ...base };
const brandOf = {};
for (const b of pf.brands) for (const im of b.images) { registry['pf/' + im.id] = im; brandOf['pf/' + im.id] = { name: b.name.replace(/\s*\(.*\)$/, ''), kind: im.kind }; }
for (const im of pf.social) registry['pf/' + im.id] = im;

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const altText = (ctx, id) => {
  if (brandOf[id]) return `${brandOf[id].name} — ${ctx.pick(disciplineLabel[brandOf[id].kind])}`;
  if (id === 'leis') return ctx.t('Leis, diseñadora de marcas y creadora de Maga Studio', 'Leis, brand designer and founder of Maga Studio');
  if (id.startsWith('reel-')) return ctx.t('Portada de reel', 'Reel cover');
  if (/^(podcast|fitness|personal|lifestyle)-|redes-/.test(id.replace('pf/', ''))) return ctx.t('Publicación para Instagram', 'Instagram post');
  return '';
};

/** Imagen responsive (WebP con srcset y dimensiones intrínsecas). */
export function img(ctx, id, { sizes = '100vw', cls = '', eager = false, alt, priority = false } = {}) {
  const meta = registry[id];
  if (!meta) throw new Error(`Imagen desconocida: ${id}`);
  const dir = id.startsWith('pf/') ? '/assets/img/pf/' : '/assets/img/';
  const name = id.replace(/^pf\//, '');
  const srcset = meta.widths.map((w) => `${dir}${name}-${w}.webp ${w}w`).join(', ');
  const fw = meta.widths.find((w) => w >= 1200) ?? meta.widths.at(-1);
  return `<img class="${cls}" src="${dir}${name}-${fw}.webp" srcset="${srcset}" sizes="${sizes}" width="${meta.w}" height="${meta.h}" alt="${esc(alt ?? altText(ctx, id))}"${eager ? '' : ' loading="lazy"'} decoding="async"${priority ? ' fetchpriority="high"' : ''}>`;
}
export const imgMeta = (id) => registry[id];

/* ---------- Signos ---------- */
export function star({ size = 18, cls = 'star', label } = {}) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 50 : 17;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 100 100"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true" focusable="false"'}><polygon points="${pts.join(' ')}" fill="currentColor"/></svg>`;
}
export const arrow = (cls = 'arrow') =>
  `<svg class="${cls}" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;

/** Espacio marcado para completar. */
export const todo = (ctx, what) => `<span class="todo">${star({ size: 10 })} ${ctx.t('Por completar', 'To be completed')}${what ? ': ' + esc(what) : ''}</span>`;
/** Muestra el valor si existe; si no, el marcador. */
export const fill = (ctx, v, what) => { const s = ctx.pick(v); return s ? esc(s) : todo(ctx, what); };

/* ---------- Cabecera ---------- */
export function header(ctx, path) {
  const cur = (href) => path === href || (href !== '/' && path.startsWith(href));
  const links = site.nav.map((l) => `<li><a href="${ctx.u(l.href)}"${cur(l.href) ? ' aria-current="page"' : ''}>${ctx.pick(l.label)}</a></li>`).join('');
  const all = [...site.nav, { label: site.cta.label, href: site.cta.href }];
  const menuLinks = all.map((l, i) => `<li style="--i:${i}"><a href="${ctx.u(l.href)}"${cur(l.href) ? ' aria-current="page"' : ''}>${ctx.pick(l.label)}</a></li>`).join('');
  const other = ctx.lang === 'en' ? path : '/en' + path;
  const lang = `<div class="lang" role="group" aria-label="${ctx.t('Idioma', 'Language')}">
      <a href="${ctx.lang === 'es' ? path : other}" hreflang="es" lang="es"${ctx.lang === 'es' ? ' aria-current="true"' : ''}>ES</a>
      <a href="${ctx.lang === 'en' ? '/en' + path : other}" hreflang="en" lang="en"${ctx.lang === 'en' ? ' aria-current="true"' : ''}>EN</a>
    </div>`;
  return `
<header class="site-header" data-header>
  <div class="nav-pill">
    <a class="logo" href="${ctx.u('/')}" aria-label="Maga Studio — ${ctx.t('inicio', 'home')}">${star({ size: 15, cls: 'logo__star' })}<span>Maga Studio</span></a>
    <nav class="site-nav" aria-label="${ctx.t('Principal', 'Main')}"><ul>${links}</ul></nav>
    ${lang}
    <a class="btn btn--wish" href="${ctx.u(site.cta.href)}">${ctx.pick(site.cta.label)}</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="menu-toggle__label" data-open="${ctx.t('Menú', 'Menu')}" data-close="${ctx.t('Cerrar', 'Close')}">${ctx.t('Menú', 'Menu')}</span><span class="menu-toggle__icon" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
</header>
<div class="menu" id="menu" data-menu hidden>
  <nav aria-label="${ctx.t('Menú móvil', 'Mobile menu')}"><ul class="menu__list">${menuLinks}</ul></nav>
  <div class="menu__foot">
    ${lang}
    <a href="mailto:${site.email}">${site.email}</a>
  </div>
</div>`;
}

/* ---------- Pie ---------- */
export function footer(ctx) {
  const word = (w, o) => [...w].map((ch, i) => `<span style="--i:${i + o}">${ch}</span>`).join('');
  const menu = [...site.nav, { label: { es: 'Redes sociales', en: 'Social media' }, href: '/proyectos/social-media/' }, { label: { es: 'Video', en: 'Video' }, href: '/proyectos/edicion-de-video/' }, site.cta];
  return `
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <div class="site-footer__intro">
        <p class="site-footer__lead">${ctx.t('Marcas con <em>magia</em>', 'Brands with <em>magic</em>')}</p>
        <p>${site.city}, ${ctx.pick(site.country)}</p>
      </div>
      <nav class="site-footer__col" aria-label="${ctx.t('Pie de página', 'Footer')}">
        <p class="label">${ctx.t('Menú', 'Menu')}</p>
        <ul>${menu.map((l) => `<li><a href="${ctx.u(l.href)}">${ctx.pick(l.label)}</a></li>`).join('')}</ul>
      </nav>
      <div class="site-footer__col">
        <p class="label">${ctx.t('Escríbeme', 'Write to me')}</p>
        <ul>
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li><a href="mailto:${site.personalEmail}">${site.personalEmail}</a></li>
        </ul>
      </div>
      <div class="site-footer__col">
        <p class="label">${ctx.t('Redes', 'Social')}</p>
        <ul>${site.social.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label} ↗</a></li>`).join('')}</ul>
      </div>
    </div>
    <p class="site-footer__mark" aria-hidden="true"><span class="w">${word('Maga', 0)}</span>${star({ size: 80, cls: 'site-footer__star' })}<span class="w">${word('Studio', 4)}</span></p>
    <div class="site-footer__bottom">
      <p>© ${new Date().getFullYear()} Maga Studio</p>
      <p class="site-footer__hint">${ctx.t('Pasa el mouse por el logo', 'Hover the logo')}</p>
      <a href="#top" data-to-top>${ctx.t('Volver arriba ↑', 'Back to top ↑')}</a>
    </div>
  </div>
</footer>`;
}

/* ---------- Cinta de servicios ---------- */
export function ribbonBand(ctx) {
  const items = ctx.pick(ribbon).map((s) => `<span class="ribbon__item">${esc(s)}${star({ size: 22, cls: 'ribbon__star' })}</span>`).join('');
  return `<div class="ribbon"><p class="visually-hidden">${ctx.t('Servicios', 'Services')}: ${esc(ctx.pick(ribbon).join(', '))}</p><div class="ribbon__track" aria-hidden="true">${items}${items}${items}${items}</div></div>`;
}

/* ---------- Tarjeta de marca ---------- */
export function brandCard(ctx, b, { index, size = 'md', eager = false } = {}) {
  const sizes = { lg: '(min-width: 900px) 58vw, 94vw', md: '(min-width: 900px) 46vw, 94vw', sm: '(min-width: 900px) 23vw, 46vw' }[size];
  const tags = b.disciplines.filter((d) => d !== 'redes').map((d) => ctx.pick(disciplineLabel[d])).join(' · ');
  return `
<article class="brand-card brand-card--${size}" data-groups="${b.groups.join(' ')}">
  <a href="${ctx.u(`/proyectos/${b.slug}/`)}" class="brand-card__link">
    <div class="brand-card__media${b.hover ? ' has-hover' : ''}" style="--focus:${b.focus}">
      ${img(ctx, 'pf/' + b.cover.id, { sizes, eager, cls: 'brand-card__a' })}
      ${b.hover ? img(ctx, 'pf/' + b.hover.id, { sizes, cls: 'brand-card__b', alt: '' }) : ''}
    </div>
    <div class="brand-card__meta">
      ${index ? `<span class="brand-card__n">${index}</span>` : ''}
      <h3 class="brand-card__title" style="view-transition-name: t-${b.slug}">${esc(b.name)}</h3>
      <p class="brand-card__tags">${tags}</p>
    </div>
  </a>
</article>`;
}

/* ---------- Pilas de publicaciones por nicho ---------- */
export function stacks(ctx, { compact = false } = {}) {
  return `<div class="stacks${compact ? ' stacks--compact' : ''}">${social.niches
    .map((n) => `
  <div class="stack" data-stack>
    <div class="stack__deck" tabindex="0" role="region" aria-roledescription="${ctx.t('carrusel', 'carousel')}" aria-label="${esc(ctx.pick(n.title))}">
      ${n.images.map((im, i) => `<figure class="stack__card" data-pos="${i}">${img(ctx, im, { sizes: '(min-width: 900px) 24vw, 70vw' })}</figure>`).join('')}
    </div>
    <div class="stack__bar">
      <h3 class="stack__title">${esc(ctx.pick(n.title))}</h3>
      <div class="stack__ctrl">
        <button type="button" class="round-btn" data-stack-prev aria-label="${ctx.t('Anterior', 'Previous')}">←</button>
        <span class="stack__count" aria-live="polite"><b data-stack-i>1</b>/${n.images.length}</span>
        <button type="button" class="round-btn" data-stack-next aria-label="${ctx.t('Siguiente', 'Next')}">→</button>
      </div>
    </div>
  </div>`)
    .join('')}</div>`;
}

/* ---------- Reels ---------- */
export function reelsRail(ctx) {
  return `
<div class="reel-rail" data-reel-rail>
  <div class="reel-rail__track" data-rail-track tabindex="0" aria-label="${ctx.t('Reels (desplázate horizontalmente)', 'Reels (scroll horizontally)')}">
    ${reels.items
      .map(
        (r, i) => `<figure class="reel">
      <div class="reel__frame" data-reel>
        <video playsinline muted loop preload="none" poster="/assets/img/reel-${r.slug}-720.webp" data-src="/assets/video/${r.slug}.mp4" aria-label="Reel: ${esc(ctx.pick(r.label))}"></video>
        <button type="button" class="reel__play" data-reel-play aria-label="${ctx.t('Reproducir con sonido', 'Play with sound')}: ${esc(ctx.pick(r.label))}"><span aria-hidden="true">▶</span></button>
      </div>
      <figcaption class="reel__label"><span>${String(i + 1).padStart(2, '0')}</span> ${esc(ctx.pick(r.label))}</figcaption>
    </figure>`,
      )
      .join('')}
  </div>
  <div class="container reel-rail__nav">
    <button type="button" class="round-btn" data-rail-prev aria-label="${ctx.t('Reels anteriores', 'Previous reels')}">←</button>
    <button type="button" class="round-btn" data-rail-next aria-label="${ctx.t('Reels siguientes', 'Next reels')}">→</button>
  </div>
</div>`;
}

/* ---------- Proceso ---------- */
export function processBlock(ctx, { tone = 'dark' } = {}) {
  return `
<section class="band band--${tone} process" aria-labelledby="process-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${ctx.t('Proceso', 'Process')}</p>
      <h2 class="h2 reveal" id="process-title">${ctx.t('Así se cumple un <em>deseo</em>', 'How a <em>wish</em> comes true')}</h2>
    </header>
    <ol class="steps">
      ${process
        .map(
          (p, i) => `<li class="step reveal">
        <figure class="step__media">${img(ctx, p.image, { sizes: '(min-width: 900px) 23vw, 90vw' })}</figure>
        <span class="step__num">${star({ size: 56, cls: 'step__star' })}<b>${i + 1}</b></span>
        <h3 class="h3 step__title">${ctx.pick(p.title)}</h3>
        <p>${ctx.pick(p.text)}</p>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>`;
}

/* ---------- Cierre "Pide un deseo" ---------- */
export function closing(ctx, { title, text } = {}) {
  return `
<section class="band band--lila closing" aria-labelledby="closing-title">
  <div class="container closing__grid">
    <h2 class="h1 closing__title reveal" id="closing-title">${title || ctx.t('¿Tienes un <em>deseo</em> para tu marca?', 'Got a <em>wish</em> for your brand?')}</h2>
    <div class="closing__side reveal">
      <p class="lead">${text || ctx.t('Cuéntame qué quieres construir y te respondo personalmente con una propuesta a tu medida.', 'Tell me what you want to build and I’ll reply personally with a proposal made for you.')}</p>
      <div class="closing__actions">
        <a class="btn btn--dark" href="${ctx.u('/contacto/')}">${ctx.t('Pide un deseo', 'Make a wish')} ${arrow()}</a>
        <a class="link" href="mailto:${site.email}">${site.email}</a>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Insignia Canva + experiencia ---------- */
export function badgeBlock(ctx) {
  return `
<div class="badge-block">
  <figure class="badge-block__badge">
    ${site.canvaBadge ? `<img src="${site.canvaBadge}" alt="Canva Creator LATAM" width="160" height="160">` : `<div class="placeholder-frame">${star({ size: 28 })}<span>${ctx.t('Insignia Canva Creator LATAM', 'Canva Creator LATAM badge')}</span>${todo(ctx, ctx.t('imagen', 'image'))}</div>`}
  </figure>
  <dl class="facts">
    <div><dt>${ctx.t('Experiencia', 'Experience')}</dt><dd>${ctx.t('8 años', '8 years')}</dd></div>
    <div><dt>${ctx.t('Clientes', 'Clients')}</dt><dd>${ctx.t('Internacionales', 'International')}</dd></div>
    <div><dt>Canva</dt><dd>Creator LATAM</dd></div>
  </dl>
</div>`;
}

export { brands, social, reels };
