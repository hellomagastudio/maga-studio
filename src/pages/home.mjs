import { layout } from '../templates/layout.mjs';
import { img, star, arrow, esc, ribbonBand, stacks, reelsGrid, processBlock, closing, badgeBlock, aboutText } from '../templates/components.mjs';
import { featured, bySlug } from '../data/brands.mjs';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

export function home(ctx) {
  const { t, u, pick } = ctx;

  const loader = `
<div class="loader" data-loader>
  <div class="loader__mark" aria-hidden="true">${star({ size: 64, cls: 'loader__star' })}<span>Maga Studio</span></div>
  <span class="loader__count" aria-hidden="true" data-loader-count>000</span>
  <button type="button" class="loader__skip" data-loader-skip>${t('Saltar', 'Skip')}</button>
</div>`;

  /* Hero: título palabra por palabra + columnas de portadas en movimiento */
  const words = t('Crear es un acto de <em>magia</em>.', 'Creating is an act of <em>magic</em>.')
    .split(' ')
    .map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`)
    .join(' ');
  /* Polaroids con fotos reales de las marcas */
  const polaroid = (slug, cls) => {
    const b = bySlug[slug];
    return `<a class="polaroid ${cls}" href="${u(`/proyectos/${b.slug}/`)}" style="--focus:${b.focus}">
      <span class="polaroid__photo">${img(ctx, 'pf/' + b.cover.id, { alt: '', eager: true })}</span>
      <span class="polaroid__cap">${esc(b.name)}</span>
    </a>`;
  };
  const hero = `
<section class="hero hero--center hero--b band--cream" aria-labelledby="hero-title">
  <div class="hero__glow" aria-hidden="true"><span class="glow glow--lila"></span><span class="glow glow--terra"></span><span class="glow glow--dark"></span></div>
  <div class="hero__polaroids">
    ${polaroid('champagne-pages', 'float polaroid--l')}
    ${polaroid('inner-elixir', 'float polaroid--r')}
    ${polaroid('ouro', 'float polaroid--back')}
  </div>
  <div class="container hero__grid">
    <div class="hero__text">
      <p class="label hero__kicker">Maga Studio · Leis Fereira</p>
      <h1 class="h1 hero__title" id="hero-title">${words}</h1>
      <p class="lead hero__lead">${t('Convertimos ideas, historias y visiones en marcas con identidad propia. Branding, packaging y dirección de arte.', 'We turn ideas, stories and visions into brands with an identity of their own. Branding, packaging and art direction.')}</p>
      <div class="hero__paths">
        <div class="path-group"><span class="label path-group__k">${t('Para marcas', 'For brands')}</span><a class="btn btn--dark btn--wide" href="${u('/contacto/')}">${t('Pide un deseo', 'Make a wish')} ${arrow()}</a></div>
        <div class="path-group"><span class="label path-group__k">${t('Para equipos', 'For teams')}</span><a class="btn btn--outline btn--wide" href="${u('/sobre-mi/')}">${t('Ver mi perfil', 'See my profile')} ${arrow()}</a></div>
      </div>
    </div>
  </div>
</section>`;

  /* Franja de marcas (nombres reales del portafolio) */
  const nameItems = (hidden) => featured.map((b) => `<li${hidden ? ' aria-hidden="true"' : ''}>${esc(b.name)}${star({ size: 12, cls: 'names__star' })}</li>`).join('');
  const names = `
<section class="names-band" aria-labelledby="names-title">
  <p class="label names__label" id="names-title">${t('Marcas que he diseñado', 'Brands I’ve designed')}</p>
  <div class="names"><ul class="names__track">${nameItems()}${nameItems(true)}</ul></div>
</section>`;

  /* Cinta ondulada */
  const wavePath = (() => { let d = 'M0 70'; for (let x = 0; x < 9000; x += 720) d += ` Q${x + 180} 20 ${x + 360} 70 T${x + 720} 70`; return d; })();
  const waveUnit = t('UN LUGAR DONDE LOS DESEOS SE CUMPLEN ✷ MAGA STUDIO ✷ ', 'A PLACE WHERE WISHES COME TRUE ✷ MAGA STUDIO ✷ ');
  const wave = `
<section class="wave-band band--cream" aria-label="${t('Un lugar donde los deseos se cumplen', 'A place where wishes come true')}">
  <svg class="wave" viewBox="0 0 1440 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <path id="wave-p" d="${wavePath}" fill="none"/>
    <text><textPath href="#wave-p" data-wave data-reps="8">${waveUnit.repeat(8)}</textPath></text>
  </svg>
</section>`;

  /* Proyectos destacados: dos filas de tarjetas que se desplazan */
  const card = (b, hidden) => {
    const ar = Math.min(1.6, Math.max(0.75, b.cover.w / b.cover.h)).toFixed(3);
    return `<a class="feat-card" href="${u(`/proyectos/${b.slug}/`)}" style="--ar:${ar};--focus:${b.focus}"${hidden ? ' tabindex="-1" aria-hidden="true"' : ''}>
      ${img(ctx, 'pf/' + b.cover.id, { alt: '' })}
      <span class="feat-card__cap"><b>${esc(b.name)}</b>${pick(b.category) ? ` — ${esc(pick(b.category))}` : ''}</span>
    </a>`;
  };
  const row = (list, rev) => `<div class="feat-row${rev ? ' feat-row--rev' : ''}"><div class="feat-track">${list.map((b) => card(b)).join('')}${list.map((b) => card(b, true)).join('')}</div></div>`;
  const work = `
<section class="band band--dark feat" id="marcas" aria-labelledby="work-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${t('Portafolio', 'Portfolio')}</p>
      <h2 class="h1 reveal" id="work-title">${t('Proyectos <em>destacados</em>', 'Featured <em>work</em>')}</h2>
      <a class="btn btn--lila reveal" href="${u('/proyectos/')}">${t('Ver todos los proyectos', 'See all projects')} ${arrow()}</a>
    </header>
  </div>
  <div class="feat-rows">
    ${row(featured.slice(0, 4))}
    ${row(featured.slice(4, 8), true)}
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
<section class="band band--dark" aria-labelledby="video-title">
  <div class="container">
    <header class="band-head">
      <h2 class="h1 reveal" id="video-title">${t('Edición de <em>video</em>', 'Video <em>editing</em>')}</h2>
      <p class="lead reveal">${t('Pasa el mouse para ver el reel; toca el botón para escucharlo.', 'Hover to preview a reel; tap the button to hear it.')}</p>
    </header>
    ${reelsGrid(ctx, { limit: 4 })}
    <div class="center-row center-row--pair">
      <a class="btn btn--lila" href="https://www.canva.com/p/magastudio/" target="_blank" rel="noopener">${t('Explora mis plantillas de video', 'Explore my video templates')} ${arrow()}</a>
      <a class="link link--light" href="${u('/proyectos/edicion-de-video/')}">${t('Ver más', 'See more')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  const leis = `
<section class="band band--dark leis-band" aria-labelledby="leis-title">
  <div class="container leis">
    <figure class="leis__portrait reveal">
      <div class="blob">${img(ctx, 'leis')}</div>
      <figcaption class="pill">${site.city}, COL</figcaption>
    </figure>
    <div class="leis__text">
      <p class="label reveal">${t('Sobre mí', 'About me')}</p>
      <h2 class="h1 reveal" id="leis-title">${t('Soy <em>Leis</em>', 'I’m <em>Leis</em>')}</h2>
      ${aboutText(ctx).map((p, i) => `<p class="${i ? '' : 'lead '}reveal">${p}</p>`).join('')}
      <div class="reveal">${badgeBlock(ctx)}</div>
      <a class="btn btn--lila reveal" href="${u('/sobre-mi/')}">${t('Conoce mi perfil', 'See my profile')} ${arrow()}</a>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: t('Inicio', 'Home'),
    path: '/',
    bodyClass: 'page-home',
    body: loader + hero + leis + names + work + ribbonBand(ctx) + wave + redes + video + start + processBlock(ctx) + closing(ctx, { tone: 'terra' }),
  });
}
