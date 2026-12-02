// One Pound, One Perfect Banana Cake — make.fun bounty entry
//
// Writes the final banana-cake recipe (exactly 994 characters, no trailing
// newline) to `<output-dir>/entry.txt`. The output directory is taken from
// the first CLI argument, else the MAKEFUN_OUTPUT_DIR environment variable,
// else `/output` (the make.fun program/v1 harness default).
//
// Node 22 stdlib only — no dependencies, no network. Deterministic: every
// run writes byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `Five-Pound Sunday Loaf: heat oven 175°C; butter and line a 2lb loaf tin (23x13cm). Cream 1lb (453g) butter + 1lb (453g) caster sugar 4 min till pale. Beat in 1lb (453g) eggs (~9) one at a time. Fork-mash 1lb (453g) black-skinned bananas, fold in 1 tsp vanilla. Sift in 1lb (453g) self-raising flour + 1 tsp baking powder + pinch of salt; fold till just combined. Bake 60-65 min till deep golden; skewer out with damp crumbs, not wet batter. Cool 15 min in tin, then on a rack. Slice warm: tender custardy crumb, toffee edges, ripe-banana aroma. VARIATIONS: (1) Brown-Butter Pecan: brown the butter, add 100g toasted pecans. (2) Espresso-Choc Chunk: swap 2 tbsp flour for cocoa, add 100g dark choc, 1 tsp instant coffee. TIPS: (1) Moist crumb: black-skinned bananas; their sugars keep the crumb damp for days. (2) Even rise: room-temp butter and eggs; don't open the oven before 50 min or the centre sinks. (3) Banana flavour: mash, don't blend; fork-mashed flecks taste of banana in every bite.`;

const OUTPUT_DIR = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function main(): void {
  // The bounty gate requires 1–1000 characters; fail loudly if the recipe
  // ever drifts out of range instead of submitting a rejected entry.
  if (RECIPE.length < 1 || RECIPE.length > 1000) {
    throw new Error(`RECIPE is ${RECIPE.length} characters; must be 1–1000.`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE, 'utf8');
}

main();
