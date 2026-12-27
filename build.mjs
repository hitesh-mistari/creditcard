// node build.mjs  →  writes the whole site to dist/
import { readFileSync as rd, writeFileSync as wr, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { CATS, hisaab, inr, defaults } from './src/calc.js';
import { reviews } from './data/reviews.mjs';
import { drawCard, icons } from './src/art.mjs';
import { categories } from './data/categories.mjs';
const J = f => JSON.parse(rd(f, 'utf8'));
const site = J('data/site.json'), aff = J('data/affiliate-links.json');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rs = s => s == null ? s : String(s).replace(/\bRs\.? ?(?=\d)/g, '₹');
const fdate = d => { const [y, m, dd] = d.split('-').map(Number); const mon = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]; return dd ? `${dd} ${mon} ${y}` : `${mon} ${y}`; };

const facts = {};
for (const f of readdirSync('data/research')) for (const c of J('data/research/' + f)) facts[c.slug] = c;
const cards = Object.entries(reviews).map(([slug, r]) => {
  const f = facts[slug];
  if (!f) throw new Error('No facts for ' + slug);
  if (f.status === 'closed' || f.status === 'unclear') throw new Error(slug + ' is not open');
  return { ...f, ...r, slug, name: f.name, url: aff[slug] || f.officialUrl, isAff: !!aff[slug] };
});
const by = Object.fromEntries(cards.map(c => [c.slug, c]));
const cats = categories.map(c => ({ ...c, cards: c.order.map(s => by[s]).filter(Boolean) }));
const D = defaults();

const feeText = c => c.annualFee === 0 ? 'Free for life' : c.annualFee == null ? 'Not confirmed' : `${inr(c.annualFee)} + GST`;
const show = c => ({
  fee: feeText(c), join: c.joiningFee === 0 ? 'Free' : c.joiningFee == null ? 'Not confirmed' : `${inr(c.joiningFee)} + GST`,
  waiver: rs(c.feeWaiver) || 'None listed', welcome: rs(c.welcome || c.welcomeBenefit) || 'None listed',
  loungeD: rs(c.loungeDomestic) || 'None listed', loungeI: rs(c.loungeInternational) || 'None listed',
  forex: rs(c.forexMarkup) || 'Not confirmed', fuel: rs(c.fuelWaiver) || 'None listed',
  interest: rs(c.interestRate) || 'Not confirmed', elig: rs(c.eligibility) || 'Not published', point: rs(c.pointValue) || 'Not published by the bank',
  top: rs(`${c.rewards[0].rate} on ${c.rewards[0].category}`),
});
const pub = list => JSON.stringify(list.map(c => ({ slug: c.slug, short: c.short, annualFee: c.annualFee, waiver: c.waiver, earn: c.earn, show: show(c) }))).replace(/</g, '\\u003c');

// ---- drawing ----
const line = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ui = { menu: line('M4 6h16M4 12h16M4 18h16'), find: line('M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM16.200 16.200 21 21'), bank: line('M3 9.500 12 4l9 5.500zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18'), down: line('M6 9l6 6 6-6'), swap: line('M4 8h15l-4-4M20 16H5l4 4') };
const idOf = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const catName = k => categories.find(c => c.slug === k)?.nav || 'Premium';
const feeShort = c => c.annualFee === 0 ? 'Free for life' : c.annualFee == null ? 'Not confirmed' : inr(c.annualFee);
const spotOf = c => Object.keys(reviews).indexOf(c.slug);
const art = c => drawCard({ color: c.art[0], spot: spotOf(c), title: c.short, corner: c.bank, fields: [['Annual fee', feeShort(c)], ['Best for', catName(c.cats[0])]], label: `Our drawing for ${c.short}, not the bank's card design` });
const chip = c => `<span class="chip">${drawCard({ color: c.art[0], spot: spotOf(c), bare: true })}</span>`;
const sample = { title: '1234 5678 9012 3456', corner: 'CardBahi', fields: [['Card holder name', 'Your Name'], ['Expiry date', '12/30']] };
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#3a69f3"/><rect x="9" y="14" width="30" height="21" rx="4" fill="#fff"/><path d="M9 20h30v4.500H9z" fill="#3a69f3"/><rect x="13" y="28" width="9" height="3" rx="1.500" fill="#3a69f3"/></svg>`;

// ---- shell ----
const banks = Object.entries(Object.groupBy(cards, c => c.bank)).sort((a, b) => b[1].length - a[1].length);
const urls = [];
const hero = ({ fan = '', kind = '', h1, lede = '', cta = '', note = true }) => `<section class="hero"><div class="w">${fan ? `<div class="fan ${kind}">${fan}</div>` : ''}<h1>${h1}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}${cta ? `<div class="cta">${cta}</div>` : ''}${note ? `<p class="note">We may earn a commission if you apply through links on this site. <a href="/affiliate-disclosure/">How that works</a></p>` : ''}</div></section>`;
const sec = (html, o = '') => `<section class="sec ${o}"><div class="w">${html}</div></section>`;
const head = (h, p = '') => `<div class="sechead"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
function page(path, { title, desc, body, data, ld = [], noindex, lastmod = site.checked }) {
  if (!noindex) urls.push([path, lastmod]);
  const link = (h, t, i = '') => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${i}${t}</a>`;
  const html = `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site.url}${path}">`}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${site.url}${path}"><meta property="og:site_name" content="${site.name}">
<meta name="theme-color" content="#ffffff"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@500;600&family=Inter:wght@400;500;600;700&family=Phudu:wght@700;800&display=swap">
<link rel="stylesheet" href="/styles.css">${ld.map(o => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replace(/</g, '\\u003c')}</script>`).join('')}</head>
<body><a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="w"><details class="burger"><summary aria-label="Menu">${ui.menu}</summary><nav class="pop" aria-label="Main">${cats.map(c => link(`/best/${c.slug}/`, c.nav, icons[c.slug])).join('')}<hr>${link('/cards/', 'All cards')}${link('/compare/', 'Compare two cards')}${link('/how-we-calculate/', 'How we calculate')}${link('/about/', 'About')}</nav></details>
<a class="logo" href="/">${site.name}</a>
<details class="seek"><summary aria-label="Find a card">${ui.find}</summary><form class="pop find" data-search role="search"><div><input list="card-names" aria-label="Card name" placeholder="Card name"><button class="go">Find</button></div><span data-search-msg role="status"></span></form></details>
<datalist id="card-names">${cards.map(c => `<option value="${esc(c.short)}" data-href="/cards/${c.slug}/">`).join('')}</datalist>
<a class="go" href="/compare/">Compare</a>
<details class="banks"><summary>${ui.bank}Banks${ui.down}</summary><nav class="pop" aria-label="Banks">${banks.map(([b, l]) => `<a href="/cards/#${idOf(b)}">${esc(b)}<span>${l.length}</span></a>`).join('')}</nav></details></div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="w"><div><a class="logo" href="/">${site.name}</a><p>Figures were checked against bank websites on ${fdate(site.checked)}. Banks change terms often, so read the bank's own page before you apply. We are not a bank and do not issue cards or decide applications.</p></div>
<nav aria-label="Card types">${cats.map(c => `<a href="/best/${c.slug}/">${c.nav}</a>`).join('')}</nav><nav aria-label="Footer"><a href="/cards/">All cards</a><a href="/how-we-calculate/">How we calculate</a><a href="/about/">About</a>${site.email ? '<a href="/contact/">Contact</a>' : ''}<a href="/affiliate-disclosure/">Affiliate disclosure</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></nav></div></footer>
${data ? `<script type="application/json" id="cards-data">${pub(data)}</script>` : ''}<script type="module" src="/app.js"></script></body></html>`;
  const dir = 'dist' + (path.endsWith('.html') ? '' : path);
  if (path.endsWith('.html')) wr('dist' + path, html); else { mkdirSync(dir, { recursive: true }); wr(dir + 'index.html', html); }
}
const crumbLd = (...x) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...x].map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + h })) });
const spendForm = `<form class="spend" data-spend><h3>Your monthly spend</h3>${CATS.map(([k, l, v]) => `<label>${l}<span class="amt">₹<input name="${k}" type="number" inputmode="numeric" min="0" step="500" value="${v}"></span></label>`).join('')}<div class="sum"><span>Total a month</span><span data-total>${inr(CATS.reduce((t, x) => t + x[2], 0))}</span></div><button type="button" class="txt" data-reset>Back to example figures</button></form>`;
const sorted = list => [...list].sort((a, b) => (hisaab(b, D)?.net ?? -1e9) - (hisaab(a, D)?.net ?? -1e9));
const ledger = list => `<div class="scroll sheet"><table class="ledger"><thead><tr><th></th><th>Card</th><th class="num opt">Earned in a year</th><th class="num">Yearly fee</th><th class="num">You keep</th></tr></thead><tbody data-ledger>${sorted(list).map(c => { const h = hisaab(c, D); return `<tr data-slug="${c.slug}"><td></td><td><div class="nm">${chip(c)}<div><a href="/cards/${c.slug}/">${esc(c.short)}</a><small>${esc(c.bank)}${c.status === 'invite-only' ? ', invite-only' : ''}</small></div></div></td>${h ? `<td class="num opt" data-back>${inr(h.back)}</td><td class="num" data-fee>${h.waived ? 'Waived' : h.fee ? inr(h.fee) : 'Free'}</td><td class="num net${h.net < 0 ? ' neg' : ''}" data-net>${inr(h.net)}</td>` : `<td class="num opt">No point value</td><td class="num">${c.annualFee ? inr(c.annualFee * 1.18) : 'Free'}</td><td class="num note">Not worked out</td>`}</tr>`; }).join('')}</tbody></table></div>`;
const go = c => `<a class="go" href="${esc(c.url)}" target="_blank" rel="${c.isAff ? 'sponsored nofollow noopener' : 'nofollow noopener'}">See it on ${c.isAff ? 'the partner' : esc(c.bank) + "'s"} site</a>`;
const cardLink = (c, cls = '') => `<a class="c ${cls}" href="/cards/${c.slug}/">${art(c)}</a>`;

rmSync('dist', { recursive: true, force: true }); mkdirSync('dist');
for (const f of ['styles.css', 'app.js', 'calc.js']) cpSync('src/' + f, 'dist/' + f);
wr('dist/favicon.svg', favicon);

// ---- home ----
const seen = new Set();
const changes = cards.flatMap(c => c.recentChanges.map(r => ({ ...r, c }))).filter(r => r.date <= site.checked)
  .sort((a, b) => b.date.localeCompare(a.date)).filter(r => !seen.has(r.change) && seen.add(r.change)).slice(0, 7);
const soon = cards.flatMap(c => c.recentChanges.map(r => ({ ...r, c }))).filter(r => r.date > site.checked).sort((a, b) => a.date.localeCompare(b.date));
const chRow = r => `<li><time datetime="${r.date}">${fdate(r.date)}</time><div><a href="/cards/${r.c.slug}/">${esc(/^All SBI/.test(r.change) ? 'SBI Card' : r.c.short)}</a>: ${esc(rs(r.change))}</div></li>`;
page('/', { title: 'CardBahi: Compare Indian Credit Cards by Real Yearly Value', data: cards,
  desc: `Enter your monthly spend and see what ${cards.length} Indian credit cards would pay you in a year after fees, caps and exclusions.`,
  ld: [{ '@type': 'WebSite', name: site.name, url: site.url + '/' }],
  body: hero({
    fan: `<div class="c">${drawCard({ ...sample, colors: ['#c247ea', '#7a2be0', '#120d22'], spot: 1 })}</div><div class="c mid">${drawCard({ ...sample, colors: ['#6cc3f7', '#6a1fe0', '#0f0d22'], spot: 0 })}</div><div class="c">${drawCard({ ...sample, colors: ['#f5a23c', '#ee4f68', '#17122a'], spot: 2 })}</div>`,
    h1: 'Find the credit card that pays you back most', lede: `Tell us what you spend in a month. CardBahi works out ${cards.length} Indian credit cards in rupees, after caps, exclusions and fees.`,
    cta: `<a class="go" href="#ledger">Work out my best card</a><a class="ghost" href="/compare/">${ui.swap}Compare two cards</a>` })
  + sec(head("Choose what's right for you", 'Start with where most of your money goes. Each list shows the caps and conditions, not just the headline rate.')
    + `<div class="tiles">${cats.map(c => `<a class="tile" href="/best/${c.slug}/">${icons[c.slug]}<strong>${c.nav}</strong><span class="more">View ${c.cards.length} cards</span></a>`).join('')}</div>`, 'tone')
  + sec(`<div id="ledger">${head('Your spending, card by card', 'Change the monthly figures. The cards re-rank by what you would keep in a year.')}</div><div class="desk">${spendForm}<div>${ledger(cards)}<p class="note undertable">Estimates in rupees, from year two onwards, so welcome gifts are not counted. Points are valued as explained on each card's page. <a href="/how-we-calculate/">How we calculate</a></p></div></div>`)
  + sec(`<div class="versus"><div class="pair">${art(by['sbi-cashback'])}${art(by['amazon-pay-icici'])}</div><div><h2>Stuck between two cards?</h2><p>Put them side by side and see the fee, reward cap, lounge rule and forex markup for each, with your own spending worked out for both.</p><a class="go" href="/compare/">Compare two cards</a></div></div>`, 'tone')
  + sec(`<div class="split"><div>${soon.length ? `<div class="panel"><h2>Coming up</h2><ul class="changes">${soon.map(chRow).join('')}</ul></div>` : ''}<div class="panel"><h2>What banks changed recently</h2><ul class="changes">${changes.map(chRow).join('')}</ul></div></div>
<div class="panel"><h2>Cards by bank</h2><ul class="plain">${banks.map(([b, l]) => `<li><a href="/cards/#${idOf(b)}">${esc(b)}</a><span>${l.length} card${l.length > 1 ? 's' : ''}</span></li>`).join('')}</ul></div></div>`) });

// ---- cards ----
for (const c of cards) {
  const s = show(c), h = hisaab(c, D), path = `/cards/${c.slug}/`;
  const forex = s.forex.replace(/ plus GST/, ' + GST').replace(/ \(.*/, '');
  const alt = sorted(cards.filter(x => x !== c && x.cats.some(k => c.cats.includes(k)))).sort((a, b) => b.cats.filter(k => c.cats.includes(k)).length - a.cats.filter(k => c.cats.includes(k)).length).slice(0, 4);
  const toc = [['rewards', 'Rewards and caps'], h && ['hisaab', 'Your yearly hisaab'], ['use', 'Using it well'], ['fees', 'Fees and conditions'], ['changes', 'What changed'], ['questions', 'Questions'], ['sources', 'Sources']].filter(Boolean);
  const dl = c.recentChanges.slice().sort((a, b) => b.date.localeCompare(a.date));
  page(path, { title: !/Card/.test(c.short) && `${c.short} Credit Card: Fees, Rewards and Caps`.length <= 60 ? `${c.short} Credit Card: Fees, Rewards and Caps` : `${c.short}: Fees, Rewards and Caps`, data: [c],
    desc: `${c.short} review: ${feeText(c) === 'Free for life' ? 'no annual fee' : feeText(c).replace(' + GST', ' yearly fee')}, reward rates with caps, lounge rules, recent changes and who should skip it.`,
    ld: [crumbLd(['All cards', '/cards/'], [c.short, path])],
    body: hero({ fan: `<div class="c mid">${art(c)}</div>`, kind: 'solo', h1: esc(c.name), lede: esc(c.verdict), cta: `${go(c)}<a class="ghost" href="/compare/?a=${c.slug}&amp;b=${alt[0].slug}">${ui.swap}Compare it</a>` })
    + sec(`<div class="stats"><div><span>Annual fee</span><strong>${s.fee}</strong></div><div><span>Joining fee</span><strong>${s.join}</strong></div><div><span>Forex markup</span><strong>${esc(forex)}</strong></div><div${h ? ` data-one="${c.slug}"` : ''}><span>You keep in a year</span><strong${h ? ' data-net' : ''}>${h ? inr(h.net) : 'Not worked out'}</strong></div></div>
<div class="page"><div class="main">
${c.status === 'invite-only' ? `<div class="warn"><strong>Invite-only.</strong> ${esc(c.bank)} offers this card to selected customers, so most people cannot apply directly.</div>` : ''}
<div class="pick"><div class="panel"><h2>Get it if</h2><ul>${c.good.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="panel no"><h2>Skip it if</h2><ul>${c.skip.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
<div class="panel"><h2 id="rewards">Rewards and caps</h2><div class="scroll"><table><thead><tr><th>Where you spend</th><th>What you get</th><th>Limit</th></tr></thead><tbody>${c.rewards.map(r => `<tr><td>${esc(rs(r.category))}</td><td>${esc(rs(r.rate))}</td><td>${esc(rs(r.cap) || 'None stated')}</td></tr>`).join('')}</tbody></table></div>
<p style="margin-top:16px"><strong>Value:</strong> ${esc(s.point)}.</p><p><strong>Earns nothing on:</strong> ${esc(c.rewardExclusions.map((x, i) => i ? x.replace(/^[A-Z](?=[a-z])/, m => m.toLowerCase()) : x).join('; '))}.</p></div>
${h ? `<div class="panel"><h2 id="hisaab">Your yearly hisaab</h2><div class="one">${spendForm}<div data-one="${c.slug}"><table class="sumbox"><tbody><tr><td>Rewards earned</td><td class="num" data-back>${inr(h.back)}</td></tr><tr><td>Annual fee with GST</td><td class="num" data-fee>${h.waived ? '₹0 (waived)' : inr(h.fee)}</td></tr><tr><td>You keep</td><td class="num net${h.net < 0 ? ' neg' : ''}" data-net>${inr(h.net)}</td></tr></tbody></table><p class="note" style="margin-top:14px">${esc(c.assume)}</p><a class="more" href="/#ledger">See every card with these figures</a></div></div></div>` : ''}
<div class="panel"><h2 id="use">Using it well</h2>${c.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
<div class="panel"><h2 id="fees">Fees and conditions</h2><table class="facts"><tbody>${[['Joining fee', s.join], ['Annual fee', s.fee], ['Fee waiver', s.waiver], ['Welcome benefit', s.welcome], ['Domestic lounges', s.loungeD], ['International lounges', s.loungeI], ['Foreign currency markup', s.forex], ['Fuel surcharge waiver', s.fuel], ['Interest rate', s.interest], ['Who can apply', s.elig], ['Redeeming', rs(c.redemption)?.replace(/ Statement credit is unclear, see unverified\./, '')], ['Network', c.network.length ? c.network.join(', ') : null]].filter(x => x[1]).map(([a, b]) => `<tr><th scope="row">${a}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
<h3>Also included</h3><ul>${c.otherBenefits.map(x => `<li>${esc(rs(x))}</li>`).join('')}</ul></div>
<div class="panel"><h2 id="changes">What changed, and what is coming</h2>${dl.length ? `<ul class="changes">${dl.map(r => `<li><time datetime="${r.date}">${fdate(r.date)}</time><div>${esc(rs(r.change))}</div></li>`).join('')}</ul>` : '<p>We found no notable changes in 2025 or 2026.</p>'}</div>
<div class="panel"><h2 id="questions">Questions</h2>${c.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
<div class="panel"><h2 id="sources">Sources</h2><p class="note">Checked against bank sources on ${fdate(site.checked)}. The card picture is our own drawing, not the bank's design.</p><ul class="src">${c.sources.map(u => { const x = new URL(u); return `<li><a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(x.hostname.replace(/^www\./, ''))}</a> <span class="note">${esc(decodeURIComponent(x.pathname.split('/').filter(Boolean).at(-1) || '').replace(/\.\w{2,5}$/, '').replace(/[-_]+/g, ' ').slice(0, 70))}</span></li>`; }).join('')}</ul></div></div>
<aside class="stick"><div class="panel"><h2>${esc(c.short)}</h2><ul class="plain" style="margin-bottom:14px"><li>Annual fee<span>${s.fee}</span></li><li>Forex markup<span>${esc(forex)}</span></li></ul>${go(c)}<p class="note">The bank decides approval, limit and final terms.</p></div>
<nav class="panel toc" aria-label="On this page"><h2>On this page</h2>${toc.map(([i, t]) => `<a href="#${i}">${t}</a>`).join('')}</nav>
<div class="panel"><h2>Compare with</h2><ul class="plain">${alt.map(a => `<li><a href="/compare/?a=${c.slug}&amp;b=${a.slug}">${esc(a.short)}</a><span>${a.annualFee ? inr(a.annualFee) : 'Free'}</span></li>`).join('')}</ul></div></aside></div>`, 'tone') });
}

// ---- all cards ----
const trio = l => cardLink(l[1]) + cardLink(l[0], 'mid') + cardLink(l[2]);
page('/cards/', { title: `All ${cards.length} Credit Cards: Fees and Main Rewards`, desc: `Every credit card on CardBahi with its annual fee, fee waiver and main reward, grouped by bank.`, ld: [crumbLd(['All cards', '/cards/'])],
  body: hero({ fan: trio([by['hsbc-live-plus'], by['scapia-federal'], by['ixigo-au']]), h1: `All ${cards.length} cards, by bank`, lede: 'Annual fee, fee waiver and main reward for every card we cover.' })
  + sec(banks.map(([b, l]) => `<div class="bank" id="${idOf(b)}"><h2>${esc(b)}</h2><div class="grid">${l.map(c => { const s = show(c); return `<a class="kard" href="/cards/${c.slug}/">${art(c)}<h3>${esc(c.short)}</h3><p>${esc(s.top)}</p><p class="note"><strong>Fee waiver:</strong> ${esc(s.waiver)}</p><span class="more">View details</span></a>`; }).join('')}</div></div>`).join(''), 'tone') });

// ---- category pages ----
for (const k of cats) {
  const lounge = k.slug === 'lounge-access', trav = k.slug === 'travel';
  const cols = lounge ? [['Within India', 'loungeD'], ['Abroad', 'loungeI']] : trav ? [['Forex markup', 'forex'], ['Lounges in India', 'loungeD']] : [['Main reward', 'top'], ['Limit', null]];
  page(`/best/${k.slug}/`, { title: k.title, desc: k.desc, ld: [crumbLd([k.nav, `/best/${k.slug}/`])],
    body: hero({ fan: trio(k.cards), h1: k.h1, lede: esc(k.intro) })
    + sec(`${k.cards.map(c => `<article class="pickrow" id="${c.slug}"><a href="/cards/${c.slug}/" tabindex="-1" aria-hidden="true">${art(c)}</a><div><h2><a href="/cards/${c.slug}/">${esc(c.short)}</a></h2><p>${esc(c.verdict)}</p><p><strong>Get it if:</strong> ${esc(c.good[0][0].toLowerCase() + c.good[0].slice(1))}. <strong>Skip it if:</strong> ${esc(c.skip[0][0].toLowerCase() + c.skip[0].slice(1))}.</p><a class="more" href="/cards/${c.slug}/">Fees, caps and conditions</a></div></article>`).join('')}
<p class="note undertable">The order is our editorial judgement for this use, not a paid ranking. Checked on ${fdate(site.checked)}. To rank by your own spending, <a href="/#ledger">use the calculator</a>.</p>`, 'tone')
    + sec(`${head('Side by side')}<div class="scroll sheet"><table><thead><tr><th>Card</th><th>Annual fee</th>${cols.map(x => `<th>${x[0]}</th>`).join('')}</tr></thead><tbody>${k.cards.map(c => { const s = show(c); return `<tr><td><a href="/cards/${c.slug}/">${esc(c.short)}</a></td><td>${s.fee}</td>${cols.map(([, f]) => `<td>${esc(f ? s[f] : rs(c.rewards[0].cap) || 'None stated')}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`) });
}

// ---- compare ----
const opt = sel => cards.map(c => `<option value="${c.slug}"${c.slug === sel ? ' selected' : ''}>${esc(c.short)}</option>`).join('');
const [A, B] = [by['sbi-cashback'], by['hdfc-millennia']];
page('/compare/', { title: 'Compare Two Credit Cards Side by Side', desc: 'Pick any two Indian credit cards and compare fees, rewards, lounge access, forex markup and yearly value.', data: cards, ld: [crumbLd(['Compare', '/compare/'])],
  body: hero({ fan: `<div class="c" data-art="0">${art(A)}</div><div class="c" data-art="1">${art(B)}</div>`, kind: 'duo', h1: 'Compare two cards', lede: 'Pick any two. The yearly figure uses the monthly spend you enter.' })
  + sec(`<div class="desk">${spendForm}<div class="cmp scroll sheet" data-compare><table><thead><tr><th></th><th><select aria-label="First card">${opt(A.slug)}</select></th><th><select aria-label="Second card">${opt(B.slug)}</select></th></tr></thead><tbody>
<tr><th scope="row">You keep in a year</th>${[A, B].map((c, i) => `<td data-col="${i}" data-field="one" data-one="${c.slug}"><span class="net" data-net></span><br><span class="note">earned <span data-back></span>, fee <span data-fee></span></span></td>`).join('')}</tr>
${[['Annual fee', 'fee'], ['Fee waiver', 'waiver'], ['Main reward', 'top'], ['Point value', 'point'], ['Welcome benefit', 'welcome'], ['Lounges in India', 'loungeD'], ['Lounges abroad', 'loungeI'], ['Forex markup', 'forex'], ['Fuel surcharge', 'fuel'], ['Who can apply', 'elig'], ['More', 'link']].map(([l, f]) => `<tr><th scope="row">${l}</th>${[A, B].map((c, i) => `<td data-col="${i}" data-field="${f}">${f === 'link' ? `<a href="/cards/${c.slug}/">Full page</a>` : esc(show(c)[f])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>${cards.map(c => `<template data-art-for="${c.slug}">${art(c)}</template>`).join('')}`, 'tone') });

// ---- plain pages ----
const plain = (path, title, desc, h1, html, o = {}) => page(path, { title, desc, ...o, body: hero({ h1, note: false }) + sec(`<div class="panel read">${html}</div>`, 'tone') });
plain('/how-we-calculate/', 'How CardBahi Calculates Yearly Card Value', 'The method behind our yearly card estimates: point values, caps, exclusions, fees and what we leave out.', 'How we calculate',
`<p>For each card we turn the bank's reward rules into rupees back per ₹100, then apply them to the monthly figures you enter.</p><h2>What is included</h2><ul><li><strong>Caps.</strong> Once a category reaches its monthly limit, extra spend earns the lower rate or nothing, as the bank's terms say. Quarterly caps are spread evenly over three months.</li><li><strong>Exclusions.</strong> Fuel, bills or other categories count as zero when the bank excludes them.</li><li><strong>The fee.</strong> We add 18% GST and remove the fee if your yearly spend reaches the waiver amount.</li><li><strong>Yearly milestones</strong> on cards where they are a main part of the reward. The card's page says when they are counted.</li></ul>
<h2>What is left out</h2><ul><li>Welcome gifts, because you get them once</li><li>Lounge visits, movie offers, insurance and golf, because their value depends on you</li><li>Interest and late fees: at around 3.75% a month, carrying a balance wipes out any reward</li></ul>
<h2>How points are valued</h2><p>We use a value the bank publishes for a common redemption, and state it on the card's page. Where the bank publishes none, we either say which outside figure we used or do not calculate a total.</p><h2>Known limits</h2><p>Banks round rewards on each transaction and exclude some shops by merchant code. Some spends that earn nothing also do not count towards a fee waiver. Real results will usually be a little lower than the estimate.</p>`);
plain('/about/', 'About CardBahi', 'What CardBahi is, where its credit card figures come from and how it makes money.', 'About CardBahi',
`<p>A <em>bahi</em> is the red cloth ledger that Indian shopkeepers have used for generations to record what came in and what went out. CardBahi does the same for credit cards: rewards on one side, fees on the other, and the balance at the bottom.</p><h2>Where the figures come from</h2><p>Fees, rates and caps come from bank product pages, terms and fee documents, listed at the foot of each card page. News and review sites are used mainly to spot changes. If a card page relies on an outside figure for its estimate, it says so.</p><h2>How the site makes money</h2><p>Some links may pay us a commission when a reader applies for or receives a card. <a href="/affiliate-disclosure/">The disclosure page</a> explains how.</p>${site.operator ? `<p>CardBahi is run by ${esc(site.operator)}.</p>` : ''}`);
plain('/affiliate-disclosure/', 'Affiliate Disclosure | CardBahi', 'How CardBahi earns money from credit card links and how that affects what you read.', 'Affiliate disclosure',
`<p>Some links to banks and card partners on this site may be affiliate links. If you apply or are approved through one, we may receive a payment from the bank or its partner. You do not pay extra for this.</p><p>The calculator on the home page sorts cards by the result of the calculation alone. Whether a card pays us is not an input. The order on our category pages is our own judgement.</p><p>We cover some cards that pay us nothing, including invite-only ones. We do not cover every card in India.</p>`);
plain('/privacy/', 'Privacy | CardBahi', 'What data CardBahi stores: your spend figures stay in your browser.', 'Privacy',
`<p>The monthly spend figures you type are saved only in your own browser, so they are there on your next visit. They are not sent to us. Use "Back to example figures" to clear them.</p><p>We do not ask for your name, phone number, PAN or card details, and there is no application form on this site.</p><p>Fonts load from Google Fonts, so Google receives your IP address when a page opens. Our hosting provider may keep standard access logs. When you follow a link to a bank or partner, that site's privacy policy applies, and an affiliate link may set a cookie to record that you came from here.</p>`);
plain('/terms/', 'Terms of Use | CardBahi', 'Terms for using CardBahi card information and calculator estimates.', 'Terms of use',
`<p>CardBahi gives general information. It is not financial advice, and it does not take your full situation into account.</p><p>Card terms change, sometimes with little notice. If this site and the bank disagree, the bank's current terms apply. Calculator results are estimates, not promises.</p><p>Banks alone decide who is approved, the credit limit and the final fees. Card and bank names belong to their owners and are used here only to identify the products. The card pictures are our own drawings.</p>`);
if (site.email) plain('/contact/', 'Contact | CardBahi', 'Report a wrong figure or contact CardBahi.', 'Contact', `<p>If a fee or rate looks wrong, send the card name and a link to the bank page: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p><p>We cannot check application status or access your card account. For that, contact your bank.</p>`);
page('/404.html', { title: 'Page not found | CardBahi', desc: 'This page does not exist.', noindex: true, body: hero({ h1: 'That page is not here', lede: 'The address may have changed.', cta: '<a class="go" href="/">Go to the home page</a><a class="ghost" href="/cards/">See all cards</a>', note: false }) });

wr('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `<url><loc>${site.url}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
wr('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`${cards.length} cards, ${urls.length} pages. Affiliate links set: ${cards.filter(c => c.isAff).length}/${cards.length}${site.email ? '' : '. No contact email in data/site.json, so no contact page.'}`);
