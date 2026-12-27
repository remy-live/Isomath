/* Les sons de la course : le moteur, qui monte avec la vitesse, et une petite musique par circuit, jouée note à note (elle accélère au dernier tour). Le bouton « Son » du jeu les coupe. */
import { SFX } from '../game/audio.js';
import { S } from '../game/state.js';

let M = null;
/* v : la vitesse, de 0 à 1 (et plus avec un turbo) */
export function moteur(v, derape) {
  if (S.muted || !SFX.ctx) { couperMoteur(); return; }
  const c = SFX.ctx, t = c.currentTime;
  if (!M) { const o = c.createOscillator(), p = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; p.type = 'square'; f.type = 'lowpass'; g.gain.value = 0; o.connect(f); p.connect(f); f.connect(g); g.connect(c.destination); o.start(); p.start(); M = { o, p, f, g }; }
  const hz = 46 + 82 * v + (derape ? 9 * Math.sin(t * 60) : 0); M.o.frequency.setTargetAtTime(hz, t, 0.05); M.p.frequency.setTargetAtTime(hz * 0.502, t, 0.05); M.f.frequency.setTargetAtTime(240 + 700 * v, t, 0.06); M.g.gain.setTargetAtTime(0.012 + 0.016 * Math.min(1.3, v), t, 0.08);
}
export function couperMoteur() { if (!M) return; const { o, p, g } = M, t = SFX.ctx.currentTime; M = null; g.gain.setTargetAtTime(0, t, 0.05); o.stop(t + 0.4); p.stop(t + 0.4); }

export const BRUITS = {
  bip: () => SFX.tone(440, 0.16, 'square', 0.035), partez: () => { SFX.tone(880, 0.5, 'square', 0.045); SFX.tone(1320, 0.4, 'triangle', 0.04, 0.03); },
  juste: n => [0, 4, 7, 12].forEach((d, i) => SFX.tone(523.25 * 2 ** ((d + Math.min(n, 6)) / 12), 0.14, 'triangle', 0.07, i * 0.055)),
  faux: () => { SFX.tone(220, 0.22, 'sawtooth', 0.035); SFX.tone(155, 0.4, 'sawtooth', 0.035, 0.13); },
  piece: () => { SFX.tone(988, 0.07, 'square', 0.022); SFX.tone(1319, 0.16, 'square', 0.022, 0.06); },
  turbo: () => { for (let i = 0; i < 5; i++) SFX.tone(260 + i * 130, 0.12, 'sawtooth', 0.022, i * 0.035); }, choc: () => SFX.tone(105, 0.13, 'square', 0.05), saut: () => { SFX.tone(420, 0.12, 'sine', 0.05); SFX.tone(640, 0.2, 'sine', 0.05, 0.09); }
};

/* La musique : des accords (en demi-tons depuis la note de base), une basse, un arpège, une petite percussion ; quatre croches par temps d'accord */
const AIRS = {
  soleil: { bpm: 132, accords: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], arp: [0, 1, 2, 1, 3, 2, 1, 2] },
  cimes: { bpm: 126, accords: [[0, 3, 7], [5, 9, 12], [10, 14, 17], [7, 10, 14]], arp: [0, 2, 1, 2, 3, 2, 1, 2] },
  nuit: { bpm: 122, accords: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]], arp: [0, 1, 2, 3, 2, 1, 0, 2] },
  lave: { bpm: 138, accords: [[0, 3, 7], [1, 5, 8], [0, 3, 7], [10, 13, 17]], arp: [0, 0, 2, 0, 1, 0, 3, 2] },
  tamtam: { bpm: 124, accords: [[0, 3, 7], [0, 3, 7], [5, 8, 12], [3, 7, 10]], arp: [0, 2, 1, 0, 3, 1, 2, 1] },
  desert: { bpm: 116, accords: [[0, 4, 7], [1, 5, 8], [0, 4, 7], [10, 13, 17]], arp: [0, 1, 2, 3, 2, 1, 2, 0] },
  sucre: { bpm: 140, accords: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], arp: [0, 2, 1, 2, 3, 2, 1, 2] },
  abysses: { bpm: 108, accords: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], arp: [0, 1, 2, 3, 1, 2, 3, 2] },
  fantomes: { bpm: 120, accords: [[0, 3, 7], [6, 9, 12], [5, 8, 12], [7, 11, 14]], arp: [0, 2, 3, 1, 0, 3, 2, 1] },
  etoiles: { bpm: 128, accords: [[0, 4, 7], [2, 6, 9], [4, 7, 11], [2, 6, 9]], arp: [0, 2, 3, 2, 1, 3, 2, 1] }
};
let air = null;
export function lancerMusique([base, nom]) { air = { base, ...AIRS[nom], n: 0, t: 0 }; }
export const arreterMusique = () => { air = null; };
export const pauseMusique = () => { if (air) air.t = 0; };
/* à chaque image : on programme les notes du prochain quart de seconde ; vite : le dernier tour */
export function tickMusique(vite) {
  if (!air || S.muted || !SFX.ctx) return; const now = SFX.ctx.currentTime, croche = 30 / air.bpm * (vite ? 0.86 : 1); if (air.t < now) air.t = now + 0.05;
  while (air.t < now + 0.25) {
    const A = air.accords[Math.floor(air.n / 8) % 4], k = air.n % 8, hz = d => 440 * 2 ** ((air.base + d - 69) / 12), q = air.arp[k], retard = air.t - now, haut = Math.floor(air.n / 32) % 2;
    SFX.tone(hz((q === 3 ? A[0] + 12 : A[q]) + 12 + (haut && k % 4 === 0 ? 12 : 0)), croche * 0.9, 'triangle', 0.024, retard);
    if (k % 2 === 0) SFX.tone(hz(A[0] - 12 + (k === 6 ? 7 : 0)), croche * 1.5, 'triangle', 0.04, retard);
    if (k % 4 === 2) SFX.tone(3200, 0.03, 'square', 0.006, retard); if (k % 4 === 0) SFX.tone(82, 0.09, 'sine', 0.06, retard);
    air.n++; air.t += croche;
  }
}
