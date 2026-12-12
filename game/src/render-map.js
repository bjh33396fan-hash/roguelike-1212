// ROLE: every non-battle screen of EMBERLINE — title over the same big
// train as the battle screen (4 conductors to choose from, Ascension
// ladder, daily seed, and count chips that open the codex), the full
// searchable codex — 380 cards, 104 foes with intent cycles, 168
// relics, 108 events, 96 potions and the keyword dictionary — story
// interlude cards,
// the 15-floor map of rooms on rails ending at the foreshadowed boss,
// card rewards, rest, shop, chained events, and endings with the full
// shareable run ledger.
'use strict';
const NODE_ICONS = { battle: '⚔', elite: '💀', rest: '🔥', shop: '🪙', event: '❓', treasure: '🎁', boss: '👹' };
const NODE_NAMES = { battle: 'Battle', elite: 'Elite', rest: 'Rest site', shop: 'Shop', event: 'Event', treasure: 'Treasure', boss: 'THE BOSS' };
function titleHtml() {
  const save = loadSave();
  const unlocked = ascensionUnlocked();
  const pick = Math.min(G.ascensionPick || 0, unlocked);
  const ascButtons = ASCENSION_LADDER.map((rung, i) =>
    '<button class="asc-button' + (i === pick ? ' asc-picked' : '') + '" '
    + (i <= unlocked ? 'onclick="pickAscension(' + i + ')"' : 'disabled')
    + ' title="' + esc(rung.name + ' — ' + rung.text
      + (i <= unlocked ? '' : ' (beat the line to unlock)')) + '">'
    + (i === 0 ? 'Base' : 'Asc ' + i) + (i <= unlocked ? '' : ' 🔒') + '</button>').join('');
  const ascHtml = '<div class="asc-row"><span class="asc-label">ASCENSION</span>' + ascButtons
    + '<span class="asc-note">' + esc(ASCENSION_LADDER[pick].name + ' — ' + ASCENSION_LADDER[pick].text)
    + (unlocked < ASCENSION_MAX ? ' Beat the line to unlock Asc ' + (unlocked + 1) + ' of ' + ASCENSION_MAX + '.' : ' The whole ladder is yours.')
    + '</span></div>';
  const conductorPick = G.conductorPick || 'ash';
  const conductorHtml = '<div class="conductor-row" role="radiogroup" aria-label="Choose your conductor">'
    + CONDUCTORS.map(c => '<button class="conductor-card'
      + (c.id === conductorPick ? ' conductor-picked' : '')
      + '" role="radio" aria-checked="' + (c.id === conductorPick)
      + '" onclick="pickConductor(\'' + c.id + '\')">'
      + '<span class="conductor-portrait">' + conductorSvg(c.id) + '</span>'
      + '<span class="conductor-info"><b>' + esc(c.name) + '</b>'
      + '<small>' + esc(c.title) + ' · ' + c.hp + ' HP · '
      + esc(RELIC_BY_ID[c.relic].name) + '</small>'
      + '<small class="conductor-passive">' + esc(c.passive) + '</small>'
      + '</span></button>').join('')
    + '</div>';
  const career = loadCareer();
  const careerHtml = career.runs > 0
    ? '<p class="career-line">📒 Career: ' + career.runs + ' runs · '
      + career.wins + ' dawns · best floor ' + career.bestFloor + '/15 · '
      + career.burns + ' cards burned · ' + career.foes + ' foes slain'
      + (career.dailyDate === dailySeed()
        ? ' · today\'s daily: ' + (career.dailyWon ? '☀ freed the line'
          : 'best floor ' + career.dailyBest + '/15') : '')
      + '</p>'
    : '';
  const continueBtn = save
    ? '<button class="big-button start-button" onclick="continueRun()">▶ Continue — '
      + esc(conductorById(save.run.conductor || 'ash').name)
      + ' · floor ' + Math.max(1, save.run.floor) + '/15 · HP '
      + save.run.hp + '/' + save.run.maxHp
      + (save.run.ascension ? ' · Asc ' + save.run.ascension : '')
      + (save.run.daily ? ' · ☀ daily' : '') + '</button>'
      + '<button class="ghost-button title-ghost" onclick="abandonSavedRun()">'
      + '✕ Abandon saved train</button>'
    : '';
  return '<div class="title-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="title-panel">'
    + '<h1 class="game-title">EMBERLINE</h1>'
    + '<p class="title-hook">BURN YOUR HAND TO FEED THE FIRE</p>'
    + '<p class="title-sub">The ash took the sun a century ago. Four conductors still drive '
    + 'the last ember train across the ash desert — every card in your hand can be played, '
    + 'or burned in the furnace for energy and Ember. Climb 15 floors of rooms and break '
    + 'the station that eats trains, or become the next name on its boards.</p>'
    + '<div class="title-counts">' + CONDUCTORS.length + ' CONDUCTORS · '
    + MAP_FLOORS + ' FLOORS · '
    + FOE_POOL.filter(f => f.tier === 'boss').length + ' BOSSES · '
    + ASCENSION_MAX + ' ASCENSION RUNGS</div>'
    // Gen31 title architecture: the counts ARE the codex doors — every
    // number on the title screen opens its own searchable shelf.
    + '<div class="title-codex-row" role="navigation" aria-label="Codex">'
    + [['cards', '🃏', CARD_POOL.length + ' CARDS'],
       ['foes', '👹', FOE_POOL.length + ' FOES'],
       ['relics', '🏮', RELIC_POOL.length + ' RELICS'],
       ['events', '❓', EVENT_POOL.length + ' EVENTS'],
       ['potions', '🧴', POTION_POOL.length + ' POTIONS'],
       ['keywords', '📖', 'KEYWORDS']]
      .map(([tab, icon, label]) => '<button class="title-codex-chip" '
        + 'onclick="openCodex(\'' + tab + '\')">' + icon + ' ' + label + '</button>').join('')
    + '</div>'
    + conductorHtml
    + ascHtml
    + '<div class="title-actions">' + continueBtn
    + '<button class="big-button start-button" onclick="startNewRun()">▶ '
    + (save ? 'New run — abandon the saved train' : 'Board the train') + '</button>'
    + '<button class="ghost-button title-ghost" onclick="startDailyRun()">☀ Daily seed ' + dailySeed() + '</button>'
    + '<button class="ghost-button title-ghost" onclick="replayTutorial()">🎓 '
    + (G.tutorialDone ? 'Replay tutorial' : 'Tutorial on first ride ✓') + '</button></div>'
    + careerHtml
    + '<p class="title-keys">Mouse: click cards, foes and rooms · Keys: 1–9, 0 play · B burn · E end turn · ←/→ target · A/S/D potions · Esc menu'
    + (save ? ' · your run is saved between rooms' : '') + '</p>'
    + '</div></div>';
}
// The bestiary: every haunter on the line, drawn by the same skeleton
// that fights you, with its act, health and intent cycle in the open.
function foeActLabel(def) {
  if (def.tier === 'boss') return 'FLOOR 15 · THE END OF THE LINE';
  const acts = [1, 2, 3].filter(a =>
    (ACT_FOE_POOLS[a] || []).includes(def.id) || (ACT_ELITE_POOLS[a] || []).includes(def.id));
  const names = { 1: 'ACT I', 2: 'ACT II', 3: 'ACT III' };
  return (def.tier === 'elite' ? 'ELITE · ' : '') + acts.map(a => names[a]).join(' + ');
}
function foeIntentCycle(def) {
  return def.moves.map(m => {
    if (m.kind === 'attack') return '⚔ ' + m.n + (m.hits > 1 ? '×' + m.hits : '');
    if (m.kind === 'defend') return '🛡 ' + m.n;
    if (m.kind === 'buff') return '▲ +' + m.n + ' STR';
    if (m.kind === 'weak') return '▼ ' + m.n + ' WEAK';
    if (m.kind === 'curse') return '☠ CURSE ×' + m.n;
    if (m.kind === 'toll') return '🎟 TOLL ' + m.n + ' + CURSE';
    if (m.kind === 'devour') return '☀ DEVOUR ' + m.n + ' EMBER';
    return '◆ ' + m.n + ' VULN';
  }).join(' → ');
}
// Gen31: the full codex — every shelf of the line in one searchable
// place. Counts come from the data tables, search matches name and
// rules text, and each tab carries its own filter chips.
const CODEX_TABS = [
  ['cards', '🃏 CARDS', () => CARD_POOL.length],
  ['foes', '👹 FOES', () => FOE_POOL.length],
  ['relics', '🏮 RELICS', () => RELIC_POOL.length],
  ['events', '❓ EVENTS', () => EVENT_POOL.length],
  ['potions', '🧴 POTIONS', () => POTION_POOL.length],
  ['keywords', '📖 KEYWORDS', () => KEYWORD_HELP.length + Object.keys(CHAINS).length],
];
const CODEX_FILTERS = {
  cards: [['all', 'All'], ['attack', 'Attacks'], ['skill', 'Skills'],
    ['power', 'Powers'], ['curse', 'Curses'], ['ash', 'Ash only'], ['mara', 'Mara only'],
    ['wren', 'Wren only'], ['ivo', 'Ivo only']],
  foes: [['all', 'All'], ['normal', 'Line-haunters'], ['elite', 'Elites'], ['boss', 'Bosses']],
  relics: [['all', 'All'], ['any', 'Anywhere'], ['elite', 'Elites'],
    ['shop', 'Shops'], ['treasure', 'Treasure'], ['event', 'Events']],
  events: [['all', 'All stations']],
  potions: [['all', 'All bottles']],
  keywords: [['all', 'All words']],
};
function codexMatch(haystack) {
  const q = (G.codexQuery || '').trim().toLowerCase();
  return !q || haystack.toLowerCase().includes(q);
}
function codexCardsHtml() {
  const f = G.codexFilter;
  const pool = CARD_POOL.filter(def =>
    (f === 'all' || def.type === f || def.only === f)
    && codexMatch(def.name + ' ' + def.text + ' ' + def.type + ' ' + def.rarity));
  return { count: pool.length, html: '<div class="codex-card-grid">'
    + pool.map(def => cardHtml(makeCardInstance(def.id, false),
      { playable: false, extraClass: 'card-small' })).join('') + '</div>' };
}
function codexFoesHtml() {
  const order = { normal: 0, elite: 1, boss: 2 };
  const foes = FOE_POOL.slice().sort((a, b) => order[a.tier] - order[b.tier])
    .filter(def => (G.codexFilter === 'all' || def.tier === G.codexFilter)
      && codexMatch(def.name + ' ' + foeActLabel(def) + ' ' + foeIntentCycle(def)));
  return { count: foes.length, html: '<div class="bestiary-grid">'
    + foes.map(def =>
      '<div class="bestiary-card tier-' + def.tier + '">'
      + '<div class="bestiary-art">' + foeArtSvg(def) + '</div>'
      + '<b>' + esc(def.name) + '</b>'
      + '<small class="bestiary-act">' + foeActLabel(def) + ' · ' + def.hp + ' HP</small>'
      + '<small class="bestiary-intents">' + foeIntentCycle(def) + '</small>'
      + (BOSS_PHASES[def.id]
        ? '<small class="bestiary-phase">Half health: ' + BOSS_PHASES[def.id].name
          + ' · Quarter: ' + BOSS_PHASES[def.id].phase3.name + '</small>' : '')
      + '</div>').join('') + '</div>' };
}
function codexItemsHtml(pool, kind) {
  const items = pool.filter(item =>
    (kind !== 'relics' || G.codexFilter === 'all' || item.source === G.codexFilter)
    && codexMatch(item.name + ' ' + item.text));
  return { count: items.length, html: '<div class="codex-item-grid">'
    + items.map(item => '<div class="codex-item">'
      + '<span class="codex-item-icon">' + itemIconSvg(item) + '</span>'
      + '<span class="codex-item-body"><b>' + esc(item.name) + '</b>'
      + (kind === 'relics' ? '<small class="codex-item-source">'
        + esc({ any: 'found anywhere', elite: 'elite reward', shop: 'shop shelf',
          treasure: 'treasure room', event: 'station event' }[item.source] || item.source)
        + '</small>' : '')
      + '<small>' + esc(item.text) + '</small></span></div>').join('') + '</div>' };
}
function codexEventsHtml() {
  const events = EVENT_POOL.filter(ev =>
    codexMatch(ev.title + ' ' + ev.body + ' ' + ev.a.label + ' ' + ev.b.label));
  return { count: events.length, html: '<div class="codex-event-grid">'
    + events.map(ev => '<div class="codex-event"><b>❓ ' + esc(ev.title) + '</b>'
      + '<p>' + esc(ev.body) + '</p>'
      + '<small>① ' + esc(ev.a.label) + '</small>'
      + '<small>② ' + esc(ev.b.label) + '</small></div>').join('') + '</div>' };
}
function codexKeywordsHtml() {
  const words = KEYWORD_HELP.filter(([word, line]) => codexMatch(word + ' ' + line));
  const chains = Object.values(CHAINS)
    .filter(c => codexMatch(c.label + ' ' + c.feed + ' ' + c.power + ' ' + c.gear));
  return { count: words.length + chains.length,
    html: '<div class="codex-chain-grid">'
      + chains.map(c => '<div class="codex-chain"><b>' + c.icon + ' ' + c.label
        + ' CHAIN</b><small>Feed it: ' + esc(c.feed) + '</small>'
        + '<small>Powers: ' + esc(c.power) + '</small>'
        + '<small>Gear: ' + esc(c.gear) + '</small></div>').join('') + '</div>'
      + '<div class="codex-word-grid">'
      + words.map(([, line]) => '<div class="codex-word">' + esc(line) + '</div>').join('')
      + '</div>' };
}
function codexHtml() {
  const tab = G.codexTab || 'cards';
  if (!G.codexFilter) G.codexFilter = 'all';
  const shelf = { cards: codexCardsHtml, foes: codexFoesHtml,
    relics: () => codexItemsHtml(RELIC_POOL, 'relics'),
    potions: () => codexItemsHtml(POTION_POOL, 'potions'),
    events: codexEventsHtml, keywords: codexKeywordsHtml }[tab]();
  const total = CODEX_TABS.find(([id]) => id === tab)[2]();
  const tabs = CODEX_TABS.map(([id, label, count]) =>
    '<button class="codex-tab' + (id === tab ? ' codex-tab-picked' : '')
    + '" onclick="codexTab(\'' + id + '\')">' + label + ' ' + count() + '</button>').join('');
  const filters = (CODEX_FILTERS[tab] || []).map(([id, label]) =>
    '<button class="codex-filter' + (id === G.codexFilter ? ' codex-filter-picked' : '')
    + '" onclick="codexFilter(\'' + id + '\')">' + label + '</button>').join('');
  return '<div class="title-screen bestiary-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="bestiary-panel codex-panel" role="dialog" aria-label="Codex">'
    + '<h2 class="bestiary-title">📖 CODEX OF THE LINE</h2>'
    + '<p class="bestiary-sub">' + CARD_POOL.length + ' cards · ' + FOE_POOL.length
    + ' foes · ' + RELIC_POOL.length + ' relics · ' + EVENT_POOL.length + ' events · '
    + POTION_POOL.length + ' potions — every shelf searchable, every intent in the open. '
    + 'Showing ' + shelf.count + ' of ' + total + '.</p>'
    + '<div class="codex-tabs" role="tablist">' + tabs + '</div>'
    + '<div class="codex-tools"><input id="codex-search" type="search" '
    + 'placeholder="Search name or rules text…" aria-label="Search the codex" '
    + 'value="' + esc(G.codexQuery || '') + '" oninput="codexSearch(this.value)">'
    + '<span class="codex-filters">' + filters + '</span></div>'
    + (shelf.count ? shelf.html
      : '<p class="codex-empty">Nothing on this shelf matches — clear the search.</p>')
    + '<button class="big-button" onclick="closeBestiary()">Back (Esc)</button>'
    + '</div></div>';
}
function bestiaryHtml() { G.codexTab = 'foes'; return codexHtml(); }
// A story beat between rooms: kicker, title, a few short paragraphs and
// one button onward. Skippable in one click, never a wall of text.
function storyHtml() {
  const card = G.storyCard;
  if (!card) return titleHtml();
  const paras = card.body.split('\n\n').map(p => '<p>' + esc(p) + '</p>').join('');
  return '<div class="title-screen story-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="story-panel" role="dialog" aria-label="' + esc(card.title) + '">'
    + '<div class="story-kicker">' + esc(card.kicker) + '</div>'
    + '<h2 class="story-title">' + esc(card.title) + '</h2>'
    + '<div class="story-body">' + paras + '</div>'
    + '<button class="big-button" onclick="dismissStory()">' + esc(card.button) + '</button>'
    + '</div></div>';
}
function dismissStory() {
  const node = G.pendingNode;
  G.storyCard = null; G.pendingNode = null;
  SFX.click();
  if (node) doEnterNode(node);
  else { G.screen = 'map'; saveRun(); render(); }
}
function nodePosition(node, rowLength) {
  const slot = (5 - rowLength) / 2 + node.col;
  const x = 14 + slot * 18;
  const y = 93.5 - (node.floor - 1) / (MAP_FLOORS - 1) * 87;
  return { x, y };
}
// Rails run the whole height of the map behind the rooms: two steel
// lines and their sleepers, so the board reads as a railway, not a chart.
function mapRailsSvg() {
  let sleepers = '';
  for (let y = 2; y < 100; y += 3.4) {
    sleepers += '<line x1="44" y1="' + y.toFixed(1) + '" x2="56" y2="' + y.toFixed(1)
      + '" stroke="#5a4230" stroke-width="0.55"/>';
  }
  return '<svg class="map-rails" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
    + sleepers
    + '<line x1="46.5" y1="0" x2="46.5" y2="100" stroke="#9aa6c8" stroke-width="0.45"/>'
    + '<line x1="53.5" y1="0" x2="53.5" y2="100" stroke="#9aa6c8" stroke-width="0.45"/>'
    + '<line x1="46.5" y1="0" x2="46.5" y2="100" stroke="#ffd76a" stroke-width="0.14" opacity="0.7"/>'
    + '<line x1="53.5" y1="0" x2="53.5" y2="100" stroke="#ffd76a" stroke-width="0.14" opacity="0.7"/>'
    + '</svg>';
}
function mapHtml() {
  const r = G.run;
  const reachable = new Set(reachableNodes().map(n => n.floor + ':' + n.col));
  let lines = '';
  r.map.forEach((row, f) => row.forEach(node => {
    const a = nodePosition(node, row.length);
    node.next.forEach(j => {
      const b = nodePosition(r.map[f + 1][j], r.map[f + 1].length);
      const walked = r.visited.includes(node.floor + ':' + node.col) && r.visited.includes((f + 2) + ':' + j);
      const isNext = r.pos && r.pos.floor === node.floor && r.pos.col === node.col;
      const cls = walked ? 'map-line map-line-walked' : isNext ? 'map-line map-line-next' : 'map-line';
      if (walked || isNext) lines += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" class="map-line-glow"/>';
      lines += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" class="' + cls + '"/>';
    });
  }));
  let nodes = '';
  r.map.forEach(row => row.forEach(node => {
    const p = nodePosition(node, row.length);
    const key = node.floor + ':' + node.col;
    const isHere = r.pos && r.pos.floor === node.floor && r.pos.col === node.col;
    const canGo = reachable.has(key);
    const done = r.visited.includes(key);
    nodes += '<button class="map-node node-' + node.type + (canGo ? ' node-reachable' : '') + (isHere ? ' node-here' : '') + (done ? ' node-done' : '') + '"'
      + ' style="left:' + p.x + '%;top:' + p.y + '%" title="Floor ' + node.floor + ' — ' + NODE_NAMES[node.type] + '"'
      + ' aria-label="Floor ' + node.floor + ', ' + NODE_NAMES[node.type]
      + (canGo ? ', reachable' : done ? ', visited' : '') + '"'
      + (canGo ? ' onclick="enterNodeByKey(' + node.floor + ',' + node.col + ')"' : ' disabled') + '>'
      + '<span class="node-icon">' + NODE_ICONS[node.type] + '</span><small>' + node.floor + '</small>'
      + (isHere ? '<span class="node-tag tag-here">🚂 YOU ARE HERE</span>'
        : canGo ? '<span class="node-tag tag-next">' + NODE_NAMES[node.type].toUpperCase() + ' →</span>'
        : node.type === 'boss' ? '<span class="node-tag tag-boss">FLOOR 15 · BOSS</span>' : '')
      + '</button>';
  }));
  const bossName = FOE_BY_ID[r.bossId].name;
  const actName = ['ACT I · THE ASH FLATS', 'ACT II · THE RUST YARDS', 'ACT III · THE BLACK TERMINUS'][r.act - 1];
  const legend = [['⚔', 'BATTLE'], ['💀', 'ELITE'], ['🔥', 'REST'], ['🪙', 'SHOP'],
    ['❓', 'EVENT'], ['🎁', 'TREASURE'], ['👹', 'BOSS']]
    .map(x => '<span class="legend-chip">' + x[0] + ' ' + x[1] + '</span>').join('');
  return topBarHtml()
    + '<div class="map-screen"><div class="map-head"><h2>🗺 The line ahead — 15 floors to ' + bossName + '</h2>'
    + '<p class="map-actline">' + actName + ' · pick a glowing room</p>'
    + '<div class="map-legend-row">' + legend + '</div></div>'
    + '<div class="map-board"><div class="act-band band-3"></div><div class="act-band band-2"></div><div class="act-band band-1"></div>'
    + mapRailsSvg()
    + '<svg class="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">' + lines + '</svg>' + nodes
    + '<div class="map-sign sign-act1">🚂 ACT I · ASH FLATS · 1–5</div>'
    + '<div class="map-sign sign-act2">ACT II · RUST YARDS · 6–10</div>'
    + '<div class="map-sign sign-act3">ACT III · BLACK TERMINUS · 11–15</div>'
    + '<div class="map-legend">👹 ' + bossName + ' WAITS AT FLOOR 15</div></div></div>'
    + countsStripHtml()
    + deckViewHtml();
}
function enterNodeByKey(floor, col) {
  // Only a glowing, reachable room can be entered — a stale or forged
  // click can never skip floors or revisit a room.
  const node = G.run && G.run.map[floor - 1] && G.run.map[floor - 1][col];
  if (!node || G.screen !== 'map') return;
  if (!reachableNodes().includes(node)) return;
  enterNode(node);
}
function rewardHtml() {
  const rw = G.reward;
  const cards = rw.cards.map(id => {
    const inst = makeCardInstance(id);
    return cardHtml(inst, { playable: !rw.pickedCard, extraClass: rw.pickedCard ? 'card-dim' : 'card-choice',
      fitTag: rw.pickedCard ? null : deckFitTag(inst),
      onclick: rw.pickedCard ? '' : "takeRewardCard('" + id + "')" });
  }).join('');
  const relics = rw.relics.map(id => {
    const relic = RELIC_BY_ID[id];
    return '<button class="relic-choice relic-wide" ' + (rw.pickedRelic ? 'disabled' : 'onclick="takeRewardRelic(\'' + id + '\')"') + '>'
      + '<span class="relic-big">' + itemIconSvg(relic) + '</span>'
      + '<span class="relic-wide-text"><b>' + esc(relic.name) + '</b>'
      + '<small>' + esc(relic.text) + '</small></span>'
      + '<span class="relic-take">' + (rw.pickedRelic ? 'TAKEN ✓' : 'TAKE →') + '</span></button>';
  }).join('');
  const unpicked = [];
  if (rw.relics.length && !rw.pickedRelic) unpicked.push('a relic');
  if (!rw.pickedCard) unpicked.push('a card');
  const spoils = '<span class="spoil-chip">🪙 +' + rw.gold + ' GOLD</span>'
    + (rw.potion ? '<span class="spoil-chip">🧪 ' + esc(POTION_BY_ID[rw.potion].name).toUpperCase() + '</span>' : '')
    + (rw.potionFull ? '<span class="spoil-chip">🧪 SLOTS FULL ' + G.run.potions.length + '/' + G.run.potionSlots + '</span>' : '')
    + '<span class="spoil-chip">🃏 DECK OF ' + G.run.deck.length + '</span>'
    + (rw.relicGold ? '<span class="spoil-chip">RELIC SHELF EMPTY — GOLD INSTEAD</span>' : '');
  return topBarHtml() + '<div class="panel-screen reward-screen"><h2>🏆 ' + (rw.kind === 'elite' ? 'Elite destroyed!' : 'Victory!') + '</h2>'
    + '<div class="spoil-row">' + spoils + '</div>'
    + (relics ? '<h3 class="step-head"><span class="step-num">1</span>' + (rw.pickedRelic ? 'Relic taken' : 'Take a relic') + '</h3><div class="choice-row">' + relics + '</div>' : '')
    + '<h3 class="step-head"><span class="step-num">' + (relics ? '2' : '1') + '</span>' + (rw.pickedCard ? 'Card added to your deck'
      : 'Choose 1 of ' + rw.cards.length + ' cards for your deck') + '</h3>'
    + '<div class="choice-row card-choices">' + cards + '</div>'
    + (unpicked.length ? '<p class="panel-note">Still unclaimed: ' + unpicked.join(' and ')
        + ' — Continue leaves it behind.</p>' : '')
    + '<div class="panel-actions">'
    + (rw.pickedCard ? '' : '<button class="ghost-button" onclick="takeRewardCard(null)">Skip the card</button>')
    + (rw.relics.length && !rw.pickedRelic ? '<button class="ghost-button" onclick="takeRewardRelic(null)">Skip the relic</button>' : '')
    + '<button class="big-button" onclick="backToMap()">Continue up the line 🗺</button></div></div>'
    + countsStripHtml()
    + deckViewHtml();
}
function restHtml() {
  const upgradable = G.run.deck.filter(c => !c.up);
  return topBarHtml() + '<div class="panel-screen"><h2>🔥 Rest site — the train idles, coals glowing</h2>'
    + (G.restDone
      ? '<p class="panel-sub">You feel the fire settle. ' + esc(G.restNote || '')
        + ' HP ' + G.run.hp + '/' + G.run.maxHp + '.</p>'
        + '<button class="big-button" onclick="backToMap()">Continue up the line 🗺</button>'
      : '<div class="choice-row">'
        + '<button class="relic-choice" onclick="restHeal()"><span class="relic-big">🛏</span><b>Rest</b><small>Heal '
        + (hasRelic('velvet_seat') ? '45% (Velvet Seat)' : '30%') + ' of Max HP ('
        + restHealAmount() + ' HP)</small></button>'
        + '<div class="relic-choice static-choice"><span class="relic-big">🔨</span><b>Forge</b><small>Upgrade any of your '
        + upgradable.length + ' unupgraded cards below (scroll)</small></div></div>'
        + '<div class="forge-scroll"><div class="deck-grid">'
        + upgradable.map(c => cardHtml(c, { extraClass: 'card-choice card-small',
            onclick: "restUpgrade('" + c.uid + "')" })).join('')
        + '</div></div>')
    + '</div>' + deckViewHtml();
}
function shopHtml() {
  const s = G.shop;
  const cardOffers = s.cards.map((offer, i) => {
    const inst = makeCardInstance(offer.id);
    return '<div class="shop-slot">' + cardHtml(inst, { playable: !offer.sold && G.run.gold >= offer.price,
        extraClass: offer.sold ? 'card-dim' : 'card-choice', onclick: offer.sold ? '' : 'buyShopCard(' + i + ')' })
      + '<div class="price-tag">' + (offer.sold ? 'SOLD' : '🪙 ' + offer.price) + '</div></div>';
  }).join('');
  const relicOffers = s.relics.map((offer, i) => {
    const relic = RELIC_BY_ID[offer.id];
    return '<button class="relic-choice" ' + (offer.sold || G.run.gold < offer.price ? 'disabled' : 'onclick="buyShopRelic(' + i + ')"') + '>'
      + '<span class="relic-big">' + itemIconSvg(relic) + '</span><b>' + esc(relic.name) + '</b><small>' + esc(relic.text) + '</small>'
      + '<span class="price-tag">' + (offer.sold ? 'SOLD' : '🪙 ' + offer.price) + '</span></button>';
  }).join('');
  const potionOffers = s.potions.map((offer, i) => {
    const p = POTION_BY_ID[offer.id];
    const full = G.run.potions.length >= G.run.potionSlots;
    const blocked = offer.sold || G.run.gold < offer.price || full;
    return '<button class="relic-choice potion-offer" ' + (blocked ? 'disabled' : 'onclick="buyShopPotion(' + i + ')"') + '>'
      + '<span class="relic-big">' + itemIconSvg(p) + '</span><b>' + esc(p.name) + '</b><small>' + esc(p.text) + '</small>'
      + '<span class="price-tag">' + (offer.sold ? 'SOLD' : full ? 'SLOTS FULL ' + G.run.potions.length + '/' + G.run.potionSlots : '🪙 ' + offer.price) + '</span></button>';
  }).join('');
  const removeBlocked = s.removed || G.run.gold < s.removePrice || G.run.deck.length <= MIN_DECK;
  const removeNote = s.removed ? 'DONE'
    : G.run.deck.length <= MIN_DECK ? 'DECK MINIMUM ' + MIN_DECK
    : '🪙 ' + s.removePrice;
  if (G.shopRemoveMode) {
    return topBarHtml() + '<div class="panel-screen"><h2>✂ Card removal — pick the card to remove</h2>'
      + '<p class="panel-sub">Costs 🪙 ' + s.removePrice + ' · deck of ' + G.run.deck.length
      + ' cards (minimum ' + MIN_DECK + ')</p>'
      + '<div class="forge-scroll"><div class="deck-grid">'
      + G.run.deck.map(c => cardHtml(c, { extraClass: 'card-choice card-small',
          onclick: "confirmShopRemove('" + c.uid + "')" })).join('')
      + '</div></div>'
      + '<button class="ghost-button" onclick="cancelShopRemove()">Cancel — keep my cards</button></div>'
      + deckViewHtml();
  }
  return topBarHtml() + '<div class="panel-screen shop-screen"><h2>🪙 The platform merchant — "Coal, cards, curios!"</h2>'
    + '<p class="panel-sub">You carry 🪙 ' + G.run.gold + ' gold · deck of ' + G.run.deck.length
    + ' cards · potion slots ' + G.run.potions.length + '/' + G.run.potionSlots + '</p>'
    + '<div class="choice-row card-choices shop-cards">' + cardOffers + '</div>'
    + '<div class="choice-row shop-row">' + relicOffers + potionOffers
    + '<button class="relic-choice potion-offer" ' + (removeBlocked ? 'disabled' : 'onclick="buyShopRemove()"') + '>'
    + '<span class="relic-big">✂</span><b>Card removal</b><small>Thin your deck: choose a card to remove</small>'
    + '<span class="price-tag">' + removeNote + '</span></button></div>'
    + '<button class="big-button" onclick="backToMap()">Leave the platform 🗺</button></div>' + deckViewHtml();
}
function buyShopCard(i) { const o = G.shop && G.shop.cards[i]; if (!o || G.run.gold < o.price || o.sold) return; G.run.gold -= o.price; o.sold = true; G.run.deck.push(makeCardInstance(o.id)); SFX.coin(); render(); }
function buyShopRelic(i) { const o = G.shop && G.shop.relics[i]; if (!o || G.run.gold < o.price || o.sold) return; G.run.gold -= o.price; o.sold = true; gainRelic(o.id); render(); }
function buyShopPotion(i) {
  const o = G.shop.potions[i];
  if (!o || o.sold || G.run.gold < o.price) return;
  if (G.run.potions.length >= G.run.potionSlots) return;
  G.run.gold -= o.price; o.sold = true; G.run.potions.push(o.id); SFX.coin(); render();
}
function buyShopRemove() {
  if (G.run.gold < G.shop.removePrice || G.shop.removed) return;
  if (G.run.deck.length <= MIN_DECK) return;
  G.shopRemoveMode = true; SFX.click(); render();
}
function cancelShopRemove() { G.shopRemoveMode = false; SFX.click(); render(); }
function confirmShopRemove(cardUid) {
  if (G.run.gold < G.shop.removePrice || G.shop.removed) return;
  if (G.run.deck.length <= MIN_DECK) return;
  const i = G.run.deck.findIndex(c => c.uid === cardUid);
  if (i < 0) return;
  G.run.gold -= G.shop.removePrice; G.shop.removed = true; G.shopRemoveMode = false;
  G.run.deck.splice(i, 1); SFX.coin(); render();
}
function eventChoiceHtml(choice, which) {
  const cost = eventGoldCost(choice.fx);
  const afford = G.run.gold >= cost;
  return '<button class="relic-choice" ' + (afford ? 'onclick="chooseEvent(' + which + ')"' : 'disabled') + '>'
    + '<b>' + esc(choice.label) + '</b>'
    + (cost ? '<small>' + (afford ? 'Costs 🪙 ' + cost + ' — you carry ' + G.run.gold
        : 'Needs 🪙 ' + cost + ' — you carry only ' + G.run.gold) + '</small>' : '')
    + '</button>';
}
function eventHtml() {
  const ev = G.event;
  // A chained choice appears only if an earlier station set its flag:
  // the line remembers what you did.
  const chain = chainChoiceFor(ev.id);
  const chainHtml = chain
    ? '<button class="relic-choice chain-choice" onclick="chooseEvent(2)">'
      + '<b>✦ ' + esc(chain.label) + '</b>'
      + '<small>The line remembers an earlier station.</small></button>'
    : '';
  return topBarHtml() + '<div class="panel-screen event-screen"><h2>❓ ' + esc(ev.title) + '</h2>'
    + '<p class="event-body">' + esc(ev.body) + '</p>'
    + (G.eventResult
      ? '<p class="panel-sub">' + esc(G.eventResult) + '</p><button class="big-button" onclick="backToMap()">Continue up the line 🗺</button>'
      : '<div class="choice-row">'
        + eventChoiceHtml(ev.a, 0) + eventChoiceHtml(ev.b, 1) + chainHtml + '</div>')
    + '</div>' + deckViewHtml();
}
function chooseEvent(which) {
  if (!G.event || G.eventResult) return; // a station answers once
  const choice = which === 2 ? chainChoiceFor(G.event.id)
    : which === 0 ? G.event.a : G.event.b;
  if (!choice) return;
  if (G.run.gold < eventGoldCost(choice.fx)) return;
  const notes = applyEventFx(choice.fx);
  G.eventResult = choice.result + (notes.length ? ' ' + notes.join(' ') : '');
  SFX.card(); render();
}
function treasureHtml() {
  const relic = RELIC_BY_ID[G.treasure];
  return topBarHtml() + '<div class="panel-screen"><h2>🎁 A brass chest in the baggage car</h2>'
    + (relic
      ? '<div class="choice-row"><button class="relic-choice" onclick="takeTreasure()"><span class="relic-big">' + itemIconSvg(relic) + '</span>'
        + '<b>' + esc(relic.name) + '</b><small>' + esc(relic.text) + '</small><span class="price-tag">TAKE IT</span></button></div>'
      : '<p class="panel-sub">Empty — the ash got here first.</p><button class="big-button" onclick="backToMap()">Continue 🗺</button>')
    + '</div>' + deckViewHtml();
}
function takeTreasure() { gainRelic(G.treasure); G.treasure = null; backToMap(); }
// The ledger names the deck you actually built: count archetype cards
// (and burns, for the furnace faithful) and crown the loudest suit.
function archetypeLabel() {
  const suits = { burn: 0, ember: 0, thorns: 0, draw: 0 };
  const kinds = {
    burn: ['burnScale', 'emberPerBurn', 'burnRandom'],
    ember: ['ember', 'emberDmg', 'emberBlock', 'emberEcho', 'emberSmolder'],
    thorns: ['thorns', 'thornsStrike', 'echoThorns'],
    draw: ['draw', 'comboDraw', 'echoDraw'],
  };
  for (const inst of G.run.deck) {
    const fx = cardFx(inst).map(f => f[0]);
    for (const suit of Object.keys(suits)) {
      if (fx.some(k => kinds[suit].includes(k))) suits[suit] += 1;
    }
  }
  suits.burn += Math.floor((G.run.stats.burns || 0) / 12);
  const best = Object.entries(suits).sort((a, b) => b[1] - a[1])[0];
  const names = { burn: '🔥 BURN — the furnace ate well',
    ember: '☀ EMBER — white heat, held',
    thorns: '🌹 THORNS — they broke on the boiler',
    draw: '🃏 DRAW — the timetable was a weapon' };
  return best[1] >= 4 ? names[best[0]] : '⚖ BALANCED — every tool in the cab';
}
// The run is graded on what it actually did: depth first, then the
// work of the furnace — foes, elites, burns, kindnesses remembered.
function runGrade(won) {
  const r = G.run; const st = r.stats || {};
  const score = (r.floor || 0) * 100 + (won ? 1500 : 0)
    + (st.foesSlain || 0) * 12 + (st.elitesSlain || 0) * 90
    + Math.min(600, (st.burns || 0) * 6) + chainEchoes().length * 70
    + (r.ascension || 0) * 250 + Math.min(300, st.biggestHit || 0);
  const grade = score >= 3400 ? 'S' : score >= 2700 ? 'A'
    : score >= 2000 ? 'B' : score >= 1300 ? 'C' : 'D';
  return { score, grade };
}
// One line for the station board, written from this run's own numbers.
function epitaph(won) {
  const r = G.run; const st = r.stats || {};
  const name = conductorById(r.conductor).name;
  if (won) {
    return st.burns >= 40
      ? name + ' burned ' + st.burns + ' possibilities and kept the one that mattered.'
      : name + ' drove through the dark and brought the sun back in the furnace.';
  }
  if ((r.floor || 0) >= 14) return name + ' almost reached the dawn — the line keeps the rest.';
  if (st.burns >= 30) return name + ' fed the fire everything, and the fire asked for more.';
  if (chainEchoes().length >= 3) return 'The stations still set a place for ' + name + '.';
  return name + ' rests at floor ' + (r.floor || 0) + ', where the ash is warm.';
}
function endHtml(won) {
  const r = G.run;
  const st = r.stats || { burns: 0, cardsPlayed: 0, foesSlain: 0, goldEarned: 0, startedAt: Date.now() };
  const minutes = Math.max(1, Math.round((Date.now() - st.startedAt) / 60000));
  const narrative = storyEnding(won);
  const paras = narrative.split('\n\n').map(p => '<p>' + esc(p) + '</p>').join('');
  const deckNames = r.deck.slice()
    .sort((a, b) => cardName(a).localeCompare(cardName(b)))
    .map(c => esc(cardName(c))).join(' · ');
  const relicNames = r.relics.map(id => esc(RELIC_BY_ID[id].name)).join(' · ');
  const ledger = [
    ['CONDUCTOR', conductorById(r.conductor).name],
    ['REMEMBERED AS', conductorArc().epithet],
    ['STATIONS REMEMBER', chainEchoes().length + ' kindnesses'],
    ['FLOOR REACHED', r.floor + ' / 15'],
    ['BATTLES WON', r.kills],
    ['FOES SLAIN', st.foesSlain],
    ['CARDS BURNED', st.burns],
    ['ARCHETYPE', archetypeLabel()],
    ['CARDS PLAYED', st.cardsPlayed],
    ['ELITES SLAIN', st.elitesSlain || 0],
    ['DAMAGE DEALT', st.dmgDealt || 0],
    ['BIGGEST HIT', st.biggestHit || 0],
    ['DAMAGE TAKEN', st.dmgTaken || 0],
    ['TURNS TAKEN', st.turnsTaken || 0],
    ['POTIONS DRUNK', st.potionsDrunk || 0],
    ['STATIONS VISITED', (r.seenEvents || []).length + ' events'],
    ['DECK', r.deck.length + ' cards'],
    ['RELICS', r.relics.length],
    ['GOLD EARNED', st.goldEarned],
    ['TIME ON THE LINE', minutes + ' min'],
    ['ASCENSION', r.ascension ? 'Asc ' + r.ascension : 'Base'],
    ['SEED', (r.daily ? '☀ daily ' : '') + r.seed],
  ].map(row => '<div class="ledger-row"><span>' + row[0] + '</span><b>' + row[1] + '</b></div>').join('');
  return '<div class="title-screen end-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="story-panel end-panel" role="dialog" aria-label="'
    + (won ? 'Victory' : 'Defeat') + '">'
    + '<div class="story-kicker">' + (won ? 'DAWN, AT LAST' : 'END OF THE LINE') + '</div>'
    + '<h1 class="game-title small-title">' + (won ? 'THE LINE IS FREE' : 'THE FIRE GOES OUT') + '</h1>'
    + '<div class="grade-row"><span class="grade-badge grade-' + runGrade(won).grade + '">'
    + runGrade(won).grade + '</span><span class="grade-score">RUN GRADE · '
    + runGrade(won).score + ' pts</span></div>'
    + '<p class="epitaph">“' + esc(epitaph(won)) + '”</p>'
    + (!won && r.deathCause ? '<p class="death-cause">' + esc(r.deathCause) + '</p>' : '')
    + '<div class="story-body">' + paras + '</div>'
    + (chainEchoes().length
      ? '<p class="echo-list"><b>The line remembers:</b> '
        + chainEchoes().map(esc).join(' · ') + '</p>' : '')
    + '<div class="ledger">' + ledger + '</div>'
    + '<p class="end-deck"><b>Your deck:</b> ' + deckNames + '</p>'
    + '<p class="end-deck"><b>Relics:</b> ' + relicNames + '</p>'
    + (won && r.ascensionUnlockedNow
      ? '<p class="asc-unlock">🔓 Ascension ' + r.ascensionUnlockedNow + ' unlocked — '
        + esc(ASCENSION_LADDER[r.ascensionUnlockedNow].name) + ': '
        + esc(ASCENSION_LADDER[r.ascensionUnlockedNow].text) + '</p>' : '')
    + (r.careerAfter
      ? '<p class="career-line">📒 Career: ' + r.careerAfter.runs + ' runs · '
        + r.careerAfter.wins + ' dawns · best floor '
        + r.careerAfter.bestFloor + '/15</p>' : '')
    + '<div class="title-actions">'
    + '<button class="big-button start-button" onclick="startNewRun()">▶ Ride again — a new run, a new deck</button>'
    + (won && r.ascensionUnlockedNow && r.ascensionUnlockedNow <= ASCENSION_MAX
      ? '<button class="big-button start-button" onclick="rideAscension('
        + r.ascensionUnlockedNow + ')">🔓 Ride Ascension '
        + r.ascensionUnlockedNow + ' now</button>' : '')
    + '<button class="ghost-button title-ghost" onclick="shareLedger(' + (won ? 'true' : 'false') + ')">'
    + (G.copiedLedger ? '✓ Ledger copied — paste it anywhere' : '📋 Share run ledger') + '</button></div>'
    + '</div></div>';
}
// A shareable one-paragraph ledger: result, seed and the numbers that
// tell the story, ready to paste anywhere.
function ledgerText(won) {
  const r = G.run;
  const st = r.stats || { burns: 0, cardsPlayed: 0, foesSlain: 0, goldEarned: 0 };
  return '🚂 EMBERLINE — ' + (won ? 'THE LINE IS FREE' : 'THE FIRE GOES OUT')
    + ' · grade ' + runGrade(won).grade + ' (' + runGrade(won).score + ' pts)'
    + ' · ' + conductorById(r.conductor).name
    + ' · floor ' + r.floor + '/15'
    + (r.ascension ? ' · Ascension ' + r.ascension : '')
    + ' · ' + (r.daily ? 'daily ' : '') + 'seed ' + r.seed
    + '\n“' + epitaph(won) + '”'
    + '\n' + st.foesSlain + ' foes slain (' + (st.elitesSlain || 0) + ' elites) · '
    + st.burns + ' cards burned · '
    + st.cardsPlayed + ' cards played · biggest hit ' + (st.biggestHit || 0)
    + ' · deck of ' + r.deck.length
    + ' · ' + r.relics.length + ' relics · ' + st.goldEarned + ' gold earned'
    + '\nArchetype: ' + archetypeLabel()
    + ' · remembered as ' + conductorArc().epithet
    + (chainEchoes().length
      ? ' · the line remembers: ' + chainEchoes().join('; ') : '')
    + '\nBurn your hand to feed the fire.';
}
function copyLedger(won) {
  const text = ledgerText(won);
  const done = () => { G.copiedLedger = true; SFX.click(); render(); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, done);
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* clipboard refused */ }
    ta.remove(); done();
  }
}
// One tap to share: the native share sheet where the device offers
// one, the clipboard everywhere else — either way the ledger travels.
function shareLedger(won) {
  const text = ledgerText(won);
  if (navigator.share) {
    navigator.share({ title: 'EMBERLINE run ledger', text })
      .then(() => { G.copiedLedger = true; render(); }, () => copyLedger(won));
  } else copyLedger(won);
}
// Victory hands you the next rung immediately, not after a title detour.
function rideAscension(level) {
  G.ascensionPick = Math.min(level, ascensionUnlocked());
  startNewRun();
}
