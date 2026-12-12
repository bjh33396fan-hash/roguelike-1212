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
  floaters: [], fx: [], hurtFlash: 0, shakeAt: 0, shakeLevel: 0,
  tutorialStep: 0, tutorialDone: false,
  codexTab: 'cards', codexQuery: '', codexFilter: 'all', codexFrom: 'title',
  ascensionPick: 0, conductorPick: 'ash', copiedLedger: false,
};
try { G.tutorialDone = localStorage.getItem('emberline-tutorial-done') === '1'; }
catch (e) { G.tutorialDone = false; }
function render() {
  const stage = document.getElementById('stage');
  if (G.screen === 'title') stage.innerHTML = titleHtml();
  else if (G.screen === 'bestiary') stage.innerHTML = codexHtml();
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
  G.storyCard = storyOpening();
  G.pendingNode = null;
  G.screen = 'story';
  render();
}
function startDailyRun() {
  startNewRun(dailySeed());
  if (G.run) G.run.daily = true; // the ledger and career know this seed
}
// Replay the first-ride tutorial on the next run, from the title screen.
function replayTutorial() {
  G.tutorialDone = false; G.tutorialStep = 0; SFX.click(); render();
}
function pickAscension(level) {
  G.ascensionPick = Math.min(level, ascensionUnlocked());
  SFX.click(); render();
}
function pickConductor(id) {
  G.conductorPick = conductorById(id).id;
  SFX.click(); render();
}
function openBestiary() { openCodex('foes'); }
// Gen31: one codex for the whole line — cards, foes, relics, events,
// potions and the keyword dictionary, searchable from the title screen
// and from the pause menu mid-run, returning to wherever it opened.
function openCodex(tab) {
  if (G.screen !== 'bestiary') G.codexFrom = G.screen;
  G.codexTab = tab || G.codexTab || 'cards';
  G.codexFilter = 'all'; G.menuOpen = false;
  G.screen = 'bestiary'; SFX.click(); render();
}
function closeBestiary() {
  G.screen = G.codexFrom === 'bestiary' ? 'title' : (G.codexFrom || 'title');
  SFX.click(); render();
}
function codexTab(tab) { G.codexTab = tab; G.codexFilter = 'all'; SFX.click(); render(); }
function codexFilter(f) { G.codexFilter = f; SFX.click(); render(); }
function codexSearch(value) {
  G.codexQuery = value; render();
  const input = document.getElementById('codex-search');
  if (input) { input.focus(); input.setSelectionRange(value.length, value.length); }
}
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
  if (e.target && e.target.id === 'codex-search' && e.key !== 'Escape') return;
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
  // Freeze the strongest honest moment: three cards already burned this
  // turn (Ember 3 is exactly those three burns), the third still trailing
  // embers into the furnace, and Furnace Blast at Ember 3 with Strength 2
  // into a Vulnerable knight is (18+2+3) x1.5 = 34 — arc, burst, deform
  // and the graded ×3 chain banner all in frame; PLAN prices the next.
  c.burnsThisTurn = 3; c.burns = 3;
  // Gen29: two cards already played, so the chain bar reads honestly —
  // BURN ×3 hot, EMBER ×3 live, DRAW ×2 combo armed, ASH OATH fed.
  c.cardsPlayed = 2;
  c.foes[0].flash = Date.now();
  G.fx = [{ id: 'shot-hit', kind: 'hit', fromX: SHOVEL_X, fromY: SHOVEL_Y, x: 53, y: 30, big: true },
    { id: 'shot-burn', kind: 'burn', fromX: 58, fromY: 104, x: FURNACE_X, y: FURNACE_Y, label: 'Coal Toss', chain: 3 }];
  // gen75: zero occlusion — banner in the sky lane, crit and block
  // in the empty ground between hero and knight, nothing on a body.
  G.floaters = [
    { id: 's0', x: 41, y: 10, text: '🔥 ×3!', cls: 'floater-moment floater-moment-2' },
    { id: 's1', x: 46, y: 24, text: '-34!', cls: 'floater-crit' },
    { id: 's2', x: 43, y: 62, text: '+11 🛡', cls: 'floater-block' },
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
    conductorById('mara').deck.concat(['furnace_blast', 'molten_arc', 'stokers_rhythm', 'ash_mirror', 'ember_rain', 'oil_can', 'coal_toss']), 47, 9, 'mara');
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
  c.hand = ['terminus_cannon', 'stoke_the_sun', 'overdrive', 'furnace_blast', 'dawn_valve', 'all_aboard']
    .map((id, i) => makeCardInstance(id, i === 3));
  c.energy = 5; c.maxEnergy = 4; c.ember = 6; c.block = 14; c.str = 4; c.thorns = 5; c.turn = 6;
  // Gen29: every chain lit at once — two burns, white heat, thorns up,
  // two cards played — and Dawn Valve glows CHAIN LIVE (Ember 6 ≥ 4).
  c.burnsThisTurn = 2; c.burns = 23; c.cardsPlayed = 2;
  c.powers = { living_locomotive: 1 };
  // Phase three, the strongest honest moment: the crit below just drove
  // the Terminus from 122 to 62 — under quarter health — so LAST
  // DEPARTURE has just triggered: phase-III silhouette, ward of Block,
  // summoned ghost already burned away, and its signature intent on the
  // banner: FINAL TOLL 36 (32 + 4 Strength from two transformations).
  c.foes[0].hp = 62; c.foes[0].vuln = 3; c.foes[0].poison = 7; c.foes[0].str = 4;
  c.foes[0].block = 18;
  c.foes[0].phase2 = true; c.foes[0].phase3 = true;
  c.foes[0].moves = BOSS_PHASES.ashen_terminus.phase3.moves; c.foes[0].moveIdx = 0;
  battleLog('"LAST DEPARTURE," the boards spell, in letters of ash. "NO RETURNS. NO NAMES KEPT."');
  battleLog('LAST DEPARTURE — the Final Toll is coming. Block it all, or pay with a curse!');
  // Terminus Cannon just landed at white heat: (30+4+6) x1.5 Vulnerable
  // = 60, an XL crit under the ×5 sunburst banner, the whole scene
  // glowing, the phase-two boss rimmed in fire.
  c.foes[0].flash = Date.now(); c.foes[0].hitHuge = true;
  G.fx = [{ id: 'shot-hit', kind: 'hit', fromX: SHOVEL_X, fromY: SHOVEL_Y, x: 63, y: 26, big: true, huge: true }];
  // gen75: banner in the sky lane, crit in the gap left of the boss,
  // impact spark at the boss's near edge — the body stays whole.
  G.floaters = [
    { id: 's4', x: 41, y: 10, text: '🚂 ×5!', cls: 'floater-moment floater-moment-3' },
    { id: 's3', x: 55, y: 30, text: '-60!', cls: 'floater-crit floater-crit-xl' },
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
