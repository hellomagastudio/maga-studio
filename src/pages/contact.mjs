import { layout } from '../templates/layout.mjs';
import { arrow, star, esc } from '../templates/components.mjs';
import { services, legacyService } from '../data/services.mjs';
import { site } from '../data/site.mjs';

export function contactPage(ctx) {
  const { t, pick } = ctx;
  const body = `
<section class="band band--dark contact-band">
  <div class="container contact">
    <div class="contact__intro">
      <p class="label reveal">${t('Contacto', 'Contact')}</p>
      <h1 class="display reveal">${t('Pide un <em>deseo</em>', 'Make a <em>wish</em>')}</h1>
      <p class="lead reveal">${t('Qué bueno tenerte por aquí. Cuéntame sobre tu marca y lo que quieres construir; leo cada mensaje con calma y te respondo personalmente.', 'So glad you’re here. Tell me about your brand and what you want to build; I read every message carefully and reply personally.')}</p>
      <dl class="contact__list reveal">
        <div><dt>${t('Estudio', 'Studio')}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
        <div><dt>Leis</dt><dd><a href="mailto:${site.personalEmail}">${site.personalEmail}</a></dd></div>
        <div><dt>${t('Redes', 'Social')}</dt><dd>${site.social.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join(' · ')}</dd></div>
        <div><dt>${t('Desde', 'Based in')}</dt><dd>${site.city}, ${pick(site.country)} — ${t('trabajo con marcas de todo el mundo', 'working with brands worldwide')}</dd></div>
      </dl>
    </div>

    <form class="form reveal" action="${site.formEndpoint.replace('/ajax', '')}" method="POST" data-contact-form data-endpoint="${site.formEndpoint}" data-legacy='${JSON.stringify(legacyService)}' novalidate>
      <p class="form__intro">${star({ size: 16 })} ${t('Tu deseo', 'Your wish')}</p>
      <div class="field">
        <label for="f-name">${t('Nombre', 'Name')} <span aria-hidden="true">*</span></label>
        <input id="f-name" name="nombre" type="text" autocomplete="name" required>
        <p class="field__error" id="f-name-err" hidden>${t('Escribe tu nombre.', 'Please enter your name.')}</p>
      </div>
      <div class="field">
        <label for="f-email">${t('Correo electrónico', 'Email')} <span aria-hidden="true">*</span></label>
        <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required>
        <p class="field__error" id="f-email-err" hidden>${t('Escribe un correo válido.', 'Please enter a valid email.')}</p>
      </div>
      <div class="field">
        <label for="f-brand">${t('Marca o empresa', 'Brand or company')}</label>
        <input id="f-brand" name="marca" type="text" autocomplete="organization">
      </div>
      <fieldset class="field field--chips">
        <legend>${t('¿Qué necesitas?', 'What do you need?')}</legend>
        <div class="chips">
          ${services.map((s) => `<label class="chip"><input type="checkbox" name="servicios" value="${esc(pick(s.name))}" data-service="${s.slug}"><span>${pick(s.name)}</span></label>`).join('')}
          <label class="chip"><input type="checkbox" name="servicios" value="${t('Otro', 'Other')}"><span>${t('Otro', 'Other')}</span></label>
        </div>
      </fieldset>
      <div class="field">
        <label for="f-msg">${t('Cuéntame tu deseo', 'Tell me your wish')} <span aria-hidden="true">*</span></label>
        <textarea id="f-msg" name="mensaje" rows="5" required placeholder="${t('¿Qué quieres crear, para quién y para cuándo?', 'What do you want to create, for whom and by when?')}"></textarea>
        <p class="field__error" id="f-msg-err" hidden>${t('Cuéntame un poco sobre tu proyecto.', 'Tell me a little about your project.')}</p>
      </div>
      <input type="text" name="_honey" class="visually-hidden" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="_subject" value="${t('Nuevo deseo desde magastudio.xyz', 'New wish from magastudio.xyz')}">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_captcha" value="false">
      <button class="btn btn--dark form__submit" type="submit" data-submit>${t('Enviar mi deseo', 'Send my wish')} ${arrow()}</button>
      <p class="form__status" role="status" aria-live="polite" data-form-status></p>
      <p class="small">${t('Al enviar aceptas que use tus datos solo para responder a tu mensaje.', 'By sending you agree that I’ll use your details only to reply to your message.')}</p>
    </form>
  </div>
</section>`;

  return layout(ctx, {
    title: t('Pide un deseo', 'Make a wish'),
    description: t('Pide un deseo: cuéntame qué quieres construir para tu marca. hellomagastudio@gmail.com', 'Make a wish: tell me what you want to build for your brand. hellomagastudio@gmail.com'),
    path: '/contacto/',
    bodyClass: 'page-contact',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: site.url + ctx.u('/contacto/') }],
    body,
  });
}

export function notFound(ctx) {
  const body = `
<section class="band band--dark page-hero notfound">
  <div class="container">
    <p class="label">Error 404</p>
    <h1 class="display">Esta página hizo <em>¡puf!</em></h1>
    <p class="lead page-hero__lead">Desapareció como por arte de magia. · This page vanished like magic.</p>
    <div class="page-hero__actions">
      <a class="btn btn--lila" href="/">Ir al inicio ${arrow()}</a>
      <a class="btn btn--lila" href="/en/">Go home (EN) ${arrow()}</a>
    </div>
  </div>
</section>`;
  return layout(ctx, { title: 'Página no encontrada', path: '/404.html', bodyClass: 'page-404', noindex: true, body });
}
