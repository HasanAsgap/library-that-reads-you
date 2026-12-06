// pageTurn.js — one job: the sound of a page turning. A short burst of
// band-passed noise, synthesized — no audio files, no network.

import { audioContext, ensureAudio } from './whisperAudio.js';
import { state } from '../story/flags.js';

export function playPageTurn() {
  if (state.muted) return;
  const ac = ensureAudio();
  if (!ac) return;
  try {
    const dur = 0.22;
    const buffer = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 0.8;
    const gain = ac.createGain();
    gain.gain.value = 0.12;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  } catch (e) {
    // Silence is fine.
  }
}

export function hasAudio() {
  return audioContext() !== null;
}
