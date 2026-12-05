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
    // Encadenado: cada tanda de elementos que entra a la vez aparece en orden de lectura (arriba→abajo, izquierda→derecha)
    const io = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entry, k) => {
          const el = entry.target;
          el.style.setProperty('--d', `${Math.min(k, 6) * 0.09}s`);
          el.classList.add('is-in');
          io.unobserve(el);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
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
    document.documentElement.classList.add('has-star-cursor'); // oculta la flecha del sistema: el puntero es solo la estrella
    const loop = () => {
      cx += (x - cx) * 0.5; cy += (y - cy) * 0.5;
      cursor.style.transform = `translate3d(${cx - 11}px, ${cy - 11}px, 0)`;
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
    const count = $('[data-lightbox-count]', dialog);
    const items = $$('[data-lightbox]');
    let opener, current = 0;
    // Muestra la imagen n (en el orden de la galería); las flechas dan la vuelta al llegar al final.
    const show = (n) => {
      current = (n + items.length) % items.length;
      const im = $('img', items[current]);
      big.removeAttribute('srcset'); big.src = im.currentSrc || im.src; big.alt = im.alt;
      if (count) count.textContent = items.length > 1 ? `${current + 1} / ${items.length}` : '';
    };
    dialog.classList.toggle('is-single', items.length < 2);
    items.forEach((btn, k) => btn.addEventListener('click', () => {
      opener = btn; show(k);
      dialog.showModal();
      // El visor queda por encima de toda la página: la estrella entra con él para seguir siendo el puntero
      const star = $('.cursor'); if (star) dialog.append(star);
    }));
    dialog.addEventListener('close', () => { const star = $('.cursor', dialog); if (star) document.body.append(star); });
    $('[data-lightbox-prev]', dialog)?.addEventListener('click', () => show(current - 1));
    $('[data-lightbox-next]', dialog)?.addEventListener('click', () => show(current + 1));
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
    // Celular: deslizar a la izquierda o a la derecha
    let sx = 0, sy = 0;
    dialog.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
    }, { passive: true });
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

  /* ---------- Movimientos encadenados ----------
     1) Todas las cintas en movimiento (proyectos destacados y cinta naranja) comparten un mismo
        impulso: aceleran con la velocidad del scroll y siguen su dirección, y luego vuelven suaves a su ritmo.
     2) Las filas de proyectos entran una tras otra, después del título de la sección. */
  const marquees = [...$$('[data-marquee]'), ...$$('.ribbon__track')];
  if (marquees.length && !reduced && 'getAnimations' in Element.prototype) {
    let lastY = window.scrollY, lastT = performance.now(), boost = 0, dir = 1, raf = 0;
    const apply = () => {
      const rate = dir * (1 + boost);
      marquees.forEach((m) => m.getAnimations().forEach((an) => { an.playbackRate = rate; }));
    };
    const settle = () => {
      boost *= 0.92;                       // el impulso se apaga poco a poco
      if (boost < 0.02) { boost = 0; dir = 1; apply(); raf = 0; return; }
      apply();
      raf = requestAnimationFrame(settle);
    };
    window.addEventListener('scroll', () => {
      const now = performance.now(), y = window.scrollY;
      const v = (y - lastY) / Math.max(16, now - lastT);   // px/ms
      lastY = y; lastT = now;
      if (Math.abs(v) < 0.02) return;
      dir = v < 0 ? -1 : 1;                 // al subir, las cintas retroceden
      boost = Math.min(6, Math.max(boost, Math.abs(v) * 4));
      if (!raf) raf = requestAnimationFrame(settle);
    }, { passive: true });
  }
  const featRows = $$('.feat-row');
  if (featRows.length) {
    if (reduced || !('IntersectionObserver' in window)) featRows.forEach((r) => r.classList.add('is-in'));
    else {
      const fio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); fio.unobserve(e.target); } }), { threshold: 0.15 });
      featRows.forEach((r) => fio.observe(r));
    }
  }

  /* ---------- Servicios: video en el mockup de iPhone ---------- */
  $$('[data-phone]').forEach((ph) => {
    const v = $('video', ph);
    const btn = $('[data-phone-sound]', ph);
    if (!reduced && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 }).observe(ph);
    }
    btn.addEventListener('click', () => {
      v.muted = !v.muted;
      if (v.paused) v.play().catch(() => {});
      btn.setAttribute('aria-pressed', String(!v.muted));
      btn.textContent = v.muted ? T('Activar sonido', 'Sound on') : T('Silenciar', 'Mute');
    });
  });

})();
