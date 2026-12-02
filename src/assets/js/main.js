/* Maga Studio — interacciones. Vanilla JS, sin dependencias. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const EN = document.documentElement.lang === 'en';
  const T = (es, en) => (EN ? en : es);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const ready = () => document.body.classList.add('is-ready');

  /* ---------- Intro (una vez por sesión) ---------- */
  const loader = $('[data-loader]');
  if (!loader) requestAnimationFrame(ready);
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem('maga-intro') === '1'; } catch (e) {}
    if (seen || reduced) { loader.remove(); requestAnimationFrame(ready); }
    else {
      document.documentElement.classList.add('is-loading');
      const count = $('[data-loader-count]', loader);
      const t0 = performance.now();
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        loader.classList.add('is-done');
        setTimeout(ready, 350);
        document.documentElement.classList.remove('is-loading');
        try { sessionStorage.setItem('maga-intro', '1'); } catch (e) {}
        setTimeout(() => loader.remove(), 1100);
      };
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1800);
        count.textContent = String(Math.round(p * 100)).padStart(3, '0');
        if (p < 1 && !done) requestAnimationFrame(tick); else finish();
      };
      requestAnimationFrame(tick);
      $('[data-loader-skip]', loader).addEventListener('click', finish);
      setTimeout(finish, 4000);
    }
  }

  /* ---------- Scroll: cabecera y manifiesto ---------- */
  const header = $('[data-header]');
  const manifest = $('[data-manifest]');
  let lastY = window.scrollY, ticking = false;
  const logoStar = $('.logo__star');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-compact', y > 60);
    if (logoStar && !reduced) logoStar.style.setProperty('--spin', `${(y * 0.25).toFixed(1)}deg`);
    if (header && !document.body.classList.contains('menu-open')) {
      if (y > 300 && y > lastY + 2) header.classList.add('is-hidden');
      if (y < lastY - 2 || y < 300) header.classList.remove('is-hidden');
    }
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
      label.textContent = open ? label.dataset.close : label.dataset.open;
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
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setOpen(false); toggle.focus(); } });
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    window.matchMedia('(min-width: 1181px)').addEventListener('change', (e) => e.matches && setOpen(false));
  }

  /* ---------- Apariciones ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const sib = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      el.style.setProperty('--d', `${Math.min(Math.max(0, sib.indexOf(el)) % 4, 3) * 0.08}s`);
      el.classList.add('is-in');
      io.unobserve(el);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('is-in'));

  /* ---------- Cinta: pausa fuera de pantalla ---------- */
  if ('IntersectionObserver' in window) {
    const mo = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting)));
    $$('.ribbon').forEach((m) => mo.observe(m));
  }

  /* ---------- Cursor estrella ---------- */
  const cursor = $('.cursor');
  if (cursor && finePointer && !reduced) {
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx + 14}px, ${cy + 14}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY;
      cursor.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(loop);
      cursor.classList.toggle('is-hover', !!e.target.closest('a, button, img, video, label, [data-stack]'));
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
  }

  /* ---------- Collage del portafolio: parallax suave ---------- */
  const parallax = $$('[data-parallax]');
  if (parallax.length && !reduced) {
    const hero = parallax[0].closest('section');
    let pending = false;
    const move = () => {
      const r = hero.getBoundingClientRect();
      if (r.bottom > 0) parallax.forEach((el) => el.style.setProperty('--py', `${(-r.top * parseFloat(el.style.getPropertyValue('--s'))).toFixed(1)}px`));
      pending = false;
    };
    window.addEventListener('scroll', () => { if (!pending) { requestAnimationFrame(move); pending = true; } }, { passive: true });
  }

  /* ---------- Carrusel "Marcas que diseñé" ---------- */
  $$('[data-slider]').forEach((sl) => {
    const track = $('[data-slider-track]', sl);
    const thumb = $('[data-slider-thumb]', sl);
    const update = () => {
      const w = Math.min(1, track.clientWidth / track.scrollWidth);
      const l = track.scrollLeft / track.scrollWidth;
      thumb.style.setProperty('--w', `${(w * 100).toFixed(2)}%`);
      thumb.style.setProperty('--l', `${(l * 100).toFixed(2)}%`);
    };
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    if (finePointer) {
      let down = false, sx = 0, start = 0, moved = false;
      track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; start = track.scrollLeft; });
      window.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); } track.scrollLeft = start - dx; });
      window.addEventListener('pointerup', () => { down = false; track.classList.remove('is-dragging'); });
      track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
    }
  });

  /* ---------- Filtros (portafolio) ---------- */
  const filters = $('[data-filters]');
  if (filters) {
    const status = $('[data-filter-status]');
    const apply = (key, btn) => {
      $$('.filter', filters).forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      let n = 0;
      $$('[data-card]').forEach((c) => {
        const groups = $('.brand-card', c).dataset.groups.split(' ');
        const show = key === 'all' || groups.includes(key);
        c.hidden = !show;
        if (show) { n++; c.classList.add('is-in'); }
      });
      $$('[data-group]').forEach((g) => { g.hidden = !$$('[data-card]', g).some((c) => !c.hidden); });
      status.textContent = T(`${n} marcas`, `${n} brands`);
    };
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      const run = () => apply(btn.dataset.filter, btn);
      if (document.startViewTransition && !reduced) document.startViewTransition(run); else run();
    });
  }

  /* ---------- Filtros (tienda) ---------- */
  const shop = $('[data-shop-filters]');
  if (shop) {
    const pre = new URLSearchParams(location.search).get('cat');
    if (pre) setTimeout(() => $(`[data-filter="${CSS.escape(pre)}"]`, shop)?.click(), 0);
    shop.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      $$('.filter', shop).forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      $$('.product').forEach((p) => { p.hidden = !(btn.dataset.filter === 'all' || p.dataset.cat === btn.dataset.filter); if (!p.hidden) p.classList.add('is-in'); });
    });
  }

  /* ---------- Pilas de publicaciones ---------- */
  const carousel = window.matchMedia('(max-width: 760px)');
  // Indicador de posición del carrusel móvil ("1 / 6")
  const stacksEl = $('.stacks');
  const stacksPos = $('[data-stacks-pos] b');
  if (stacksEl && stacksPos) {
    let frame = 0;
    stacksEl.addEventListener('scroll', () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const items = $$('.stack', stacksEl);
        const step = items[1] ? items[1].offsetLeft - items[0].offsetLeft : 1;
        stacksPos.textContent = String(Math.min(items.length, Math.round(stacksEl.scrollLeft / step) + 1));
      });
    }, { passive: true });
  }
  $$('[data-stack]').forEach((stack) => {
    const cards = $$('.stack__card', stack);
    const deck = $('.stack__deck', stack);
    const counter = $('[data-stack-i]', stack);
    const n = cards.length;
    let i = 0;
    const render = () => {
      cards.forEach((c, k) => { c.dataset.pos = String((k - i + n) % n); c.style.transform = ''; c.setAttribute('aria-hidden', String(k !== i)); });
      counter.textContent = String(i + 1);
    };
    const go = (d) => { i = (i + d + n) % n; render(); };
    $('[data-stack-prev]', stack).addEventListener('click', () => go(-1));
    $('[data-stack-next]', stack).addEventListener('click', () => go(1));
    deck.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    let sx = null, dx = 0, tap = false;
    deck.addEventListener('pointerdown', (e) => {
      // En el carrusel móvil el gesto horizontal es del carrusel: aquí solo se detecta el toque.
      if (carousel.matches && e.pointerType !== 'mouse') { tap = true; sx = e.clientX; dx = 0; return; }
      sx = e.clientX; dx = 0; stack.classList.add('is-dragging'); deck.setPointerCapture?.(e.pointerId);
    });
    deck.addEventListener('pointermove', (e) => {
      if (sx === null) return;
      if (tap) { dx = e.clientX - sx; return; }
      dx = e.clientX - sx;
      const top = cards[i];
      top.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    });
    const end = (e) => {
      if (sx === null) return;
      if (tap) { tap = false; sx = null; if (e && e.type === 'pointerup' && Math.abs(dx) < 6) go(1); return; }
      stack.classList.remove('is-dragging');
      sx = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 6) go(1);
      else cards[i].style.transform = '';
    };
    deck.addEventListener('pointerup', end);
    deck.addEventListener('pointercancel', end);
    render();
  });

  /* ---------- Reels ---------- */
  const playing = () => $$('.reel video').filter((v) => !v.paused);
  $$('[data-reel]').forEach((frame) => {
    const video = $('video', frame);
    const btn = $('[data-reel-play]', frame);
    const fig = frame.closest('.reel');
    const load = () => { if (!video.getAttribute('src')) video.src = video.dataset.src; };
    if (finePointer && !reduced) {
      frame.addEventListener('mouseenter', () => { if (fig.classList.contains('is-playing')) return; load(); video.muted = true; video.play().catch(() => {}); fig.classList.add('is-previewing'); });
      frame.addEventListener('mouseleave', () => { if (fig.classList.contains('is-playing')) return; video.pause(); fig.classList.remove('is-previewing'); });
    }
    btn.addEventListener('click', () => {
      playing().forEach((v) => { if (v !== video) { v.pause(); v.closest('.reel').classList.remove('is-playing', 'is-previewing'); } });
      load();
      video.muted = false;
      video.loop = false;
      video.controls = true;
      video.currentTime = 0;
      video.play().catch(() => {});
      fig.classList.add('is-playing');
    });
    video.addEventListener('ended', () => { fig.classList.remove('is-playing'); video.controls = false; video.loop = true; });
  });
  $$('[data-reel-rail]').forEach((rail) => {
    const track = $('[data-rail-track]', rail);
    const step = () => { const it = $('.reel', track); return it ? (it.getBoundingClientRect().width + 24) * 2 : 400; };
    $('[data-rail-prev]', rail)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduced ? 'auto' : 'smooth' }));
    $('[data-rail-next]', rail)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduced ? 'auto' : 'smooth' }));
  });

  /* ---------- Lightbox ---------- */
  const dialog = $('[data-lightbox-dialog]');
  if (dialog && typeof dialog.showModal === 'function') {
    const big = $('[data-lightbox-img]', dialog);
    let opener;
    $$('[data-lightbox]').forEach((btn) => btn.addEventListener('click', () => {
      const im = $('img', btn);
      opener = btn;
      big.srcset = im.srcset; big.sizes = '92vw'; big.src = im.currentSrc || im.src; big.alt = im.alt;
      dialog.showModal();
    }));
    $('[data-lightbox-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => opener?.focus());
  }

  /* ---------- Volver arriba ---------- */
  $$('[data-to-top]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    $('.logo')?.focus({ preventScroll: true });
  }));

  /* ---------- Formulario "Pide un deseo" ---------- */
  const form = $('[data-contact-form]');
  if (form) {
    const status = $('[data-form-status]', form);
    const submit = $('[data-submit]', form);
    let legacy = {};
    try { legacy = JSON.parse(form.dataset.legacy || '{}'); } catch (e) {}
    const pre = new URLSearchParams(location.search).get('servicio');
    if (pre) { const box = $(`[data-service="${CSS.escape(legacy[pre] || pre)}"]`, form); if (box) box.checked = true; }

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

    const mailto = (data) => {
      const lines = [`${T('Nombre', 'Name')}: ${data.get('nombre')}`, `Email: ${data.get('email')}`, `${T('Marca', 'Brand')}: ${data.get('marca') || '-'}`, `${T('Servicios', 'Services')}: ${data.getAll('servicios').join(', ') || '-'}`, '', data.get('mensaje')];
      const to = form.action.split('/').pop();
      return `mailto:${to}?subject=${encodeURIComponent(T('Nuevo deseo', 'New wish') + ' — ' + data.get('nombre'))}&body=${encodeURIComponent(lines.join('\n'))}`;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form__status';
      const results = fields.map(check);
      if (results.includes(false)) {
        fields[results.indexOf(false)].el.focus();
        status.textContent = T('Revisa los campos marcados.', 'Please check the highlighted fields.');
        status.classList.add('is-error');
        return;
      }
      const data = new FormData(form);
      if (data.get('_honey')) return;
      if (!form.dataset.endpoint) {
        status.textContent = T('Vista previa: el envío se activa en el sitio publicado. Tu mensaje no se ha enviado.', 'Preview: sending is enabled on the live site. Your message was not sent.');
        return;
      }
      const payload = Object.fromEntries([...data.keys()].map((k) => [k, data.getAll(k).join(', ')]));
      submit.disabled = true;
      status.textContent = T('Enviando…', 'Sending…');
      try {
        const res = await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === 'false' || json.success === false) throw new Error(json.message || res.status);
        form.reset();
        fields.forEach((f) => f.el.removeAttribute('aria-invalid'));
        status.textContent = T('¡Deseo recibido! Te escribo muy pronto. ✷', 'Wish received! I’ll write to you very soon. ✷');
        status.classList.add('is-success');
      } catch (err) {
        status.innerHTML = `${T('No pude enviar el formulario.', 'I couldn’t send the form.')} <a class="link" href="${mailto(data)}">${T('Envíame el mensaje por correo', 'Send it to me by email')}</a>.`;
        status.classList.add('is-error');
      } finally {
        submit.disabled = false;
      }
    });
  }

  /* ---------- Marcas destacadas: galería horizontal fijada ---------- */
  const hz = $('[data-hz]');
  if (hz) {
    const track = $('[data-hz-track]', hz);
    const viewport = $('[data-hz-viewport]', hz);
    const cards = $$('[data-hz-card]', hz);
    const counter = $('[data-hz-i]', hz);
    const bar = $('[data-hz-bar]', hz);
    const small = window.matchMedia('(max-width: 760px)');
    let dist = 0, pending = false;
    const pad = (n) => String(n).padStart(2, '0');
    const setActive = (k) => { counter.textContent = pad(k + 1); bar.style.setProperty('--p', ((k + 1) / cards.length).toFixed(3)); };
    const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-in'); }), { root: null, threshold: 0.4 });
    cards.forEach((c) => reveal.observe(c));
    const layout = () => {
      const fixed = !reduced && !small.matches;
      hz.classList.toggle('is-static', !fixed);
      hz.style.height = '';
      track.style.removeProperty('--x');
      if (!fixed) { if (reduced) cards.forEach((c) => c.classList.add('is-in')); return; }
      // Hasta que la última marca quede entera, con el mismo margen que la primera
      const last = cards[cards.length - 1];
      const padEnd = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      dist = Math.max(0, last.offsetLeft + last.offsetWidth + padEnd - viewport.clientWidth);
      hz.style.height = `${window.innerHeight + dist}px`;
      update();
    };
    const update = () => {
      pending = false;
      if (hz.classList.contains('is-static')) return;
      const r = hz.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, hz.offsetHeight - window.innerHeight)));
      const x = -p * dist;
      track.style.setProperty('--x', `${x.toFixed(1)}px`);
      // Leve parallax de cada imagen dentro de su marco y marca activa
      const vw = viewport.clientWidth;
      cards.forEach((c) => {
        const cr = c.getBoundingClientRect();
        const center = cr.left + cr.width / 2 - vw / 2;
        $('.hz-media img', c).style.setProperty('--px', `${(-center * 0.06).toFixed(1)}px`);
      });
      setActive(Math.round(p * (cards.length - 1)));
    };
    const queue = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', layout);
    small.addEventListener?.('change', layout);
    viewport.addEventListener('scroll', () => {
      // Carrusel táctil: contador según la tarjeta más centrada
      if (!hz.classList.contains('is-static')) return;
      const vr = viewport.getBoundingClientRect();
      let active = 0, best = Infinity;
      cards.forEach((c, k) => { const cr = c.getBoundingClientRect(); const d = Math.abs(cr.left + cr.width / 2 - (vr.left + vr.width / 2)); if (d < best) { best = d; active = k; } });
      setActive(active);
    }, { passive: true });
    layout();
    setActive(0);
  }

})();
