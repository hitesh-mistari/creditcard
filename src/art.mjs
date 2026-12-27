// Original drawings: gradient cards and flat icons. No bank logos or real card designs.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
let n = 0;

const hsl = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2;
  if (!d) return [0, 0, l];
  const h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
};
// Two glows and a near-black base, all taken from the card's own colour.
const glows = hex => {
  const [h, s] = hsl(hex);
  if (s < .2) return ['hsl(215 18% 72%)', 'hsl(225 12% 42%)', 'hsl(225 14% 9%)'];
  const h2 = h > 330 ? h + 38 : h < 75 ? h - 32 : h > 150 && h < 200 ? h + 78 : h + 52;
  const l1 = h > 35 && h < 200 ? 43 : 58; // greens, golds and cyans are light already; white text sits on them
  return [`hsl(${h | 0} 76% ${l1}%)`, `hsl(${(h2 + 360) % 360 | 0} 78% 50%)`, `hsl(${h | 0} 42% 8%)`];
};
// Where the light sits: [cx, cy, rx, ry] for each glow, in a 320 x 202 card.
const spots = [
  [[118, -14, 196, 132], [300, 96, 150, 176]],
  [[218, -10, 196, 136], [24, 226, 160, 108]],
  [[34, 2, 190, 140], [290, 186, 176, 156]],
];
const wrap = (t, max) => t.split(' ').reduce((l, w) => { const j = (l.at(-1) + ' ' + w).trim(); j.length > max && l.at(-1) ? l.push(w) : l[l.length - 1] = j; return l; }, ['']);
const chip = (x, y) => `<g transform="translate(${x} ${y})" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".75" stroke-width="1.3"><rect width="36" height="28" rx="5"/><path d="M0 9.5h12v9H0M36 9.5H24v9h12M12 0v28M24 0v28" fill="none"/></g>`;
const waves = `<g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M21 27q3 5 0 10M27 24q5 8 0 16M33 21q7 11 0 22"/></g>`;

// fields: up to two [label, value] pairs along the bottom edge
export function drawCard({ color, colors, spot = 0, title = '', corner = '', fields = [], label, bare }) {
  const id = 'c' + n++, [g1, g2, base] = colors || glows(color), S = spots[spot % 3];
  const lines = wrap(title, 19), F = 'font-family="Google Sans Flex,system-ui,sans-serif" fill="#fff"';
  const glow = (k, c) => `<radialGradient id="${id}${k}"><stop stop-color="${c}"/><stop offset=".35" stop-color="${c}" stop-opacity=".86"/><stop offset=".68" stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  return `<svg class="art" viewBox="0 0 320 202" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><defs>${glow('a', g1)}${glow('b', g2)}<clipPath id="${id}k"><rect width="320" height="202" rx="16"/></clipPath></defs><g clip-path="url(#${id}k)"><rect width="320" height="202" fill="${base}"/>${S.map(([x, y, a, b], i) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${id}${i ? 'b' : 'a'})"/>`).join('')}<rect x=".6" y=".6" width="318.8" height="200.8" rx="15.4" fill="none" stroke="#fff" stroke-opacity=".2"/></g>${bare ? `<g transform="translate(-24 -20) scale(2.4)">${chip(20, 38)}</g>` : `${waves}<text x="299" y="38" text-anchor="end" ${F} font-weight="700" font-size="15">${esc(corner)}</text>${lines.map((l, i) => `<text x="20" y="${122 - (lines.length - 1 - i) * 27}" ${F} font-weight="600" font-size="23" letter-spacing=".2">${esc(l)}</text>`).join('')}${fields.map(([a, b], i) => `<text x="${20 + i * 122}" y="155" ${F} font-size="10.5" fill-opacity=".85">${esc(a)}</text><text x="${20 + i * 122}" y="173" ${F} font-weight="600" font-size="13.5">${esc(b)}</text>`).join('')}${chip(264, 154)}`}</svg>`;
}

const svg = s => `<svg class="ico" viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const coin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f5a623"/><circle cx="${x}" cy="${y}" r="${r * .76}" fill="#ffd05c"/><path transform="translate(${x} ${y}) scale(${r / 10})" d="M-3.4-4.6h6.8M-3.4-1.6h6.8M-3.4-4.6h1.6c4.2 0 4.2 5.6 0 5.6h-1.6L2 5.2" fill="none" stroke="#b86a00" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>`;
export const icons = {
  cashback: svg(`${coin(31, 13, 10)}<path d="M52 33c5 0 5-7 2-7" fill="none" stroke="#e2588f" stroke-width="2.6" stroke-linecap="round"/><path d="M19 48h8v10h-7zM40 48h8l-1 10h-7z" fill="#d94c85"/><path d="M12 25l1-8 9 5z" fill="#d94c85"/><path d="M32 22c13 0 21 7 21 16S45 54 32 54c-9 0-15-3-18-8l-6-2c-2-1-3-9 0-10l4-1c3-7 10-11 20-11z" fill="#f583ae"/><path d="M32 54c13 0 21-7 21-16 0-2 0-3-1-5-1 10-10 14-22 14-7 0-12-1-16-1 3 5 9 8 18 8z" fill="#e2689a"/><circle cx="18.500" cy="34" r="2" fill="#4a1f33"/><path d="M26 26.500q7-2 13 0" fill="none" stroke="#c93f77" stroke-width="2.600" stroke-linecap="round"/>`),
  'online-shopping': svg(`<path d="M36 25v-5a8 8 0 0 1 16 0v5" fill="none" stroke="#e08a00" stroke-width="3"/><path d="M31 24h26l3 32H31z" fill="#ffc542"/><path d="M50 24h7l3 32h-8z" fill="#f5a623"/><path d="M15 27v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#2448b8" stroke-width="3.200"/><path d="M8 25h34l3 34H5z" fill="#4f7bff"/><path d="M35 25h7l3 34h-8z" fill="#3560e6"/><path d="M17 38a8 8 0 0 0 16 0" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/><circle cx="15" cy="31" r="1.800" fill="#16308a"/><circle cx="35" cy="31" r="1.800" fill="#16308a"/>`),
  travel: svg(`<path d="M20 25v-6a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v6" fill="none" stroke="#7a4a20" stroke-width="3.200"/><rect x="6" y="24" width="45" height="33" rx="6" fill="#ff8a4c"/><path d="M45 24a6 6 0 0 1 6 6v21a6 6 0 0 1-6 6h-5V24z" fill="#ec6d2c"/><path d="M14 24h5v33h-5zM36 24h5v33h-5z" fill="#ffd05c"/><circle cx="27.500" cy="40" r="5" fill="#fff"/><path d="M27.500 37v6M24.500 40h6" stroke="#ec6d2c" stroke-width="1.800"/><path d="M14 57h6v3h-6zM37 57h6v3h-6z" fill="#5c3a1c"/><path d="M61 5c2 2 0 5-2 7l-4 4 2 13-3 2-5-11-5 4 0 5-2 2-3-6-6-3 2-2h5l4-5-11-5 2-3 13 2 5-4c2-2 6-3 8 0z" fill="#3f6df6"/>`),
  fuel: svg(`<path d="M42 30h4a4 4 0 0 1 4 4v13a4.500 4.500 0 0 0 9 0V24l-8-9" fill="none" stroke="#37415c" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 22h8v8h-4a4 4 0 0 1-4-4z" fill="#ffc542"/><path d="M10 12a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v46H10z" fill="#f0525f"/><path d="M34 6h2a6 6 0 0 1 6 6v46h-8z" fill="#d43b4a"/><rect x="15" y="12" width="22" height="13" rx="2.500" fill="#dff0ff"/><path d="M15 21l8-9h6L16.500 25A2.500 2.500 0 0 1 15 22.500z" fill="#fff"/><path d="M26 31c5 6 7 9 7 12.500a7 7 0 0 1-14 0C19 40 21 37 26 31z" fill="#ffd05c"/><path d="M6 56h40v4H6z" fill="#37415c"/>`),
  'lounge-access': svg(`<path d="M52 20v38" stroke="#37415c" stroke-width="2.800"/><path d="M46 58h13" stroke="#37415c" stroke-width="3.200" stroke-linecap="round"/><path d="M47 6h10l5 15H42z" fill="#ffc542"/><path d="M54 6h3l5 15h-6z" fill="#f5a623"/><path d="M11 28a9 9 0 0 1 9-9h12a9 9 0 0 1 9 9v16H11z" fill="#8f7bff"/><path d="M14 40h24v9H14z" fill="#b5a7ff"/><path d="M4 36a5 5 0 0 1 10 0v9h24v-9a5 5 0 0 1 10 0v14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#6a53ec"/><path d="M10 54h4v5h-4zM38 54h4v5h-4z" fill="#37415c"/><path d="M20 27h12" stroke="#6a53ec" stroke-width="2.400" stroke-linecap="round"/>`),
  'lifetime-free': svg(`<g transform="rotate(-20 30 24)"><rect x="9" y="11" width="42" height="27" rx="4" fill="#ffc542"/><path d="M9 17h42v6H9z" fill="#3a3f52"/></g><rect x="5" y="25" width="47" height="32" rx="5" fill="#59a5ff"/><path d="M5 32h47v6H5z" fill="#2f6fe0"/><rect x="11" y="44" width="14" height="4" rx="2" fill="#fff"/><rect x="11" y="50" width="8" height="3" rx="1.500" fill="#cfe4ff"/><circle cx="48" cy="48" r="12.500" fill="#fff"/><circle cx="48" cy="48" r="10.500" fill="#22a565"/><path d="M43 48.500l3.500 3.500 7-7.500" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
};
