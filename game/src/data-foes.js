// ROLE: the 104 foes of the ash desert as one data table — 82 line-haunters
// in three act pools (the deep line never sends ash rats), 16 elites and
// 6 bosses with three phases each (half health, then quarter health) and
// signature intents only they speak: the Terminus collects its toll, the
// Black Sun devours your Ember. Each foe's intent cycle is data: attack,
// defend, buff, debuff or curse, shown above its head — the banner always
// tells the truth, so a boss fight is a timetable you can plan around.
'use strict';
function foeRow(id, name, tier, hp, art, hue, scale, moves) {
  return { id, name, tier, hp, art, hue, scale, moves };
}
function atk(n, hits) { return { kind: 'attack', n, hits: hits || 1 }; }
function guard(n) { return { kind: 'defend', n }; }
function buff(n) { return { kind: 'buff', n }; }
function hex(kind, n) { return { kind, n }; }
// Boss signatures. toll: a crushing blow that also stamps a curse into
// your discard if any of it lands past Block. devour: the engine eats up
// to n of your Ember and grows stronger and whole on it.
function toll(n) { return { kind: 'toll', n, hits: 1 }; }
function devour(n) { return { kind: 'devour', n }; }
const FOE_POOL = [
  foeRow('ash_rat','Ash Rat','normal',28,'rat',28,0.72,[atk(6),atk(8),guard(6)]),
  foeRow('soot_imp','Soot Imp','normal',32,'imp',265,0.78,[atk(7),hex('weak',1),atk(9)]),
  foeRow('cinder_crow','Cinder Crow','normal',30,'crow',210,0.8,[atk(5,2),atk(10),buff(2)]),
  foeRow('rust_hound','Rust Hound','normal',40,'hound',18,0.9,[atk(9),atk(6,2),guard(8)]),
  foeRow('ticket_ghost','Ticket Ghost','normal',36,'ghost',190,0.92,[hex('vuln',1),atk(11),atk(8)]),
  foeRow('slag_golem','Slag Golem','normal',58,'golem',24,1.05,[atk(12),guard(12),atk(15)]),
  foeRow('ember_moth','Ember Moth','normal',34,'moth',36,0.82,[atk(6),buff(3),atk(12)]),
  foeRow('coal_serpent','Coal Serpent','normal',48,'serpent',150,0.98,[atk(10),hex('weak',2),atk(7,2)]),
  foeRow('lantern_wraith','Lantern Wraith','normal',44,'wraith',48,0.95,[atk(12),hex('vuln',2),guard(10)]),
  foeRow('gravel_brute','Gravel Brute','normal',66,'brute',90,1.1,[atk(14),atk(18),guard(10)]),
  foeRow('ash_witch','Ash Witch','normal',52,'witch',300,0.95,[hex('weak',2),atk(13),buff(3)]),
  foeRow('iron_tick','Iron Tick','normal',42,'tick',0,0.85,[atk(4,3),guard(14),atk(11)]),
  foeRow('signal_keeper','Signal Keeper','normal',56,'keeper',130,1.0,[buff(2),atk(13),hex('vuln',1),atk(16)]),
  // Act II/III haunters: heavier, stranger, some curse your deck.
  foeRow('clinker_bat','Clinker Bat','normal',38,'bat',255,0.82,[atk(6,2),hex('weak',1),atk(11)]),
  foeRow('furnace_acolyte','Furnace Acolyte','normal',54,'acolyte',14,0.95,[buff(3),atk(12),hex('curse',1),atk(15)]),
  foeRow('switchyard_ghoul','Switchyard Ghoul','normal',62,'ghoul',95,1.02,[atk(13),atk(8,2),guard(12)]),
  foeRow('glasshouse_moth','Glasshouse Moth','normal',46,'glassmoth',170,0.9,[hex('vuln',2),atk(7,2),buff(3)]),
  foeRow('tender_of_ash','Tender of Ash','normal',72,'tender',330,1.08,[guard(16),atk(16),hex('curse',1),atk(11,2)]),
  foeRow('last_brakeman','The Last Brakeman','normal',68,'brakeman',205,1.05,[atk(15),hex('weak',2),atk(19),guard(14)]),
  foeRow('pocket_gnome','Pocket Gnome','normal',26,'gnome',95,0.7,[atk(5),hex('weak',1),atk(8)]),
  foeRow('cinder_toad','Cinder Toad','normal',44,'toad',25,0.88,[atk(8),guard(10),atk(6,2)]),
  foeRow('ash_heron','Ash Heron','normal',40,'heron',200,0.95,[atk(7,2),hex('vuln',1),atk(13)]),
  foeRow('furnace_mimic','Furnace Mimic','normal',64,'mimic',12,1.05,[guard(14),atk(15),hex('curse',1),atk(10,2)]),
  foeRow('night_porter','Night Porter','normal',58,'porter',240,1.0,[atk(12),hex('weak',2),atk(8,2),buff(2)]),
  foeRow('ash_miller','Ash Miller','normal',42,'miller',42,1.0,[atk(7),guard(8),atk(5,2)]),
  foeRow('mirror_porter','Mirror Porter','normal',58,'mirrorporter',185,1.04,[hex('vuln',2),atk(12),guard(12),hex('curse',1)]),
  foeRow('dawn_eater','Dawn Eater','normal',68,'dawneater',315,1.12,[atk(15),hex('weak',2),atk(10,2),buff(2)]),
  foeRow('soot_ferret','Soot Ferret','normal',34,'ferret',30,0.78,[atk(6),hex('weak',1),atk(5,2)]),
  foeRow('platform_usher','Platform Usher','normal',60,'usher',215,1.02,[hex('vuln',2),atk(13),guard(12)]),
  foeRow('cinder_archivist','Cinder Archivist','normal',74,'archivist',340,1.08,[hex('curse',1),atk(16),hex('weak',2),atk(11,2)]),
  foeRow('siding_sprite','Siding Sprite','normal',30,'sprite',120,0.74,[atk(5,2),buff(2),atk(9)]),
  foeRow('ash_badger','Ash Badger','normal',44,'badger',35,0.9,[atk(9),guard(8),atk(12)]),
  foeRow('rivet_crab','Rivet Crab','normal',48,'crab',200,0.92,[guard(12),atk(10),atk(6,2)]),
  foeRow('switch_witch','Switch Witch','normal',56,'switchwitch',275,0.98,[hex('weak',2),atk(13),buff(3)]),
  foeRow('signal_harpy','Signal Harpy','normal',52,'harpy',320,0.95,[atk(7,2),hex('vuln',2),atk(14)]),
  foeRow('kiln_hound','Kiln Hound','normal',62,'kilnhound',15,1.02,[atk(13),atk(8,2),buff(2)]),
  foeRow('cinder_duchess','Cinder Duchess','normal',76,'duchess',345,1.1,[hex('vuln',2),atk(17),hex('curse',1),atk(12,2)]),
  foeRow('engine_ghost','Engine Ghost','normal',70,'engineghost',230,1.08,[atk(16),guard(16),hex('weak',2),atk(20)]),
  // Gen19: the line doubles its haunters — Act I small fry first.
  foeRow('ash_mole','Ash Mole','normal',30,'mole',32,0.74,[atk(6),guard(8),atk(9)]),
  foeRow('cinder_snail','Cinder Snail','normal',38,'snail',18,0.8,[guard(10),atk(7),buff(2)]),
  foeRow('soot_sparrow','Soot Sparrow','normal',26,'sparrow',222,0.7,[atk(4,2),atk(8),hex('weak',1)]),
  foeRow('rust_beetle','Rust Beetle','normal',36,'beetle',26,0.82,[guard(9),atk(8),atk(5,2)]),
  foeRow('lamp_eel','Lamp Eel','normal',34,'eel',190,0.84,[atk(7),hex('vuln',1),atk(10)]),
  foeRow('coal_crab','Coal Crab','normal',42,'coalcrab',8,0.88,[atk(9),guard(11),atk(6,2)]),
  foeRow('ash_fox','Ash Fox','normal',36,'fox',28,0.86,[atk(8),atk(5,2),buff(2)]),
  foeRow('ticket_mole','Ticket Mole','normal',32,'ticketmole',45,0.76,[hex('weak',1),atk(8),guard(7)]),
  foeRow('ember_newt','Ember Newt','normal',30,'newt',16,0.76,[atk(6),buff(3),atk(11)]),
  foeRow('soot_weasel','Soot Weasel','normal',34,'weasel',260,0.8,[atk(5,2),atk(9),guard(6)]),
  foeRow('gravel_gecko','Gravel Gecko','normal',36,'gecko',110,0.82,[atk(7),hex('vuln',1),atk(6,2)]),
  foeRow('platform_cat','Platform Cat','normal',32,'cat',300,0.78,[atk(9),guard(6),buff(2)]),
  foeRow('cinder_hen','Cinder Hen','normal',34,'hen',38,0.8,[atk(5,2),hex('weak',1),atk(10)]),
  foeRow('ash_pup','Ash Pup','normal',28,'pup',24,0.72,[atk(7),atk(7),guard(5)]),
  foeRow('signal_frog','Signal Frog','normal',40,'frog',140,0.86,[guard(8),atk(9),hex('vuln',1)]),
  // Act II: the middle line grows stranger.
  foeRow('kiln_spider','Kiln Spider','normal',48,'spider',350,0.94,[hex('weak',2),atk(11),atk(6,2)]),
  foeRow('ash_jackal','Ash Jackal','normal',52,'jackal',36,0.96,[atk(12),atk(7,2),guard(8)]),
  foeRow('mirror_moth','Mirror Moth','normal',44,'mirrormoth',200,0.9,[hex('vuln',2),atk(9),buff(3)]),
  foeRow('coal_ape','Coal Ape','normal',64,'ape',20,1.04,[atk(14),guard(12),atk(17)]),
  foeRow('signal_serpent','Signal Serpent','normal',56,'signalserpent',160,1.0,[atk(11),hex('weak',2),atk(8,2)]),
  foeRow('furnace_hare','Furnace Hare','normal',42,'hare',30,0.88,[atk(6,3),guard(8),buff(2)]),
  foeRow('ash_tortoise','Ash Tortoise','normal',72,'tortoise',95,1.06,[guard(16),atk(12),guard(12)]),
  foeRow('cinder_wolf','Cinder Wolf','normal',58,'wolf',215,1.0,[atk(13),buff(2),atk(9,2)]),
  foeRow('ticket_wraith','Ticket Wraith','normal',50,'ticketwraith',180,0.96,[hex('curse',1),atk(12),hex('vuln',1)]),
  foeRow('soot_owl','Soot Owl','normal',46,'owl',265,0.92,[atk(10),hex('weak',2),atk(7,2)]),
  foeRow('rivet_rhino','Rivet Rhino','normal',70,'rhino',210,1.08,[atk(15),guard(14),atk(18)]),
  foeRow('ember_lynx','Ember Lynx','normal',54,'lynx',24,0.98,[atk(8,2),atk(14),buff(2)]),
  foeRow('ash_priest','Ash Priest','normal',56,'priest',330,1.0,[buff(3),hex('weak',2),atk(13)]),
  foeRow('coal_boar','Coal Boar','normal',62,'boar',14,1.02,[atk(13),atk(13),guard(10)]),
  foeRow('night_ferryman','Night Ferryman','normal',60,'ferryman',195,1.02,[hex('vuln',2),atk(14),guard(12)]),
  // Act III: the deep line sends its worst.
  foeRow('black_sun_cultist','Black Sun Cultist','normal',66,'cultist',275,1.06,[buff(3),atk(15),hex('curse',1)]),
  foeRow('terminus_hound','Terminus Hound','normal',72,'terminushound',350,1.08,[atk(16),atk(10,2),guard(12)]),
  foeRow('ash_colossus','Ash Colossus','normal',88,'colossus',30,1.16,[atk(17),guard(18),atk(21)]),
  foeRow('dawn_reaper','Dawn Reaper','normal',70,'reaper',315,1.08,[hex('weak',2),atk(17),atk(11,2)]),
  foeRow('coal_hydra','Coal Hydra','normal',80,'hydra',150,1.12,[atk(8,3),buff(2),atk(18)]),
  foeRow('signal_saint','Signal Saint','normal',68,'saint',48,1.06,[guard(14),hex('vuln',2),atk(16)]),
  foeRow('furnace_angel','Furnace Angel','normal',74,'angel',42,1.1,[atk(16),buff(3),atk(12,2)]),
  foeRow('ash_leviathan','Ash Leviathan','normal',86,'leviathan',200,1.14,[atk(18),guard(16),atk(22)]),
  foeRow('night_conductor','Night Conductor','normal',72,'nightconductor',230,1.08,[hex('curse',1),atk(16),atk(10,3)]),
  foeRow('ember_djinn','Ember Djinn','normal',68,'djinn',18,1.06,[buff(4),atk(17),hex('weak',2)]),
  foeRow('glass_seraph','Glass Seraph','normal',64,'seraph',175,1.04,[atk(15),hex('vuln',2),atk(11,2)]),
  foeRow('coal_titan','Coal Titan','normal',90,'titan',10,1.18,[guard(20),atk(19),atk(24)]),
  foeRow('ash_oracle','Ash Oracle','normal',62,'oracle',290,1.02,[hex('curse',1),buff(3),atk(16)]),
  foeRow('last_signalman','The Last Signalman','normal',76,'signalman',130,1.1,[atk(17),guard(16),hex('weak',2),atk(13,2)]),
  foeRow('boiler_knight','Boiler Knight','elite',110,'knight',8,1.18,[atk(16),guard(16),atk(9,2),buff(3)]),
  foeRow('ashen_conductor','The Ashen Conductor','elite',125,'conductor',220,1.15,[hex('vuln',2),atk(18),atk(8,3),guard(18)]),
  foeRow('mother_of_sparks','Mother of Sparks','elite',118,'sparkmoth',32,1.22,[buff(4),atk(10,2),atk(20),hex('weak',2)]),
  foeRow('iron_abbot','The Iron Abbot','elite',132,'abbot',45,1.2,[guard(20),atk(17),hex('curse',1),atk(10,2),buff(3)]),
  foeRow('widow_of_the_line','Widow of the Line','elite',108,'widow',285,1.16,[hex('weak',2),atk(9,3),hex('vuln',2),atk(22)]),
  foeRow('coal_dragon','The Coal Dragon','elite',128,'dragon',18,1.25,[atk(10,2),buff(3),atk(20),hex('weak',2)]),
  foeRow('station_master','The Station Master','elite',116,'master',160,1.18,[hex('vuln',2),atk(9,3),guard(18),atk(20)]),
  foeRow('night_dispatcher','The Night Dispatcher','elite',118,'dispatcher',255,1.2,[hex('vuln',2),atk(9,3),guard(20),atk(20)]),
  foeRow('coal_baron','The Coal Baron','elite',126,'baron',40,1.24,[guard(18),atk(17),buff(2),atk(10,3)]),
  foeRow('mother_of_signals','Mother of Signals','elite',112,'signalmother',140,1.2,[buff(2),hex('vuln',2),atk(9,2),atk(19)]),
  foeRow('ember_warlord','The Ember Warlord','elite',124,'warlord',12,1.22,[atk(17),buff(3),atk(11,2),guard(16)]),
  foeRow('ashen_abbess','The Ashen Abbess','elite',114,'abbess',320,1.18,[hex('weak',2),atk(10,2),buff(3),atk(20)]),
  foeRow('coal_leviathan','The Coal Leviathan','elite',136,'coallevis',200,1.28,[atk(18),guard(20),atk(12,2),buff(2)]),
  foeRow('dawn_inquisitor','The Dawn Inquisitor','elite',112,'inquisitor',48,1.2,[hex('vuln',2),atk(10,3),guard(18),atk(19)]),
  foeRow('mother_of_ash','Mother of Ash','elite',122,'ashmother',30,1.24,[buff(3),atk(10,3),hex('curse',1),atk(19)]),
  foeRow('terminus_warden','The Terminus Warden','elite',130,'warden',350,1.26,[guard(20),atk(18),hex('weak',2),atk(12,2)]),
  foeRow('ashen_terminus','THE ASHEN TERMINUS','boss',248,'terminus',350,1.45,[atk(20),hex('vuln',1),atk(10,3),guard(24),buff(4),toll(24)]),
  foeRow('black_sun_engine','THE BLACK SUN ENGINE','boss',282,'engine',275,1.5,[buff(3),atk(21),atk(12,3),hex('weak',2),guard(28),devour(5)]),
  foeRow('glass_leviathan','THE GLASS LEVIATHAN','boss',264,'glassleviathan',190,1.48,[atk(11,2),hex('weak',2),devour(5),guard(26),atk(23),buff(3)]),
  foeRow('last_timetable','THE LAST TIMETABLE','boss',256,'timetable',45,1.46,[hex('vuln',2),atk(20),toll(23),guard(24),atk(10,3),buff(4)]),
  foeRow('mother_of_cinders','MOTHER OF CINDERS','boss',272,'cindermother',18,1.47,[buff(3),atk(12,2),hex('curse',1),devour(5),atk(24),guard(26)]),
  foeRow('dawn_warden','THE DAWN WARDEN','boss',290,'dawnwarden',38,1.52,[guard(28),atk(22),hex('weak',2),toll(25),atk(13,3),buff(3)]),
];
const FOE_BY_ID = Object.fromEntries(FOE_POOL.map(f => [f.id, f]));
function foesOfTier(tier) { return FOE_POOL.filter(f => f.tier === tier); }
// Each act haunts its own stretch of line; elites thicken as you descend.
const ACT_FOE_POOLS = {
  1: ['ash_rat','soot_imp','cinder_crow','rust_hound','ticket_ghost','ember_moth','iron_tick','pocket_gnome','cinder_toad','ash_miller','soot_ferret','siding_sprite','ash_badger','rivet_crab','ash_mole','cinder_snail','soot_sparrow','rust_beetle','lamp_eel','coal_crab','ash_fox','ticket_mole','ember_newt','soot_weasel','gravel_gecko','platform_cat','cinder_hen','ash_pup','signal_frog'],
  2: ['slag_golem','coal_serpent','lantern_wraith','ash_witch','clinker_bat','furnace_acolyte','switchyard_ghoul','glasshouse_moth','ash_heron','night_porter','mirror_porter','platform_usher','switch_witch','signal_harpy','kiln_hound','kiln_spider','ash_jackal','mirror_moth','coal_ape','signal_serpent','furnace_hare','ash_tortoise','cinder_wolf','ticket_wraith','soot_owl','rivet_rhino','ember_lynx','ash_priest','coal_boar','night_ferryman'],
  3: ['gravel_brute','signal_keeper','tender_of_ash','last_brakeman','lantern_wraith','ash_witch','furnace_acolyte','switchyard_ghoul','furnace_mimic','night_porter','dawn_eater','cinder_archivist','cinder_duchess','engine_ghost','black_sun_cultist','terminus_hound','ash_colossus','dawn_reaper','coal_hydra','signal_saint','furnace_angel','ash_leviathan','night_conductor','ember_djinn','glass_seraph','coal_titan','ash_oracle','last_signalman'],
};
const ACT_ELITE_POOLS = {
  1: ['boiler_knight','mother_of_sparks','station_master','ember_warlord','ashen_abbess'],
  2: ['boiler_knight','ashen_conductor','iron_abbot','coal_dragon','night_dispatcher','mother_of_signals','ember_warlord','ashen_abbess','dawn_inquisitor','mother_of_ash'],
  3: ['ashen_conductor','iron_abbot','widow_of_the_line','coal_dragon','station_master','night_dispatcher','coal_baron','mother_of_signals','coal_leviathan','dawn_inquisitor','mother_of_ash','terminus_warden'],
};
// Three acts inside one fight. At half health each boss changes phase:
// new intent cycle, a summoned haunter, a ward of Block and +2 Strength.
// At quarter health the final phase: the timetable runs out — signature
// intents come faster and harder. The intent banner always shows truth.
const BOSS_PHASES = {
  ashen_terminus: { name: 'THE TERMINUS OPENS', summon: 'ticket_ghost', ward: 24,
    moves: [atk(24),hex('curse',1),atk(12,3),toll(28),buff(4)],
    phase3: { name: 'LAST DEPARTURE', summon: 'ticket_ghost', ward: 20,
      moves: [toll(32),atk(14,3),hex('vuln',2),atk(28)] } },
  black_sun_engine: { name: 'THE BLACK SUN RISES', summon: 'ember_moth', ward: 30,
    moves: [devour(6),atk(25),atk(13,3),hex('weak',2),atk(33)],
    phase3: { name: 'BLACK SUN ECLIPSE', summon: 'ember_moth', ward: 24,
      moves: [atk(27),devour(8),atk(14,3),atk(34)] } },
  glass_leviathan: { name: 'THE GLASS SEA BREAKS', summon: 'glasshouse_moth', ward: 26,
    moves: [devour(6),atk(13,3),hex('weak',2),atk(26),buff(3)],
    phase3: { name: 'SHATTERTIDE', summon: 'glasshouse_moth', ward: 22,
      moves: [atk(15,3),devour(8),atk(29),hex('vuln',2)] } },
  last_timetable: { name: 'EVERY TRAIN AT ONCE', summon: 'ticket_ghost', ward: 24,
    moves: [toll(27),atk(24),hex('curse',1),atk(12,3),buff(4)],
    phase3: { name: 'NO MORE DEPARTURES', summon: 'ticket_wraith', ward: 20,
      moves: [toll(31),atk(14,3),atk(27),hex('vuln',2)] } },
  mother_of_cinders: { name: 'THE CLUTCH HATCHES', summon: 'ember_moth', ward: 28,
    moves: [devour(6),atk(25),hex('curse',1),atk(13,3),buff(4)],
    phase3: { name: 'ALL HER CHILDREN BURN', summon: 'cinder_crow', ward: 22,
      moves: [atk(28),devour(8),atk(15,3),hex('weak',2)] } },
  dawn_warden: { name: 'THE GATE OF MORNING', summon: 'dawn_eater', ward: 30,
    moves: [toll(28),atk(26),guard(26),atk(13,3),buff(3)],
    phase3: { name: 'SUNRISE, REFUSED', summon: 'signal_saint', ward: 24,
      moves: [atk(30),toll(33),atk(15,3),hex('weak',2)] } },
};
function intentLabel(move, foe) {
  if (move.kind === 'devour') {
    return { icon: '☀', big: String(move.n),
      text: 'DEVOURS ' + move.n + ' EMBER' };
  }
  if (move.kind === 'toll') {
    // Priced exactly like an attack, curse rider named in the banner.
    let per = Math.max(0, Math.round((move.n + (foe.str || 0)) * (foe.weak > 0 ? 0.75 : 1)));
    if (typeof G !== 'undefined' && G.combat) {
      if (playerVuln() > 0) per = Math.floor(per * 1.5);
      if (hasRelic('iron_umbrella')) per = Math.max(0, per - 2);
    }
    return { icon: '🎟', big: String(per),
      text: 'FINAL TOLL + CURSE' };
  }
  if (move.kind === 'attack') {
    // The number shown is the final per-hit damage before Block: foe
    // Strength and Weak, then player Vulnerable, then Iron Umbrella.
    let per = Math.max(0, Math.round((move.n + (foe.str || 0)) * (foe.weak > 0 ? 0.75 : 1)));
    if (typeof G !== 'undefined' && G.combat) {
      if (playerVuln() > 0) per = Math.floor(per * 1.5);
      if (hasRelic('iron_umbrella')) per = Math.max(0, per - 2);
    }
    return { icon: '⚔', big: move.hits > 1 ? per + '×' + move.hits : String(per),
      text: 'ATTACKS FOR ' + (move.hits > 1 ? per + ' × ' + move.hits : per) };
  }
  if (move.kind === 'defend') return { icon: '🛡', big: String(move.n), text: 'GUARDS +' + move.n + ' BLOCK' };
  if (move.kind === 'buff') return { icon: '▲', big: '+' + move.n, text: 'STOKES +' + move.n + ' STRENGTH' };
  if (move.kind === 'weak') return { icon: '▼', big: String(move.n), text: 'CHOKES: ' + move.n + ' WEAK' };
  if (move.kind === 'curse') return { icon: '☠', big: String(move.n), text: 'CURSES YOUR DECK ×' + move.n };
  return { icon: '◆', big: String(move.n), text: 'MARKS: ' + move.n + ' VULNERABLE' };
}
