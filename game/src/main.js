// ROLE: boot and screen routing for EMBERLINE — title, story interludes,
// map, battle, reward and endings, full keyboard play (1–9, 0, B burn,
// E end turn, arrows target, A/S/D potions, M mute, Esc menu), the
// first-battle tutorial, a stage that scales to any window, and the four
// staged screenshot scenes rendered by the game itself.
'use strict';
const G = {
  screen: 'title', run: null, combat: null, reward: null, shop: null,
  event: null, eventResult: null, treasure: null, restDone: false, restNote: '',
  shopRemoveMode: false, storyCard: null, pendingNode: null,
  showDeck: false, pileView: null, menuOpen: false,
  floaters: [], fx: [], hurtFlash: 0,
  tutorialStep: 0, tutorialDone: false,
  ascensionPick: 0, conductorPick: 'ash', copiedLedger: false,
};
try { G.tutorialDone = localStorage.getItem('emberline-tutorial-done') === '1'; }
catch (e) { G.tutorialDone = false; }
function render() {
  const stage = document.getElementById('stage');
  if (G.screen === 'title') stage.innerHTML = titleHtml();
  else if (G.screen === 'bestiary') stage.innerHTML = bestiaryHtml();
  else if (G.screen === 'story') stage.innerHTML = storyHtml();
  else if (G.screen === 'map') stage.innerHTML = mapHtml();
  else if (G.screen === 'battle') stage.innerHTML = battleHtml();
  else if (G.screen === 'reward') stage.innerHTML = rewardHtml();
  else if (G.screen === 'rest') stage.innerHTML = restHtml();
  else if (G.screen === 'shop') stage.innerHTML = shopHtml();
  else if (G.screen === 'event') stage.innerHTML = eventHtml();
  else if (G.screen === 'treasure') stage.innerHTML = treasureHtml();
  else if (G.screen === 'victory') stage.innerHTML = endHtml(true);
  else if (G.screen === 'gameover') stage.innerHTML = endHtml(false);
}
function startNewRun(seed) {
  ensureAudio(); SFX.turn();
  clearSave();
  G.copiedLedger = false;
  newRun(seed, Math.min(G.ascensionPick || 0, ascensionUnlocked()),
    G.conductorPick || 'ash');
  G.tutorialStep = 0;
  // The opening beat: why this train runs, before the first room.
  G.storyCard = STORY.opening;
  G.pendingNode = null;
  G.screen = 'story';
  render();
}
function startDailyRun() { startNewRun(dailySeed()); }
function pickAscension(level) {
  G.ascensionPick = Math.min(level, ascensionUnlocked());
  SFX.click(); render();
}
function pickConductor(id) {
  G.conductorPick = conductorById(id).id;
  SFX.click(); render();
}
function openBestiary() { G.screen = 'bestiary'; SFX.click(); render(); }
function closeBestiary() { G.screen = 'title'; SFX.click(); render(); }
// The 1280x800 stage scales down (or up) to fit any window whole,
// never cropped; screenshots at exactly 1280x800 stay 1:1.
function fitStage() {
  const stage = document.getElementById('stage');
  if (!stage || !stage.style) return;
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  stage.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
}
window.addEventListener('resize', fitStage);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (G.screen === 'bestiary') { closeBestiary(); return; }
    if (G.menuOpen) { toggleMenu(); return; }
    if (G.pileView) { closePileView(); return; }
    if (G.showDeck) { toggleDeckView(); return; }
    if (G.screen === 'battle' && G.combat && G.combat.burnMode) { toggleBurnMode(); return; }
    if (G.run && G.screen !== 'title') { toggleMenu(); return; }
    return;
  }
  if (anyOverlayOpen()) return;
  if (e.key === 'm' || e.key === 'M') { toggleMute(); return; }
  if (G.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) { startNewRun(); return; }
  if (G.screen === 'story' && (e.key === 'Enter' || e.key === ' ')) { dismissStory(); return; }
  if (G.screen !== 'battle' || !G.combat || G.combat.over || G.combat.busy) return;
  if (e.key >= '1' && e.key <= '9') playCard(Number(e.key) - 1);
  else if (e.key === '0') playCard(9);
  else if (e.key === 'b' || e.key === 'B') toggleBurnMode();
  else if (e.key === 'e' || e.key === 'E') endTurn();
  else if (e.key === 'ArrowLeft') { e.preventDefault(); cycleTarget(-1); }
  else if (e.key === 'ArrowRight' || e.key === 'Tab') { e.preventDefault(); cycleTarget(1); }
  else if (e.key === 'a' || e.key === 'A') usePotion(0);
  else if (e.key === 's' || e.key === 'S') usePotion(1);
  else if (e.key === 'd' || e.key === 'D') usePotion(2);
});
function stagePresetRun(relicIds, deckIds, hp, floor, conductorId) {
  newRun(20261212, 0, conductorId || 'ash');
  G.run.relics = relicIds;
  G.run.deck = deckIds.map(id => makeCardInstance(id.replace('+', ''), id.endsWith('+')));
  G.run.hp = hp; G.run.floor = floor; G.run.gold = 187;
  G.run.act = floor <= 5 ? 1 : floor <= 10 ? 2 : 3;
  G.run.actsSeen = { 1: true, 2: true, 3: true };
  G.run.flags.bossIntroSeen = true;
  G.run.bossId = 'ashen_terminus';
  G.run.stats = { burns: 23, cardsPlayed: 61, foesSlain: 14, goldEarned: 412, startedAt: Date.now() - 24 * 60000 };
  G.tutorialDone = true;
  G.shotMode = true;
  G.run.potions = ['fire_potion', 'energy_potion', 'heal_potion'];
}
function shotCover() {
  stagePresetRun(
    ['coal_heart', 'iron_lantern', 'brass_key', 'stokers_glove', 'signal_bell', 'furnace_tooth', 'ashen_compass'],
    ['coal_shovel', 'cinder_cut+', 'furnace_blast', 'iron_plate', 'ember_rain', 'stokers_rhythm', 'ash_veil', 'molten_arc', 'brace', 'quick_shovel', 'coal_toss', 'lantern_smash', 'piston_punch', 'oil_can', 'coupling_chain', 'signal_flare', 'firebreak', 'redline_rush'],
    58, 8);
  startBattle(['boiler_knight', 'cinder_crow'], 'elite');
  const c = G.combat;
  c.hand = ['furnace_blast', 'furnace_choir', 'stokers_rhythm', 'iron_plate', 'cinder_cut', 'coal_toss']
    .map((id, i) => makeCardInstance(id, i === 4));
  c.energy = 4; c.maxEnergy = 4; c.ember = 3; c.block = 11; c.str = 2; c.turn = 3;
  c.powers = { burning_heart: 1 };
  c.foes[0].hp = 74; c.foes[0].vuln = 2; c.foes[0].poison = 4; c.foes[0].moveIdx = 0;
  c.foes[1].hp = 19; c.foes[1].moveIdx = 0;
  c.burnMode = true;
  battleLog('Burn a card to feed the fire, then unleash Furnace Blast!');
  // Freeze the blow that just landed: Furnace Blast at Ember 3 with
  // Strength 2 into a Vulnerable knight is (16+2+3) x1.5 = 31, arc,
  // burst and recoil all in frame; the PLAN line prices the next one.
  c.burnsThisTurn = 2; c.burns = 2;
  c.foes[0].flash = Date.now();
  G.fx = [{ id: 'shot-hit', kind: 'hit', fromX: SHOVEL_X, fromY: SHOVEL_Y, x: 62, y: 44, big: true },
    { id: 'shot-burn', kind: 'burn', fromX: 58, fromY: 104, x: FURNACE_X, y: FURNACE_Y, label: 'Coal Toss' }];
  G.floaters = [
    { id: 's0', x: 44, y: 34, text: '🔥 BURN CHAIN ×2!', cls: 'floater-moment' },
    { id: 's1', x: 57, y: 59, text: '-31 CRIT!', cls: 'floater-crit' },
    { id: 's2', x: 35, y: 58, text: '+11 BLOCK', cls: 'floater-block' },
  ];
  render();
}
function shotMap() {
  stagePresetRun(['coal_heart', 'iron_lantern', 'ticket_punch', 'signal_bell', 'rivet_charm'],
    STARTER_DECK.concat(['furnace_blast', 'ember_rain', 'stokers_rhythm', 'ash_mirror']), 63, 7);
  G.run.maxHp = 87;
  // Walk a plausible path so the travelled line glows.
  let col = 1;
  for (let floor = 1; floor <= 7; floor++) {
    const row = G.run.map[floor - 1];
    col = Math.min(col, row.length - 1);
    G.run.visited.push(floor + ':' + col);
    const next = row[col].next;
    if (next.length) col = next[0];
  }
  const last = G.run.visited[G.run.visited.length - 1].split(':');
  G.run.pos = { floor: Number(last[0]), col: Number(last[1]) };
  G.screen = 'map';
  render();
}
function shotReward() {
  // Mara's run, Coal Tax Stamp owned: the reward honestly offers 4 cards.
  stagePresetRun(['thorn_ticket', 'brass_key', 'iron_lantern', 'stokers_glove', 'ashen_compass', 'signal_bell', 'coal_tax_stamp'],
    conductorById('mara').deck.concat(['furnace_blast', 'molten_arc', 'stokers_rhythm', 'ash_mirror', 'ember_rain']), 47, 9, 'mara');
  G.reward = {
    kind: 'elite', gold: 72, potion: 'ember_potion',
    cards: ['grand_signal', 'night_mail', 'dawn_valve', 'furnace_choir'],
    relics: ['cinder_locket'], pickedCard: false, pickedRelic: false,
  };
  G.run.potions.push('ember_potion');
  G.screen = 'reward';
  render();
}
function shotBoss() {
  // Mara drives the finale: teal coat, magenta scarf, thorned hand.
  stagePresetRun(
    ['thorn_ticket', 'brass_key', 'iron_lantern', 'stokers_glove', 'signal_bell', 'furnace_tooth', 'quiet_coal', 'ashen_compass', 'cinder_locket', 'conductors_watch'],
    conductorById('mara').deck.concat(['furnace_blast+', 'ember_rain', 'terminus_cannon', 'overdrive', 'stoke_the_sun', 'ash_rebirth', 'cinder_hound', 'firebreak', 'pressure_gauge', 'signal_lamp']),
    38, 15, 'mara');
  G.run.act = 3;
  startBattle(['ashen_terminus'], 'boss');
  const c = G.combat;
  c.hand = ['terminus_cannon', 'stoke_the_sun', 'overdrive', 'furnace_blast', 'ash_rebirth', 'all_aboard']
    .map((id, i) => makeCardInstance(id, i === 3));
  c.energy = 5; c.maxEnergy = 4; c.ember = 5; c.block = 14; c.str = 4; c.thorns = 3; c.turn = 6;
  c.powers = { living_locomotive: 1 };
  // Phase two: below half health the Terminus changed its rhythm and
  // summoned a Ticket Ghost (already burned away); intent shows atk 36
  // (32 base + 4 Strength).
  c.foes[0].hp = 104; c.foes[0].vuln = 3; c.foes[0].poison = 7; c.foes[0].str = 4;
  c.foes[0].phase2 = true; c.foes[0].moves = BOSS_PHASES.ashen_terminus.moves; c.foes[0].moveIdx = 4;
  battleLog('"ALL PASSENGERS MUST ALIGHT," says the station, in your predecessor\'s voice.');
  battleLog('THE TERMINUS OPENS — it winds up its final strike. Burn everything!');
  // Terminus Cannon just landed: (30+4+5) x1.5 Vulnerable = 58.
  c.foes[0].flash = Date.now();
  G.fx = [{ id: 'shot-hit', kind: 'hit', fromX: SHOVEL_X, fromY: SHOVEL_Y, x: 86, y: 44, big: true }];
  G.floaters = [
    { id: 's4', x: 42, y: 34, text: '🚂 DEPARTURE ×5!', cls: 'floater-moment' },
    { id: 's3', x: 77, y: 55, text: '-58 CRIT!', cls: 'floater-crit' },
  ];
  render();
}
function boot() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot === 'cover') shotCover();
  else if (shot === 'map') shotMap();
  else if (shot === 'reward') shotReward();
  else if (shot === 'boss') shotBoss();
  else render();
  fitStage();
}
boot();
