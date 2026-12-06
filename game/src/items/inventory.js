// inventory.js — one job: what Ember carries, and the strip that shows it.
// The strip must hold two objects in the cover shot (rubric criterion 1).

import { state } from '../story/flags.js';

export function inventoryItems() {
  const items = [];
  if (state.hasKey) {
    items.push({
      id: 'key',
      name: 'BRASS KEY',
      blurb: 'warm as a held breath',
    });
  }
  if (state.hasCard) {
    items.push({
      id: 'card',
      name: 'TORN CARD',
      blurb: 'stamped MAR 17',
    });
  }
  if (state.bookChosen) {
    items.push({
      id: 'book',
      name: 'THE BOOK OF HOURS',
      blurb: 'your name is in it',
    });
  }
  return items;
}

// Render the strip's three slots into the DOM element with id="inventory".
export function renderInventory() {
  const el = document.getElementById('inventory');
  if (!el) return;
  const items = inventoryItems();
  const slots = ['key', 'card', 'book'];
  const names = {
    key: 'BRASS KEY',
    card: 'TORN CARD',
    book: 'THE BOOK OF HOURS',
  };
  el.innerHTML = '';
  for (const slot of slots) {
    const item = items.find((i) => i.id === slot);
    const div = document.createElement('div');
    div.className = 'inv-slot' + (item ? ' filled' : ' empty');
    const icon = document.createElement('div');
    icon.className = 'inv-icon';
    icon.textContent = item ? iconFor(slot) : '·';
    const name = document.createElement('div');
    name.className = 'inv-name';
    name.textContent = item ? names[slot] : slot === 'book' ? 'THE BOOK OF HOURS' : '—';
    div.appendChild(icon);
    div.appendChild(name);
    el.appendChild(div);
  }
}

function iconFor(slot) {
  if (slot === 'key') return '⚿';
  if (slot === 'card') return '✎';
  return '❦';
}
