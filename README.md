# EMBERLINE

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/bjh33396fan-hash/roguelike-1212/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/bjh33396fan-hash/roguelike-1212/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)

**Burn your hand to feed the fire.**
*4 conductors · 380 cards · 104 foes · 168 relics · 108 events ·
96 potions · 15 floors · 3 acts · 6 bosses · 20 Ascension rungs*

The ash took the sun a century ago, then the cities, then every station but
one. EMBERLINE is a complete roguelike deckbuilder aboard the last ember
train crossing the ash desert. Choose one of **4 conductors** — Conductor
Ash, who starts hot with Ember, Mara of the Night Mail, thorned and
card-hungry, whose first burn each turn also raises Block, Wren of
the Signal Tower, who keeps up to 6 Block between turns and swings
strikes off the wall itself, or Ivo of the Glass Furnace, whose first
burn each turn refracts through the furnace window and draws a card.
Every
card in your hand can be played for its cost — or **burned in the furnace
for +1 energy and +1 Ember** (attacks hit harder while the fire is high).
The card you burn is gone for that battle, so every turn asks: keep the
card, or feed the fire? At the end of the line waits the station that eats
trains — and your predecessor, still on duty, punching tickets for it.

## What's inside

- **4 conductors, 380 cards** — different starting decks, relics and
  passives over one shared pool of attacks, skills, persistent Powers
  (trigger every turn or on every burn), X-cost finishers, Retain, Combo,
  Echo, Departure (scales with the battle clock), spend-the-fire and
  block-strike cards, forty-eight conductor-only cards (twelve per
  conductor) offered only to
  their conductor, and 6 curses
  the line forces into your deck; four archetype chains (burn, Ember,
  Thorns, draw) plus each conductor's own — Ash's Oath, Mara's Night
  Mail, Wren's Signal Tower, Ivo's Glass Furnace — with a live chain bar in battle, hand cards glowing CHAIN LIVE
  the moment their payoff is armed, a deck-build chart, and reward cards
  tagged when they fit your chain; every card upgradeable, keywords
  explained on hover
- **104 foes** — 82 line-haunters in three act pools, 16 elites and 6 bosses
  with three phases each (half health, then quarter: new intents, a summon,
  a ward of Block), signature intents only they speak — the Terminus
  collects its Final Toll in damage and curses, the Black Sun Engine
  devours your Ember to grow — bosses that talk through the fight, read
  your fire and your wounds, and enrage if you stall; every intent shown
  above its head before it strikes, phase thresholds ticked on the HP bar
- **168 relics** (some only from elites, shops, events or treasure),
  **108 station events, 96 potions** — events chain: a ticket taken from
  the ash child, a bribe stamped on your hand, a signal repaired, all
  change what later stations offer you
- **A 15-floor branching map** of rooms — battles, elites, rest sites, shops,
  events, treasure — across three acts (ash flats, rust yards, black
  terminus), ending at one of 6 three-phase bosses chosen and
  foreshadowed from departure — THE ASHEN TERMINUS, THE BLACK SUN
  ENGINE, THE GLASS LEVIATHAN, THE LAST TIMETABLE, MOTHER OF CINDERS
  or THE DAWN WARDEN — under a liquid-glass UI: frosted panels,
  prismatic rims and a dawn sky behind every screen, battle, map,
  reward and boss alike
- **A story with a full arc**, told in skippable interludes: each
  conductor has a private reason down the line (Ash has kept one fire
  lit since childhood; Mara carries a letter addressed to the Terminus
  itself; Wren kept every signal green for a train that never came;
  Ivo caught the last sunrise in green glass and drives it home),
  the boss chosen at departure is foreshadowed through both
  act transitions, the predecessor still on duty is revealed at floor
  15, seventeen chained station choices are read back in the ending —
  "the line remembers" — and victory, defeat-by-act and conductor
  codas close over a graded settlement — S–D run grade, an epitaph
  written from the run's own numbers, and a full ledger (damage dealt
  and taken, biggest hit, elites slain, potions drunk, turns, stations
  visited, deck, relics, seed, time) with a permanent career record
- Card rewards (choose 1 of 3, or 4 with the Coal Tax Stamp), gold, shops
  with card removal, rest-site
  healing and forging, an eight-beat first-ride tutorial (intents,
  burning, chains, potions, the map, the reward choice; replayable from
  the title screen), save-and-resume between
  rooms, a layered synthesized WebAudio furnace (ambient fire bed,
  graded impacts, chain-pitched burns, boss roars; M mutes), keyboard play
  (1–9 play a card, B burn mode, E end turn), visible focus and
  rarity shown as word and shape, never colour alone
- **Ascension 1–20**, the full ladder, unlocked rung by rung by beating
  the line — heavier foes, sharper teeth, thicker elites, cursed tickets,
  thin coal at rest sites, greedy stations, poor salvage, dry flasks,
  one flask fewer, and at the top THE LAST LINE, where the boss itself
  is heavier and sharper; every hardship stacks, a **daily seed**
  every conductor shares, a **searchable codex** of the whole line —
  380 cards, 104 foes with intent cycles, 168 relics, 108 events,
  96 potions and the keyword dictionary, openable from the title
  counts or the pause menu — and a one-tap shareable run ledger at the
  ending (native share sheet, clipboard fallback), with the next
  Ascension rung rideable straight from the victory screen
- Card, relic and potion art is drawn SVG — one shared skeleton, a motif
  per item, a per-item accent, so all 380 cards, 168 relics and 96 potions
  look different and match the hand-drawn foes and all four conductors

## Play

Open `game/index.html` in a desktop browser. No build step, no network,
no dependencies — plain static files.

## Structure

- `game/src/data-cards.js` — the 380-card pool and 4 conductors as data
- `game/src/data-foes.js` — the 104 foes, act pools and boss phases
- `game/src/data-world.js` — 168 relics, 108 events, 96 potions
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
