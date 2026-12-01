import { layout } from '../templates/layout.mjs';
import { img, arrow, ctaBlock, esc } from '../templates/components.mjs';
import { services, process } from '../data/services.mjs';
import { projects, social, reels } from '../data/projects.mjs';
import { site } from '../data/site.mjs';

const bySlug = Object.fromEntries([...projects, social, reels].map((p) => [p.slug, p]));

export function servicesPage(ctx) {
  const blocks = services
    .map(
      (s, i) => `
<section class="service${i % 2 ? ' service--flip' : ''}" id="${s.slug}" aria-labelledby="s-${s.slug}">
  <div class="container service__grid">
    <div class="service__head">
      <span class="service__n reveal">${s.number}</span>
      <h2 class="service__title reveal" id="s-${s.slug}">${s.name}</h2>
    </div>
    <figure class="service__media reveal img-zoom">${img(s.image, { sizes: '(min-width: 900px) 46vw, 94vw' })}</figure>
    <div class="service__body">
      <p class="service__lead reveal">${esc(s.short)}</p>
      <p class="reveal">${esc(s.description)}</p>
      <h3 class="label reveal">Incluye</h3>
      <ul class="service__list reveal">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      <p class="service__related reveal"><span class="label">Proyectos relacionados</span> ${s.projects
        .map((slug) => `<a class="link-underline" href="/proyectos/${slug}/">${esc(bySlug[slug].name)}</a>`)
        .join('<span aria-hidden="true"> · </span>')}</p>
      <a class="btn btn--pill btn--dark reveal" href="/contacto/?servicio=${s.slug}">Cotizar ${s.name.toLowerCase()} ${arrow()}</a>
    </div>
  </div>
</section>`,
    )
    .join('');

  const body = `
<section class="page-hero page-hero--band page-hero--vino container">
  <p class="label reveal">Servicios</p>
  <h1 class="page-hero__title reveal">Cuatro formas de <em>hacer magia</em></h1>
  <p class="page-hero__lead reveal">Trabajamos cada disciplina por separado o como un sistema completo: de la identidad al empaque, del contenido a la pantalla.</p>
  <ol class="toc reveal" aria-label="Servicios">
    ${services.map((s) => `<li><a href="#${s.slug}"><span>${s.number}</span>${s.name}</a></li>`).join('')}
  </ol>
</section>
${blocks}
<section class="process section section--paper" aria-labelledby="process-title">
  <div class="container">
    <p class="label reveal">Cómo trabajamos</p>
    <h2 class="process__title reveal" id="process-title">Un proceso <em>claro</em>, de principio a fin</h2>
    <ol class="process__list">
      ${process.map((p) => `<li class="reveal"><span class="process__n">${p.n}</span><h3>${p.title}</h3><p>${esc(p.text)}</p></li>`).join('')}
    </ol>
  </div>
</section>
${ctaBlock({ title: '¿Tienes un proyecto <em>en mente</em>?', text: 'Cuéntanos qué necesitas y te enviamos una propuesta a la medida de tu marca.' })}`;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Service', name: s.name, description: s.short, provider: { '@id': `${site.url}/#studio` }, url: `${site.url}/servicios/#${s.slug}` },
    })),
  };

  return layout({
    title: 'Servicios',
    description: 'Identidad de marca, diseño de empaques, dirección de arte y diseño digital. Servicios de Maga Studio, estudio boutique en Medellín.',
    path: '/servicios/',
    current: '/servicios/',
    bodyClass: 'page-services',
    version: ctx.version,
    jsonld: [ld],
    body,
  });
}
