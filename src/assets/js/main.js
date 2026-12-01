/* Maga Studio — interacciones. Vanilla JS, sin dependencias. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  requestAnimationFrame(() => document.body.classList.add('is-loaded'));

  /* ---------- Intro (una vez por sesión) ---------- */
  const loader = $('[data-loader]');
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem('maga-intro') === '1'; } catch (e) {}
    if (seen || reduced) loader.remove();
    else {
      document.documentElement.classList.add('is-loading');
      const count = $('[data-loader-count]', loader);
      const t0 = performance.now();
      const dur = 1800;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        loader.classList.add('is-done');
        document.documentElement.classList.remove('is-loading');
        try { sessionStorage.setItem('maga-intro', '1'); } catch (e) {}
        setTimeout(() => loader.remove(), 1100);
      };
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        count.textContent = String(Math.round(p * 100)).padStart(3, '0');
        if (p < 1 && !done) requestAnimationFrame(tick); else finish();
      };
      requestAnimationFrame(tick);
      $('[data-loader-skip]', loader).addEventListener('click', finish);
      setTimeout(finish, 4000);
    }
  }

  /* ---------- Cabecera: se oculta al bajar, aparece al subir ---------- */
  const header = $('[data-header]');
  let lastY = window.scrollY;
  let ticking = false;
  const rotators = $$('.hero__sticker, .philosophy__star, .cta__star, .talk__star, .manifest__star');
  const manifest = $('[data-manifest]');
  const onScroll = () => {
    const y = window.scrollY;
    if (header && !document.body.classList.contains('menu-open')) {
      header.classList.toggle('is-scrolled', y > 8);
      header.classList.toggle('is-hidden', y > 300 && y > lastY + 2);
      if (y < lastY - 2) header.classList.remove('is-hidden');
    }
    if (!reduced) rotators.forEach((el) => el.style.setProperty('--rot', (y * 0.08).toFixed(2)));
    if (manifest && !reduced) {
      const r = manifest.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      manifest.style.setProperty('--p', p.toFixed(3));
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  if (toggle && menu) {
    const label = $('.menu-toggle__label', toggle);
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
      label.textContent = open ? 'Cerrar' : 'Menú';
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => menu.classList.add('is-open'));
        document.documentElement.style.overflow = 'hidden';
        header.classList.remove('is-hidden');
        $('a', menu)?.focus({ preventScroll: true });
      } else {
        menu.classList.remove('is-open');
        document.documentElement.style.overflow = '';
        setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 700);
      }
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setOpen(false); toggle.focus(); }
    });
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => e.matches && setOpen(false));
  }

  /* ---------- Apariciones al hacer scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        // Escalonado suave entre hermanos que entran a la vez.
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        const i = Math.max(0, siblings.indexOf(el));
        el.style.setProperty('--d', `${Math.min(i % 4, 3) * 0.08}s`);
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Marquee: pausa fuera de pantalla ---------- */
  if ('IntersectionObserver' in window) {
    const mo = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting)));
    $$('.marquee').forEach((m) => mo.observe(m));
  }

  /* ---------- Hero: el índice cambia la imagen ---------- */
  const heroMedia = $('[data-hero-media]');
  if (heroMedia) {
    const slides = $$('[data-slide]', heroMedia);
    const triggers = $$('[data-slide-trigger]');
    let current = 0;
    let timer;
    const show = (i) => {
      current = i;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      triggers.forEach((t, k) => t.classList.toggle('is-active', k === i));
    };
    triggers.forEach((t) => {
      const i = Number(t.dataset.slideTrigger);
      t.addEventListener('mouseenter', () => { show(i); clearInterval(timer); });
      t.addEventListener('focus', () => { show(i); clearInterval(timer); });
    });
    // Rotación lenta y única mientras nadie interactúa (se detiene al primer hover).
    if (!reduced) {
      timer = setInterval(() => {
        if (document.hidden) return;
        show((current + 1) % slides.length);
      }, 6000);
    }
  }

  /* ---------- Índice de proyectos con vista previa que sigue al cursor ---------- */
  const list = $('[data-preview-list]');
  if (list && finePointer) {
    const box = $('[data-preview-box]', list);
    const items = $$('[data-preview-item]', box);
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    const loop = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      box.style.setProperty('--x', `${x}px`);
      box.style.setProperty('--y', `${y}px`);
      raf = requestAnimationFrame(loop);
    };
    $$('[data-preview]', list).forEach((a) => {
      a.addEventListener('mouseenter', () => {
        items.forEach((it) => it.classList.toggle('is-active', it.dataset.previewItem === a.dataset.preview));
        box.classList.add('is-visible');
        if (!raf) loop();
      });
      a.addEventListener('mouseleave', () => box.classList.remove('is-visible'));
      a.addEventListener('mousemove', (e) => { tx = e.clientX + 24; ty = e.clientY - 160; });
    });
    list.addEventListener('mouseleave', () => { cancelAnimationFrame(raf); raf = null; });
  }

  /* ---------- Tira horizontal: arrastrar con el mouse ---------- */
  $$('[data-drag-scroll]').forEach((rail) => {
    if (!finePointer) return;
    let down = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; rail.classList.add('is-dragging'); }
      rail.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => { down = false; rail.classList.remove('is-dragging'); });
    rail.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
  });

  /* ---------- Filtros de proyectos ---------- */
  const filters = $('[data-filters]');
  if (filters) {
    const grid = $('[data-work-grid]');
    const cards = $$('.work-card', grid);
    const status = $('[data-filter-status]');
    const apply = (key, btn) => {
      $$('.filter', filters).forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      let n = 0;
      cards.forEach((c) => {
        const show = key === 'all' || c.dataset.discipline.split(' ').includes(key);
        c.hidden = !show;
        if (show) { n++; c.classList.add('is-in'); }
      });
      grid.classList.toggle('is-filtered', key !== 'all');
      status.textContent = `${n} proyecto${n === 1 ? '' : 's'}`;
    };
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      const run = () => apply(btn.dataset.filter, btn);
      if (document.startViewTransition && !reduced) document.startViewTransition(run); else run();
    });
  }

  /* ---------- Reels: carga el video solo al reproducir ---------- */
  $$('[data-reel]').forEach((frame) => {
    const video = $('video', frame);
    const btn = $('[data-reel-play]', frame);
    const figure = frame.closest('.reel');
    btn.addEventListener('click', () => {
      $$('.reel.is-playing video').forEach((v) => { if (v !== video) v.pause(); });
      if (!video.src) video.src = video.dataset.src;
      video.controls = true;
      video.play().catch(() => {});
      figure.classList.add('is-playing');
    });
    video.addEventListener('play', () => {
      $$('.reel video').forEach((v) => { if (v !== video) v.pause(); });
      figure.classList.add('is-playing');
    });
    video.addEventListener('ended', () => { figure.classList.remove('is-playing'); video.controls = false; });
  });

  /* ---------- Carrusel de reels: botones anterior / siguiente ---------- */
  $$('[data-reel-rail]').forEach((rail) => {
    const track = $('[data-rail-track]', rail);
    const step = () => { const it = $('.reel', track); return it ? (it.getBoundingClientRect().width + 24) * 2 : 400; };
    $('[data-rail-prev]', rail)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduced ? 'auto' : 'smooth' }));
    $('[data-rail-next]', rail)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduced ? 'auto' : 'smooth' }));
  });

  /* ---------- Carruseles de redes: pausa fuera de pantalla ---------- */
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting)));
    $$('.rail').forEach((r) => ro.observe(r));
  }

  /* ---------- Lightbox ---------- */
  const dialog = $('[data-lightbox-dialog]');
  if (dialog && typeof dialog.showModal === 'function') {
    const big = $('[data-lightbox-img]', dialog);
    let opener;
    $$('[data-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = $('img', btn);
        opener = btn;
        big.src = src.currentSrc || src.src;
        big.srcset = src.srcset;
        big.sizes = '92vw';
        big.alt = src.alt;
        dialog.showModal();
      });
    });
    const close = () => { dialog.close(); };
    $('[data-lightbox-close]', dialog).addEventListener('click', close);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener('close', () => opener?.focus());
  }

  /* ---------- Volver arriba ---------- */
  $$('[data-to-top]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    $('.logo')?.focus({ preventScroll: true });
  }));

  /* ---------- Formulario de contacto ---------- */
  const form = $('[data-contact-form]');
  if (form) {
    const status = $('[data-form-status]', form);
    const submit = $('[data-submit]', form);
    const params = new URLSearchParams(location.search);
    const pre = params.get('servicio');
    if (pre) { const box = $(`[data-service="${CSS.escape(pre)}"]`, form); if (box) box.checked = true; }

    const fields = [
      { el: $('#f-name', form), err: $('#f-name-err', form), ok: (v) => v.trim().length > 1 },
      { el: $('#f-email', form), err: $('#f-email-err', form), ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) },
      { el: $('#f-msg', form), err: $('#f-msg-err', form), ok: (v) => v.trim().length > 4 },
    ];
    const check = (f) => {
      const valid = f.ok(f.el.value);
      f.el.setAttribute('aria-invalid', String(!valid));
      f.err.hidden = valid;
      if (!valid) f.el.setAttribute('aria-describedby', f.err.id); else f.el.removeAttribute('aria-describedby');
      return valid;
    };
    fields.forEach((f) => f.el.addEventListener('blur', () => { if (f.el.value) check(f); }));
    fields.forEach((f) => f.el.addEventListener('input', () => { if (f.el.getAttribute('aria-invalid') === 'true') check(f); }));

    const mailtoFallback = (data) => {
      const lines = [`Nombre: ${data.get('nombre')}`, `Correo: ${data.get('email')}`, `Marca: ${data.get('marca') || '-'}`, `Servicios: ${data.getAll('servicios').join(', ') || '-'}`, '', data.get('mensaje')];
      const to = form.action.split('/').pop();
      return `mailto:${to}?subject=${encodeURIComponent('Nuevo proyecto — ' + data.get('nombre'))}&body=${encodeURIComponent(lines.join('\n'))}`;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form__status';
      const results = fields.map(check);
      if (results.includes(false)) {
        fields[results.indexOf(false)].el.focus();
        status.textContent = 'Revisa los campos marcados.';
        status.classList.add('is-error');
        return;
      }
      const data = new FormData(form);
      if (data.get('_honey')) return;
      if (!form.dataset.endpoint) {
        status.textContent = 'Vista previa: el envío del formulario se activa en el sitio publicado. Tu mensaje no se ha enviado.';
        return;
      }
      const payload = Object.fromEntries([...data.keys()].map((k) => [k, data.getAll(k).join(', ')]));
      submit.disabled = true;
      status.textContent = 'Enviando…';
      try {
        const res = await fetch(form.dataset.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === 'false' || json.success === false) throw new Error(json.message || res.status);
        form.reset();
        fields.forEach((f) => f.el.removeAttribute('aria-invalid'));
        status.textContent = '¡Gracias! Recibimos tu mensaje y te escribiremos muy pronto. ✶';
        status.classList.add('is-success');
      } catch (err) {
        status.innerHTML = `No pudimos enviar el formulario. <a class="link-underline" href="${mailtoFallback(data)}">Envíanos el mensaje por correo</a>.`;
        status.classList.add('is-error');
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
