// ROLE: synthesized sound for EMBERLINE — furnace whooshes, card snaps and
// coin chimes from WebAudio oscillators. No audio files, no network.
'use strict';
let audioCtx = null;
let muted = false;
function toggleMute() { muted = !muted; if (!muted) SFX.click(); render(); }
function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; } }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function tone(freq, dur, type, gain, slideTo) {
  if (muted) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const osc = ctx.createOscillator(); const amp = ctx.createGain();
  osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  amp.gain.setValueAtTime(gain || 0.08, ctx.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  osc.connect(amp); amp.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + dur + 0.02);
}
function noiseBurst(dur, gain, low) {
  if (muted) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = low || 900;
  const amp = ctx.createGain(); amp.gain.value = gain || 0.12;
  src.connect(filter); filter.connect(amp); amp.connect(ctx.destination); src.start();
}
const SFX = {
  card() { noiseBurst(0.08, 0.06, 2400); tone(520, 0.07, 'triangle', 0.04, 760); },
  hit() { noiseBurst(0.16, 0.16, 700); tone(120, 0.18, 'sawtooth', 0.07, 55); },
  bigHit() { noiseBurst(0.3, 0.22, 500); tone(90, 0.32, 'sawtooth', 0.1, 40); },
  block() { tone(240, 0.12, 'square', 0.045, 180); },
  burn() { noiseBurst(0.45, 0.14, 1200); tone(180, 0.4, 'sine', 0.06, 620); },
  coin() { tone(1180, 0.09, 'sine', 0.05); setTimeout(() => tone(1560, 0.14, 'sine', 0.05), 70); },
  hurt() { tone(200, 0.2, 'sawtooth', 0.08, 90); },
  heal() { tone(520, 0.25, 'sine', 0.05, 780); },
  turn() { tone(392, 0.12, 'triangle', 0.05); setTimeout(() => tone(587, 0.16, 'triangle', 0.05), 90); },
  sweep() { noiseBurst(0.26, 0.1, 2600); tone(880, 0.22, 'sine', 0.035, 330); },
  win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.06), i * 130)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.35, 'sine', 0.06), i * 160)); },
  click() { tone(700, 0.05, 'triangle', 0.03); },
  combo() { [660, 880, 1100].forEach((f, i) => setTimeout(() => tone(f, 0.12, 'triangle', 0.055), i * 55)); },
  thorns() { noiseBurst(0.1, 0.08, 3200); tone(1400, 0.08, 'square', 0.03, 900); },
};
