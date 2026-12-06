// title.js — one job: the title overlay. It states the concept, the one
// rule, and the stakes before the first click — then gets out of the way.

import { CONTENT_FOOTER, SUBTITLE, TITLE } from '../config.js';

export function showTitle() {
  const el = document.getElementById('title-screen');
  if (!el) return;
  el.style.display = 'flex';
}

export function hideTitle() {
  const el = document.getElementById('title-screen');
  if (!el) return;
  el.style.display = 'none';
}

export function titleText() {
  return TITLE + ' — ' + SUBTITLE;
}

export function titleFooter() {
  return CONTENT_FOOTER;
}
