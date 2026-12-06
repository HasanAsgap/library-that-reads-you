// config.js — every named thing in THE LIBRARY THAT READS YOU.
// One job: the constants the rest of the game reads. No DOM, no drawing here.

export const TITLE = 'THE LIBRARY THAT READS YOU';
export const SUBTITLE = 'return the book that has your name in it';
export const ROOM_NAME = 'THE READING ROOM · MIDNIGHT';
export const DAWN_SECONDS = 300; // five minutes of reading time before dawn

// The dial code is a story fact, not a guess: the torn card is stamped
// "MAR 17" — March is the third month, so the brass dials read 3 · 1 · 7.
export const DIAL_CODE = [3, 1, 7];
export const CARD_STAMP = 'MAR 17';
export const CORRECT_BOOK = 'The Book of Hours';

export const BOOKS_NAMED = [
  'The Book of Hours',
  'A Tide Table for Ghosts',
  "The Cartographer's Regret",
  'A Field Guide to Forgetting',
  "The Lighthouse Keeper's Almanac",
  'Letters Never Sent North',
  "The Beekeeper's Atlas",
  'A Grammar of Rain',
  'The Seamstress of Stars',
];

export const CABINET_BOOKS = [
  { title: 'The Book of Hours', stamp: 'MAR 17', correct: true },
  { title: 'A Tide Table for Ghosts', stamp: 'MAR 09', correct: false },
  { title: "The Cartographer's Regret", stamp: 'MAR 23', correct: false },
];

export const DIALOGUE = {
  ivoIntro:
    'MADAM IVO: "You borrowed it last winter, child. The library never forgets a borrower."',
  ivoAfterTalk:
    'MADAM IVO: "The catalog keeps what the shelves forget. Twelve drawers — one torn card."',
  ivoAfterCard:
    'MADAM IVO: "Ah — the torn card. March the third, one, seven. The cabinet keeps count, child."',
  ivoAfterKey:
    'MADAM IVO: "The ladder creaks for you now. It remembers your weight, Ember."',
  ivoCabinet:
    'MADAM IVO: "Three books sleep in the cabinet. Only one bears the stamp of March 17."',
  ivoWrongBook:
    'MADAM IVO: "That one is a decoy, child. The stamp never lies. Choose again."',
  ivoEndingGo:
    'MADAM IVO: "The Book of Hours, returned before dawn. The library lets you go — this time."',
  ivoEndingKept:
    'MADAM IVO: "Dawn came, and the book stayed out. The library keeps you now."',
  catalogFound:
    'EMBER: "A torn due-date card — stamped MAR 17. March… the third month. 3 · 1 · 7."',
  catalogLocked:
    'EMBER: "Twelve drawers. One of them is torn open — something glints inside."',
  ladderTaken:
    'EMBER: "The brass key, warm as a held breath. The top shelf whispered my name."',
  ladderEmpty:
    'EMBER: "The ladder sways. Something small and brass glints on the top shelf."',
  cabinetLockedNoKey:
    'EMBER: "Locked. Three brass dials, cold as river stones. I need the key first."',
  cabinetLockedNoCard:
    'EMBER: "Unlocked — but the dials mean nothing without the number. The card must hold it."',
  cabinetOpened:
    'EMBER: "3 · 1 · 7 — the cabinet sighs open. Three books. One stamp matches the card."',
  bookChosen:
    'EMBER: "The Book of Hours — stamp MAR 17, the same as the card. This is the one."',
};

export const WHISPERS = [
  "the shelves whisper: '…she never returned it…'",
  "the shelves whisper: '…the book has your name in it…'",
  "the shelves whisper: '…March the third, one, seven…'",
  "the shelves whisper: '…the library remembers every borrower…'",
  "the shelves whisper: '…do not trust the tide table…'",
];

export const OBJECTIVES = [
  { id: 'talk', label: 'Speak with Madam Ivo' },
  { id: 'card', label: 'Find the torn due-date card' },
  { id: 'key', label: 'Take the brass key' },
  { id: 'cabinet', label: 'Open the forbidden cabinet' },
];

export const CONTENT_FOOTER =
  '1 READING ROOM · 12 WHISPERING SHELVES · 3 STORY PUZZLES · 1 LIBRARIAN WHO REMEMBERS · 2 ENDINGS · 9 NAMED BOOKS';

export const HINTS_LINE =
  'CLICK walk + use · TAB inventory · H hints · M mute · R restart · 1–3 dials · CLICK a book to take it';

// Canvas layout (logical 1280 x 720). Hotspots are circles in canvas space;
// their DOM labels sit above them.
export const LAYOUT = {
  width: 1280,
  height: 720,
  floorY: 618,
  window: { x: 520, y: 58, w: 240, h: 210 },
  catalog: { x: 196, y: 356, r: 74 },
  ladder: { x: 838, y: 330, r: 78 },
  cabinet: { x: 1092, y: 420, r: 80 },
  ivo: { x: 412, y: 470, r: 66 },
  emberStart: { x: 640, y: 618 },
};
