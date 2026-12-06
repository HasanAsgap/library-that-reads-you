// main.ts — the entrypoint. It copies game/ and screenshots/ from this
// repository to the output directory and writes /output/dossier.json with
// buildDossier from vendor/makefun-game.ts, exactly as the kit describes.
// Standard library only; runs twice and writes the same bytes both times.
//
// FIX (7 Des 2026): the repository directory is resolved from this file's
// own location (import.meta.url), NOT from process.cwd(). The server grader
// runs the program from a working directory that is not the repository root
// (the repo is mounted read-only at /bot), so process.cwd() pointed at a
// directory with no game/ in it and cpSync died with ENOENT -> exit code 1.
// That is exactly what the first submission failed with on the server
// ("execution 1: the program exited with code 1"), while it passed every
// local run because the builder always ran it from the repository root —
// and the local check never executes main.ts at all, so nothing caught it.
// Resolving from import.meta.url makes the program work from any cwd.

import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const repoDir = dirname(fileURLToPath(import.meta.url));

// Fail fast with a readable message (not a raw cpSync stack trace) if the
// repository layout is not what this program expects.
for (const needed of ['game', 'screenshots']) {
  if (!existsSync(join(repoDir, needed))) {
    throw new Error(`main.ts: no ${needed}/ under the repository directory ${repoDir}`);
  }
}

// A clean output directory every run, so the two grader runs agree byte for byte.
// NOTE: /output is a bind mount in the grader container — removing the directory
// itself (rmSync on /output) fails with EBUSY ("Device or resource busy").
// Only ever remove its CONTENTS, never the mount point itself.
// (Applied 7 Des 2026 by coordinator: resubmit 01a24d93 failed server-side with
// exit 1 from exactly this rmSync; reproduced locally on a tmpfs mount point.)
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
