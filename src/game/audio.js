/* Sons synthétisés (Web Audio). */
import { S } from './state.js';

export const SFX = {
  ctx: null,
  ensure() { if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { try { this.ctx = new AC(); } catch (e) { this.ctx = null; } } } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(freq, dur = 0.1, type = 'triangle', gain = 0.06, delay = 0) {
    if (S.muted) return; this.ensure(); if (!this.ctx) return;
    const t = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  },
  click() { this.tone(580, 0.05, 'triangle', 0.045); },
  warn() { this.tone(240, 0.16, 'triangle', 0.06); this.tone(190, 0.2, 'sine', 0.045, 0.07); },
  ok() { [523.25, 659.25, 783.99].forEach((f, i) => this.tone(f, 0.18, 'sine', 0.075, i * 0.07)); this.tone(1046.5, 0.34, 'triangle', 0.06, 0.21); },
  talk() { this.tone(420, 0.06, 'sine', 0.04); this.tone(520, 0.06, 'sine', 0.04, 0.07); }
};
