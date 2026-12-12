// ROLE: synthesized sound for EMBERLINE — a layered WebAudio furnace:
// master compressor, ambient fire bed with crackle, graded impacts,
// chain-pitched burns and combos, boss roars and victory fanfares.
// No audio files, no network; M or the menu toggles all of it.
'use strict';
let audioCtx = null;
let masterGain = null;
let ambientNodes = null;
let muted = false;
function toggleMute() {
  muted = !muted;
  if (masterGain) masterGain.gain.value = muted ? 0 : 0.9;
  if (!muted) { ensureAudio(); SFX.click(); }
  render();
}
function ensureAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      // One master bus through a compressor: stacked hits, chains and
      // fanfares glue together instead of clipping each other.
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 8;
      comp.attack.value = 0.003; comp.release.value = 0.18;
      masterGain = audioCtx.createGain();
      masterGain.gain.value = muted ? 0 : 0.9;
      masterGain.connect(comp); comp.connect(audioCtx.destination);
    } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  if (audioCtx) startAmbient();
  return audioCtx;
}
function out() { return masterGain || (audioCtx && audioCtx.destination); }
// The furnace never stops: a low filtered-noise fire bed breathing on
// a slow LFO, with random ember crackles popping over it. Starts on
// the first user gesture (ensureAudio), silenced with everything else.
function startAmbient() {
  if (!audioCtx || ambientNodes) return;
  const ctx = audioCtx;
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02; // brown-ish rumble
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = 320;
  const amp = ctx.createGain(); amp.gain.value = 0.05;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.13;
  const lfoAmp = ctx.createGain(); lfoAmp.gain.value = 0.018;
  lfo.connect(lfoAmp); lfoAmp.connect(amp.gain);
  src.connect(filter); filter.connect(amp); amp.connect(out());
  src.start(); lfo.start();
  ambientNodes = { src, amp };
  (function crackle() {
    if (!ambientNodes) return;
    if (!muted && Math.random() < 0.75) {
      noiseBurst(0.03 + Math.random() * 0.05, 0.012 + Math.random() * 0.02,
        1800 + Math.random() * 2400, 'bandpass');
    }
    setTimeout(crackle, 260 + Math.random() * 900);
  })();
}
// One oscillator voice with a soft attack so stacked notes never click.
function tone(freq, dur, type, gain, slideTo, delay) {
  if (muted) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const t0 = ctx.currentTime + (delay || 0);
  const osc = ctx.createOscillator(); const amp = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp); amp.connect(out());
  osc.start(t0); osc.stop(t0 + dur + 0.03);
}
// Filtered noise: whooshes, thuds, shatters. `sweepTo` drags the
// filter cutoff across the burst — a rising sweep reads as fire
// catching, a falling one as a body hitting the ash.
function noiseBurst(dur, gain, freq, type, sweepTo, delay) {
  if (muted) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const t0 = ctx.currentTime + (delay || 0);
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = type || 'lowpass';
  filter.frequency.setValueAtTime(freq || 900, t0);
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  const amp = ctx.createGain(); amp.gain.value = gain || 0.12;
  src.connect(filter); filter.connect(amp); amp.connect(out());
  src.start(t0);
}
// The sub thump under every real blow, graded by how hard it landed.
function thump(level) {
  tone(150 - level * 22, 0.16 + level * 0.07, 'sine', 0.1 + level * 0.05,
    46 - level * 6);
  noiseBurst(0.12 + level * 0.06, 0.1 + level * 0.05, 900 - level * 160,
    'lowpass', 240);
}
// A struck bell partial stack — powers, echoes and phase changes.
function bell(freq, gain, delay) {
  [1, 2.76, 5.4].forEach((m, i) =>
    tone(freq * m, 0.7 - i * 0.18, 'sine', (gain || 0.05) / (i + 1), null, delay));
}
const LADDER = [523, 587, 659, 784, 880, 1046, 1175, 1318];
const SFX = {
  // Cards sound like what they are: attacks whoosh and thock, skills
  // snap like paper, powers ring a low furnace bell.
  card(kind) {
    noiseBurst(0.09, 0.05, 2600, 'bandpass', 900);
    if (kind === 'attack') { noiseBurst(0.16, 0.07, 700, 'bandpass', 2400, 0.02); tone(210, 0.1, 'triangle', 0.05, 120, 0.03); }
    else if (kind === 'power') { bell(196, 0.07); tone(98, 0.5, 'sine', 0.06, 73); }
    else tone(540, 0.08, 'triangle', 0.04, 800, 0.01);
  },
  // Damage graded in four tiers: tap, hit, crit, huge crit — pitch
  // drops and the sub grows as the number climbs.
  hit(dealt) {
    const level = dealt >= 35 ? 3 : dealt >= 18 ? 2 : dealt >= 9 ? 1 : 0;
    thump(level);
    if (level >= 2) { // crit: metallic ring over the thump
      tone(1560, 0.22, 'square', 0.028, 1180);
      tone(2340, 0.16, 'sine', 0.03, 1760, 0.015);
      noiseBurst(0.2, 0.08, 3400, 'highpass');
    }
    if (level >= 3) { // huge: a beat of sub-drop and ember spray
      tone(64, 0.55, 'sine', 0.16, 32, 0.03);
      noiseBurst(0.4, 0.1, 900, 'bandpass', 3600, 0.04);
      bell(392, 0.045, 0.05);
    }
  },
  bigHit() { SFX.hit(24); },
  block() {
    tone(320, 0.14, 'square', 0.035, 210);
    tone(1240, 0.1, 'sine', 0.025, 940);
    noiseBurst(0.06, 0.04, 2000, 'bandpass');
  },
  // Each burn in a chain catches faster and rings higher.
  burn(chain) {
    const n = Math.min(chain || 1, 6);
    noiseBurst(0.42, 0.13, 500, 'bandpass', 2600 + n * 500);
    tone(160 + n * 40, 0.38, 'sine', 0.055, 560 + n * 110);
    tone(880 + n * 160, 0.14, 'triangle', 0.03, 1320 + n * 200, 0.1);
    if (n >= 3) thump(1);
  },
  coin() { tone(1180, 0.09, 'sine', 0.045); tone(1560, 0.16, 'sine', 0.045, null, 0.07); tone(2093, 0.12, 'sine', 0.02, null, 0.13); },
  hurt(dealt) {
    const level = dealt >= 16 ? 2 : dealt >= 8 ? 1 : 0;
    thump(level);
    tone(210 - level * 30, 0.22, 'sawtooth', 0.06, 84);
    noiseBurst(0.14, 0.07, 600, 'lowpass', 220);
  },
  heal() { [523, 659, 784].forEach((f, i) => tone(f, 0.3, 'sine', 0.04, null, i * 0.07)); },
  turn() { // the conductor's two-note whistle, breath noise under it
    noiseBurst(0.3, 0.02, 1800, 'bandpass', 2600);
    tone(659, 0.16, 'triangle', 0.05); tone(988, 0.22, 'triangle', 0.05, null, 0.11);
    tone(1318, 0.14, 'sine', 0.018, null, 0.11);
  },
  sweep() { noiseBurst(0.3, 0.09, 500, 'bandpass', 3200); tone(740, 0.2, 'sine', 0.03, 300); },
  // Victory: furnace fanfare — bass root, rising triad, bell crown.
  win(boss) {
    tone(131, 0.9, 'triangle', 0.09, 98);
    [523, 659, 784, 1046].forEach((f, i) => {
      tone(f, 0.42, 'triangle', 0.06, null, i * 0.12);
      tone(f / 2, 0.42, 'sine', 0.035, null, i * 0.12);
    });
    bell(1046, 0.05, 0.5);
    noiseBurst(0.5, 0.05, 900, 'bandpass', 3400, 0.36);
    if (boss) [784, 988, 1175, 1568].forEach((f, i) =>
      tone(f, 0.5, 'triangle', 0.055, null, 0.62 + i * 0.13));
  },
  lose() {
    [392, 330, 262, 196].forEach((f, i) => {
      tone(f, 0.4, 'sine', 0.055, f * 0.94, i * 0.17);
      tone(f / 2, 0.4, 'triangle', 0.03, null, i * 0.17);
    });
    noiseBurst(1.1, 0.05, 700, 'lowpass', 140, 0.2);
  },
  click() { noiseBurst(0.03, 0.025, 3000, 'bandpass'); tone(720, 0.05, 'triangle', 0.028, 560); },
  // Chains climb the ladder: the higher the count, the higher the
  // arpeggio starts and the more notes it stacks.
  combo(count) {
    const n = Math.min(Math.max(count || 2, 2), 8);
    for (let i = 0; i < Math.min(n, 5); i++) {
      tone(LADDER[Math.min(i + n - 2, 7)], 0.16, 'triangle', 0.05, null, i * 0.05);
    }
    if (n >= 5) bell(784, 0.04, 0.22);
  },
  echo(count) {
    const base = LADDER[Math.min(Math.max((count || 2) - 1, 0), 7)];
    bell(base, 0.055);
    bell(base, 0.032, 0.16); // the second bell answers, quieter
    bell(base * 1.5, 0.02, 0.32);
  },
  departure(turn) { // timetable payout: whistle chord, wheels gathering
    const n = Math.min(turn || 3, 5);
    [659, 988].forEach(f => tone(f, 0.34, 'triangle', 0.04));
    noiseBurst(0.4, 0.05, 400, 'bandpass', 1800);
    for (let i = 0; i < n; i++) thumpAt(i * 0.09);
    function thumpAt(delay) { tone(96, 0.09, 'sine', 0.07, 58, delay); }
  },
  whiteHeat() {
    noiseBurst(0.7, 0.11, 600, 'bandpass', 4200);
    [784, 1046, 1318].forEach((f, i) => tone(f, 0.4, 'triangle', 0.05, null, i * 0.08));
    bell(1568, 0.04, 0.24);
  },
  thorns() { noiseBurst(0.1, 0.07, 3400, 'highpass'); tone(1500, 0.09, 'square', 0.025, 920); tone(2100, 0.07, 'sine', 0.02, 1400, 0.03); },
  potion() { // glug-glug, then the effect sparkles
    [420, 330, 520].forEach((f, i) => tone(f, 0.11, 'sine', 0.05, f * 1.4, i * 0.09));
    tone(1568, 0.18, 'sine', 0.03, 2093, 0.28);
  },
  power() { bell(262, 0.06); tone(131, 0.55, 'sine', 0.06, 98); noiseBurst(0.4, 0.04, 700, 'bandpass', 2400); },
  // A foe shattering into ash: glassy crack over a soft collapse.
  death(big) {
    noiseBurst(0.28, 0.12, 3800, 'highpass', 1200);
    [1900, 1400, 950].forEach((f, i) => tone(f, 0.16, 'sine', 0.03, f * 0.7, i * 0.05));
    thump(big ? 2 : 1);
    noiseBurst(0.5, 0.06, 800, 'lowpass', 160, 0.08);
  },
  // Boss transformation: detuned roar, sub drop, bell toll. The final
  // phase drops an octave lower and tolls a third bell — you hear the
  // timetable run out before you read it.
  phase(final) {
    const base = final ? 0.66 : 1;
    [82, 87, 164].forEach(f => tone(f * base, final ? 1.2 : 0.85, 'sawtooth', 0.055, f * base * 1.6));
    tone(55 * base, final ? 1.3 : 0.9, 'sine', 0.14, 36 * base);
    noiseBurst(final ? 1.1 : 0.8, 0.13, 300, 'bandpass', 2200);
    bell(196 * base, 0.07, 0.1); bell(147 * base, 0.06, 0.42);
    if (final) bell(98, 0.09, 0.78);
  },
};
