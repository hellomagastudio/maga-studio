import { layout } from '../templates/layout.mjs';
import { img, star, arrow, esc, ctaBlock } from '../templates/components.mjs';
import { projects, social, reels } from '../data/projects.mjs';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

const bySlug = Object.fromEntries([...projects, social, reels].map((p) => [p.slug, p]));

export function home(ctx) {
  /* Intro: la estrella se dibuja y aparece la marca (una vez por sesión) */
  const loader = `
<div class="loader" data-loader>
  <div class="loader__mark" aria-hidden="true">${star({ size: 64, cls: 'loader__star' })}<span>Maga Studio</span></div>
  <span class="loader__count" aria-hidden="true" data-loader-count>000</span>
  <button type="button" class="loader__skip" data-loader-skip>Saltar</button>
</div>`;

  /* Manifiesto: las líneas se encienden con el scroll */
  const lines = ['Toda marca guarda', 'un poco de <em>magia</em>.', 'Nuestro trabajo', 'es <em>encontrarla</em>', 'y hacerla visible.'];
  const manifest = `
<section class="manifest" data-manifest aria-labelledby="hero-title">
  <div class="manifest__sticky">
    ${img('star-lime', { cls: 'manifest__star', sizes: '160px', alt: '', eager: true })}
    <h1 class="manifest__lines" id="hero-title">
      ${lines.map((l, i) => `<span class="ml" style="--k:${i}">${l}</span>`).join(' ')}
    </h1>
    <div class="manifest__foot">
      <p class="manifest__meta">Branding &amp; dirección de arte<br>${site.city}, COL</p>
      <div class="manifest__paths">
        <a class="path" href="/contacto/"><span class="path__k">Para marcas</span><span class="path__v">Iniciar un proyecto ${arrow()}</span></a>
        <a class="path" href="/sobre-mi/"><span class="path__k">Para equipos</span><span class="path__v">Ver mi perfil ${arrow()}</span></a>
      </div>
      <a class="manifest__down" href="#acerca" aria-label="Bajar a la siguiente sección">↓</a>
    </div>
  </div>
</section>`;

  const about = `
<section class="band band--cream about-band" id="acerca" aria-labelledby="about-title">
  <div class="container center">
    <p class="label reveal">Acerca de Maga Studio</p>
    <h2 class="visually-hidden" id="about-title">Acerca de Maga Studio</h2>
    <p class="statement reveal">Maga Studio es el estudio de Leis: ocho años diseñando identidades, empaques y contenido para clientes internacionales. Cada marca se trabaja a medida, <em>con estrategia y con estética</em>, pensando en cómo va a vivir en el mundo real.</p>
    <dl class="facts facts--center">
      <div class="facts__item reveal"><dt>Años de oficio</dt><dd>08</dd></div>
      <div class="facts__item reveal"><dt>Clientes</dt><dd>Internacionales</dd></div>
      <div class="facts__item reveal"><dt>Canva Creator</dt><dd>LATAM</dd></div>
    </dl>
  </div>
</section>`;

  const serv = `
<section class="band band--lila" aria-labelledby="services-title">
  <div class="container">
    <header class="band-head">
      <h2 class="band-head__title reveal" id="services-title">Servicios</h2>
      <p class="band-head__sub reveal">Cuatro disciplinas para que tu marca se vea, se sienta y se mueva con coherencia.</p>
    </header>
    <ol class="svc-grid">
      ${services
        .map(
          (s) => `<li class="svc reveal">
        <a href="/servicios/#${s.slug}">
          <span class="svc__media">${img(s.image, { sizes: '(min-width: 1100px) 22vw, (min-width: 700px) 45vw, 90vw' })}</span>
          <span class="svc__n">${s.number}</span>
          <span class="svc__name">${s.name}</span>
          <span class="svc__desc">${esc(s.short)}</span>
          <span class="svc__more">Ver más ${arrow()}</span>
        </a>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>`;

  const f1 = bySlug['champagne-pages'];
  const f2 = bySlug['the-habit-base'];
  const f3 = bySlug['bare-skin'];
  const indexList = [...projects.slice(3), social, reels];
  const work = `
<section class="band band--vino work-band" aria-labelledby="work-title">
  <div class="container">
    <header class="band-head">
      <h2 class="band-head__title reveal" id="work-title">Proyectos destacados</h2>
      <a class="btn btn--pill btn--small btn--lila reveal" href="/proyectos/">Ver todos ${arrow()}</a>
    </header>

    <article class="feature feature--wide reveal">
      <a href="/proyectos/${f1.slug}/" class="feature__link">
        <div class="feature__media img-zoom" style="--bg:${f1.theme.bg}">${img('champagne-planners', { sizes: '(min-width: 1400px) 1320px, 94vw' })}</div>
        <div class="feature__meta">
          <span class="feature__n">01</span>
          <h3 class="feature__title">${f1.name}</h3>
          <p class="feature__summary">${esc(f1.summary)}</p>
          <p class="feature__cat">${esc(f1.categories.join(' · '))}</p>
        </div>
      </a>
    </article>

    <div class="feature-pair">
      <article class="feature feature--a reveal">
        <a href="/proyectos/${f2.slug}/" class="feature__link">
          <div class="feature__media img-zoom" style="--bg:${f2.theme.bg}">${img('habit-book', { sizes: '(min-width: 900px) 56vw, 94vw' })}</div>
          <div class="feature__meta"><span class="feature__n">02</span><h3 class="feature__title">${f2.name}</h3><p class="feature__cat">${esc(f2.categories.join(' · '))}</p></div>
        </a>
      </article>
      <article class="feature feature--b reveal">
        <a href="/proyectos/${f3.slug}/" class="feature__link">
          <div class="feature__media feature__media--tall img-zoom" style="--bg:${f3.theme.bg}">${img('bare-serum', { sizes: '(min-width: 900px) 36vw, 94vw' })}</div>
          <div class="feature__meta"><span class="feature__n">03</span><h3 class="feature__title">${f3.name}</h3><p class="feature__cat">${esc(f3.categories.join(' · '))}</p></div>
        </a>
      </article>
    </div>

    <div class="project-index" data-preview-list>
      <p class="label project-index__label">Índice</p>
      <ul>
        ${indexList
          .map(
            (p, i) => `<li class="reveal"><a href="/proyectos/${p.slug}/" data-preview="${p.cover}">
          <span class="pi__n">${String(i + 4).padStart(2, '0')}</span>
          <span class="pi__name">${esc(p.name)}</span>
          <span class="pi__ind">${esc(p.industry)}</span>
          <span class="pi__cat">${esc(p.categories.slice(0, 2).join(' · '))}</span>
          ${arrow('pi__arrow')}
        </a></li>`,
          )
          .join('')}
      </ul>
      <div class="preview" aria-hidden="true" data-preview-box>
        ${indexList.map((p) => `<div class="preview__item" data-preview-item="${p.cover}">${img(p.cover, { sizes: '320px', alt: '' })}</div>`).join('')}
      </div>
    </div>
  </div>
</section>`;

  const rail = (label, names, dir) => `
  <div class="rail${dir === 'rev' ? ' rail--rev' : ''}">
    <p class="rail__label label">${label}</p>
    <div class="rail__viewport"><div class="rail__track">
      ${[...names, ...names].map((n, i) => `<figure class="rail__item"${i >= names.length ? ' aria-hidden="true"' : ''}>${img(n, { sizes: '(min-width: 900px) 18vw, 52vw', alt: i >= names.length ? '' : undefined })}</figure>`).join('')}
    </div></div>
  </div>`;
  const redes = `
<section class="band band--cream" aria-labelledby="redes-title">
  <div class="container">
    <header class="band-head">
      <h2 class="band-head__title reveal" id="redes-title">Redes sociales</h2>
      <p class="band-head__sub reveal">Publicaciones con una línea visual propia para cada marca y cada nicho.</p>
    </header>
  </div>
  ${rail('Podcast · Wellness', ['podcast-1', 'fitness-1', 'podcast-2', 'fitness-6', 'podcast-5', 'fitness-2', 'podcast-4', 'fitness-3'], 'fwd')}
  ${rail('Marca personal · Lifestyle', ['personal-5', 'lifestyle-1', 'personal-9', 'lifestyle-5', 'personal-1', 'lifestyle-3', 'personal-7', 'lifestyle-6'], 'rev')}
  <div class="container center"><a class="btn btn--pill btn--dark" href="/proyectos/social-media/">Ver social media ${arrow()}</a></div>
</section>`;

  const video = `
<section class="band band--vino" aria-labelledby="video-title">
  <div class="container">
    <header class="band-head">
      <h2 class="band-head__title reveal" id="video-title">Video</h2>
      <p class="band-head__sub reveal">Reels con ritmo, subtítulos y tipografía en movimiento.</p>
    </header>
  </div>
  <div class="reel-rail" data-reel-rail>
    <div class="reel-rail__track" data-rail-track tabindex="0" aria-label="Reels (desplázate horizontalmente)">
      ${reels.items
        .map(
          (r, i) => `<figure class="reel reel--rail">
        <figcaption class="reel__label"><span>${String(i + 1).padStart(2, '0')}</span> ${esc(r.label)}</figcaption>
        <div class="reel__frame" data-reel>
          <video playsinline preload="none" poster="/assets/img/reel-${r.slug}-720.webp" data-src="/assets/video/${r.slug}.mp4" aria-label="Reel: ${esc(r.label)}"></video>
          <button type="button" class="reel__play" data-reel-play aria-label="Reproducir reel: ${esc(r.label)}"><span aria-hidden="true">▶</span></button>
        </div>
      </figure>`,
        )
        .join('')}
    </div>
    <div class="container reel-rail__nav">
      <button type="button" class="round-btn" data-rail-prev aria-label="Reels anteriores">←</button>
      <button type="button" class="round-btn" data-rail-next aria-label="Reels siguientes">→</button>
      <a class="btn btn--text" href="/proyectos/edicion-de-video/">Ver todos los reels ${arrow()}</a>
    </div>
  </div>
</section>`;

  const profile = `
<section class="band band--soft" aria-labelledby="profile-title">
  <div class="container profile">
    <figure class="profile__portrait reveal">
      <div class="blob">${img('leis', { sizes: '(min-width: 900px) 34vw, 80vw' })}</div>
      <figcaption class="pill pill--lilac">${site.city}, COL</figcaption>
    </figure>
    <div class="profile__text">
      <p class="label reveal">Perfil profesional</p>
      <h2 class="profile__title reveal" id="profile-title">Hola, soy <em>Leis</em></h2>
      <p class="profile__role reveal">Diseñadora gráfica y directora creativa</p>
      <p class="reveal">Ocho años en comunicación visual, branding e identidades visuales para clientes internacionales. Creo conceptos, sistemas gráficos y piezas que combinan estrategia, estética y funcionalidad.</p>
      <dl class="cv-mini reveal">
        <div><dt>Especialidad</dt><dd>Branding · Packaging · Dirección de arte · Contenido digital</dd></div>
        <div><dt>Herramientas</dt><dd>Illustrator · Photoshop · InDesign · Figma · Canva · CapCut · IA generativa</dd></div>
        <div><dt>Destacado</dt><dd>Canva Creator LATAM</dd></div>
        <div><dt>Modalidad</dt><dd>Desde Medellín para clientes de todo el mundo</dd></div>
      </dl>
      <div class="profile__actions reveal">
        <a class="btn btn--pill btn--dark" href="/sobre-mi/">Ver perfil completo ${arrow()}</a>
        ${site.cvUrl ? `<a class="btn btn--pill btn--outline" href="${site.cvUrl}" download>Descargar CV</a>` : ''}
        <a class="btn btn--text" href="mailto:${site.personalEmail}">${site.personalEmail}</a>
      </div>
    </div>
  </div>
</section>`;

  return layout({
    title: 'Inicio',
    description: site.description,
    path: '/',
    current: '/',
    bodyClass: 'page-home',
    version: ctx.version,
    body: loader + manifest + about + serv + work + redes + video + profile + ctaBlock(),
  });
}
