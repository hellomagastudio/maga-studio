import { layout } from '../templates/layout.mjs';
import { img, star, arrow, marquee, ctaBlock, esc } from '../templates/components.mjs';
import { projects, social, reels } from '../data/projects.mjs';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

const bySlug = Object.fromEntries([...projects, social, reels].map((p) => [p.slug, p]));

export function home(ctx) {
  const heroSlides = [
    { p: bySlug['champagne-pages'], image: 'champagne-planners' },
    { p: bySlug['the-habit-base'], image: 'habit-book' },
    { p: bySlug['aire'], image: 'aire-cards' },
  ];

  const hero = `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero__grid">
    <p class="hero__eyebrow label">Branding &amp; dirección de arte</p>
    <p class="hero__loc label">Medellín, COL <span class="muted">6.24° N — 75.58° O</span></p>

    <h1 class="hero__title" id="hero-title">
      <span class="line"><span>Marcas con</span></span>
      <span class="line"><span><em>magia</em>,</span></span>
      <span class="line"><span>diseñadas</span></span>
      <span class="line"><span>con criterio.</span></span>
    </h1>

    <div class="hero__media" data-hero-media>
      ${heroSlides
        .map(
          (s, i) => `<figure class="hero__slide${i === 0 ? ' is-active' : ''}" data-slide="${i}" style="--bg:${s.p.theme.bg}">
        ${img(s.image, { sizes: '(min-width: 900px) 34vw, 80vw', eager: i === 0, priority: i === 0 })}
      </figure>`,
        )
        .join('')}
      ${img('star-lilac', { cls: 'hero__sticker', sizes: '140px', alt: '', eager: true })}
    </div>

    <div class="hero__intro">
      <p>Somos un estudio boutique de branding y dirección de arte. Creamos identidades, empaques y contenido que combinan estrategia, estética y funcionalidad.</p>
      <div class="hero__actions">
        <a class="btn btn--pill btn--dark" href="/proyectos/">Ver proyectos ${arrow()}</a>
        <a class="btn btn--text" href="/contacto/">Iniciar un proyecto</a>
      </div>
    </div>

    <ol class="hero__index" aria-label="Proyectos destacados">
      ${heroSlides
        .map(
          (s, i) => `<li><a href="/proyectos/${s.p.slug}/" data-slide-trigger="${i}"${i === 0 ? ' class="is-active"' : ''}><span class="n">0${i + 1}</span><span class="t">${esc(s.p.name)}</span><span class="c">${esc(s.p.categories[0])}</span></a></li>`,
        )
        .join('')}
    </ol>
  </div>
</section>`;

  const intro = `
<section class="intro section" aria-labelledby="intro-title">
  <div class="container intro__grid">
    <p class="label intro__label reveal">(01) El estudio</p>
    <h2 class="visually-hidden" id="intro-title">El estudio</h2>
    <p class="intro__statement reveal">Maga Studio nace del oficio de Leis: ocho años diseñando identidades, empaques y contenido para clientes internacionales. Cada marca se trabaja a medida, <em>con estrategia, con estética</em> y con una idea clara de cómo va a vivir en el mundo real.</p>
    <dl class="facts">
      <div class="facts__item reveal"><dt>Años de oficio</dt><dd>08</dd></div>
      <div class="facts__item reveal"><dt>Clientes</dt><dd>Internacionales</dd></div>
      <div class="facts__item reveal"><dt>Canva Creator</dt><dd>LATAM</dd></div>
    </dl>
    <a class="btn btn--text intro__link reveal" href="/estudio/">Conoce el estudio ${arrow()}</a>
  </div>
</section>`;

  const f1 = bySlug['champagne-pages'];
  const f2 = bySlug['the-habit-base'];
  const f3 = bySlug['bare-skin'];
  const indexList = [...projects.slice(3), social, reels];

  const work = `
<section class="work section" aria-labelledby="work-title">
  <div class="container">
    <header class="section-head">
      <p class="label reveal">(02) Proyectos seleccionados</p>
      <h2 class="section-head__title reveal" id="work-title">Trabajo <em>seleccionado</em></h2>
      <a class="btn btn--text section-head__link reveal" href="/proyectos/">Ver todos los proyectos ${arrow()}</a>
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
          <div class="feature__meta">
            <span class="feature__n">02</span>
            <h3 class="feature__title">${f2.name}</h3>
            <p class="feature__cat">${esc(f2.categories.join(' · '))}</p>
          </div>
        </a>
      </article>
      <article class="feature feature--b reveal">
        <a href="/proyectos/${f3.slug}/" class="feature__link">
          <div class="feature__media feature__media--tall img-zoom" style="--bg:${f3.theme.bg}">${img('bare-serum', { sizes: '(min-width: 900px) 36vw, 94vw' })}</div>
          <div class="feature__meta">
            <span class="feature__n">03</span>
            <h3 class="feature__title">${f3.name}</h3>
            <p class="feature__cat">${esc(f3.categories.join(' · '))}</p>
          </div>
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

  const serv = `
<section class="services-band section section--dark" aria-labelledby="services-title">
  <div class="container services-band__grid">
    <header class="services-band__head">
      <p class="label reveal">(03) Áreas de especialización</p>
      <h2 class="services-band__title reveal" id="services-title">Lo que <em>hacemos</em></h2>
      <p class="services-band__text reveal">Cuatro disciplinas que trabajan juntas para que tu marca se vea, se sienta y se mueva con coherencia.</p>
      <a class="btn btn--pill btn--light reveal" href="/servicios/">Ver servicios ${arrow()}</a>
    </header>
    <ol class="services-list">
      ${services
        .map(
          (s) => `<li class="services-list__item reveal">
        <a href="/servicios/#${s.slug}">
          <span class="services-list__n">${s.number}</span>
          <span class="services-list__name">${s.name}</span>
          <span class="services-list__desc">${esc(s.short)}</span>
          <span class="services-list__img">${img(s.image, { sizes: '220px', alt: '' })}</span>
          ${arrow('services-list__arrow')}
        </a>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>`;

  const strip = `
<section class="strip section" aria-labelledby="strip-title">
  <div class="container strip__head">
    <p class="label reveal">Social media &amp; video</p>
    <h2 class="strip__title reveal" id="strip-title">Contenido que <em>se queda</em> en el feed</h2>
    <div class="strip__links reveal">
      <a class="btn btn--text" href="/proyectos/social-media/">Social media ${arrow()}</a>
      <a class="btn btn--text" href="/proyectos/edicion-de-video/">Edición de video ${arrow()}</a>
    </div>
  </div>
  <div class="strip__rail" data-drag-scroll tabindex="0" aria-label="Selección de piezas para redes (desplázate horizontalmente)">
    ${['podcast-1', 'fitness-1', 'personal-5', 'lifestyle-1', 'podcast-2', 'fitness-6', 'personal-9', 'lifestyle-5', 'podcast-5', 'fitness-2']
      .map((n) => `<figure class="strip__item">${img(n, { sizes: '(min-width: 900px) 22vw, 64vw' })}</figure>`)
      .join('')}
  </div>
</section>`;

  const philosophy = `
<section class="philosophy section section--lilac" aria-labelledby="philo-title">
  ${img('star-lime', { cls: 'philosophy__star', sizes: '180px', alt: '' })}
  <div class="container">
    <p class="label reveal">(04) Filosofía</p>
    <h2 class="philosophy__quote reveal" id="philo-title">Una marca se <em>siente</em> antes de entenderse. Nuestro trabajo es que esa primera impresión diga exactamente lo que tiene que decir.</h2>
    <ol class="principles">
      <li class="reveal"><span class="principles__n">i.</span><h3>Estrategia</h3><p>Cada decisión visual responde a quién eres y a quién quieres llegar. Primero el porqué, después la forma.</p></li>
      <li class="reveal"><span class="principles__n">ii.</span><h3>Estética</h3><p>Belleza con intención: piezas cuidadas hasta el detalle, de esas que dan ganas de guardar.</p></li>
      <li class="reveal"><span class="principles__n">iii.</span><h3>Funcionalidad</h3><p>Sistemas que funcionan igual en una caja, en una historia de Instagram o en una pantalla.</p></li>
    </ol>
  </div>
</section>`;

  const founder = `
<section class="founder section" aria-labelledby="founder-title">
  <div class="container founder__grid">
    <figure class="founder__portrait reveal">
      <div class="blob">${img('leis', { sizes: '(min-width: 900px) 34vw, 80vw' })}</div>
      <figcaption class="pill pill--lilac">${site.city}, COL</figcaption>
    </figure>
    <div class="founder__text">
      <p class="label reveal">(05) La fundadora</p>
      <h2 class="founder__title reveal" id="founder-title">Soy <em>Leis</em></h2>
      <p class="reveal">Diseñadora gráfica con ocho años de experiencia en comunicación visual, branding y desarrollo de identidades visuales para clientes internacionales.</p>
      <p class="reveal">Me especializo en crear conceptos creativos, sistemas gráficos y piezas de comunicación que combinan estrategia, estética y funcionalidad. Como Canva Creator LATAM, sigo explorando nuevas formas de crear recursos visuales que inspiren, comuniquen y conecten a las marcas con sus audiencias.</p>
      <p class="founder__sign reveal" aria-label="Con cariño, Leis">xoxo, <span>Leis</span></p>
      <a class="btn btn--pill btn--dark reveal" href="/estudio/">Sobre el estudio ${arrow()}</a>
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
    body: hero + marquee('Maga Studio') + intro + work + serv + strip + philosophy + founder + ctaBlock(),
  });
}
