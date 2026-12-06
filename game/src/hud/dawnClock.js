// dawnClock.js — one job: the countdown to dawn. Five minutes of reading
// time; when it hits zero the library keeps you. Pure formatting + tick.

import { state } from '../story/flags.js';

export function formatDawn(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return 'DAWN IN ' + String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}

export function renderDawnClock() {
  const el = document.getElementById('dawn-clock');
  if (!el) return;
  if (state.ending === 'go') {
    el.textContent = 'DAWN · RETURNED';
    el.classList.add('safe');
    return;
  }
  if (state.ending === 'kept') {
    el.textContent = 'DAWN · TOO LATE';
    el.classList.add('late');
    return;
  }
  el.textContent = formatDawn(state.dawnSeconds);
  el.classList.toggle('urgent', state.dawnSeconds <= 60);
}

// Advance the clock by dt seconds. Returns true the moment dawn arrives.
export function tickDawn(dt) {
  if (!state.started || state.ending || state.shot) return false;
  state.dawnSeconds -= dt;
  if (state.dawnSeconds <= 0) {
    state.dawnSeconds = 0;
    state.ending = 'kept';
    return true;
  }
  return false;
}
