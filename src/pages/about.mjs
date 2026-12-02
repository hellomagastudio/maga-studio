import { layout } from '../templates/layout.mjs';
import { img, arrow, badgeBlock, processBlock, closing, aboutText } from '../templates/components.mjs';
import { site } from '../data/site.mjs';

// Experiencia
const experience = [
  { place: 'Maga Studio', date: { es: 'Desde 2022', en: 'Since 2022' }, role: { es: 'Fundadora y diseñadora de marcas', en: 'Founder and brand designer' }, text: { es: 'Branding, packaging, redes sociales y piezas personalizadas para marcas de distintos países.', en: 'Branding, packaging, social media and custom pieces for brands in different countries.' } },
  { place: 'Fiverr', date: { es: 'Desde 2018', en: 'Since 2018' }, role: { es: 'Diseñadora gráfica freelance', en: 'Freelance graphic designer' }, text: { es: 'Identidades visuales, empaques, materiales promocionales y contenido para redes para clientes de diferentes países a través de la plataforma.', en: 'Visual identities, packaging, promotional materials and social content for clients from different countries through the platform.' } },
  { place: 'Canva Creator LATAM', date: { es: '2026', en: '2026' }, role: { es: 'Canva Creator', en: 'Canva Creator' }, text: { es: 'Creo recursos visuales y plantillas para la comunidad de Canva en Latinoamérica.', en: 'I create visual resources and templates for the Canva community in Latin America.' } },
];

const tools = {
  Diseño: { en: 'Design', list: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'Figma', 'Canva'] },
  'Video y contenido': { en: 'Video & content', list: ['CapCut', 'Canva', 'Notion'] },
  'IA generativa': { en: 'Generative AI', list: ['Midjourney', 'Nano Banana', 'ChatGPT'] },
};

export function aboutPage(ctx) {
  const { t, u, pick } = ctx;
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <p class="label reveal">${t('Sobre mí', 'About me')}</p>
    <h1 class="display reveal">${t('Soy <em>Leis</em>', 'I’m <em>Leis</em>')}</h1>
    <div class="page-hero__actions reveal">
      ${site.cvUrl ? `<a class="btn btn--lila" href="${site.cvUrl}" download>${t('Descargar CV', 'Download CV')} ${arrow()}</a>` : ''}
      <a class="btn btn--lila" href="mailto:${site.personalEmail}">${t('Escríbeme', 'Email me')} ${arrow()}</a>
      <a class="link link--light" href="${u('/proyectos/')}">${t('Ver portafolio', 'See portfolio')}</a>
    </div>
  </div>
</section>

<section class="band band--cream" aria-labelledby="leis-title">
  <div class="container leis">
    <figure class="leis__portrait reveal">
      <div class="blob">${img(ctx, 'leis', { eager: true })}</div>
      <figcaption class="pill">${site.city}, COL</figcaption>
    </figure>
    <div class="leis__text">
      <h2 class="h2 reveal" id="leis-title">${t('Marcas claras, estéticas y <em>funcionales</em>', 'Clear, beautiful and <em>functional</em> brands')}</h2>
      ${aboutText(ctx).map((p, i) => `<p class="${i ? '' : 'lead '}reveal">${p}</p>`).join('')}
      <div class="reveal">${badgeBlock(ctx)}</div>
    </div>
  </div>
</section>

<section class="band band--dark" aria-labelledby="exp-title">
  <div class="container">
    <header class="band-head"><h2 class="h1 reveal" id="exp-title">${t('Experiencia', 'Experience')}</h2></header>
    <ol class="timeline">
      ${experience.map((e) => `<li class="reveal"><p class="label">${pick(e.place)} · ${pick(e.date)}</p><h3 class="h3">${pick(e.role)}</h3><p>${pick(e.text)}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="band band--lila" aria-labelledby="tools-title">
  <div class="container">
    <header class="band-head"><h2 class="h1 reveal" id="tools-title">${t('Herramientas', 'Tools')}</h2>
      <p class="lead reveal">${t('Combino la suite de Adobe, Canva y CapCut con IA generativa para explorar conceptos y optimizar el trabajo, siempre con criterio de diseño.', 'I combine Adobe, Canva and CapCut with generative AI to explore concepts and work efficiently, always guided by design judgement.')}</p></header>
    <div class="tools">
      ${Object.entries(tools).map(([k, v]) => `<div class="reveal"><h3 class="label">${t(k, v.en)}</h3><ul>${v.list.map((x) => `<li class="h3">${x}</li>`).join('')}</ul></div>`).join('')}
    </div>
  </div>
</section>
${processBlock(ctx)}
${closing(ctx, { title: t('¿Buscas una diseñadora para tu <em>equipo</em>?', 'Looking for a designer for your <em>team</em>?'), text: t('Escríbeme y conversemos sobre tu proyecto o tu vacante.', 'Write to me and let’s talk about your project or your opening.') })}`;

  return layout(ctx, {
    title: t('Sobre mí', 'About me'),
    description: t('Leis, diseñadora gráfica especializada en branding y creadora de Maga Studio.', 'Leis, graphic designer specialised in branding and creator of Maga Studio.'),
    path: '/sobre-mi/',
    bodyClass: 'page-about',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { '@type': 'Person', name: site.founder, jobTitle: t('Diseñadora de marcas', 'Brand designer'), email: site.personalEmail, worksFor: { '@id': `${site.url}/#studio` } } }],
    body,
  });
}
