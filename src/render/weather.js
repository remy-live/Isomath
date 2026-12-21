/* Météo, dessinée par-dessus la scène sur le calque 2D : pluie, neige, brouillard, orage, vent.
   ★ Pour ajouter une météo : une entrée dans WEATHERS et son dessin dans drawWeather. */
import { TAU } from '../core/util.js';

export const WEATHERS = [
  { id: 'beau', label: '☀️ Beau temps' },
  { id: 'pluie', label: '🌧️ Pluie' },
  { id: 'neige', label: '❄️ Neige' },
  { id: 'brouillard', label: '🌫️ Brouillard' },
  { id: 'orage', label: '⛈️ Orage' },
  { id: 'vent', label: '🍂 Vent' },
  { id: 'petales', label: '🌸 Pétales' }
];

const FX = { id: null, parts: [], flash: 0, nextFlash: 3 };

/* particules en coordonnées d'écran (0..1), recréées quand la météo change */
function reset(id) {
  FX.id = id; FX.flash = 0; FX.nextFlash = 2 + Math.random() * 4;
  const n = { pluie: 170, orage: 260, neige: 150, vent: 45, petales: 70 }[id] || 0;
  FX.parts = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 0.8, a: Math.random() * TAU, r: Math.random() }));
}

export function drawWeather(c, vis, dt, id) {
  if (!id || id === 'beau') return;
  if (FX.id !== id) reset(id);
  const Wd = vis.W, H = vis.H;
  if (id === 'pluie' || id === 'orage') {
    c.fillStyle = id === 'orage' ? 'rgba(20,28,45,0.24)' : 'rgba(40,55,80,0.12)'; c.fillRect(0, 0, Wd, H);
    c.strokeStyle = 'rgba(214,226,244,0.8)'; c.lineWidth = 1.5; c.beginPath();
    const sp = id === 'orage' ? 1.5 : 1.15, wind = id === 'orage' ? 0.28 : 0.14;
    for (const p of FX.parts) {
      p.y += dt * sp * p.s; p.x += dt * sp * p.s * wind * (H / Wd);
      if (p.y > 1) { p.y -= 1.05; p.x = Math.random(); } if (p.x > 1) p.x -= 1;
      const x = p.x * Wd, y = p.y * H, L = 14 * p.s;
      c.moveTo(x, y); c.lineTo(x - L * wind, y - L);
    }
    c.stroke();
    if (id === 'orage') {   /* éclairs de temps en temps */
      FX.nextFlash -= dt;
      if (FX.nextFlash <= 0) { FX.flash = 1; FX.nextFlash = 4 + Math.random() * 6; }
      if (FX.flash > 0) { c.fillStyle = `rgba(255,255,255,${(FX.flash * 0.55).toFixed(3)})`; c.fillRect(0, 0, Wd, H); FX.flash -= dt * 2.2; }
    }
  } else if (id === 'neige') {
    c.fillStyle = 'rgba(235,242,250,0.10)'; c.fillRect(0, 0, Wd, H);
    c.fillStyle = 'rgba(255,255,255,0.92)';
    for (const p of FX.parts) {
      p.a += dt * (0.8 + p.r); p.y += dt * 0.07 * p.s; p.x += Math.sin(p.a) * dt * 0.012;
      if (p.y > 1) { p.y -= 1.02; p.x = Math.random(); }
      c.beginPath(); c.arc(p.x * Wd, p.y * H, 1.4 + p.s * 1.8, 0, TAU); c.fill();
    }
  } else if (id === 'brouillard') {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(236,240,244,0.82)'); g.addColorStop(0.45, 'rgba(236,240,244,0.45)'); g.addColorStop(1, 'rgba(236,240,244,0.28)');
    c.fillStyle = g; c.fillRect(0, 0, Wd, H);
  } else if (id === 'petales') {   /* pétales roses et blancs qui tombent en tournoyant */
    for (const p of FX.parts) {
      p.a += dt * (1.2 + p.r * 2); p.y += dt * 0.05 * p.s; p.x += (Math.sin(p.a) * 0.02 + 0.012) * dt;
      if (p.y > 1.02) { p.y = -0.02; p.x = Math.random(); } if (p.x > 1.02) p.x -= 1.04;
      c.save(); c.translate(p.x * Wd, p.y * H); c.rotate(p.a); c.fillStyle = p.r < 0.6 ? '#f9a8d4' : p.r < 0.85 ? '#fdf2f8' : '#f472b6';
      c.beginPath(); c.ellipse(0, 0, 4.5 * p.s, 2.6 * p.s * Math.abs(Math.cos(p.a * 0.7)) + 0.6, 0, 0, TAU); c.fill(); c.restore();
    }
  } else if (id === 'vent') {
    for (const p of FX.parts) {
      p.x += dt * 0.22 * p.s; p.y += Math.sin(p.a) * dt * 0.05; p.a += dt * 3 * p.s;
      if (p.x > 1.05) { p.x = -0.05; p.y = Math.random(); }
      c.save(); c.translate(p.x * Wd, p.y * H); c.rotate(p.a); c.fillStyle = p.r < 0.5 ? '#d97706' : p.r < 0.8 ? '#b45309' : '#65a30d';
      c.fillRect(-5 * p.s, -2.5 * p.s, 10 * p.s, 5 * p.s); c.restore();
    }
  }
}
