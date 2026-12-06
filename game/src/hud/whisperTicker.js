// whisperTicker.js — one job: the shelves' whisper line. It changes with
// the story, so a second screenshot never repeats the first.

import { WHISPERS } from '../config.js';
import { state } from '../story/flags.js';

export function currentWhisper() {
  return WHISPERS[state.whisperIndex % WHISPERS.length];
}

export function advanceWhisper() {
  state.whisperIndex = (state.whisperIndex + 1) % WHISPERS.length;
}

export function renderWhisper() {
  const el = document.getElementById('whisper');
  if (!el) return;
  el.textContent = currentWhisper();
}
