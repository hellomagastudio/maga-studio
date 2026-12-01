import { layout } from '../templates/layout.mjs';
import { img, arrow, ctaBlock, marquee } from '../templates/components.mjs';
import { process } from '../data/services.mjs';
import { site } from '../data/site.mjs';

const tools = {
  Diseño: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'Figma', 'Canva'],
  'Video y contenido': ['CapCut', 'Canva', 'Notion'],
  'IA generativa': ['Midjourney', 'Nano Banana', 'ChatGPT'],
};

export function aboutPage(ctx) {
  const body = `
<section class="page-hero page-hero--band page-hero--soft container about-hero">
  <p class="label reveal">El estudio</p>
  <h1 class="page-hero__title reveal">Diseño con <em>alma</em>,<br>oficio y criterio</h1>
</section>

<section class="about-intro container" aria-labelledby="about-founder">
  <figure class="about-intro__portrait reveal">
    <div class="blob blob--b">${img('leis', { sizes: '(min-width: 900px) 38vw, 86vw', eager: true })}</div>
    <figcaption class="pill pill--lilac">${site.city}, COL</figcaption>
  </figure>
  <div class="about-intro__text">
    <p class="label reveal">La fundadora</p>
    <h2 class="about-intro__title reveal" id="about-founder">Soy <em>Leis</em>, diseñadora gráfica y directora creativa de Maga Studio.</h2>
    <p class="reveal">Llevo ocho años trabajando en comunicación visual, branding y desarrollo de identidades visuales para clientes internacionales.</p>
    <p class="reveal">Me especializo en crear conceptos creativos, sistemas gráficos y piezas de comunicación que combinan estrategia, estética y funcionalidad. Mi experiencia incluye diseño de packaging, materiales promocionales y contenido digital.</p>
    <p class="reveal">Como Canva Creator LATAM, sigo explorando nuevas formas de crear recursos visuales que inspiren, comuniquen y conecten a las marcas con sus audiencias.</p>
    <p class="founder__sign reveal" aria-label="Con cariño, Leis">xoxo, <span>Leis</span></p>
  </div>
</section>

${marquee('Estrategia · Estética · Funcionalidad', { tone: 'vino' })}

<section class="manifesto section" aria-labelledby="manifesto-title">
  <div class="container manifesto__grid">
    <p class="label reveal">Nuestro enfoque</p>
    <h2 class="manifesto__title reveal" id="manifesto-title">Por qué <em>Maga</em></h2>
    <div class="manifesto__text">
      <p class="manifesto__big reveal">Una maga no improvisa: estudia, prepara y luego hace que parezca fácil. Así entendemos el diseño.</p>
      <p class="reveal">Detrás de cada identidad hay investigación, conceptos que se prueban y se descartan, y muchas decisiones pequeñas. El resultado tiene que sentirse natural, como si la marca siempre hubiera sido así.</p>
      <p class="reveal">Trabajamos cerca de cada cliente, con un proceso claro y una sola idea en mente: que tu marca se vea tan bien como lo que ofreces.</p>
    </div>
  </div>
</section>

<section class="tools section section--lilac" aria-labelledby="tools-title">
  <div class="container">
    <p class="label reveal">Herramientas</p>
    <h2 class="tools__title reveal" id="tools-title">Oficio clásico, herramientas <em>nuevas</em></h2>
    <p class="tools__lead reveal">Combino la suite de Adobe, Canva y CapCut con herramientas de inteligencia artificial generativa para explorar conceptos, generar recursos visuales, desarrollar propuestas y optimizar flujos de trabajo. Siempre con criterio de diseño, para lograr resultados coherentes con la identidad de cada marca.</p>
    <div class="tools__cols">
      ${Object.entries(tools)
        .map(([k, list]) => `<div class="reveal"><h3 class="label">${k}</h3><ul>${list.map((t) => `<li>${t}</li>`).join('')}</ul></div>`)
        .join('')}
    </div>
  </div>
</section>

<section class="process section" aria-labelledby="process-title">
  <div class="container">
    <p class="label reveal">Cómo trabajamos</p>
    <h2 class="process__title reveal" id="process-title">Un proceso <em>claro</em>, de principio a fin</h2>
    <ol class="process__list">
      ${process.map((p) => `<li class="reveal"><span class="process__n">${p.n}</span><h3>${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ol>
    <a class="btn btn--pill btn--dark reveal" href="/servicios/">Ver servicios ${arrow()}</a>
  </div>
</section>
${ctaBlock()}`;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${site.url}/estudio/`,
    mainEntity: {
      '@type': 'Person',
      name: site.founder,
      jobTitle: 'Diseñadora gráfica y directora creativa',
      worksFor: { '@id': `${site.url}/#studio` },
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'CO' },
      image: `${site.url}/assets/img/leis-541.webp`,
    },
  };

  return layout({
    title: 'Estudio',
    description: 'Conoce a Leis y a Maga Studio: ocho años de branding, packaging y contenido para clientes internacionales desde Medellín.',
    path: '/estudio/',
    current: '/estudio/',
    bodyClass: 'page-about',
    version: ctx.version,
    jsonld: [person],
    body,
  });
}
