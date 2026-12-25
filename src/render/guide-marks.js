/* Les repères du guide, dessinés sur la scène : la ligne rouge d'une abscisse, la ligne bleue d'une ordonnée, chacune partant de son nombre,
   le rond jaune où aller, l'étiquette qui dit où est le détective, le médaillon du chat. Réglés par game/depart.js et game/simple.js. */
import { fmtCoord, TAU } from '../core/util.js';
import { toMath, toWorld } from '../game/coords.js';
import { DEPART } from '../game/ile.js';
import { axesShown, PLAN } from '../game/plan.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { guideRoom } from '../ui/guide.js';

/* red, blue : l'abscisse et l'ordonnée à montrer ; ring : le point où aller (repère de l'énigme) ; me : l'étiquette du détective, arrondie à unit ; medal : { x, y, z, text } ;
   faces : vus de dessus, le détective et le chat ne sont que des chapeaux ; on pose leur portrait à leur place, comme des pions */
export const MARKS = { red: null, blue: null, ring: null, me: false, unit: 1, medal: null, faces: false };
export const clearMarks = () => Object.assign(MARKS, { red: null, blue: null, ring: null, medal: null, faces: false });

const RED = '#d13448', BLUE = '#1f6feb';

function badge(c, q, txt, col, r) {
  c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(q.x, q.y, r, 0, TAU); c.fill(); c.stroke();
  c.fillStyle = '#fff'; c.font = `900 ${Math.round(r * 1.15)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, q.x, q.y + 1);
}

/* « (3 ; 5) », le 3 en rouge et le 5 en bleu, dans une pastille blanche */
function pointTag(c, x, y, a, b, size) {
  c.font = `900 ${size}px sans-serif`; c.textBaseline = 'middle'; c.textAlign = 'left';
  const parts = [['(', '#17202a'], [fmtCoord(a), RED], [' ; ', '#17202a'], [fmtCoord(b), BLUE], [')', '#17202a']], w = parts.reduce((s, p) => s + c.measureText(p[0]).width, 0), h = size * 1.6;
  c.fillStyle = '#fff'; c.strokeStyle = 'rgba(15,23,42,0.35)'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x - w / 2 - 9, y - h / 2, w + 18, h, h / 2); c.fill(); c.stroke();
  let u = x - w / 2; for (const [t, col] of parts) { c.fillStyle = col; c.fillText(t, u, y + 1); u += c.measureText(t).width; }
}

/* les portraits, dans un rond de rayon r */
const disc = (c, x, y, r, bg, ring) => { c.fillStyle = 'rgba(15,23,42,0.25)'; c.beginPath(); c.ellipse(x, y + r * 0.95, r * 0.8, r * 0.22, 0, 0, TAU); c.fill(); c.fillStyle = bg; c.strokeStyle = ring; c.lineWidth = r * 0.16; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); };
const blob = (c, col, x, y, rx, ry, a = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
const shape = (c, col, pts) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
function detectiveFace(c, x, y, r) {
  disc(c, x, y, r, '#dbeafe', '#1f6feb'); c.save(); c.translate(x, y); c.scale(r, r); c.beginPath(); c.arc(0, 0, 0.92, 0, TAU); c.clip();
  shape(c, '#c9a26b', [[-0.8, 1], [-0.45, 0.42], [0.45, 0.42], [0.8, 1]]); shape(c, '#b91c1c', [[-0.2, 0.45], [0.2, 0.45], [0, 0.95]]);
  blob(c, '#f3d2c1', 0, 0.12, 0.42, 0.44); blob(c, '#17202a', -0.16, 0.12, 0.055, 0.075); blob(c, '#17202a', 0.16, 0.12, 0.055, 0.075);
  c.strokeStyle = '#7f1d1d'; c.lineWidth = 0.06; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0.22, 0.15, 0.35, Math.PI - 0.35); c.stroke();
  blob(c, '#4a3729', 0, -0.2, 0.72, 0.15); shape(c, '#5b4636', [[-0.42, -0.2], [-0.34, -0.72], [0.34, -0.72], [0.42, -0.2]]); shape(c, '#b91c1c', [[-0.415, -0.22], [-0.395, -0.36], [0.395, -0.36], [0.415, -0.22]]); c.restore();
}
function catFace(c, x, y, r) {
  disc(c, x, y, r, '#fef3c7', '#f59e0b'); c.save(); c.translate(x, y); c.scale(r, r);
  for (const s of [-1, 1]) { shape(c, '#e7e5e4', [[s * 0.56, 0], [s * 0.52, -0.66], [s * 0.1, -0.34]]); shape(c, '#fda4af', [[s * 0.46, -0.14], [s * 0.46, -0.5], [s * 0.22, -0.32]]); }
  blob(c, '#f5f5f4', 0, 0.12, 0.6, 0.52); blob(c, '#374151', 0, -0.02, 0.57, 0.17); for (const s of [-1, 1]) { blob(c, '#fff', s * 0.22, -0.02, 0.12, 0.1); blob(c, '#17202a', s * 0.22, -0.02, 0.05, 0.08); }
  blob(c, '#fb7185', 0, 0.24, 0.075, 0.05); c.strokeStyle = '#57534e'; c.lineWidth = 0.045; c.lineCap = 'round'; for (const s of [-1, 1]) for (const d of [-0.06, 0.06]) { c.beginPath(); c.moveTo(s * 0.26, 0.3 + d); c.lineTo(s * 0.62, 0.28 + d * 2); c.stroke(); }
  c.restore();
}

/* le point où aller est hors de l'écran : une flèche au bord, du bon côté */
function awayArrow(c, vis, q, t) {
  const pad = 46, cx = vis.W / 2, cy = vis.H * 0.4, dx = q.x - cx, dy = q.y - cy, k = Math.min((vis.W / 2 - pad) / Math.abs(dx || 1e-6), (vis.H * 0.4 - pad - 20) / Math.abs(dy || 1e-6)); if (k >= 1) return false;
  c.save(); c.translate(cx + dx * k, cy + dy * k); c.rotate(Math.atan2(dy, dx)); c.translate(5 * Math.sin(t * 6), 0); c.fillStyle = '#facc15'; c.strokeStyle = '#92400e'; c.lineWidth = 3; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(26, 0); c.lineTo(-2, -24); c.lineTo(-2, -10); c.lineTo(-26, -10); c.lineTo(-26, 10); c.lineTo(-2, 10); c.lineTo(-2, 24); c.closePath(); c.fill(); c.stroke(); c.restore(); return true;
}

/* Vu de dessus : le nom de chaque axe le long de ses nombres (au départ, seulement quand il a poussé), et sur le plan (game/plan.js) les nombres, écrits à l'écran,
   qui restent au bord quand on déplace la vue, et les deux traits qui relient le détective à ses coordonnées */
const word = (c, txt, x, y, size, col, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.font = `900 ${size}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = size * 0.34; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };
function axisNames(c, cam) {
  const { ox, oy } = W.C.math, A1 = W.C.land[1], [kx, ky] = W.axes.map(a => a.k), size = Math.max(14, Math.min(20, cam.scale * 0.36)), out = Math.max(34, cam.scale * 1.02), O = cam.proj(ox, oy, 0), E = cam.proj(A1, A1, 0);
  if (kx === 1) word(c, 'axe des abscisses', (Math.max(O.x, 0) + E.x) / 2, O.y + out, size, RED); if (ky === 1) word(c, 'axe des ordonnées', Math.max(size * 0.8, O.x - out), (O.y + E.y) / 2, size, BLUE, -Math.PI / 2);
}
function planRules(c, cam) {
  const C = W.C, P = W.player, { ox, oy } = C.math, [A0, A1] = C.land, r = guideRoom(), O = cam.proj(ox, oy, 0), D = cam.proj(P.x, P.y, 0), step = cam.scale >= 23 ? 1 : 3, size = Math.max(14, Math.min(20, cam.scale * 0.42)), W1 = r.w, H1 = 24 + r.h;
  const y = Math.max(74, Math.min(H1 - size, O.y + size)), x = Math.max(size * 0.8, Math.min(W1 - size, O.x - size * 0.95));
  c.setLineDash([7, 6]); c.lineWidth = 3; for (const [q, col] of [[{ x: D.x, y: O.y }, RED], [{ x: O.x, y: D.y }, BLUE]]) { c.strokeStyle = col; c.beginPath(); c.moveTo(D.x, D.y); c.lineTo(q.x, q.y); c.stroke(); } c.setLineDash([]);
  for (let i = A0; i <= A1; i++) {
    const n = i - ox, m = i - oy, q = cam.proj(i, i, 0);
    if (n && n % step === 0 && q.x > x + size * 0.6 && q.x < W1 - 6) word(c, fmtCoord(n), q.x, y, size, RED);
    if (m && m % step === 0 && q.y < y - size * 0.8 && q.y > 60) word(c, fmtCoord(m), x, q.y, size, BLUE);
  }
  word(c, 'O', x, y, size, '#17202a');
}

/* la place de l'étiquette du détective, à l'écran : au-dessus de sa tête, ou de son portrait */
const faceR = cam => Math.max(22, cam.scale * 0.34);
function meSpot(cam) { const P = W.player, q = cam.proj(P.x, P.y, P.z + 0.5 * (P.sc || 1)); return [q.x, q.y - (MARKS.faces ? faceR(cam) + 18 : PLAN.on ? 40 : 32)]; }
/* cette place, à garder libre des noms de lieux (render/overlay.js) ; null : pas d'étiquette */
export function meBox(cam) { if (!MARKS.me || S.dlg) return null; const [x, y] = meSpot(cam); return [x - 52, y - 14, x + 52, y + 14]; }

export function drawGuideMarks(c, cam, vis, t) {
  const C = W.C, P = W.player, [A0, A1] = C.land, pr = (x, y, z = 0.05) => cam.proj(x, y, z), k = 0.5 + 0.5 * Math.sin(t * 4), big = Math.max(17, cam.scale * 0.25), face = faceR(cam);
  const line = (a, b, col) => { const p = pr(...a), q = pr(...b); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 9; c.setLineDash([]); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke();
    c.strokeStyle = col; c.lineWidth = 5; c.setLineDash([12, 10]); c.lineDashOffset = -t * 30; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); c.setLineDash([]); c.lineDashOffset = 0; };
  if (DEPART.on && MARKS.faces) axisNames(c, cam);
  if (PLAN.on && axesShown()) planRules(c, cam);
  if (MARKS.red !== null) { const x = C.math.ox + MARKS.red; line([x, C.math.oy], [x, A1], RED); badge(c, pr(x, C.math.oy - 0.5), fmtCoord(MARKS.red), RED, big + 3 * k); }
  if (MARKS.blue !== null) { const y = C.math.oy + MARKS.blue; line([C.math.ox, y], [A1, y], BLUE); badge(c, pr(C.math.ox - 0.5, y), fmtCoord(MARKS.blue), BLUE, big + 3 * k); }
  const goal = MARKS.ring && toWorld(MARKS.ring);
  if (goal && (DEPART.on || !awayArrow(c, vis, pr(goal[0], goal[1]), t))) {   /* le départ montre toujours toute l'île */
    const q = pr(goal[0], goal[1]), r = Math.max(20, cam.scale * 0.42), f = Math.max(0.35, Math.sin(cam.pitch));
    c.fillStyle = 'rgba(250,204,21,0.45)'; c.strokeStyle = '#f59e0b'; c.lineWidth = 4; c.beginPath(); c.ellipse(q.x, q.y, r * 0.8, r * 0.8 * f, 0, 0, TAU); c.fill(); c.stroke();
    const u = (t * 0.9) % 1; c.globalAlpha = 1 - u; c.lineWidth = 3; c.beginPath(); c.ellipse(q.x, q.y, r * (0.8 + u * 0.7), r * (0.8 + u * 0.7) * f, 0, 0, TAU); c.stroke(); c.globalAlpha = 1;
  }
  if (MARKS.faces) { for (const k of W.pets) { const q = pr(k.x, k.y); catFace(c, q.x, q.y - Math.abs(Math.sin(k.phase * 0.5)) * 4, face * 0.87); } const q = pr(P.x, P.y); detectiveFace(c, q.x, q.y - Math.abs(Math.sin(P.phase)) * 3 * P.mv, face); }
  else if (PLAN.on) { const q = pr(P.x, P.y); detectiveFace(c, q.x, q.y, Math.max(17, Math.min(26, cam.scale * 0.5))); }
  if (MARKS.me && !S.dlg) {   /* où est le détective, au plus près : l'étiquette change pendant qu'il marche */
    const m = toMath(P.x, P.y), [x, y] = meSpot(cam); pointTag(c, x, y, Math.round(m[0] / MARKS.unit) * MARKS.unit, Math.round(m[1] / MARKS.unit) * MARKS.unit, 16);
  }
  if (MARKS.medal) {   /* une médaille d'or : de loin, un point qui brille ; de près, on lit ce qui y est gravé */
    const m = MARKS.medal, q = pr(m.x, m.y, m.z), r = cam.scale * 0.27;
    c.fillStyle = '#fbbf24'; c.strokeStyle = '#92400e'; c.lineWidth = Math.max(1, r * 0.09); c.beginPath(); c.arc(q.x, q.y, r, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#451a03'; c.font = `900 ${(r * 0.56).toFixed(1)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m.text, q.x, q.y + 0.5);
  }
}
