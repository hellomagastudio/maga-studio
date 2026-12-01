import { layout } from '../templates/layout.mjs';
import { img, arrow, ctaBlock } from '../templates/components.mjs';
import { process } from '../data/services.mjs';
import { site } from '../data/site.mjs';

// Perfil profesional (sirve como CV para postulaciones).
// Completa fechas, estudios e idiomas en "experience" y "extra".
const experience = [
  { role: 'Fundadora y directora creativa', place: 'Maga Studio', text: 'Branding, packaging, dirección de arte y contenido digital para marcas de distintos países.' },
  { role: 'Canva Creator', place: 'Canva LATAM', text: 'Creación de recursos visuales y plantillas para la comunidad de Canva en Latinoamérica.' },
  { role: 'Diseñadora gráfica freelance', place: 'Clientes internacionales', text: 'Identidades visuales, empaques, materiales promocionales y contenido para redes.' },
];

const skills = [
  { title: 'Identidad de marca', items: ['Concepto creativo', 'Logotipos y monogramas', 'Sistemas gráficos', 'Guías de marca'] },
  { title: 'Packaging', items: ['Cajas y etiquetas', 'Troqueles', 'Mockups de producto'] },
  { title: 'Dirección de arte', items: ['Moodboards', 'Líneas gráficas para redes', 'Edición de reels'] },
  { title: 'Diseño digital', items: ['Landing pages', 'Productos digitales', 'Piezas para campañas'] },
];

const tools = {
  Diseño: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'Figma', 'Canva'],
  'Video y contenido': ['CapCut', 'Canva', 'Notion'],
  'IA generativa': ['Midjourney', 'Nano Banana', 'ChatGPT'],
};

export function aboutPage(ctx) {
  const body = `
<section class="page-hero page-hero--band page-hero--soft container about-hero">
  <p class="label reveal">Sobre mí</p>
  <h1 class="page-hero__title reveal">Hola, soy <em>Leis</em></h1>
  <p class="page-hero__lead reveal">Diseñadora gráfica y directora creativa. Fundé Maga Studio para crear marcas con concepto, cuidadas hasta el detalle.</p>
  <div class="hero__actions reveal">
    ${site.cvUrl ? `<a class="btn btn--pill btn--dark" href="${site.cvUrl}" download>Descargar CV ${arrow()}</a>` : ''}
    <a class="btn btn--pill ${site.cvUrl ? 'btn--outline' : 'btn--dark'}" href="mailto:${site.personalEmail}">Escríbeme ${arrow()}</a>
    <a class="btn btn--text" href="/proyectos/">Ver portafolio</a>
  </div>
</section>

<section class="about-intro container" aria-labelledby="about-founder">
  <figure class="about-intro__portrait reveal">
    <div class="blob blob--b">${img('leis', { sizes: '(min-width: 900px) 38vw, 86vw', eager: true })}</div>
    <figcaption class="pill pill--lilac">${site.city}, COL</figcaption>
  </figure>
  <div class="about-intro__text">
    <p class="label reveal">Perfil</p>
    <h2 class="about-intro__title reveal" id="about-founder">Ocho años convirtiendo ideas en <em>marcas</em>.</h2>
    <p class="reveal">Trabajo en comunicación visual, branding y desarrollo de identidades visuales para clientes internacionales.</p>
    <p class="reveal">Me especializo en crear conceptos creativos, sistemas gráficos y piezas de comunicación que combinan estrategia, estética y funcionalidad. Mi experiencia incluye diseño de packaging, materiales promocionales y contenido digital.</p>
    <p class="reveal">Como Canva Creator LATAM, sigo explorando nuevas formas de crear recursos visuales que inspiren, comuniquen y conecten a las marcas con sus audiencias.</p>
    <p class="founder__sign reveal" aria-label="Con cariño, Leis">xoxo, <span>Leis</span></p>
  </div>
</section>

<section class="band band--vino" aria-labelledby="exp-title">
  <div class="container">
    <header class="band-head">
      <h2 class="band-head__title reveal" id="exp-title">Experiencia</h2>
    </header>
    <ol class="timeline">
      ${experience.map((e) => `<li class="reveal"><p class="timeline__place label">${e.place}</p><h3 class="timeline__role">${e.role}</h3><p class="timeline__text">${e.text}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="band band--cream" aria-labelledby="skills-title">
  <div class="container">
    <header class="band-head">
      <h2 class="band-head__title reveal" id="skills-title">Habilidades</h2>
      <p class="band-head__sub reveal">Lo que aporto a un equipo o a una marca.</p>
    </header>
    <div class="skills">
      ${skills.map((s) => `<div class="reveal"><h3>${s.title}</h3><ul>${s.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}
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
    <p class="label reveal">Cómo trabajo</p>
    <h2 class="process__title reveal" id="process-title">Un proceso <em>claro</em>, de principio a fin</h2>
    <ol class="process__list">
      ${process.map((p) => `<li class="reveal"><span class="process__n">${p.n}</span><h3>${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ol>
  </div>
</section>
${ctaBlock({ q: '¿Buscas una diseñadora para tu equipo o tu marca?', sub: 'Escríbeme y conversemos sobre tu proyecto o tu vacante.' })}`;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${site.url}/sobre-mi/`,
    mainEntity: {
      '@type': 'Person',
      name: site.founder,
      jobTitle: 'Diseñadora gráfica y directora creativa',
      email: site.personalEmail,
      worksFor: { '@id': `${site.url}/#studio` },
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'CO' },
      image: `${site.url}/assets/img/leis-541.webp`,
      knowsAbout: ['Branding', 'Packaging', 'Dirección de arte', 'Diseño digital', 'Edición de video'],
    },
  };

  return layout({
    title: 'Sobre mí',
    description: 'Leis, diseñadora gráfica y directora creativa de Maga Studio: ocho años en branding, packaging, dirección de arte y contenido digital para clientes internacionales.',
    path: '/sobre-mi/',
    current: '/sobre-mi/',
    bodyClass: 'page-about',
    version: ctx.version,
    jsonld: [person],
    body,
  });
}
