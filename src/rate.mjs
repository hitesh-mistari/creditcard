// Turns a card's figures into scores out of 5. Weights: rewards 40, cost 20, ease 20, travel 10, getting it 10.
import { CATS, hisaab } from './calc.js';
const TOTAL = CATS.reduce((t, x) => t + x[2], 0), clamp = v => Math.min(5, Math.max(1, v)), one = v => Math.round(v * 10) / 10;
export const levels = [10000, 20000, 35000, 50000, 75000, 100000];
export const mix = t => Object.fromEntries(CATS.map(([k, , x]) => [k, (x * t) / TOTAL]));
export function rate(c, r) {
  // Rewards: the best yearly return after the fee, at whichever spending level suits the card.
  // No published point value means a cautious 2.
  const best = c.earn ? Math.max(...levels.map(t => (hisaab(c, mix(t)).net / (t * 12)) * 100)) : null;
  const fee = Math.max(c.joiningFee || 0, c.annualFee || 0) * 1.18;
  const cost = fee ? Math.min(4.8, 5 - fee / 1500 + (!c.waiver ? -.5 : c.waiver <= 200000 ? .5 : 0)) : 5;
  const fx = parseFloat(c.forexMarkup) || 0;
  const parts = [
    ['Rewards', best == null ? 2 : clamp(1.5 + best), 40], ['Cost', clamp(cost), 20], ['Ease of use', r.ease, 20],
    ['Travel', clamp((fx === 0 ? 2.5 : fx <= 2 ? 1.5 : .5) + r.lounge), 10], ['Getting it', r.access, 10],
  ].map(([n, v, w]) => [n, one(v), w]);
  return { score: one(parts.reduce((t, p) => t + p[1] * p[2], 0) / 100), parts, best };
}
