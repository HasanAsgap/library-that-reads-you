// readingRoom.js — one job: paint the room itself. Gouache night palette:
// dark teal walls, amber candlelight, cream paper, moonlit arched window as
// the focal point. Everything here is drawn, nothing is an image file.

import { LAYOUT, BOOKS_NAMED } from '../config.js';
import { mulberry32 } from '../random.js';

const WALL = '#17323a';
const WALL_LOW = '#0e2229';
const WOOD = '#5a3d24';
const WOOD_DARK = '#3c2716';
const PAPER = '#e8d9b0';
const AMBER = '#f2b04e';
const MOON = '#cfe4ef';

// Deterministic shelf books: same seed, same spines every run.
function bookSpines(rng, x, y, w, h, count) {
  const palette = ['#7a3b2e', '#2e5d4b', '#31456b', '#8a6d2f', '#5b2a4a', '#946b2d'];
  let cx = x;
  for (let i = 0; i < count; i++) {
    const bw = 8 + rng() * 10;
    const bh = h * (0.72 + rng() * 0.28);
    const c = palette[Math.floor(rng() * palette.length)];
    ctxFill(cx, y + h - bh, bw, bh, c);
    ctxFill(cx + 1, y + h - bh + 3, bw - 2, 2, 'rgba(232,217,176,0.55)');
    cx += bw + 1;
    if (cx > x + w - 10) break;
  }
}

let _ctx = null;
function ctxFill(x, y, w, h, color) {
  _ctx.fillStyle = color;
  _ctx.fillRect(x, y, w, h);
}

function shelfRow(ctx, x, y, w, shelfH) {
  ctx.fillStyle = WOOD;
  ctx.fillRect(x, y, w, 8);
  ctx.fillStyle = WOOD_DARK;
  ctx.fillRect(x, y + 8, w, 3);
}

export function drawReadingRoom(ctx, t, seed) {
  _ctx = ctx;
  const W = LAYOUT.width;
  const H = LAYOUT.height;
  const rng = mulberry32(seed);

  // Wall gradient, teal dark at the edges, warm near the candles.
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, WALL);
  wall.addColorStop(0.62, '#1d3d46');
  wall.addColorStop(1, WALL_LOW);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Wainscot line.
  ctx.fillStyle = WOOD_DARK;
  ctx.fillRect(0, 512, W, 10);

  // Wooden floor with plank lines and a worn rug.
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(0, 522, W, H - 522);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let y = 540; y < H; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // Rug: deep red with a gold border, centre of the floor.
  ctx.fillStyle = '#6e2f28';
  ctx.beginPath();
  ctx.ellipse(640, 648, 330, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 648, 306, 44, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(201,162,74,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(640, 648, 240, 32, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Arched moonlit window — the focal point.
  const win = LAYOUT.window;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(win.x, win.y + win.h);
  ctx.lineTo(win.x, win.y + 60);
  ctx.arc(win.x + win.w / 2, win.y + 60, win.w / 2, Math.PI, 0);
  ctx.lineTo(win.x + win.w, win.y + win.h);
  ctx.closePath();
  const sky = ctx.createLinearGradient(0, win.y, 0, win.y + win.h);
  sky.addColorStop(0, '#0d2733');
  sky.addColorStop(1, '#274b5e');
  ctx.fillStyle = sky;
  ctx.fill();
  ctx.clip();
  // Moon + glow.
  const mg = ctx.createRadialGradient(640, 130, 6, 640, 130, 90);
  mg.addColorStop(0, 'rgba(240,244,220,0.95)');
  mg.addColorStop(0.25, 'rgba(207,228,239,0.55)');
  mg.addColorStop(1, 'rgba(207,228,239,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(win.x - 20, win.y - 20, win.w + 40, win.h + 40);
  ctx.fillStyle = '#f2f4dc';
  ctx.beginPath();
  ctx.arc(640, 130, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(180,190,170,0.5)';
  ctx.beginPath();
  ctx.arc(632, 124, 6, 0, Math.PI * 2);
  ctx.arc(648, 138, 4, 0, Math.PI * 2);
  ctx.fill();
  // Stars.
  ctx.fillStyle = 'rgba(230,240,250,0.9)';
  const starRng = mulberry32(seed + 7);
  for (let i = 0; i < 26; i++) {
    const sx = win.x + 12 + starRng() * (win.w - 24);
    const sy = win.y + 12 + starRng() * (win.h - 60);
    ctx.fillRect(sx, sy, 2, 2);
  }
  // Moonlight shaft on the floor.
  const shaft = ctx.createLinearGradient(560, 270, 700, 640);
  shaft.addColorStop(0, 'rgba(207,228,239,0.20)');
  shaft.addColorStop(1, 'rgba(207,228,239,0.02)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(560, 268);
  ctx.lineTo(720, 268);
  ctx.lineTo(800, 640);
  ctx.lineTo(500, 640);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Window frame + mullions.
  ctx.strokeStyle = '#2c1c10';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(win.x, win.y + win.h);
  ctx.lineTo(win.x, win.y + 60);
  ctx.arc(win.x + win.w / 2, win.y + 60, win.w / 2, Math.PI, 0);
  ctx.lineTo(win.x + win.w, win.y + win.h);
  ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(win.x + win.w / 2, win.y);
  ctx.lineTo(win.x + win.w / 2, win.y + win.h);
  ctx.moveTo(win.x, win.y + 130);
  ctx.lineTo(win.x + win.w, win.y + 130);
  ctx.stroke();

  // Twelve whispering shelves: six left, six right, each with named spines.
  drawShelfWall(ctx, rng, 36, 70, 252, 'left');
  drawShelfWall(ctx, rng, 992, 70, 252, 'right');

  // Candle glow pools (flicker is a pure function of t).
  candleGlow(ctx, 300, 470, t);
  candleGlow(ctx, 980, 470, t);

  // Shelf labels — the room's named places.
  ctx.fillStyle = 'rgba(232,217,176,0.6)';
  ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('DO NOT RESHELVE AFTER MIDNIGHT', 640, 700);
}

function drawShelfWall(ctx, rng, x, y, w, side) {
  ctx.fillStyle = WOOD_DARK;
  ctx.fillRect(x - 8, y - 8, w + 16, 452);
  const rows = [0, 74, 148, 222, 296, 370];
  for (const dy of rows) {
    bookSpines(rng, x, y + dy, w, 62, 14);
    shelfRow(ctx, x, y + dy + 62, w, 8);
  }
  // A brass plaque naming the wall.
  ctx.fillStyle = '#8a6d2f';
  ctx.fillRect(x + w / 2 - 46, y + 440, 92, 16);
  ctx.fillStyle = '#241a10';
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(side === 'left' ? 'SHELVES 1–6' : 'SHELVES 7–12', x + w / 2, y + 452);
}

function candleGlow(ctx, x, y, t) {
  const flicker = 0.75 + 0.25 * Math.sin(t * 2.1 + x);
  const g = ctx.createRadialGradient(x, y, 4, x, y, 90 * flicker);
  g.addColorStop(0, 'rgba(242,176,78,0.35)');
  g.addColorStop(1, 'rgba(242,176,78,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 100, y - 100, 200, 200);
}

export function drawBookSpineLabel(ctx, x, y, title) {
  ctx.fillStyle = PAPER;
  ctx.font = 'italic 11px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, x, y);
}
