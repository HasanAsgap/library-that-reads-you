// ending.js — one job: the two real endings. "The library lets you go"
// when the book is back before dawn; "the library keeps you" when dawn
// arrives first. Both are shown, never merely claimed.

import { state } from '../story/flags.js';

export function endingTitle() {
  if (state.ending === 'go') return 'THE LIBRARY LETS YOU GO';
  if (state.ending === 'kept') return 'THE LIBRARY KEEPS YOU';
  return '';
}

export function endingBody() {
  if (state.ending === 'go') {
    return (
      'The Book of Hours is back on its shelf before the first light. ' +
      'Madam Ivo stamps your card — RETURNED — and the shelves fall silent. ' +
      'You walk out into the grey morning, and for once the library does not follow.'
    );
  }
  if (state.ending === 'kept') {
    return (
      'Dawn comes through the arched window while the book is still out. ' +
      'The shelves begin to whisper your name, softly, in your own voice. ' +
      'Ember Marlow — night reader, shelf twelve, third from the left.'
    );
  }
  return '';
}

export function showEnding() {
  const el = document.getElementById('ending-screen');
  if (!el) return;
  const title = document.getElementById('ending-title');
  const body = document.getElementById('ending-body');
  if (title) title.textContent = endingTitle();
  if (body) body.textContent = endingBody();
  el.style.display = 'flex';
}

export function hideEnding() {
  const el = document.getElementById('ending-screen');
  if (!el) return;
  el.style.display = 'none';
}
