import { hisaab, inr, defaults } from './calc.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const spend = defaults(); // the example month
const dataEl = $('#cards-data');
const cards = dataEl ? JSON.parse(dataEl.textContent) : [];
const bySlug = Object.fromEntries(cards.map(c => [c.slug, c]));

function render() {
  $$('[data-one]').forEach(box => {
    const h = hisaab(bySlug[box.dataset.one], spend);
    const put = (k, v) => { const e = $(k, box); if (e) e.textContent = v; };
    const note = $('[data-back]', box)?.closest('.note');
    if (note) note.hidden = !h;
    if (!h) { put('[data-net]', 'Not worked out: no published point value'); $('[data-net]', box)?.classList.remove('neg'); return; }
    put('[data-back]', inr(h.back));
    put('[data-fee]', h.waived ? '₹0 (waived)' : inr(h.fee));
    const n = $('[data-net]', box);
    n.textContent = inr(h.net);
    n.classList.toggle('neg', h.net < 0);
  });
}

if (cards.length) render();

// Card finder in the header
const q = $('[data-search]');
if (q) q.addEventListener('submit', e => {
  const v = $('input', q).value.trim().toLowerCase();
  const o = $$('#card-names option').find(o => o.value.toLowerCase() === v) ||
    $$('#card-names option').find(o => v && o.value.toLowerCase().includes(v));
  e.preventDefault();
  const msg = $('[data-search-msg]');
  if (o) location.href = o.dataset.href;
  else msg.textContent = v ? 'No card by that name here yet.' : 'Type a card name.';
});

// Compare page
const cmp = $('[data-compare]');
if (cmp) {
  const sels = $$('select', cmp);
  const p = new URLSearchParams(location.search);
  ['a', 'b'].forEach((k, i) => { if (bySlug[p.get(k)]) sels[i].value = p.get(k); });
  const draw = () => {
    sels.forEach((s, i) => $$(`[data-col="${i}"]`).forEach(td => {
      const c = bySlug[s.value], f = td.dataset.field;
      if (f === 'link') { td.replaceChildren($(`template[data-act-for="${c.slug}"]`).content.cloneNode(true)); return; }
      if (f === 'one') { td.dataset.one = c.slug; return; }
      td.textContent = c.show[f] || 'Not confirmed';
    }));
    sels.forEach((s, i) => $(`[data-art="${i}"]`).replaceChildren($(`template[data-art-for="${s.value}"]`).content.cloneNode(true)));
    sels.forEach((s, i) => { const c = bySlug[s.value]; $$(`[data-name="${i}"]`).forEach(e => { e.textContent = c.short; }); $(`[data-sub="${i}"]`).textContent = c.show.fee; });
    history.replaceState(null, '', `?a=${sels[0].value}&b=${sels[1].value}`);
    render();
  };
  draw();
  // Tap a card to open the picture picker
  const box = $('[data-picker]'), find = $('input', box), all = $$('[data-slug]', box);
  let side = 0;
  const sift = () => {
    const v = find.value.trim().toLowerCase();
    all.forEach(b => { b.hidden = !!v && !b.dataset.find.includes(v); });
    $('.none', box).hidden = all.some(b => !b.hidden);
  };
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    side = +b.dataset.pick;
    find.value = ''; sift();
    all.forEach(o => { o.disabled = o.dataset.slug === sels[1 - side].value; o.setAttribute('aria-pressed', o.dataset.slug === sels[side].value); });
    box.showModal();
    $('.deck', box).scrollTop = 0;
    if (matchMedia('(hover: hover)').matches) find.focus();
  }));
  find.addEventListener('input', sift);
  all.forEach(b => b.addEventListener('click', () => { sels[side].value = b.dataset.slug; draw(); box.close(); }));
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.shut')) box.close(); });
}

// Header menus: one open at a time, closed by Escape, a link or a click outside
const menus = $$('.top details');
menus.forEach(d => d.addEventListener('toggle', () => {
  if (!d.open) return;
  menus.forEach(o => o !== d && (o.open = false));
  $('input', d)?.focus();
}));
document.addEventListener('click', e => menus.forEach(d => { if (d.open && (!d.contains(e.target) || e.target.closest('.pop a'))) d.open = false; }));
document.addEventListener('keydown', e => {
  const d = e.key === 'Escape' && menus.find(m => m.open);
  if (d) { d.open = false; $('summary', d).focus(); }
});

// Card pages: a bar that follows the reader once the top of the page has scrolled away
const dock = $('[data-dock]');
if (dock) {
  const links = $$('nav a', dock), parts = links.map(a => document.getElementById(a.hash.slice(1)));
  const move = () => {
    const past = $('.hero').getBoundingClientRect().bottom < 90, foot = $('.foot').getBoundingClientRect().top < innerHeight - 60;
    dock.classList.toggle('on', past && !foot);
    let now = -1;
    parts.forEach((p, i) => { if (p && p.getBoundingClientRect().top < 220) now = i; });
    links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  let due = false;
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; move(); }); } }, { passive: true });
  addEventListener('resize', move);
  move();
}

// The mascot by the logo: now and then he naps on the name, strolls, hops, looks about or dances
const pal = $('.top .buddy');
if (pal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const logo = pal.closest('.logo'), part = n => $('.m-' + n, pal);
  const unit = () => pal.viewBox.baseVal.width / pal.getBoundingClientRect().width; // drawing units in one pixel
  const go = (n, frames, duration, more = {}) => part(n).animate(frames, { duration, easing: 'ease-in-out', ...more });
  const T = (x = 0, y = 0, s = 1) => `translate(${x}px,${y}px) scale(${s})`, R = d => `rotate(${d}deg)`;
  const acts = {
    nap() {
      const time = 9000, on = T(66, -206, .62);
      go('eyes', [{ transform: 'none' }, { transform: 'scaleY(.09)', offset: .1 }, { transform: 'scaleY(.09)', offset: .9 }, { transform: 'none' }], time);
      go('shade', [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0, offset: .92 }, { opacity: 1 }], time);
      go('lean', [{ transform: R(0) }, { transform: R(69), offset: .13 }, { transform: R(71), offset: .3 }, { transform: R(68.5), offset: .5 }, { transform: R(71), offset: .7 }, { transform: R(69), offset: .88 }, { transform: R(0) }], time);
      for (let i = 0; i < 4; i++) {
        const z = document.createElement('span');
        z.className = 'zz'; z.textContent = 'z'; z.setAttribute('aria-hidden', 'true'); logo.append(z);
        z.animate([{ opacity: 0, transform: 'translate(0,4px) scale(.6)' }, { opacity: 1, offset: .3 }, { opacity: 0, transform: `translate(${14 + i * 2}px,-13px) scale(1.15)` }], { duration: 1900, delay: 1700 + i * 1500, fill: 'both' }).finished.then(() => z.remove(), () => z.remove());
      }
      return go('walk', [{ transform: T() }, { transform: on, offset: .13 }, { transform: on, offset: .88 }, { transform: T() }], time);
    },
    stroll() {
      const room = logo.getBoundingClientRect().left - $('.top .left').lastElementChild.getBoundingClientRect().right, open = Math.max(...$$('.top .left > *').map(e => e.getBoundingClientRect().right));
      const far = -Math.max(10, Math.min(80, logo.getBoundingClientRect().left - open - 14, room > 0 ? room : 80)) * unit(), time = 5200, step = [];
      for (let i = 0; i <= 16; i++) { const p = i / 16, x = p < .4 ? p / .4 : p < .6 ? 1 : (1 - p) / .4, still = p >= .4 && p < .6; step.push({ transform: T(far * x, i % 2 && !still ? -22 : 0), offset: p }); }
      go('lean', [{ transform: R(0) }, { transform: R(-15), offset: .08 }, { transform: R(-10), offset: .5 }, { transform: R(-15), offset: .92 }, { transform: R(0) }], time);
      go('cross', [{ transform: R(0) }, { transform: R(27), offset: .08 }, ...[.16, .24, .32].map((o, i) => ({ transform: R(i % 2 ? 27 : 4), offset: o })), { transform: R(24), offset: .42 }, { transform: R(24), offset: .58 }, ...[.68, .76, .84].map((o, i) => ({ transform: R(i % 2 ? 27 : 4), offset: o })), { transform: R(27), offset: .92 }, { transform: R(0) }], time);
      go('shade', [{ transform: 'none' }, { transform: T(far), offset: .4 }, { transform: T(far), offset: .6 }, { transform: 'none' }], time);
      return go('walk', step, time, { easing: 'linear' });
    },
    hop() {
      go('lean', [{ transform: R(0) }, { transform: R(-13), offset: .2 }, { transform: R(-13), offset: .8 }, { transform: R(0) }], 1500);
      return go('walk', [{ transform: T() }, { transform: T(0, 14, .97), offset: .18 }, { transform: T(0, -42), offset: .36 }, { transform: T(0, 10, .98), offset: .52 }, { transform: T(0, -26), offset: .68 }, { transform: T(0, 6), offset: .84 }, { transform: T() }], 1500);
    },
    look() {
      go('brow', [{ transform: 'none' }, { transform: 'translateY(-14px)', offset: .15 }, { transform: 'translateY(-14px)', offset: .8 }, { transform: 'none' }], 3200);
      go('eyes', [{ transform: 'none' }, { transform: 'translateX(-15px)', offset: .15 }, { transform: 'translateX(-15px)', offset: .4 }, { transform: 'translateX(9px)', offset: .55 }, { transform: 'translateX(9px)', offset: .8 }, { transform: 'none' }], 3200);
      return go('lean', [{ transform: R(0) }, { transform: R(-9), offset: .15 }, { transform: R(-9), offset: .4 }, { transform: R(-2), offset: .55 }, { transform: R(-2), offset: .8 }, { transform: R(0) }], 3200);
    },
    dance() {
      const beat = (a, b) => [0, 1, 2, 3, 4, 5, 6].map(i => ({ transform: i % 6 === 0 ? 'none' : i % 2 ? a : b }));
      go('walk', beat(T(0, -16), T(0, 0)), 2600);
      go('cross', beat(R(16), R(-4)), 2600);
      return go('lean', beat(R(-20), R(-4)), 2600);
    },
  };
  pal.act = name => acts[name]();
  let last = '', moved = 0, first = true;
  addEventListener('scroll', () => { moved = Date.now(); }, { passive: true });
  const next = wait => setTimeout(async () => {
    const quiet = !document.hidden && Date.now() - moved > 2500 && !logo.matches(':hover') && !$('.top details[open]');
    if (!quiet) return next(2500);
    const names = Object.keys(acts).filter(n => n !== last);
    last = first ? 'nap' : names[Math.floor(Math.random() * names.length)]; first = false;
    try { await acts[last]().finished; } catch {}
    next(7000 + Math.random() * 6000);
  }, wait);
  next(7000);
}

// A picture that fails to load on a weak connection is tried again, up to three times
const again = img => {
  const n = +(img.dataset.tries || 0);
  if (n >= 3 || !img.getAttribute('src')) return;
  img.dataset.tries = n + 1;
  setTimeout(() => { const u = new URL(img.src); u.searchParams.set('try', n + 1); img.src = u; }, 300 * (n + 1));
};
addEventListener('error', e => { if (e.target instanceof HTMLImageElement) again(e.target); }, true);
$$('img').forEach(i => { if (i.complete && !i.naturalWidth && i.currentSrc) again(i); });
