import { layout } from '../templates/layout.mjs';
import { img, star, arrow, esc, ribbonBand, stacks, reelsGrid, processBlock, closing, badgeBlock, aboutText } from '../templates/components.mjs';
import { featured, bySlug } from '../data/brands.mjs';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';
import { aboutSections } from './about.mjs';

export function home(ctx) {
  const { t, u, pick } = ctx;

  const loader = `
<div class="loader" data-loader>
  <div class="loader__mark" aria-hidden="true">${star({ size: 64, cls: 'loader__star' })}<span>Maga Studio</span></div>
  <span class="loader__count" aria-hidden="true" data-loader-count>000</span>
  <button type="button" class="loader__skip" data-loader-skip>${t('Saltar', 'Skip')}</button>
</div>`;

  /* Marcas destacadas: galería horizontal que avanza con el scroll vertical */
  const nameLines = (name) => name.split(' ').map((w, k) => `<span class="hz-line"><span style="--k:${k}">${esc(w)}</span></span>`).join(' ');
  const total = String(featured.length).padStart(2, '0');
  const card = (b, i) => `
      <li class="hz-card" data-hz-card>
        <a class="hz-media" href="${u(`/proyectos/${b.slug}/`)}" tabindex="-1" aria-hidden="true">${img(ctx, 'pf/' + b.cover.id, { alt: '', eager: i < 2 })}</a>
        <div class="hz-meta">
          <span class="num-circle">0${i + 1}</span>
          <div>
            <h2 class="hz-name">${nameLines(b.name)}</h2>
            ${pick(b.category) ? `<p class="hz-cat">${esc(pick(b.category))}</p>` : ''}
          </div>
          <a class="hz-link" href="${u(`/proyectos/${b.slug}/`)}">${t('Ver proyecto', 'View project')} ${arrow()}<span class="visually-hidden">: ${esc(b.name)}</span></a>
        </div>
      </li>`;
  const work = `
<section class="band band--cream hz" id="marcas" aria-labelledby="work-title" data-hz>
  <div class="hz-sticky">
    <div class="container hz-head">
      <div>
        <p class="label">${t('Portafolio', 'Portfolio')}</p>
        <h1 class="h1" id="work-title">${t('Marcas <em>destacadas</em>', 'Featured <em>brands</em>')}</h1>
      </div>
      <a class="btn btn--dark" href="${u('/proyectos/')}">${t('Ver todos los proyectos', 'See all projects')} ${arrow()}</a>
    </div>
    <div class="hz-viewport" data-hz-viewport tabindex="0" aria-label="${t('Marcas destacadas (desliza horizontalmente)', 'Featured brands (scroll horizontally)')}">
      <ol class="hz-track" data-hz-track>${featured.map(card).join('')}</ol>
    </div>
    <div class="container hz-foot" aria-hidden="true">
      <span class="hz-count"><b data-hz-i>01</b> / ${total}</span>
      <span class="hz-bar"><span data-hz-bar></span></span>
    </div>
  </div>
</section>`;

  /* ¿Por dónde empezamos? — tarjetas de texto */
  const [s1, s2, s3, s4] = services;
  const startCard = (s, n) => `
  <li class="start-card reveal">
    <a href="${u('/servicios/')}#${s.slug}">
      <span class="num-circle">0${n}</span>
      <span class="h2 start-card__name">${pick(s.name)}</span>
      <span class="start-card__lead">${pick(s.lead)}</span>
      <span class="start-card__list">${pick(s.includes).slice(0, 4).map((x) => `<span>${esc(x)}</span>`).join('')}</span>
      <span class="start-card__more">${t('Ver más', 'Learn more')} ${arrow()}</span>
    </a>
  </li>`;
  const start = `
<section class="band band--cream start" aria-labelledby="start-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${t('Servicios', 'Services')}</p>
      <h2 class="h1 reveal" id="start-title">${t('¿Por dónde <em>empezamos</em>?', 'Where do we <em>begin</em>?')}</h2>
    </header>
    <ol class="start-grid">${startCard(s1, 1)}${startCard(s2, 2)}${startCard(s3, 3)}</ol>
    <a class="video-strip reveal" href="${u('/servicios/')}#${s4.slug}">
      <span class="num-circle">04</span>
      <span class="video-strip__text"><span class="h3">${pick(s4.name)}</span><span>${pick(s4.lead)}</span></span>
      ${arrow('video-strip__arrow')}
    </a>
  </div>
</section>`;

  const redes = `
<section class="band band--cream" aria-labelledby="redes-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${t('Plantillas', 'Templates')}</p>
      <h2 class="h1 reveal" id="redes-title">${t('Redes <em>sociales</em>', 'Social <em>media</em>')}</h2>
      <p class="lead reveal">${t('Toca o desliza cada pila para ver las publicaciones.', 'Tap or swipe each stack to browse the posts.')}</p>
    </header>
    ${stacks(ctx)}
    <div class="center-row">
      <a class="btn btn--dark" href="https://www.canva.com/p/magastudio/" target="_blank" rel="noopener">${t('Descarga plantillas gratis', 'Download free templates')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  const video = `
<section class="band video-band" aria-labelledby="video-title">
  <div class="container">
    <header class="band-head">
      <h2 class="h1 reveal" id="video-title">${t('Edición de <em>video</em>', 'Video <em>editing</em>')}</h2>
      <p class="lead reveal">${t('Pasa el mouse para ver el reel; toca el botón para escucharlo.', 'Hover to preview a reel; tap the button to hear it.')}</p>
    </header>
    ${reelsGrid(ctx, { limit: 4 })}
    <div class="center-row center-row--pair">
      <a class="btn btn--dark" href="https://www.canva.com/p/magastudio/" target="_blank" rel="noopener">${t('Explora mis plantillas de video', 'Explore my video templates')} ${arrow()}</a>
      <a class="link" href="${u('/proyectos/edicion-de-video/')}">${t('Ver más', 'See more')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  const leis = `
<section class="band band--cream leis-band" id="${t('sobre-mi', 'about')}" aria-labelledby="leis-title">
  <div class="container leis">
    <figure class="leis__portrait reveal">
      <div class="blob">${img(ctx, 'leis')}</div>
      <figcaption class="pill">${site.city}, COL</figcaption>
    </figure>
    <div class="leis__text">
      <p class="label reveal">${t('Sobre mí', 'About me')}</p>
      <h2 class="h1 reveal" id="leis-title">${t('Soy <em>Leis</em>', 'I’m <em>Leis</em>')}</h2>
      ${aboutText(ctx).map((p) => `<p class="leis__p reveal">${p}</p>`).join('')}
      <div class="reveal">${badgeBlock(ctx)}</div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: t('Inicio', 'Home'),
    path: '/',
    bodyClass: 'page-home',
    body: loader + work + ribbonBand(ctx) + leis + aboutSections(ctx) + redes + video + start + processBlock(ctx, { tone: 'lila' }) + closing(ctx, { tone: 'terra' }),
  });
}
