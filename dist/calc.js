// Shared by the build and the browser, so page text and calculator always agree.
export const CATS = [
  ['amazon', 'Amazon', 4000],
  ['flipkart', 'Flipkart', 2000],
  ['online', 'Other online shopping', 3000],
  ['food', 'Swiggy, Zomato, dining', 4000],
  ['grocery', 'Groceries', 6000],
  ['bills', 'Electricity, phone, gas', 4000],
  ['fuel', 'Fuel', 3000],
  ['travel', 'Flights, trains, hotels', 3000],
  ['other', 'Everything else', 6000],
];
export const GST = 0.18;

// earn: { rules:[{cats,rate,cap,over}], base, zero, totalCap, milestones:[[yearly spend, rupees]] }
// rate = rupees back per 100 spent. Caps are rupees of value per month.
export function hisaab(card, spend) {
  const e = card.earn;
  if (!e) return null;
  const zero = new Set(e.zero || []);
  const used = new Set();
  let month = 0;
  const ruled = new Set((e.rules || []).flatMap(r => r.cats));
  let base = 0;
  for (const [c] of CATS) if (!ruled.has(c) && !zero.has(c)) base += ((spend[c] || 0) * (e.base || 0)) / 100;
  for (const r of e.rules || []) {
    const cap = r.capOfBase != null ? r.capOfBase * base : r.cap; // Airtel Axis caps bills by base cashback
    let s = 0;
    for (const c of r.cats) if (!used.has(c)) { used.add(c); s += spend[c] || 0; }
    let v = (s * r.rate) / 100;
    if (cap != null && v > cap) {
      const spare = s - (cap * 100) / r.rate;
      v = cap + (spare * (r.over || 0)) / 100;
    }
    month += v;
  }
  month += base;
  if (e.totalCap != null) month = Math.min(month, e.totalCap);
  const yearSpend = CATS.reduce((t, [c]) => t + (spend[c] || 0), 0) * 12;
  const waived = card.waiver != null && yearSpend >= card.waiver;
  const fee = waived ? 0 : Math.round((card.annualFee || 0) * (1 + GST));
  const bonus = (e.milestones || []).reduce((t, [at, v]) => t + (yearSpend >= at ? v : 0), 0);
  const back = Math.round(month * 12 + bonus);
  return { back, fee, waived, net: back - fee, yearSpend };
}
export const defaults = () => Object.fromEntries(CATS.map(([k, , v]) => [k, v]));
export const inr = n => (n < 0 ? '−₹' : '₹') + Math.abs(Math.round(n)).toLocaleString('en-IN');
