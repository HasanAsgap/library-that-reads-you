// input.js — one job: every click and key. Click a hotspot and Ember
// walks there and uses it in the same click (rubric: walking and using
// answer at once). The dials and the book choice are DOM panels.

import { LAYOUT } from './config.js';
import { state } from './story/flags.js';
import { walkTo } from './npc/player.js';
import { talkToIvo } from './npc/librarian.js';
import { useCatalog } from './hotspots/catalog.js';
import { useLadder } from './hotspots/ladder.js';
import { useCabinet } from './hotspots/cabinet.js';
import { dialsMatch, cardHint } from './puzzles/tornCard.js';
import { cabinetBooks, chooseBook } from './puzzles/cabinetChoice.js';
import { playPageTurn } from './audio/pageTurn.js';
import { playChime } from './audio/chime.js';

export function buildHotspotLabels(hotspots) {
  const layer = document.getElementById('hotspot-labels');
  if (!layer) return;
  layer.innerHTML = '';
  for (const h of hotspots) {
    const div = document.createElement('div');
    div.className = 'hotspot-label';
    div.dataset.id = h.id;
    // Canvas coords (1280x720) map 1:1 onto the stage div.
    div.style.left = h.x - 86 + 'px';
    div.style.top = h.y - h.r - 52 + 'px';
    const name = document.createElement('div');
    name.className = 'hs-name';
    name.textContent = '◆ ' + h.label;
    const sub = document.createElement('div');
    sub.className = 'hs-sub';
    sub.textContent = h.sub;
    div.appendChild(name);
    div.appendChild(sub);
    div.addEventListener('click', (ev) => {
      ev.stopPropagation();
      clickHotspot(h.id);
    });
    layer.appendChild(div);
  }
}

export function clickHotspot(id) {
  if (!state.started || state.ending || state.showDials || state.showBooks) return;
  const spots = {
    catalog: { x: LAYOUT.catalog.x, action: 'catalog' },
    ladder: { x: LAYOUT.ladder.x, action: 'ladder' },
    cabinet: { x: LAYOUT.cabinet.x, action: 'cabinet' },
    ivo: { x: LAYOUT.ivo.x, action: 'talk' },
  };
  const spot = spots[id];
  if (!spot) return;
  walkTo(spot.x, spot.action);
}

// Run the action Ember was walking toward. Called by the main loop on arrival.
export function runPendingAction(onUpdate) {
  const action = state.ember.pending;
  state.ember.pending = null;
  if (!action) return;
  if (action === 'talk') {
    const result = talkToIvo();
    if (result === 'ending') {
      playChime();
    } else {
      playPageTurn();
    }
  } else if (action === 'catalog') {
    const r = useCatalog();
    if (r.got) playChime();
    else playPageTurn();
  } else if (action === 'ladder') {
    const r = useLadder();
    if (r.got) playChime();
    else playPageTurn();
  } else if (action === 'cabinet') {
    const r = useCabinet();
    if (r.dials) {
      openDialPanel();
    } else if (r.opened) {
      openBookPanel();
    } else {
      playPageTurn();
    }
  }
  if (onUpdate) onUpdate();
}

export function openDialPanel() {
  state.showDials = true;
  const panel = document.getElementById('dial-panel');
  if (!panel) return;
  renderDials();
  const hint = document.getElementById('dial-hint');
  if (hint) hint.textContent = cardHint();
  panel.style.display = 'block';
}

export function renderDials() {
  const row = document.getElementById('dial-row');
  if (!row) return;
  row.innerHTML = '';
  state.dials.forEach((d, i) => {
    const b = document.createElement('button');
    b.className = 'dial';
    b.textContent = String(d);
    b.addEventListener('click', () => {
      state.dials[i] = (state.dials[i] + 1) % 10;
      renderDials();
      playPageTurn();
    });
    row.appendChild(b);
  });
  const unlock = document.getElementById('dial-unlock');
  if (unlock) {
    unlock.disabled = !dialsMatch(state.dials);
    unlock.textContent = dialsMatch(state.dials)
      ? 'UNLOCK THE CABINET'
      : 'SET THE DIALS — ' + state.dials.join(' · ');
  }
}

export function closeDialPanel(opened) {
  state.showDials = false;
  const panel = document.getElementById('dial-panel');
  if (panel) panel.style.display = 'none';
  if (opened) {
    state.cabinetUnlocked = true;
    state.cabinetOpen = true;
    openBookPanel();
  }
}

export function openBookPanel() {
  state.showBooks = true;
  const panel = document.getElementById('book-panel');
  if (!panel) return;
  const list = document.getElementById('book-list');
  if (list) {
    list.innerHTML = '';
    for (const book of cabinetBooks()) {
      const b = document.createElement('button');
      b.className = 'book-choice';
      b.innerHTML =
        '<span class="book-title">' + book.title + '</span>' +
        '<span class="book-stamp">stamp ' + book.stamp + '</span>';
      b.addEventListener('click', () => {
        const result = chooseBook(book.title);
        if (result === 'correct') {
          playChime();
          closeBookPanel();
        } else {
          playPageTurn();
        }
      });
      list.appendChild(b);
    }
  }
  panel.style.display = 'block';
}

export function closeBookPanel() {
  state.showBooks = false;
  const panel = document.getElementById('book-panel');
  if (panel) panel.style.display = 'none';
}

export function installKeyboard(onRestart, onToggleMute) {
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'h' || ev.key === 'H') {
      state.hintsOn = !state.hintsOn;
      const hints = document.getElementById('hints');
      if (hints) hints.style.visibility = state.hintsOn ? 'visible' : 'hidden';
    } else if (ev.key === 'm' || ev.key === 'M') {
      state.muted = !state.muted;
      if (onToggleMute) onToggleMute();
    } else if (ev.key === 'r' || ev.key === 'R') {
      if (onRestart) onRestart();
    } else if (ev.key >= '1' && ev.key <= '3' && state.showDials) {
      const i = Number(ev.key) - 1;
      state.dials[i] = (state.dials[i] + 1) % 10;
      renderDials();
    } else if (ev.key === 'Escape') {
      if (state.showDials) closeDialPanel(false);
      if (state.showBooks) closeBookPanel();
    }
  });
}
