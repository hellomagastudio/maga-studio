import { readFileSync } from 'node:fs';
import { site } from '../data/site.mjs';
import { brands, disciplineLabel } from '../data/brands.mjs';
import { social, reels } from '../data/collections.mjs';
import { process, processIntro, ribbon } from '../data/services.mjs';

/* ---------- Registro de imágenes ----------
   Todas las imágenes se publican en su resolución ORIGINAL (sin reducir ni recomprimir).
   - 'nombre'  → /assets/img/<archivo>      (redes, portadas de reels, retrato)
   - 'pf/<id>' → /assets/img/pf/<archivo>   (portafolio: copiado tal cual desde originales/) */
const base = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url), 'utf8'));
// Versión corta según el original: si un número de imagen pasa a otro archivo, el navegador no muestra la anterior.
const ver = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
const pf = JSON.parse(readFileSync(new URL('../data/portfolio.json', import.meta.url), 'utf8'));
const registry = {};
for (const [k, v] of Object.entries(base)) registry[k] = { ...v, src: '/assets/img/' + v.file };
const brandOf = {};
for (const b of pf.brands) for (const im of b.images) { registry['pf/' + im.id] = { ...im, src: '/assets/img/pf/' + im.file + '?v=' + ver(im.original) }; brandOf['pf/' + im.id] = { name: b.name.replace(/\s*\(.*\)$/, ''), kind: im.kind }; }
for (const im of pf.social) registry['pf/' + im.id] = { ...im, src: '/assets/img/pf/' + im.file + '?v=' + ver(im.original) };

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const altText = (ctx, id) => {
  if (brandOf[id]) return `${brandOf[id].name} — ${ctx.pick(disciplineLabel[brandOf[id].kind])}`;
  if (id === 'leis') return ctx.t('Leis, diseñadora gráfica y creadora de Maga Studio', 'Leis, graphic designer and founder of Maga Studio');
  if (id.startsWith('reel-')) return ctx.t('Portada de reel', 'Reel cover');
  if (/^(podcast|fitness|personal|lifestyle)-|redes-/.test(id.replace('pf/', ''))) return ctx.t('Publicación para Instagram', 'Instagram post');
  return '';
};

/** Imagen original a resolución completa: solo lazy loading, decoding async y medidas definidas. */
export function img(ctx, id, { cls = '', eager = false, alt, priority = false } = {}) {
  const meta = registry[id];
  if (!meta) throw new Error(`Imagen desconocida: ${id}`);
  return `<img${cls ? ` class="${cls}"` : ''} src="${meta.src}" width="${meta.w}" height="${meta.h}" alt="${esc(alt ?? altText(ctx, id))}"${eager ? '' : ' loading="lazy"'} decoding="async"${priority ? ' fetchpriority="high"' : ''}>`;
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

/* ---------- Texto "Sobre mí" (inicio, portafolio y página Sobre mí) ---------- */
export const aboutText = (ctx) => [
  ctx.t(
    'Soy Leis, diseñadora gráfica especializada en branding y creadora de Maga Studio. Durante mi trayectoria he trabajado con clientes de diferentes partes del mundo a través de Fiverr, desarrollando proyectos de identidad visual y diseño para marcas de distintas industrias.',
    'I’m Leis, a graphic designer specialised in branding and the creator of Maga Studio. Over the years I’ve worked with clients from all over the world through Fiverr, creating visual identity and design projects for brands across many industries.',
  ),
  ctx.t(
    'En 2026 fui reconocida como Canva Creator LATAM, una experiencia que amplía mi universo creativo y mi pasión por desarrollar recursos visuales que inspiran y conectan.',
    'In 2026 I was recognised as a Canva Creator LATAM, an experience that widens my creative world and my passion for making visual resources that inspire and connect.',
  ),
  ctx.t(
    'Mi trabajo combina estrategia, dirección de arte y atención al detalle para transformar ideas en marcas con personalidad, propósito y una identidad visual que se siente propia.',
    'My work brings together strategy, art direction and attention to detail to turn ideas into brands with personality, purpose and a visual identity that truly feels like their own.',
  ),
];

/* ---------- Cabecera ---------- */
export function header(ctx, path) {
  const cur = (href) => !href.includes('#') && (path === href || (href !== '/' && path.startsWith(href)));
  const hrefOf = (l) => ctx.pick(l.href);
  const links = site.nav.map((l) => `<li><a href="${ctx.u(hrefOf(l))}"${cur(hrefOf(l)) ? ' aria-current="page"' : ''}>${ctx.pick(l.label)}</a></li>`).join('');
  const all = [...site.nav, { label: site.cta.label, href: site.cta.href }];
  const menuLinks = all.map((l, i) => `<li style="--i:${i}"><a href="${ctx.u(hrefOf(l))}"${cur(hrefOf(l)) ? ' aria-current="page"' : ''}>${ctx.pick(l.label)}</a></li>`).join('');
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
        <p>${site.city}, ${ctx.pick(site.country)}</p>
      </div>
      <nav class="site-footer__col" aria-label="${ctx.t('Pie de página', 'Footer')}">
        <p class="label">${ctx.t('Menú', 'Menu')}</p>
        <ul>${menu.map((l) => `<li><a href="${ctx.u(ctx.pick(l.href))}">${ctx.pick(l.label)}</a></li>`).join('')}</ul>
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
// Si la marca no tiene página interna (b.page = false), la tarjeta no es un enlace.
export function brandCard(ctx, b, { index, size = 'md', eager = false } = {}) {
  const tags = b.disciplines.filter((d) => d !== 'redes').map((d) => ctx.pick(disciplineLabel[d])).join(' · ');
  const open = b.page ? `<a href="${ctx.u(`/proyectos/${b.slug}/`)}" class="brand-card__link">` : '<div class="brand-card__link">';
  const close = b.page ? '</a>' : '</div>';
  return `
<article class="brand-card brand-card--${size}" data-groups="${(b.groups || []).join(' ')}">
  ${open}
    <div class="brand-card__media${b.hover ? ' has-hover' : ''}" style="--focus:${b.focus};--hover-focus:${b.hoverFocus || '50% 50%'}">
      ${img(ctx, 'pf/' + b.cover.id, { eager, cls: 'brand-card__a' })}
      ${b.hover ? img(ctx, 'pf/' + b.hover.id, { cls: 'brand-card__b', alt: '' }) : ''}
    </div>
    <div class="brand-card__meta">
      ${index ? `<span class="brand-card__n">${index}</span>` : ''}
      <h3 class="brand-card__title">${esc(b.name)}</h3>
      <p class="brand-card__tags">${tags}</p>
    </div>
  ${close}
</article>`;
}

/* ---------- Pilas de publicaciones por nicho ---------- */
export function stacks(ctx) {
  const tones = ['wine', 'terra', 'lila'];
  return `<div class="stacks">${social.niches
    .map((n, k) => `
  <div class="stack stack--${tones[k % tones.length]}" data-stack>
    <p class="label stack__kicker">${ctx.t('Publicaciones', 'Posts')}</p>
    <div class="stack__deck" tabindex="0" role="region" aria-roledescription="${ctx.t('carrusel', 'carousel')}" aria-label="${esc(ctx.pick(n.title))}">
      ${n.images.map((im, i) => `<figure class="stack__card" data-pos="${i}"><span class="stack__inner">${img(ctx, im, { sizes: '(min-width: 900px) 24vw, 70vw' })}</span></figure>`).join('')}
    </div>
    <div class="stack__bar">
      <button type="button" class="stack__arrow" data-stack-prev aria-label="${ctx.t('Anterior', 'Previous')}">←</button>
      <h3 class="stack__title">${esc(ctx.pick(n.title))}</h3>
      <span class="stack__count" aria-live="polite"><b data-stack-i>1</b> / ${n.images.length}</span>
      <button type="button" class="stack__arrow" data-stack-next aria-label="${ctx.t('Siguiente', 'Next')}">→</button>
    </div>
  </div>`)
    .join('')}</div>
<p class="stacks__pos" aria-hidden="true" data-stacks-pos><b>1</b> / ${social.niches.length}</p>`;
}

/* ---------- Reels: tarjetas redondeadas con texto sobre la imagen ---------- */
export function reelCard(ctx, r, i) {
  return `<figure class="reel">
      <div class="reel__frame" data-reel>
        <video playsinline muted loop preload="none" poster="${registry['reel-' + r.slug].src}" width="${registry['reel-' + r.slug].w}" height="${registry['reel-' + r.slug].h}" data-src="/assets/video/${r.slug}.mp4" aria-label="Reel: ${esc(ctx.pick(r.label))}"></video>
        <button type="button" class="reel__play" data-reel-play aria-label="${ctx.t('Reproducir con sonido', 'Play with sound')}: ${esc(ctx.pick(r.label))}"><span aria-hidden="true">▶</span></button>
        <figcaption class="reel__cap"><span class="reel__name">${esc(ctx.pick(r.label))}</span><span class="reel__sub">${ctx.t('Edición de video', 'Video editing')} · ${String(i + 1).padStart(2, '0')}</span></figcaption>
      </div>
    </figure>`;
}

export function reelsGrid(ctx, { limit } = {}) {
  const items = limit ? reels.items.slice(0, limit) : reels.items;
  return `<div class="reels-grid${limit ? ' reels-grid--four' : ''}">${items.map((r, i) => reelCard(ctx, r, i)).join('')}</div>`;
}

/* ---------- Proceso ---------- */
export function processBlock(ctx, { tone = 'dark' } = {}) {
  return `
<section class="band band--${tone} process" aria-labelledby="process-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${ctx.t('Proceso', 'Process')}</p>
      <h2 class="h2 reveal" id="process-title">${ctx.t('Mi proceso <em>creativo</em>', 'My creative <em>process</em>')}</h2>
      <p class="lead reveal">${ctx.pick(processIntro)}</p>
    </header>
    <ol class="steps">
      ${process
        .map(
          (p, i) => `<li class="step reveal">
        <span class="num-circle">0${i + 1}</span>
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
export function closing(ctx, { title, text, tone = 'lila', id = 'closing-title', invert = false } = {}) {
  return `
<section class="band band--${tone} closing" aria-labelledby="${id}">
  <div class="container closing__grid">
    <h2 class="h1 closing__title reveal" id="${id}">${title || ctx.t('¿Tienes un <em>deseo</em>?', 'Got a <em>wish</em>?')}</h2>
    <div class="closing__side reveal">
      <p class="lead">${text || ctx.t('Cuéntame qué quieres lograr y te enviaré una oferta a tu medida.', 'Tell me what you want to achieve and I’ll send you an offer made just for you.')}</p>
      <div class="closing__actions">
        <a class="btn ${invert ? 'btn--invert' : tone === 'dark' || tone === 'terra' ? 'btn--lila' : 'btn--dark'}" href="${ctx.u('/contacto/')}">${ctx.t('Pide un deseo', 'Make a wish')} ${arrow()}</a>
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
    <img src="${site.canvaBadge}" alt="${ctx.t('Insignia Canva Creators', 'Canva Creators badge')}" width="1080" height="1080" loading="lazy" decoding="async">
  </figure>
  <ul class="facts facts--simple">
    <li>${ctx.t('8 años de experiencia', '8 years of experience')}</li>
    <li>${ctx.t('Clientes de todo el mundo', 'Clients worldwide')}</li>
    <li>Canva Creator LATAM</li>
  </ul>
</div>`;
}

export { brands, social, reels };
