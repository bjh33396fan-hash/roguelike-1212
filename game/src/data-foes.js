// ROLE: the 50 foes of the ash desert as one data table — 38 line-haunters
// in three act pools (the deep line never sends ash rats), 10 elites and
// 2 bosses that change phase at half health. Each foe's intent cycle is
// data: attack, defend, buff, debuff or curse, shown above its head.
'use strict';
function foeRow(id, name, tier, hp, art, hue, scale, moves) {
  return { id, name, tier, hp, art, hue, scale, moves };
}
function atk(n, hits) { return { kind: 'attack', n, hits: hits || 1 }; }
function guard(n) { return { kind: 'defend', n }; }
function buff(n) { return { kind: 'buff', n }; }
function hex(kind, n) { return { kind, n }; }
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
  foeRow('ashen_terminus','THE ASHEN TERMINUS','boss',275,'terminus',350,1.45,[atk(20),hex('vuln',2),atk(11,3),guard(24),buff(4),atk(28)]),
  foeRow('black_sun_engine','THE BLACK SUN ENGINE','boss',270,'engine',275,1.5,[buff(3),atk(21),atk(12,3),hex('weak',2),guard(28),atk(30)]),
];
const FOE_BY_ID = Object.fromEntries(FOE_POOL.map(f => [f.id, f]));
function foesOfTier(tier) { return FOE_POOL.filter(f => f.tier === tier); }
// Each act haunts its own stretch of line; elites thicken as you descend.
const ACT_FOE_POOLS = {
  1: ['ash_rat','soot_imp','cinder_crow','rust_hound','ticket_ghost','ember_moth','iron_tick','pocket_gnome','cinder_toad','ash_miller','soot_ferret','siding_sprite','ash_badger','rivet_crab'],
  2: ['slag_golem','coal_serpent','lantern_wraith','ash_witch','clinker_bat','furnace_acolyte','switchyard_ghoul','glasshouse_moth','ash_heron','night_porter','mirror_porter','platform_usher','switch_witch','signal_harpy','kiln_hound'],
  3: ['gravel_brute','signal_keeper','tender_of_ash','last_brakeman','lantern_wraith','ash_witch','furnace_acolyte','switchyard_ghoul','furnace_mimic','night_porter','dawn_eater','cinder_archivist','cinder_duchess','engine_ghost'],
};
const ACT_ELITE_POOLS = {
  1: ['boiler_knight','mother_of_sparks','station_master'],
  2: ['boiler_knight','ashen_conductor','iron_abbot','coal_dragon','night_dispatcher','mother_of_signals'],
  3: ['ashen_conductor','iron_abbot','widow_of_the_line','coal_dragon','station_master','night_dispatcher','coal_baron','mother_of_signals'],
};
// At half health each boss changes phase: new intent cycle, a summon or a
// curse, and the log says so. The intent banner always shows the truth.
const BOSS_PHASES = {
  ashen_terminus: { name: 'THE TERMINUS OPENS', summon: 'ticket_ghost',
    moves: [atk(24),hex('curse',1),atk(13,3),buff(4),atk(34)] },
  black_sun_engine: { name: 'THE BLACK SUN RISES', summon: 'ember_moth',
    moves: [buff(4),atk(25),atk(13,3),hex('weak',2),atk(33)] },
};
function intentLabel(move, foe) {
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
