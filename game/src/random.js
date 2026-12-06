// random.js — one job: a tiny seeded RNG so photo mode is deterministic.
// Mulberry32; seed 1 is the photo-mode seed from shots.json.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A deterministic pick: same seed, same whisper every time.
export function pickSeeded(rng, list) {
  return list[Math.floor(rng() * list.length)];
}
