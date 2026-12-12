// ROLE: the combat engine of EMBERLINE — turns, energy, the furnace-burn
// rule (any hand card burns for +1 energy and +1 Ember; Mara's first burn
// each turn also raises Block, Wren keeps up to 6 Block between
// turns, and Ivo's first burn each turn refracts into a drawn card),
// persistent Powers triggering each turn and
// on every burn, X-cost, Combo and Echo cards, Retain,
// curses that punish an unburned hand, three-phase bosses whose signature
// intents collect tolls and devour Ember while they talk through the fight,
// intents resolving, damage maths with Strength, Vulnerable, Weak, Block
// and Smolder, and the hit feedback every blow throws off.
'use strict';
let rngState = 123456789;
function seedRng(seed) { rngState = (seed >>> 0) || 987654321; }
function rng() { rngState ^= rngState << 13; rngState ^= rngState >> 17; rngState ^= rngState << 5; rngState >>>= 0; return rngState / 4294967296; }
function rngInt(n) { return Math.floor(rng() * n); }
function pick(list) { return list[rngInt(list.length)]; }
function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = rngInt(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function hasRelic(id) { return G.run.relics.includes(id); }
// Gen19 relics carry a data effect [when, kind, n] instead of a bespoke
// flag each: start / eliteStart / turn / burn / firstBurn /
// firstBurnTurn / firstAttack / win / eliteWin / gain. One hook table
// fires them all, so 168 relics stay honest without 168 code paths.
function applyRelicFx(kind, n) {
  const c = G.combat;
  if (kind === 'heal') { G.run.hp = Math.min(G.run.maxHp, G.run.hp + n); return; }
  if (kind === 'gold') { G.run.gold += n; G.run.stats.goldEarned += n; return; }
  if (kind === 'maxHp') { G.run.maxHp += n; G.run.hp += n; return; }
  if (kind === 'potionSlot') { G.run.potionSlots += n; return; }
  if (!c) return;
  if (kind === 'block') c.block += n;
  else if (kind === 'ember') c.ember += n;
  else if (kind === 'str') c.str += n;
  else if (kind === 'dex') c.dex += n;
  else if (kind === 'thorns') c.thorns += n;
  else if (kind === 'energy') c.energy += n;
  else if (kind === 'maxEnergy') { c.energy += n; c.maxEnergy += n; }
  else if (kind === 'draw') drawCards(n);
  else if (kind === 'weakAll') livingFoes().forEach(f => { f.weak += n; });
  else if (kind === 'vulnAll') livingFoes().forEach(f => { f.vuln += n; });
  else if (kind === 'poisonAll') livingFoes().forEach(f => { f.poison += n; });
  else if (kind === 'dmgFirst') c.locketBonus += n;
}
function relicFx(when) {
  for (const id of G.run.relics) {
    const fx = RELIC_BY_ID[id] && RELIC_BY_ID[id].fx;
    if (fx && fx[0] === when) applyRelicFx(fx[1], fx[2]);
  }
}
// Heal, gold and energy/draw engines exhaust when played, so no battle can
// loop them through the discard pile for infinite HP, gold or turns.
// Starter-deck staples (Quick Shovel, Coal Toss, Patch the Boiler) stay
// recyclable; the per-turn draw cap bounds any cycle through them.
const EXHAUST_ON_PLAY = new Set([
  'second_wind', 'phoenix_ticket', 'ash_rebirth',
  'golden_spike', 'master_key',
  'stokers_rhythm', 'coal_reserve', 'overdrive', 'perfect_schedule',
  'pyre_ticket',
  'siding_sprint', 'sorting_yard', 'ash_absolution', 'full_steam',
  'second_match', 'night_mail', 'grand_signal',
  'ash_sifter', 'terminus_toll', 'second_departure',
  'platform_sprint', 'iron_timetable', 'ember_postage',
  // gen18 loop-prone cards exhaust too: heal, gold and energy/draw.
  'payday_whistle', 'night_deposit', 'second_shift', 'boiler_bounty',
  'ash_pension', 'express_refund', 'coal_dividend', 'dawn_allowance',
  'rest_car', 'sleeper_berth', 'mail_bonus', 'golden_hour',
  'ticket_window', 'lost_luggage', 'overtime_bell', 'coal_allowance',
  'stamp_lick', 'ember_reserve', 'ember_sprint', 'sorting_office',
  'station_clinic', 'ashen_breakfast', 'conductor_lunch',
  'grand_sorting', 'letter_from_dawn', 'ember_crown_rite', 'grand_bellows',
]);
const MAX_DRAW_PER_TURN = 16;
let fxSeq = 0;
// Screen shake graded by the blow: 1 nudge, 2 crit jolt, 3 huge-crit
// slam with a rotational kick. The renderer reads the timestamp.
function addShake(level) {
  if (level > 0) { G.shakeAt = Date.now(); G.shakeLevel = level; }
}
function addFloater(xPct, yPct, text, cls) {
  // Each number drifts on its own arc (deterministic from the sequence,
  // so staged frames never jump): damage sprays outward, gains rise.
  const dx = ((fxSeq * 37) % 45) - 22;
  G.floaters.push({ id: 'f' + (++fxSeq), x: xPct, y: yPct, text, cls: cls || '', dx });
  const keep = G.floaters.slice(-14); G.floaters = keep;
  setTimeout(() => { G.floaters = G.floaters.filter(f => f.id !== keep[keep.length - 1].id); if (G.screen === 'battle') render(); }, 1250);
}
// Where a foe actually stands on stage (percent of scene width), so arcs,
// bursts and damage numbers land on the body, not beside it.
function foeCenterX(index, count) {
  if (count === 1) return 86;
  if (count === 2) return index === 0 ? 62 : 87;
  return 40 + index * 23;
}
// Stage anchors, matched to the big conductor standing left of centre:
// his chest, the furnace door beside him, and the raised shovel blade
// every blow arcs out from.
const CONDUCTOR_X = 23, CONDUCTOR_Y = 57, FURNACE_X = 10, FURNACE_Y = 64;
const SHOVEL_X = 29, SHOVEL_Y = 43;
// One short-lived visual effect: a hit arc, a burn flight, a turn sweep.
// The renderer draws it; the engine only says what happened and where.
function addFx(fx) {
  fx.id = 'x' + (++fxSeq);
  G.fx.push(fx);
  G.fx = G.fx.slice(-10);
  setTimeout(() => {
    G.fx = G.fx.filter(f => f.id !== fx.id);
    if (G.screen === 'battle') render();
  }, fx.kind === 'burn' ? 900 : fx.kind === 'phase' ? 1500 : 720);
}
function makeFoe(id, floorScale) {
  const def = FOE_BY_ID[id];
  const hp = Math.round(def.hp * (floorScale || 1) * (0.92 + rng() * 0.16));
  return { def, hp, maxHp: hp, block: 0, str: 0, vuln: 0, weak: 0, poison: 0,
    moveIdx: rngInt(def.moves.length), flash: 0, moves: def.moves,
    phase2: false, phase3: false };
}
function startBattle(foeIds, kind) {
  // Ascension rungs 1, 5, 9 and 17 make every haunter heavier, and
  // rung 20 — THE LAST LINE — fattens the boss once more; rung 0 is
  // the balanced base run and is never scaled.
  const asc = G.run.ascension || 0;
  const ascHp = (asc >= 1 ? 1.1 : 1) * (asc >= 5 ? 1.1 : 1)
    * (asc >= 9 ? 1.1 : 1) * (asc >= 17 ? 1.1 : 1)
    * (asc >= 20 && kind === 'boss' ? 1.1 : 1);
  const scale = (1 + Math.max(0, G.run.floor - 1) * 0.09) * ascHp;
  G.combat = {
    kind, foes: foeIds.map(id => makeFoe(id,
      kind === 'boss' ? ascHp : kind === 'elite' ? scale * 1.12 : scale)),
    drawPile: shuffled(G.run.deck.map(c => ({ ...c }))), hand: [], discard: [], exhaust: [],
    energy: 3, maxEnergy: 3, ember: 0, block: 0, str: 0, dex: 0, thorns: 0,
    weakP: 0, vulnP: 0, vulnFresh: 0, turn: 1, burnMode: false, burns: 0, target: 0,
    over: false, busy: false, drawnThisTurn: 0, log: [],
    powers: {}, cardsPlayed: 0, burnsThisTurn: 0, lastX: 0, nextBlock: 0,
    veilUsed: false, locketUsed: false, locketBonus: 0,
  };
  G.floaters = []; G.fx = []; G.showDeck = false; G.pileView = null; G.menuOpen = false;
  const c = G.combat;
  if (hasRelic('brass_key')) { c.energy += 1; c.maxEnergy += 1; }
  if (hasRelic('iron_lantern')) c.block += 8;
  if (hasRelic('coal_heart')) c.ember += 3;
  if (hasRelic('furnace_tooth')) c.str += 1;
  if (hasRelic('soot_veil_pin')) c.dex += 1;
  if (hasRelic('thorn_ticket')) c.thorns += 3;
  if (hasRelic('thorn_crown')) c.thorns += 6;
  if (hasRelic('ash_censer')) c.foes.forEach(f => { f.poison += 2; });
  if (hasRelic('ash_ward')) c.block += 12;
  if (hasRelic('thorn_lantern')) { c.thorns += 5; c.block += 5; }
  if (hasRelic('furnace_valve')) c.ember += 3;
  if (hasRelic('ember_veil')) c.foes.forEach(f => { f.vuln += 1; });
  if (hasRelic('dawn_pin')) { c.str += 1; c.dex += 1; }
  if (hasRelic('porters_bell') && (kind === 'elite' || kind === 'boss')) c.block += 10;
  if (hasRelic('flare_kit')) c.foes.forEach(f => { f.weak += 1; });
  if (hasRelic('departure_whistle')) c.energy += 1;
  if (hasRelic('platform_charm')) c.block += 3 * G.run.act;
  if (hasRelic('dawn_bell')) c.foes.forEach(f => { f.weak += 1; f.vuln += 1; });
  if (hasRelic('siding_lamp')) { c.block += 6; c.ember += 1; }
  if (hasRelic('thorn_parasol')) c.thorns += 8;
  if (hasRelic('furnace_mirror')) c.foes.forEach(f => { f.poison += 3; });
  if (hasRelic('signal_crown')) { c.str += 1; c.dex += 1; c.ember += 1; }
  if (hasRelic('ember_scuttle')) { c.ember += 2; c.block += 4; }
  relicFx('start');
  if (kind === 'elite' || kind === 'boss') relicFx('eliteStart');
  // The deep line hits harder, not just longer: +1 Strength per act past I.
  if (kind !== 'boss') c.foes.forEach(f => { f.str += Math.max(0, G.run.act - 1); });
  // Ascension 2 and 10 sharpen every foe; rungs 5 and 18 sharpen
  // elites (and at 18 the boss), and rung 20 sharpens the boss again.
  if (asc >= 2) c.foes.forEach(f => { f.str += 1; });
  if (asc >= 10) c.foes.forEach(f => { f.str += 1; });
  if (asc >= 5 && kind === 'elite') c.foes.forEach(f => { f.str += 1; });
  if (asc >= 18 && kind !== 'battle') c.foes.forEach(f => { f.str += 1; });
  if (asc >= 20 && kind === 'boss') c.foes.forEach(f => { f.str += 1; });
  if (hasRelic('saints_scuttle')) G.run.hp = Math.min(G.run.maxHp, G.run.hp + 4);
  drawCards(5 + (hasRelic('signal_bell') ? 1 : 0) + (hasRelic('departure_bell') ? 2 : 0));
  G.fx = [];
  G.screen = 'battle';
  battleLog('The furnace door slams. ' + c.foes.map(f => f.def.name).join(' and ') + ' block the line!');
  // Named foes speak first: the predecessor, the widow, the abbot.
  const named = c.foes.find(f => STORY.foeLines[f.def.id]);
  if (named) battleLog(STORY.foeLines[named.def.id]);
  // The boss has counted your burns all the way down the line.
  if (kind === 'boss') {
    const burns = G.run.stats.burns;
    battleLog(burns >= 40
      ? '"You burned ' + burns + ' possibilities to reach me," it says. "Burn one more."'
      : burns >= 15
        ? '"Only ' + burns + ' cards burned?" The furnace door yawns. "You are still holding back."'
        : '"You kept every card," it says. "Then the fire will keep you."');
  }
}
// Death is one door: record what killed the conductor for the ending
// screen, clear the save, and stop the fight.
function die(cause) {
  if (G.screen === 'gameover') return; // death is one door, opened once
  if (cause) G.run.deathCause = cause;
  if (G.combat) G.combat.over = true;
  G.screen = 'gameover';
  recordCareer(false);
  clearSave();
  SFX.lose();
  render();
}
function noteFoeDeath(foe) {
  if (foe.hp <= 0 && !foe.countedDead) {
    foe.countedDead = true;
    G.run.stats.foesSlain += 1;
    if (foe.def.tier === 'elite') {
      G.run.stats.elitesSlain = (G.run.stats.elitesSlain || 0) + 1;
    }
    battleLog(foe.def.name + ' crumbles into ash.');
    // Death is a shatter, not a fade: a white-hot burst where it stood
    // and the word ASH over the pile it leaves behind.
    const idx = G.combat ? G.combat.foes.indexOf(foe) : 0;
    const sx = foeCenterX(Math.max(0, idx), G.combat ? G.combat.foes.length : 1);
    addFx({ kind: 'burst', x: sx, y: 46, big: true, huge: foe.def.tier !== 'normal' });
    addFloater(sx, 30, '💥 ASH!', 'floater-ash');
    addShake(foe.def.tier !== 'normal' ? 3 : 2);
    SFX.death(foe.def.tier !== 'normal');
    return true;
  }
  return false;
}
function battleLog(msg) { if (G.combat) { G.combat.log.unshift(msg); G.combat.log = G.combat.log.slice(0, 4); } }
// Bosses speak once per situation, reading the board as it stands.
function bossSay(foe, key) {
  const c = G.combat;
  const lines = STORY.bossLines[foe.def.id];
  if (!lines || !lines[key]) return;
  c.bossSaid = c.bossSaid || {};
  if (c.bossSaid[key]) return;
  c.bossSaid[key] = true;
  battleLog(lines[key]);
}
// A boss changes phase at half health, then again at quarter health:
// new intents, a summoned haunter, a ward of Block, +2 Strength, and a
// transformation scene. A blow that crosses both lines triggers both,
// in order. Never on a killing blow.
function checkBossPhase(foe) {
  const phases = BOSS_PHASES[foe.def.id];
  if (!phases || foe.hp <= 0) return;
  if (!foe.phase2 && foe.hp <= foe.maxHp / 2) {
    foe.phase2 = true;
    enterBossPhase(foe, phases, 'phase2');
  }
  if (foe.phase2 && !foe.phase3 && foe.hp <= foe.maxHp / 4) {
    foe.phase3 = true;
    enterBossPhase(foe, phases.phase3, 'phase3');
  }
}
function enterBossPhase(foe, phase, key) {
  foe.moves = phase.moves;
  foe.moveIdx = 0;
  foe.str += 2;
  foe.block += phase.ward || 0;
  if (phase.summon && G.combat.foes.length < 3) {
    G.combat.foes.push(makeFoe(phase.summon, 1));
  }
  battleLog(phase.name + ' — ' + foe.def.name + ' changes its rhythm!');
  bossSay(foe, key);
  // Phase change is a transformation scene: a full-width banner sweeps
  // the stage, the boss bursts white-hot and keeps a burning rim and a
  // bigger silhouette for the rest of the fight (see .foe-phase2/3).
  addFx({ kind: 'phase', label: '⚠ ' + phase.name + ' ⚠' });
  addFx({ kind: 'burst', x: foeCenterX(G.combat.foes.indexOf(foe),
    G.combat.foes.length), y: 44, big: true, huge: true });
  addFloater(50, 24, phase.name + '!', 'floater-moment floater-moment-3');
  addShake(3);
  SFX.phase(key === 'phase3');
}
// Persistent Powers: stacks live in c.powers, triggers fire here.
function powerStacks(id) { return (G.combat && G.combat.powers[id]) || 0; }
function triggerTurnPowers() {
  const c = G.combat;
  const p = c.powers;
  if (p.burning_heart) c.ember += p.burning_heart;
  if (p.ashen_crown) c.ember += p.ashen_crown;
  if (p.perpetual_stoker) { c.ember += p.perpetual_stoker; drawCards(1); }
  if (p.iron_lungs) c.block += p.iron_lungs;
  if (p.signal_tower_rite) c.block += p.signal_tower_rite;
  if (p.iron_garden) {
    c.block += c.thorns;
    if (p.iron_garden >= 2) c.thorns += 2;
  }
  if (p.thorn_coat) c.thorns += p.thorn_coat;
  if (p.widows_garden) c.thorns += p.widows_garden;
  if (p.dawn_chorus) { c.ember += p.dawn_chorus >= 9 ? 2 : 1; c.block += p.dawn_chorus; }
  if (p.living_locomotive) c.str += p.living_locomotive;
  if (p.conductors_promise) {
    drawCards(1);
    if (p.conductors_promise >= 2) healPlayer(2);
  }
  if (p.furnace_saint) healPlayer(p.furnace_saint);
  if (p.unburnt_name) healPlayer(p.unburnt_name);
  if (p.ember_tithe && c.ember >= p.ember_tithe) c.energy += 1;
  // Departure Board reads the same battle clock as the Departure cards.
  if (p.departure_board) c.block += Math.min(c.turn, 5) * p.departure_board;
  if (p.kiln_breath) livingFoes().forEach(f => { f.poison += p.kiln_breath; });
  if (p.platform_lamp) livingFoes().forEach(f => {
    f.weak += p.platform_lamp + (hasRelic('signalmans_oath') ? 1 : 0);
  });
  // gen18 Powers: wages, hedges, sorting and the signal choir.
  if (p.ash_harvest) { G.run.gold += p.ash_harvest; G.run.stats.goldEarned += p.ash_harvest; }
  if (p.thorn_choir) { c.thorns += p.thorn_choir; c.block += p.thorn_choir; }
  if (p.signal_choir) livingFoes().forEach(f => { f.vuln += p.signal_choir; });
  if (p.night_sorting && G.run.hp * 2 <= G.run.maxHp) drawCards(p.night_sorting);
  if (p.dawn_ledger) { G.run.gold += p.dawn_ledger; healPlayer(2); }
  if (c.nextBlock > 0) { c.block += c.nextBlock; c.nextBlock = 0; }
}
function triggerBurnPowers() {
  const c = G.combat;
  if (c.powers.second_furnace) c.block += c.powers.second_furnace;
  if (c.powers.ash_ledger) {
    drawCards(1);
    if (c.powers.ash_ledger >= 2) c.block += 2;
  }
  if (hasRelic('ember_astrolabe')) c.block += 3;
  if (c.powers.coal_psalm) healPlayer(c.powers.coal_psalm);
  if (c.powers.furnace_choir) {
    livingFoes().slice().forEach(f => {
      f.hp -= c.powers.furnace_choir; f.flash = Date.now();
      if (!noteFoeDeath(f)) checkBossPhase(f);
    });
    battleLog('The Furnace Choir sings: ' + c.powers.furnace_choir + ' to ALL foes.');
  }
  if (c.powers.smolder_choir) livingFoes().forEach(f => { f.poison += c.powers.smolder_choir; });
  if (c.powers.bellows_rite && c.burnsThisTurn === 1) c.ember += c.powers.bellows_rite;
  if (c.powers.postmistress && c.burnsThisTurn === 1) c.block += c.powers.postmistress;
}
function drawCards(n) {
  const c = G.combat;
  for (let i = 0; i < n; i++) {
    if (c.hand.length >= 10) return;
    if (c.drawnThisTurn >= MAX_DRAW_PER_TURN) {
      battleLog('The furnace overheats — no more draw this turn.');
      return;
    }
    if (!c.drawPile.length) { if (!c.discard.length) return; c.drawPile = shuffled(c.discard); c.discard = []; }
    c.hand.push(c.drawPile.pop());
    c.drawnThisTurn += 1;
  }
}
function playerVuln() { const c = G.combat; return c ? c.vulnP + c.vulnFresh : 0; }
function livingFoes() { return G.combat.foes.filter(f => f.hp > 0); }
function currentTarget() {
  const c = G.combat;
  if (c.foes[c.target] && c.foes[c.target].hp > 0) return c.foes[c.target];
  const i = c.foes.findIndex(f => f.hp > 0); c.target = Math.max(0, i); return c.foes[c.target];
}
function dealDamageToFoe(foe, base, ignoreBlock) {
  const c = G.combat;
  // Cinder Locket: +6 on the first damage instance of the first attack.
  if (c.locketBonus > 0) { base += c.locketBonus; c.locketBonus = 0; }
  let dmg = base + c.str + c.ember;
  if (c.weakP > 0) dmg = Math.floor(dmg * 0.75);
  if (foe.vuln > 0) dmg = Math.floor(dmg * 1.5);
  dmg = Math.max(0, dmg);
  let dealt = dmg;
  if (!ignoreBlock && foe.block > 0) { const absorbed = Math.min(foe.block, dmg); foe.block -= absorbed; dealt = dmg - absorbed; }
  // The ledger counts health actually removed, never overkill padding.
  const removed = Math.min(dealt, Math.max(0, foe.hp));
  G.run.stats.dmgDealt = (G.run.stats.dmgDealt || 0) + removed;
  G.run.stats.biggestHit = Math.max(G.run.stats.biggestHit || 0, removed);
  foe.hp -= dealt; foe.flash = Date.now();
  const idx = G.combat.foes.indexOf(foe);
  const fx = foeCenterX(idx, G.combat.foes.length);
  const big = dealt >= 18;
  const huge = dealt >= 35;
  foe.hitHuge = huge;
  // The blow itself: an arc from the conductor's shovel, a burst and a
  // spray of sparks where it lands, the foe flashing white and recoiling.
  // A huge crit slows the number down: it slams in oversized, holds,
  // then drifts — the closest a still frame gets to slow motion.
  addFx({ kind: 'hit', fromX: SHOVEL_X, fromY: SHOVEL_Y, x: fx, y: 44, big, huge });
  addFloater(fx, 25, dealt > 0 ? (big ? '-' + dealt + ' CRIT!' : '-' + dealt) : 'BLOCKED',
    huge ? 'floater-crit floater-crit-xl' : big ? 'floater-crit' : 'floater-dmg');
  SFX.hit(dealt);
  addShake(huge ? 3 : big ? 2 : dealt >= 9 ? 1 : 0);
  if (!noteFoeDeath(foe)) checkBossPhase(foe);
  return dealt;
}
function damagePlayer(base, sourceFoe) {
  const c = G.combat;
  let dmg = base;
  if (playerVuln() > 0) dmg = Math.floor(dmg * 1.5);
  if (hasRelic('iron_umbrella')) dmg = Math.max(0, dmg - 2);
  if (hasRelic('widows_veil') && !c.veilUsed && dmg > 1) {
    c.veilUsed = true; dmg = 1;
    battleLog("The Widow's Veil takes the blow for you.");
  }
  if (sourceFoe && c.powers.briar_boiler) c.thorns += c.powers.briar_boiler;
  if (sourceFoe && c.powers.iron_promise) c.block += c.powers.iron_promise;
  let dealt = dmg;
  if (c.block > 0) { const absorbed = Math.min(c.block, dmg); c.block -= absorbed; dealt = dmg - absorbed; }
  if (dealt > 0) {
    G.run.stats.dmgTaken = (G.run.stats.dmgTaken || 0) + dealt;
    G.run.hp -= dealt; SFX.hurt(dealt);
    addShake(dealt >= 16 ? 3 : dealt >= 8 ? 2 : 1);
    G.hurtFlash = Date.now();
    if (sourceFoe) {
      addFx({ kind: 'hit', hostile: true, fromX: foeCenterX(c.foes.indexOf(sourceFoe), c.foes.length),
        fromY: 44, x: CONDUCTOR_X, y: CONDUCTOR_Y, big: dealt >= 16 });
    }
    addFloater(20, 34, '-' + dealt, 'floater-hurt');
    if (sourceFoe) G.run.deathCause = 'Slain by ' + sourceFoe.def.name
      + ' on floor ' + G.run.floor + ' of the line.';
    if (G.run.hp <= 0 && hasRelic('phoenix_feather') && !G.run.phoenixUsed) {
      G.run.phoenixUsed = true; G.run.hp = 20;
      addFloater(20, 24, 'PHOENIX FEATHER!', 'floater-heal'); battleLog('The Phoenix Feather burns instead of you.');
    }
  } else { addFloater(20, 34, 'BLOCKED', 'floater-block'); SFX.block(); }
  if (sourceFoe && c.thorns > 0 && sourceFoe.hp > 0) {
    sourceFoe.hp -= c.thorns; sourceFoe.flash = Date.now();
    const tx = foeCenterX(G.combat.foes.indexOf(sourceFoe), G.combat.foes.length);
    addFx({ kind: 'burst', x: tx, y: 46, big: false });
    addFloater(tx, 36, '-' + c.thorns + ' thorns', 'floater-dmg');
    SFX.thorns();
    if (sourceFoe.hp <= c.thorns) battleLog(sourceFoe.def.name + ' breaks on the thorns.');
    if (!noteFoeDeath(sourceFoe)) checkBossPhase(sourceFoe);
  }
  return dealt;
}
function applyFxList(fx, targetFoe) {
  const c = G.combat;
  for (const [kind, n, extra] of fx) {
    if (kind === 'dmg') { if (targetFoe && targetFoe.hp > 0) dealDamageToFoe(targetFoe, n); }
    else if (kind === 'emberDmg') { if (targetFoe && targetFoe.hp > 0) dealDamageToFoe(targetFoe, c.ember * n - c.str - c.ember); }
    else if (kind === 'dmgAll') livingFoes().slice().forEach(f => dealDamageToFoe(f, n));
    else if (kind === 'block') { c.block += n + c.dex; addFloater(20, 42, '+' + (n + c.dex) + ' BLOCK', 'floater-block'); SFX.block(); }
    else if (kind === 'draw') drawCards(n);
    else if (kind === 'energy') { c.energy += n; if (n > 0) addFloater(13, 62, '+' + n + ' ENERGY', 'floater-energy'); }
    else if (kind === 'ember') { c.ember = Math.max(0, c.ember + n); if (n > 0) addFloater(20, 52, '+' + n + ' EMBER 🔥', 'floater-ember'); }
    else if (kind === 'str') { c.str += n; addFloater(20, 46, '+' + n + ' STRENGTH', 'floater-buff'); }
    else if (kind === 'dex') { c.dex += n; addFloater(20, 46, '+' + n + ' DEXTERITY', 'floater-buff'); }
    else if (kind === 'thorns') { c.thorns += n; addFloater(20, 46, '+' + n + ' THORNS', 'floater-buff'); }
    else if (kind === 'heal') { healPlayer(n); }
    else if (kind === 'loseHp') {
      G.run.hp -= n; addFloater(20, 34, '-' + n, 'floater-hurt');
      if (G.run.hp <= 0 && hasRelic('phoenix_feather') && !G.run.phoenixUsed) {
        G.run.phoenixUsed = true; G.run.hp = 20;
        addFloater(20, 24, 'PHOENIX FEATHER!', 'floater-heal');
      }
    }
    else if (kind === 'maxHp') { G.run.maxHp += n; }
    else if (kind === 'gold') { G.run.gold += n; addFloater(20, 58, '+' + n + ' GOLD', 'floater-gold'); SFX.coin(); }
    else if (kind === 'vuln') { if (targetFoe) targetFoe.vuln += n + (hasRelic('signalmans_oath') ? 1 : 0); }
    else if (kind === 'vulnAll') livingFoes().forEach(f => f.vuln += n + (hasRelic('signalmans_oath') ? 1 : 0));
    else if (kind === 'weakAll') livingFoes().forEach(f => f.weak += n + (hasRelic('signalmans_oath') ? 1 : 0));
    else if (kind === 'weak') { if (targetFoe) targetFoe.weak += n + (hasRelic('signalmans_oath') ? 1 : 0); }
    else if (kind === 'poison') { if (targetFoe) { targetFoe.poison += n; addFloater(foeCenterX(c.foes.indexOf(targetFoe), c.foes.length), 36, n + ' SMOLDER', 'floater-ember'); } }
    else if (kind === 'poisonAll') livingFoes().forEach(f => { f.poison += n; });
    // --- second-batch mechanics: powers, combo, X, archetype scaling ---
    else if (kind === 'power') {
      // fx row is ['power', cardId, stacks]; playing it twice keeps the
      // stronger stack rather than doubling a runaway engine.
      c.powers[n] = Math.max(c.powers[n] || 0, extra || 1);
      addFloater(20, 46, 'POWER!', 'floater-buff');
      SFX.power();
      battleLog('Power kindled: ' + CARD_BY_ID[n].name + '.');
    }
    else if (kind === 'comboDmg') { if (c.cardsPlayed >= 2 && targetFoe && targetFoe.hp > 0) { comboFx(); dealDamageToFoe(targetFoe, n); } }
    else if (kind === 'comboDraw') { if (c.cardsPlayed >= 2) { comboFx(); drawCards(n); } }
    else if (kind === 'comboEnergy') { if (c.cardsPlayed >= 2) { comboFx(); c.energy += n; addFloater(13, 62, '+' + n + ' ENERGY', 'floater-energy'); } }
    // Echo: the bonus lands only if another card already sounded this turn.
    else if (kind === 'echoEnergy') { if (c.cardsPlayed >= 1) { echoFx(); c.energy += n; addFloater(13, 62, '+' + n + ' ENERGY', 'floater-energy'); } }
    else if (kind === 'echoEmber') { if (c.cardsPlayed >= 1) { c.ember += n; addFloater(20, 52, '+' + n + ' EMBER 🔥', 'floater-ember'); } }
    else if (kind === 'echoDraw') { if (c.cardsPlayed >= 1) { echoFx(); drawCards(n); } }
    else if (kind === 'echoThorns') { if (c.cardsPlayed >= 1) { echoFx(); c.thorns += n; addFloater(20, 46, '+' + n + ' THORNS', 'floater-buff'); } }
    else if (kind === 'echoBlock') { if (c.cardsPlayed >= 1) { const gain = n + c.dex; c.block += gain; addFloater(20, 42, '+' + gain + ' BLOCK', 'floater-block'); SFX.block(); } }
    else if (kind === 'emberGateVuln') { if (c.ember >= n && targetFoe && targetFoe.hp > 0) targetFoe.vuln += extra + (hasRelic('signalmans_oath') ? 1 : 0); }
    else if (kind === 'xDmg') { for (let i = 0; i < c.lastX; i++) if (targetFoe && targetFoe.hp > 0) dealDamageToFoe(targetFoe, n); }
    else if (kind === 'xDmgAll') { for (let i = 0; i < c.lastX; i++) livingFoes().slice().forEach(f => dealDamageToFoe(f, n)); }
    else if (kind === 'xBlock') { c.block += n * c.lastX + c.dex; addFloater(20, 42, '+' + (n * c.lastX + c.dex) + ' BLOCK', 'floater-block'); }
    else if (kind === 'xDraw') drawCards(c.lastX * n);
    else if (kind === 'xDrawPlus') drawCards(c.lastX * n + 1);
    else if (kind === 'xEmber') { c.ember += c.lastX * n; addFloater(20, 52, '+' + (c.lastX * n) + ' EMBER 🔥', 'floater-ember'); }
    else if (kind === 'emberPerBurn') { c.ember += c.burnsThisTurn * n; if (c.burnsThisTurn) addFloater(20, 52, '+' + (c.burnsThisTurn * n) + ' EMBER 🔥', 'floater-ember'); }
    else if (kind === 'burnScale') { if (targetFoe && targetFoe.hp > 0 && c.burnsThisTurn) dealDamageToFoe(targetFoe, c.burnsThisTurn * n - c.str - c.ember); }
    else if (kind === 'burnRandom') {
      for (let i = 0; i < n && c.hand.length; i++) burnHandCard(rngInt(c.hand.length), true);
    }
    else if (kind === 'emberEcho') { const gain = Math.floor(c.ember / n); c.ember += gain; if (gain) addFloater(20, 52, '+' + gain + ' EMBER 🔥', 'floater-ember'); }
    else if (kind === 'emberBlock') { const gain = c.ember * n + c.dex; c.block += gain; addFloater(20, 42, '+' + gain + ' BLOCK', 'floater-block'); SFX.block(); }
    else if (kind === 'emberSmolder') { if (targetFoe) targetFoe.poison += c.ember * n; }
    else if (kind === 'thornsStrike') { if (targetFoe && targetFoe.hp > 0) dealDamageToFoe(targetFoe, c.thorns * n - c.str - c.ember); }
    else if (kind === 'handStrike') { if (targetFoe && targetFoe.hp > 0) dealDamageToFoe(targetFoe, c.hand.length * n - c.str - c.ember); }
    else if (kind === 'nextBlock') { c.nextBlock += n; addFloater(20, 42, 'NEXT TURN +' + n + ' BLOCK', 'floater-block'); }
    // Departure: the timetable pays out by the turn, capped at five —
    // from turn 3 the payout is announced as the moment it is.
    else if (kind === 'turnStrike') { if (targetFoe && targetFoe.hp > 0) { departureFx(); dealDamageToFoe(targetFoe, Math.min(c.turn, 5) * n - c.str - c.ember); } }
    else if (kind === 'turnBlock') { departureFx(); const gain = Math.min(c.turn, 5) * n + c.dex; c.block += gain; addFloater(20, 42, '+' + gain + ' BLOCK', 'floater-block'); SFX.block(); }
    else if (kind === 'turnStrikeAll') { departureFx(); const base = Math.min(c.turn, 5) * n - c.str - c.ember; livingFoes().slice().forEach(f => dealDamageToFoe(f, base)); }
    // gen18 axes: spend the fire, strike with the wall, gates that
    // read Ember, burns or the battle clock before paying out.
    else if (kind === 'spendEmberDmg') {
      const spent = c.ember; c.ember = 0;
      if (targetFoe && targetFoe.hp > 0 && spent) dealDamageToFoe(targetFoe, spent * n - c.str);
      if (spent) battleLog('Spent ' + spent + ' Ember in one white flash.');
    }
    else if (kind === 'spendEmberBlock') {
      const spent = c.ember; c.ember = 0;
      const gain = spent * n + c.dex; c.block += gain;
      addFloater(20, 42, '+' + gain + ' BLOCK', 'floater-block'); SFX.block();
    }
    else if (kind === 'blockStrike') { if (targetFoe && targetFoe.hp > 0) dealDamageToFoe(targetFoe, c.block * n - c.str - c.ember); }
    else if (kind === 'comboBlock') { if (c.cardsPlayed >= 2) { comboFx(); c.block += n + c.dex; } }
    else if (kind === 'comboEmber') { if (c.cardsPlayed >= 2) { comboFx(); c.ember += n; } }
    else if (kind === 'echoDmg') { if (c.cardsPlayed >= 1 && targetFoe && targetFoe.hp > 0) { echoFx(); dealDamageToFoe(targetFoe, n); } }
    else if (kind === 'emberGateDraw') { if (c.ember >= n) drawCards(extra); }
    else if (kind === 'burnGateBlock') { if (c.burnsThisTurn >= 1) { c.block += n + c.dex; SFX.block(); } }
    else if (kind === 'burnGateDraw') { if (c.burnsThisTurn >= 1) drawCards(n); }
    else if (kind === 'burnGateHeal') { if (c.burnsThisTurn >= 1) healPlayer(n); }
    else if (kind === 'turnGateDraw') { if (c.turn >= n) { departureFx(); drawCards(extra); } }
    else if (kind === 'curseAdd') {
      c.discard.push(makeCardInstance(n));
      battleLog(CARD_BY_ID[n].name + ' settles into your discard pile.');
    }
  }
}
// Archetype chains announce themselves: a Combo landing, a burn chain
// climbing, white heat reached — the log and a floater say the deck did it.
// Banners are graded by the count behind them: ×2 is the cream pill,
// ×3–4 grows and gilds, ×5 and up is the full sunburst banner, so the
// size of the moment is readable before the words are.
function momentCls(count) {
  return 'floater-moment' + (count >= 5 ? ' floater-moment-3'
    : count >= 3 ? ' floater-moment-2' : '');
}
function addMoment(text, count) {
  addFloater(50, 31, text, momentCls(count));
}
function comboFx() {
  const count = G.combat.cardsPlayed + 1;
  addMoment('🔥 COMBO ×' + count + '!', count);
  battleLog('Combo! The timetable clicks into place.');
  SFX.combo(count);
}
function echoFx() {
  const count = G.combat.cardsPlayed + 1;
  addMoment('🔔 ECHO ×' + count + '!', count);
  battleLog('Echo! The second bell answers the first.');
  SFX.echo(count);
}
function departureFx() {
  const turn = Math.min(G.combat.turn, 5);
  if (turn < 3) return;
  addMoment('🚂 DEPARTURE ×' + turn + '!', turn);
  battleLog('Departure ×' + turn + ' — the timetable pays out.');
  SFX.departure(turn);
}
function healPlayer(n) {
  const before = G.run.hp;
  G.run.hp = Math.min(G.run.maxHp, G.run.hp + n);
  if (G.run.hp > before) { addFloater(20, 28, '+' + (G.run.hp - before) + ' HP', 'floater-heal'); SFX.heal(); }
}
function playCard(handIndex) {
  const c = G.combat; if (!c || c.over || c.busy) return;
  const inst = c.hand[handIndex]; if (!inst) return;
  if (c.burnMode) { burnCard(handIndex); return; }
  const def = cardDef(inst);
  if (def.type === 'curse') {
    battleLog(cardName(inst) + ' cannot be played — burn it in the furnace!');
    SFX.click(); render(); return;
  }
  if (def.cost === 'X') {
    if (c.energy < 1) { battleLog('An X card needs at least 1 energy — burn a card!'); SFX.click(); render(); return; }
    c.lastX = c.energy;
    c.energy = 0;
  } else {
    if (def.cost > c.energy) { battleLog('Not enough energy — burn a card in the furnace!'); SFX.click(); render(); return; }
    c.energy -= def.cost;
  }
  c.hand.splice(handIndex, 1);
  SFX.card(def.type);
  battleLog('You play ' + cardName(inst) + (def.cost === 'X' ? ' for X=' + c.lastX : '') + '.');
  if (def.type === 'attack' && !c.locketUsed) {
    c.locketUsed = true;
    c.locketBonus = (hasRelic('cinder_locket') ? 6 : 0) + (hasRelic('dawn_locket') ? 10 : 0);
    relicFx('firstAttack');
    if (c.locketBonus) battleLog('The lockets flare: +' + c.locketBonus + ' damage.');
  }
  applyFxList(cardFx(inst), currentTarget());
  c.locketBonus = 0;
  c.cardsPlayed += 1;
  G.run.stats.cardsPlayed += 1;
  if (def.type === 'power' || EXHAUST_ON_PLAY.has(def.id)) c.exhaust.push(inst);
  else c.discard.push(inst);
  afterPlayerAction();
}
function burnCard(handIndex) {
  const c = G.combat; if (!c || c.over || c.busy) return;
  if (!c.hand[handIndex]) return;
  burnHandCard(handIndex, false);
  c.burnMode = false;
  render();
}
// One card into the furnace, by choice or by a card effect: +1 energy,
// +1 Ember, Power and relic hooks fire, the card is gone for the battle.
function burnHandCard(handIndex, byEffect) {
  const c = G.combat;
  const inst = c.hand[handIndex]; if (!inst) return;
  const fromX = 50 + (handIndex - (c.hand.length - 1) / 2) * 9;
  addFx({ kind: 'burn', fromX, fromY: 118, x: FURNACE_X, y: FURNACE_Y,
    label: cardName(inst), chain: c.burnsThisTurn + 1 });
  c.hand.splice(handIndex, 1);
  c.exhaust.push(inst);
  c.burns += 1; c.burnsThisTurn += 1;
  G.run.stats.burns += 1;
  let gained = 1;
  if (hasRelic('last_match') && c.burns === 1) gained = 2;
  if (c.powers.evercoal && c.burnsThisTurn === 1) {
    gained += 1;
    if (c.powers.evercoal >= 2) c.ember += 1;
  }
  c.energy += gained;
  c.ember += 1 + (hasRelic('quiet_coal') ? 1 : 0);
  // Mara's Night Mail passive and the Ashen Thimble ride the same burn.
  if (G.run.conductor === 'mara' && c.burnsThisTurn === 1) {
    c.block += 3;
    addFloater(20, 42, '+3 BLOCK — NIGHT MAIL', 'floater-block');
  }
  // Ivo's Glass Furnace passive: the first burn refracts into a card.
  if (G.run.conductor === 'ivo' && c.burnsThisTurn === 1) {
    drawCards(1);
    addFloater(20, 42, '+1 CARD — GLASS FURNACE', 'floater-buff');
  }
  if (cardDef(inst).type === 'curse' && hasRelic('ashen_thimble')) healPlayer(4);
  if (hasRelic('kiln_mittens')) healPlayer(1);
  relicFx('burn');
  if (c.burns === 1) relicFx('firstBurn');
  if (c.burnsThisTurn === 1) relicFx('firstBurnTurn');
  // Conductor-only Powers and the Mail Sack ride the first burn.
  if (c.burnsThisTurn === 1 && c.powers.furnace_oath) {
    c.str += 1;
    addFloater(20, 46, '+1 STRENGTH — OATH', 'floater-buff');
    if (c.powers.furnace_oath >= 2) drawCards(1);
  }
  if (c.burnsThisTurn === 1 && c.powers.magenta_scarf) healPlayer(c.powers.magenta_scarf);
  if (c.burnsThisTurn === 1 && c.powers.glass_furnace_rite) {
    drawCards(c.powers.glass_furnace_rite);
    c.ember += 1;
    addFloater(20, 46, 'PRISM REFRACTS — GLASS FURNACE', 'floater-buff');
  }
  if (c.burnsThisTurn === 1 && hasRelic('mail_sack')) {
    c.block += 4;
    addFloater(20, 42, '+4 BLOCK — MAIL SACK', 'floater-block');
  }
  if (c.powers.ash_tithe) {
    G.run.gold += c.powers.ash_tithe;
    G.run.stats.goldEarned += c.powers.ash_tithe;
    addFloater(20, 58, '+' + c.powers.ash_tithe + ' GOLD — TITHE', 'floater-gold');
  }
  SFX.burn(c.burnsThisTurn);
  addFloater(20, 55, 'BURNED! +' + gained + ' ENERGY 🔥', 'floater-ember');
  battleLog(cardName(inst) + ' feeds the fire: +' + gained + ' energy, +1 Ember.');
  if (c.burnsThisTurn >= 2) {
    addMoment('🔥 BURN CHAIN ×' + c.burnsThisTurn + '!', c.burnsThisTurn);
    battleLog('Burn chain ×' + c.burnsThisTurn + ' — the furnace roars.');
    SFX.combo(c.burnsThisTurn);
  }
  if (c.ember >= 6 && !c.whiteHeatShown) {
    c.whiteHeatShown = true;
    addMoment('☀ WHITE HEAT — EMBER ' + c.ember + '!', c.ember >= 10 ? 5 : 3);
    battleLog('White heat: every attack carries +' + c.ember + ' Ember.');
    SFX.whiteHeat();
  }
  triggerBurnPowers();
  if (hasRelic('stokers_glove')) drawCards(1);
  if (hasRelic('burners_mark') && c.burns === 1) drawCards(1);
  if (!livingFoes().length && !c.over) winBattle();
}
function usePotion(index) {
  const c = G.combat; if (!c || c.over || c.busy || !G.run.potions[index]) return;
  const potion = POTION_BY_ID[G.run.potions[index]];
  if (!potion) return; // a stale/unknown bottle is never drunk or lost
  G.run.potions.splice(index, 1);
  G.run.stats.potionsDrunk = (G.run.stats.potionsDrunk || 0) + 1;
  SFX.potion();
  battleLog('You drink ' + potion.name + '.');
  applyFxList(potion.fx, currentTarget());
  afterPlayerAction();
}
function afterPlayerAction() {
  if (G.run.hp <= 0) { die(G.run.deathCause || 'The furnace took more than it gave.'); return; }
  if (!livingFoes().length) { winBattle(); return; }
  render();
}
function winBattle() {
  const c = G.combat; if (!c || c.won) return; // victory pays out once
  c.won = true; c.over = true;
  SFX.win(c.kind === 'boss');
  // The win lands as a word before it lands as a reward screen: VICTORY
  // in furnace gold across the scene, sparks over the last ash pile.
  addFloater(50, 38, c.kind === 'boss' ? '☀ THE LINE IS FREE! ☀' : '🔥 VICTORY! 🔥',
    'floater-victory');
  addFx({ kind: 'burst', x: 50, y: 42, big: true, huge: true });
  if (hasRelic('ashen_compass')) G.run.hp = Math.min(G.run.maxHp, G.run.hp + 6);
  if (c.kind === 'elite' && hasRelic('pilgrims_boots')) {
    G.run.hp = Math.min(G.run.maxHp, G.run.hp + 10);
  }
  if (hasRelic('coal_magnet')) G.run.gold += 15;
  relicFx('win');
  if (c.kind === 'elite') relicFx('eliteWin');
  setTimeout(() => { makeRewards(c.kind); render(); }, 650);
  render();
}
function endTurn() {
  const c = G.combat; if (!c || c.over || c.busy) return;
  G.run.stats.turnsTaken = (G.run.stats.turnsTaken || 0) + 1;
  c.busy = true;
  c.burnMode = false;
  // Weak on the player ticks down as their turn ends, so a Weak applied
  // on the foes' turn actually weakens the player's next turn.
  if (c.weakP > 0) c.weakP -= 1;
  // A clean cut: speed lines sweep the scene, the hand is gone, foes move.
  // Retain cards stay; curses left unburned collect their price first.
  addFx({ kind: 'sweep' });
  SFX.sweep();
  for (const inst of c.hand) {
    if (inst.id === 'soot_curse') { c.weakP += 1; battleLog('The Soot Curse chokes you: 1 Weak.'); }
    else if (inst.id === 'cinder_curse') {
      G.run.hp -= 3; addFloater(20, 34, '-3 curse', 'floater-hurt');
      battleLog('The Cinder Curse burns you for 3 HP.');
      if (G.run.hp <= 0 && hasRelic('phoenix_feather') && !G.run.phoenixUsed) {
        G.run.phoenixUsed = true; G.run.hp = 20;
      }
    }
    else if (inst.id === 'rust_curse') {
      const lost = Math.min(6, G.run.gold); G.run.gold -= lost;
      battleLog('The Rust Curse eats ' + lost + ' gold.');
    }
    else if (inst.id === 'ash_curse') { c.vulnFresh += 1; battleLog('The Ash Curse marks you: 1 Vulnerable.'); }
    else if (inst.id === 'debt_curse') {
      const lost = Math.min(10, G.run.gold); G.run.gold -= lost;
      battleLog('The Debt Curse collects ' + lost + ' gold.');
    }
    else if (inst.id === 'ember_curse') {
      c.ember = Math.max(0, c.ember - 2);
      battleLog('The Ember Curse drinks 2 Ember.');
    }
  }
  if (G.run.hp <= 0) { die('Burned down by an unburned curse on floor ' + G.run.floor + '.'); return; }
  const kept = c.hand.filter(inst => cardDef(inst).retain);
  if (hasRelic('last_lantern') && !kept.length && c.hand.length) {
    kept.push(c.hand.find(inst => cardDef(inst).type !== 'curse') || c.hand[0]);
  }
  c.discard.push(...c.hand.filter(inst => !kept.includes(inst)));
  c.hand = kept;
  // Smolder burns before the foes move.
  for (const foe of livingFoes()) {
    if (foe.poison > 0) {
      const dmg = foe.poison + (hasRelic('spark_jar') ? 2 : 0);
      foe.hp -= dmg; foe.poison = Math.max(0, foe.poison - 1); foe.flash = Date.now();
      const sx = foeCenterX(c.foes.indexOf(foe), c.foes.length);
      addFx({ kind: 'burst', x: sx, y: 46, big: false });
      addFloater(sx, 32, '-' + dmg + ' smolder', 'floater-ember');
      if (!noteFoeDeath(foe)) checkBossPhase(foe);
    }
  }
  if (!livingFoes().length) { winBattle(); return; }
  render();
  setTimeout(foeTurn, 420);
}
function foeTurn() {
  const c = G.combat; if (!c || c.over) return;
  if (G.menuOpen) { setTimeout(foeTurn, 300); return; }
  // The boss reads the board before it moves: your fire, your wounds,
  // its own cracks. And from turn 9 the timetable tightens — +1 Strength
  // every turn, so no boss can be stalled out behind a wall of Block.
  const boss = c.foes.find(f => f.def.tier === 'boss' && f.hp > 0);
  if (boss) {
    if (c.ember >= 6) bossSay(boss, 'emberHigh');
    if (G.run.hp <= G.run.maxHp / 4) bossSay(boss, 'playerLow');
    if (boss.hp <= boss.maxHp / 4) bossSay(boss, 'bossLow');
    if (c.turn >= 9) {
      boss.str += 1;
      bossSay(boss, 'enrage');
      battleLog(boss.def.name + ' grows stronger — the timetable tightens (+1 Strength).');
      addFloater(foeCenterX(c.foes.indexOf(boss), c.foes.length), 26,
        '▲ ENRAGED +1 STR', 'floater-hurt');
    }
  }
  for (const foe of c.foes) {
    if (!livingFoes().length) { winBattle(); return; }
    if (foe.hp <= 0) continue;
    foe.block = 0;
    const move = foe.moves[foe.moveIdx % foe.moves.length];
    foe.moveIdx += 1;
    if (move.kind === 'attack') {
      const per = Math.max(0, Math.round((move.n + foe.str) * (foe.weak > 0 ? 0.75 : 1)));
      for (let h = 0; h < move.hits; h++) {
        if (G.run.hp <= 0 || foe.hp <= 0) break;
        damagePlayer(per, foe);
      }
      battleLog(foe.def.name + ' attacks for ' + per + (move.hits > 1 ? ' × ' + move.hits : '') + '.');
    } else if (move.kind === 'toll') {
      // The Final Toll: priced like an attack, and whatever lands past
      // Block stamps a curse into your discard — block it all or pay.
      const per = Math.max(0, Math.round((move.n + foe.str) * (foe.weak > 0 ? 0.75 : 1)));
      const dealt = damagePlayer(per, foe);
      if (dealt > 0 && G.run.hp > 0) {
        const curseIds = ['soot_curse', 'cinder_curse', 'rust_curse',
          'ash_curse', 'debt_curse', 'ember_curse'];
        c.discard.push(makeCardInstance(pick(curseIds)));
        addFloater(20, 40, '🎟 TOLL PAID — CURSED!', 'floater-hurt');
        battleLog(foe.def.name + ' collects its toll of ' + per + ' — and stamps a curse into your deck.');
      } else {
        battleLog(foe.def.name + ' demands its toll of ' + per + ' — blocked in full. No curse.');
      }
    } else if (move.kind === 'devour') {
      // The Black Sun eats your fire: Ember becomes its Strength and
      // wholeness. Hoarding Ember into this intent feeds the boss.
      const eaten = Math.min(c.ember, move.n);
      c.ember -= eaten;
      const gain = eaten > 0 ? Math.ceil(eaten / 2) : 2;
      foe.str += gain;
      foe.hp = Math.min(foe.maxHp, foe.hp + eaten * 2);
      addFloater(foeCenterX(c.foes.indexOf(foe), c.foes.length), 26,
        '☀ DEVOURED ' + eaten + ' EMBER', 'floater-hurt');
      battleLog(eaten > 0
        ? foe.def.name + ' devours ' + eaten + ' Ember: +' + gain + ' Strength, mends ' + eaten * 2 + '.'
        : foe.def.name + ' finds no Ember to devour and stokes itself: +2 Strength.');
      SFX.phase(false);
    } else if (move.kind === 'defend') { foe.block += move.n; battleLog(foe.def.name + ' guards +' + move.n + ' Block.'); }
    else if (move.kind === 'buff') { foe.str += move.n; battleLog(foe.def.name + ' stokes +' + move.n + ' Strength.'); }
    else if (move.kind === 'weak') { c.weakP += move.n; battleLog(foe.def.name + ' chokes you: ' + move.n + ' Weak.'); }
    else if (move.kind === 'vuln') { c.vulnFresh += move.n; battleLog(foe.def.name + ' marks you: ' + move.n + ' Vulnerable.'); }
    else if (move.kind === 'curse') {
      const curseIds = ['soot_curse', 'cinder_curse', 'rust_curse',
        'ash_curse', 'debt_curse', 'ember_curse'];
      for (let i = 0; i < move.n; i++) c.discard.push(makeCardInstance(pick(curseIds)));
      battleLog(foe.def.name + ' curses your deck!');
      addFloater(20, 40, 'CURSED!', 'floater-hurt');
    }
    if (foe.vuln > 0) foe.vuln -= 1;
    if (foe.weak > 0) foe.weak -= 1;
    if (G.run.hp <= 0) { die(); return; }
  }
  if (!livingFoes().length) { winBattle(); return; }
  c.turn += 1;
  // Wren's Signal Tower passive: the wall she builds is never quite
  // wasted — up to 6 Block carries into her next turn.
  const keptBlock = G.run.conductor === 'wren' ? Math.min(c.block, 6) : 0;
  c.block = keptBlock; c.energy = c.maxEnergy;
  if (keptBlock > 0) battleLog('Signal Tower: ' + keptBlock + ' Block held.');
  if (hasRelic('conductors_watch') && c.turn % 3 === 0) c.energy += 1;
  if (hasRelic('ashen_rosary')) healPlayer(2);
  if (hasRelic('coal_rosary')) healPlayer(3);
  // Vulnerable applied this foe turn starts counting from the next one.
  c.vulnP = Math.max(0, c.vulnP - 1) + c.vulnFresh;
  c.vulnFresh = 0;
  c.drawnThisTurn = 0;
  c.cardsPlayed = 0;
  c.burnsThisTurn = 0;
  c.busy = false;
  relicFx('turn');
  triggerTurnPowers();
  drawCards(5 + (hasRelic('glass_conductor') ? 1 : 0));
  SFX.turn();
  battleLog('Turn ' + c.turn + '. The train rolls on.');
  render();
}
