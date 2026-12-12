// ROLE: one run of EMBERLINE for either of the 2 conductors — the 15-floor
// branching map of rooms that ends at the boss (chosen at departure, so
// the story can foreshadow it),
// act-pooled encounters and elites, rewards, shops, rest sites, chained
// events whose choices change later stations, treasure, run statistics
// for the ending screen, Ascension 1-5 unlocked by victory, a daily
// seed, and saving between rooms so a refresh resumes.
'use strict';
const MAP_FLOORS = 15;
const MIN_DECK = 5;
// Ascension: beating the line unlocks the next rung, five in all. Each
// rung adds one honest hardship; the base run (Ascension 0) is untouched.
const ASCENSION_LADDER = [
  { name: 'The line as it is', text: 'No extra hardship.' },
  { name: 'Heavier haunters', text: 'Foes have +10% HP.' },
  { name: 'Sharper teeth', text: 'Foes start battles with +1 Strength.' },
  { name: 'Elites thicken', text: 'Elite rooms are twice as common.' },
  { name: 'A cursed ticket', text: 'Start with a Cinder Curse in your deck.' },
  { name: 'The deep line', text: 'Foes +10% HP again, elites hit harder, start with 40 gold.' },
];
const ASCENSION_KEY = 'emberline-ascension-unlocked';
function ascensionUnlocked() {
  try { return Math.min(5, Math.max(0, Number(localStorage.getItem(ASCENSION_KEY)) || 0)); }
  catch (e) { return 0; }
}
// One seed a day for every conductor: same map, same boss, same luck.
function dailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
function unlockAscension(level) {
  const next = Math.min(5, Math.max(ascensionUnlocked(), level));
  try { localStorage.setItem(ASCENSION_KEY, String(next)); } catch (e) { /* no storage */ }
  return next;
}
function newRun(seed, ascension, conductorId) {
  const runSeed = seed || (Date.now() % 2147483647);
  seedRng(runSeed);
  const asc = Math.min(5, Math.max(0, ascension || 0));
  const conductor = conductorById(conductorId);
  G.run = {
    conductor: conductor.id,
    hp: conductor.hp, maxHp: conductor.hp,
    gold: asc >= 5 ? 40 : 60, floor: 0, act: 1, seed: runSeed,
    ascension: asc,
    deck: conductor.deck.map(id => makeCardInstance(id)),
    relics: [conductor.relic], potions: [conductor.potion], potionSlots: 3,
    map: generateMap(asc), pos: null, visited: [], phoenixUsed: false, kills: 0,
    // The boss is decided at departure: the map, the act interludes and
    // the ending all foreshadow the same ending.
    bossId: rng() < 0.5 ? 'ashen_terminus' : 'black_sun_engine',
    flags: {}, seenEvents: [], actsSeen: { 1: true },
    stats: { burns: 0, cardsPlayed: 0, foesSlain: 0, goldEarned: 0, startedAt: Date.now() },
    deathCause: '',
  };
  G.combat = null; G.reward = null; G.shop = null; G.event = null;
  G.eventResult = null; G.treasure = null; G.restDone = false; G.restNote = '';
  G.shopRemoveMode = false;
  G.showDeck = false; G.pileView = null; G.menuOpen = false;
  G.floaters = []; G.fx = []; G.hurtFlash = 0;
  if (asc >= 4) G.run.deck.push(makeCardInstance('cinder_curse'));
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
  // Ascension 3: the elite band doubles, eating into battle rooms.
  const battleBand = (ascension || 0) >= 3 ? 0.26 : 0.42;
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
    G.storyCard = STORY.acts[act];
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
function rollCardChoices(count, rareBoost) {
  const out = []; const seen = new Set();
  while (out.length < count) {
    const roll = rng();
    const rarity = roll < 0.07 + (rareBoost || 0) ? 'rare' : roll < 0.42 ? 'uncommon' : 'common';
    // Conductor-only cards are offered only to their conductor.
    const card = pick(CARD_POOL.filter(c => c.rarity === rarity
      && (!c.only || c.only === G.run.conductor)));
    if (seen.has(card.id)) continue;
    seen.add(card.id); out.push(card.id);
  }
  return out;
}
function rollRelicChoices(count, source) {
  const owned = new Set(G.run.relics);
  const pool = RELIC_POOL.filter(r => !owned.has(r.id)
    && (!source || r.source === 'any' || r.source === source));
  const fallback = RELIC_POOL.filter(r => !owned.has(r.id));
  return shuffled(pool.length >= count ? pool : fallback).slice(0, count).map(r => r.id);
}
function gainRelic(id) {
  if (!id || G.run.relics.includes(id)) return;
  G.run.relics.push(id);
  if (id === 'rivet_charm') { G.run.maxHp += 12; G.run.hp += 12; }
  if (id === 'engineers_heart') { G.run.maxHp += 20; G.run.hp = Math.min(G.run.maxHp, G.run.hp + 20); }
  if (id === 'ember_flask') G.run.potionSlots += 1;
  SFX.coin();
}
function makeRewards(kind) {
  G.run.kills += 1;
  if (kind === 'boss') {
    // Beating the line unlocks the next Ascension rung for good.
    G.run.ascensionUnlockedNow = unlockAscension((G.run.ascension || 0) + 1);
    G.screen = 'victory'; clearSave(); SFX.win(); return;
  }
  let gold = kind === 'elite' ? 45 + rngInt(30) : 18 + rngInt(18);
  if (hasRelic('ticket_punch')) gold = Math.round(gold * 1.3);
  if (hasRelic('timetable_ribbon')) gold += 20;
  if (kind === 'elite' && hasRelic('furnace_ledger')) gold += 25;
  if (kind === 'elite' && hasRelic('soot_ledger')) gold += 40;
  const potionDropped = rng() < 0.4;
  const potion = potionDropped && G.run.potions.length < G.run.potionSlots ? pick(POTION_POOL).id : null;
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
  if (G.reward.pickedCard) return;
  G.reward.pickedCard = true;
  if (cardId) { G.run.deck.push(makeCardInstance(cardId)); SFX.card(); }
  render();
}
function takeRewardRelic(relicId) {
  if (G.reward.pickedRelic) return;
  G.reward.pickedRelic = true;
  gainRelic(relicId);
  render();
}
function rollShop() {
  const discount = (hasRelic('merchant_seal') ? 0.75 : 1) * (hasRelic('mail_stamp') ? 0.9 : 1);
  const price = base => Math.round(base * discount);
  return {
    cards: rollCardChoices(5, 0.05).map(id => ({ id, price: price(CARD_BY_ID[id].rarity === 'rare' ? 150 : CARD_BY_ID[id].rarity === 'uncommon' ? 90 : 55), sold: false })),
    relics: rollRelicChoices(2, 'shop').map(id => ({ id, price: price(160), sold: false })),
    potions: [pick(POTION_POOL).id, pick(POTION_POOL).id].map(id => ({ id, price: price(50), sold: false })),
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
        const p = pick(POTION_POOL); G.run.potions.push(p.id);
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
  return Math.round(G.run.maxHp * 0.3 * (hasRelic('velvet_seat') ? 1.5 : 1))
    + (hasRelic('sun_compass') ? 10 : 0);
}
function restHeal() {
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
function continueRun() {
  const data = loadSave();
  if (!data) return;
  G.run = data.run;
  if (!G.run.conductor) G.run.conductor = 'ash'; // saves from before Mara
  G.combat = null; G.reward = null; G.shop = null; G.event = null;
  G.eventResult = null; G.treasure = null; G.storyCard = null; G.pendingNode = null;
  G.showDeck = false; G.pileView = null; G.menuOpen = false;
  G.floaters = []; G.fx = [];
  G.screen = 'map';
  SFX.click();
  render();
}
