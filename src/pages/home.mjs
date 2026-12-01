import { layout } from '../templates/layout.mjs';
import { img, star, arrow, esc, ribbonBand, brandCard, stacks, reelsRail, processBlock, closing, badgeBlock } from '../templates/components.mjs';
import { featured, brands } from '../data/brands.mjs';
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

  const lines = t(
    ['Toda marca guarda', 'un poco de <em>magia</em>.', 'Mi trabajo', 'es encontrarla', 'y hacerla visible.'],
    ['Every brand holds', 'a little <em>magic</em>.', 'My work', 'is finding it', 'and making it seen.'],
  );
  const manifest = `
<section class="manifest" data-manifest aria-labelledby="hero-title">
  <div class="manifest__sticky">
    <h1 class="manifest__lines display" id="hero-title">${lines.map((l, i) => `<span class="ml" style="--k:${i}">${l}</span>`).join(' ')}</h1>
    <div class="manifest__foot">
      <p class="label manifest__meta">Maga Studio<br>${pick(site.tagline)} · ${site.city}</p>
      <div class="manifest__paths">
        <a class="path" href="${u('/contacto/')}"><span class="path__k">${t('Para marcas', 'For brands')}</span><span class="path__v">${t('Pide un deseo', 'Make a wish')} ${arrow()}</span></a>
        <a class="path" href="${u('/sobre-mi/')}"><span class="path__k">${t('Para equipos', 'For teams')}</span><span class="path__v">${t('Ver mi perfil', 'See my profile')} ${arrow()}</span></a>
      </div>
      <a class="manifest__down" href="#marcas" aria-label="${t('Ir al portafolio', 'Go to portfolio')}">↓</a>
    </div>
  </div>
</section>`;

  const pairs = [];
  for (let i = 0; i < 6; i += 2) pairs.push(featured.slice(i, i + 2));
  const work = `
<section class="band band--cream" id="marcas" aria-labelledby="work-title">
  <div class="container">
    <header class="band-head band-head--split">
      <div>
        <p class="label reveal">${t('Portafolio', 'Portfolio')}</p>
        <h2 class="h1 reveal" id="work-title">${t('Marcas <em>diseñadas</em>', 'Brands I <em>designed</em>')}</h2>
      </div>
      <p class="lead reveal">${t(`${brands.length} marcas entre branding, packaging y piezas personalizadas. Cada una con su propio caso de estudio.`, `${brands.length} brands across branding, packaging and custom pieces. Each one with its own case study.`)}</p>
    </header>
    ${pairs.map((p, r) => `<div class="pair${r % 2 ? ' pair--flip' : ''}">${p.map((b, k) => `<div class="reveal">${brandCard(ctx, b, { index: String(r * 2 + k + 1).padStart(2, '0'), size: k === 0 ? 'lg' : 'md' })}</div>`).join('')}</div>`).join('')}
    <div class="center-row reveal"><a class="btn btn--dark" href="${u('/proyectos/')}">${t(`Ver las ${brands.length} marcas`, `See all ${brands.length} brands`)} ${arrow()}</a></div>
  </div>
</section>`;

  const [s1, s2, s3, s4] = services;
  const card = (s, n) => `
  <li class="start-card reveal">
    <a href="${u('/servicios/')}#${s.slug}">
      <span class="start-card__media">${img(ctx, s.image, { sizes: '(min-width: 900px) 30vw, 90vw' })}</span>
      <span class="start-card__n">${star({ size: 14 })} 0${n}</span>
      <span class="h2 start-card__name">${pick(s.name)}</span>
      <span class="start-card__lead">${pick(s.lead)}</span>
      <span class="start-card__more">${t('Ver más', 'Learn more')} ${arrow()}</span>
    </a>
  </li>`;
  const start = `
<section class="band band--dark" aria-labelledby="start-title">
  <div class="container">
    <header class="band-head">
      <p class="label reveal">${t('Servicios', 'Services')}</p>
      <h2 class="h1 reveal" id="start-title">${t('¿Por dónde <em>empezamos</em>?', 'Where do we <em>begin</em>?')}</h2>
    </header>
    <ol class="start-grid">${card(s1, 1)}${card(s2, 2)}${card(s3, 3)}</ol>
    <a class="video-strip reveal" href="${u('/servicios/')}#${s4.slug}">
      <span class="video-strip__media">${img(ctx, 'reel-tutoriales', { sizes: '160px', alt: '' })}${img(ctx, 'reel-ecommerce', { sizes: '160px', alt: '' })}${img(ctx, 'reel-promocion', { sizes: '160px', alt: '' })}</span>
      <span class="video-strip__text"><span class="label">${star({ size: 12 })} 04</span><span class="h3">${pick(s4.name)}</span><span>${pick(s4.lead)}</span></span>
      ${arrow('video-strip__arrow')}
    </a>
  </div>
</section>`;

  const redes = `
<section class="band band--lila" aria-labelledby="redes-title">
  <div class="container">
    <header class="band-head band-head--split">
      <div>
        <p class="label reveal">${t('Por nichos', 'By niche')}</p>
        <h2 class="h1 reveal" id="redes-title">${t('Redes <em>sociales</em>', 'Social <em>media</em>')}</h2>
      </div>
      <p class="lead reveal">${t('Desliza cada pila para ver las publicaciones de cada nicho.', 'Swipe each stack to browse the posts for each niche.')}</p>
    </header>
    ${stacks(ctx)}
    <div class="center-row"><a class="btn btn--dark" href="${u('/proyectos/social-media/')}">${t('Ver redes sociales', 'See social media')} ${arrow()}</a></div>
  </div>
</section>`;

  const video = `
<section class="band band--dark" aria-labelledby="video-title">
  <div class="container">
    <header class="band-head band-head--split">
      <div>
        <p class="label reveal">${t('En movimiento', 'In motion')}</p>
        <h2 class="h1 reveal" id="video-title">Video</h2>
      </div>
      <p class="lead reveal">${t('Pasa el mouse para ver el reel; haz clic para escucharlo.', 'Hover to preview a reel; click to hear it.')}</p>
    </header>
  </div>
  ${reelsRail(ctx)}
  <div class="container"><a class="link link--light" href="${u('/proyectos/edicion-de-video/')}">${t('Ver todos los reels', 'See all reels')} ${arrow()}</a></div>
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
    body: loader + manifest + ribbonBand(ctx) + work + start + redes + video + leis + processBlock(ctx) + closing(ctx),
  });
}
