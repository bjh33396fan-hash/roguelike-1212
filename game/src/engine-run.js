// ROLE: one run of EMBERLINE for any of the 3 conductors — the 15-floor
// branching map of rooms that ends at the boss (chosen at departure, so
// the story can foreshadow it),
// act-pooled encounters and elites, rewards, shops, rest sites, chained
// events whose choices change later stations, treasure, run statistics
// for the ending screen, Ascension 1-20 unlocked by victory, a daily
// seed, and saving between rooms so a refresh resumes.
'use strict';
const MAP_FLOORS = 15;
const MIN_DECK = 5;
// Ascension: beating the line unlocks the next rung, twenty in all —
// the full ladder a roguelike deckbuilder is judged by. Each rung adds
// one honest hardship and every hardship stacks; the base run
// (Ascension 0) is untouched.
const ASCENSION_LADDER = [
  { name: 'The line as it is', text: 'No extra hardship.' },
  { name: 'Heavier haunters', text: 'Foes have +10% HP.' },
  { name: 'Sharper teeth', text: 'Foes start battles with +1 Strength.' },
  { name: 'Elites thicken', text: 'Elite rooms are twice as common.' },
  { name: 'A cursed ticket', text: 'Start with a Cinder Curse in your deck.' },
  { name: 'The deep line', text: 'Foes +10% HP again, elites hit harder, start with 40 gold.' },
  { name: 'Thin coal', text: 'Rest sites heal 25% less.' },
  { name: 'Greedy stations', text: 'Shop prices rise 15%.' },
  { name: 'Poor salvage', text: 'Battles pay 25% less gold.' },
  { name: 'Heavier still', text: 'Foes have +10% HP again.' },
  { name: 'Sharper teeth II', text: 'Foes start battles with +1 Strength again.' },
  { name: 'A second cursed ticket', text: 'Start with an Ash Curse too.' },
  { name: 'Dry flasks', text: 'Potions drop far less often.' },
  { name: 'Elites thicken II', text: 'Elite rooms crowd the map further.' },
  { name: 'Thin coal II', text: 'Rest sites heal 25% less again.' },
  { name: 'Greedy stations II', text: 'Shop prices rise 15% again.' },
  { name: 'Poor salvage II', text: 'Battles pay 25% less gold again.' },
  { name: 'Heaviest haunters', text: 'Foes have +10% HP a third time.' },
  { name: 'Sharper teeth III', text: 'Elites and the boss start with +1 Strength.' },
  { name: 'One flask fewer', text: 'Potion drops dry up; carry one potion less.' },
  { name: 'THE LAST LINE', text: 'The boss is heavier and sharper; start with 20 gold.' },
];
const ASCENSION_MAX = ASCENSION_LADDER.length - 1;
const ASCENSION_KEY = 'emberline-ascension-unlocked';
function ascensionUnlocked() {
  try { return Math.min(ASCENSION_MAX, Math.max(0, Number(localStorage.getItem(ASCENSION_KEY)) || 0)); }
  catch (e) { return 0; }
}
// One seed a day for every conductor: same map, same boss, same luck.
function dailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
function unlockAscension(level) {
  const next = Math.min(ASCENSION_MAX, Math.max(ascensionUnlocked(), level));
  try { localStorage.setItem(ASCENSION_KEY, String(next)); } catch (e) { /* no storage */ }
  return next;
}
function newRun(seed, ascension, conductorId) {
  const runSeed = seed || (Date.now() % 2147483647);
  seedRng(runSeed);
  const asc = Math.min(ASCENSION_MAX, Math.max(0, ascension || 0));
  const conductor = conductorById(conductorId);
  G.run = {
    conductor: conductor.id,
    hp: conductor.hp, maxHp: conductor.hp,
    gold: asc >= 20 ? 20 : asc >= 5 ? 40 : 60, floor: 0, act: 1, seed: runSeed,
    ascension: asc,
    deck: conductor.deck.map(id => makeCardInstance(id)),
    relics: [conductor.relic], potions: [conductor.potion],
    potionSlots: asc >= 19 ? 2 : 3,
    map: generateMap(asc), pos: null, visited: [], phoenixUsed: false, kills: 0,
    // The boss is decided at departure: the map, the act interludes and
    // the ending all foreshadow the same ending.
    bossId: rng() < 0.5 ? 'ashen_terminus' : 'black_sun_engine',
    flags: {}, seenEvents: [], actsSeen: { 1: true },
    stats: { burns: 0, cardsPlayed: 0, foesSlain: 0, goldEarned: 0,
      dmgDealt: 0, biggestHit: 0, dmgTaken: 0, elitesSlain: 0,
      potionsDrunk: 0, turnsTaken: 0, startedAt: Date.now() },
    deathCause: '', daily: false, recorded: false,
  };
  G.combat = null; G.reward = null; G.shop = null; G.event = null;
  G.eventResult = null; G.treasure = null; G.restDone = false; G.restNote = '';
  G.shopRemoveMode = false;
  G.showDeck = false; G.pileView = null; G.menuOpen = false;
  G.floaters = []; G.fx = []; G.hurtFlash = 0;
  if (asc >= 4) G.run.deck.push(makeCardInstance('cinder_curse'));
  if (asc >= 11) G.run.deck.push(makeCardInstance('ash_curse'));
  G.screen = 'map';
}
function generateMap(ascension) {
  const rows = [];
  for (let floor = 1; floor <= MAP_FLOORS; floor++) {
    if (floor === MAP_FLOORS) { rows.push([{ floor, col: 0, type: 'boss', next: [] }]); continue; }
    const count = floor === 1 ? 3 : 3 + rngInt(2);
    const row = [];
    for (let col = 0; col < count; col++) row.push({ floor, col, type: rollNodeType(floor, ascension), next: [] });
    rows.push(row);
  }
  for (let f = 0; f < MAP_FLOORS - 1; f++) {
    const cur = rows[f]; const nxt = rows[f + 1];
    cur.forEach((node, i) => {
      const nearest = nxt.map((n, j) => ({ j, d: Math.abs(j / Math.max(1, nxt.length - 1) - i / Math.max(1, cur.length - 1)) }))
        .sort((a, b) => a.d - b.d);
      node.next = [nearest[0].j];
      if (nearest[1] && rng() < 0.55) node.next.push(nearest[1].j);
      node.next = [...new Set(node.next)].sort();
    });
    // Every room above must be reachable from somewhere below.
    nxt.forEach((node, j) => {
      if (!cur.some(n => n.next.includes(j))) {
        const from = cur[Math.min(cur.length - 1, Math.round(j / Math.max(1, nxt.length - 1) * (cur.length - 1)))];
        from.next = [...new Set([...from.next, j])].sort();
      }
    });
  }
  return rows;
}
function rollNodeType(floor, ascension) {
  // Audited mix: elites were starved and rest/treasure flooded the line.
  // Act gates (5/10) offer elite, rest or shop; the floor before the boss
  // leans rest but no longer guarantees it on every branch.
  if (floor === 1) return 'battle';
  const roll = rng();
  if (floor === 5 || floor === 10) {
    return roll < 0.4 ? 'elite' : roll < 0.8 ? 'rest' : 'shop';
  }
  if (floor === 14) return roll < 0.6 ? 'rest' : roll < 0.8 ? 'shop' : 'elite';
  // Ascension 3: the elite band doubles, eating into battle rooms;
  // Ascension 13 crowds the map with elites further still.
  const asc = ascension || 0;
  const battleBand = asc >= 13 ? 0.16 : asc >= 3 ? 0.26 : 0.42;
  if (roll < battleBand) return 'battle';
  if (roll < 0.58 && floor >= 3) return 'elite';
  if (roll < 0.72) return 'event';
  if (roll < 0.80) return 'rest';
  if (roll < 0.92) return 'shop';
  return 'treasure';
}
function reachableNodes() {
  if (!G.run.pos) return G.run.map[0];
  const { floor, col } = G.run.pos;
  if (floor >= MAP_FLOORS) return [];
  const node = G.run.map[floor - 1][col];
  return node.next.map(j => G.run.map[floor][j]);
}
function enterNode(node) {
  // Story gates: entering Act II or III, or the boss floor, first shows
  // its interlude card; the room itself waits behind the button.
  const act = node.floor <= 5 ? 1 : node.floor <= 10 ? 2 : 3;
  if (node.type === 'boss' && !G.run.flags.bossIntroSeen) {
    G.run.flags.bossIntroSeen = true;
    G.storyCard = STORY.bossIntro[G.run.bossId];
    G.pendingNode = node;
    G.screen = 'story';
    render();
    return;
  }
  if (act > 1 && !G.run.actsSeen[act]) {
    G.run.actsSeen[act] = true;
    G.storyCard = storyAct(act);
    G.pendingNode = node;
    G.screen = 'story';
    render();
    return;
  }
  doEnterNode(node);
}
function doEnterNode(node) {
  G.run.pos = { floor: node.floor, col: node.col };
  G.run.floor = node.floor;
  G.run.act = node.floor <= 5 ? 1 : node.floor <= 10 ? 2 : 3;
  G.run.visited.push(node.floor + ':' + node.col);
  SFX.click();
  if (node.type === 'battle') startBattle(rollEncounter(), 'battle');
  else if (node.type === 'elite') startBattle([pick(ACT_ELITE_POOLS[G.run.act])], 'elite');
  else if (node.type === 'boss') startBattle([G.run.bossId], 'boss');
  else if (node.type === 'rest') { G.screen = 'rest'; G.restDone = false; G.restNote = ''; }
  else if (node.type === 'shop') { G.shop = rollShop(); G.shopRemoveMode = false; G.screen = 'shop'; }
  else if (node.type === 'event') {
    // Stations do not repeat within a run until every event has shown;
    // chained follow-ups are offered by chainChoiceFor at render time.
    const unseen = EVENT_POOL.filter(e => !G.run.seenEvents.includes(e.id));
    G.event = pick(unseen.length ? unseen : EVENT_POOL);
    G.run.seenEvents.push(G.event.id);
    G.eventResult = null; G.screen = 'event';
  }
  else if (node.type === 'treasure') { G.treasure = rollRelicChoices(1, 'treasure')[0]; G.screen = 'treasure'; }
  render();
}
function rollEncounter() {
  // The pool is the act's own haunters, so floor 13 never sends ash rats.
  const pool = ACT_FOE_POOLS[G.run.act];
  const count = G.run.floor <= 2 ? 1 : rng() < 0.45 ? 2 : rng() < 0.2 ? 3 : 1;
  const ids = [];
  for (let i = 0; i < count; i++) ids.push(pick(pool));
  return ids;
}
// With 332 cards the staples would drown: core archetype cards weigh
// quadruple in every reward and shop roll, so builds still find their spine.
const CORE_CARDS = new Set([
  'furnace_blast', 'kindling', 'feed_the_boiler', 'second_furnace',
  'furnace_choir', 'ash_ledger', 'ember_siphon', 'white_heat',
  'heartfire_lance', 'burning_heart', 'barbed_coupling', 'thorn_lash',
  'briar_boiler', 'iron_garden', 'widows_garden', 'timetable_thief',
  'express_post', 'shuffled_signal', 'conductors_promise', 'iron_lungs',
  'perpetual_stoker', 'last_coal', 'second_match', 'night_mail',
]);
function weightedCardPick(pool) {
  let total = 0;
  for (const c of pool) total += CORE_CARDS.has(c.id) ? 4 : 1;
  let roll = rng() * total;
  for (const c of pool) { roll -= CORE_CARDS.has(c.id) ? 4 : 1; if (roll <= 0) return c; }
  return pool[pool.length - 1];
}
function rollCardChoices(count, rareBoost) {
  const out = []; const seen = new Set();
  while (out.length < count) {
    const roll = rng();
    const rarity = roll < 0.07 + (rareBoost || 0) ? 'rare' : roll < 0.42 ? 'uncommon' : 'common';
    // Conductor-only cards are offered only to their conductor.
    const card = weightedCardPick(CARD_POOL.filter(c => c.rarity === rarity
      && (!c.only || c.only === G.run.conductor)));
    if (seen.has(card.id)) continue;
    seen.add(card.id); out.push(card.id);
  }
  return out;
}
// With 132 relics the staples would drown: core relics weigh triple in
// every shop, elite, event and treasure roll, like the core cards do.
const CORE_RELICS = new Set([
  'brass_key', 'iron_lantern', 'coal_heart', 'stokers_glove', 'signal_bell',
  'furnace_tooth', 'quiet_coal', 'iron_umbrella', 'merchant_seal',
  'last_match', 'ash_ward', 'thorn_crown', 'glass_conductor',
  'widows_veil', 'ember_astrolabe', 'signalmans_oath', 'cinder_locket',
  'dawn_bell', 'signal_crown', 'phoenix_feather',
]);
function rollRelicChoices(count, source) {
  const owned = new Set(G.run.relics);
  let pool = RELIC_POOL.filter(r => !owned.has(r.id)
    && (!source || r.source === 'any' || r.source === source));
  if (pool.length < count) pool = RELIC_POOL.filter(r => !owned.has(r.id));
  const out = [];
  while (out.length < count && pool.length) {
    let total = 0;
    for (const r of pool) total += CORE_RELICS.has(r.id) ? 3 : 1;
    let roll = rng() * total;
    let idx = pool.length - 1;
    for (let i = 0; i < pool.length; i++) {
      roll -= CORE_RELICS.has(pool[i].id) ? 3 : 1;
      if (roll <= 0) { idx = i; break; }
    }
    out.push(pool.splice(idx, 1)[0].id);
  }
  return out;
}
// With 60 potions the staples would drown: core potions weigh triple in
// every battle drop, shop shelf and station gift, like the core cards.
const CORE_POTIONS = new Set([
  'fire_potion', 'block_potion', 'energy_potion', 'heal_potion',
  'str_potion', 'dex_potion', 'draw_potion', 'ember_potion',
  'thorn_potion', 'blast_potion', 'coffee_potion', 'phoenix_ash',
]);
function weightedPotionPick() {
  let total = 0;
  for (const p of POTION_POOL) total += CORE_POTIONS.has(p.id) ? 3 : 1;
  let roll = rng() * total;
  for (const p of POTION_POOL) { roll -= CORE_POTIONS.has(p.id) ? 3 : 1; if (roll <= 0) return p; }
  return POTION_POOL[POTION_POOL.length - 1];
}
function gainRelic(id) {
  if (!id || G.run.relics.includes(id)) return;
  G.run.relics.push(id);
  if (id === 'rivet_charm') { G.run.maxHp += 12; G.run.hp += 12; }
  if (id === 'engineers_heart') { G.run.maxHp += 20; G.run.hp = Math.min(G.run.maxHp, G.run.hp + 20); }
  if (id === 'ember_flask') G.run.potionSlots += 1;
  const fx = RELIC_BY_ID[id] && RELIC_BY_ID[id].fx;
  if (fx && fx[0] === 'gain') applyRelicFx(fx[1], fx[2]);
  SFX.coin();
}
function makeRewards(kind) {
  G.run.kills += 1;
  if (kind === 'boss') {
    // Beating the line unlocks the next Ascension rung for good.
    G.run.ascensionUnlockedNow = unlockAscension((G.run.ascension || 0) + 1);
    recordCareer(true);
    G.screen = 'victory'; clearSave(); SFX.win(); return;
  }
  let gold = kind === 'elite' ? 45 + rngInt(30) : 18 + rngInt(18);
  // Ascension 8/16: poor salvage — the line pays less for every win.
  const asc = G.run.ascension || 0;
  if (asc >= 8) gold = Math.round(gold * 0.75);
  if (asc >= 16) gold = Math.round(gold * 0.75);
  if (hasRelic('ticket_punch')) gold = Math.round(gold * 1.3);
  if (hasRelic('timetable_ribbon')) gold += 20;
  if (kind === 'elite' && hasRelic('furnace_ledger')) gold += 25;
  if (kind === 'elite' && hasRelic('soot_ledger')) gold += 40;
  // Ascension 12/19: dry flasks — potions stop falling off the train.
  const potionDropped = rng() < (asc >= 19 ? 0.12 : asc >= 12 ? 0.25 : 0.4);
  const potion = potionDropped && G.run.potions.length < G.run.potionSlots ? weightedPotionPick().id : null;
  if (potion) G.run.potions.push(potion);
  const relicChoices = kind === 'elite' ? rollRelicChoices(hasRelic('boiler_crown') ? 2 : 1, 'elite') : [];
  let relicGold = 0;
  if (kind === 'elite' && !relicChoices.length) { relicGold = 50; gold += relicGold; }
  G.run.gold += gold;
  G.run.stats.goldEarned += gold;
  G.reward = {
    kind, gold, potion, potionFull: potionDropped && !potion, relicGold,
    cards: rollCardChoices(hasRelic('coal_tax_stamp') ? 4 : 3,
      kind === 'elite' ? 0.12 : 0),
    relics: relicChoices,
    pickedCard: false, pickedRelic: false,
  };
  G.screen = 'reward';
}
function takeRewardCard(cardId) {
  if (!G.reward || G.reward.pickedCard) return;
  G.reward.pickedCard = true;
  if (cardId) { G.run.deck.push(makeCardInstance(cardId)); SFX.card(); }
  render();
}
function takeRewardRelic(relicId) {
  if (!G.reward || G.reward.pickedRelic) return;
  G.reward.pickedRelic = true;
  gainRelic(relicId);
  render();
}
function rollShop() {
  // Ascension 7/15: greedy stations raise every price on the board.
  const asc = G.run.ascension || 0;
  const discount = (hasRelic('merchant_seal') ? 0.75 : 1) * (hasRelic('mail_stamp') ? 0.9 : 1)
    * (asc >= 7 ? 1.15 : 1) * (asc >= 15 ? 1.15 : 1);
  const price = base => Math.round(base * discount);
  return {
    cards: rollCardChoices(5, 0.05).map(id => ({ id, price: price(CARD_BY_ID[id].rarity === 'rare' ? 150 : CARD_BY_ID[id].rarity === 'uncommon' ? 90 : 55), sold: false })),
    relics: rollRelicChoices(2, 'shop').map(id => ({ id, price: price(160), sold: false })),
    potions: [weightedPotionPick().id, weightedPotionPick().id].map(id => ({ id, price: price(50), sold: false })),
    removePrice: hasRelic('coal_scrip') ? 0
      : hasRelic('merchants_ledger') ? Math.round(price(75) / 2) : price(75),
    removed: false,
  };
}
function eventGoldCost(fx) {
  return fx.reduce((sum, e) => sum + (e[0] === 'gold' && e[1] < 0 ? -e[1] : 0), 0);
}
function applyEventFx(fx) {
  const notes = [];
  if (G.run.gold < eventGoldCost(fx)) return ['You cannot afford that.'];
  for (const [kind, n] of fx) {
    if (kind === 'heal') {
      const before = G.run.hp;
      G.run.hp = Math.min(G.run.maxHp, G.run.hp + n);
      notes.push('Healed ' + (G.run.hp - before) + ' HP.');
    }
    else if (kind === 'loseHp') { G.run.hp = Math.max(1, G.run.hp - n); notes.push('Lost ' + n + ' HP.'); }
    else if (kind === 'gold') {
      // The Stamp Album pays a little extra on every station windfall.
      const gain = n > 0 && hasRelic('stamp_album') ? n + 15 : n;
      G.run.gold += gain;
      if (gain > 0) G.run.stats.goldEarned += gain;
      notes.push((gain >= 0 ? 'Gained ' : 'Paid ') + Math.abs(gain) + ' gold.');
    }
    else if (kind === 'flag') {
      // A story flag: some later station will remember this choice.
      G.run.flags[n] = true;
    }
    else if (kind === 'maxHp') { G.run.maxHp += n; notes.push('Max HP +' + n + '.'); }
    else if (kind === 'curseCard') {
      G.run.deck.push(makeCardInstance(n));
      notes.push('Cursed: ' + CARD_BY_ID[n].name + ' joins your deck. Burn it in battle, or remove it.');
    }
    else if (kind === 'relic') {
      const id = rollRelicChoices(1, 'event')[0];
      if (id) { gainRelic(id); notes.push('Relic gained: ' + RELIC_BY_ID[id].name + '.'); }
      else { G.run.gold += 50; notes.push('No relics left on the line — took 50 gold instead.'); }
    }
    else if (kind === 'potion') {
      if (G.run.potions.length < G.run.potionSlots) {
        const p = weightedPotionPick(); G.run.potions.push(p.id);
        notes.push('Potion gained: ' + p.name + '.');
      } else notes.push('Potion slots full — the potion was left behind.');
    }
    else if (kind === 'upgrade') {
      const pool = G.run.deck.filter(x => !x.up);
      if (pool.length) { const c = pick(pool); c.up = true; notes.push('Upgraded: ' + cardName(c) + '.'); }
      else notes.push('Every card is already upgraded.');
    }
    else if (kind === 'removeCard') {
      if (G.run.deck.length > MIN_DECK) {
        const gone = G.run.deck.splice(rngInt(G.run.deck.length), 1)[0];
        notes.push('Removed from deck: ' + cardName(gone) + '.');
      } else notes.push('Your deck is too thin to lose another card (minimum ' + MIN_DECK + ').');
    }
    else if (kind === 'duplicate') {
      if (G.run.deck.length) {
        const c = pick(G.run.deck);
        G.run.deck.push(makeCardInstance(c.id, c.up));
        notes.push('Duplicated: ' + cardName(c) + '.');
      } else notes.push('No card to duplicate.');
    }
    else if (kind === 'drawCard') {
      const id = rollCardChoices(1, 0.1)[0];
      G.run.deck.push(makeCardInstance(id));
      notes.push('Card gained: ' + CARD_BY_ID[id].name + '.');
    }
  }
  return notes;
}
function restHealAmount() {
  // Ascension 6/14: thin coal — the rest fire burns lower each time.
  const asc = G.run.ascension || 0;
  return Math.round(G.run.maxHp * 0.3 * (hasRelic('velvet_seat') ? 1.5 : 1)
    * (asc >= 6 ? 0.75 : 1) * (asc >= 14 ? 0.75 : 1))
    + (hasRelic('sun_compass') ? 10 : 0);
}
function restHeal() {
  if (G.restDone) return; // one rest, one choice
  const before = G.run.hp;
  G.run.hp = Math.min(G.run.maxHp, G.run.hp + restHealAmount());
  G.restNote = 'Healed ' + (G.run.hp - before) + ' HP.';
  if (hasRelic('golden_timetable')) {
    const pool = G.run.deck.filter(x => !x.up);
    if (pool.length) { const c = pick(pool); c.up = true; G.restNote += ' Golden Timetable upgraded ' + cardName(c) + '.'; }
  }
  G.restDone = true; SFX.heal(); render();
}
function restUpgrade(cardUid) {
  if (G.restDone) return;
  const card = G.run.deck.find(c => c.uid === cardUid);
  if (card && !card.up) { card.up = true; G.restNote = 'Forged: ' + cardName(card) + '.'; }
  G.restDone = true; SFX.card(); render();
}
function backToMap() {
  G.screen = 'map'; G.combat = null;
  saveRun(); // between rooms is the save point: a refresh resumes here
  render();
}
// ---- save / resume -------------------------------------------------------
// One run, saved between rooms in localStorage. Combat itself is never
// saved mid-fight; abandoning, winning or dying clears the save.
const SAVE_KEY = 'emberline-save-v1';
function saveRun() {
  if (!G.run || G.shotMode) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ run: G.run, savedAt: Date.now() }));
  } catch (e) { /* storage unavailable: the run simply will not resume */ }
}
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !data.run || !data.run.map || !data.run.deck) return null;
    return data;
  } catch (e) { return null; }
}
function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* nothing to clear */ }
}
// ---- career ledger -------------------------------------------------------
// Every finished run is written into a permanent career record exactly
// once (the run carries its own `recorded` flag, so re-rendering the
// ending or reloading can never double-count it): runs, wins, best
// floor, lifetime burns and foes, and today's daily result.
const CAREER_KEY = 'emberline-career-v1';
function loadCareer() {
  try {
    const c = JSON.parse(localStorage.getItem(CAREER_KEY) || 'null');
    if (c && typeof c.runs === 'number') return c;
  } catch (e) { /* fresh career */ }
  return { runs: 0, wins: 0, bestFloor: 0, burns: 0, foes: 0,
    dailyDate: 0, dailyBest: 0, dailyWon: false };
}
function recordCareer(won) {
  const r = G.run;
  if (!r || r.recorded || G.shotMode) return;
  r.recorded = true;
  const c = loadCareer();
  c.runs += 1;
  if (won) c.wins += 1;
  c.bestFloor = Math.max(c.bestFloor, r.floor || 0);
  c.burns += (r.stats && r.stats.burns) || 0;
  c.foes += (r.stats && r.stats.foesSlain) || 0;
  if (r.daily) {
    const today = dailySeed();
    if (c.dailyDate !== today) { c.dailyDate = today; c.dailyBest = 0; c.dailyWon = false; }
    c.dailyBest = Math.max(c.dailyBest, r.floor || 0);
    if (won) c.dailyWon = true;
  }
  try { localStorage.setItem(CAREER_KEY, JSON.stringify(c)); } catch (e) { /* no storage */ }
  r.careerAfter = c;
}
function abandonSavedRun() { clearSave(); SFX.click(); render(); }
function continueRun() {
  const data = loadSave();
  if (!data) return;
  G.run = data.run;
  // Sanitize whatever the save claims: an old, edited or corrupt save
  // must never crash the train — unknown ids are dropped, numbers are
  // clamped back onto the line.
  const r = G.run;
  r.deck = (Array.isArray(r.deck) ? r.deck : []).filter(c => c && CARD_BY_ID[c.id]);
  if (!r.deck.length) r.deck = STARTER_DECK.map(id => makeCardInstance(id));
  r.relics = [...new Set((Array.isArray(r.relics) ? r.relics : [])
    .filter(id => RELIC_BY_ID[id]))];
  r.potions = (Array.isArray(r.potions) ? r.potions : [])
    .filter(id => POTION_BY_ID[id]);
  r.potionSlots = Math.max(1, Math.min(9, r.potionSlots || 3));
  r.potions = r.potions.slice(0, r.potionSlots);
  r.maxHp = Math.max(1, r.maxHp || 75);
  r.hp = Math.max(1, Math.min(r.maxHp, r.hp || r.maxHp));
  r.gold = Math.max(0, r.gold || 0);
  if (!FOE_BY_ID[r.bossId] || FOE_BY_ID[r.bossId].tier !== 'boss') {
    r.bossId = 'ashen_terminus';
  }
  if (!Array.isArray(r.visited)) r.visited = [];
  if (!r.actsSeen) r.actsSeen = { 1: true };
  if (r.pos && !(r.map[r.pos.floor - 1] && r.map[r.pos.floor - 1][r.pos.col])) {
    r.pos = null; r.floor = 1;
  }
  r.floor = Math.max(1, Math.min(MAP_FLOORS, r.floor || 1));
  r.act = r.floor <= 5 ? 1 : r.floor <= 10 ? 2 : 3;
  if (!G.run.conductor) G.run.conductor = 'ash'; // saves from before Mara
  // Saves from before the full ledger: backfill every stat the ending
  // screen reads, so an old train still settles honestly.
  G.run.stats = Object.assign({ burns: 0, cardsPlayed: 0, foesSlain: 0,
    goldEarned: 0, dmgDealt: 0, biggestHit: 0, dmgTaken: 0,
    elitesSlain: 0, potionsDrunk: 0, turnsTaken: 0,
    startedAt: Date.now() }, G.run.stats || {});
  if (!G.run.flags) G.run.flags = {};
  if (!G.run.seenEvents) G.run.seenEvents = [];
  G.combat = null; G.reward = null; G.shop = null; G.event = null;
  G.eventResult = null; G.treasure = null; G.storyCard = null; G.pendingNode = null;
  G.showDeck = false; G.pileView = null; G.menuOpen = false;
  G.floaters = []; G.fx = [];
  G.screen = 'map';
  SFX.click();
  render();
}
