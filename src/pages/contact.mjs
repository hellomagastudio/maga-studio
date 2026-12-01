import { layout } from '../templates/layout.mjs';
import { arrow, star, esc } from '../templates/components.mjs';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

export function contactPage(ctx) {
  const body = `
<div class="contact-band"><section class="contact container" aria-labelledby="contact-title">
  <div class="contact__intro">
    <p class="label reveal">Contacto</p>
    <h1 class="contact__title reveal" id="contact-title">¡Hagamos <em>magia</em> juntos!</h1>
    <p class="contact__lead reveal">Qué bueno tenerte por aquí. Cuéntanos sobre tu marca y lo que quieres construir; leemos cada mensaje con calma y te respondemos personalmente.</p>
    <dl class="contact__list reveal">
      <div><dt>Estudio</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
      <div><dt>Leis</dt><dd><a href="mailto:${site.personalEmail}">${site.personalEmail}</a></dd></div>
      <div><dt>Redes</dt><dd>${site.social.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('<span aria-hidden="true"> · </span>')}</dd></div>
      <div><dt>Ubicación</dt><dd>${site.city}, ${site.country} — trabajamos con marcas de todo el mundo</dd></div>
    </dl>
  </div>

  <form class="form reveal" action="${site.formEndpoint.replace('/ajax', '')}" method="POST" data-contact-form data-endpoint="${site.formEndpoint}" novalidate>
    <p class="form__intro">${star({ size: 14 })} Inicia tu proyecto</p>
    <div class="field">
      <label for="f-name">Nombre <span aria-hidden="true">*</span></label>
      <input id="f-name" name="nombre" type="text" autocomplete="name" required>
      <p class="field__error" id="f-name-err" hidden>Escribe tu nombre.</p>
    </div>
    <div class="field">
      <label for="f-email">Correo electrónico <span aria-hidden="true">*</span></label>
      <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required>
      <p class="field__error" id="f-email-err" hidden>Escribe un correo válido.</p>
    </div>
    <div class="field">
      <label for="f-brand">Marca o empresa</label>
      <input id="f-brand" name="marca" type="text" autocomplete="organization">
    </div>
    <fieldset class="field field--chips">
      <legend>¿Qué necesitas?</legend>
      <div class="chips">
        ${services
          .map((s) => `<label class="chip"><input type="checkbox" name="servicios" value="${esc(s.name)}" data-service="${s.slug}"><span>${s.name}</span></label>`)
          .join('')}
        <label class="chip"><input type="checkbox" name="servicios" value="Otro"><span>Otro</span></label>
      </div>
    </fieldset>
    <div class="field">
      <label for="f-msg">Cuéntanos sobre tu proyecto <span aria-hidden="true">*</span></label>
      <textarea id="f-msg" name="mensaje" rows="5" required placeholder="¿Qué quieres crear, para quién y para cuándo?"></textarea>
      <p class="field__error" id="f-msg-err" hidden>Cuéntanos un poco sobre tu proyecto.</p>
    </div>
    <input type="text" name="_honey" class="visually-hidden" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="_subject" value="Nuevo proyecto desde magastudio.xyz">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_captcha" value="false">
    <button class="btn btn--pill btn--dark form__submit" type="submit" data-submit>Enviar mensaje ${arrow()}</button>
    <p class="form__status" role="status" aria-live="polite" data-form-status></p>
    <p class="form__note">Al enviar aceptas que usemos tus datos solo para responder a tu mensaje.</p>
  </form>
</section></div>`;

  return layout({
    title: 'Contacto',
    description: 'Inicia tu proyecto con Maga Studio. Escríbenos a hellomagastudio@gmail.com o completa el formulario.',
    path: '/contacto/',
    current: '/contacto/',
    bodyClass: 'page-contact',
    version: ctx.version,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: `${site.url}/contacto/` }],
    body,
  });
}

export function notFound(ctx) {
  const body = `
<section class="notfound container">
  <p class="label">Error 404</p>
  <h1 class="page-hero__title">Esta página hizo <em>¡puf!</em></h1>
  <p class="page-hero__lead">Parece que desapareció como por arte de magia. Volvamos a un lugar conocido.</p>
  <div class="hero__actions">
    <a class="btn btn--pill btn--dark" href="/">Ir al inicio ${arrow()}</a>
    <a class="btn btn--text" href="/proyectos/">Ver proyectos</a>
  </div>
</section>`;
  return layout({ title: 'Página no encontrada', path: '/404.html', bodyClass: 'page-404', version: ctx.version, noindex: true, body });
}
