// EMBERLINE — a roguelike deckbuilder aboard the last ember train.
// 2 conductors, 160 cards, 50 foes, 66 relics, 36 chained events,
// 30 potions, 15 floors, 3 acts, 2 bosses. The ash took the sun a century
// ago; Ash starts hot with Ember, Mara of the Night Mail is thorned and
// card-hungry — both climb to break the station that eats trains.
// Hook: every card in hand can be played, or burned in the furnace
// for +1 energy and +1 Ember. Story interludes, a first-battle tutorial,
// save-and-resume, Ascension 1-5, a daily seed, a 50-foe bestiary and a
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
