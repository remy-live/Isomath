/* Ce que l'on voit quand on vise au golf (game/golf.js) : le rapporteur autour de la balle, l'aiguille, le drapeau à atteindre et l'échelle. Vu de dessus, les angles dessinés sont les vrais. */
import { TAU } from '../core/util.js';
import { toWorld } from '../game/coords.js';
import { balle, GOLF, trouDe } from '../game/golf.js';

const RAYON = 1.0;
/* le rayon du rapporteur à l'écran, en pixels : la vue lui garde sa place (ui/golf-panel.js) */
export const rayonRapporteur = (w, h) => Math.max(64, Math.min(118, Math.min(w, h) * 0.2));
export function drawGolf(c, cam, vis, t) {
  if (!GOLF.on) return;
  const T = trouDe(), [fx, fy] = toWorld(T.a), f = cam.proj(fx, fy, 0), D = 5.5 + 1.5 * Math.sin(t * 5);
  c.save(); c.lineWidth = 3; c.strokeStyle = '#dc2626'; c.beginPath(); c.arc(f.x, f.y, 11 + D, 0, TAU); c.stroke();
  if (!GOLF.vol) {
    const [bx, by] = toWorld(GOLF.b), o = cam.proj(bx, by, 0), R = rayonRapporteur(vis.W, vis.H), P = (a, r) => { const q = cam.proj(bx + Math.cos(a) * RAYON, by + Math.sin(a) * RAYON, 0), l = Math.hypot(q.x - o.x, q.y - o.y) || 1; return [o.x + (q.x - o.x) / l * r, o.y + (q.y - o.y) / l * r]; };
    /* la couronne graduée : un trait tous les 10°, un nombre tous les 30° */
    c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.arc(o.x, o.y, R, 0, TAU); c.arc(o.x, o.y, R - 27, 0, TAU, true); c.fill(); c.strokeStyle = 'rgba(15,23,42,0.55)'; c.lineWidth = 1.4; for (const r of [R, R - 27]) { c.beginPath(); c.arc(o.x, o.y, r, 0, TAU); c.stroke(); }
    for (let d = 0; d < 360; d += 10) { const a = d * Math.PI / 180, long = d % 30 === 0; c.lineWidth = long ? 2.4 : 1.3; c.strokeStyle = long ? '#0f172a' : '#475569'; c.beginPath(); c.moveTo(...P(a, R)); c.lineTo(...P(a, R - (long ? 9 : 6))); c.stroke(); }
    c.font = '800 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#0f172a'; for (let d = 0; d < 360; d += 30) { const q = P(d * Math.PI / 180, R - 17.5); c.fillText(String(d), q[0], q[1]); }
    /* l'angle, depuis 0°, et l'aiguille */
    const g = GOLF.angle * Math.PI / 180; c.fillStyle = 'rgba(37,99,235,0.2)'; c.beginPath(); c.moveTo(o.x, o.y); for (let k = 0; k <= 48; k++) c.lineTo(...P(g * k / 48, R - 28)); c.closePath(); c.fill();
    c.strokeStyle = '#64748b'; c.lineWidth = 2; c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(...P(0, R)); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(...P(g, R + 12)); c.stroke(); c.strokeStyle = '#1d4ed8'; c.lineWidth = 4; c.stroke();
    const p = P(g, R + 22), w = P(g + 0.09, R + 10), z = P(g - 0.09, R + 10); c.fillStyle = '#1d4ed8'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(...p); c.lineTo(...w); c.lineTo(...z); c.closePath(); c.stroke(); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = '#0f172a'; c.lineWidth = 2; c.beginPath(); c.arc(o.x, o.y, 6, 0, TAU); c.fill(); c.stroke();
    /* l'échelle : cinq carreaux, 50 m */
    const a0 = cam.proj(bx, by, 0), a1 = cam.proj(bx + 5, by, 0), L = Math.hypot(a1.x - a0.x, a1.y - a0.y), x0 = 16, y0 = 40; c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(x0 - 8, y0 - 20, L + 16, 30, 8); c.fill(); c.strokeStyle = '#0f172a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x0, y0 - 4); c.lineTo(x0, y0 + 4); c.lineTo(x0 + L, y0 + 4); c.lineTo(x0 + L, y0 - 4); c.stroke(); c.fillStyle = '#0f172a'; c.font = '800 12px sans-serif'; c.textAlign = 'center'; c.fillText('50 m', x0 + L / 2, y0 - 6);
  }
  else enVol(c, cam);
  c.fillStyle = '#dc2626'; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.font = '900 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const txt = `Trou ${GOLF.i + 1}`, l = c.measureText(txt).width + 16, y = f.y - 34; c.beginPath(); c.roundRect(f.x - l / 2, y - 11, l, 22, 11); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillText(txt, f.x, y + 0.5); c.restore();
}
/* la balle en l'air : sa courbe en pointillés, son ombre au sol, et la balle, assez grosse pour qu'on la suive */
function enVol(c, cam) {
  const { de, a, h, t, dur } = GOLF.vol, u = Math.min(1, t / dur), en = k => { const [x, y] = toWorld([de[0] + (a[0] - de[0]) * k, de[1] + (a[1] - de[1]) * k]); return cam.proj(x, y, 4 * h * k * (1 - k)); };
  c.setLineDash([7, 7]); c.lineCap = 'round'; for (const [col, l] of [['rgba(15,23,42,0.35)', 5], ['#fff', 3]]) { c.strokeStyle = col; c.lineWidth = l; c.beginPath(); for (let k = 0; k <= 30; k++) { const q = en(u * k / 30); if (k) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } c.stroke(); } c.setLineDash([]);
  const [x, y, z] = balle(), w = toWorld([x, y]), s = cam.proj(w[0], w[1], 0), b = cam.proj(w[0], w[1], z); c.fillStyle = 'rgba(15,23,42,0.35)'; c.beginPath(); c.ellipse(s.x, s.y, 7, 4, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = '#0f172a'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, 7.5, 0, TAU); c.fill(); c.stroke();
}
