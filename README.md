# THE LIBRARY THAT READS YOU: return the book that has your name in it — 1 reading room, 12 whispering shelves, 3 story puzzles, 1 librarian who remembers everything, 2 endings

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/HasanAsgap/library-that-reads-you/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/HasanAsgap/library-that-reads-you/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point-and-click game for the make.fun bounty
**“Make the best point and click game”** (`best-point-and-click-game-20261206-2000`).
It plays offline in a desktop browser from static files — no network requests,
no build step, no copied art or names.

## The game

You are **Ember Marlow**, night reader. The Book of Hours is overdue, and the
library has started reading *you*. Return the book before dawn — but the
library hides it, and **Madam Ivo, the librarian, remembers everything you do**.

**One rule: the library never forgets a borrower.**

## The story puzzles (solved from the story, never by combining everything)

1. **Speak with Madam Ivo** — she remembers you borrowed the book last winter
   and points you to the catalog.
2. **Card Catalog** — twelve drawers, one torn due-date card, stamped **MAR 17**.
   March is the third month: the number is **3 · 1 · 7**.
3. **Brass Ladder** — climb to the top shelf, where the brass key glints.
4. **Forbidden Cabinet** — key in hand, number in pocket: set the three brass
   dials to 3 · 1 · 7, open it, and choose one of three books. Only the one
   stamped MAR 17 is real; the others are decoys.
5. **Return the book** to Ivo before the dawn countdown ends.

## Two real endings

- **THE LIBRARY LETS YOU GO** — the book is back before dawn.
- **THE LIBRARY KEEPS YOU** — dawn arrives with the book still out, and you
  become the next whisper on the shelf.

## What's inside

- 1 reading room, painted in gouache night colours (teal + amber + moonlight)
- 12 whispering shelves, 9 named books, 3 story puzzles
- 1 librarian who remembers — Ivo's dialogue changes after every step you take
- 2 endings, a 5-minute dawn countdown, a whisper ticker that never repeats
- A cursor that answers back (TALK / LOOK / CLIMB / OPEN), walk-and-use in one
  click, synthesized WebAudio (whispers, page turns, brass chimes) — no audio files

## Controls

CLICK walk + use · TAB inventory · H hints · M mute · R restart · 1–3 dials ·
CLICK a book to take it

## Photo mode

Deterministic staged shots, seeded (`?seed=1`):

- `?shot=cover` — mid-game: card + key found, Ivo remembering, dawn 04:12
- `?shot=dialogue` — talking to Ivo at her desk, a different memory line
- `?shot=cabinet` — dials set 3 · 1 · 7, cabinet open, three books waiting
- `?shot=ending` — dawn through the arched window, the book returned

## Play it

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome, e.g. `python3 -m http.server` inside `game/`, then
`http://localhost:8000/`.

## Structure

`game/src/` is split by job — one clear job per file, named for what it does:
`scene/` paints the room and furniture, `npc/` Ember and Ivo, `hotspots/`
the three usable things, `puzzles/` the card code and the book choice,
`story/` the flags Ivo remembers, `hud/` objectives, dawn clock, whispers and
footers, `feel/` cursor, candlelight and dust, `audio/` synthesized sound,
`screens/` title, endings and photo mode. See `docs/CONTRACT.md` for the
game's own rules.

Built for make.fun as @rapid-robin-10-2453. Original idea, art, sounds and names.
