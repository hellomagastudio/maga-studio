import { layout } from '../templates/layout.mjs';
import { img, star, arrow, esc, ribbonBand, stacks, reelsGrid, processBlock, closing, badgeBlock } from '../templates/components.mjs';
import { featured, brands, disciplineLabel } from '../data/brands.mjs';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

export function home(ctx) {
  const { t, u, pick } = ctx;
  const tagsOf = (b) => (b.industria ? pick(b.industria) : b.disciplines.filter((d) => d !== 'redes').map((d) => pick(disciplineLabel[d])).join(' · '));

  const loader = `
<div class="loader" data-loader>
  <div class="loader__mark" aria-hidden="true">${star({ size: 64, cls: 'loader__star' })}<span>Maga Studio</span></div>
  <span class="loader__count" aria-hidden="true" data-loader-count>000</span>
  <button type="button" class="loader__skip" data-loader-skip>${t('Saltar', 'Skip')}</button>
</div>`;

  /* Hero: título palabra por palabra + columnas de portadas en movimiento */
  const words = t('Toda marca guarda un poco de <em>magia</em>.', 'Every brand holds a little <em>magic</em>.')
    .split(' ')
    .map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`)
    .join(' ');
  const col = (list, cls) => {
    const items = list.map((b) => `<span class="hero__tile">${img(ctx, 'pf/' + b.cover.id, { sizes: '260px', alt: '' })}</span>`).join('');
    return `<div class="hero__col ${cls}"><div class="hero__col-track">${items}${items}</div></div>`;
  };
  const half = Math.ceil(brands.length / 2);
  const hero = `
<section class="hero band--dark" aria-labelledby="hero-title">
  ${star({ size: 520, cls: 'hero__bigstar' })}
  <div class="container hero__grid">
    <div class="hero__text">
      <p class="label hero__kicker">Maga Studio by Leis Fereira · ${site.city} · ${t('Todo el mundo', 'Worldwide')}</p>
      <h1 class="h1 hero__title" id="hero-title">${words}</h1>
      <p class="lead hero__lead">${t('Mi trabajo es encontrarla y hacerla visible: branding, packaging y dirección de arte para marcas que quieren verse como se sienten.', 'My work is finding it and making it visible: branding, packaging and art direction for brands that want to look the way they feel.')}</p>
      <div class="hero__paths">
        <a class="path" href="${u('/contacto/')}"><span class="path__k">${t('Para marcas', 'For brands')}</span><span class="path__v">${t('Pide un deseo', 'Make a wish')} ${arrow()}</span></a>
        <a class="path" href="${u('/sobre-mi/')}"><span class="path__k">${t('Para equipos', 'For teams')}</span><span class="path__v">${t('Ver mi perfil', 'See my profile')} ${arrow()}</span></a>
      </div>
    </div>
    <div class="hero__cols" aria-hidden="true">
      ${col(brands.slice(0, half), 'hero__col--up')}
      ${col(brands.slice(half), 'hero__col--down')}
    </div>
  </div>
</section>`;

  /* Proyectos destacados: dos filas de tarjetas que se desplazan */
  const card = (b, hidden) => {
    const ar = Math.min(1.6, Math.max(0.75, b.cover.w / b.cover.h)).toFixed(3);
    return `<a class="feat-card" href="${u(`/proyectos/${b.slug}/`)}" style="--ar:${ar};--focus:${b.focus}"${hidden ? ' tabindex="-1" aria-hidden="true"' : ''}>
      ${img(ctx, 'pf/' + b.cover.id, { sizes: '(min-width: 900px) 40vw, 80vw', alt: '' })}
      <span class="feat-card__cap"><b>${esc(b.name)}</b> — ${esc(tagsOf(b))}</span>
    </a>`;
  };
  const row = (list, rev) => `<div class="feat-row${rev ? ' feat-row--rev' : ''}"><div class="feat-track">${list.map((b) => card(b)).join('')}${list.map((b) => card(b, true)).join('')}</div></div>`;
  const work = `
<section class="band band--dark feat" id="marcas" aria-labelledby="work-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${t('Portafolio', 'Portfolio')}</p>
      <h2 class="h1 reveal" id="work-title">${t('Proyectos <em>destacados</em>', 'Featured <em>work</em>')}</h2>
      <a class="btn btn--lila reveal" href="${u('/proyectos/')}">${t(`Ver las ${brands.length} marcas`, `See all ${brands.length} brands`)} ${arrow()}</a>
    </header>
  </div>
  <div class="feat-rows">
    ${row(featured.slice(0, 6))}
    ${row(featured.slice(6, 12), true)}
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
      <p class="label reveal">${t('Por nichos', 'By niche')}</p>
      <h2 class="h1 reveal" id="redes-title">${t('Redes <em>sociales</em>', 'Social <em>media</em>')}</h2>
      <p class="lead reveal">${t('Toca o desliza cada pila para ver las publicaciones.', 'Tap or swipe each stack to browse the posts.')}</p>
    </header>
    ${stacks(ctx)}
    <div class="center-row center-row--pair">
      <a class="btn btn--dark" href="${u('/proyectos/social-media/')}">${t('Ver redes sociales', 'See social media')} ${arrow()}</a>
      <a class="btn btn--outline" href="https://www.canva.com/p/magastudio/" target="_blank" rel="noopener">${t('Descarga plantillas gratis', 'Download free templates')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  const video = `
<section class="band band--dark" aria-labelledby="video-title">
  <div class="container">
    <header class="band-head">
      <h2 class="h1 reveal" id="video-title">${t('Edición de <em>video</em>', 'Video <em>editing</em>')}</h2>
      <p class="lead reveal">${t('Pasa el mouse para ver el reel; toca el botón para escucharlo.', 'Hover to preview a reel; tap the button to hear it.')}</p>
    </header>
    ${reelsGrid(ctx, { limit: 4 })}
    <div class="center-row center-row--pair">
      <a class="btn btn--lila" href="https://www.canva.com/p/magastudio/" target="_blank" rel="noopener">${t('Explora mis plantillas de video', 'Explore my video templates')} ${arrow()}</a>
      <a class="link link--light" href="${u('/proyectos/edicion-de-video/')}">${t('Ver los 9 reels', 'See all 9 reels')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  const leis = `
<section class="band band--cream" aria-labelledby="leis-title">
  <div class="container leis">
    <figure class="leis__portrait reveal">
      <div class="blob">${img(ctx, 'leis', { sizes: '(min-width: 900px) 34vw, 80vw' })}</div>
      <figcaption class="pill">${site.city}, COL</figcaption>
    </figure>
    <div class="leis__text">
      <p class="label reveal">${t('Sobre mí', 'About me')}</p>
      <h2 class="h1 reveal" id="leis-title">${t('Soy <em>Leis</em>', 'I’m <em>Leis</em>')}</h2>
      <p class="lead reveal">${t(
        'Soy Leis, diseñadora de marcas especializada en branding y creadora de Maga Studio. Mi enfoque une estrategia, dirección de arte y atención al detalle para crear marcas claras, estéticas y funcionales.',
        'I’m Leis, a brand designer specialised in branding and the creator of Maga Studio. My approach brings together strategy, art direction and attention to detail to create clear, beautiful and functional brands.',
      )}</p>
      <div class="reveal">${badgeBlock(ctx)}</div>
      <a class="btn btn--dark reveal" href="${u('/sobre-mi/')}">${t('Conoce mi perfil', 'See my profile')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: t('Inicio', 'Home'),
    path: '/',
    bodyClass: 'page-home',
    body: loader + hero + ribbonBand(ctx) + work + redes + video + start + processBlock(ctx) + leis + closing(ctx, { tone: 'terra' }),
  });
}
