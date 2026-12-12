// ROLE: every non-battle screen of EMBERLINE — title over the same big
// train as the battle screen (2 conductors to choose from, Ascension
// ladder, daily seed, bestiary entry), the 50-foe bestiary with intent
// cycles, story interlude cards,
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
    + (unlocked < 5 ? ' Beat the line to unlock Asc ' + (unlocked + 1) + '.' : ' The whole ladder is yours.')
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
  const continueBtn = save
    ? '<button class="big-button start-button" onclick="continueRun()">▶ Continue — floor '
      + Math.max(1, save.run.floor) + '/15 · HP ' + save.run.hp + '/' + save.run.maxHp + '</button>'
    : '';
  return '<div class="title-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="title-panel">'
    + '<h1 class="game-title">EMBERLINE</h1>'
    + '<p class="title-hook">BURN YOUR HAND TO FEED THE FIRE</p>'
    + '<p class="title-sub">The ash took the sun a century ago. Two conductors still drive '
    + 'the last ember train across the ash desert — every card in your hand can be played, '
    + 'or burned in the furnace for energy and Ember. Climb 15 floors of rooms and break '
    + 'the station that eats trains, or become the next name on its boards.</p>'
    + '<div class="title-counts">' + CONDUCTORS.length + ' CONDUCTORS · '
    + CARD_POOL.length + ' CARDS · ' + FOE_POOL.length
    + ' FOES · ' + RELIC_POOL.length + ' RELICS · ' + EVENT_POOL.length
    + ' EVENTS · ' + POTION_POOL.length + ' POTIONS · ' + MAP_FLOORS + ' FLOORS · '
    + FOE_POOL.filter(f => f.tier === 'boss').length + ' BOSSES</div>'
    + conductorHtml
    + ascHtml
    + '<div class="title-actions">' + continueBtn
    + '<button class="big-button start-button" onclick="startNewRun()">▶ '
    + (save ? 'New run — abandon the saved train' : 'Board the train') + '</button>'
    + '<button class="ghost-button title-ghost" onclick="startDailyRun()">☀ Daily seed ' + dailySeed() + '</button>'
    + '<button class="ghost-button title-ghost" onclick="openBestiary()">📖 Bestiary — ' + FOE_POOL.length + ' foes</button></div>'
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
    return '◆ ' + m.n + ' VULN';
  }).join(' → ');
}
function bestiaryHtml() {
  const order = { normal: 0, elite: 1, boss: 2 };
  const foes = FOE_POOL.slice().sort((a, b) => order[a.tier] - order[b.tier]);
  const cards = foes.map(def =>
    '<div class="bestiary-card tier-' + def.tier + '">'
    + '<div class="bestiary-art">' + foeArtSvg(def) + '</div>'
    + '<b>' + esc(def.name) + '</b>'
    + '<small class="bestiary-act">' + foeActLabel(def) + ' · ' + def.hp + ' HP</small>'
    + '<small class="bestiary-intents">' + foeIntentCycle(def) + '</small>'
    + (BOSS_PHASES[def.id]
      ? '<small class="bestiary-phase">At half health: ' + BOSS_PHASES[def.id].name + '</small>' : '')
    + '</div>').join('');
  return '<div class="title-screen bestiary-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="bestiary-panel" role="dialog" aria-label="Bestiary">'
    + '<h2 class="bestiary-title">📖 BESTIARY — ' + FOE_POOL.length + ' HAUNTERS OF THE LINE</h2>'
    + '<p class="bestiary-sub">' + foesOfTier('normal').length
    + ' line-haunters across three acts · ' + foesOfTier('elite').length
    + ' elites · ' + foesOfTier('boss').length + ' bosses that change '
    + 'phase at half health. Intents cycle in the order shown — plan around them, then burn.</p>'
    + '<div class="bestiary-grid">' + cards + '</div>'
    + '<button class="big-button" onclick="closeBestiary()">Back to the platform (Esc)</button>'
    + '</div></div>';
}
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
      lines += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" class="map-line' + (walked ? ' map-line-walked' : '') + '"/>';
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
      + NODE_ICONS[node.type] + '<small>' + node.floor + '</small></button>';
  }));
  const bossName = FOE_BY_ID[r.bossId].name;
  const actName = ['ACT I · THE ASH FLATS', 'ACT II · THE RUST YARDS', 'ACT III · THE BLACK TERMINUS'][r.act - 1];
  return topBarHtml()
    + '<div class="map-screen"><div class="map-head"><h2>🗺 The line ahead — 15 floors to ' + bossName + '</h2>'
    + '<p>' + actName + ' · pick a glowing room. ⚔ battle · 💀 elite · 🔥 rest · 🪙 shop · ❓ event · 🎁 treasure · 👹 '
    + bossName + ' ends the run</p></div>'
    + '<div class="map-board">' + mapRailsSvg()
    + '<svg class="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">' + lines + '</svg>' + nodes
    + '<div class="map-sign sign-act1">🚂 ACT I · ASH FLATS</div>'
    + '<div class="map-sign sign-act2">ACT II · RUST YARDS</div>'
    + '<div class="map-sign sign-act3">ACT III · BLACK TERMINUS</div>'
    + '<div class="map-legend">' + bossName + ' WAITS AT FLOOR 15</div></div></div>'
    + countsStripHtml()
    + deckViewHtml();
}
function enterNodeByKey(floor, col) { enterNode(G.run.map[floor - 1][col]); }
function rewardHtml() {
  const rw = G.reward;
  const cards = rw.cards.map(id => {
    const inst = makeCardInstance(id);
    return cardHtml(inst, { playable: !rw.pickedCard, extraClass: rw.pickedCard ? 'card-dim' : 'card-choice',
      onclick: rw.pickedCard ? '' : "takeRewardCard('" + id + "')" });
  }).join('');
  const relics = rw.relics.map(id => {
    const relic = RELIC_BY_ID[id];
    return '<button class="relic-choice" ' + (rw.pickedRelic ? 'disabled' : 'onclick="takeRewardRelic(\'' + id + '\')"') + '>'
      + '<span class="relic-big">' + itemIconSvg(relic) + '</span><b>' + esc(relic.name) + '</b><small>' + esc(relic.text) + '</small></button>';
  }).join('');
  const unpicked = [];
  if (rw.relics.length && !rw.pickedRelic) unpicked.push('a relic');
  if (!rw.pickedCard) unpicked.push('a card');
  return topBarHtml() + '<div class="panel-screen reward-screen"><h2>🏆 ' + (rw.kind === 'elite' ? 'Elite destroyed!' : 'Victory!') + '</h2>'
    + '<p class="panel-sub">Spoils: 🪙 +' + rw.gold + ' gold'
    + (rw.relicGold ? ' (relic shelf empty — gold instead)' : '')
    + (rw.potion ? ' · potion: ' + POTION_BY_ID[rw.potion].name : '')
    + (rw.potionFull ? ' · a potion dropped but your slots are full (' + G.run.potions.length + '/' + G.run.potionSlots + ')' : '')
    + ' · deck of ' + G.run.deck.length + ' cards</p>'
    + (relics ? '<h3>' + (rw.pickedRelic ? 'Relic taken' : 'Take a relic') + '</h3><div class="choice-row">' + relics + '</div>' : '')
    + '<h3>' + (rw.pickedCard ? 'Card added to your deck'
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
function buyShopCard(i) { const o = G.shop.cards[i]; if (G.run.gold < o.price || o.sold) return; G.run.gold -= o.price; o.sold = true; G.run.deck.push(makeCardInstance(o.id)); SFX.coin(); render(); }
function buyShopRelic(i) { const o = G.shop.relics[i]; if (G.run.gold < o.price || o.sold) return; G.run.gold -= o.price; o.sold = true; gainRelic(o.id); render(); }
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
function endHtml(won) {
  const r = G.run;
  const st = r.stats || { burns: 0, cardsPlayed: 0, foesSlain: 0, goldEarned: 0, startedAt: Date.now() };
  const minutes = Math.max(1, Math.round((Date.now() - st.startedAt) / 60000));
  const narrative = won ? STORY.victory[r.bossId] : STORY.defeat;
  const paras = narrative.split('\n\n').map(p => '<p>' + esc(p) + '</p>').join('');
  const deckNames = r.deck.slice()
    .sort((a, b) => cardName(a).localeCompare(cardName(b)))
    .map(c => esc(cardName(c))).join(' · ');
  const relicNames = r.relics.map(id => esc(RELIC_BY_ID[id].name)).join(' · ');
  const ledger = [
    ['CONDUCTOR', conductorById(r.conductor).name],
    ['FLOOR REACHED', r.floor + ' / 15'],
    ['BATTLES WON', r.kills],
    ['FOES SLAIN', st.foesSlain],
    ['CARDS BURNED', st.burns],
    ['ARCHETYPE', archetypeLabel()],
    ['CARDS PLAYED', st.cardsPlayed],
    ['DECK', r.deck.length + ' cards'],
    ['RELICS', r.relics.length],
    ['GOLD EARNED', st.goldEarned],
    ['TIME ON THE LINE', minutes + ' min'],
    ['ASCENSION', r.ascension ? 'Asc ' + r.ascension : 'Base'],
    ['SEED', r.seed],
  ].map(row => '<div class="ledger-row"><span>' + row[0] + '</span><b>' + row[1] + '</b></div>').join('');
  return '<div class="title-screen end-screen">'
    + '<div class="title-backdrop">' + trainBackdropSvg() + '</div>'
    + '<div class="story-panel end-panel" role="dialog" aria-label="'
    + (won ? 'Victory' : 'Defeat') + '">'
    + '<div class="story-kicker">' + (won ? 'DAWN, AT LAST' : 'END OF THE LINE') + '</div>'
    + '<h1 class="game-title small-title">' + (won ? 'THE LINE IS FREE' : 'THE FIRE GOES OUT') + '</h1>'
    + (!won && r.deathCause ? '<p class="death-cause">' + esc(r.deathCause) + '</p>' : '')
    + '<div class="story-body">' + paras + '</div>'
    + '<div class="ledger">' + ledger + '</div>'
    + '<p class="end-deck"><b>Your deck:</b> ' + deckNames + '</p>'
    + '<p class="end-deck"><b>Relics:</b> ' + relicNames + '</p>'
    + (won && r.ascensionUnlockedNow
      ? '<p class="asc-unlock">🔓 Ascension ' + r.ascensionUnlockedNow + ' unlocked — '
        + esc(ASCENSION_LADDER[r.ascensionUnlockedNow].name) + ': '
        + esc(ASCENSION_LADDER[r.ascensionUnlockedNow].text) + '</p>' : '')
    + '<div class="title-actions">'
    + '<button class="big-button start-button" onclick="startNewRun()">▶ Ride again — a new run, a new deck</button>'
    + '<button class="ghost-button title-ghost" onclick="copyLedger(' + (won ? 'true' : 'false') + ')">'
    + (G.copiedLedger ? '✓ Ledger copied' : '📋 Copy run ledger') + '</button></div>'
    + '</div></div>';
}
// A shareable one-paragraph ledger: result, seed and the numbers that
// tell the story, ready to paste anywhere.
function ledgerText(won) {
  const r = G.run;
  const st = r.stats || { burns: 0, cardsPlayed: 0, foesSlain: 0, goldEarned: 0 };
  return '🚂 EMBERLINE — ' + (won ? 'THE LINE IS FREE' : 'THE FIRE GOES OUT')
    + ' · ' + conductorById(r.conductor).name
    + ' · floor ' + r.floor + '/15'
    + (r.ascension ? ' · Ascension ' + r.ascension : '')
    + ' · seed ' + r.seed
    + '\n' + st.foesSlain + ' foes slain · ' + st.burns + ' cards burned · '
    + st.cardsPlayed + ' cards played · deck of ' + r.deck.length
    + ' · ' + r.relics.length + ' relics · ' + st.goldEarned + ' gold earned'
    + '\\nArchetype: ' + archetypeLabel()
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
