// ROLE: card faces and shared chrome for EMBERLINE — paper cards with a cost
// gem, rarity frame, a parametric SVG art medallion (one shared skeleton,
// a data row per motif, a per-card accent so no two of the 380 cards look
// alike) and rules text readable at a glance, drawn SVG icons for all
// 168 relics and 96 potions from the same skeleton, the archetype chain
// system (four suits plus each conductor's own chain, read live off the
// battle so hand cards glow the moment their payoff is armed, the deck
// view charts the build, and reward cards say which chain they fit),
// plus the top bar (HP, gold, deck, relics, potions) on every screen.
'use strict';
// Card art is drawn, not typed: each motif is a row [shape, main, accent]
// and one skeleton renders it with the same thick ink outline as the foes
// and the conductor. A hash of the card id picks the backdrop pattern and
// accent rotation, so cards sharing a motif still read as different cards.
const ART_MOTIFS = {
  shovel: ['shovel', '#8a5a2a', '#ffd76a'], poker: ['poker', '#c24e06', '#ffd76a'],
  spark: ['spark', '#ff9a2a', '#fff3d6'], blade: ['blade', '#e8b93d', '#c24e06'],
  boot: ['boot', '#6e3a1a', '#ffb35c'], rivet: ['rivet', '#8a92c2', '#ffd76a'],
  broom: ['broom', '#c98a3d', '#ff9a2a'], flame: ['flame', '#ff7a2a', '#ffd76a'],
  lantern: ['lantern', '#ffb35c', '#fff3d6'], chain: ['chain', '#5a6a9a', '#ffd76a'],
  whistle: ['whistle', '#e8b93d', '#fff3d6'], gravel: ['coal', '#3a3a4a', '#ff9a2a'],
  furnace: ['furnace', '#c24e06', '#ffd76a'], arc: ['arc', '#ff7a2a', '#fff3d6'],
  piston: ['piston', '#8a92c2', '#ffb35c'], rain: ['rain', '#ff9a2a', '#ffd76a'],
  gauge: ['gauge', '#e8b93d', '#c24e06'], hammer: ['hammer', '#6a6a7a', '#ffb35c'],
  flare: ['flare', '#ff5a3d', '#ffd76a'], hound: ['hound', '#ff7a2a', '#ffd76a'],
  valve: ['valve', '#c23d3d', '#ffd76a'], train: ['train', '#425fa3', '#ffb35c'],
  cannon: ['cannon', '#3a3a4a', '#ff9a2a'], sun: ['sun', '#ffb35c', '#fff3d6'],
  dragon: ['dragon', '#c24e06', '#ffd76a'], clock: ['clock', '#e8b93d', '#425fa3'],
  heart: ['heart', '#ff5a3d', '#ffd76a'], eclipse: ['eclipse', '#2a2a3a', '#ffb35c'],
  plate: ['shield', '#8a92c2', '#ffd76a'], veil: ['veil', '#b8c4e8', '#ff9a2a'],
  coal: ['coal', '#2e2e3e', '#ffb35c'], brace: ['wall', '#9a6a4a', '#ffd76a'],
  patch: ['patch', '#e8d9ae', '#c23d3d'], smoke: ['smoke', '#8a92c2', '#ffb35c'],
  oil: ['oil', '#3d6ea8', '#ffd76a'], sand: ['sand', '#e8c98a', '#c24e06'],
  wall: ['wall', '#7a6a8a', '#ffd76a'], breath: ['wind', '#b8e8d8', '#fff3d6'],
  break: ['extinguisher', '#c23d3d', '#fff3d6'], rhythm: ['drum', '#c24e06', '#ffd76a'],
  mirror: ['mirror', '#b8d8f0', '#ff9a2a'], cloak: ['cloak', '#4a3a6e', '#ffb35c'],
  wind: ['wind', '#d8e8f0', '#ffb35c'], spike: ['spike', '#e8b93d', '#fff3d6'],
  lungs: ['lungs', '#c25a7a', '#ffd9e0'], thorn: ['thorn', '#3d8a4a', '#ff8ba0'],
  ticket: ['ticket', '#f0d9a0', '#c24e06'], saint: ['saint', '#ffd76a', '#fff7e8'],
  stoker: ['stoker', '#425fa3', '#ff9a2a'], crown: ['crown', '#e8b93d', '#c23d3d'],
  name: ['quill', '#f3e9d2', '#c24e06'], key: ['key', '#e8b93d', '#fff3d6'],
  overdrive: ['speed', '#ff5a3d', '#ffd76a'], rebirth: ['phoenix', '#ff7a2a', '#ffd76a'],
  smolder: ['smolder', '#c24e06', '#ffb35c'], brake: ['brake', '#c23d3d', '#fff3d6'],
  signal: ['signal', '#3a3a4a', '#ff5a3d'],
  match: ['match', '#ff7a2a', '#ffd76a'],
  // gen18 motifs: new colourways over the shared skeleton shapes.
  anvil: ['hammer', '#4a4a5e', '#ffd76a'], bellows: ['wind', '#c98a3d', '#fff3d6'],
  sack: ['bucket', '#8a6a3d', '#e84f8a'], map: ['paper', '#f3e9d2', '#3d8a4a'],
  compass: ['compass', '#425fa3', '#ffd76a'], bell: ['bell', '#e8b93d', '#fff3d6'],
  rose: ['rose', '#c23d5e', '#3d8a4a'], eye: ['eye', '#7a4a9e', '#fff3d6'],
  book: ['book', '#6e3a1a', '#ffd76a'], coin: ['coin', '#e8b93d', '#c24e06'],
  feather: ['feather', '#b8c4e8', '#e84f8a'], glove: ['glove', '#c98a5e', '#ffd76a'],
  umbrella: ['umbrella', '#3d6ea8', '#ffd76a'], jar: ['jar', '#7ab8a8', '#fff3d6'],
  seat: ['seat', '#8a3d5e', '#ffd76a'], bucket: ['bucket', '#6a7a8a', '#ff9a2a'],
  cactus: ['cactus', '#3d8a4a', '#ff8ba0'], beads: ['beads', '#c23d3d', '#ffd76a'],
  pin: ['pin', '#8a92c2', '#e84f8a'], orb: ['orb', '#7a4a9e', '#ffd76a'],
  tooth: ['tooth', '#fff7e8', '#c23d3d'], drop: ['drop', '#3d6ea8', '#b8e8ff'],
  bottle: ['bottle', '#3d8a6e', '#ffd76a'], drum: ['drum', '#c24e06', '#f0d9a0'],
  shield: ['shield', '#425fa3', '#ffd76a'], paper: ['paper', '#f3e9d2', '#e84f8a'],
};
const ART_INK = '#20102a';
function artShapeSvg(shape, main, accent) {
  const s = ' stroke="' + ART_INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const flame = (cx, cy, r, fill) => '<path d="M' + cx + ' ' + (cy - r)
    + ' q' + (r * 0.72) + ' ' + (r * 0.8) + ' 0 ' + (r * 1.7)
    + ' q' + (-r * 0.72) + ' ' + (-r * 0.9) + ' 0 ' + (-r * 1.7) + 'Z" fill="' + fill + '"' + s + '/>';
  switch (shape) {
    case 'flame': return flame(60, 34, 30, main) + flame(60, 44, 17, accent);
    case 'smolder': return '<ellipse cx="60" cy="62" rx="34" ry="13" fill="#2e2e3e"' + s + '/>'
      + flame(44, 40, 15, main) + flame(62, 34, 19, accent) + flame(78, 42, 13, main);
    case 'arc': return '<path d="M18 66 Q60 6 104 62" fill="none" stroke="' + main
      + '" stroke-width="11" stroke-linecap="round"/><path d="M18 66 Q60 6 104 62" fill="none" stroke="'
      + accent + '" stroke-width="4" stroke-linecap="round"/>'
      + '<path d="M64 14 L50 40 L63 40 L48 64 L82 34 L68 34Z" fill="' + accent + '"' + s + '/>';
    case 'blade': return '<path d="M34 66 L84 14 q10 16 -6 34 L48 72Z" fill="#dfe6f2"' + s + '/>'
      + '<path d="M30 58 L48 76" stroke="' + main + '" stroke-width="9" stroke-linecap="round"/>'
      + flame(88, 58, 11, accent);
    case 'shovel': return '<path d="M44 12 L74 46" stroke="#8a5a2a" stroke-width="9" stroke-linecap="round"/>'
      + '<path d="M66 40 q26 4 24 26 q-20 8 -32 -8Z" fill="#8a92c2"' + s + '/>'
      + '<circle cx="80" cy="52" r="8" fill="#2e2e3e"' + s + '/>' + flame(80, 44, 9, accent);
    case 'poker': return '<path d="M26 68 L88 16" stroke="#6a6a7a" stroke-width="8" stroke-linecap="round"/>'
      + flame(92, 14, 14, main) + flame(92, 18, 8, accent)
      + '<path d="M18 60 L34 76" stroke="#8a5a2a" stroke-width="9" stroke-linecap="round"/>';
    case 'spark': return '<path d="M60 8 L68 34 L96 28 L74 46 L92 66 L64 54 L56 76 L50 52 L24 62 L42 44 L20 30 L48 34Z" fill="'
      + main + '"' + s + '/><circle cx="60" cy="42" r="9" fill="' + accent + '"' + s + '/>';
    case 'boot': return '<path d="M42 10 h24 v34 l30 12 q10 4 6 14 H40Z" fill="' + main + '"' + s + '/>'
      + '<rect x="38" y="66" width="66" height="9" rx="4" fill="#2e1c10"' + s + '/>'
      + '<path d="M46 22 h16 M46 32 h16" stroke="' + accent + '" stroke-width="5" stroke-linecap="round"/>';
    case 'rivet': return '<circle cx="60" cy="40" r="27" fill="' + main + '"' + s + '/>'
      + '<circle cx="60" cy="40" r="12" fill="' + accent + '"' + s + '/>'
      + '<path d="M60 13 v10 M60 57 v10 M33 40 h10 M77 40 h10" stroke="' + ART_INK + '" stroke-width="6" stroke-linecap="round"/>';
    case 'broom': return '<path d="M78 8 L54 44" stroke="#8a5a2a" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M54 42 L24 74 M54 42 L44 76 M54 42 L64 74 M54 42 L82 66" stroke="' + main
      + '" stroke-width="7" stroke-linecap="round"/>' + flame(30, 62, 9, accent);
    case 'lantern': return '<rect x="40" y="16" width="40" height="52" rx="12" fill="' + accent + '"' + s + '/>'
      + '<path d="M36 16 h48 M36 68 h48" stroke="' + ART_INK + '" stroke-width="7" stroke-linecap="round"/>'
      + flame(60, 36, 16, main) + '<path d="M48 8 q12 -8 24 0" fill="none" stroke="' + ART_INK + '" stroke-width="5"/>';
    case 'chain': return '<circle cx="42" cy="34" r="17" fill="none" stroke="' + main + '" stroke-width="9"/>'
      + '<circle cx="74" cy="50" r="17" fill="none" stroke="' + accent + '" stroke-width="9"/>'
      + '<circle cx="42" cy="34" r="17" fill="none" stroke="' + ART_INK + '" stroke-width="2.5"/>'
      + '<circle cx="74" cy="50" r="17" fill="none" stroke="' + ART_INK + '" stroke-width="2.5"/>';
    case 'whistle': return '<rect x="34" y="26" width="15" height="44" rx="5" fill="' + main + '"' + s + '/>'
      + '<rect x="54" y="16" width="15" height="54" rx="5" fill="' + main + '"' + s + '/>'
      + '<rect x="74" y="30" width="15" height="40" rx="5" fill="' + main + '"' + s + '/>'
      + '<rect x="28" y="68" width="68" height="9" rx="4" fill="#6a6a7a"' + s + '/>'
      + '<path d="M41 18 q-6 -10 2 -14 M61 8 q-6 -8 2 -12 M81 22 q-6 -10 2 -14" fill="none" stroke="'
      + accent + '" stroke-width="5" stroke-linecap="round"/>';
    case 'coal': return '<path d="M28 62 L40 32 L66 22 L92 40 L96 64Z" fill="' + main + '"' + s + '/>'
      + '<path d="M40 32 L60 48 L92 40 M60 48 L66 64" fill="none" stroke="#5a5a72" stroke-width="4"/>'
      + flame(62, 30, 11, accent);
    case 'furnace': return '<rect x="30" y="14" width="60" height="58" rx="10" fill="#4a3a5e"' + s + '/>'
      + '<path d="M42 72 v-26 a18 18 0 0 1 36 0 v26Z" fill="#2a1503"' + s + '/>'
      + flame(60, 42, 17, main) + flame(60, 50, 10, accent)
      + '<path d="M38 14 v-6 M60 14 v-6 M82 14 v-6" stroke="' + ART_INK + '" stroke-width="6" stroke-linecap="round"/>';
    case 'piston': return '<rect x="26" y="22" width="52" height="36" rx="8" fill="' + main + '"' + s + '/>'
      + '<rect x="74" y="34" width="34" height="12" fill="' + accent + '"' + s + '/>'
      + '<circle cx="104" cy="40" r="11" fill="#6a6a7a"' + s + '/>'
      + '<path d="M38 22 v36 M54 22 v36" stroke="' + ART_INK + '" stroke-width="4"/>';
    case 'rain': return '<ellipse cx="60" cy="24" rx="38" ry="16" fill="#5a6a9a"' + s + '/>'
      + [36, 54, 72, 88].map(x => flame(x, 44 + (x % 3) * 4, 10, main)).join('');
    case 'gauge': return '<circle cx="60" cy="42" r="30" fill="#f3e9d2"' + s + '/>'
      + '<path d="M38 54 A26 26 0 0 1 82 54" fill="none" stroke="' + main + '" stroke-width="6"/>'
      + '<path d="M60 42 L78 26" stroke="' + accent + '" stroke-width="6" stroke-linecap="round"/>'
      + '<circle cx="60" cy="42" r="6" fill="' + ART_INK + '"/>';
    case 'hammer': return '<rect x="28" y="14" width="52" height="26" rx="6" fill="' + main + '"' + s + '/>'
      + '<path d="M54 38 L72 74" stroke="#8a5a2a" stroke-width="10" stroke-linecap="round"/>'
      + '<path d="M84 48 l8 -8 M90 60 h12" stroke="' + accent + '" stroke-width="5" stroke-linecap="round"/>';
    case 'flare': return '<path d="M60 74 L60 34" stroke="#6a6a7a" stroke-width="7" stroke-linecap="round"/>'
      + '<path d="M60 6 L66 22 L84 14 L70 28 L88 34 L68 38 L76 54 L60 42 L44 54 L52 38 L32 34 L50 28 L36 14 L54 22Z" fill="'
      + main + '"' + s + '/><circle cx="60" cy="30" r="8" fill="' + accent + '"' + s + '/>';
    case 'hound': return '<path d="M24 58 q-6 -26 18 -30 l10 -16 q4 12 14 14 q22 0 26 18 l12 8 -14 6 q2 12 -8 14 H44 q-16 0 -20 -14Z" fill="'
      + main + '"' + s + '/><circle cx="82" cy="40" r="5" fill="' + accent + '"/>'
      + flame(34, 30, 11, accent) + '<path d="M40 72 v6 M76 72 v6" stroke="' + ART_INK + '" stroke-width="7" stroke-linecap="round"/>';
    case 'valve': return '<circle cx="60" cy="40" r="24" fill="none" stroke="' + main + '" stroke-width="10"/>'
      + '<path d="M60 16 v48 M36 40 h48 M43 23 l34 34 M77 23 L43 57" stroke="' + main + '" stroke-width="7"/>'
      + '<circle cx="60" cy="40" r="8" fill="' + accent + '"' + s + '/>'
      + '<path d="M60 64 v10" stroke="#6a6a7a" stroke-width="9"/>';
    case 'train': return '<rect x="18" y="34" width="58" height="30" rx="14" fill="' + main + '"' + s + '/>'
      + '<rect x="76" y="24" width="30" height="40" rx="6" fill="' + main + '"' + s + '/>'
      + '<rect x="83" y="31" width="17" height="16" fill="' + accent + '"' + s + '/>'
      + '<rect x="30" y="14" width="13" height="22" fill="#2e2e3e"' + s + '/>'
      + '<circle cx="36" cy="40" r="9" fill="' + accent + '"' + s + '/>'
      + '<circle cx="38" cy="68" r="10" fill="#2e2e3e"' + s + '/><circle cx="88" cy="68" r="10" fill="#2e2e3e"' + s + '/>'
      + '<path d="M14 78 h94" stroke="#8a92c2" stroke-width="5" stroke-linecap="round"/>';
    case 'cannon': return '<path d="M24 58 L84 26 l10 16 L40 70Z" fill="' + main + '"' + s + '/>'
      + '<circle cx="42" cy="66" r="13" fill="#6a6a7a"' + s + '/>'
      + flame(98, 24, 13, accent) + '<circle cx="88" cy="62" r="10" fill="#2e2e3e"' + s + '/>';
    case 'sun': return '<circle cx="60" cy="40" r="21" fill="' + main + '"' + s + '/>'
      + [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
          const r = a * Math.PI / 180;
          return '<path d="M' + Math.round(60 + Math.cos(r) * 27) + ' ' + Math.round(40 + Math.sin(r) * 27)
            + ' L' + Math.round(60 + Math.cos(r) * 38) + ' ' + Math.round(40 + Math.sin(r) * 38)
            + '" stroke="' + accent + '" stroke-width="6" stroke-linecap="round"/>';
        }).join('') + '<circle cx="60" cy="40" r="10" fill="' + accent + '"/>';
    case 'eclipse': return '<circle cx="60" cy="40" r="24" fill="' + main + '"' + s + '/>'
      + '<circle cx="60" cy="40" r="31" fill="none" stroke="' + accent + '" stroke-width="5" stroke-dasharray="7 6"/>'
      + flame(60, 30, 12, accent);
    case 'dragon': return '<path d="M14 66 q26 -6 34 -26 q6 -16 24 -18 l14 -12 q2 12 12 14 l16 4 -14 10 q4 18 -12 26 q-34 16 -74 2Z" fill="'
      + main + '"' + s + '/>'
      + '<path d="M52 36 q-22 -28 -44 -26 q16 14 14 32 q14 -10 30 -6Z" fill="' + accent + '"' + s + '/>'
      + '<path d="M84 12 l-4 -8 M94 16 l2 -9" stroke="' + accent + '" stroke-width="5" stroke-linecap="round"/>'
      + '<circle cx="94" cy="26" r="4.5" fill="#fff3d6"/>' + flame(112, 34, 10, accent)
      + '<path d="M34 62 q10 6 22 2 M58 66 q12 4 24 -2" fill="none" stroke="' + accent + '" stroke-width="4"/>';
    case 'clock': return '<circle cx="60" cy="42" r="31" fill="#f3e9d2"' + s + '/>'
      + '<path d="M60 42 V24 M60 42 L74 50" stroke="' + ART_INK + '" stroke-width="6" stroke-linecap="round"/>'
      + '<path d="M34 16 q-10 -10 -18 -2 M86 16 q10 -10 18 -2" fill="none" stroke="' + main + '" stroke-width="7" stroke-linecap="round"/>'
      + '<circle cx="60" cy="42" r="5" fill="' + accent + '"/>';
    case 'heart': return '<path d="M60 72 C28 50 26 22 46 16 q14 -4 14 10 q0 -14 14 -10 q20 6 14 26 q-6 16 -28 30Z" fill="'
      + main + '"' + s + '/>' + flame(60, 34, 13, accent);
    case 'shield': return '<path d="M60 8 L94 20 v24 q0 26 -34 36 Q26 70 26 44 V20Z" fill="' + main + '"' + s + '/>'
      + '<path d="M60 18 L84 27 v17 q0 18 -24 26 Q36 62 36 44 V27Z" fill="' + accent + '" opacity="0.85"/>'
      + '<path d="M60 18 v52" stroke="' + ART_INK + '" stroke-width="4"/>';
    case 'veil': return '<path d="M26 70 q4 -44 34 -52 q30 8 34 52 q-12 -8 -22 0 q-12 -8 -24 0 q-10 -8 -22 0Z" fill="'
      + main + '" opacity="0.9"' + s + '/><circle cx="48" cy="40" r="4.5" fill="' + ART_INK + '"/>'
      + '<circle cx="72" cy="40" r="4.5" fill="' + ART_INK + '"/>' + flame(60, 58, 8, accent);
    case 'wall': return '<rect x="22" y="24" width="76" height="48" rx="5" fill="' + main + '"' + s + '/>'
      + '<path d="M22 40 h76 M22 56 h76 M44 24 v16 M76 24 v16 M60 40 v16 M38 56 v16 M82 56 v16" stroke="'
      + ART_INK + '" stroke-width="4"/>' + flame(60, 14, 9, accent);
    case 'patch': return '<rect x="28" y="30" width="64" height="26" rx="13" transform="rotate(-18 60 43)" fill="'
      + main + '"' + s + '/><rect x="48" y="34" width="24" height="18" rx="4" transform="rotate(-18 60 43)" fill="'
      + accent + '"' + s + '/>';
    case 'smoke': return '<path d="M38 70 q-16 -14 -4 -28 q-8 -18 10 -24 q4 -12 20 -8 q16 -6 22 8 q16 6 8 20 q10 14 -4 24 q-26 12 -52 8Z" fill="'
      + main + '" opacity="0.92"' + s + '/>' + flame(60, 52, 12, accent);
    case 'oil': return '<path d="M50 14 h20 l4 14 q16 8 16 24 a30 24 0 0 1 -60 0 q0 -16 16 -24Z" fill="' + main + '"' + s + '/>'
      + '<path d="M60 38 q12 14 0 24 q-12 -10 0 -24" fill="' + accent + '"' + s + '/>';
    case 'sand': return '<path d="M40 10 h40 M40 72 h40 M46 10 q0 20 14 26 q14 -6 14 -26 M46 72 q0 -20 14 -26 q14 6 14 26" fill="none" stroke="'
      + ART_INK + '" stroke-width="6" stroke-linecap="round"/>'
      + '<path d="M50 24 h20 l-10 12Z" fill="' + main + '"/><path d="M48 66 q12 -12 24 0Z" fill="' + accent + '"/>';
    case 'wind': return '<path d="M16 30 h52 q16 0 12 -13 q-3 -11 -16 -8 M10 48 h70 q16 0 12 13 q-3 11 -16 8 M22 64 h34" fill="none" stroke="'
      + main + '" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M88 22 l6 10 l-12 2Z" fill="' + accent + '"' + s + '/>';
    case 'extinguisher': return '<rect x="44" y="28" width="34" height="46" rx="12" fill="' + main + '"' + s + '/>'
      + '<path d="M61 28 v-10 M61 18 q22 -8 30 8" fill="none" stroke="' + ART_INK + '" stroke-width="6" stroke-linecap="round"/>'
      + '<rect x="52" y="44" width="18" height="18" fill="' + accent + '"' + s + '/>' + flame(61, 50, 7, '#ff7a2a');
    case 'drum': return '<ellipse cx="60" cy="28" rx="36" ry="13" fill="' + accent + '"' + s + '/>'
      + '<path d="M24 28 v34 q36 16 72 0 V28" fill="' + main + '"' + s + '/>'
      + '<path d="M30 14 L52 30 M92 10 L70 30" stroke="#8a5a2a" stroke-width="7" stroke-linecap="round"/>'
      + '<circle cx="28" cy="12" r="6" fill="' + accent + '"' + s + '/><circle cx="94" cy="8" r="6" fill="' + accent + '"' + s + '/>';
    case 'mirror': return '<ellipse cx="60" cy="38" rx="27" ry="31" fill="' + main + '"' + s + '/>'
      + '<path d="M44 54 L72 20 M54 62 L82 30" stroke="#fff7e8" stroke-width="7" stroke-linecap="round" opacity="0.85"/>'
      + '<path d="M60 69 v9" stroke="' + ART_INK + '" stroke-width="8" stroke-linecap="round"/>'
      + flame(88, 62, 9, accent);
    case 'cloak': return '<path d="M60 10 q30 8 34 62 q-34 -12 -68 0 q4 -54 34 -62Z" fill="' + main + '"' + s + '/>'
      + '<path d="M44 30 q16 -12 32 0 q-4 16 -16 16 q-12 0 -16 -16Z" fill="#1c1428"' + s + '/>'
      + '<circle cx="52" cy="38" r="3.5" fill="' + accent + '"/><circle cx="68" cy="38" r="3.5" fill="' + accent + '"/>';
    case 'spike': return '<path d="M60 6 L72 52 h-24Z" fill="' + main + '"' + s + '/>'
      + '<rect x="34" y="52" width="52" height="12" rx="4" fill="#8a5a2a"' + s + '/>'
      + '<path d="M24 76 h72" stroke="#8a92c2" stroke-width="6" stroke-linecap="round"/>';
    case 'lungs': return '<path d="M58 12 v22 M58 34 q-26 -8 -30 18 q-3 22 16 22 q14 0 14 -18Z M62 34 q26 -8 30 18 q3 22 -16 22 q-14 0 -14 -18Z" fill="'
      + main + '"' + s + '/><path d="M58 12 h10" stroke="' + ART_INK + '" stroke-width="7" stroke-linecap="round"/>'
      + flame(60, 58, 8, accent);
    case 'thorn': return '<path d="M60 76 q-4 -34 6 -58" fill="none" stroke="' + main + '" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M58 52 l-20 -8 l14 18 M62 36 l20 -10 l-12 20 M64 20 l16 -12 l-6 20" fill="' + main + '"' + s + '/>'
      + '<circle cx="68" cy="14" r="10" fill="' + accent + '"' + s + '/>';
    case 'ticket': return '<path d="M18 28 h84 v14 a10 10 0 0 0 0 20 v14 H18 V62 a10 10 0 0 0 0 -20Z" fill="' + main + '"' + s + '/>'
      + '<path d="M76 30 v44" stroke="' + accent + '" stroke-width="4" stroke-dasharray="6 6"/>'
      + flame(46, 44, 12, accent);
    case 'saint': return '<circle cx="60" cy="20" r="15" fill="none" stroke="' + main + '" stroke-width="7"/>'
      + '<path d="M38 76 q4 -34 22 -38 q18 4 22 38Z" fill="#f3e9d2"' + s + '/>'
      + '<circle cx="60" cy="44" r="11" fill="#f0c8a0"' + s + '/>' + flame(60, 62, 9, '#ff7a2a');
    case 'stoker': return '<path d="M34 30 q26 -18 52 0 l4 10 H30Z" fill="' + main + '"' + s + '/>'
      + '<circle cx="60" cy="52" r="17" fill="#f0c8a0"' + s + '/>'
      + '<path d="M42 62 q18 12 36 0 l4 14 H38Z" fill="#ff7a2a"' + s + '/>'
      + '<path d="M86 76 L102 44" stroke="#8a5a2a" stroke-width="7" stroke-linecap="round"/>' + flame(104, 38, 9, accent);
    case 'crown': return '<path d="M24 64 L18 28 L44 46 L60 16 L76 46 L102 28 L96 64Z" fill="' + main + '"' + s + '/>'
      + '<rect x="24" y="62" width="72" height="12" rx="4" fill="' + main + '"' + s + '/>'
      + '<circle cx="60" cy="52" r="7" fill="' + accent + '"' + s + '/>';
    case 'quill': return '<path d="M92 8 q6 44 -34 62 l-24 6 8 -22 q14 -40 50 -46Z" fill="' + main + '"' + s + '/>'
      + '<path d="M88 14 Q62 44 38 70" fill="none" stroke="' + accent + '" stroke-width="4"/>'
      + '<path d="M22 78 q30 -8 62 0" fill="none" stroke="' + accent + '" stroke-width="5" stroke-linecap="round"/>';
    case 'key': return '<circle cx="40" cy="34" r="19" fill="none" stroke="' + main + '" stroke-width="10"/>'
      + '<path d="M54 48 L96 74 M82 62 l10 -12 M94 70 l8 -10" stroke="' + main + '" stroke-width="10" stroke-linecap="round"/>';
    case 'speed': return '<path d="M14 26 h44 M8 42 h56 M18 58 h40" stroke="' + accent + '" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M66 18 L96 40 L66 62 L76 40Z" fill="' + main + '"' + s + '/>';
    case 'phoenix': return '<path d="M60 70 q-30 -6 -36 -36 q16 8 24 2 q-6 -18 12 -28 q18 10 12 28 q8 6 24 -2 q-6 30 -36 36Z" fill="'
      + main + '"' + s + '/>' + flame(60, 40, 14, accent)
      + '<path d="M44 72 q16 8 32 0" fill="none" stroke="' + accent + '" stroke-width="6" stroke-linecap="round"/>';
    case 'brake': return '<circle cx="60" cy="40" r="30" fill="' + main + '"' + s + '/>'
      + '<path d="M38 40 h44" stroke="' + accent + '" stroke-width="12" stroke-linecap="round"/>'
      + '<path d="M60 70 v8 M34 78 h52" stroke="#6a6a7a" stroke-width="7" stroke-linecap="round"/>';
    case 'signal': return '<rect x="48" y="8" width="26" height="52" rx="9" fill="' + main + '"' + s + '/>'
      + '<circle cx="61" cy="22" r="8" fill="#ff5a3d"' + s + '/><circle cx="61" cy="40" r="8" fill="#ffd76a"' + s + '/>'
      + '<circle cx="61" cy="56" r="8" fill="#6fbf4a"' + s + '/>'
      + '<path d="M61 60 v16 M40 78 h42" stroke="#6a6a7a" stroke-width="7" stroke-linecap="round"/>';
    // Relic and potion shapes share this skeleton, so every icon in the
    // game is drawn in one hand — no emoji anywhere on screen.
    case 'bottle': return '<path d="M52 8 h16 v14 q18 8 18 26 a26 22 0 0 1 -52 0 q0 -18 18 -26Z" fill="'
      + main + '" opacity="0.92"' + s + '/><rect x="50" y="4" width="20" height="9" rx="3" fill="#8a5a2a"' + s + '/>'
      + '<path d="M38 52 q22 -12 44 0 q-2 18 -22 18 q-20 0 -22 -18Z" fill="' + accent + '"/>'
      + '<circle cx="52" cy="58" r="4" fill="#fff7e8"/><circle cx="68" cy="62" r="3" fill="#fff7e8"/>';
    case 'compass': return '<circle cx="60" cy="42" r="31" fill="#f3e9d2"' + s + '/>'
      + '<path d="M60 16 L68 42 L60 68 L52 42Z" fill="' + main + '"/><path d="M34 42 L60 34 L86 42 L60 50Z" fill="' + accent + '"/>'
      + '<circle cx="60" cy="42" r="6" fill="' + ART_INK + '"/><path d="M60 6 v6" stroke="' + ART_INK + '" stroke-width="6" stroke-linecap="round"/>';
    case 'bell': return '<path d="M60 10 q26 6 26 34 l8 18 H26 l8 -18 q0 -28 26 -34Z" fill="' + main + '"' + s + '/>'
      + '<circle cx="60" cy="70" r="8" fill="' + accent + '"' + s + '/>'
      + '<path d="M42 30 q-6 14 -2 26 M78 30 q6 14 2 26" fill="none" stroke="#fff7e8" stroke-width="5" stroke-linecap="round"/>';
    case 'tooth': return '<path d="M38 14 q22 -10 44 0 q14 10 8 30 l-8 30 q-8 4 -12 -8 l-4 -16 q-6 -8 -12 0 l-4 16 q-4 12 -12 8 l-8 -30 q-6 -20 8 -30Z" fill="'
      + main + '"' + s + '/>' + flame(60, 30, 10, accent);
    case 'glove': return '<path d="M44 76 V34 q0 -10 9 -10 q8 0 8 9 V22 q0 -9 8 -9 q8 0 8 9 v6 q0 -8 8 -7 q8 1 7 11 l-3 24 q-2 20 -22 20Z" fill="'
      + main + '"' + s + '/><rect x="42" y="66" width="38" height="12" rx="5" fill="' + accent + '"' + s + '/>'
      + flame(62, 48, 9, '#ff7a2a');
    case 'feather': return '<path d="M86 6 Q40 16 34 62 L28 78 L44 70 Q88 62 86 6Z" fill="' + main + '"' + s + '/>'
      + '<path d="M82 12 Q56 40 36 70" fill="none" stroke="' + accent + '" stroke-width="5"/>'
      + '<path d="M66 30 l14 -4 M56 44 l16 -2 M46 58 l15 0" stroke="' + accent + '" stroke-width="4" stroke-linecap="round"/>';
    case 'coin': return '<circle cx="60" cy="40" r="30" fill="' + main + '"' + s + '/>'
      + '<circle cx="60" cy="40" r="21" fill="none" stroke="' + accent + '" stroke-width="4" stroke-dasharray="5 5"/>'
      + flame(60, 30, 13, accent);
    case 'umbrella': return '<path d="M16 48 Q24 12 60 10 Q96 12 104 48 Q92 38 82 48 Q72 38 60 48 Q48 38 38 48 Q28 38 16 48Z" fill="'
      + main + '"' + s + '/><path d="M60 44 v22 q0 12 -14 10" fill="none" stroke="' + ART_INK + '" stroke-width="7" stroke-linecap="round"/>'
      + '<path d="M60 12 v32 M36 22 q8 12 8 24 M84 22 q-8 12 -8 24" fill="none" stroke="' + accent + '" stroke-width="4"/>';
    case 'jar': return '<path d="M42 22 h36 l6 12 v34 a10 10 0 0 1 -10 10 H46 a10 10 0 0 1 -10 -10 V34Z" fill="'
      + main + '" opacity="0.85"' + s + '/><rect x="38" y="12" width="44" height="12" rx="5" fill="#8a5a2a"' + s + '/>'
      + flame(60, 42, 13, accent) + '<circle cx="48" cy="64" r="4" fill="#fff7e8"/><circle cx="72" cy="66" r="3" fill="#fff7e8"/>';
    case 'match': return '<path d="M34 76 L78 26" stroke="#e8c98a" stroke-width="9" stroke-linecap="round"/>'
      + flame(84, 14, 17, main) + flame(84, 22, 10, accent)
      + '<circle cx="80" cy="28" r="7" fill="#c23d3d"' + s + '/>';
    case 'seat': return '<path d="M34 12 q-6 34 4 44 h44 q10 -10 4 -44 q-26 -10 -52 0Z" fill="' + main + '"' + s + '/>'
      + '<rect x="30" y="54" width="60" height="16" rx="8" fill="' + accent + '"' + s + '/>'
      + '<path d="M40 70 v8 M80 70 v8" stroke="' + ART_INK + '" stroke-width="7" stroke-linecap="round"/>';
    case 'book': return '<path d="M60 18 Q44 8 26 14 V68 Q44 62 60 72 Q76 62 94 68 V14 Q76 8 60 18Z" fill="'
      + main + '"' + s + '/><path d="M60 18 v54" stroke="' + ART_INK + '" stroke-width="4"/>'
      + '<path d="M34 28 q12 -4 20 2 M34 42 q12 -4 20 2 M66 30 q12 -6 20 -2 M66 44 q12 -6 20 -2" fill="none" stroke="'
      + accent + '" stroke-width="4" stroke-linecap="round"/>';
    case 'orb': return '<circle cx="60" cy="38" r="27" fill="' + main + '" opacity="0.9"' + s + '/>'
      + '<path d="M42 52 Q56 24 78 30 Q64 44 70 58 Q54 62 42 52Z" fill="' + accent + '" opacity="0.8"/>'
      + '<path d="M38 72 h44 l-6 8 H44Z" fill="#8a5a2a"' + s + '/>';
    case 'bucket': return '<path d="M30 30 h60 l-7 44 a8 8 0 0 1 -8 7 H45 a8 8 0 0 1 -8 -7Z" fill="' + main + '"' + s + '/>'
      + '<path d="M32 30 Q60 2 88 30" fill="none" stroke="' + ART_INK + '" stroke-width="6"/>'
      + '<circle cx="48" cy="34" r="9" fill="#2e2e3e"' + s + '/><circle cx="68" cy="32" r="10" fill="#2e2e3e"' + s + '/>'
      + flame(58, 22, 9, accent);
    case 'cactus': return '<path d="M54 78 V24 q0 -12 12 -12 q12 0 12 12 v54Z" fill="' + main + '"' + s + '/>'
      + '<path d="M54 44 H40 q-10 0 -10 -12 V24 M78 52 h12 q10 0 10 -12 V30" fill="none" stroke="' + main + '" stroke-width="13" stroke-linecap="round"/>'
      + '<circle cx="66" cy="14" r="8" fill="' + accent + '"' + s + '/>';
    case 'beads': return [0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => {
        const r = a * Math.PI / 180;
        return '<circle cx="' + Math.round(60 + Math.cos(r) * 27) + '" cy="' + Math.round(40 + Math.sin(r) * 27)
          + '" r="8" fill="' + main + '"' + s + '/>';
      }).join('') + flame(60, 32, 11, accent);
    case 'pin': return '<circle cx="52" cy="30" r="20" fill="' + main + '"' + s + '/>'
      + '<path d="M64 44 L96 76" stroke="#dfe6f2" stroke-width="7" stroke-linecap="round"/>'
      + '<circle cx="52" cy="30" r="8" fill="' + accent + '"/>';
    case 'paper': return '<path d="M34 8 h38 l16 16 v48 H34Z" fill="' + main + '"' + s + '/>'
      + '<path d="M72 8 v16 h16" fill="' + accent + '"' + s + '/>'
      + '<path d="M44 38 h32 M44 50 h32 M44 62 h20" stroke="' + accent + '" stroke-width="5" stroke-linecap="round"/>';
    case 'rose': return '<circle cx="60" cy="30" r="19" fill="' + main + '"' + s + '/>'
      + '<path d="M48 30 q12 -14 24 0 q-12 12 -24 0 M54 22 q6 8 12 0" fill="none" stroke="' + accent + '" stroke-width="5"/>'
      + '<path d="M60 49 q-4 16 2 29" fill="none" stroke="#3d8a4a" stroke-width="7" stroke-linecap="round"/>'
      + '<path d="M58 62 l-18 -6 l10 16 M62 56 l18 -8 l-8 18" fill="#3d8a4a"' + s + '/>';
    case 'astrolabe': return '<circle cx="60" cy="40" r="31" fill="none" stroke="' + main + '" stroke-width="7"/>'
      + '<ellipse cx="60" cy="40" rx="31" ry="13" fill="none" stroke="' + accent + '" stroke-width="5" transform="rotate(-24 60 40)"/>'
      + '<ellipse cx="60" cy="40" rx="13" ry="31" fill="none" stroke="' + accent + '" stroke-width="5" transform="rotate(-24 60 40)"/>'
      + '<circle cx="60" cy="40" r="8" fill="' + main + '"' + s + '/>';
    case 'eye': return '<path d="M12 42 Q60 4 108 42 Q60 78 12 42Z" fill="#f3e9d2"' + s + '/>'
      + '<circle cx="60" cy="42" r="17" fill="' + main + '"' + s + '/><circle cx="60" cy="42" r="7" fill="' + ART_INK + '"/>'
      + '<path d="M60 14 v-6 M28 24 l-5 -6 M92 24 l5 -6" stroke="' + accent + '" stroke-width="5" stroke-linecap="round"/>';
    case 'drop': return '<path d="M60 6 Q92 42 92 56 a32 24 0 0 1 -64 0 Q28 42 60 6Z" fill="' + main + '"' + s + '/>'
      + '<path d="M46 56 q2 12 14 14" fill="none" stroke="#fff7e8" stroke-width="6" stroke-linecap="round"/>'
      + flame(60, 44, 10, accent);
    default: return flame(60, 34, 26, main) + flame(60, 44, 15, accent);
  }
}
// Gen25 card-face language: every card wears its archetype as colour.
// Burn is furnace orange, Ember sun gold, Thorns hedge green, draw
// timetable blue, block rivet steel, curse grave violet — read across
// the hand before a single word is read. The archetype is derived from
// the effect rows themselves, so the colour can never lie about the card.
const ARCHETYPES = {
  burn:   { label: 'BURN',   main: '#ff7a2a', deep: '#8a2a04', pale: '#ffe3c2' },
  ember:  { label: 'EMBER',  main: '#ffb35c', deep: '#9a5a06', pale: '#fff0d2' },
  thorns: { label: 'THORNS', main: '#3d8a4a', deep: '#1c4a26', pale: '#dcf2dc' },
  draw:   { label: 'DRAW',   main: '#3d6ea8', deep: '#1c3a5e', pale: '#d8ecff' },
  block:  { label: 'BLOCK',  main: '#8a92c2', deep: '#3a4066', pale: '#e4e8ff' },
  curse:  { label: 'CURSE',  main: '#8a5ac2', deep: '#341a52', pale: '#e8dcff' },
  strike: { label: 'STRIKE', main: '#c23d3d', deep: '#661414', pale: '#ffe0d6' },
};
function cardArchetype(def) {
  if (def.type === 'curse') return 'curse';
  const kinds = new Set();
  for (const row of def.fx.concat(def.upFx)) kinds.add(row[0]);
  const has = (...ks) => ks.some(k => kinds.has(k));
  if (has('burnScale', 'burnRandom', 'emberPerBurn', 'burnGateBlock',
    'burnGateHeal', 'burnGateDraw')) return 'burn';
  if (has('thorns', 'thornsStrike', 'echoThorns')) return 'thorns';
  if (has('spendEmberDmg', 'spendEmberBlock', 'emberDmg', 'emberSmolder',
    'emberBlock', 'emberGateVuln', 'emberGateDraw', 'xEmber')) return 'ember';
  if (has('draw', 'echoDraw', 'comboDraw', 'turnGateDraw', 'xDraw', 'xDrawPlus')
    && !has('dmg', 'dmgAll')) return 'draw';
  if (has('block', 'nextBlock', 'turnBlock', 'blockStrike', 'echoBlock', 'xBlock')
    && !has('dmg', 'dmgAll')) return 'block';
  if (has('ember', 'echoEmber', 'comboEmber', 'emberEcho')) return 'ember';
  if (has('draw', 'echoDraw', 'comboDraw')) return 'draw';
  return 'strike';
}
// Gen29 archetype chains: four suits plus each conductor's signature
// chain, every link named — the card that feeds it, the Power that
// keeps it burning, the relic and potion that plug into the same wire.
// The chain state is read live off the battle (burns this turn, Ember
// held, Thorns up, cards already played), so the bar lights up and
// hand cards glow exactly when their payoff condition is armed.
const CHAINS = {
  burn: { icon: '🔥', label: 'BURN', arch: 'burn',
    feed: 'burn any card', power: 'Ash Ledger · Furnace Choir',
    gear: 'Stoker\'s Glove · Quiet Coal · Ember Potion' },
  ember: { icon: '☀', label: 'EMBER', arch: 'ember',
    feed: 'stoke Ember to 3+', power: 'Burning Heart · Ember Tithe',
    gear: 'Coal Heart · Furnace Valve · Sun Potion' },
  thorns: { icon: '🌹', label: 'THORNS', arch: 'thorns',
    feed: 'raise Thorns to 4+', power: 'Iron Garden · Widow\'s Garden',
    gear: 'Thorn Ticket · Thorn Crown · Briar Potion' },
  draw: { icon: '🃏', label: 'DRAW', arch: 'draw',
    feed: 'play cards: Echo at 1, Combo at 2', power: 'Conductor\'s Promise',
    gear: 'Signal Bell · Glass Conductor · Timetable Potion' },
  ash: { icon: '🚂', label: 'ASH OATH', arch: 'burn',
    feed: 'first burn each turn', power: 'Furnace Oath · Evercoal',
    gear: 'Last Match · Burner\'s Mark · Ash Potion' },
  mara: { icon: '✉', label: 'NIGHT MAIL', arch: 'thorns',
    feed: 'Echo after any card', power: 'Magenta Scarf · Postmistress',
    gear: 'Mail Sack · Thorn Ticket · Letter Potion' },
  wren: { icon: '🚦', label: 'SIGNAL TOWER', arch: 'block',
    feed: 'hold 8+ Block', power: 'Signal Tower Rite · Iron Lungs',
    gear: 'Signal Bell · Iron Potion' },
  ivo: { icon: '🔮', label: 'GLASS FURNACE', arch: 'draw',
    feed: 'first burn each turn draws', power: 'Glass Furnace Rite',
    gear: 'Glass Conductor · Stoker\'s Glove' },
};
const CHAIN_FX = {
  burn: ['burnScale', 'burnRandom', 'emberPerBurn', 'burnGateBlock',
    'burnGateHeal', 'burnGateDraw'],
  ember: ['ember', 'emberDmg', 'emberBlock', 'emberEcho', 'emberSmolder',
    'spendEmberDmg', 'spendEmberBlock', 'emberGateVuln', 'emberGateDraw',
    'xEmber', 'echoEmber', 'comboEmber'],
  thorns: ['thorns', 'thornsStrike', 'echoThorns'],
  draw: ['draw', 'echoDraw', 'comboDraw', 'turnGateDraw', 'xDraw',
    'xDrawPlus', 'comboEnergy', 'echoEnergy', 'comboDmg', 'comboBlock'],
};
// Which chain each persistent Power keeps burning, by power id — the
// engine trigger table in engine-combat.js is the other half of this.
const POWER_CHAIN = {
  ash_ledger: 'burn', furnace_choir: 'burn', second_furnace: 'burn',
  coal_psalm: 'burn', smolder_choir: 'burn', bellows_rite: 'burn',
  ash_tithe: 'burn', furnace_saint: 'burn', kiln_breath: 'burn',
  burning_heart: 'ember', ashen_crown: 'ember', perpetual_stoker: 'ember',
  dawn_chorus: 'ember', ember_tithe: 'ember', living_locomotive: 'ember',
  iron_garden: 'thorns', thorn_coat: 'thorns', widows_garden: 'thorns',
  briar_boiler: 'thorns', thorn_choir: 'thorns', iron_promise: 'thorns',
  conductors_promise: 'draw', departure_board: 'draw',
  platform_lamp: 'draw', signal_choir: 'draw', night_sorting: 'draw',
  furnace_oath: 'ash', evercoal: 'ash',
  magenta_scarf: 'mara', postmistress: 'mara',
  signal_tower_rite: 'wren',
  glass_furnace_rite: 'ivo',
};
function cardChainIds(def) {
  const kinds = new Set();
  for (const row of def.fx.concat(def.upFx)) {
    kinds.add(row[0]);
    if (row[0] === 'power' && POWER_CHAIN[row[1]]) kinds.add('chain:' + POWER_CHAIN[row[1]]);
  }
  const ids = Object.keys(CHAIN_FX).filter(id =>
    CHAIN_FX[id].some(k => kinds.has(k)) || kinds.has('chain:' + id));
  for (const own of ['ash', 'mara', 'wren', 'ivo']) {
    if (kinds.has('chain:' + own) && !ids.includes(own)) ids.push(own);
  }
  if (def.only && !ids.includes(def.only)) ids.push(def.only);
  return ids;
}
// Live chain state for the battle bar: count is the number the chain
// is holding right now, live means payoffs are armed, hot means the
// banner-grade version (burn chain ×2, white heat, combo) is on.
function chainState() {
  const c = G.combat;
  if (!c) return {};
  const own = G.run && CHAINS[G.run.conductor] ? G.run.conductor : 'ash';
  return {
    burn: { count: c.burnsThisTurn, live: c.burnsThisTurn >= 1,
      hot: c.burnsThisTurn >= 2, note: 'burns this turn' },
    ember: { count: c.ember, live: c.ember >= 3, hot: c.ember >= 6,
      note: c.ember >= 6 ? 'WHITE HEAT' : 'Ember held' },
    thorns: { count: c.thorns, live: c.thorns >= 4, hot: c.thorns >= 8,
      note: 'Thorns up' },
    draw: { count: c.cardsPlayed, live: c.cardsPlayed >= 1,
      hot: c.cardsPlayed >= 2,
      note: c.cardsPlayed >= 2 ? 'COMBO live' : 'Echo live' },
    [own]: own === 'ash'
      ? { count: c.burnsThisTurn, live: c.burnsThisTurn >= 1,
          hot: !!(c.powers.furnace_oath || c.powers.evercoal),
          note: 'oath fed' }
      : own === 'wren'
        ? { count: c.block, live: c.block >= 8,
            hot: c.block >= 16 || !!c.powers.signal_tower_rite,
            note: 'road held' }
        : own === 'ivo'
          ? { count: c.burnsThisTurn, live: c.burnsThisTurn >= 1,
              hot: !!c.powers.glass_furnace_rite,
              note: 'prism refracts' }
          : { count: c.cardsPlayed, live: c.cardsPlayed >= 1,
              hot: !!(c.powers.magenta_scarf || c.powers.postmistress),
              note: 'mail answered' },
  };
}
function chainBarHtml() {
  if (!G.combat) return '';
  const state = chainState();
  const own = CHAINS[G.run.conductor] ? G.run.conductor : 'ash';
  const chips = ['burn', 'ember', 'thorns', 'draw', own].map(id => {
    const chain = CHAINS[id];
    const s = state[id];
    const arch = ARCHETYPES[chain.arch];
    return '<span class="chain-chip' + (s.live ? ' chain-live' : '')
      + (s.hot ? ' chain-hot' : '') + '" style="--chain:' + arch.main
      + ';--chain-deep:' + arch.deep + '" title="' + esc(chain.label
      + ' chain — feed: ' + chain.feed + ' · Power: ' + chain.power
      + ' · gear: ' + chain.gear) + '">'
      + chain.icon + ' ' + chain.label.split(' ')[0] + ' <b>×' + s.count + '</b>'
      + (s.live ? '<small>' + esc(s.note) + '</small>' : '') + '</span>';
  }).join('');
  return '<div class="chain-bar" aria-label="Archetype chains">'
    + '<span class="chain-bar-label">CHAINS</span>' + chips + '</div>';
}
// A hand card glows when playing it right now cashes a chain payoff:
// Combo/Echo armed, a burn gate fed, Ember/thorns/block high enough
// for the scaling strike. The badge names the chain it cashes.
function cardPayoffLive(inst) {
  const c = G.combat;
  if (!c || c.burnMode) return null;
  for (const [kind, n] of cardFx(inst)) {
    if (kind.startsWith('combo') && c.cardsPlayed >= 2) return 'draw';
    if (kind.startsWith('echo') && c.cardsPlayed >= 1) return 'draw';
    if ((kind === 'burnScale' || kind.startsWith('burnGate'))
      && c.burnsThisTurn >= 1) return 'burn';
    if ((kind === 'emberGateVuln' || kind === 'emberGateDraw')
      && c.ember >= n) return 'ember';
    if ((kind.startsWith('spendEmber') || kind === 'emberDmg'
      || kind === 'emberSmolder' || kind === 'emberBlock')
      && c.ember >= 3) return 'ember';
    if (kind === 'thornsStrike' && c.thorns >= 4) return 'thorns';
    if (kind === 'blockStrike' && c.block >= 8) return 'thorns';
    if (kind === 'handStrike' && c.hand.length >= 6) return 'draw';
    if (kind.startsWith('turn') && c.turn >= 3) return 'draw';
  }
  return null;
}
// Deck composition: how many cards of each suit, which Powers are in
// the deck, and which relics/potions plug into each chain — the build
// read as a chart instead of a pile of card names.
function gearChainIds(text, fx) {
  const ids = [];
  const kinds = (fx || []).map(row => row[0]);
  for (const id of Object.keys(CHAIN_FX)) {
    if (CHAIN_FX[id].some(k => kinds.includes(k))) ids.push(id);
  }
  const t = (text || '').toLowerCase();
  if (/burn|furnace|coal|ash/.test(t) && !ids.includes('burn')) ids.push('burn');
  if (/ember/.test(t) && !ids.includes('ember')) ids.push('ember');
  if (/thorn/.test(t) && !ids.includes('thorns')) ids.push('thorns');
  if (/draw/.test(t) && !ids.includes('draw')) ids.push('draw');
  return ids;
}
function deckChainCounts() {
  const counts = { burn: 0, ember: 0, thorns: 0, draw: 0,
    block: 0, strike: 0, curse: 0 };
  const powers = { burn: 0, ember: 0, thorns: 0, draw: 0 };
  for (const inst of G.run.deck) {
    const def = cardDef(inst);
    counts[cardArchetype(def)] += 1;
    if (def.type === 'power') {
      for (const id of cardChainIds(def)) {
        if (powers[id] !== undefined) powers[id] += 1;
      }
    }
  }
  const gear = { burn: 0, ember: 0, thorns: 0, draw: 0 };
  for (const id of G.run.relics) {
    const relic = RELIC_BY_ID[id];
    for (const chainId of gearChainIds(relic.name + ' ' + relic.text,
      relic.fx ? [relic.fx.slice(1)] : [])) gear[chainId] += 1;
  }
  for (const id of G.run.potions) {
    const potion = POTION_BY_ID[id];
    for (const chainId of gearChainIds(potion.name, potion.fx)) {
      gear[chainId] += 1;
    }
  }
  return { counts, powers, gear };
}
function deckChartHtml() {
  const { counts, powers, gear } = deckChainCounts();
  const total = Math.max(1, G.run.deck.length);
  const own = CHAINS[G.run.conductor] ? G.run.conductor : 'ash';
  const rows = ['burn', 'ember', 'thorns', 'draw', 'block', 'strike']
    .map(id => {
      const arch = ARCHETYPES[id];
      const pct = Math.round(counts[id] / total * 100);
      const support = powers[id] !== undefined
        ? ' · ' + powers[id] + ' Power · ' + gear[id] + ' gear' : '';
      return '<div class="deck-chart-row"><span class="deck-chart-label"'
        + ' style="color:' + arch.main + '">' + arch.label + '</span>'
        + '<span class="deck-chart-track"><span class="deck-chart-fill"'
        + ' style="width:' + pct + '%;background:' + arch.main + '"></span></span>'
        + '<b>' + counts[id] + '</b><small>' + pct + '%' + support
        + '</small></div>';
    }).join('');
  const chain = CHAINS[own];
  return '<div class="deck-chart"><div class="deck-chart-head">'
    + 'BUILD — ' + esc(archetypeLabel()) + '</div>' + rows
    + '<p class="overlay-note">' + chain.icon + ' ' + chain.label
    + ' chain: feed — ' + esc(chain.feed) + ' · Power: '
    + esc(chain.power) + ' · gear: ' + esc(chain.gear) + '</p></div>';
}
// Reward/shop fit tag: a card that joins a chain the deck already
// feeds (3+ of the suit, a matching Power, or the conductor's own)
// says so on its face, so drafting builds a chain on purpose.
function deckFitTag(inst) {
  if (!G.run) return null;
  const def = cardDef(inst);
  const { counts, powers } = deckChainCounts();
  const ids = cardChainIds(def).sort((a, b) =>
    (b === G.run.conductor) - (a === G.run.conductor));
  for (const id of ids) {
    if (!CHAINS[id]) continue;
    if (id === 'ash' || id === 'mara' || id === 'wren' || id === 'ivo') {
      if (G.run.conductor === id) return CHAINS[id].icon + ' FITS '
        + CHAINS[id].label;
      continue;
    }
    if (counts[id] >= 3 || powers[id] >= 1) {
      return CHAINS[id].icon + ' FITS ' + CHAINS[id].label
        + ' ×' + counts[id];
    }
  }
  return null;
}
// Keyword chips: the mechanics on the face as icon + word pills, so a
// reward choice reads in one glance. Derived from text and effect rows.
const KEYWORD_CHIPS = [
  ['Power', '◆', 'power'], ['Retain', '✋', 'retain'], ['Combo', '✦', 'combo'],
  ['Echo', '◎', 'echo'], ['Departure', '🚂', 'departure'], ['Exhaust', '♨', 'exhaust'],
  ['Smolder', '🔥', 'smolder'], ['Vulnerable', '◎', 'vuln'], ['Weak', '↓', 'weak'],
  ['Thorns', '🌿', 'thorns'], ['Ember', '✺', 'ember'], ['Block', '🛡', 'block'],
  ['Draw', '🂠', 'draw'], ['Heal', '✚', 'heal'], ['Strength', '💪', 'str'],
  ['Dexterity', '🪶', 'dex'], ['energy', '⚡', 'energy'], ['Unplayable', '✕', 'curse'],
];
function cardKeywordChips(inst) {
  const def = cardDef(inst);
  const text = cardText(inst);
  const chips = [];
  for (const [word, icon, cls] of KEYWORD_CHIPS) {
    if (text.includes(word)) chips.push([icon, word === 'energy' ? 'Energy' : word, cls]);
    if (chips.length >= 3) break;
  }
  if (def.cost === 'X') chips.unshift(['X', 'X-Cost', 'xcost']);
  if (def.retain && !chips.some(c => c[1] === 'Retain')) chips.unshift(['✋', 'Retain', 'retain']);
  return chips.slice(0, 2).map(([icon, word, cls]) =>
    '<span class="kw-chip kw-' + cls + '">' + icon + ' ' + word + '</span>').join('');
}
function cardArtSvg(def) {
  const motif = ART_MOTIFS[def.art] || ART_MOTIFS.flame;
  const arch = ARCHETYPES[cardArchetype(def)];
  // Per-card accent: a hash of the id rotates the backdrop pattern and
  // spark positions, so two cards with one motif never look identical.
  let hash = 0;
  for (let i = 0; i < def.id.length; i++) hash = (hash * 31 + def.id.charCodeAt(i)) >>> 0;
  const pattern = hash % 3;
  const shift = hash % 17;
  let backdrop = '';
  if (pattern === 0) {
    for (let i = 0; i < 5; i++) {
      backdrop += '<circle cx="' + (14 + ((shift + i * 23) % 92)) + '" cy="' + (10 + ((hash >> i) % 58))
        + '" r="3" fill="#fff7e8" opacity="0.55"/>';
    }
  } else if (pattern === 1) {
    backdrop = '<path d="M0 ' + (58 + shift % 12) + ' Q60 ' + (34 + shift % 14) + ' 120 '
      + (58 + shift % 12) + ' V80 H0Z" fill="#20102a" opacity="0.18"/>';
  } else {
    backdrop = '<circle cx="' + (88 + shift % 18) + '" cy="16" r="17" fill="#fff7e8" opacity="0.35"/>'
      + '<path d="M0 72 L120 ' + (52 + shift % 16) + ' V80 H0Z" fill="#20102a" opacity="0.16"/>';
  }
  // Gen25: the subject steps forward — an archetype sun-disc behind it,
  // a ground shadow under it, sunburst rays and foil sparks on rares,
  // and the motif itself scaled up inside the frame.
  const disc = '<circle cx="60" cy="41" r="34" fill="' + arch.pale + '" opacity="0.5"/>'
    + '<circle cx="60" cy="41" r="34" fill="none" stroke="' + arch.main
    + '" stroke-width="3" opacity="0.65"/>';
  let rays = '';
  if (def.rarity === 'rare') {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 + (hash % 10) / 40;
      rays += '<path d="M60 41 L' + Math.round(60 + Math.cos(a) * 58) + ' '
        + Math.round(41 + Math.sin(a) * 44) + '" stroke="#fff3d6" stroke-width="'
        + (i % 2 ? 3 : 6) + '" opacity="0.4" stroke-linecap="round"/>';
    }
  }
  let foil = '';
  if (def.rarity === 'rare' || def.rarity === 'uncommon') {
    const n = def.rarity === 'rare' ? 5 : 3;
    for (let i = 0; i < n; i++) {
      const fx = 12 + ((hash >> (i * 4 + 2)) % 96);
      const fy = 8 + ((hash >> (i * 6 + 5)) % 62);
      foil += '<path d="M' + fx + ' ' + (fy - 5) + ' L' + (fx + 2) + ' ' + (fy - 1)
        + ' L' + (fx + 6) + ' ' + fy + ' L' + (fx + 2) + ' ' + (fy + 1)
        + ' L' + fx + ' ' + (fy + 5) + ' L' + (fx - 2) + ' ' + (fy + 1)
        + ' L' + (fx - 6) + ' ' + fy + ' L' + (fx - 2) + ' ' + (fy - 1)
        + 'Z" fill="#fff7e8" opacity="0.9"/>';
    }
  }
  const shadow = '<ellipse cx="60" cy="74" rx="34" ry="6" fill="#20102a" opacity="0.3"/>';
  const subject = '<g transform="translate(60 42) scale(1.12) translate(-60 -42)">'
    + artShapeSvg(motif[0], motif[1], motif[2]) + '</g>';
  return '<svg viewBox="0 0 120 80" class="card-art-svg" role="img" aria-label="'
    + esc(def.name) + ' artwork">' + backdrop + rays + disc + shadow
    + subject + foil + '</svg>';
}
// Relics and potions draw from the same motif skeleton as the cards:
// one row per item, so all 168 relics and 96 potions get a unique drawn
// icon in the top bar, the shop and the reward screen alike.
const ITEM_MOTIFS = {
  brass_key: ['key', '#e8b93d', '#fff3d6'], iron_lantern: ['lantern', '#ffb35c', '#3a3a4a'],
  coal_heart: ['heart', '#c24e06', '#ffd76a'], stokers_glove: ['glove', '#b87333', '#ffd76a'],
  ticket_punch: ['ticket', '#f0d9a0', '#3d6ea8'], ashen_compass: ['compass', '#c23d3d', '#425fa3'],
  rivet_charm: ['rivet', '#8a92c2', '#ff9a2a'], signal_bell: ['bell', '#e8b93d', '#c24e06'],
  furnace_tooth: ['tooth', '#fff3d6', '#ff7a2a'], soot_veil_pin: ['pin', '#7a6a8a', '#ffd76a'],
  ember_flask: ['bottle', '#ff9a2a', '#ffd76a'], golden_timetable: ['clock', '#e8b93d', '#c23d3d'],
  thorn_ticket: ['cactus', '#3d8a4a', '#ff8ba0'], phoenix_feather: ['feather', '#ff7a2a', '#ffd76a'],
  boiler_crown: ['crown', '#c24e06', '#ffd76a'], quiet_coal: ['coal', '#2e2e3e', '#8a92c2'],
  conductors_watch: ['clock', '#425fa3', '#ffd76a'], ashen_rosary: ['beads', '#8a5a2a', '#ff9a2a'],
  iron_umbrella: ['umbrella', '#5a6a9a', '#dfe6f2'], spark_jar: ['jar', '#b8d8f0', '#ff9a2a'],
  merchant_seal: ['coin', '#e8b93d', '#c24e06'], last_match: ['match', '#ff7a2a', '#ffd76a'],
  velvet_seat: ['seat', '#8a2a4a', '#c24e06'], engineers_heart: ['heart', '#ff5a3d', '#8a92c2'],
  ash_censer: ['smolder', '#7a6a8a', '#ffb35c'], thorn_crown: ['rose', '#c23d5a', '#ffb3c4'],
  glass_conductor: ['orb', '#b8d8f0', '#ff9a2a'], coal_scrip: ['paper', '#f0d9a0', '#8a5a2a'],
  widows_veil: ['veil', '#d8d2e8', '#5a4a7a'], furnace_ledger: ['book', '#8a3a2a', '#ffd76a'],
  ember_astrolabe: ['astrolabe', '#e8b93d', '#ff7a2a'], saints_scuttle: ['bucket', '#6a6a7a', '#ffd76a'],
  signalmans_oath: ['signal', '#2e2e3e', '#6fbf4a'], last_lantern: ['lantern', '#ffd76a', '#8a2a4a'],
  fire_potion: ['bottle', '#ff5a3d', '#ffd76a'], block_potion: ['bottle', '#8a92c2', '#dfe6f2'],
  energy_potion: ['bottle', '#ffd76a', '#fff3d6'], heal_potion: ['drop', '#5ab8e8', '#fff3d6'],
  str_potion: ['bottle', '#c24e06', '#ffb35c'], dex_potion: ['bottle', '#3d8a6a', '#b8e8d8'],
  draw_potion: ['eye', '#3d6ea8', '#ffd76a'], ember_potion: ['bottle', '#ff7a2a', '#c23d3d'],
  thorn_potion: ['bottle', '#8a2a4a', '#3d8a4a'], marking_potion: ['bottle', '#3a3a5e', '#e8b93d'],
  stoker_potion: ['bottle', '#7a4a9a', '#ff9a2a'],
  ash_ward: ['shield', '#8a92c2', '#ffb35c'], thorn_lantern: ['lantern', '#3d8a4a', '#ff8ba0'],
  furnace_valve: ['valve', '#c24e06', '#ffd76a'], ember_veil: ['veil', '#ffb35c', '#c23d3d'],
  dawn_pin: ['pin', '#ffd76a', '#ff8ba0'], burners_mark: ['flame', '#c23d3d', '#ffd76a'],
  pilgrims_boots: ['boot', '#6e3a1a', '#b8e8d8'], coal_magnet: ['coal', '#3a3a4a', '#e8b93d'],
  merchants_ledger: ['book', '#425fa3', '#ffd76a'],
  cinder_locket: ['heart', '#e84f8a', '#ffd76a'], ashen_thimble: ['rivet', '#b8d8f0', '#e84f8a'],
  porters_bell: ['bell', '#b87333', '#fff3d6'], flare_kit: ['flare', '#ff8c2e', '#c23d3d'],
  coal_tax_stamp: ['paper', '#ffd76a', '#c23d3d'],
  smolder_potion: ['bottle', '#7a6a8a', '#ffb35c'], curse_potion: ['drop', '#b8e8d8', '#3d8a6a'],
  blast_potion: ['spark', '#ff5a3d', '#ffd76a'],
  departure_whistle: ['whistle', '#c23d3d', '#ffd76a'], platform_charm: ['orb', '#e84f8a', '#fff3d6'],
  stamp_album: ['book', '#3d8a6a', '#ffd76a'], mail_sack: ['bucket', '#8a5a2a', '#e84f8a'],
  dawn_bell: ['bell', '#ffb35c', '#fff3d6'], timetable_ribbon: ['feather', '#e84f8a', '#ffd76a'],
  coffee_potion: ['jar', '#6e3a1a', '#fff3d6'], kiln_salts: ['jar', '#dfe6f2', '#ff7a2a'],
  siding_lamp: ['lantern', '#6fbf4a', '#ffd76a'], departure_bell: ['bell', '#3d8a6a', '#ffd76a'],
  kiln_mittens: ['glove', '#c23d3d', '#ffb35c'], soot_ledger: ['book', '#2e2e3e', '#e8b93d'],
  dawn_locket: ['heart', '#ffb35c', '#e84f8a'], thorn_parasol: ['umbrella', '#3d8a4a', '#ff8ba0'],
  sun_compass: ['compass', '#e8b93d', '#c23d3d'], mail_stamp: ['paper', '#e84f8a', '#425fa3'],
  furnace_mirror: ['orb', '#d8d2e8', '#ff7a2a'], signal_crown: ['crown', '#2e2e3e', '#6fbf4a'],
  coal_rosary: ['beads', '#2e2e3e', '#ffd76a'], ember_scuttle: ['bucket', '#c24e06', '#ffd76a'],
  dawn_draught: ['bottle', '#ffb35c', '#e84f8a'], thorn_tonic: ['bottle', '#3d8a4a', '#ffd76a'],
  signal_salts: ['jar', '#6fbf4a', '#2e2e3e'], night_coffee: ['jar', '#3a3a5e', '#fff3d6'],
  furnace_broth: ['jar', '#c24e06', '#ffb35c'], ash_antidote: ['drop', '#b8e8d8', '#7a6a8a'],
  coal_tonic: ['bottle', '#2e2e3e', '#ff9a2a'], mail_tea: ['jar', '#e84f8a', '#fff3d6'],
  ember_salts: ['jar', '#ff7a2a', '#ffd76a'], iron_broth: ['jar', '#8a92c2', '#ffb35c'],
  widow_wine: ['bottle', '#8a2a4a', '#d8d2e8'], dispatcher_drops: ['drop', '#425fa3', '#ffd76a'],
  terminus_tea: ['jar', '#3d6ea8', '#b8e8d8'], phoenix_ash: ['feather', '#ffd76a', '#c23d3d'],
  // Gen19 relics: sixty-six more unique motif-and-colour rows.
  ashen_locket: ['heart', '#7a6a8a', '#ffd76a'], boiler_ribbon: ['feather', '#c23d3d', '#fff3d6'],
  coal_charm: ['coal', '#3a3a4a', '#ff9a2a'], signal_pin: ['pin', '#6fbf4a', '#2e2e3e'],
  furnace_nail: ['rivet', '#c24e06', '#dfe6f2'], thorn_bead: ['beads', '#3d8a4a', '#c23d5a'],
  dawn_candle: ['lantern', '#fff3d6', '#ff8ba0'], ticket_stub: ['ticket', '#d8d2e8', '#c23d3d'],
  ash_pouch: ['bucket', '#7a6a8a', '#e8b93d'], iron_rivet: ['rivet', '#5a6a9a', '#ffd76a'],
  ember_bead: ['beads', '#ff7a2a', '#2e2e3e'], soot_charm: ['orb', '#3a3a4a', '#b8d8f0'],
  platform_bell: ['bell', '#425fa3', '#fff3d6'], coal_lamp: ['lantern', '#2e2e3e', '#ffb35c'],
  ash_ribbon: ['feather', '#d8d2e8', '#8a5a2a'], furnace_bead: ['beads', '#c24e06', '#ffd76a'],
  thorn_pin: ['pin', '#3d8a4a', '#ffd76a'], dawn_stub: ['ticket', '#ffb35c', '#8a2a4a'],
  signal_charm: ['signal', '#6fbf4a', '#ffd76a'], ember_pin: ['pin', '#ff7a2a', '#fff3d6'],
  ash_lantern: ['lantern', '#8a92c2', '#ffb35c'], coal_bead: ['beads', '#2e2e3e', '#ff7a2a'],
  widow_bead: ['beads', '#5a4a7a', '#d8d2e8'], furnace_charm: ['flame', '#e84f8a', '#ffd76a'],
  black_sun_shard: ['eclipse', '#2e2e3e', '#ff7a2a'], terminus_key: ['key', '#c23d3d', '#ffd76a'],
  dawn_crown: ['crown', '#ffb35c', '#fff3d6'], ashen_aegis: ['shield', '#7a6a8a', '#dfe6f2'],
  thorn_veil: ['veil', '#3d8a4a', '#ffb3c4'], furnace_heart: ['heart', '#ff7a2a', '#c23d3d'],
  signal_scepter: ['signal', '#e8b93d', '#6fbf4a'], ember_mirror: ['mirror', '#ff9a2a', '#d8d2e8'],
  smolder_crown: ['crown', '#7a6a8a', '#ffb35c'], dawn_astrolabe: ['astrolabe', '#ffb35c', '#425fa3'],
  coal_crown: ['crown', '#2e2e3e', '#ff9a2a'], ashen_heart: ['heart', '#8a92c2', '#ff5a3d'],
  golden_scuttle: ['bucket', '#e8b93d', '#8a5a2a'], phoenix_ember: ['phoenix', '#ff7a2a', '#c23d3d'],
  extra_sack: ['bucket', '#3d8a6a', '#ffd76a'], boiler_heart: ['heart', '#c24e06', '#fff3d6'],
  signal_heart: ['heart', '#6fbf4a', '#ffd76a'], furnace_bellows: ['bell', '#c24e06', '#ffd76a'],
  ashen_bellows: ['bell', '#8a92c2', '#ffb35c'], dawn_bellows: ['bell', '#ffd76a', '#ff8ba0'],
  thorn_heart: ['heart', '#3d8a4a', '#ff8ba0'], elite_lantern: ['lantern', '#e8b93d', '#c23d3d'],
  warden_bell: ['bell', '#2e2e3e', '#ffd76a'], pilgrim_lantern: ['lantern', '#b8e8d8', '#8a5a2a'],
  baron_ledger: ['book', '#e8b93d', '#2e2e3e'], dawn_ledger: ['book', '#ffb35c', '#425fa3'],
  ashen_compass2: ['compass', '#8a92c2', '#c23d3d'], mail_bell: ['bell', '#e84f8a', '#fff3d6'],
  coal_heart2: ['heart', '#3a3a4a', '#ff7a2a'], iron_heart: ['heart', '#5a6a9a', '#dfe6f2'],
  dawn_heart: ['heart', '#ffd76a', '#ff8ba0'], signal_locket: ['heart', '#425fa3', '#6fbf4a'],
  furnace_locket: ['heart', '#ff5a3d', '#ffd76a'], ash_shield: ['shield', '#d8d2e8', '#8a92c2'],
  thorn_shield: ['shield', '#3d8a4a', '#ffd76a'], ember_shield: ['shield', '#ff7a2a', '#ffd76a'],
  dawn_shield: ['shield', '#ffd76a', '#ff8ba0'], signal_shield: ['shield', '#425fa3', '#6fbf4a'],
  coal_shield: ['shield', '#2e2e3e', '#ff9a2a'], ashen_shield: ['shield', '#7a6a8a', '#e8b93d'],
  widow_lantern: ['lantern', '#5a4a7a', '#d8d2e8'], last_signal_bell: ['bell', '#6fbf4a', '#2e2e3e'],
  // Gen20 potions: thirty more unique motif-and-colour rows.
  cinder_phial: ['bottle', '#e84f2a', '#2e2e3e'], rivet_broth: ['jar', '#5a6a9a', '#ffb35c'],
  whistle_syrup: ['bottle', '#c23d3d', '#fff3d6'], dawn_water: ['drop', '#ffb35c', '#5ab8e8'],
  anvil_tonic: ['bottle', '#3a3a4a', '#e8b93d'], ghost_oil: ['drop', '#d8d2e8', '#3d8a6a'],
  ledger_ink: ['jar', '#2e2e3e', '#f0d9a0'], magma_cup: ['jar', '#ff5a3d', '#ffd76a'],
  briar_cordial: ['bottle', '#3d8a4a', '#ff8ba0'], flare_water: ['bottle', '#ff8c2e', '#425fa3'],
  second_wind: ['spark', '#b8d8f0', '#fff3d6'], soot_bomb: ['spark', '#3a3a4a', '#7a6a8a'],
  honey_ember: ['jar', '#e8b93d', '#ff7a2a'], iron_wine: ['bottle', '#8a92c2', '#8a2a4a'],
  signal_flare: ['flare', '#6fbf4a', '#ffd76a'], midnight_tea: ['jar', '#3a3a5e', '#e84f8a'],
  furnace_wine: ['bottle', '#c24e06', '#8a2a4a'], glasshouse_dew: ['drop', '#b8e8d8', '#5ab8e8'],
  coal_liqueur: ['bottle', '#2e2e3e', '#e84f8a'], postmans_flask: ['bottle', '#8a5a2a', '#b8d8f0'],
  ashen_vinegar: ['bottle', '#7a6a8a', '#dfe6f2'], boiler_broth: ['jar', '#b87333', '#ffd76a'],
  thorn_honey: ['jar', '#3d8a4a', '#e8b93d'], dawn_coffee: ['jar', '#6e3a1a', '#ffb35c'],
  ember_honey: ['jar', '#ff9a2a', '#e8b93d'], rivet_wine: ['bottle', '#5a6a9a', '#ff8ba0'],
  black_sun_drops: ['eclipse', '#2e2e3e', '#e8b93d'], terminus_broth: ['jar', '#c23d3d', '#fff3d6'],
  widow_tea: ['jar', '#5a4a7a', '#ff8ba0'], phoenix_broth: ['phoenix', '#ffd76a', '#ff7a2a'],
};
function itemIconSvg(item) {
  const motif = ITEM_MOTIFS[item.id] || ['flame', '#ff7a2a', '#ffd76a'];
  let hash = 0;
  for (let i = 0; i < item.id.length; i++) hash = (hash * 31 + item.id.charCodeAt(i)) >>> 0;
  const sparks = [0, 1, 2].map(i => '<circle cx="' + (16 + ((hash >> (i * 5)) % 88))
    + '" cy="' + (12 + ((hash >> (i * 7 + 3)) % 54)) + '" r="3" fill="#fff7e8" opacity="0.6"/>').join('');
  return '<svg viewBox="0 0 120 80" class="item-icon-svg" role="img" aria-label="'
    + esc(item.name) + ' icon">' + sparks
    + artShapeSvg(motif[0], motif[1], motif[2]) + '</svg>';
}
// Keyword glossary shown on hover, so every mechanic explains itself.
const KEYWORD_HELP = [
  ['Power', 'Power: stays in play and triggers every turn (or on every burn).'],
  ['Retain', 'Retain: stays in your hand at end of turn instead of discarding.'],
  ['Combo', 'Combo: bonus if you already played 2+ cards this turn.'],
  ['Echo', 'Echo: bonus if you already played a card this turn — do not play it first.'],
  ['Departure', 'Departure: scales with the battle clock — stronger the longer the fight lasts (max 5 turns).'],
  ['only.', 'Conductor-only: offered only to that conductor, never to the other.'],
  ['Exhaust', 'Exhaust: gone for the rest of this battle after playing.'],
  ['Smolder', 'Smolder: burns the foe for that much at end of turn, then fades by 1.'],
  ['Vulnerable', 'Vulnerable: takes 50% more attack damage.'],
  ['Weak', 'Weak: attacks deal 25% less damage.'],
  ['Thorns', 'Thorns: attackers take that much damage back.'],
  ['Ember', 'Ember: your attacks deal +1 damage per Ember. Burning a card gains 1.'],
  ['Unplayable', 'Curse: cannot be played. Burn it in the furnace, or pay its price.'],
  ['burned this turn', 'Burn scaling: grows with every card you fed the furnace this turn.'],
  ['your Ember', 'Ember scaling: reads your current Ember — burn first, then cash in.'],
  ['your Thorns', 'Thorns scaling: reads your current Thorns — stack the hedge, then lash.'],
  ['in your hand', 'Hand scaling: a fat hand hits harder; draw before you swing.'],
  ['Block', 'Block: absorbs attack damage. It resets at the start of your turn.'],
  ['Spend all Ember', 'Spend: cashes in every Ember at once — the fire goes out, the blow lands.'],
  ['your Block', 'Block scaling: reads your current Block — wall up first, then strike.'],
  ['Ember is', 'Gate: pays out only if your Ember is already that high.'],
  ['burned a card this turn', 'Gate: pays out only if you fed the furnace this turn.'],
];
function cardTitle(inst) {
  const def = cardDef(inst);
  const text = cardText(inst);
  const help = KEYWORD_HELP.filter(([word]) => text.includes(word))
    .map(([, line]) => line);
  if (def.cost === 'X') help.unshift('X cost: spends all your energy; the effect repeats X times.');
  return cardName(inst) + ' — ' + text
    + (help.length ? '\n' + help.join('\n') : '')
    + '\nOr burn it: +1 energy, +1 Ember, gone this battle.';
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function cardHtml(inst, opts) {
  const o = opts || {};
  const def = cardDef(inst);
  const playable = o.playable !== false;
  const afford = !G.combat || G.combat.burnMode
    || (def.type !== 'curse' && (def.cost === 'X' ? G.combat.energy >= 1
      : def.cost <= G.combat.energy));
  const arch = cardArchetype(def);
  // Gen29: a hand card whose chain payoff is armed right now glows in
  // its chain colour and wears the badge; reward cards wear a fit tag.
  const payoff = o.inHand ? cardPayoffLive(inst) : null;
  const cls = ['card', 'rarity-' + def.rarity, 'type-' + def.type, 'arch-' + arch,
    def.only ? 'only-' + def.only : '', inst.up ? 'card-upgraded' : '',
    playable && afford ? 'playable' : '', playable && !afford ? 'unaffordable' : '',
    payoff ? 'card-chain-live chain-glow-' + payoff : '',
    G.combat && G.combat.burnMode && o.inHand ? 'burnable' : '', o.extraClass || ''].join(' ');
  const style = o.style ? ' style="' + o.style + '"' : '';
  const click = o.onclick ? ' onclick="' + o.onclick + '"' : '';
  // Rarity is a word and a shape, never colour alone; the card is a real
  // button so keyboard focus and screen readers can reach it.
  const rarityMark = { common: '●', uncommon: '◆', rare: '★', curse: '✕' }[def.rarity] || '●';
  return '<button type="button" class="' + cls + '"' + style + click
    + ' title="' + esc(cardTitle(inst)) + '" aria-label="' + esc(cardTitle(inst)) + '">'
    + '<span class="card-cost">' + def.cost + '</span>'
    + (def.only ? '<span class="card-only-tag">'
      + conductorById(def.only).short + '</span>' : '')
    + (G.combat && G.combat.burnMode && o.inHand ? '<span class="card-burn-tag">🔥 BURN +1⚡</span>' : '')
    + (payoff ? '<span class="card-chain-tag chain-tag-' + payoff + '">'
      + CHAINS[payoff].icon + ' CHAIN LIVE</span>' : '')
    + (o.fitTag ? '<span class="card-fit-tag">' + esc(o.fitTag) + '</span>' : '')
    + '<span class="card-name">' + esc(cardName(inst)) + '</span>'
    + '<span class="card-art art-' + def.type + '">' + cardArtSvg(def) + '</span>'
    + '<span class="card-type"><span class="arch-tag arch-tag-' + arch + '">'
    + ARCHETYPES[arch].label + '</span> ' + def.type.toUpperCase() + ' · ' + rarityMark + ' '
    + def.rarity.toUpperCase() + '</span>'
    + '<span class="card-kw">' + cardKeywordChips(inst) + '</span>'
    + '<span class="card-text' + (cardText(inst).length > 52 ? ' card-text-long' : '')
    + '">' + esc(cardText(inst)) + '</span>'
    + '</button>';
}
function topBarHtml() {
  const r = G.run;
  // Fold a long relic row into the first 9 chips plus a +N chip whose
  // tooltip lists the rest, so potions never get pushed off stage.
  const shownRelics = r.relics.length > 10 ? r.relics.slice(0, 9) : r.relics;
  const foldedRelics = r.relics.slice(shownRelics.length);
  const chipSize = r.relics.length > 8 ? 32 : 38;
  let relics = shownRelics.map(id => {
    const relic = RELIC_BY_ID[id];
    return '<span class="relic-chip" style="width:' + chipSize + 'px" title="'
      + esc(relic.name + ' — ' + relic.text) + '">' + itemIconSvg(relic) + '</span>';
  }).join('');
  if (foldedRelics.length) {
    const list = foldedRelics.map(id => RELIC_BY_ID[id].name + ' — ' + RELIC_BY_ID[id].text).join('\n');
    relics += '<span class="relic-chip relic-fold" title="' + esc(list) + '">+'
      + foldedRelics.length + '</span>';
  }
  const potions = r.potions.map((id, i) => {
    const p = POTION_BY_ID[id];
    const usable = G.screen === 'battle' && G.combat && !G.combat.busy && !G.combat.over;
    return '<button class="potion-chip" title="' + esc(p.name + ' — ' + p.text + ' (key ' + 'ASD'[i] + ')') + '"'
      + (usable ? ' onclick="usePotion(' + i + ')"' : ' disabled') + '>' + itemIconSvg(p) + '</button>';
  }).join('');
  const emptySlots = Math.max(0, r.potionSlots - r.potions.length);
  return '<div class="topbar">'
    + '<div class="brand">🚂 EMBERLINE <span class="brand-conductor">· '
    + conductorById(r.conductor).short + '</span></div>'
    + '<div class="top-stat hp-stat">❤ ' + r.hp + '/' + r.maxHp + '</div>'
    + '<div class="top-stat gold-stat">🪙 ' + r.gold + '</div>'
    + '<div class="top-stat">🗺 Floor ' + Math.max(1, r.floor) + '/15 · Act ' + r.act + '</div>'
    + '<button class="top-stat deck-button" onclick="toggleDeckView()">🂠 Deck ' + r.deck.length + '</button>'
    + '<div class="relic-row">' + relics + '</div>'
    + '<div class="potion-row" title="Potion slots ' + r.potions.length + '/' + r.potionSlots + '">'
    + potions + '<span class="potion-empty">' + '·'.repeat(emptySlots) + '</span></div>'
    + '<button class="top-stat deck-button" title="Sound on/off (key M)" onclick="toggleMute()">'
    + (muted ? '🔇' : '🔊') + '</button>'
    + '<button class="top-stat deck-button" title="Menu: pause, restart, keys (Esc)" onclick="toggleMenu()">☰</button>'
    + '</div>';
}
function cardGridHtml(cards) {
  const sorted = cards.slice().sort((a, b) => cardName(a).localeCompare(cardName(b)));
  return '<div class="deck-grid">'
    + sorted.map(c => cardHtml(c, { playable: false, extraClass: 'card-small' })).join('') + '</div>';
}
function deckViewHtml() {
  if (G.menuOpen) return menuHtml();
  if (G.pileView && G.combat) {
    const piles = {
      draw: ['Draw pile', G.combat.drawPile, 'Shown sorted — the draw order stays hidden.'],
      discard: ['Discard pile', G.combat.discard, 'Shuffled back in when the draw pile runs out.'],
      exhaust: ['Burned / exhausted', G.combat.exhaust, 'Gone for this battle — burned cards fed the fire.'],
    };
    const pile = piles[G.pileView];
    if (pile) {
      return '<div class="overlay" onclick="closePileView()"><div class="overlay-panel" onclick="event.stopPropagation()">'
        + '<h2>' + pile[0] + ' — ' + pile[1].length + ' cards</h2>'
        + '<p class="overlay-note">' + pile[2] + '</p>'
        + (pile[1].length ? cardGridHtml(pile[1]) : '<p class="overlay-note">Empty.</p>')
        + '<button class="big-button" onclick="closePileView()">Back to the fight (Esc)</button>'
        + '</div></div>';
    }
  }
  if (!G.showDeck) return '';
  return '<div class="overlay" onclick="toggleDeckView()"><div class="overlay-panel" onclick="event.stopPropagation()">'
    + '<h2>Your deck — ' + G.run.deck.length + ' cards</h2>'
    + '<p class="overlay-note">Every card can be played, or burned in the furnace for +1 energy and +1 Ember.</p>'
    + deckChartHtml()
    + cardGridHtml(G.run.deck)
    + '<button class="big-button" onclick="toggleDeckView()">Back to the train (Esc)</button>'
    + '</div></div>';
}
function toggleDeckView() { G.showDeck = !G.showDeck; G.pileView = null; SFX.click(); render(); }
function showPileView(which) { G.pileView = which; G.showDeck = false; SFX.click(); render(); }
function closePileView() { G.pileView = null; SFX.click(); render(); }
function toggleMenu() { G.menuOpen = !G.menuOpen; SFX.click(); render(); }
function abandonRun() {
  G.menuOpen = false; G.showDeck = false; G.pileView = null;
  clearSave();
  G.screen = 'title'; G.combat = null; render();
}
function menuHtml() {
  return '<div class="overlay" onclick="toggleMenu()"><div class="overlay-panel menu-panel" onclick="event.stopPropagation()">'
    + '<h2>⏸ Paused — the train idles</h2>'
    + '<p class="overlay-note">Seed ' + (G.run ? G.run.seed : '—')
    + ' · Floor ' + (G.run ? Math.max(1, G.run.floor) : 1) + '/15</p>'
    + '<div class="menu-buttons">'
    + '<button class="big-button" onclick="toggleMenu()">▶ Resume (Esc)</button>'
    + '<button class="ghost-button" onclick="openCodex()">📖 Codex — cards, foes, relics, keywords</button>'
    + '<button class="ghost-button" onclick="toggleMute()">' + (muted ? '🔇 Sound: off' : '🔊 Sound: on') + ' (M)</button>'
    + '<button class="ghost-button" onclick="startNewRun()">↻ Restart — new run</button>'
    + '<button class="ghost-button" onclick="abandonRun()">✕ Abandon run — back to title</button>'
    + '</div>'
    + '<p class="overlay-note menu-keys">Keys: 1–9, 0 play cards · B burn mode · E end turn · '
    + '←/→ or Tab target · A/S/D potions · M mute · Esc menu / close</p>'
    + '</div></div>';
}
function anyOverlayOpen() { return G.showDeck || G.pileView || G.menuOpen; }
function floatersHtml() {
  return G.floaters.map(f => '<div class="floater ' + f.cls + (G.shotMode ? ' floater-static' : '')
    + '" style="left:' + f.x + '%;top:' + f.y + '%;--dx:' + (f.dx || 0) + 'px">' + esc(f.text) + '</div>').join('');
}
