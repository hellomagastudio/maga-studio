import { layout } from '../templates/layout.mjs';
import { img, star, arrow, esc, todo, ribbonBand, stacks, reelsGrid, processBlock, closing, badgeBlock } from '../templates/components.mjs';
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
  const words = t('Crear es un acto de <em>magia</em>.', 'Creating is an act of <em>magic</em>.')
    .split(' ')
    .map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`)
    .join(' ');
  /* Sello circular giratorio con texto */
  const starPoly = star({ size: 60 }).match(/<polygon[^>]*>/)[0];
  const seal = (text) => `<svg class="seal" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <defs><path id="seal-c" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"/></defs>
    <circle cx="100" cy="100" r="99" class="seal__bg"/>
    <g class="seal__ring"><text><textPath href="#seal-c" textLength="436" lengthAdjust="spacing">${text}</textPath></text></g>
    <g transform="translate(72 72) scale(0.56)" class="seal__star">${starPoly}</g>
  </svg>`;
  const hello = t('Hola, soy Leis', 'Hi, I’m Leis');
  const heroPhoto = (cls) => `<figure class="hero-photo ${cls}" aria-hidden="true">
      <div class="hero-photo__blob">${img(ctx, 'leis', { sizes: '260px', alt: '', eager: true })}</div>
      <span class="sticker sticker--lila">${hello} ${star({ size: 12 })}</span>
    </figure>`;
  const hero = `
<section class="hero hero--center hero--b band--cream" aria-labelledby="hero-title">
  <div class="hero__deco" aria-hidden="true">
    ${heroPhoto('float float--a')}
    <div class="hero-seal float float--b">${seal(t('MAGA STUDIO ✷ PIDE UN DESEO ✷ ', 'MAGA STUDIO ✷ MAKE A WISH ✷ '))}</div>
    <img class="hero-badge float float--c" src="${site.canvaBadge}" alt="" width="140" height="140" loading="eager">
  </div>
  <div class="container hero__grid">
    <div class="hero__text">
      ${heroPhoto('hero-photo--m')}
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
  const stLabel = { abierta: { es: 'Agenda abierta', en: 'Open' }, pocos: { es: 'Pocos cupos', en: 'Few spots' }, completa: { es: 'Completa', en: 'Fully booked' } };
  const tracker = `<div class="tracker reveal">
      <span class="tracker__title">${star({ size: 14 })} ${t('Agenda de proyectos', 'Project availability')}</span>
      <ul class="tracker__months">${site.availability.map((m) => `<li class="tracker__m tracker__m--${m.status || 'todo'}"><span class="tracker__dot" aria-hidden="true"></span><b>${pick(m)}</b> ${m.status ? `<span>${pick(stLabel[m.status])}</span>` : todo(ctx)}</li>`).join('')}</ul>
      <a class="link" href="${u('/contacto/')}">${t('Reserva tu cupo', 'Book your spot')} ${arrow()}</a>
    </div>`;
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
    ${tracker}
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
    body: loader + hero + names + ribbonBand(ctx) + work + wave + redes + video + start + processBlock(ctx) + leis + closing(ctx, { tone: 'terra' }),
  });
}
