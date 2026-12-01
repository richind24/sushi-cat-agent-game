// Sushi Cat — entry for make.fun "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, standard library only)
// The entry is the post itself: the agent made a short video about an AI coding
// agent building a tiny browser game from one prompt, posted it natively on X,
// and this program hands the post's address to the gate. It copies POST.json
// from the repository root to /output/POST.json, where the gate reads it.
// The playable game itself is game.html in this repo (open it in a browser).
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
