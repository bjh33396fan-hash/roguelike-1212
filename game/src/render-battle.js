// ROLE: the battle screen of EMBERLINE — the ember train itself filling a
// pre-dawn backdrop (locomotive, lit carriages, rails, moon, ash mesas
// rimmed with first light), big foes drawn from one shared skeleton with
// a per-foe look table (body shape, wings, headgear, face, weapon,
// furnace core, seeded skin texture, dorsal spikes, glowing eyes,
// elite brass halos and boss sun-discs with capes and pauldrons)
// and intent banners over their heads, the big conductor
// with raised shovel and lit lantern beside the furnace,
// a fanned hand, the energy orb, draw/discard piles, the BURN toggle that
// feeds the fire, a PLAN line that prices the burn chain, the hit layer
// (arcs, bursts, sparks, a card trailing embers into the furnace, foes
// flashing white and deforming as blows land, shattering into ash when
// they die), graded chain banners (×2 pill, ×3 gilded, ×5 sunburst),
// white-heat glow washing the whole scene at high Ember, a boss phase
// transformation banner, and a counts strip along the bottom edge.
'use strict';
// One look row per foe art: the skeleton below reads these parameters, so
// 104 foes get their silhouettes from shared parts, not 104 drawing routines.
const FOE_LOOKS = {
  rat:      { body: 'beast', ears: 'round', face: 'snout', tail: 'rat', claws: true },
  imp:      { body: 'round', ears: 'horn', face: 'grin', wings: 'bat', weapon: 'trident' },
  crow:     { body: 'round', gear: 'crest', face: 'beak', wings: 'feather' },
  hound:    { body: 'beast', ears: 'point', face: 'snout', collar: true, claws: true },
  ghost:    { body: 'ghost', face: 'hollow', weapon: 'ticket' },
  golem:    { body: 'wide', face: 'mask', core: true, arms: 'rock', cracks: true },
  moth:     { body: 'round', gear: 'antenna', face: 'round', wings: 'moth', fuzz: true },
  serpent:  { body: 'serpent', face: 'snout', gear: 'hood', tongue: true },
  wraith:   { body: 'ghost', face: 'hollow', wings: 'feather', weapon: 'lantern' },
  brute:    { body: 'wide', ears: 'horn', face: 'grin', arms: 'rock', weapon: 'club' },
  witch:    { body: 'tall', gear: 'witchhat', face: 'grin', weapon: 'staff' },
  tick:     { body: 'beast', face: 'mask', gear: 'shell', legs: 'spider' },
  keeper:   { body: 'tall', gear: 'cap', face: 'mask', weapon: 'signal' },
  knight:   { body: 'wide', gear: 'helmet', face: 'visor', weapon: 'sword', shield: true, core: true },
  conductor:{ body: 'tall', gear: 'cap', face: 'hollow', weapon: 'lantern', scarf: true },
  terminus: { body: 'wide', gear: 'stack', face: 'visor', core: true, arms: 'rock', weapon: 'sign' },
  engine:   { body: 'wide', gear: 'sun', face: 'visor', core: true, arms: 'rock' },
  glassleviathan: { body: 'serpent', gear: 'hood', face: 'hollow', wings: 'glass', core: true, tongue: true },
  timetable: { body: 'wide', gear: 'cap', face: 'mask', core: true, arms: 'rock', weapon: 'sign' },
  cindermother: { body: 'ghost', gear: 'witchhat', face: 'hollow', wings: 'feather', core: true, scarf: true },
  dawnwarden: { body: 'wide', gear: 'sun', face: 'visor', core: true, arms: 'rock', weapon: 'sword', shield: true },
  bat:      { body: 'round', ears: 'point', face: 'grin', wings: 'bat', claws: true },
  acolyte:  { body: 'tall', gear: 'witchhat', face: 'hollow', weapon: 'lantern', core: true },
  ghoul:    { body: 'wide', ears: 'round', face: 'grin', arms: 'rock', claws: true },
  tender:   { body: 'tall', gear: 'cap', face: 'mask', weapon: 'staff', core: true },
  brakeman: { body: 'tall', gear: 'cap', face: 'visor', weapon: 'club', shield: true },
  abbot:    { body: 'wide', gear: 'helmet', face: 'mask', weapon: 'staff', core: true, shield: true },
  widow:    { body: 'ghost', face: 'hollow', gear: 'witchhat', weapon: 'ticket', scarf: true },
  // The Mother is no scaled-up moth: double ember wings, a spark-egg
  // abdomen and a crown of lit antennae of her own.
  sparkmoth:{ body: 'round', gear: 'sparkcrown', face: 'round', wings: 'sparkmoth', fuzz: true, core: true },
  glassmoth:{ body: 'round', gear: 'antenna', face: 'hollow', wings: 'glass', fuzz: true },
  gnome:    { body: 'round', gear: 'witchhat', face: 'grin', weapon: 'ticket', claws: true },
  toad:     { body: 'wide', ears: 'round', face: 'grin', core: true, claws: true },
  heron:    { body: 'tall', gear: 'crest', face: 'beak', wings: 'feather', weapon: 'staff' },
  mimic:    { body: 'wide', face: 'grin', gear: 'stack', core: true, arms: 'rock', cracks: true },
  porter:   { body: 'tall', gear: 'cap', face: 'mask', weapon: 'ticket', shield: true },
  dragon:   { body: 'beast', ears: 'horn', face: 'snout', wings: 'bat', tail: 'rat', core: true, claws: true },
  master:   { body: 'tall', gear: 'cap', face: 'visor', weapon: 'signal', scarf: true, core: true },
  miller:   { body: 'wide', gear: 'shell', face: 'grin', arms: 'rock', weapon: 'club', cracks: true },
  mirrorporter: { body: 'tall', gear: 'cap', face: 'hollow', weapon: 'lantern', shield: true, scarf: true },
  dawneater:{ body: 'wide', gear: 'sun', face: 'grin', core: true, arms: 'rock', cracks: true },
  ferret:   { body: 'beast', ears: 'point', face: 'grin', tail: 'rat', claws: true },
  usher:    { body: 'tall', gear: 'cap', face: 'mask', weapon: 'lantern', scarf: true },
  archivist:{ body: 'tall', gear: 'antenna', face: 'hollow', weapon: 'staff', core: true, fuzz: true },
  dispatcher:{ body: 'wide', gear: 'cap', face: 'visor', weapon: 'signal', scarf: true, core: true, shield: true },
  sprite:   { body: 'round', ears: 'point', face: 'round', wings: 'feather', fuzz: true },
  badger:   { body: 'beast', ears: 'round', face: 'snout', claws: true, collar: true },
  crab:     { body: 'wide', face: 'round', gear: 'shell', arms: 'rock', claws: true },
  switchwitch:{ body: 'tall', gear: 'witchhat', face: 'mask', weapon: 'signal' },
  harpy:    { body: 'round', gear: 'crest', face: 'beak', wings: 'bat', claws: true },
  kilnhound:{ body: 'beast', ears: 'horn', face: 'snout', core: true, claws: true },
  duchess:  { body: 'ghost', face: 'mask', gear: 'crest', weapon: 'ticket', scarf: true },
  engineghost:{ body: 'ghost', face: 'visor', gear: 'stack', core: true, cracks: true },
  baron:    { body: 'wide', gear: 'helmet', face: 'grin', weapon: 'club', shield: true, core: true },
  signalmother:{ body: 'tall', gear: 'antenna', face: 'round', weapon: 'signal', wings: 'moth', fuzz: true },
  // Gen19 doubling: fifty more silhouettes from the same parts bin.
  mole:     { body: 'beast', ears: 'round', face: 'snout', claws: true, fuzz: true },
  snail:    { body: 'round', gear: 'shell', face: 'round', fuzz: true },
  sparrow:  { body: 'round', face: 'beak', wings: 'feather', tail: 'rat' },
  beetle:   { body: 'wide', gear: 'shell', face: 'mask', legs: 'spider', claws: true },
  eel:      { body: 'serpent', face: 'grin', core: true, tongue: true },
  coalcrab: { body: 'wide', face: 'grin', gear: 'shell', claws: true, core: true },
  fox:      { body: 'beast', ears: 'point', face: 'snout', tail: 'rat', collar: true },
  ticketmole:{ body: 'beast', face: 'snout', weapon: 'ticket', claws: true },
  newt:     { body: 'beast', face: 'round', core: true, tail: 'rat' },
  weasel:   { body: 'beast', ears: 'round', face: 'grin', tail: 'rat' },
  gecko:    { body: 'beast', face: 'round', tail: 'rat', claws: true },
  cat:      { body: 'beast', ears: 'point', face: 'grin', tail: 'rat', collar: true },
  hen:      { body: 'round', gear: 'crest', face: 'beak', wings: 'feather', fuzz: true },
  pup:      { body: 'beast', ears: 'round', face: 'snout', collar: true },
  frog:     { body: 'wide', face: 'round', gear: 'cap', claws: true },
  spider:   { body: 'round', face: 'mask', legs: 'spider', core: true },
  jackal:   { body: 'beast', ears: 'point', face: 'snout', claws: true, collar: true },
  mirrormoth:{ body: 'round', gear: 'antenna', face: 'mask', wings: 'glass' },
  ape:      { body: 'wide', ears: 'round', face: 'grin', arms: 'rock' },
  signalserpent:{ body: 'serpent', gear: 'hood', face: 'mask', tongue: true, core: true },
  hare:     { body: 'round', ears: 'point', face: 'round', fuzz: true, claws: true },
  tortoise: { body: 'wide', gear: 'shell', face: 'round', arms: 'rock' },
  wolf:     { body: 'beast', ears: 'point', face: 'snout', tail: 'rat', claws: true },
  ticketwraith:{ body: 'ghost', face: 'hollow', weapon: 'ticket', scarf: true },
  owl:      { body: 'round', ears: 'horn', face: 'round', wings: 'feather' },
  rhino:    { body: 'wide', ears: 'horn', face: 'snout', arms: 'rock', cracks: true },
  lynx:     { body: 'beast', ears: 'point', face: 'grin', claws: true, fuzz: true },
  priest:   { body: 'tall', gear: 'witchhat', face: 'mask', weapon: 'staff', scarf: true },
  boar:     { body: 'beast', ears: 'point', face: 'snout', claws: true, cracks: true },
  ferryman: { body: 'tall', gear: 'hood', face: 'hollow', weapon: 'staff', lantern: true },
  cultist:  { body: 'tall', gear: 'sun', face: 'hollow', weapon: 'staff', core: true },
  terminushound:{ body: 'beast', ears: 'horn', face: 'visor', core: true, collar: true, claws: true },
  colossus: { body: 'wide', face: 'mask', arms: 'rock', cracks: true, core: true },
  reaper:   { body: 'ghost', gear: 'hood', face: 'hollow', weapon: 'sword' },
  hydra:    { body: 'serpent', gear: 'crest', face: 'snout', tongue: true, core: true },
  saint:    { body: 'tall', gear: 'sun', face: 'mask', weapon: 'signal', scarf: true },
  angel:    { body: 'tall', face: 'round', wings: 'feather', core: true, weapon: 'sword' },
  leviathan:{ body: 'serpent', face: 'visor', core: true, cracks: true, tongue: true },
  nightconductor:{ body: 'tall', gear: 'cap', face: 'visor', weapon: 'lantern', scarf: true, core: true },
  djinn:    { body: 'ghost', ears: 'horn', face: 'grin', core: true, fuzz: true },
  seraph:   { body: 'tall', face: 'hollow', wings: 'glass', core: true },
  titan:    { body: 'wide', gear: 'stack', face: 'visor', arms: 'rock', core: true, cracks: true },
  oracle:   { body: 'tall', gear: 'antenna', face: 'hollow', weapon: 'ticket', fuzz: true },
  signalman:{ body: 'tall', gear: 'cap', face: 'mask', weapon: 'signal', shield: true },
  warlord:  { body: 'wide', gear: 'helmet', face: 'grin', weapon: 'sword', shield: true, core: true },
  abbess:   { body: 'tall', gear: 'witchhat', face: 'mask', weapon: 'staff', scarf: true, core: true },
  coallevis:{ body: 'serpent', gear: 'shell', face: 'visor', core: true, cracks: true },
  inquisitor:{ body: 'tall', gear: 'sun', face: 'visor', weapon: 'sword', shield: true },
  ashmother:{ body: 'round', gear: 'sparkcrown', face: 'mask', wings: 'moth', fuzz: true, core: true },
  warden:   { body: 'wide', gear: 'helmet', face: 'visor', weapon: 'sign', shield: true, core: true },
};
function foePalette(h) {
  // Gen73 model pass: deeper, less saturated paint and a tinted
  // outline instead of flat primary fill inside a thick black ring —
  // the old look read as stickers, not creatures.
  return {
    body: 'hsl(' + h + ',46%,40%)', light: 'hsl(' + h + ',58%,60%)',
    dark: 'hsl(' + h + ',48%,24%)', deep: 'hsl(' + h + ',55%,13%)',
    glow: 'hsl(' + ((h + 42) % 360) + ',100%,66%)',
    ink: 'hsl(' + h + ',52%,11%)',
    brass: '#d99a3d', cream: '#f7e8c8',
    // Gen24: a complementary accent so trim, eyes and texture never
    // share the body's hue — every foe reads two-tone at thumbnail size.
    accent: 'hsl(' + ((h + 165) % 360) + ',72%,55%)',
    pale: 'hsl(' + h + ',66%,78%)',
  };
}
// Deterministic per-foe seed: texture, spikes and markings differ for
// all 104 foes without 104 hand-placed patterns.
function foeSeed(def) {
  let n = 7;
  for (const ch of def.id) n = (n * 31 + ch.charCodeAt(0)) % 9973;
  return n;
}
function foeRng(seed) {
  let n = seed || 1;
  return () => { n = (n * 48271) % 2147483647; return n / 2147483647; };
}
// Gen24 texture layer: seeded spots, belly stripes, scale arcs or
// riveted plates clipped to the torso, so no two bodies share a skin.
function foeTextureSvg(look, p, seed, clipId) {
  const rnd = foeRng(seed);
  const kind = seed % 4;
  let marks = '';
  if (kind === 0) { // ember spots
    for (let i = 0; i < 9; i++) {
      marks += '<circle cx="' + Math.round(58 + rnd() * 104)
        + '" cy="' + Math.round(104 + rnd() * 100) + '" r="'
        + Math.round(4 + rnd() * 7) + '" fill="' + p.accent
        + '" opacity="0.55"/>';
    }
  } else if (kind === 1) { // belly stripes
    for (let i = 0; i < 5; i++) {
      marks += '<path d="M' + (62 + i * 4) + ' ' + (128 + i * 17)
        + ' Q110 ' + (140 + i * 17) + ' ' + (158 - i * 4) + ' '
        + (128 + i * 17) + '" stroke="' + p.deep
        + '" stroke-width="7" fill="none" opacity="0.5" stroke-linecap="round"/>';
    }
  } else if (kind === 2) { // scale arcs
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        marks += '<path d="M' + (66 + c * 26 + (r % 2) * 12) + ' '
          + (122 + r * 24) + ' q13 14 26 0" stroke="' + p.pale
          + '" stroke-width="5" fill="none" opacity="0.55"/>';
      }
    }
  } else { // riveted plates
    for (let i = 0; i < 6; i++) {
      const x = 64 + (i % 3) * 38, y = 118 + Math.floor(i / 3) * 44;
      marks += '<rect x="' + x + '" y="' + y + '" width="32" height="36" rx="8" fill="'
        + p.dark + '" opacity="0.45"/><circle cx="' + (x + 8) + '" cy="'
        + (y + 8) + '" r="3.5" fill="' + p.brass + '"/><circle cx="'
        + (x + 24) + '" cy="' + (y + 28) + '" r="3.5" fill="' + p.brass + '"/>';
    }
  }
  // dorsal spikes on some, a fin crest on others — silhouette first
  let spine = '';
  if (seed % 3 === 0 && look.body !== 'ghost') {
    spine = '<path d="M52 128 L30 104 L58 104 L44 74 L72 92 L110 84 L148 92 L176 74 L162 104 L190 104 L168 128 Q110 104 52 128Z" fill="'
      + p.accent + '" stroke="' + p.ink + '" stroke-width="5" opacity="0.9"/>';
  } else if (seed % 3 === 1 && look.body !== 'ghost') {
    spine = '<path d="M64 118 Q110 78 156 118 Q132 100 110 104 Q88 100 64 118Z" fill="'
      + p.accent + '" stroke="' + p.ink + '" stroke-width="5" opacity="0.85"/>';
  }
  return spine + '<g clip-path="url(#' + clipId + ')">' + marks
    + '<ellipse cx="82" cy="118" rx="52" ry="66" fill="#ffffff" opacity="0.16"/>'
    + '<ellipse cx="150" cy="200" rx="70" ry="42" fill="#000000" opacity="0.22"/></g>';
}
// Gen24 menace layer: elites stand in a spiked brass halo, bosses in a
// sun-disc with a tattered cape and pauldrons — rank readable pre-name.
function foeAuraSvg(def, p) {
  if (def.tier === 'boss') {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      rays += '<path d="M' + Math.round(110 + Math.cos(a) * 86) + ' '
        + Math.round(112 + Math.sin(a) * 86) + ' L'
        + Math.round(110 + Math.cos(a) * 106) + ' '
        + Math.round(112 + Math.sin(a) * 106) + '" stroke="#ff8b2a" '
        + 'stroke-width="9" stroke-linecap="round" opacity="0.85"/>';
    }
    return '<path d="M44 96 Q16 170 30 216 L64 196 L84 218 L110 198 L136 218 L156 196 L190 216 Q204 170 176 96 Q110 130 44 96Z" fill="'
      + p.deep + '" stroke="' + p.ink + '" stroke-width="6"/>'
      + rays + '<circle cx="110" cy="112" r="88" fill="none" stroke="#ffb35c" stroke-width="7" opacity="0.9"/>'
      + '<circle cx="110" cy="112" r="78" fill="#ff9a2a" opacity="0.14"/>';
  }
  if (def.tier === 'elite') {
    let spikes = '';
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      spikes += '<path d="M' + Math.round(110 + Math.cos(a) * 82) + ' '
        + Math.round(114 + Math.sin(a) * 82) + ' L'
        + Math.round(110 + Math.cos(a) * 98) + ' '
        + Math.round(114 + Math.sin(a) * 98) + '" stroke="' + p.brass
        + '" stroke-width="7" stroke-linecap="round"/>';
    }
    return spikes + '<circle cx="110" cy="114" r="84" fill="none" stroke="'
      + p.brass + '" stroke-width="5" stroke-dasharray="14 9" opacity="0.9"/>'
      + '<circle cx="110" cy="114" r="76" fill="' + p.accent + '" opacity="0.12"/>';
  }
  return '<circle cx="110" cy="120" r="80" fill="' + p.accent + '" opacity="0.10"/>';
}
function foePauldronSvg(def, p) {
  if (def.tier === 'normal') return '';
  const s = ' stroke="' + p.ink + '" stroke-width="6"';
  return '<path d="M28 128 Q26 92 66 88 L72 128 Q48 140 28 128Z" fill="' + p.dark + '"' + s + '/>'
    + '<path d="M192 128 Q194 92 154 88 L148 128 Q172 140 192 128Z" fill="' + p.dark + '"' + s + '/>'
    + '<path d="M34 104 Q48 94 64 96 M186 104 Q172 94 156 96" stroke="' + p.brass
    + '" stroke-width="6" fill="none" stroke-linecap="round"/>'
    + '<path d="M40 92 l-8 -20 20 10 M180 92 l8 -20 -20 10" fill="' + p.brass + '"' + s + '/>';
}
function foeWingsSvg(kind, p) {
  if (kind === 'feather') {
    return '<path d="M64 108 Q4 58 10 140 Q30 116 44 140 Q52 118 66 134Z" fill="' + p.dark + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<path d="M156 108 Q216 58 210 140 Q190 116 176 140 Q168 118 154 134Z" fill="' + p.dark + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<path d="M30 104 Q44 122 58 126 M190 104 Q176 122 162 126" stroke="' + p.light + '" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<path d="M22 84 Q42 104 60 108 M198 84 Q178 104 160 108 M36 124 Q48 134 60 136 M184 124 Q172 134 160 136" stroke="' + p.accent + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>';
  }
  if (kind === 'moth') {
    return '<ellipse cx="42" cy="96" rx="40" ry="58" transform="rotate(-24 42 96)" fill="' + p.light + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<ellipse cx="178" cy="96" rx="40" ry="58" transform="rotate(24 178 96)" fill="' + p.light + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<circle cx="40" cy="84" r="13" fill="' + p.glow + '"/><circle cx="180" cy="84" r="13" fill="' + p.glow + '"/>'
      + '<circle cx="52" cy="124" r="8" fill="' + p.dark + '"/><circle cx="168" cy="124" r="8" fill="' + p.dark + '"/>'
      + '<path d="M62 70 Q40 96 30 140 M158 70 Q180 96 190 140" stroke="' + p.accent + '" stroke-width="4" fill="none" opacity="0.7"/>';
  }
  if (kind === 'bat') {
    return '<path d="M66 104 Q14 66 18 122 Q34 104 42 128 Q54 108 68 126Z" fill="' + p.dark + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<path d="M154 104 Q206 66 202 122 Q186 104 178 128 Q166 108 152 126Z" fill="' + p.dark + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<path d="M64 106 L26 92 M62 118 L40 124 M156 106 L194 92 M158 118 L180 124" stroke="' + p.accent + '" stroke-width="4" stroke-linecap="round" opacity="0.85"/>';
  }
  if (kind === 'sparkmoth') {
    // Two pairs of ember wings and a belly of glowing spark-eggs: she is
    // a mother, and the eggs are already lit.
    return '<ellipse cx="38" cy="82" rx="42" ry="62" transform="rotate(-28 38 82)" fill="' + p.light + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<ellipse cx="182" cy="82" rx="42" ry="62" transform="rotate(28 182 82)" fill="' + p.light + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<ellipse cx="46" cy="150" rx="34" ry="44" transform="rotate(24 46 150)" fill="' + p.body + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<ellipse cx="174" cy="150" rx="34" ry="44" transform="rotate(-24 174 150)" fill="' + p.body + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<circle cx="34" cy="66" r="14" fill="' + p.glow + '"/><circle cx="186" cy="66" r="14" fill="' + p.glow + '"/>'
      + '<circle cx="52" cy="104" r="9" fill="' + p.dark + '"/><circle cx="168" cy="104" r="9" fill="' + p.dark + '"/>'
      + '<ellipse cx="110" cy="196" rx="40" ry="22" fill="' + p.dark + '" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<circle cx="88" cy="194" r="9" fill="#ffd76a"/><circle cx="110" cy="200" r="10" fill="#ff9a2a"/>'
      + '<circle cx="132" cy="194" r="9" fill="#ffd76a"/><circle cx="99" cy="186" r="6" fill="#fff3d6"/>'
      + '<circle cx="121" cy="186" r="6" fill="#fff3d6"/>';
  }
  if (kind === 'glass') {
    return '<ellipse cx="42" cy="96" rx="40" ry="58" transform="rotate(-24 42 96)" fill="#cfeef2" opacity="0.55" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<ellipse cx="178" cy="96" rx="40" ry="58" transform="rotate(24 178 96)" fill="#cfeef2" opacity="0.55" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<path d="M22 62 L62 128 M198 62 L158 128 M16 104 L70 104 M204 104 L150 104" stroke="#8fc8d8" stroke-width="4" opacity="0.8"/>'
      + '<circle cx="40" cy="84" r="10" fill="' + p.glow + '" opacity="0.8"/><circle cx="180" cy="84" r="10" fill="' + p.glow + '" opacity="0.8"/>';
  }
  return '';
}
function foeBodySvg(look, p) {
  const s = ' stroke="' + p.ink + '" stroke-width="6"';
  if (look.body === 'ghost') {
    return '<path d="M56 210 L56 118 Q56 66 110 66 Q164 66 164 118 L164 210 L140 192 L118 210 L96 192 L74 210Z" fill="' + p.body + '"' + s + '/>'
      + '<ellipse cx="110" cy="152" rx="34" ry="40" fill="' + p.light + '" opacity="0.55"/>';
  }
  if (look.body === 'serpent') {
    return '<ellipse cx="110" cy="198" rx="74" ry="20" fill="' + p.dark + '"' + s + '/>'
      + '<ellipse cx="110" cy="180" rx="58" ry="19" fill="' + p.body + '"' + s + '/>'
      + '<path d="M84 182 Q78 118 92 92 L128 92 Q142 118 136 182Z" fill="' + p.body + '"' + s + '/>'
      + '<path d="M96 176 Q92 130 100 104 M124 176 Q128 130 120 104" stroke="' + p.light + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  }
  if (look.body === 'wide') {
    return '<rect x="46" y="100" width="128" height="106" rx="36" fill="' + p.body + '"' + s + '/>'
      + '<rect x="66" y="118" width="88" height="66" rx="24" fill="' + p.light + '" opacity="0.5"/>'
      + '<path d="M46 138 L174 138" stroke="' + p.dark + '" stroke-width="7"/>';
  }
  if (look.body === 'tall') {
    return '<path d="M58 210 L72 106 Q110 90 148 106 L162 210 Q110 222 58 210Z" fill="' + p.body + '"' + s + '/>'
      + '<path d="M110 104 L110 208" stroke="' + p.dark + '" stroke-width="6"/>'
      + '<circle cx="110" cy="128" r="6" fill="' + p.brass + '"/><circle cx="110" cy="154" r="6" fill="' + p.brass + '"/>'
      + '<circle cx="110" cy="180" r="6" fill="' + p.brass + '"/>';
  }
  // round and beast share a plump torso; beast adds paws and a tail
  let out = '';
  if (look.tail === 'rat') {
    out += '<path d="M52 190 Q6 196 14 156 Q20 128 44 138" fill="none" stroke="#e8a0a8" stroke-width="9" stroke-linecap="round"/>';
  }
  out += '<ellipse cx="110" cy="152" rx="58" ry="54" fill="' + p.body + '"' + s + '/>'
    + '<ellipse cx="110" cy="164" rx="34" ry="36" fill="' + p.light + '" opacity="0.65"/>';
  if (look.fuzz) {
    out += '<path d="M62 128 q-10 8 0 16 M158 128 q10 8 0 16 M70 108 q-12 4 -8 14 M150 108 q12 4 8 14" stroke="' + p.cream + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  }
  if (look.body === 'beast') {
    out += '<ellipse cx="74" cy="206" rx="20" ry="11" fill="' + p.dark + '"' + s + '/>'
      + '<ellipse cx="146" cy="206" rx="20" ry="11" fill="' + p.dark + '"' + s + '/>';
  }
  return out;
}
function foeArmsSvg(look, p) {
  const s = ' stroke="' + p.ink + '" stroke-width="6"';
  let out = '';
  if (look.legs === 'spider') {
    out += '<path d="M56 150 L18 132 M54 176 L14 178 M62 198 L28 214 M164 150 L202 132 M166 176 L206 178 M158 198 L192 214" stroke="' + p.deep + '" stroke-width="11" stroke-linecap="round" fill="none"/>';
  }
  if (look.arms === 'rock') {
    out += '<path d="M52 112 L14 168 L44 186 L66 140Z" fill="' + p.dark + '"' + s + '/>'
      + '<path d="M168 112 L206 168 L176 186 L154 140Z" fill="' + p.dark + '"' + s + '/>'
      + '<circle cx="30" cy="180" r="17" fill="' + p.body + '"' + s + '/>'
      + '<circle cx="190" cy="180" r="17" fill="' + p.body + '"' + s + '/>';
  } else if (look.body !== 'serpent') {
    out += '<path d="M60 128 Q30 146 36 178" fill="none" stroke="' + p.dark + '" stroke-width="17" stroke-linecap="round"/>'
      + '<path d="M160 128 Q190 146 184 178" fill="none" stroke="' + p.dark + '" stroke-width="17" stroke-linecap="round"/>'
      + '<circle cx="37" cy="182" r="13" fill="' + p.light + '"' + s + '/>'
      + '<circle cx="183" cy="182" r="13" fill="' + p.light + '"' + s + '/>';
    if (look.claws) {
      out += '<path d="M28 192 l-6 12 M40 194 l-2 13 M192 192 l6 12 M180 194 l2 13" stroke="' + p.cream + '" stroke-width="5" stroke-linecap="round"/>';
    }
  }
  if (look.shield) {
    out += '<path d="M8 118 L58 104 L58 162 Q58 196 33 208 Q8 196 8 162Z" fill="' + p.dark + '" stroke="' + p.brass + '" stroke-width="6"/>'
      + '<path d="M33 128 q14 18 0 38 q-14 -20 0 -38" fill="#ff9a2a"/><circle cx="33" cy="156" r="7" fill="#ffd76a"/>';
  }
  return out;
}
function foeWeaponSvg(kind, p) {
  if (!kind) return '';
  const s = ' stroke="' + p.ink + '" stroke-width="5"';
  if (kind === 'sword') {
    return '<path d="M186 176 L214 96 L202 92 L176 168Z" fill="#dfe8ff"' + s + '/>'
      + '<rect x="168" y="166" width="34" height="11" rx="5" transform="rotate(-38 185 171)" fill="' + p.brass + '"' + s + '/>';
  }
  if (kind === 'staff') {
    return '<path d="M190 206 L196 84" stroke="#6e4420" stroke-width="10" stroke-linecap="round"/>'
      + '<circle cx="197" cy="70" r="17" fill="' + p.glow + '"' + s + '/><circle cx="197" cy="70" r="7" fill="' + p.cream + '"/>';
  }
  if (kind === 'lantern') {
    return '<circle cx="190" cy="168" r="30" fill="#ffd76a" opacity="0.3"/>'
      + '<path d="M183 182 Q190 158 197 182" fill="none" stroke="' + p.ink + '" stroke-width="5"/>'
      + '<rect x="172" y="180" width="37" height="34" rx="8" fill="#3a2a14" stroke="' + p.brass + '" stroke-width="5"/>'
      + '<path d="M190 188 q9 10 0 20 q-9 -10 0 -20" fill="#ffb35c"/>';
  }
  if (kind === 'signal') {
    return '<path d="M192 210 L192 108" stroke="' + p.ink + '" stroke-width="10" stroke-linecap="round"/>'
      + '<rect x="172" y="52" width="40" height="62" rx="12" fill="#241a30" stroke="' + p.brass + '" stroke-width="5"/>'
      + '<circle cx="192" cy="70" r="10" fill="#ff5a4d"/><circle cx="192" cy="96" r="10" fill="#7ee787"/>';
  }
  if (kind === 'club') {
    return '<path d="M182 184 L208 104 Q222 118 212 140 L196 192Z" fill="#7a5230"' + s + '/>'
      + '<circle cx="204" cy="122" r="6" fill="' + p.cream + '"/><circle cx="198" cy="146" r="5" fill="' + p.cream + '"/>';
  }
  if (kind === 'trident') {
    return '<path d="M190 208 L196 110 M178 82 L178 112 Q178 126 196 126 Q214 126 214 112 L214 82 M196 78 L196 126" fill="none" stroke="' + p.brass + '" stroke-width="8" stroke-linecap="round"/>';
  }
  if (kind === 'ticket') {
    return '<rect x="162" y="156" width="52" height="34" rx="6" transform="rotate(-14 188 173)" fill="' + p.cream + '"' + s + '/>'
      + '<path d="M172 168 l34 -8 M174 180 l30 -7" stroke="' + p.dark + '" stroke-width="4"/>';
  }
  if (kind === 'sign') {
    return '<path d="M192 210 L192 128" stroke="' + p.ink + '" stroke-width="10" stroke-linecap="round"/>'
      + '<rect x="158" y="82" width="68" height="46" rx="10" fill="#241a30" stroke="#ff6a3d" stroke-width="6"/>'
      + '<path d="M172 105 h40 M196 92 l14 13 l-14 13" stroke="#ffb35c" stroke-width="7" fill="none" stroke-linecap="round"/>';
  }
  return '';
}
function foeHeadSvg(look, p, tier) {
  const s = ' stroke="' + p.ink + '" stroke-width="6"';
  let out = '';
  // ears and horns sit behind the head
  if (look.ears === 'round') {
    out += '<circle cx="72" cy="40" r="19" fill="' + p.body + '"' + s + '/><circle cx="148" cy="40" r="19" fill="' + p.body + '"' + s + '/>'
      + '<circle cx="72" cy="40" r="9" fill="#f2b8c6"/><circle cx="148" cy="40" r="9" fill="#f2b8c6"/>';
  } else if (look.ears === 'point') {
    out += '<path d="M76 48 L58 4 L102 30Z" fill="' + p.dark + '"' + s + '/>'
      + '<path d="M144 48 L162 4 L118 30Z" fill="' + p.dark + '"' + s + '/>'
      + '<path d="M76 38 L68 18 L90 30Z" fill="#f2b8c6"/><path d="M144 38 L152 18 L130 30Z" fill="#f2b8c6"/>';
  } else if (look.ears === 'horn') {
    out += '<path d="M74 44 Q44 30 48 2 Q72 16 84 34Z" fill="' + p.cream + '"' + s + '/>'
      + '<path d="M146 44 Q176 30 172 2 Q148 16 136 34Z" fill="' + p.cream + '"' + s + '/>';
  }
  if (look.gear === 'hood') {
    out += '<path d="M110 16 Q168 30 162 96 Q140 74 110 74 Q80 74 58 96 Q52 30 110 16Z" fill="' + p.dark + '"' + s + '/>';
  }
  if (look.gear === 'sun') {
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      rays += '<path d="M' + Math.round(110 + Math.cos(a) * 52) + ' ' + Math.round(72 + Math.sin(a) * 52)
        + ' L' + Math.round(110 + Math.cos(a) * 72) + ' ' + Math.round(72 + Math.sin(a) * 72)
        + '" stroke="' + p.brass + '" stroke-width="10" stroke-linecap="round"/>';
    }
    out += rays + '<circle cx="110" cy="72" r="54" fill="none" stroke="' + p.brass + '" stroke-width="7"/>';
  }
  // the head itself (ghost and serpent bodies already carry theirs)
  if (look.body !== 'ghost') {
    out += '<circle cx="110" cy="74" r="46" fill="' + p.body + '"' + s + '/>'
      + '<path d="M76 44 Q110 28 144 44" stroke="' + p.light + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  }
  // faces
  const angryEyes = '<circle cx="87" cy="79" r="15" fill="' + p.glow + '" opacity="0.35"/>'
    + '<circle cx="133" cy="79" r="15" fill="' + p.glow + '" opacity="0.35"/>'
    + '<path d="M74 68 L100 78 L74 90Z" fill="' + p.glow + '"/><path d="M146 68 L120 78 L146 90Z" fill="' + p.glow + '"/>'
    + '<circle cx="88" cy="79" r="4.5" fill="#fff7e8"/><circle cx="132" cy="79" r="4.5" fill="#fff7e8"/>'
    + '<path d="M70 58 L102 70 M150 58 L118 70" stroke="' + p.deep + '" stroke-width="9" stroke-linecap="round"/>';
  if (look.face === 'visor') {
    out += '<rect x="72" y="64" width="76" height="20" rx="10" fill="' + p.deep + '"/>'
      + '<path d="M80 74 h24 M116 74 h24" stroke="' + p.glow + '" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M88 104 h44 M96 96 v16 M110 96 v16 M124 96 v16" stroke="' + p.deep + '" stroke-width="6" stroke-linecap="round"/>';
  } else if (look.face === 'hollow') {
    out += '<ellipse cx="90" cy="76" rx="13" ry="18" fill="' + p.deep + '"/><ellipse cx="130" cy="76" rx="13" ry="18" fill="' + p.deep + '"/>'
      + '<circle cx="90" cy="74" r="8" fill="' + p.glow + '" opacity="0.4"/><circle cx="130" cy="74" r="8" fill="' + p.glow + '" opacity="0.4"/>'
      + '<circle cx="90" cy="74" r="4.5" fill="' + p.glow + '"/><circle cx="130" cy="74" r="4.5" fill="' + p.glow + '"/>'
      + '<ellipse cx="110" cy="106" rx="10" ry="14" fill="' + p.deep + '"/>';
  } else if (look.face === 'round') {
    out += '<circle cx="90" cy="74" r="16" fill="#fff" stroke="' + p.ink + '" stroke-width="4"/><circle cx="130" cy="74" r="16" fill="#fff" stroke="' + p.ink + '" stroke-width="4"/>'
      + '<circle cx="92" cy="76" r="8" fill="' + p.deep + '"/><circle cx="128" cy="76" r="8" fill="' + p.deep + '"/>'
      + '<circle cx="95" cy="72" r="3" fill="' + p.glow + '"/><circle cx="125" cy="72" r="3" fill="' + p.glow + '"/>'
      + '<path d="M98 102 Q110 110 122 102" stroke="' + p.deep + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  } else if (look.face === 'mask') {
    out += '<ellipse cx="110" cy="78" rx="34" ry="40" fill="' + p.cream + '"' + s + '/>'
      + '<ellipse cx="96" cy="72" rx="7" ry="11" fill="' + p.deep + '"/><ellipse cx="124" cy="72" rx="7" ry="11" fill="' + p.deep + '"/>'
      + '<path d="M96 102 Q110 94 124 102" stroke="' + p.deep + '" stroke-width="6" fill="none" stroke-linecap="round"/>'
      + '<path d="M110 38 v14" stroke="#ff6a3d" stroke-width="6" stroke-linecap="round"/>';
  } else if (look.face === 'beak') {
    out += angryEyes
      + '<path d="M110 84 L84 104 Q110 116 136 104Z" fill="#f0a83e"' + s + '/>'
      + '<path d="M92 106 Q110 128 128 106 L122 132 L110 118 L98 132Z" fill="' + p.dark + '"/>';
  } else if (look.face === 'snout') {
    out += angryEyes
      + '<ellipse cx="110" cy="102" rx="27" ry="19" fill="' + p.light + '"' + s + '/>'
      + '<ellipse cx="110" cy="94" rx="11" ry="8" fill="' + p.deep + '"/>'
      + '<path d="M110 102 v8 M110 110 Q98 118 90 110 M110 110 Q122 118 130 110" stroke="' + p.deep + '" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<path d="M94 112 l5 12 6-10 M126 112 l-5 12 -6-10" fill="#fff"/>'
      + '<path d="M66 96 l-22 -4 M68 106 l-22 4 M154 96 l22 -4 M152 106 l22 4" stroke="' + p.cream + '" stroke-width="4" stroke-linecap="round"/>';
    if (look.tongue) {
      out += '<path d="M110 118 v18 M110 136 l-9 10 M110 136 l9 10" stroke="#ff5a6e" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
  } else { // grin
    out += angryEyes
      + '<path d="M78 100 Q110 128 142 100 L134 126 L120 110 L110 130 L100 110 L86 126Z" fill="' + p.deep + '"/>'
      + '<path d="M90 106 l6 14 6-12 M118 106 l6 14 6-12" fill="#fff"/>';
  }
  // headgear over the top
  if (look.gear === 'crest') {
    out += '<path d="M92 34 Q84 4 104 12 Q100 26 106 34 Q112 6 128 16 Q118 28 122 38Z" fill="' + p.glow + '"' + s + '/>';
  } else if (look.gear === 'antenna') {
    out += '<path d="M88 36 Q70 8 52 12 M132 36 Q150 8 168 12" fill="none" stroke="' + p.deep + '" stroke-width="6" stroke-linecap="round"/>'
      + '<circle cx="50" cy="12" r="9" fill="' + p.glow + '"/><circle cx="170" cy="12" r="9" fill="' + p.glow + '"/>';
  } else if (look.gear === 'sparkcrown') {
    out += '<path d="M84 38 Q58 6 34 16 M110 30 Q110 2 110 -6 M136 38 Q162 6 186 16" fill="none" stroke="' + p.deep + '" stroke-width="6" stroke-linecap="round"/>'
      + '<path d="M34 4 q12 13 0 26 q-12 -13 0 -26" fill="#ff9a2a"/><path d="M110 -14 q13 14 0 28 q-13 -14 0 -28" fill="#ffd76a"/>'
      + '<path d="M186 4 q12 13 0 26 q-12 -13 0 -26" fill="#ff9a2a"/>'
      + '<circle cx="34" cy="20" r="5" fill="#fff3d6"/><circle cx="110" cy="6" r="6" fill="#fff3d6"/><circle cx="186" cy="20" r="5" fill="#fff3d6"/>';
  } else if (look.gear === 'witchhat') {
    out += '<path d="M110 0 L146 52 L74 52Z" fill="' + p.dark + '"' + s + '/>'
      + '<ellipse cx="110" cy="54" rx="58" ry="11" fill="' + p.dark + '"' + s + '/>'
      + '<rect x="88" y="40" width="44" height="12" fill="' + p.brass + '"/>';
  } else if (look.gear === 'cap') {
    out += '<path d="M66 52 Q70 14 110 14 Q150 14 154 52Z" fill="' + p.dark + '"' + s + '/>'
      + '<rect x="60" y="48" width="100" height="13" rx="6" fill="' + p.deep + '"/>'
      + '<circle cx="110" cy="34" r="10" fill="' + p.brass + '"/><path d="M104 34 h12" stroke="' + p.deep + '" stroke-width="4"/>';
  } else if (look.gear === 'helmet') {
    out += '<path d="M62 76 Q58 22 110 20 Q162 22 158 76 L146 76 Q148 38 110 36 Q72 38 74 76Z" fill="' + p.dark + '"' + s + '/>'
      + '<path d="M104 24 Q116 -14 162 -6 Q136 6 128 30 Q116 14 104 24Z" fill="#ff6a3d"' + s + '/>'
      + '<rect x="60" y="72" width="100" height="10" rx="5" fill="' + p.brass + '"/>';
  } else if (look.gear === 'stack') {
    out += '<rect x="88" y="-2" width="44" height="42" rx="8" fill="' + p.dark + '"' + s + '/>'
      + '<rect x="80" y="-8" width="60" height="16" rx="7" fill="' + p.deep + '"/>'
      + '<circle cx="110" cy="18" r="9" fill="#ff9a2a"/><circle cx="110" cy="18" r="4" fill="#ffd76a"/>';
  } else if (look.gear === 'shell') {
    out += '<path d="M64 52 Q110 6 156 52 Q110 34 64 52Z" fill="' + p.dark + '"' + s + '/>'
      + '<path d="M84 40 Q110 22 136 40" stroke="' + p.light + '" stroke-width="6" fill="none"/>';
  }
  if (tier === 'elite' && look.gear !== 'helmet' && look.gear !== 'sparkcrown') {
    out += '<path d="M84 26 L92 6 L104 20 L112 2 L122 20 L134 6 L140 26Z" fill="' + p.brass + '"' + s + '/>';
  }
  if (look.collar) {
    out += '<path d="M74 122 Q110 140 146 122 L146 140 Q110 158 74 140Z" fill="#c23b2e"' + s + '/>'
      + '<circle cx="110" cy="146" r="9" fill="' + p.brass + '"/>';
  }
  if (look.scarf) {
    out += '<path d="M70 124 Q110 142 150 124 L150 142 Q110 160 70 142Z" fill="#e8e2cc"' + s + '/>'
      + '<path d="M76 138 Q48 160 54 190 L76 176Z" fill="#e8e2cc"' + s + '/>';
  }
  return out;
}
function foeArtSvg(def) {
  const look = FOE_LOOKS[def.art] || FOE_LOOKS.imp;
  const p = foePalette(def.hue);
  let core = '';
  if (look.core) {
    core = '<circle cx="110" cy="152" r="26" fill="' + p.deep + '" stroke="' + p.brass + '" stroke-width="6"/>'
      + '<circle cx="110" cy="152" r="16" fill="#ff9a2a"/><circle cx="110" cy="152" r="8" fill="#fff3d6"/>'
      + '<path d="M110 134 q11 13 0 27 q-11 -14 0 -27" fill="#ffd76a"/>';
  }
  if (look.cracks) {
    core += '<path d="M70 118 l14 16 l-10 14 M150 112 l-12 18 l12 12" stroke="' + p.glow + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  }
  const clipId = 'foeclip-' + def.id;
  const torso = look.body === 'ghost'
    ? '<path d="M56 210 L56 118 Q56 66 110 66 Q164 66 164 118 L164 210 L140 192 L118 210 L96 192 L74 210Z"/>'
    : look.body === 'wide'
      ? '<rect x="46" y="100" width="128" height="106" rx="36"/>'
      : look.body === 'tall'
        ? '<path d="M58 210 L72 106 Q110 90 148 106 L162 210 Q110 222 58 210Z"/>'
        : look.body === 'serpent'
          ? '<path d="M52 210 Q44 150 84 130 L136 130 Q176 150 168 210Z"/>'
          : '<ellipse cx="110" cy="152" rx="58" ry="54"/>';
  // Gen73: one radial paint for every body/head fill (light falls from
  // the furnace side, upper left), then a clipped shade pass — soft
  // shadow lower right, warm rim, diagonal glass sheen — so the same
  // skeleton reads modelled instead of flat.
  const gradId = 'foegrad-' + def.id;
  const solid = p.body;
  p.body = 'url(#' + gradId + ')';
  const shade = '<g clip-path="url(#' + clipId + ')" pointer-events="none">'
    + '<ellipse cx="172" cy="200" rx="92" ry="78" fill="#0d0418" opacity="0.46"/>'
    + '<ellipse cx="62" cy="60" rx="60" ry="48" fill="#fff2d8" opacity="0.26"/>'
    + '<path d="M40 210 Q110 186 180 210 L180 220 L40 220Z" fill="#0d0418" opacity="0.4"/>'
    + '<path d="M28 206 L118 18 L150 18 L62 206Z" fill="#ffffff" opacity="0.07"/>'
    + '<path d="M150 206 L196 92 L210 92 L172 206Z" fill="#bfefff" opacity="0.08"/>'
    + '<ellipse cx="110" cy="214" rx="78" ry="16" fill="#000" opacity="0.28"/>'
    // gen74: cheek light, belly bounce and a cool glass edge so
    // every foe reads rounded, not a flat sticker.
    + '<ellipse cx="84" cy="86" rx="30" ry="20" fill="#fff2d8" opacity="0.16"/>'
    + '<ellipse cx="104" cy="188" rx="52" ry="18" fill="#ffb35c" opacity="0.18"/>'
    + '<path d="M52 60 Q38 116 52 170" fill="none" stroke="#bfefff"'
    + ' stroke-width="4" stroke-linecap="round" opacity="0.4"/></g>'
    + '<path d="M148 44 Q172 100 158 166" fill="none" stroke="#ffb35c"'
    + ' stroke-width="5" stroke-linecap="round" opacity="0.55"/>';
  return '<svg viewBox="0 0 220 220" class="foe-svg" aria-label="' + esc(def.name) + '">'
    + '<defs><clipPath id="' + clipId + '">' + torso
    + '<circle cx="110" cy="74" r="47"/></clipPath>'
    + '<radialGradient id="' + gradId + '" cx="34%" cy="26%" r="88%">'
    + '<stop offset="0%" stop-color="' + p.pale + '"/>'
    + '<stop offset="38%" stop-color="' + p.light + '"/>'
    + '<stop offset="74%" stop-color="' + solid + '"/>'
    + '<stop offset="100%" stop-color="' + p.dark + '"/>'
    + '</radialGradient></defs>'
    + foeAuraSvg(def, p)
    + '<ellipse cx="110" cy="208" rx="72" ry="11" fill="#000" opacity="0.4"/>'
    + foeWingsSvg(look.wings, p)
    + foeBodySvg(look, p)
    + foeTextureSvg(look, p, foeSeed(def), clipId)
    + core
    + foeArmsSvg(look, p)
    + foePauldronSvg(def, p)
    + foeWeaponSvg(look.weapon, p)
    + foeHeadSvg(look, p, def.tier)
    + shade
    + '</svg>';
}
// Gen73 model pass: the conductor redrawn at human proportion —
// smaller head with a jaw, long gradient coat with lapels, folds and
// epaulettes, flying scarf, boots, furnace rim light — instead of the
// old big-head sticker. Peaked cap, brass badge, shovel raised, lit
// lantern low. Ash navy/orange; Mara teal/magenta, hair in a bun.
function conductorSvg(conductorId) {
  const who = conductorById(conductorId || (G.run && G.run.conductor));
  const look = who.look;
  const ink = ' stroke="#160d24" stroke-width="3" stroke-linejoin="round"';
  const g = 'cond-' + who.id;
  return '<svg viewBox="0 0 210 262" class="conductor-svg" aria-label="the conductor">'
    + '<defs>'
    + '<linearGradient id="' + g + '-coat" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0%" stop-color="' + look.coat + '"/>'
    + '<stop offset="58%" stop-color="' + look.coatDark + '"/>'
    + '<stop offset="100%" stop-color="#120e26"/></linearGradient>'
    + '<radialGradient id="' + g + '-skin" cx="38%" cy="30%" r="85%">'
    + '<stop offset="0%" stop-color="#ffe3c2"/>'
    + '<stop offset="55%" stop-color="' + look.skin + '"/>'
    + '<stop offset="100%" stop-color="#b97a4e"/></radialGradient>'
    + '<linearGradient id="' + g + '-scarf" x1="0" y1="0" x2="1" y2="0">'
    + '<stop offset="0%" stop-color="' + look.scarf + '"/>'
    + '<stop offset="100%" stop-color="#8a3a10"/></linearGradient>'
    + '<linearGradient id="' + g + '-steel" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0%" stop-color="#f4f8ff"/><stop offset="55%" stop-color="#9fb4d8"/>'
    + '<stop offset="100%" stop-color="#54688e"/></linearGradient></defs>'
    + '<ellipse cx="105" cy="252" rx="62" ry="9" fill="#000" opacity="0.45"/>'
    + '<ellipse cx="105" cy="250" rx="46" ry="7" fill="#ff8b2a" opacity="0.16"/>'
    // scarf tail streaming behind, two ribbons with fringe
    + '<path d="M84 98 Q40 88 10 104 Q38 106 34 120 Q60 112 86 118Z" fill="url(#' + g + '-scarf)"' + ink + '/>'
    + '<path d="M82 114 Q46 118 24 136 Q54 132 84 130Z" fill="' + look.scarf + '" opacity="0.82"' + ink + '/>'
    + '<path d="M10 110 l14 2 M14 128 l13 -1 M24 140 l12 -2" stroke="#7a2e08" stroke-width="3" stroke-linecap="round"/>'
    // legs and boots under the coat skirt
    + '<path d="M86 196 L82 240 L98 240 L103 208 L110 240 L126 240 L122 196Z" fill="#26304f"' + ink + '/>'
    + '<path d="M90 202 L88 236 M118 202 L120 236" stroke="#4a5a86" stroke-width="3" stroke-linecap="round"/>'
    + '<path d="M78 238 h24 v9 h-30 q-2 -6 6 -9Z M108 238 h24 q8 3 6 9 h-30Z" fill="#2e1c0e"' + ink + '/>'
    + '<path d="M80 240 h18 M112 240 h18" stroke="#8a5a2e" stroke-width="3" stroke-linecap="round"/>'
    // long coat: shoulders, tapered waist, flared skirt, fold shading
    + '<path d="M68 92 Q105 78 142 92 L150 150 L156 208 Q105 220 54 208 L60 150Z" fill="url(#' + g + '-coat)"' + ink + '/>'
    + '<path d="M142 94 Q150 150 154 204" fill="none" stroke="#ffb35c" stroke-width="4" stroke-linecap="round" opacity="0.8"/>'
    + '<path d="M68 96 Q60 150 58 202" fill="none" stroke="#9fc4ff" stroke-width="3" stroke-linecap="round" opacity="0.55"/>'
    + '<path d="M78 150 Q74 182 76 206 M132 150 Q136 182 134 206 M105 158 L105 212" stroke="#0d0a20" stroke-width="3" fill="none" opacity="0.55"/>'
    + '<path d="M86 92 L105 128 L124 92 L116 86 L105 104 L94 86Z" fill="#f2e4c4"' + ink + '/>'
    + '<path d="M86 92 L105 128 L96 150 L76 100Z M124 92 L105 128 L114 150 L134 100Z" fill="' + look.coatDark + '"' + ink + '/>'
    + '<circle cx="92" cy="140" r="4" fill="#e8a83e"/><circle cx="118" cy="140" r="4" fill="#e8a83e"/>'
    + '<circle cx="92" cy="162" r="4" fill="#e8a83e"/><circle cx="118" cy="162" r="4" fill="#e8a83e"/>'
    + '<circle cx="92" cy="184" r="4" fill="#e8a83e"/><circle cx="118" cy="184" r="4" fill="#e8a83e"/>'
    + '<rect x="62" y="166" width="86" height="12" rx="4" fill="#2a1a0c"/><rect x="97" y="166" width="16" height="12" fill="#e8a83e"/>'
    + '<path d="M64 96 Q76 86 90 88 L88 98 Q74 98 64 96Z M146 96 Q134 86 120 88 L122 98 Q136 98 146 96Z" fill="#c98a2e"' + ink + '/>'
    // arms: lantern low on the left, shovel raised on the right
    + '<path d="M70 98 Q42 112 38 138 Q38 150 40 156" fill="none" stroke="' + look.coatDark + '" stroke-width="19" stroke-linecap="round"/>'
    + '<path d="M70 98 Q44 112 41 136 Q41 147 42 152" fill="none" stroke="' + look.coat + '" stroke-width="13" stroke-linecap="round"/>'
    + '<path d="M140 98 Q168 100 178 122 Q180 128 178 133" fill="none" stroke="' + look.coatDark + '" stroke-width="19" stroke-linecap="round"/>'
    + '<path d="M140 98 Q166 101 175 121" fill="none" stroke="' + look.coat + '" stroke-width="13" stroke-linecap="round"/>'
    + '<circle cx="40" cy="158" r="9" fill="url(#' + g + '-skin)"' + ink + '/>'
    + '<circle cx="178" cy="134" r="9" fill="url(#' + g + '-skin)"' + ink + '/>'
    + '<circle cx="36" cy="196" r="38" fill="#ffd76a" opacity="0.30"/>'
    + '<circle cx="36" cy="196" r="22" fill="#ffe9a8" opacity="0.35"/>'
    + '<path d="M40 158 Q36 168 36 176" fill="none" stroke="#2a1a0c" stroke-width="4"/>'
    + '<rect x="18" y="176" width="37" height="42" rx="9" fill="#241608" stroke="#d99a3d" stroke-width="4"/>'
    + '<rect x="25" y="184" width="23" height="26" rx="6" fill="#ffca6a" opacity="0.9"/>'
    + '<path d="M36 188 q10 12 0 24 q-10 -12 0 -24" fill="#ff8b2a"/>'
    + '<path d="M178 136 L192 66" stroke="#7a4a20" stroke-width="9" stroke-linecap="round"/>'
    + '<path d="M182 136 L195 72" stroke="#b57e3e" stroke-width="3" stroke-linecap="round"/>'
    + '<path d="M176 30 Q192 18 204 30 Q206 58 192 78 Q178 58 176 30Z" fill="url(#' + g + '-steel)"' + ink + '/>'
    + '<path d="M190 28 L190 68 M182 32 Q190 26 198 32" stroke="#eef4ff" stroke-width="3" stroke-linecap="round" opacity="0.8" fill="none"/>'
    // gen75 model pass: the whole head group shrinks toward the
    // neck (0.84x) for a true head-to-body ratio, goggles ride the
    // cap, a coat tail streams behind and a chest strap with a
    // pocket-watch chain crosses the coat — silhouette first.
    + '<path d="M128 150 Q168 178 178 228 Q146 224 128 204Z" fill="' + look.coatDark + '"' + ink + '/>'
    + '<path d="M132 158 Q160 182 168 218" fill="none" stroke="#ffb35c" stroke-width="3" opacity="0.6"/>'
    + '<path d="M74 104 L136 158 L130 170 L68 116Z" fill="#2a1a0c" opacity="0.85"/>'
    + '<path d="M84 128 Q104 146 124 142" fill="none" stroke="#e8a83e" stroke-width="3" stroke-dasharray="4 3"/>'
    + '<circle cx="126" cy="143" r="7" fill="#e8a83e"' + ink + '/><circle cx="126" cy="143" r="3" fill="#fff3d6"/>'
    + '<g transform="translate(105 95) scale(0.84) translate(-105 -95)">'
    // head: jawed face, ears, almond eyes, nose, determined mouth
    + (look.bun ? '<circle cx="132" cy="30" r="13" fill="' + look.hair + '"' + ink + '/>'
      + '<path d="M80 40 Q72 76 82 94 L92 88 Q84 62 88 42Z" fill="' + look.hair + '"/>'
      + '<path d="M130 40 Q138 76 128 94 L118 88 Q126 62 122 42Z" fill="' + look.hair + '"/>' : '')
    + '<ellipse cx="79" cy="60" rx="6" ry="9" fill="url(#' + g + '-skin)"' + ink + '/>'
    + '<ellipse cx="131" cy="60" rx="6" ry="9" fill="url(#' + g + '-skin)"' + ink + '/>'
    + '<path d="M78 38 Q78 82 94 93 Q105 98 116 93 Q132 82 132 38 Q105 25 78 38Z" fill="url(#' + g + '-skin)"' + ink + '/>'
    + '<path d="M122 44 Q128 70 118 90" fill="none" stroke="#ffb35c" stroke-width="3" stroke-linecap="round" opacity="0.65"/>'
    + '<path d="M86 52 q7 -4 13 -1 M111 51 q7 -3 13 1" stroke="#3a2412" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    + '<path d="M87 60 q6 -5 12 0 q-6 4 -12 0Z" fill="#fff8ec"/><path d="M111 60 q6 -5 12 0 q-6 4 -12 0Z" fill="#fff8ec"/>'
    + '<circle cx="93" cy="60" r="3.2" fill="#2a1a10"/><circle cx="117" cy="60" r="3.2" fill="#2a1a10"/>'
    + '<circle cx="94" cy="59" r="1.1" fill="#fff"/><circle cx="118" cy="59" r="1.1" fill="#fff"/>'
    + '<path d="M105 62 L102 74 Q105 77 109 75" fill="none" stroke="#a86a3e" stroke-width="2.5" stroke-linecap="round"/>'
    + (look.bun ? '<path d="M96 84 Q105 89 114 84 Q105 92 96 84Z" fill="#a83a5e"/>'
      : '<path d="M92 82 Q105 76 118 82 Q112 88 105 86 Q98 88 92 82Z" fill="#4a2c14"/>'
        + '<path d="M98 90 Q105 93 112 90" stroke="#7a4a2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>')
    + '<ellipse cx="87" cy="72" rx="6" ry="4" fill="#e88a5e" opacity="0.45"/>'
    + '<ellipse cx="123" cy="72" rx="6" ry="4" fill="#e88a5e" opacity="0.45"/>'
    // peaked cap with glassy highlight, brim shadow over the brow
    + '<path d="M76 42 Q80 16 105 14 Q130 16 134 42Z" fill="' + look.cap + '"' + ink + '/>'
    + '<path d="M84 38 Q87 21 102 18" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.4"/>'
    + '<path d="M72 42 Q105 33 138 42 L143 49 Q105 41 67 49Z" fill="' + look.coatDark + '"' + ink + '/>'
    + '<circle cx="105" cy="27" r="8" fill="#e8a83e"/><path d="M105 21 q5 6 0 12 q-5 -6 0 -12" fill="#b34a06"/>'
    // brass goggles pushed up on the cap, glass catching the dawn
    + '<path d="M78 34 Q105 26 132 34" fill="none" stroke="#2a1a0c" stroke-width="5"/>'
    + '<circle cx="90" cy="32" r="10" fill="#bfefff" opacity="0.75" stroke="#c98a2e" stroke-width="4"/>'
    + '<circle cx="120" cy="32" r="10" fill="#bfefff" opacity="0.75" stroke="#c98a2e" stroke-width="4"/>'
    + '<path d="M84 27 l8 8 M114 27 l8 8" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.9"/>'
    + '</g>'
    // scarf wrap at the throat
    + '<path d="M78 92 Q105 106 132 92 L134 108 Q105 122 76 108Z" fill="url(#' + g + '-scarf)"' + ink + '/>'
    + '<path d="M84 102 Q105 112 126 102" stroke="#7a2e08" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>'
    // gen74 modelling detail: cap band + chin shadow, hair at the
    // temples, scarf knot, coat side-shade and pocket flaps, cuff
    // rings, lantern glass streak, boot toe caps — painted depth
    // on the same skeleton, no new silhouette to learn.
    + '<path d="M82 49 Q105 42 128 49 L128 54 Q105 47 82 54Z" fill="#c98a2e" opacity="0.9"/>'
    + '<path d="M87 89 Q105 98 123 89 Q117 100 105 100 Q93 100 87 89Z" fill="#8a4a26" opacity="0.35"/>'
    + '<path d="M83 54 Q82 67 85 77 L89 74 Q87 62 88 54Z M127 54 Q128 67 125 77 L121 74 Q123 62 122 54Z" fill="' + look.hair + '"/>'
    + '<circle cx="105" cy="108" r="8" fill="url(#' + g + '-scarf)"' + ink + '/>'
    + '<path d="M128 96 Q142 140 146 204 L132 208 Q130 150 122 104Z" fill="#000" opacity="0.22"/>'
    + '<path d="M72 188 h26 l-3 14 h-20Z M112 188 h26 l3 14 h-20Z" fill="' + look.coatDark + '"' + ink + '/>'
    + '<circle cx="85" cy="195" r="3" fill="#e8a83e"/><circle cx="125" cy="195" r="3" fill="#e8a83e"/>'
    + '<path d="M34 146 q7 6 14 2 M168 126 q7 6 14 2" stroke="#c98a2e" stroke-width="5" fill="none" stroke-linecap="round"/>'
    + '<path d="M29 186 L43 186 L36 206Z" fill="#fff7e8" opacity="0.55"/>'
    + '<path d="M76 246 q12 -5 26 0 M106 246 q12 -5 26 0" stroke="#5a3a1a" stroke-width="4" fill="none" stroke-linecap="round"/>'
    + '</svg>';
}
function foeHtml(foe, index) {
  const c = G.combat;
  if (foe.hp <= 0) {
    // A shattered foe: cracked shards leaning in the ash, embers still
    // glowing in the cracks — not a grey cloud emoji.
    return '<div class="foe foe-dead"><div class="ash-pile">'
      + '<span class="ash-shard shard-a"></span><span class="ash-shard shard-b"></span>'
      + '<span class="ash-shard shard-c"></span><span class="ash-ember"></span>'
      + '<span class="ash-mound"></span></div>'
      + '<div class="foe-name">' + esc(foe.def.name) + ' — ash</div></div>';
  }
  const move = foe.moves[foe.moveIdx % foe.moves.length];
  const intent = intentLabel(move, foe);
  const hpPct = Math.max(0, Math.round(foe.hp / foe.maxHp * 100));
  const statuses = [
    foe.block > 0 ? '🛡 ' + foe.block : '',
    foe.str > 0 ? '▲ ' + foe.str + ' STR' : '',
    foe.vuln > 0 ? '◆ ' + foe.vuln + ' VULN' : '',
    foe.weak > 0 ? '▼ ' + foe.weak + ' WEAK' : '',
    foe.poison > 0 ? '♨ ' + foe.poison + ' SMOLDER' : '',
  ].filter(Boolean).join(' · ');
  const size = Math.min(318, Math.round(238 * foe.def.scale
    / (c.foes.length === 3 ? 1.18 : c.foes.length === 2 ? 1.12 : 1)));
  // Just hit: flash white and recoil. In a staged screenshot the pose is
  // frozen mid-recoil so the blow reads in a still frame.
  const justHit = foe.flash && Date.now() - foe.flash < 520;
  const hitCls = justHit ? ' foe-hit' + (foe.hitHuge ? ' foe-hit-huge' : '')
    + (G.shotMode ? ' foe-hit-frozen' : '') : '';
  const phaseTag = foe.phase3 ? ' <span class="phase-tag phase-tag-3">PHASE III</span>'
    : foe.phase2 ? ' <span class="phase-tag">PHASE II</span>' : '';
  // Boss HP bars carry their phase thresholds as ticks: half and quarter
  // health, so the next transformation is a line you can see coming.
  const ticks = foe.def.tier === 'boss'
    ? '<i class="hp-tick" style="left:50%"></i><i class="hp-tick hp-tick-3" style="left:25%"></i>' : '';
  return '<div class="foe' + (c.target === index ? ' foe-targeted' : '')
    + (foe.phase2 ? ' foe-phase2' : '') + (foe.phase3 ? ' foe-phase3' : '') + hitCls + '" onclick="selectTarget(' + index + ')" title="Target ' + esc(foe.def.name) + '">'
    + '<div class="intent intent-' + move.kind + (foe.def.tier === 'boss' ? ' intent-boss' : '') + '"><span class="intent-icon">' + intent.icon + '</span>'
    + '<span class="intent-big">' + intent.big + '</span><span class="intent-text">' + intent.text + '</span></div>'
    + '<div class="foe-art" style="width:' + size + 'px;height:' + size + 'px">' + foeArtSvg(foe.def) + '</div>'
    + '<div class="foe-name">' + esc(foe.def.name) + (foe.def.tier !== 'normal' ? ' <span class="tier-tag">' + foe.def.tier.toUpperCase() + '</span>' : '') + phaseTag + '</div>'
    + '<div class="hp-bar"><div class="hp-fill" style="width:' + hpPct + '%"></div>' + ticks + '<span>' + foe.hp + ' / ' + foe.maxHp + '</span></div>'
    + (statuses ? '<div class="status-line">' + statuses + '</div>' : '<div class="status-line">&nbsp;</div>')
    + '</div>';
}
function selectTarget(index) {
  if (!G.combat || G.combat.busy || G.combat.over) return;
  if (G.combat.foes[index] && G.combat.foes[index].hp > 0) G.combat.target = index;
  SFX.click(); render();
}
function cycleTarget(dir) {
  const c = G.combat; if (!c || c.busy || c.over) return;
  const alive = c.foes.map((f, i) => f.hp > 0 ? i : -1).filter(i => i >= 0);
  if (!alive.length) return;
  const at = alive.indexOf(c.target);
  c.target = alive[(at + dir + alive.length) % alive.length];
  SFX.click(); render();
}
// The ember train at the last of the night, drawn big behind the fight:
// locomotive with a glowing furnace door and headlamp, four lit
// carriages, rails catching the light, ash mesas rimmed with the first
// dawn and drifting ash over it all — midnight, but lifting.
function trainBackdropSvg() {
  let windows = '';
  [70, 370, 670, 970].forEach(x => {
    for (let i = 0; i < 4; i++) {
      windows += '<rect x="' + (x + 20 + i * 62) + '" y="286" width="54" height="64" rx="11" fill="#ff9a2a" opacity="0.35"/>'
        + '<rect x="' + (x + 26 + i * 62) + '" y="292" width="42" height="52" rx="9" fill="#ffd07a"/>'
        + '<rect x="' + (x + 26 + i * 62) + '" y="292" width="42" height="52" rx="9" fill="none" stroke="#7a3c10" stroke-width="4"/>';
    }
  });
  let cars = '';
  [70, 370, 670, 970].forEach(x => {
    cars += '<rect x="' + x + '" y="262" width="280" height="128" rx="18" fill="#425fa3" stroke="#eda04d" stroke-width="5"/>'
      + '<rect x="' + (x - 8) + '" y="244" width="296" height="26" rx="13" fill="#2c3f74" stroke="#eda04d" stroke-width="4"/>'
      + '<circle cx="' + (x + 62) + '" cy="408" r="24" fill="#10162c" stroke="#8a92c2" stroke-width="6"/>'
      + '<circle cx="' + (x + 218) + '" cy="408" r="24" fill="#10162c" stroke="#8a92c2" stroke-width="6"/>';
  });
  let ties = '';
  for (let x = 6; x < 1280; x += 46) ties += '<rect x="' + x + '" y="428" width="30" height="12" rx="3" fill="#3a2a1c"/>';
  let stars = '';
  [[90, 60], [240, 34], [420, 78], [610, 40], [790, 66], [950, 36], [1180, 120], [330, 120], [700, 118],
   [160, 110], [520, 30], [880, 104], [1060, 150], [60, 150], [1240, 52]]
    .forEach(p => { stars += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#fff3d6" opacity="0.9"/>'; });
  // Ash motes drifting up off the line, catching the furnace light.
  let ash = '';
  [[180, 210], [300, 160], [460, 230], [590, 180], [730, 220], [860, 170], [1010, 215], [1150, 185],
   [240, 300], [660, 290], [940, 300], [1200, 270]]
    .forEach(p => { ash += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#ffb35c" opacity="0.55"/>'; });
  return '<svg viewBox="0 0 1280 498" preserveAspectRatio="xMidYMid slice" aria-label="the ember train">'
    + '<defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#ff9a5c" stop-opacity="0"/>'
    + '<stop offset="1" stop-color="#ff9a5c" stop-opacity="0.5"/></linearGradient></defs>'
    + '<rect x="0" y="120" width="1280" height="180" fill="url(#dawn)"/>'
    + '<ellipse cx="1060" cy="262" rx="430" ry="120" fill="#ffa05c" opacity="0.3"/>'
    + '<circle cx="1136" cy="76" r="72" fill="#ffe9c4" opacity="0.22"/>'
    + '<circle cx="1136" cy="76" r="36" fill="#f9f0da"/>'
    + '<circle cx="1122" cy="64" r="8" fill="#e3d3ae"/><circle cx="1150" cy="90" r="6" fill="#e3d3ae"/>'
    + stars
    + '<path d="M0 252 L150 176 L300 252 L470 164 L640 252 L820 182 L990 252 L1140 190 L1280 252 L1280 498 L0 498Z" fill="#414f96"/>'
    + '<path d="M0 252 L150 176 L300 252 L470 164 L640 252 L820 182 L990 252 L1140 190 L1280 252" fill="none" stroke="#9db1e8" stroke-width="4" opacity="0.65"/>'
    + '<path d="M0 292 L220 228 L430 292 L660 222 L900 292 L1110 238 L1280 292 L1280 498 L0 498Z" fill="#323f7d"/>'
    + '<path d="M0 292 L220 228 L430 292 L660 222 L900 292 L1110 238 L1280 292" fill="none" stroke="#ffb35c" stroke-width="3.5" opacity="0.45"/>'
    + '<ellipse cx="540" cy="330" rx="380" ry="150" fill="#ff8b2a" opacity="0.24"/>'
    + ash
    + '<rect x="0" y="404" width="1280" height="94" fill="#2e2142"/>'
    + '<ellipse cx="640" cy="440" rx="580" ry="30" fill="#ff9a2a" opacity="0.16"/>'
    + '<g transform="translate(0,-36)">'
    + cars + windows
    // locomotive, centre stage, furnace door aglow
    + '<g>'
    + '<circle cx="452" cy="150" r="26" fill="#e6ebfa" opacity="0.6"/><circle cx="492" cy="118" r="34" fill="#e6ebfa" opacity="0.5"/>'
    + '<circle cx="545" cy="84" r="42" fill="#e6ebfa" opacity="0.4"/>'
    + '<rect x="428" y="176" width="34" height="76" rx="8" fill="#10162c" stroke="#c46a2a" stroke-width="4"/>'
    + '<rect x="416" y="160" width="58" height="24" rx="9" fill="#10162c" stroke="#c46a2a" stroke-width="4"/>'
    + '<rect x="402" y="252" width="238" height="92" rx="44" fill="#4a6cb0" stroke="#f0a83e" stroke-width="6"/>'
    + '<path d="M420 268 Q520 252 620 268" fill="none" stroke="#9db1e8" stroke-width="6" opacity="0.7"/>'
    + '<circle cx="640" cy="298" r="46" fill="#35497f" stroke="#f0a83e" stroke-width="6"/>'
    + '<circle cx="640" cy="298" r="20" fill="#ffd76a"/><circle cx="640" cy="298" r="9" fill="#fff7e8"/>'
    + '<path d="M686 282 L900 330 L686 344Z" fill="#ffd76a" opacity="0.17"/>'
    + '<rect x="300" y="206" width="118" height="138" rx="14" fill="#425fa3" stroke="#f0a83e" stroke-width="6"/>'
    + '<rect x="322" y="228" width="74" height="62" rx="10" fill="#ffd07a" stroke="#7a3c10" stroke-width="4"/>'
    + '<path d="M288 206 L430 206 L404 176 L314 176Z" fill="#22315e" stroke="#c46a2a" stroke-width="4"/>'
    + '<circle cx="470" cy="298" r="30" fill="#ff9a2a"/><circle cx="470" cy="298" r="17" fill="#ffd76a"/>'
    + '<path d="M470 272 q14 16 0 34 q-14 -18 0 -34" fill="#fff3d6"/>'
    + '<rect x="392" y="344" width="300" height="22" rx="9" fill="#10162c" stroke="#c46a2a" stroke-width="4"/>'
    + '<path d="M692 366 L756 428 L640 428Z" fill="#8a3c10" stroke="#e08a3d" stroke-width="4"/>'
    + '<circle cx="452" cy="404" r="36" fill="#10162c" stroke="#e08a3d" stroke-width="7"/><circle cx="452" cy="404" r="10" fill="#e08a3d"/>'
    + '<circle cx="556" cy="404" r="36" fill="#10162c" stroke="#e08a3d" stroke-width="7"/><circle cx="556" cy="404" r="10" fill="#e08a3d"/>'
    + '<circle cx="350" cy="412" r="26" fill="#10162c" stroke="#8a92c2" stroke-width="6"/>'
    + '</g>'
    + ties
    + '<rect x="0" y="424" width="1280" height="7" fill="#b6c0e6"/><rect x="0" y="442" width="1280" height="7" fill="#7d89ba"/>'
    + '</g></svg>';
}
// While choosing a card to burn, price the chain honestly from live state:
// burn two, Ember rises, the hardest-hitting attack in hand lands for X.
function planLineHtml() {
  const c = G.combat;
  if (!c.burnMode || c.hand.length < 3) return '';
  const perBurn = 1 + (hasRelic('quiet_coal') ? 1 : 0);
  const emberAfter = c.ember + 2 * perBurn;
  // Energy after burning two other cards (first burn pays double with
  // The Last Match); the priced card itself is never one of the two.
  const energyAfter = c.energy + (hasRelic('last_match') && c.burns === 0 ? 3 : 2);
  let best = null;
  c.hand.forEach(inst => {
    const def = cardDef(inst);
    if (def.type === 'curse' || def.cost === 'X' || def.cost > energyAfter) return;
    const fx = inst.up && def.upFx ? def.upFx : def.fx;
    let total = 0; let all = false;
    const target = currentTarget();
    fx.forEach(e => {
      // Price it with the engine's own maths: Strength and Ember add,
      // Weak cuts a quarter, Vulnerable adds half again on the target.
      if (e[0] === 'emberDmg') {
        let dmg = emberAfter * e[1];
        if (c.weakP > 0) dmg = Math.floor(dmg * 0.75);
        total += target && target.vuln > 0 ? Math.floor(dmg * 1.5) : dmg;
        return;
      }
      let dmg = e[1] + c.str + emberAfter;
      if (c.weakP > 0) dmg = Math.floor(dmg * 0.75);
      if (e[0] === 'dmg') total += target && target.vuln > 0 ? Math.floor(dmg * 1.5) : dmg;
      if (e[0] === 'dmgAll') { total += dmg; all = true; }
    });
    if (total > 0 && (!best || total > best.total)) best = { name: cardName(inst), total, all };
  });
  if (!best) return '';
  return '<div class="plan-line">PLAN: BURN 2 → EMBER ' + emberAfter + ' → '
    + esc(best.name.toUpperCase().split(' ')[0]) + ' ' + best.total + (best.all ? ' TO ALL' : '') + '</div>';
}
function playerHtml() {
  const c = G.combat; const r = G.run;
  const hpPct = Math.max(0, Math.round(r.hp / r.maxHp * 100));
  const statuses = [
    c.block > 0 ? '🛡 ' + c.block + ' BLOCK' : '',
    c.str > 0 ? '▲ ' + c.str + ' STR' : '',
    c.dex > 0 ? '◆ ' + c.dex + ' DEX' : '',
    c.thorns > 0 ? '🌵 ' + c.thorns : '',
    c.weakP > 0 ? '▼ ' + c.weakP + ' WEAK' : '',
    playerVuln() > 0 ? '◆ ' + playerVuln() + ' VULN' : '',
    Object.keys(c.powers || {}).length
      ? '✦ ' + Object.keys(c.powers).map(id => CARD_BY_ID[id].name).join(', ') : '',
  ].filter(Boolean).join(' · ');
  return '<div class="player-side">'
    + '<div class="player-figures">'
    + '<div class="furnace' + (c.burnMode ? ' furnace-hungry' : '')
    + (c.ember >= 6 ? ' furnace-white' : c.ember >= 3 ? ' furnace-warm' : '') + '">'
    + '<div class="furnace-door">🔥</div><div class="furnace-label">THE FURNACE</div>'
    + '<div class="ember-count">🔥 ' + c.ember + '</div>'
    + '<div class="furnace-note">' + (c.ember >= 6 ? '☀ WHITE HEAT · ' : '')
    + 'attacks +' + c.ember + '</div></div>'
    + '<div class="conductor' + (G.hurtFlash && Date.now() - G.hurtFlash < 520 ? ' conductor-hit' : '') + '">' + conductorSvg() + '</div>'
    + '</div>'
    + '<div class="foe-name">' + esc(conductorById(r.conductor).name.toUpperCase()) + '</div>'
    + '<div class="hp-bar player-hp"><div class="hp-fill" style="width:' + hpPct + '%"></div><span>' + r.hp + ' / ' + r.maxHp + '</span></div>'
    + '<div class="status-line">' + (statuses || '&nbsp;') + '</div>'
    + '</div>';
}
function handHtml() {
  const c = G.combat;
  const n = c.hand.length;
  // Big hands shrink and overlap more, so 10 cards never cover the
  // energy orb or the END TURN button.
  const scale = n <= 6 ? 1 : n === 7 ? 0.92 : n === 8 ? 0.85 : n === 9 ? 0.78 : 0.72;
  const overlap = n <= 6 ? 6 : n === 7 ? 18 : n === 8 ? 28 : n === 9 ? 38 : 46;
  const tilt = n <= 6 ? 3 : 2.2;
  return '<div class="hand">' + c.hand.map((inst, i) => {
    const spread = n <= 1 ? 0 : (i - (n - 1) / 2);
    // A shallow fan, lifted clear of the bottom edge, so the rules text
    // on the outer cards is never clipped by the stage.
    const style = 'transform:rotate(' + (spread * tilt) + 'deg) translateY('
      + Math.abs(spread) * 2 + 'px) scale(' + scale + ');z-index:' + (10 + i)
      + ';margin:0 -' + overlap + 'px';
    return cardHtml(inst, { inHand: true, style, onclick: 'playCard(' + i + ')' });
  }).join('') + '</div>';
}
// A starburst where a blow lands: ring, eight spikes, white-hot core.
function burstSvg(big) {
  let spikes = '';
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.4;
    const r1 = big ? 34 : 26, r2 = (big ? 74 : 56) * (i % 2 ? 0.72 : 1);
    spikes += '<path d="M' + Math.round(80 + Math.cos(a - 0.16) * r1) + ' ' + Math.round(80 + Math.sin(a - 0.16) * r1)
      + ' L' + Math.round(80 + Math.cos(a) * r2) + ' ' + Math.round(80 + Math.sin(a) * r2)
      + ' L' + Math.round(80 + Math.cos(a + 0.16) * r1) + ' ' + Math.round(80 + Math.sin(a + 0.16) * r1)
      + 'Z" fill="#ffb35c" stroke="#c24e06" stroke-width="3"/>';
  }
  return '<svg viewBox="0 0 160 160" class="fx-burst-svg">'
    + (big ? '<circle cx="80" cy="80" r="76" fill="none" stroke="#fff3d6" stroke-width="3" opacity="0.55"/>'
      + '<circle cx="80" cy="80" r="68" fill="none" stroke="#ff7a2a" stroke-width="4" opacity="0.7"/>' : '')
    + '<circle cx="80" cy="80" r="' + (big ? 62 : 48) + '" fill="none" stroke="#ffd76a" stroke-width="6" opacity="0.85"/>'
    + spikes
    + '<circle cx="80" cy="80" r="' + (big ? 30 : 23) + '" fill="#ff9a2a"/>'
    + '<circle cx="80" cy="80" r="' + (big ? 17 : 13) + '" fill="#fff7e8"/></svg>';
}
function sparksHtml(big) {
  let out = '';
  for (let i = 0; i < 10; i++) {
    const angle = Math.round(i * 36 + (i % 3) * 9);
    const dist = (big ? 92 : 68) + (i % 4) * 16;
    out += '<span class="fx-spark' + (i % 3 === 0 ? ' fx-spark-white' : '') + '" style="--a:'
      + angle + 'deg;--d:' + dist + 'px"></span>';
  }
  return out;
}
function burstAtHtml(fx, extraCls) {
  const size = fx.huge ? 216 : fx.big ? 158 : 124;
  // gen28: a shockwave ring races out of every landing blow, wider
  // and slower the harder it hit; huge crits throw speed lines too.
  const ring = '<span class="fx-ring' + (fx.huge ? ' fx-ring-huge' : fx.big ? ' fx-ring-big' : '')
    + '"></span>';
  const lines = fx.huge ? '<span class="fx-speedlines"></span>' : '';
  return '<div class="fx-burst' + (extraCls || '') + '" style="left:' + fx.x + '%;top:' + fx.y
    + '%;width:' + size + 'px;height:' + size + 'px">' + ring + lines
    + burstSvg(fx.big) + sparksHtml(fx.big) + '</div>';
}
// The hit layer: every effect the engine reported, drawn over the scene.
// In a staged screenshot animations freeze at their loudest frame.
function fxHtml() {
  if (!G.fx || !G.fx.length) return '';
  const W = 1280, H = 470;
  const items = G.fx.map(fx => {
    if (fx.kind === 'hit') {
      const x1 = fx.fromX / 100 * W, y1 = fx.fromY / 100 * H;
      const x2 = fx.x / 100 * W, y2 = fx.y / 100 * H;
      const cx = (x1 + x2) / 2, cy = Math.min(y1, y2) - 120;
      const d = 'M' + Math.round(x1) + ' ' + Math.round(y1) + ' Q' + Math.round(cx) + ' '
        + Math.round(cy) + ' ' + Math.round(x2) + ' ' + Math.round(y2);
      return '<svg class="fx-arc-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">'
        + '<path class="fx-arc' + (fx.hostile ? ' fx-arc-hostile' : '') + '" pathLength="100" d="' + d + '"/>'
        + '<path class="fx-arc-core" pathLength="100" d="' + d + '"/></svg>'
        + burstAtHtml(fx);
    }
    if (fx.kind === 'burst') return burstAtHtml(fx);
    if (fx.kind === 'burn') {
      const left = Math.round(fx.fromX / 100 * W - 38);
      const top = Math.round(fx.fromY / 100 * H - 53);
      const dx = Math.round((fx.x - fx.fromX) / 100 * W);
      const dy = Math.round((fx.y - fx.fromY) / 100 * H);
      // The card leaves a comet trail of embers along its arc into the
      // furnace; a chain of three or more trails bigger and lands with
      // a full burst in the furnace mouth.
      let trail = '';
      const dots = fx.chain >= 3 ? 9 : 6;
      for (let i = 1; i <= dots; i++) {
        const t = i / (dots + 1);
        const arc = Math.sin(t * Math.PI) * -150;
        trail += '<span class="fx-trail-dot" style="left:'
          + Math.round(left + 38 + dx * t) + 'px;top:'
          + Math.round(top + 53 + dy * t + arc) + 'px;width:'
          + Math.round(6 + t * 12) + 'px;height:' + Math.round(6 + t * 12)
          + 'px;animation-delay:' + (t * 0.45).toFixed(2) + 's"></span>';
      }
      return trail
        + '<div class="fx-burn-card" style="left:' + left + 'px;top:' + top
        + 'px;--dx:' + dx + 'px;--dy:' + dy + 'px"><span class="fx-burn-flame">🔥</span>'
        + '<span class="fx-burn-name">' + esc(fx.label || '') + '</span></div>'
        + burstAtHtml({ x: fx.x, y: fx.y, big: fx.chain >= 3, huge: fx.chain >= 5 },
          ' fx-burst-delay');
    }
    if (fx.kind === 'phase') {
      return '<div class="fx-phase-banner"><span>' + esc(fx.label || '') + '</span></div>';
    }
    if (fx.kind === 'sweep') {
      return '<div class="fx-sweep"><span class="fx-sweep-line" style="top:30%"></span>'
        + '<span class="fx-sweep-line" style="top:47%"></span>'
        + '<span class="fx-sweep-line" style="top:64%"></span>'
        + '<div class="fx-sweep-chip">ENEMY TURN ▶</div></div>';
    }
    return '';
  }).join('');
  return '<div class="fx-layer' + (G.shotMode ? ' fx-frozen' : '') + '">' + items + '</div>';
}
// The counts strip along the bottom edge, read off the data tables so the
// numbers can never drift from the game that is actually in the box.
function countsStripHtml() {
  const bosses = FOE_POOL.filter(f => f.tier === 'boss').length;
  const parts = [
    [CONDUCTORS.length, 'CONDUCTORS'], [CARD_POOL.length, 'CARDS'],
    [FOE_POOL.length, 'FOES'], [RELIC_POOL.length, 'RELICS'],
    [EVENT_POOL.length, 'EVENTS'], [POTION_POOL.length, 'POTIONS'],
    [MAP_FLOORS, 'FLOORS'], [bosses, 'BOSSES'],
  ];
  return '<div class="counts-strip">' + parts.map(p => '<span><b>' + p[0] + '</b> ' + p[1] + '</span>')
    .join('<span class="counts-dot">·</span>') + '</div>';
}
// First battle only: five short beats over the fight, one at a time,
// skippable, remembered between runs. Never in staged screenshots.
function finishTutorial() {
  G.tutorialDone = true;
  try { localStorage.setItem('emberline-tutorial-done', '1'); } catch (e) { /* fine */ }
  render();
}
function nextTutorialStep() {
  G.tutorialStep += 1;
  if (G.tutorialStep >= TUTORIAL_STEPS.length) finishTutorial();
  else render();
}
function tutorialHtml() {
  if (G.tutorialDone || G.shotMode) return '';
  if (!G.run || G.run.kills > 0 || G.run.floor > 1) return '';
  const step = TUTORIAL_STEPS[G.tutorialStep];
  if (!step) return '';
  return '<div class="tutorial" role="dialog" aria-label="Tutorial: ' + esc(step[0]) + '">'
    + '<div class="tutorial-kicker">FIRST RIDE · ' + (G.tutorialStep + 1) + '/' + TUTORIAL_STEPS.length + '</div>'
    + '<b>' + esc(step[0]) + '</b><p>' + esc(step[1]) + '</p>'
    + '<div class="tutorial-actions">'
    + '<button class="ghost-button tutorial-skip" onclick="finishTutorial()">Skip tutorial</button>'
    + '<button class="big-button tutorial-next" onclick="nextTutorialStep()">'
    + (G.tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Got it ▶' : 'Next ▶') + '</button>'
    + '</div></div>';
}
function battleHtml() {
  const c = G.combat;
  // White heat is a weather, not a label: at Ember 6 the whole scene
  // glows from the furnace side, at Ember 10 it is an inferno rim.
  const heat = c.ember >= 10 ? ' scene-inferno' : c.ember >= 6 ? ' scene-whiteheat' : '';
  const shake = (!G.shotMode && G.shakeAt && Date.now() - G.shakeAt < 480)
    ? ' scene-shake-' + G.shakeLevel : '';
  return topBarHtml()
    + '<div class="battle-scene' + heat + shake + '">'
    + '<div class="train-backdrop">' + trainBackdropSvg() + '</div>'
    + (heat ? '<div class="heat-glow"></div>' : '')
    + playerHtml()
    + '<div class="foe-row">' + c.foes.map(foeHtml).join('') + '</div>'
    + '<div class="battle-log" aria-live="polite">' + c.log.map(esc).join('<br>') + '</div>'
    + chainBarHtml()
    + tutorialHtml()
    + floatersHtml()
    + fxHtml()
    + '</div>'
    + '<div class="battle-controls">'
    + '<div class="controls-stack">'
    + '<div class="energy-orb"><div class="energy-num">' + c.energy + '<small>/' + c.maxEnergy + '</small></div><div class="energy-label">ENERGY ⚡</div></div>'
    + '<div class="pile-row"><button class="pile" title="View draw pile" onclick="showPileView(\'draw\')">🂠<b>' + c.drawPile.length + '</b><span>DRAW PILE</span></button>'
    + '<button class="pile" title="View discard pile" onclick="showPileView(\'discard\')">🗑<b>' + c.discard.length + '</b><span>DISCARD</span></button></div>'
    + '</div>'
    + '<button class="burn-button' + (c.burnMode ? ' burn-active' : '') + '"'
    + (c.busy || c.over ? ' disabled' : ' onclick="toggleBurnMode()"') + '>'
    + (c.burnMode ? '🔥 BURN!' : '🔥 +1⚡') + '</button>'
    + handHtml()
    + '<div class="controls-stack">'
    + '<button class="end-turn-button"'
    + (c.busy || c.over ? ' disabled' : ' onclick="endTurn()"')
    + '>' + (c.busy ? '…' : 'END ⏭') + '<small>' + c.turn + '</small></button>'
    + '<div class="pile-row"><button class="pile" title="View burned / exhausted cards" onclick="showPileView(\'exhaust\')">🌫<b>' + c.exhaust.length + '</b><span>BURNED</span></button>'
    + '<button class="pile" title="View your whole deck" onclick="toggleDeckView()">🂠<b>' + G.run.deck.length + '</b><span>DECK</span></button></div>'
    + '</div>'
    + '</div>'
    + countsStripHtml()
    + deckViewHtml();
}
function toggleBurnMode() {
  if (!G.combat || G.combat.busy || G.combat.over) return;
  G.combat.burnMode = !G.combat.burnMode;
  if (G.combat.burnMode) battleLog('The furnace door yawns open. Pick a card to burn.');
  SFX.burn(); render();
}
