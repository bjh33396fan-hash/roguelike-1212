// ROLE: the 96-card pool of EMBERLINE as one data table — attacks, skills,
// persistent Powers, X-cost finishers, Retain and Combo cards, and 3 curses
// the line can force into your deck. Every card can be played for its cost,
// or burned in the furnace for +1 energy and +1 Ember. Four archetypes run
// through the pool: burn, Ember, Thorns and draw. Effects are data rows the
// combat engine interprets, so a new card is a row.
'use strict';
function cardRow(id, name, cost, type, rarity, art, text, fx, upText, upFx, opts) {
  return { id, name, cost, type, rarity, art, text, fx, upText, upFx,
    retain: !!(opts && opts.retain) };
}
const CARD_POOL = [
  // --- common attacks: shovels, pokers and thrown coal ---
  cardRow('coal_shovel','Coal Shovel',1,'attack','common','shovel','Deal 7 damage.',[['dmg',7]],'Deal 10 damage.',[['dmg',10]]),
  cardRow('poker_jab','Poker Jab',0,'attack','common','poker','Deal 4 damage.',[['dmg',4]],'Deal 6 damage.',[['dmg',6]]),
  cardRow('spark_toss','Spark Toss',1,'attack','common','spark','Deal 5 damage. Apply 2 Smolder.',[['dmg',5],['poison',2]],'Deal 7 damage. Apply 3 Smolder.',[['dmg',7],['poison',3]]),
  cardRow('cinder_cut','Cinder Cut',1,'attack','common','blade','Deal 8 damage.',[['dmg',8]],'Deal 11 damage.',[['dmg',11]]),
  cardRow('boiler_kick','Boiler Kick',2,'attack','common','boot','Deal 13 damage.',[['dmg',13]],'Deal 17 damage.',[['dmg',17]]),
  cardRow('rivet_shot','Rivet Shot',1,'attack','common','rivet','Deal 6 damage. Draw 1 card.',[['dmg',6],['draw',1]],'Deal 9 damage. Draw 1 card.',[['dmg',9],['draw',1]]),
  cardRow('ash_sweep','Ash Sweep',1,'attack','common','broom','Deal 5 damage to ALL foes.',[['dmgAll',5]],'Deal 8 damage to ALL foes.',[['dmgAll',8]]),
  cardRow('stoke_strike','Stoke Strike',1,'attack','common','flame','Deal 6 damage. Gain 1 Ember.',[['dmg',6],['ember',1]],'Deal 9 damage. Gain 1 Ember.',[['dmg',9],['ember',1]]),
  cardRow('lantern_smash','Lantern Smash',1,'attack','common','lantern','Deal 7 damage. Apply 1 Vulnerable.',[['dmg',7],['vuln',1]],'Deal 9 damage. Apply 2 Vulnerable.',[['dmg',9],['vuln',2]]),
  cardRow('coupling_chain','Coupling Chain',2,'attack','common','chain','Deal 6 damage twice.',[['dmg',6],['dmg',6]],'Deal 8 damage twice.',[['dmg',8],['dmg',8]]),
  cardRow('whistle_blast','Whistle Blast',1,'attack','common','whistle','Deal 5 damage. Apply 1 Weak.',[['dmg',5],['weak',1]],'Deal 8 damage. Apply 1 Weak.',[['dmg',8],['weak',1]]),
  cardRow('gravel_spray','Gravel Spray',0,'attack','common','gravel','Deal 3 damage to ALL foes.',[['dmgAll',3]],'Deal 5 damage to ALL foes.',[['dmgAll',5]]),
  // --- uncommon attacks: pistons, slag and the redline ---
  cardRow('furnace_blast','Furnace Blast',2,'attack','uncommon','furnace','Deal 16 damage. Gain 1 Ember.',[['dmg',16],['ember',1]],'Deal 21 damage. Gain 1 Ember.',[['dmg',21],['ember',1]]),
  cardRow('molten_arc','Molten Arc',1,'attack','uncommon','arc','Deal 9 damage. Apply 3 Smolder.',[['dmg',9],['poison',3]],'Deal 12 damage. Apply 4 Smolder.',[['dmg',12],['poison',4]]),
  cardRow('piston_punch','Piston Punch',2,'attack','uncommon','piston','Deal 11 damage. Gain 8 Block.',[['dmg',11],['block',8]],'Deal 14 damage. Gain 11 Block.',[['dmg',14],['block',11]]),
  cardRow('ember_rain','Ember Rain',2,'attack','uncommon','rain','Deal 9 damage to ALL foes.',[['dmgAll',9]],'Deal 12 damage to ALL foes.',[['dmgAll',12]]),
  cardRow('redline_rush','Redline Rush',1,'attack','uncommon','gauge','Deal 7 damage. Gain 1 energy.',[['dmg',7],['energy',1]],'Deal 10 damage. Gain 1 energy.',[['dmg',10],['energy',1]]),
  cardRow('slag_hammer','Slag Hammer',2,'attack','uncommon','hammer','Deal 18 damage. Lose 2 HP.',[['dmg',18],['loseHp',2]],'Deal 24 damage. Lose 2 HP.',[['dmg',24],['loseHp',2]]),
  cardRow('signal_flare','Signal Flare',1,'attack','uncommon','flare','Deal 6 damage. Apply 2 Vulnerable.',[['dmg',6],['vuln',2]],'Deal 8 damage. Apply 3 Vulnerable.',[['dmg',8],['vuln',3]]),
  cardRow('cinder_hound','Hound of Cinders',2,'attack','uncommon','hound','Deal 5 damage three times.',[['dmg',5],['dmg',5],['dmg',5]],'Deal 7 damage three times.',[['dmg',7],['dmg',7],['dmg',7]]),
  cardRow('pressure_valve','Pressure Valve',1,'attack','uncommon','valve','Deal damage equal to twice your Ember.',[['emberDmg',2]],'Deal damage equal to 3× your Ember.',[['emberDmg',3]]),
  cardRow('midnight_express','Midnight Express',3,'attack','uncommon','train','Deal 24 damage.',[['dmg',24]],'Deal 32 damage.',[['dmg',32]]),
  // --- rare attacks: the terminus guns ---
  cardRow('terminus_cannon','Terminus Cannon',3,'attack','rare','cannon','Deal 30 damage. Apply 2 Vulnerable.',[['dmg',30],['vuln',2]],'Deal 40 damage. Apply 2 Vulnerable.',[['dmg',40],['vuln',2]]),
  cardRow('supernova_coal','Supernova Coal',2,'attack','rare','sun','Deal 14 damage to ALL foes. Gain 2 Ember.',[['dmgAll',14],['ember',2]],'Deal 18 damage to ALL foes. Gain 2 Ember.',[['dmgAll',18],['ember',2]]),
  cardRow('dragon_of_the_line','Dragon of the Line',3,'attack','rare','dragon','Deal 12 damage three times.',[['dmg',12],['dmg',12],['dmg',12]],'Deal 15 damage three times.',[['dmg',15],['dmg',15],['dmg',15]]),
  cardRow('final_timetable','Final Timetable',2,'attack','rare','clock','Deal 15 damage. Draw 2 cards.',[['dmg',15],['draw',2]],'Deal 20 damage. Draw 2 cards.',[['dmg',20],['draw',2]]),
  cardRow('heart_of_engine','Heart of the Engine',2,'attack','rare','heart','Deal 10 damage. Gain 2 Strength.',[['dmg',10],['str',2]],'Deal 14 damage. Gain 3 Strength.',[['dmg',14],['str',3]]),
  cardRow('black_sun_strike','Black Sun Strike',3,'attack','rare','eclipse','Deal 20 damage. Apply 6 Smolder.',[['dmg',20],['poison',6]],'Deal 26 damage. Apply 8 Smolder.',[['dmg',26],['poison',8]]),
  // --- common skills: plates, veils and timetables ---
  cardRow('iron_plate','Iron Plate',1,'skill','common','plate','Gain 8 Block.',[['block',8]],'Gain 11 Block.',[['block',11]]),
  cardRow('ash_veil','Ash Veil',1,'skill','common','veil','Gain 6 Block. Apply 1 Weak.',[['block',6],['weak',1]],'Gain 9 Block. Apply 1 Weak.',[['block',9],['weak',1]]),
  cardRow('quick_shovel','Quick Shovel',0,'skill','common','shovel','Draw 2 cards.',[['draw',2]],'Draw 3 cards.',[['draw',3]]),
  cardRow('coal_toss','Coal Toss',0,'skill','common','coal','Gain 1 energy. Gain 1 Ember.',[['energy',1],['ember',1]],'Gain 2 energy. Gain 1 Ember.',[['energy',2],['ember',1]]),
  cardRow('brace','Brace for the Curve',1,'skill','common','brace','Gain 10 Block.',[['block',10]],'Gain 14 Block.',[['block',14]]),
  cardRow('patch_boiler','Patch the Boiler',1,'skill','common','patch','Heal 5 HP. Gain 4 Block.',[['heal',5],['block',4]],'Heal 8 HP. Gain 6 Block.',[['heal',8],['block',6]]),
  cardRow('smoke_screen','Smoke Screen',1,'skill','common','smoke','Apply 2 Weak. Gain 5 Block.',[['weak',2],['block',5]],'Apply 3 Weak. Gain 7 Block.',[['weak',3],['block',7]]),
  cardRow('oil_can','Oil Can',1,'skill','common','oil','Gain 2 Ember.',[['ember',2]],'Gain 3 Ember.',[['ember',3]]),
  cardRow('timetable','Timetable',1,'skill','common','clock','Draw 2 cards. Gain 4 Block.',[['draw',2],['block',4]],'Draw 3 cards. Gain 4 Block.',[['draw',3],['block',4]]),
  cardRow('sandbag','Sandbag Wall',2,'skill','common','sand','Gain 16 Block.',[['block',16]],'Gain 21 Block.',[['block',21]]),
  cardRow('rivet_wall','Rivet Wall',1,'skill','common','wall','Gain 7 Block. Gain 1 Dexterity.',[['block',7],['dex',1]],'Gain 10 Block. Gain 1 Dexterity.',[['block',10],['dex',1]]),
  cardRow('catch_breath','Catch Your Breath',0,'skill','common','breath','Gain 4 Block. Draw 1 card.',[['block',4],['draw',1]],'Gain 6 Block. Draw 1 card.',[['block',6],['draw',1]]),
  // --- uncommon skills: rhythm, mirrors and brakes ---
  cardRow('firebreak','Firebreak',2,'skill','uncommon','break','Gain 18 Block. Gain 1 Ember.',[['block',18],['ember',1]],'Gain 24 Block. Gain 1 Ember.',[['block',24],['ember',1]]),
  cardRow('stokers_rhythm',"Stoker's Rhythm",1,'skill','uncommon','rhythm','Draw 2 cards. Gain 1 energy.',[['draw',2],['energy',1]],'Draw 3 cards. Gain 1 energy.',[['draw',3],['energy',1]]),
  cardRow('ash_mirror','Ash Mirror',1,'skill','uncommon','mirror','Gain 6 Block. Gain 3 Thorns.',[['block',6],['thorns',3]],'Gain 9 Block. Gain 4 Thorns.',[['block',9],['thorns',4]]),
  cardRow('pressure_gauge','Pressure Gauge',1,'skill','uncommon','gauge','Gain 2 Strength.',[['str',2]],'Gain 3 Strength.',[['str',3]]),
  cardRow('soot_cloak','Soot Cloak',1,'skill','uncommon','cloak','Gain 2 Dexterity.',[['dex',2]],'Gain 3 Dexterity.',[['dex',3]]),
  cardRow('second_wind','Second Wind',2,'skill','uncommon','wind','Heal 12 HP.',[['heal',12]],'Heal 17 HP.',[['heal',17]]),
  cardRow('coal_reserve','Coal Reserve',1,'skill','uncommon','coal','Gain 2 energy.',[['energy',2]],'Gain 3 energy.',[['energy',3]]),
  cardRow('signal_lamp','Signal Lamp',1,'skill','uncommon','lantern','Apply 2 Vulnerable to ALL foes.',[['vulnAll',2]],'Apply 3 Vulnerable to ALL foes.',[['vulnAll',3]]),
  cardRow('emergency_brake','Emergency Brake',2,'skill','uncommon','brake','Gain 22 Block. Lose 1 energy.',[['block',22],['energy',-1]],'Gain 30 Block. Lose 1 energy.',[['block',30],['energy',-1]]),
  cardRow('golden_spike','Golden Spike',1,'skill','uncommon','spike','Gain 25 gold. Draw 1 card.',[['gold',25],['draw',1]],'Gain 40 gold. Draw 1 card.',[['gold',40],['draw',1]]),
  // --- powers: persistent, they trigger every turn once played ---
  cardRow('burning_heart','Burning Heart',2,'power','uncommon','heart','Power: at the start of your turn, gain 1 Ember.',[['power','burning_heart',1]],'Power: at the start of your turn, gain 2 Ember.',[['power','burning_heart',2]]),
  cardRow('iron_lungs','Iron Lungs',1,'power','uncommon','lungs','Power: at the start of your turn, gain 5 Block.',[['power','iron_lungs',5]],'Power: at the start of your turn, gain 8 Block.',[['power','iron_lungs',8]]),
  cardRow('evercoal','Evercoal',1,'power','uncommon','coal','Power: first burn each turn gains +1 energy.',[['power','evercoal',1]],'Power: first burn each turn gains +1 energy, +1 Ember.',[['power','evercoal',2]]),
  cardRow('thorn_coat','Thorn Coat',1,'power','uncommon','thorn','Gain 4 Thorns. Power: gain 1 Thorns at the start of your turn.',[['thorns',4],['power','thorn_coat',1]],'Gain 6 Thorns. Power: gain 2 Thorns at the start of your turn.',[['thorns',6],['power','thorn_coat',2]]),
  cardRow('conductors_promise',"Conductor's Promise",2,'power','uncommon','ticket','Power: at the start of your turn, draw 1 card.',[['power','conductors_promise',1]],'Power: at the start of your turn, draw 1 card and heal 2 HP.',[['power','conductors_promise',2]]),
  cardRow('furnace_saint','Furnace Saint',2,'power','uncommon','saint','Power: at the start of your turn, heal 3 HP.',[['power','furnace_saint',3]],'Power: at the start of your turn, heal 5 HP.',[['power','furnace_saint',5]]),
  cardRow('perpetual_stoker','Perpetual Stoker',2,'power','rare','stoker','Power: each turn, gain 1 Ember, draw 1 card.',[['power','perpetual_stoker',1]],'Power: each turn, gain 2 Ember, draw 1 card.',[['power','perpetual_stoker',2]]),
  cardRow('living_locomotive','Living Locomotive',3,'power','rare','train','Gain 2 Strength. Power: gain 1 Strength at the start of your turn.',[['str',2],['power','living_locomotive',1]],'Gain 3 Strength. Power: gain 1 Strength at the start of your turn.',[['str',3],['power','living_locomotive',1]]),
  cardRow('ashen_crown','Ashen Crown',2,'power','rare','crown','Gain 1 Strength and 1 Dexterity. Power: gain 1 Ember at the start of your turn.',[['str',1],['dex',1],['power','ashen_crown',1]],'Gain 2 Strength and 2 Dexterity. Power: gain 1 Ember at the start of your turn.',[['str',2],['dex',2],['power','ashen_crown',1]]),
  cardRow('unburnt_name','The Unburnt Name',1,'power','rare','name','Gain 8 Max HP. Power: heal 1 HP at the start of your turn.',[['maxHp',8],['power','unburnt_name',1]],'Gain 12 Max HP. Power: heal 2 HP at the start of your turn.',[['maxHp',12],['power','unburnt_name',2]]),
  // --- rare skills: tickets out of the ash ---
  cardRow('phoenix_ticket','Phoenix Ticket',2,'skill','rare','ticket','Heal 20 HP. Draw 1 card.',[['heal',20],['draw',1]],'Heal 28 HP. Draw 1 card.',[['heal',28],['draw',1]]),
  cardRow('overdrive','Overdrive',1,'skill','rare','overdrive','Gain 2 energy. Draw 3 cards.',[['energy',2],['draw',3]],'Gain 2 energy. Draw 4 cards.',[['energy',2],['draw',4]]),
  cardRow('ash_rebirth','Ash Rebirth',2,'skill','rare','rebirth','Heal 14 HP. Gain 14 Block.',[['heal',14],['block',14]],'Heal 20 HP. Gain 20 Block.',[['heal',20],['block',20]]),
  cardRow('master_key','Master Key',1,'skill','rare','key','Gain 50 gold. Draw 2 cards.',[['gold',50],['draw',2]],'Gain 75 gold. Draw 2 cards.',[['gold',75],['draw',2]]),
  cardRow('perfect_schedule','Perfect Schedule',2,'skill','rare','clock','Draw 4 cards. Gain 1 energy.',[['draw',4],['energy',1]],'Draw 5 cards. Gain 1 energy.',[['draw',5],['energy',1]]),
  cardRow('stoke_the_sun','Stoke the Sun',2,'skill','rare','sun','Gain 5 Ember.',[['ember',5]],'Gain 7 Ember.',[['ember',7]]),
  // --- burn archetype: the furnace eats, the train answers ---
  cardRow('kindling','Kindling',0,'skill','common','flame','Gain 1 Ember for each card burned this turn.',[['emberPerBurn',1]],'Draw 1 card. Gain 1 Ember for each card burned this turn.',[['draw',1],['emberPerBurn',1]]),
  cardRow('feed_the_boiler','Feed the Boiler',1,'attack','common','furnace','Deal 6 damage, +4 for each card burned this turn.',[['dmg',6],['burnScale',4]],'Deal 8 damage, +5 for each card burned this turn.',[['dmg',8],['burnScale',5]]),
  cardRow('ashes_to_ashes','Ashes to Ashes',2,'skill','uncommon','smoke','Burn 2 random cards from your hand. Draw 2 cards.',[['burnRandom',2],['draw',2]],'Burn 2 random cards from your hand. Draw 3 cards.',[['burnRandom',2],['draw',3]]),
  cardRow('second_furnace','Second Furnace',2,'power','uncommon','furnace','Power: whenever you burn a card, gain 4 Block.',[['power','second_furnace',4]],'Power: whenever you burn a card, gain 7 Block.',[['power','second_furnace',7]]),
  cardRow('pyre_ticket','Pyre Ticket',1,'skill','uncommon','ticket','Retain. Gain 2 energy. Exhaust.',[['energy',2]],'Retain. Gain 3 energy. Exhaust.',[['energy',3]],{ retain: true }),
  cardRow('cinder_offering','Cinder Offering',0,'attack','uncommon','spark','Deal 9 damage. Add a Soot Curse to your discard pile.',[['dmg',9],['curseAdd','soot_curse']],'Deal 13 damage. Add a Soot Curse to your discard pile.',[['dmg',13],['curseAdd','soot_curse']]),
  cardRow('furnace_choir','Furnace Choir',2,'power','rare','whistle','Power: burns deal 4 damage to ALL foes.',[['power','furnace_choir',4]],'Power: burns deal 6 damage to ALL foes.',[['power','furnace_choir',6]]),
  // --- Ember archetype: keep the fire high, cash it in ---
  cardRow('ember_siphon','Ember Siphon',1,'attack','common','valve','Deal 5 damage. Gain Ember equal to half your Ember, rounded down.',[['dmg',5],['emberEcho',2]],'Deal 7 damage. Gain Ember equal to half your Ember, rounded down.',[['dmg',7],['emberEcho',2]]),
  cardRow('white_heat','White Heat',1,'skill','common','sun','Gain Block equal to twice your Ember.',[['emberBlock',2]],'Gain Block equal to 3× your Ember.',[['emberBlock',3]]),
  cardRow('solar_flare','Solar Flare','X','attack','uncommon','flare','Deal 7 damage X times.',[['xDmg',7]],'Deal 9 damage X times.',[['xDmg',9]]),
  cardRow('ember_tithe','Ember Tithe',1,'power','uncommon','spike','Power: each turn, if Ember is 4+, gain 1 energy.',[['power','ember_tithe',4]],'Power: each turn, if Ember is 3+, gain 1 energy.',[['power','ember_tithe',3]]),
  cardRow('molten_heartbeat','Molten Heartbeat',1,'skill','uncommon','heart','Gain 2 Ember. Combo: if you played 2+ cards this turn, gain 1 energy.',[['ember',2],['comboEnergy',1]],'Gain 3 Ember. Combo: if you played 2+ cards this turn, gain 1 energy.',[['ember',3],['comboEnergy',1]]),
  cardRow('heartfire_lance','Heartfire Lance',2,'attack','rare','blade','Deal 10 damage. Apply Smolder equal to your Ember.',[['dmg',10],['emberSmolder',1]],'Deal 14 damage. Apply Smolder equal to your Ember.',[['dmg',14],['emberSmolder',1]]),
  // --- Thorns archetype: let them break on the boiler ---
  cardRow('barbed_coupling','Barbed Coupling',1,'skill','common','chain','Gain 7 Block and 3 Thorns.',[['block',7],['thorns',3]],'Gain 10 Block and 4 Thorns.',[['block',10],['thorns',4]]),
  cardRow('thorn_lash','Thorn Lash',1,'attack','common','thorn','Deal damage equal to twice your Thorns.',[['thornsStrike',2]],'Deal damage equal to 3× your Thorns.',[['thornsStrike',3]]),
  cardRow('briar_boiler','Briar Boiler',2,'power','uncommon','thorn','Power: whenever a foe attacks you, gain 2 Thorns.',[['power','briar_boiler',2]],'Power: whenever a foe attacks you, gain 3 Thorns.',[['power','briar_boiler',3]]),
  cardRow('rose_of_rust','Rose of Rust',1,'skill','uncommon','veil','Retain. Gain 5 Thorns.',[['thorns',5]],'Retain. Gain 8 Thorns.',[['thorns',8]],{ retain: true }),
  cardRow('iron_garden','Iron Garden',2,'power','rare','wall','Power: each turn, gain Block equal to your Thorns.',[['power','iron_garden',1]],'Power: each turn, gain Block = Thorns, then +2 Thorns.',[['power','iron_garden',2]]),
  // --- draw archetype: the timetable is a weapon ---
  cardRow('handful_of_sparks','Handful of Sparks',1,'attack','common','spark','Deal 3 damage for each card in your hand.',[['handStrike',3]],'Deal 4 damage for each card in your hand.',[['handStrike',4]]),
  cardRow('timetable_thief','Timetable Thief',1,'skill','common','clock','Draw 2 cards. Combo: if you played 2+ cards this turn, draw 1 more.',[['draw',2],['comboDraw',1]],'Draw 2 cards. Combo: if you played 2+ cards this turn, draw 2 more.',[['draw',2],['comboDraw',2]]),
  cardRow('express_post','Express Post',1,'skill','uncommon','ticket','Retain. Draw 3 cards.',[['draw',3]],'Retain. Draw 4 cards.',[['draw',4]],{ retain: true }),
  cardRow('shuffled_signal','Shuffled Signal',0,'skill','uncommon','signal','Draw 1 card. Combo: if you played 2+ cards this turn, gain 1 energy.',[['draw',1],['comboEnergy',1]],'Draw 2 cards. Combo: if you played 2+ cards this turn, gain 1 energy.',[['draw',2],['comboEnergy',1]]),
  cardRow('paper_lantern','Paper Lantern',1,'skill','uncommon','lantern','Gain 6 Block. Next turn, gain 8 Block.',[['block',6],['nextBlock',8]],'Gain 8 Block. Next turn, gain 12 Block.',[['block',8],['nextBlock',12]]),
  cardRow('grand_departure','Grand Departure','X','skill','rare','train','Draw X cards. Gain X Ember.',[['xDraw',1],['xEmber',1]],'Draw X+1 cards. Gain X Ember.',[['xDrawPlus',1],['xEmber',1]]),
  // --- X-cost, combo finishers and the curses of the line ---
  cardRow('whistle_of_dawn','Whistle of Dawn','X','skill','uncommon','whistle','Gain 6 Block X times.',[['xBlock',6]],'Gain 8 Block X times.',[['xBlock',8]]),
  cardRow('all_aboard','All Aboard!','X','attack','rare','train','Deal 6 damage to ALL foes X times.',[['xDmgAll',6]],'Deal 8 damage to ALL foes X times.',[['xDmgAll',8]]),
  cardRow('dead_mans_switch',"Dead Man's Switch",2,'attack','rare','brake','Deal 14 damage. Combo: if you played 2+ cards this turn, deal 14 again.',[['dmg',14],['comboDmg',14]],'Deal 18 damage. Combo: if you played 2+ cards this turn, deal 18 again.',[['dmg',18],['comboDmg',18]]),
  cardRow('soot_curse','Soot Curse','✕','curse','curse','smoke','Unplayable. At end of turn, gain 1 Weak. Burn it or suffer it.',[],'Unplayable. At end of turn, gain 1 Weak. Burn it or suffer it.',[]),
  cardRow('cinder_curse','Cinder Curse','✕','curse','curse','flame','Unplayable. At end of turn, lose 3 HP. Burn it or suffer it.',[],'Unplayable. At end of turn, lose 3 HP. Burn it or suffer it.',[]),
  cardRow('rust_curse','Rust Curse','✕','curse','curse','chain','Unplayable. At end of turn, lose 6 gold. Burn it or suffer it.',[],'Unplayable. At end of turn, lose 6 gold. Burn it or suffer it.',[]),
];
const CARD_BY_ID = Object.fromEntries(CARD_POOL.map(c => [c.id, c]));
const STARTER_DECK = ['coal_shovel','coal_shovel','coal_shovel','coal_shovel','cinder_cut',
  'iron_plate','iron_plate','iron_plate','iron_plate','quick_shovel','coal_toss','ash_veil'];
function cardDef(instance) { return CARD_BY_ID[instance.id]; }
function cardText(instance) {
  const d = cardDef(instance);
  const base = instance.up ? d.upText : d.text;
  return typeof EXHAUST_ON_PLAY !== 'undefined' && EXHAUST_ON_PLAY.has(d.id)
    ? base + ' Exhaust.' : base;
}
function cardFx(instance) { const d = cardDef(instance); return instance.up ? d.upFx : d.fx; }
function cardName(instance) { const d = cardDef(instance); return d.name + (instance.up ? '+' : ''); }
let cardUidSeq = 0;
function makeCardInstance(id, up) { return { id, up: !!up, uid: 'c' + (++cardUidSeq) }; }
