import { CATS, hisaab, inr, defaults } from './calc.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = 'cardbahi-spend';
let spend = defaults();
try { Object.assign(spend, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}

const form = $('[data-spend]');
const dataEl = $('#cards-data');
const cards = dataEl ? JSON.parse(dataEl.textContent) : [];
const bySlug = Object.fromEntries(cards.map(c => [c.slug, c]));

function render() {
  const total = CATS.reduce((t, [k]) => t + (spend[k] || 0), 0);
  $$('[data-total]').forEach(e => (e.textContent = inr(total)));
  const body = $('[data-ledger]');
  if (body) {
    const rows = $$('tr[data-slug]', body).map(tr => ({ tr, h: hisaab(bySlug[tr.dataset.slug], spend) }));
    rows.sort((a, b) => (b.h ? b.h.net : -1e9) - (a.h ? a.h.net : -1e9));
    rows.forEach(({ tr, h }) => {
      if (h) {
        $('[data-back]', tr).textContent = inr(h.back);
        $('[data-fee]', tr).textContent = h.waived ? 'Waived' : h.fee ? inr(h.fee) : 'Free';
        const n = $('[data-net]', tr);
        n.textContent = inr(h.net);
        n.classList.toggle('neg', h.net < 0);
      }
      body.append(tr);
    });
  }
  $$('[data-one]').forEach(box => {
    const h = hisaab(bySlug[box.dataset.one], spend);
    if (!h) return;
    const put = (k, v) => { const e = $(k, box); if (e) e.textContent = v; };
    put('[data-back]', inr(h.back));
    put('[data-fee]', h.waived ? '₹0 (waived)' : inr(h.fee));
    const n = $('[data-net]', box);
    n.textContent = inr(h.net);
    n.classList.toggle('neg', h.net < 0);
  });
}

if (form) {
  $$('input', form).forEach(i => {
    i.value = spend[i.name];
    i.addEventListener('input', () => {
      spend[i.name] = Math.min(1e7, Math.max(0, Number(i.value) || 0));
      try { localStorage.setItem(KEY, JSON.stringify(spend)); } catch {}
      render();
    });
  });
  $('[data-reset]', form)?.addEventListener('click', () => {
    spend = defaults();
    try { localStorage.removeItem(KEY); } catch {}
    $$('input', form).forEach(i => (i.value = spend[i.name]));
    render();
  });
  form.addEventListener('submit', e => e.preventDefault());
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
      if (f === 'link') { td.innerHTML = ''; const a = document.createElement('a'); a.href = `/cards/${c.slug}/`; a.textContent = 'Full page'; td.append(a); return; }
      if (f === 'one') { td.dataset.one = c.slug; return; }
      td.textContent = c.show[f] || 'Not confirmed';
    }));
    sels.forEach((s, i) => $(`[data-art="${i}"]`).replaceChildren($(`template[data-art-for="${s.value}"]`).content.cloneNode(true)));
    history.replaceState(null, '', `?a=${sels[0].value}&b=${sels[1].value}`);
    render();
  };
  sels.forEach(s => s.addEventListener('change', draw));
  draw();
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
