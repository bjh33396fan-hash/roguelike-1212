// EMBERLINE — burn your hand to feed the fire. A roguelike
// deckbuilder aboard the last ember train: 4 conductors, 380 cards,
// 104 foes, 168 relics, 108 chained events, 96 potions, 15 floors,
// 3 acts, 6 bosses. The ash took the sun a century
// ago; Ash starts hot with Ember, Mara of the Night Mail is thorned and
// card-hungry, Wren of the Signal Tower keeps her Block between turns,
// Ivo of the Glass Furnace refracts his first burn into a drawn card —
// all four climb to break the station that eats trains.
// Hook: every card in hand can be played, or burned in the furnace
// for +1 energy and +1 Ember. Four archetype chains plus each
// conductor's own, a live chain bar, CHAIN LIVE hand glow, a deck-build
// chart and reward fit tags. A full story arc — four conductor arcs,
// a boss foreshadowed from departure, a predecessor revealed at floor
// 15, seventeen chained choices echoed in the ending — plus an
// eight-beat first-ride tutorial, save-and-resume, Ascension 1-20
// (the full stacking ladder to THE LAST LINE), a
// daily seed, a searchable codex of every card, foe, relic, event,
// potion and keyword, and a
// shareable ending ledger included. This program hands the
// game in: it copies game/ and screenshots/ to the output directory and
// writes dossier.json
// with the kit's buildDossier, byte for byte the same on every run.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('EMBERLINE handed in: game/, screenshots/, dossier.json (' + dossier.length + ' bytes)');
