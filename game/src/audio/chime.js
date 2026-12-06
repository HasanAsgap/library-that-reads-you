// chime.js — one job: the small brass chime when a puzzle step lands.
// Three sine notes, synthesized — no audio files, no network.

import { ensureAudio } from './whisperAudio.js';
import { state } from '../story/flags.js';

export function playChime() {
  if (state.muted) return;
  const ac = ensureAudio();
  if (!ac) return;
  try {
    const notes = [660, 880, 1320];
    notes.forEach((freq, i) => {
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = ac.createGain();
      const t0 = ac.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + 0.55);
    });
  } catch (e) {
    // Silence is fine.
  }
}
