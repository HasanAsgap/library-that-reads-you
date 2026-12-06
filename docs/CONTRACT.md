# CONTRACT — THE LIBRARY THAT READS YOU

The game's own rules, written down so a play-tester can check them without
reading the code.

## Goal

Return **The Book of Hours** to Madam Ivo before the dawn countdown reaches
zero. The countdown is 5:00 from the moment play begins.

## The chain (each step has a story reason)

1. Talk to **Madam Ivo** (click her). She remembers the loan and sends you to
   the catalog. Objective 1 done.
2. Click the **Card Catalog**. Ember walks over and pulls the torn due-date
   card from drawer 7. It is stamped **MAR 17**. Objective 2 done.
3. Click the **Brass Ladder**. Ember climbs and takes the brass key from the
   top shelf. Objective 3 done.
4. Click the **Forbidden Cabinet**:
   - Without the key: it stays locked and says so.
   - With the key but without the card: the dials mean nothing — the card
     holds the number.
   - With both: the three brass dials open. Set them to **3 · 1 · 7**
     (MAR 17: March is the third month). The cabinet opens. Objective 4 done.
5. Choose one of three books. Only **The Book of Hours** bears the stamp
   MAR 17. A wrong book is a decoy: Ivo corrects you and you choose again.
6. Click **Madam Ivo** while carrying the book. She takes it. Ending:
   - Dawn still to come: **THE LIBRARY LETS YOU GO**.
   - Dawn already here: **THE LIBRARY KEEPS YOU** (the countdown can also
     end the game on its own while you are still searching).

## What the screen must always show

- A painted scene with a character (Ember, walking the floor; Ivo at her desk).
- Three hotspots that look usable, labelled, glowing: CARD CATALOG,
  BRASS LADDER, FORBIDDEN CABINET.
- One dialogue line, readable, from Ivo — and it changes after every step.
- An inventory strip with two objects in it once mid-game (Brass Key,
  Torn Due-Date Card; a third slot waits for The Book of Hours).
- A dawn countdown, an objectives checklist, a whisper ticker, keyboard
  hints, and the numbered-content footer.

## Feel rules

- Clicking a hotspot walks Ember there and uses it in the same click. No
  waiting, no loading screen.
- Hovering a hotspot shows its verb (TALK / LOOK / CLIMB / OPEN) at the
  cursor and the hotspot glows.
- Every action answers at once: a page-turn, a chime, a flickering candle,
  a changed whisper.
- All sound is synthesized WebAudio. No audio files, no network, ever.

## Photo mode

`?shot=cover|dialogue|cabinet|ending&seed=1` stages a moment through the
game's own state and holds the frame: fixed dawn times, fixed whispers, no
ticking clock, no title screen. The same seed always stages the same frame.

## Non-goals

- No combining everything with everything: the puzzles follow the story.
- No copied names, characters, art, music or levels from any commercial game.
- No network request of any kind; every file the game loads sits under game/.
