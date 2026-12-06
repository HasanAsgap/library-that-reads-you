// whisperAudio.js — one job: the room's sound bed. A low sine drone plus
// filtered noise, synthesized with WebAudio — no audio files, no network.
// Everything is created lazily on the first user gesture; headless runs
// (screenshots) never touch it.

let ctx = null;
let started = false;

export function ensureAudio() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) {
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isMuted() {
  return !ctx || ctx.state !== 'running';
}

export function startWhisperBed() {
  const ac = ensureAudio();
  if (!ac || started) return;
  started = true;
  try {
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 55;
    const gain = ac.createGain();
    gain.gain.value = 0.035;
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    const osc2 = ac.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 82.5;
    const gain2 = ac.createGain();
    gain2.gain.value = 0.018;
    osc2.connect(gain2);
    gain2.connect(ac.destination);
    osc2.start();
  } catch (e) {
    // Silence is fine; the game plays without sound.
  }
}

export function audioContext() {
  return ctx;
}
