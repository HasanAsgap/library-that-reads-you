// contentFooter.js — one job: the numbered-content footer. Winners state
// their depth in numbers (20 tracks, 126 corners); this line is ours.

import { CONTENT_FOOTER } from '../config.js';

export function renderContentFooter() {
  const el = document.getElementById('content-footer');
  if (!el) return;
  el.textContent = CONTENT_FOOTER;
}
