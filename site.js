// Chris Downs portfolio: intro, reveals, contact menu, logo strip, library filters.
// Everything here is progressive: with no JS, or with reduced motion, all content shows at once.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- reveal on load: only what starts on screen animates; the rest is simply there ---- */
  const reveal = () => {
    const items = [...document.querySelectorAll('[data-reveal]')];
    const h = innerHeight;
    items.forEach((el) => { if (el.getBoundingClientRect().top >= h) el.classList.add('in', 'instant'); });
    requestAnimationFrame(() => requestAnimationFrame(() => items.forEach((el) => el.classList.add('in'))));
    root.dispatchEvent(new Event('reveal'));
  };

  /* split a heading into words so each can rise in turn */
  document.querySelectorAll('[data-words]').forEach((el) => {
    const start = Number(el.dataset.words) || 0;
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map((w, i) => `<span class="w" data-reveal style="--i:${start + i}" aria-hidden="true">${w}</span>`).join(' ');
  });

  /* ---- hero: a real switch for the O, drifting specks, and a dot word that gathers out of them ---- */
  const stage = document.querySelector('.stage');
  if (stage) {
    const sw = stage.querySelector('.switch');
    stage.querySelectorAll('.l').forEach((l, i) => { l.style.transitionDelay = `${i * 28}ms`; });
    sw.addEventListener('click', () => sw.setAttribute('aria-checked', String(!stage.classList.toggle('wire'))));

    const cv = stage.querySelector('.specks'), ctx = cv.getContext('2d'), svg = stage.querySelector('.dotword');
    const U = svg.viewBox.baseVal.width;                 // dots live in viewBox units, one unit per dot
    const dots = [...svg.children].map((el) => {
      const hx = +el.getAttribute('cx'), hy = +el.getAttribute('cy');
      return { el, hx, hy, x: hx, y: hy, vx: 0, vy: 0, wait: 0 };
    });
    let specks = [], w = 0, h = 0, scale = 1, raf = 0, visible = false, last = 0, awake = false, gathered = reduce;
    const mouse = { x: -1e4, y: -1e4 };                  // in canvas pixels
    const off = { x: 0, y: 0 };                          // dot word's corner inside the canvas

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.42)';
      for (const s of specks) { ctx.beginPath(); ctx.arc(s.x * w + s.ox, s.y * h + s.oy, s.r, 0, 6.283); ctx.fill(); }
    };
    const size = () => {
      const c = cv.getBoundingClientRect(), d = svg.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      w = c.width; h = c.height; scale = d.width / U; off.x = d.left - c.left; off.y = d.top - c.top;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(130, w * h / 5200));
      while (specks.length < n) specks.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .012, vy: (Math.random() - .5) * .018, ox: 0, oy: 0, r: .7 + Math.random() * .6 });
      specks.length = n;
      paint();
    };
    const step = (t) => {
      const gone = Math.min(Math.max((t - last) / 1000, .001), 1), dt = Math.min(gone, .033); last = t;
      for (const s of specks) {
        s.x = (s.x + s.vx * dt + 1) % 1; s.y = (s.y + s.vy * dt + 1) % 1;
        const dx = s.x * w - mouse.x, dy = s.y * h - mouse.y, d = Math.hypot(dx, dy) || 1, push = Math.max(0, 1 - d / 90) * 34;
        s.ox += (dx / d * push - s.ox) * .08; s.oy += (dy / d * push - s.oy) * .08;
      }
      paint();
      if (gathered && awake) {
        const mx = (mouse.x - off.x) / scale, my = (mouse.y - off.y) / scale;
        const n = Math.ceil(gone / .016), q = gone / n;  // small fixed steps, so slow frames still land on time
        let moving = false;
        for (const p of dots) {
          for (let i = 0; i < n; i++) {
            if (p.wait > 0) { p.wait -= q; moving = true; continue; }
            const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy) || 1, f = d < 3.4 ? (3.4 - d) * 70 : 0;
            p.vx += ((p.hx - p.x) * 95 + dx / d * f - p.vx * 15) * q;
            p.vy += ((p.hy - p.y) * 95 + dy / d * f - p.vy * 15) * q;
            p.x += p.vx * q; p.y += p.vy * q;
          }
          if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy) > .01) moving = true;
          p.el.setAttribute('cx', p.x.toFixed(3)); p.el.setAttribute('cy', p.y.toFixed(3));
        }
        awake = moving;
      }
      raf = visible ? requestAnimationFrame(step) : 0;
    };
    new ResizeObserver(size).observe(stage);
    size();
    if (!reduce) {
      dots.forEach((p) => {                              // start loose across the stage, small, like the specks
        p.x = Math.random() * U * 2; p.y = Math.random() * 38; p.wait = p.hx / U * .35 + Math.random() * .25;
        p.el.setAttribute('cx', p.x); p.el.setAttribute('cy', p.y); p.el.setAttribute('r', '.1');
        p.el.style.transition = `r .5s ease ${p.wait}s`;
      });
      root.addEventListener('reveal', () => { gathered = awake = true; dots.forEach((p) => { p.el.setAttribute('r', '.5'); p.el.style.r = '.5px'; }); }, { once: true });
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(step); }
      }).observe(stage);
      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const c = cv.getBoundingClientRect(); mouse.x = e.clientX - c.left; mouse.y = e.clientY - c.top; awake = true;
      });
      stage.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4; awake = true; });
    }
  }

  if (!reduce) {
    root.classList.add('motion');
    const panel = document.querySelector('.intro-panel');
    let seen = true;
    try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (e) {}
    if (panel && !seen) {
      root.classList.add('intro');
      const finish = () => {
        if (!root.classList.contains('intro') || root.classList.contains('intro-leave')) return;
        root.classList.add('intro-leave');
        try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
        reveal();
        setTimeout(() => root.classList.remove('intro', 'intro-leave'), 800);
      };
      setTimeout(finish, 2000);
      panel.addEventListener('click', finish);
      addEventListener('keydown', finish, { once: true });
    } else {
      reveal();
    }
  }

  /* ---- contact menu: opens on hover with a mouse, on click or tap, closes on Escape ---- */
  document.querySelectorAll('.cm').forEach((cm) => {
    const btn = cm.querySelector('.cm-trigger');
    let t = 0;
    const set = (open) => { clearTimeout(t); cm.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    cm.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') set(true); });
    cm.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') t = setTimeout(() => set(false), 180); });
    btn.addEventListener('click', () => set(!cm.classList.contains('open')));
    cm.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cm.classList.contains('open')) { set(false); btn.focus(); } });
    cm.addEventListener('focusout', (e) => { if (!cm.contains(e.relatedTarget)) set(false); });
    document.addEventListener('pointerdown', (e) => { if (!cm.contains(e.target)) set(false); });
  });

  /* ---- dot field texture on the work cards ---- */
  document.querySelectorAll('canvas.dots').forEach((cv) => {
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const GAP = 13;
    let dots = [], w = 0, h = 0, raf = 0, visible = false;
    const build = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) {
        const roll = Math.random();
        if (roll < 0.35) continue;                       // leave gaps so it reads as texture, not a grid
        dots.push({ x, y, a: 0.1 + Math.random() * 0.36, r: roll > 0.97 ? 2 : 1.4, tw: roll > 0.95 ? Math.random() * 6.28 : -1 });
      }
      draw(0);
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const a = d.tw < 0 ? d.a : d.a + (0.75 - d.a) * (0.5 + 0.5 * Math.sin(t / 900 + d.tw));
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        ctx.fillRect(d.x - d.r / 2, d.y - d.r / 2, d.r, d.r);
      }
    };
    const loop = (t) => { draw(t); raf = visible ? requestAnimationFrame(loop) : 0; };
    new ResizeObserver(build).observe(cv);
    if (!reduce) new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }).observe(cv);
  });

  /* ---- project deck: the stepper moves through the projects; the copy and the front card follow it ---- */
  document.querySelectorAll('.deck').forEach((deck) => {
    const tile = deck.closest('.tile');
    const cards = [...deck.querySelectorAll('.deck__card')];
    const slotStyle = [
      { transform: 'translate(0, 0) rotate(0deg) scale(1)', filter: 'brightness(1)' },
      { transform: 'translate(-3%, -10%) rotate(-2deg) scale(.95)', filter: 'brightness(.62)' },
      { transform: 'translate(-6%, -20%) rotate(-4deg) scale(.9)', filter: 'brightness(.42)' },
    ];
    const at = (i) => slotStyle[Math.min(i, slotStyle.length - 1)];
    // where the picked card goes while it is out: up beside the copy, or sideways when the deck sits under the text
    const out = () => getComputedStyle(deck).position === 'absolute'
      ? { transform: 'translate(4%, -50%) rotate(6deg) scale(.96)', filter: 'brightness(1)' }
      : { transform: 'translate(12%, -16%) rotate(5deg) scale(.96)', filter: 'brightness(1)' };
    const TOP = cards.length + 2;
    let order = [...cards].sort((a, b) => a.dataset.slot - b.dataset.slot);
    const place = () => order.forEach((c, i) => { c.dataset.slot = i; c.style.zIndex = TOP - 2 - i; Object.assign(c.style, at(i)); });
    place();
    const bring = (name, lift = true) => {
      const card = cards.find((c) => c.dataset.card === name);
      if (!card) return;
      deck.classList.toggle('is-lifted', lift);
      if (order[0] === card && !lift) return;
      const prev = order;
      const from = prev.indexOf(card);
      if (reduce) { order = [...prev.slice(from), ...prev.slice(0, from)]; place(); return; }
      // the deck turns like a wheel: stepping on sends the front card to the back, stepping back brings the back card forward
      order = [...prev.slice(from), ...prev.slice(0, from)];
      const rest = order.slice(1);
      deck.getAnimations({ subtree: true }).forEach((a) => { if (a instanceof CSSTransition) return; a.cancel(); });
      place();
      const opts = { duration: 820, easing: 'cubic-bezier(.45, 0, .2, 1)' };
      const OUT = out();
      // the picked card slides out of the deck, then drops back in on top
      card.animate([
        { ...at(from), zIndex: TOP - 2 - from },
        { ...OUT, zIndex: TOP - 2 - from, offset: 0.46 },
        { ...OUT, zIndex: TOP, offset: 0.47 },
        { ...at(0), zIndex: TOP },
      ], opts);
      // while it is out, the rest step forward into the gap, then settle behind it
      rest.forEach((c, i) => {
        const was = prev.indexOf(c);
        c.animate([{ ...at(was) }, { ...at(i), offset: 0.46 }, { ...at(i + 1) }], opts);
      });
    };
    const feature = tile && tile.querySelector('.feature');
    const stepper = tile && tile.querySelector('.stepper');
    const items = feature ? [...feature.querySelectorAll('.feature__item')] : [];
    if (!feature || !stepper || items.length < 2) return;   // no stepper: the list shows every project
    const seq = items.map((it) => it.dataset.card);
    const [up, down] = stepper.querySelectorAll('.stepper__arrow');
    const linesBox = stepper.querySelector('.stepper__lines');
    const lines = items.map((it) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'stepper__line';
      b.setAttribute('aria-label', it.querySelector('.feature__name').textContent);
      b.addEventListener('click', () => go(seq.indexOf(it.dataset.card)));
      linesBox.append(b);
      return b;
    });
    let at_ = 0, swap = 0;
    const show = (i) => {
      const was = feature.offsetHeight;
      items.forEach((it, k) => { it.classList.toggle('is-on', k === i); it.inert = k !== i; });
      // on a phone the card is only as tall as the project showing; ease between heights
      const now = feature.offsetHeight;
      if (was !== now && at_ + swap && !reduce) feature.animate([{ height: `${was}px` }, { height: `${now}px` }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      lines.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
      up.disabled = i === 0;
      down.disabled = i === seq.length - 1;
    };
    const go = (i) => {
      if (i < 0 || i >= seq.length || i === at_) return;
      at_ = i;
      bring(seq[i], false);
      lines.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
      up.disabled = i === 0;
      down.disabled = i === seq.length - 1;
      clearTimeout(swap);
      swap = setTimeout(() => show(i), reduce ? 0 : 330);   // swap the words as the card comes back down
    };
    up.addEventListener('click', () => go(at_ - 1));
    down.addEventListener('click', () => go(at_ + 1));
    // swipe the cards on a touch screen
    let x0 = null;
    deck.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'touch' && e.isPrimary ? e.clientX : null; });
    deck.addEventListener('pointercancel', () => { x0 = null; });
    deck.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 36) go(at_ + (dx < 0 ? 1 : -1));
    });
    feature.classList.add('is-stepping');
    stepper.hidden = false;
    show(0);
    // the front card's button lifts the card while you point at it
    items.forEach((it) => it.querySelectorAll('a').forEach((a) => {
      const lift = (on) => deck.classList.toggle('is-lifted', on);
      a.addEventListener('pointerenter', () => lift(true));
      a.addEventListener('pointerleave', () => lift(false));
      a.addEventListener('focus', () => lift(true));
      a.addEventListener('blur', () => lift(false));
    }));
  });

  /* ---- work timeline: the line fills down with the scroll and lights each job as it gets there ---- */
  const tl = document.querySelector('.timeline');
  if (tl && !reduce && 'IntersectionObserver' in window) {
    const jobs = [...tl.children];
    const TOP = 14, END = 40;   // the line's top and bottom insets in site.css
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = tl.getBoundingClientRect();
      const tip = document.documentElement.clientHeight * 0.62 - box.top - TOP;   // the line's end follows a point a bit below mid-screen
      tl.style.setProperty('--fill', Math.min(1, Math.max(0, tip / (box.height - TOP - END))).toFixed(4));
      jobs.forEach((li) => li.classList.toggle('is-reached', tip >= li.offsetTop));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    tl.classList.add('is-live');
    new IntersectionObserver(([e]) => {
      queue();   // settle it once more on the way out
      if (e.isIntersecting) addEventListener('scroll', queue, { passive: true }); else removeEventListener('scroll', queue);
    }).observe(tl);
    addEventListener('resize', queue);
  }

  /* ---- library filters, kept in the URL (?type=brand) ---- */
  const lib = document.querySelector('.lib');
  const filters = document.querySelector('.filters');
  if (lib && filters) {
    const items = [...document.querySelectorAll('.lib-tiles .tile, .lib .item')];
    const empty = lib.querySelector('.empty');
    filters.querySelectorAll('button').forEach((b) => {
      const type = b.dataset.type;
      const n = type === 'all' ? items.length : items.filter((i) => i.dataset.types.split(' ').includes(type)).length;
      b.insertAdjacentHTML('beforeend', `<span class="count">${n}</span>`);
    });
    const apply = (type, push) => {
      let shown = 0;
      const run = () => {
        items.forEach((i) => { const on = type === 'all' || i.dataset.types.split(' ').includes(type); i.hidden = !on; if (on) shown++; });
        if (empty) empty.hidden = shown > 0;
        filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === type)));
      };
      // animate only user clicks; on load the page's own cross-page transition is still running
      if (push && document.startViewTransition && !reduce) document.startViewTransition(run); else run();
      if (push) {
        const url = new URL(location.href);
        if (type === 'all') url.searchParams.delete('type'); else url.searchParams.set('type', type);
        history.replaceState(null, '', url);
      }
    };
    filters.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) apply(b.dataset.type, true); });
    const start = new URLSearchParams(location.search).get('type');
    apply(start && filters.querySelector(`[data-type="${CSS.escape(start)}"]`) ? start : 'all', false);
  }

  /* ---- footer mark: draws itself in the first time it scrolls into view ---- */
  const mark = document.querySelector('.footer-mark');
  if (mark && !reduce && 'IntersectionObserver' in window) {
    mark.classList.add('is-armed');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      mark.classList.add('is-drawn');
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(mark);
  }
})();
