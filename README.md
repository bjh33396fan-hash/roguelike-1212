# EMBERLINE

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/bjh33396fan-hash/roguelike-1212/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/bjh33396fan-hash/roguelike-1212/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)

**Burn your hand to feed the fire.**

The ash took the sun a century ago, then the cities, then every station but
one. EMBERLINE is a complete roguelike deckbuilder aboard the last ember
train crossing the ash desert. Choose one of **2 conductors** — Conductor
Ash, who starts hot with Ember, or Mara of the Night Mail, thorned and
card-hungry, whose first burn each turn also raises Block. Every
card in your hand can be played for its cost — or **burned in the furnace
for +1 energy and +1 Ember** (attacks hit harder while the fire is high).
The card you burn is gone for that battle, so every turn asks: keep the
card, or feed the fire? At the end of the line waits the station that eats
trains — and your predecessor, still on duty, punching tickets for it.

## What's inside

- **2 conductors, 160 cards** — different starting decks, relics and
  passives over one shared pool of attacks, skills, persistent Powers
  (trigger every turn or on every burn), X-cost finishers, Retain, Combo,
  Echo and Departure cards (Departure scales with the battle clock),
  twelve conductor-only cards offered only to their conductor, and 3 curses
  the line forces into your deck; four archetypes (burn, Ember, Thorns,
  draw), every card upgradeable, keywords explained on hover
- **50 foes** — 38 line-haunters in three act pools, 10 elites and 2 bosses
  that change phase at half health (new intents, a summon), each with a
  readable intent shown above its head before it strikes
- **66 relics** (some only from elites, shops, events or treasure),
  **36 station events, 30 potions** — events chain: a ticket taken from
  the ash child, a bribe stamped on your hand, a signal repaired, all
  change what later stations offer you
- **A 15-floor branching map** of rooms — battles, elites, rest sites, shops,
  events, treasure — across three acts (ash flats, rust yards, black
  terminus), ending at the boss chosen and foreshadowed from departure:
  THE ASHEN TERMINUS or THE BLACK SUN ENGINE
- **A story** told in skippable interludes: the opening departure, act
  transitions, the Ashen Conductor who wore your job before you, boss
  confrontations, and endings with a full run ledger (floors, battles,
  foes slain, cards burned and played, deck, relics, seed, time)
- Card rewards (choose 1 of 3, or 4 with the Coal Tax Stamp), gold, shops
  with card removal, rest-site
  healing and forging, a first-battle tutorial, save-and-resume between
  rooms, synthesized WebAudio sound, keyboard play
  (1–9 play a card, B burn mode, E end turn), visible focus and
  rarity shown as word and shape, never colour alone
- **Ascension 1–5** unlocked by beating the line (heavier foes, sharper
  teeth, thicker elites, a cursed ticket, the deep line), a **daily seed**
  every conductor shares, a **bestiary** of all 50 foes with their intent
  cycles, and a shareable run ledger you can copy at the ending
- Card, relic and potion art is drawn SVG — one shared skeleton, a motif
  per item, a per-item accent, so all 160 cards, 66 relics and 30 potions
  look different and match the hand-drawn foes and both conductors

## Play

Open `game/index.html` in a desktop browser. No build step, no network,
no dependencies — plain static files.

## Structure

- `game/src/data-cards.js` — the 160-card pool and 2 conductors as data
- `game/src/data-foes.js` — the 50 foes, act pools and boss phases
- `game/src/data-world.js` — 66 relics, 36 events, 30 potions
- `game/src/story.js` — opening, act interludes, boss confrontations,
  chained events, endings, tutorial, all as data
- `game/src/engine-combat.js` — turns, energy, burning, damage maths
- `game/src/engine-run.js` — the 15-floor map, rewards, shops, events, save
- `game/src/render-cards.js` / `render-battle.js` / `render-map.js` — screens
  and the parametric SVG card art
- `game/src/audio.js` — synthesized sound, no audio files
- `main.ts` — hands the game in (copies `game/` + `screenshots/`, writes the dossier)

Entry for the make.fun bounty:
https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600
