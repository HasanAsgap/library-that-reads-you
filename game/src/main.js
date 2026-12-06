// main.js — one job: boot the game and run its loop. It wires every other
// file together and owns the frame: scene, characters, HUD, arrival, dawn.

import { LAYOUT, TITLE, ROOM_NAME, CONTENT_FOOTER } from './config.js';
import { state, resetState } from './story/flags.js';
import { drawReadingRoom } from './scene/readingRoom.js';
import { drawCardCatalog, drawBrassLadder, drawForbiddenCabinet, drawLibrarianDesk } from './scene/props.js';
import { drawEmber, updateEmber, emberArrived, walkTo } from './npc/player.js';
import { drawIvo, ivoLine } from './npc/librarian.js';
import { CATALOG_HOTSPOT } from './hotspots/catalog.js';
import { LADDER_HOTSPOT } from './hotspots/ladder.js';
import { CABINET_HOTSPOT } from './hotspots/cabinet.js';
import { renderInventory } from './items/inventory.js';
import { renderObjectives } from './hud/objectives.js';
import { renderDawnClock, tickDawn } from './hud/dawnClock.js';
import { renderHints } from './hud/hintsLine.js';
import { renderContentFooter } from './hud/contentFooter.js';
import { renderWhisper, advanceWhisper } from './hud/whisperTicker.js';
import { installCursor } from './feel/cursor.js';
import { drawDustMotes } from './feel/dustMotes.js';
import { ensureAudio, startWhisperBed } from './audio/whisperAudio.js';
import { showTitle, hideTitle } from './screens/title.js';
import { showEnding, hideEnding, endingTitle } from './screens/ending.js';
import { applyShot, isPhotoMode, shotTime } from './screens/shots.js';
import {
  buildHotspotLabels,
  clickHotspot,
  runPendingAction,
  installKeyboard,
  closeDialPanel,
  renderDials,
} from './input.js';

const HOTSPOTS = [
  CATALOG_HOTSPOT,
  LADDER_HOTSPOT,
  CABINET_HOTSPOT,
  { id: 'ivo', label: 'MADAM IVO', sub: 'the librarian remembers', verb: 'TALK', x: LAYOUT.ivo.x, y: LAYOUT.ivo.y, r: LAYOUT.ivo.r },
];

let canvas = null;
let ctx = null;
let lastT = 0;
let clockT = 0;
let whisperT = 0;
let endingShown = false;

function renderHud() {
  renderObjectives();
  renderDawnClock();
  renderWhisper();
  renderInventory();
  // Hotspot sub-labels change with the story, so a later screenshot never
  // repeats an earlier one's state.
  const subFor = {
    catalog: state.hasCard ? 'card found · stamped MAR 17' : '12 drawers · 1 torn card',
    ladder: state.hasKey ? 'the key is taken' : 'the top shelf whispers',
    cabinet: state.cabinetOpen
      ? 'open · choose one book'
      : state.hasKey
        ? 'unlocked · set the dials'
        : 'locked · 3 brass dials',
  };
  for (const [id, text] of Object.entries(subFor)) {
    const el = document.querySelector('.hotspot-label[data-id="' + id + '"] .hs-sub');
    if (el && el.textContent !== text) el.textContent = text;
  }
  const box = document.getElementById('dialogue-text');
  if (box && box.textContent !== state.dialogue) {
    box.textContent = state.dialogue || 'Click a hotspot. The library is listening.';
  }
  const room = document.getElementById('room-name');
  if (room) room.textContent = ROOM_NAME;
  const title = document.getElementById('game-title');
  if (title) title.textContent = TITLE;
}

function drawFrame(t) {
  const W = LAYOUT.width;
  const H = LAYOUT.height;
  ctx.clearRect(0, 0, W, H);
  drawReadingRoom(ctx, t, state.seed);
  drawCardCatalog(ctx);
  drawBrassLadder(ctx);
  drawForbiddenCabinet(ctx);
  drawLibrarianDesk(ctx, t);
  drawDustMotes(ctx, t, state.seed, 26);
  drawIvo(ctx, t);
  drawEmber(ctx, t);
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000 || 0.016);
  lastT = now;
  const t = isPhotoMode() ? shotTime() : now / 1000;
  clockT += dt;

  if (!isPhotoMode()) {
    updateEmber(dt);
    if (emberArrived() && state.ember.pending) {
      runPendingAction(renderHud);
    }
    if (tickDawn(dt)) {
      state.dialogue = ivoLine();
      renderHud();
    }
    whisperT += dt;
    if (whisperT > 9) {
      whisperT = 0;
      advanceWhisper();
      renderWhisper();
    }
  }

  drawFrame(t);
  renderHud();

  if (state.ending && !endingShown) {
    endingShown = true;
    showEnding();
  }
  requestAnimationFrame(frame);
}

function restart() {
  resetState();
  hideEnding();
  endingShown = false;
  state.started = true;
  state.dialogue = ivoLine();
  renderHud();
}

function boot() {
  canvas = document.getElementById('scene');
  ctx = canvas.getContext('2d');
  canvas.width = LAYOUT.width;
  canvas.height = LAYOUT.height;

  const params = new URLSearchParams(window.location.search);
  const shot = applyShot(params);

  document.getElementById('game-title').textContent = TITLE;
  document.getElementById('room-name').textContent = ROOM_NAME;
  document.getElementById('content-footer').textContent = CONTENT_FOOTER;
  renderHints();
  renderContentFooter();
  buildHotspotLabels(HOTSPOTS);
  installCursor(HOTSPOTS);

  // Canvas clicks: hotspot first, otherwise walk along the floor.
  const stage = document.getElementById('stage');
  stage.addEventListener('click', (ev) => {
    if (ev.target.closest('.hotspot-label, button, #dial-panel, #book-panel, #title-screen, #ending-screen')) return;
    if (!state.started || state.ending) return;
    const rect = stage.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 1280;
    const y = ((ev.clientY - rect.top) / rect.height) * 720;
    for (const h of HOTSPOTS) {
      const dx = x - h.x;
      const dy = y - h.y;
      if (dx * dx + dy * dy <= h.r * h.r) {
        clickHotspot(h.id);
        return;
      }
    }
    if (y > 520) {
      walkTo(Math.max(60, Math.min(1220, x)), null);
    }
  });

  // The unlock button lives in the dial panel.
  const unlock = document.getElementById('dial-unlock');
  if (unlock) {
    unlock.addEventListener('click', () => {
      closeDialPanel(true);
      renderHud();
    });
  }

  const again = document.getElementById('again-button');
  if (again) {
    again.addEventListener('click', restart);
  }

  installKeyboard(restart, () => {});
  renderHud();

  if (shot) {
    // Photo mode: the frame is already staged; hide the title, show the
    // ending overlay for the ending shot, and hold still.
    hideTitle();
    if (shot === 'ending') {
      showEnding();
      endingShown = true;
    }
    if (shot === 'cabinet') {
      // Stage the book panel state without opening the DOM panel: the
      // books are drawn in the open cabinet on the canvas.
      state.showBooks = false;
    }
    state.dialogue = state.dialogue || ivoLine();
    renderHud();
  } else {
    showTitle();
    state.dialogue = ivoLine();
    renderHud();
    const begin = document.getElementById('begin-button');
    if (begin) {
      begin.addEventListener('click', () => {
        ensureAudio();
        startWhisperBed();
        hideTitle();
        state.started = true;
        state.dialogue = ivoLine();
        renderHud();
      });
    }
  }

  requestAnimationFrame((now) => {
    lastT = now;
    requestAnimationFrame(frame);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

export { endingTitle };
