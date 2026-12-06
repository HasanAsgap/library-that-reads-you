// candleFlicker.js — one job: how much a candle flame is worth right now.
// A pure function of time, so photo mode (fixed t) is deterministic.

export function flickerAt(t, phase) {
  return 0.72 + 0.28 * Math.sin(t * 2.3 + phase) * Math.sin(t * 1.1 + phase * 2);
}
