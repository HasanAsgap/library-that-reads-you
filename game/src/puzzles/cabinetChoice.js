// cabinetChoice.js — one job: the cabinet's final choice. Three books
// sleep inside; only one bears the stamp that matches the torn card
// (MAR 17). A wrong book is a decoy, never a dead end — the player retries.

import { CABINET_BOOKS, CORRECT_BOOK, DIALOGUE } from '../config.js';
import { state } from '../story/flags.js';

export function cabinetBooks() {
  return CABINET_BOOKS;
}

// Returns 'correct' | 'wrong'. A correct pick takes the book.
export function chooseBook(title) {
  const book = CABINET_BOOKS.find((b) => b.title === title);
  if (!book) return 'wrong';
  if (book.correct) {
    state.bookChosen = true;
    state.showBooks = false;
    state.dialogue = DIALOGUE.bookChosen;
    return 'correct';
  }
  state.dialogue = DIALOGUE.ivoWrongBook;
  return 'wrong';
}

export function correctBookTitle() {
  return CORRECT_BOOK;
}
