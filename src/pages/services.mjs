import { layout } from '../templates/layout.mjs';
import { img, imgMeta, arrow, esc, star, processBlock, closing } from '../templates/components.mjs';
import { services } from '../data/services.mjs';
import { bySlug } from '../data/brands.mjs';
import { social, reels } from '../data/collections.mjs';
import { site } from '../data/site.mjs';

export function servicesPage(ctx) {
  const { t, u, pick } = ctx;
  // Solo se enlazan proyectos que tienen página propia.
  const related = (s) => s.projects.filter((p) => bySlug[p]?.page || p === 'social-media' || p === 'edicion-de-video');
  const nameOf = (slug) => (bySlug[slug] ? bySlug[slug].name : slug === 'social-media' ? pick(social.name) : pick(reels.name));
  // Mockup de iPhone hecho con CSS; el video corre en silencio y se puede activar el sonido
  const phone = (s) => `<figure class="service__media service__media--phone reveal">
      <div class="iphone" data-phone>
        <video src="/assets/video/${s.video}.mp4" poster="${imgMeta(s.video).src}" width="720" height="1280" muted loop playsinline preload="metadata" aria-label="${t('Video editado en Canva', 'Video edited in Canva')}"></video>
        <span class="iphone__island" aria-hidden="true"></span>
        <button type="button" class="iphone__sound" data-phone-sound aria-pressed="false">${t('Activar sonido', 'Sound on')}</button>
      </div>
    </figure>`;
  const blocks = services
    .map(
      (s, i) => `
<section class="service${i % 2 ? ' service--flip' : ''}" id="${s.slug}" aria-labelledby="s-${s.slug}">
  ${s.legacy.map((l) => `<span id="${l}" class="anchor-alias"></span>`).join('')}
  <div class="container service__grid">
    ${s.video ? phone(s) : `<figure class="service__media${s.image ? '' : ' service__media--empty'} reveal"${s.image ? '' : ' aria-hidden="true"'}>${s.image ? img(ctx, s.image) : ''}</figure>`}
    <div class="service__body">
      <p class="label reveal">${star({ size: 12 })} 0${i + 1}</p>
      <h2 class="h1 reveal" id="s-${s.slug}">${pick(s.name)}</h2>
      <p class="lead reveal">${pick(s.lead)}</p>
      <p class="reveal">${pick(s.description)}</p>
      <h3 class="label reveal">${t('Incluye', 'Includes')}</h3>
      <ul class="ticks reveal">${pick(s.includes).map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      ${related(s).length ? `<p class="service__related reveal"><span class="label">${t('Proyectos relacionados', 'Related work')}</span> ${related(s).map((p) => `<a class="link" href="${u(`/proyectos/${p}/`)}">${esc(nameOf(p))}</a>`).join(' ')}</p>` : ''}
      <a class="btn btn--dark reveal" href="${u('/contacto/')}?servicio=${s.slug}">${t('Pide un deseo', 'Make a wish')} ${arrow()}</a>
    </div>
  </div>
</section>`,
    )
    .join('');

  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <p class="label reveal">${t('Servicios', 'Services')}</p>
    <h1 class="display reveal">${t('¿Por dónde <em>empezamos</em>?', 'Where do we <em>begin</em>?')}</h1>
    <p class="lead page-hero__lead reveal">${t('Trabajo cada servicio por separado o como un sistema completo. El valor se define en una propuesta a la medida de tu marca.', 'I work on each service on its own or as a complete system. Pricing comes in a proposal made for your brand.')}</p>
    <ol class="toc reveal">${services.map((s, i) => `<li><a href="#${s.slug}"><span>0${i + 1}</span>${pick(s.name)}</a></li>`).join('')}</ol>
  </div>
</section>
<div class="band band--cream band--services">${blocks}</div>
${processBlock(ctx)}
${closing(ctx)}`;

  return layout(ctx, {
    title: t('Servicios', 'Services'),
    description: t('Branding, redes sociales, diseños personalizados (packaging, papelería, digital y web) y edición de video.', 'Branding, social media, custom design (packaging, stationery, digital and web) and video editing.'),
    path: '/servicios/',
    bodyClass: 'page-services',
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'ItemList',
      itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: pick(s.name), description: pick(s.lead), provider: { '@id': `${site.url}/#studio` } } })),
    }],
    body,
  });
}
