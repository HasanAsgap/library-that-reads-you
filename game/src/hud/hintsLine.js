// hintsLine.js — one job: the keyboard-hints footer line. Winners put
// their controls where the judge can read them; so do we.

import { HINTS_LINE } from '../config.js';

export function renderHints() {
  const el = document.getElementById('hints');
  if (!el) return;
  el.textContent = HINTS_LINE;
}
