import { readFileSync } from 'node:fs';
import { site } from '../data/site.mjs';
import { altFor } from '../data/alts.mjs';

const images = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url), 'utf8'));

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Estrella de ocho puntas: el signo gráfico de Maga Studio. */
export function star({ size = 18, cls = 'star' } = {}) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 50 : 17;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><polygon points="${pts.join(' ')}" fill="currentColor"/></svg>`;
}

export const arrow = (cls = 'arrow') =>
  `<svg class="${cls}" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;

/**
 * Imagen responsive con srcset WebP y dimensiones intrínsecas (evita saltos de layout).
 * sizes: atributo sizes. eager: true para imágenes del primer pantallazo.
 */
export function img(name, { sizes = '100vw', cls = '', eager = false, alt, priority = false } = {}) {
  const meta = images[name];
  if (!meta) throw new Error(`Imagen desconocida: ${name}`);
  const srcset = meta.widths.map((w) => `/assets/img/${name}-${w}.webp ${w}w`).join(', ');
  const fallbackW = meta.widths.find((w) => w >= 1200) ?? meta.widths.at(-1);
  const a = alt ?? altFor(name);
  return `<img class="${cls}" src="/assets/img/${name}-${fallbackW}.webp" srcset="${srcset}" sizes="${sizes}" width="${meta.w}" height="${meta.h}" alt="${esc(a)}"${eager ? '' : ' loading="lazy"'} decoding="async"${priority ? ' fetchpriority="high"' : ''}>`;
}

export const ratio = (name) => {
  const m = images[name];
  return m ? `${m.w} / ${m.h}` : '4 / 5';
};

export function logo() {
  return `<a class="logo" href="/" aria-label="Maga Studio — inicio">${star({ size: 16, cls: 'logo__star' })}<span>Maga Studio</span></a>`;
}

export function header(current) {
  const active = (href) => (current === href || (href !== '/' && current?.startsWith(href) && href.length > 10) ? ' aria-current="page"' : '');
  const links = site.nav.map((l) => `<li><a href="${l.href}"${active(l.href)}>${l.label}</a></li>`).join('');
  const menuLinks = [...site.nav, { label: 'Contacto', href: '/contacto/' }]
    .map((l, i) => `<li style="--i:${i}"><a href="${l.href}"${active(l.href)}><span class="menu__n">0${i + 1}</span>${l.label}</a></li>`)
    .join('');
  return `
<header class="site-header" data-header>
  <div class="nav-pill">
    ${logo()}
    <nav class="site-nav" aria-label="Principal"><ul>${links}</ul></nav>
    <a class="btn btn--pill btn--small site-header__cta" href="/contacto/">Hablemos</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="menu-toggle__label">Menú</span><span class="menu-toggle__icon" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
</header>
<div class="menu" id="menu" data-menu hidden>
  <nav aria-label="Menú móvil"><ul class="menu__list">${menuLinks}</ul></nav>
  <div class="menu__foot">
    <a href="mailto:${site.email}">${site.email}</a>
    <ul class="menu__social">${site.social.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`).join('')}</ul>
  </div>
</div>`;
}

export function marquee(text = 'Maga Studio', { tone = 'terracota' } = {}) {
  const item = `<span class="marquee__item">${star({ size: 28 })}${esc(text)}</span>`;
  const run = Array.from({ length: 8 }, () => item).join('');
  return `<div class="marquee marquee--${tone}" aria-hidden="true"><div class="marquee__track">${run}${run}</div></div>`;
}

export function ctaBlock({ q = '¿Tienes una idea o un proyecto en mente?', sub = 'Cuéntame qué quieres construir y le damos forma juntos.' } = {}) {
  return `
<section class="band band--lila talk" aria-labelledby="talk-title">
  ${img('star-lilac', { cls: 'talk__star talk__star--a', sizes: '140px', alt: '' })}
  ${img('star-lime', { cls: 'talk__star talk__star--b', sizes: '100px', alt: '' })}
  <div class="container center">
    <p class="talk__q reveal">${q}</p>
    <h2 class="visually-hidden" id="talk-title">Hablemos</h2>
    <a class="talk__pill reveal" href="/contacto/">Hablemos ${star({ size: 40, cls: 'talk__pill-star' })}</a>
    <p class="talk__sub reveal">${sub}</p>
  </div>
</section>`;
}

export function footer() {
  const year = new Date().getFullYear();
  const word = (w, o) => [...w].map((ch, i) => `<span style="--i:${i + o}">${ch}</span>`).join('');
  return `
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <div class="site-footer__intro">
        <p class="site-footer__lead">Marcas con <em>magia</em>, diseñadas con criterio.</p>
        <a class="btn btn--pill btn--small btn--lila" href="/contacto/">Hablemos</a>
        <p class="muted site-footer__place">${site.city},<br>${site.country}</p>
      </div>
      <nav class="site-footer__col" aria-label="Pie de página">
        <p class="label">Menú</p>
        <ul>${[...site.nav, { label: 'Contacto', href: '/contacto/' }].map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
      </nav>
      <div class="site-footer__col">
        <p class="label">Escríbenos</p>
        <ul>
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li><a href="mailto:${site.personalEmail}">${site.personalEmail}</a></li>
        </ul>
      </div>
      <div class="site-footer__col">
        <p class="label">Redes</p>
        <ul>${site.social.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label} ↗</a></li>`).join('')}</ul>
      </div>
    </div>
    <p class="site-footer__mark" aria-hidden="true"><span class="w">${word('Maga', 0)}</span>${star({ size: 80, cls: 'site-footer__star' })}<span class="w">${word('Studio', 4)}</span></p>
    <div class="site-footer__bottom">
      <p>© ${year} Maga Studio — Branding &amp; dirección de arte</p>
      <p class="site-footer__hint">Pasa el mouse por el logo ✶</p>
      <a href="#top" class="link-underline" data-to-top>Volver arriba ↑</a>
    </div>
  </div>
</footer>`;
}

/** Ficha de proyecto reutilizable en grids. */
export function projectCard(p, { sizes = '(min-width: 900px) 50vw, 100vw', index, cls = '', eager = false, image } = {}) {
  const href = `/proyectos/${p.slug}/`;
  const cover = image ?? p.cover;
  return `
<article class="work-card ${cls}" data-discipline="${p.discipline.join(' ')}">
  <a class="work-card__link" href="${href}">
    <div class="work-card__media" style="--bg:${p.theme.bg};--focus:${p.focus ?? '50% 50%'}">
      ${img(cover, { sizes, eager })}
    </div>
    <div class="work-card__meta">
      ${index ? `<span class="work-card__n">${index}</span>` : ''}
      <h3 class="work-card__title" style="view-transition-name: title-${p.slug}">${esc(p.name)}</h3>
      <p class="work-card__cat">${esc(p.categories.slice(0, 2).join(' · '))}</p>
    </div>
  </a>
</article>`;
}
