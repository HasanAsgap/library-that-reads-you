// dustMotes.js — one job: moonlit dust drifting through the window shaft.
// Positions come from the seeded RNG, so every screenshot agrees with the
// last about where the dust is.

import { mulberry32 } from '../random.js';

export function drawDustMotes(ctx, t, seed, count) {
  const rng = mulberry32(seed + 31);
  const n = count || 26;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const bx = 540 + rng() * 220;
    const by = 280 + rng() * 330;
    const drift = Math.sin(t * 0.4 + i * 1.7) * 9;
    const fall = (t * 6 + i * 37) % 340;
    const x = bx + drift;
    const y = 280 + ((by - 280 + fall) % 340);
    const a = 0.10 + 0.22 * Math.abs(Math.sin(t * 0.7 + i));
    ctx.fillStyle = 'rgba(232,217,176,' + a.toFixed(2) + ')';
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
