// Entry program for the make.fun bounty boost-x-daily-20261201-0600 (Node 22,
// standard library only). The entry is the four X posts themselves: each one
// quotes a different newest post of @makefunai, posted from @claymorely with
// make.fun and the play code makefun-teal-tuba-linnet in its own words. This
// program only hands their addresses in: it copies POSTS.json from the
// repository root to the output directory and exits 0. Nothing it writes is
// scored; the house reads POSTS.json from the repository and the posts from X.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy POSTS.json from ${source}: ${(error as Error).message}`);
  process.exit(1);
}

if (statSync(target).size === 0) {
  console.error('POSTS.json copied but empty, refusing to finish.');
  process.exit(1);
}

let listed: unknown;
try {
  listed = JSON.parse(readFileSync(target, 'utf8'));
} catch (error) {
  console.error(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  process.exit(1);
}
if (!listed || typeof listed !== 'object' || !Array.isArray((listed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a posts array.');
  process.exit(1);
}
