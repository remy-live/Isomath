/* La trousse du brouillon : règle, équerre, compas et rapporteur, posés sur le plan et manipulés à la main.
   Le compas, le rapporteur et l'équerre reprennent ceux de GéoMaster (mêmes formes, mêmes couleurs, mêmes prises) ;
   L'équerre aussi, mais graduée en carreaux ; la règle est dessinée pour le plan : graduée en carreaux, sans afficher de mesure (on lit les graduations).

   Un instrument est décrit dans le repère du monde : { on, x, y, a } (a : angle en radians, sens direct) plus sa taille
   (len pour la règle, a1 et b1 pour l'équerre, r pour le compas), en carreaux.
   Son dessin et ses zones de prise se calculent dans un plan de référence de trousseRef() pixels de côté : k = pixels par carreau. view : le carré du monde montré, [x0, y0, côté].
   Repère local d'un instrument : origine sur son point de pose, x le long de l'instrument, y vers le bas de l'écran. */
import { $ } from '../core/dom.js';
import { clamp, fmtCoord, TAU } from '../core/util.js';

export const TROUSSE = { ruler: { on: false }, square: { on: false }, prot: { on: false }, compass: { on: false }, magnet: true };
export const TROUSSE_KINDS = ['ruler', 'square', 'prot', 'compass'];   /* ordre de dessin : le compas par-dessus */
/* sur un petit écran, le plan est réduit : ce qui se lit y est écrit plus gros, et ce qui se prend au doigt y est plus grand */
export const texte = () => clamp(620 / ($('draftCv').clientWidth || 620), 1, 1.8);
const trousseRef = () => 1024 / texte();
export const trousseK = view => trousseRef() / view[2];

const RULER_H = 58, RULER_M = 26, GRIP = 60, PROT_R = 200, SQ_BTN = 56, CF = 1.5;   /* GRIP : l'écart entre deux prises ; CF : le compas de GéoMaster, agrandi pour le doigt */
const INK = '#1c1917', WOOD = 'rgba(245, 236, 217, 0.9)', EDGE = '#8a4b2f';

export function trousseOff() { for (const kd of TROUSSE_KINDS) TROUSSE[kd] = { on: false }; }

/* pose un instrument à un endroit lisible du plan [x0, y0, côté], sur des nœuds du quadrillage */
export function trousseToggle(kind, [x0, y0, size]) {
  if (TROUSSE[kind].on) { TROUSSE[kind] = { on: false }; return; }
  const at = (fx, fy) => ({ on: true, x: Math.round(x0 + size * fx), y: Math.round(y0 + size * fy), a: 0 });
  if (kind === 'ruler') TROUSSE.ruler = { ...at(0.22, 0.3), len: Math.max(2, Math.round(size * 0.45)) };
  else if (kind === 'square') TROUSSE.square = { ...at(0.3, 0.55), a1: Math.max(2, Math.round(size * 0.33)), b1: Math.max(2, Math.round(size * 0.28)), snap: false };
  else if (kind === 'compass') TROUSSE.compass = { ...at(0.5, 0.4), r: Math.max(1, Math.round(size * 0.17)) };
  else TROUSSE.prot = { ...at(0.5, 0.4), locked: false, rev: true, dbl: false };
}

/* monde → repère local (pixels de référence) et retour */
export function toLocalPx(o, p, k) {
  const dx = (p[0] - o.x) * k, dy = (p[1] - o.y) * k, ca = Math.cos(o.a), sa = Math.sin(o.a);
  return [dx * ca + dy * sa, dx * sa - dy * ca];
}

const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1, t = clamp(((px - ax) * dx + (py - ay) * dy) / L, 0, 1); return Math.hypot(ax + dx * t - px, ay + dy * t - py); };

/* tête du compas : les branches s'allongent quand l'écartement dépasse leur longueur (comme dans GéoMaster) */
function compassShape(o, k) {
  const R = o.r * k / CF, leg = Math.max(170, R / 2 + 20), h = Math.sqrt(leg * leg - R * R / 4);
  return { R, h, hx: R / 2, hy: -h, pas: { x: R + 32, y: -35, r: 13 } };
}

/* Les prises d'un instrument qu'on a allongé restent dans le plan : elles reculent le long de son bord quand son bout en sort, et l'on peut toujours les saisir.
   Jusqu'où aller dans le plan, en pixels, en partant du point local (0, y) dans la direction a (en radians, dans le monde) */
function room(o, y, a, k, [x0, y0, size]) {
  const m = 24 / k, d = [Math.cos(a), Math.sin(a)], from = [o.x + Math.sin(o.a) * y / k, o.y - Math.cos(o.a) * y / k], lo = [x0, y0];
  return Math.min(...[0, 1].map(i => (Math.abs(d[i]) < 1e-6 ? Infinity : ((d[i] > 0 ? lo[i] + size - m : lo[i] + m) - from[i]) / d[i]))) * k;
}
/* au bout de la règle : l'allonger, puis la tourner (leurs abscisses) */
function rulerGrips(o, k, view) {
  const turn = Math.max(GRIP * 2, Math.min(o.len * k + RULER_M + GRIP * 1.5, room(o, RULER_H / 2, o.a, k, view))); return { stretch: turn - GRIP, turn };
}
/* l'équerre : une prise pour tourner au bout de chaque côté (a et b : à quelle distance de l'angle droit), une pour l'agrandir contre le milieu du grand côté */
function squareGrips(o, k, view) {
  const A = o.a1 * k, B = o.b1 * k, h = Math.hypot(A, B), far = (L, a) => Math.max(GRIP * 2, Math.min(L + 28, room(o, 0, a, k, view)));
  return { a: far(A, o.a), b: far(B, o.a + Math.PI / 2), stretch: [A / 2 + 28 * B / h, -B / 2 - 28 * A / h] };
}
/* où le doigt a-t-il pris l'instrument ? → nom de la prise, ou null */
export function trousseHit(kind, p, view) {
  const o = TROUSSE[kind], k = trousseK(view); if (!o.on) return null;
  const [lx, ly] = toLocalPx(o, p, k);
  if (kind === 'ruler') {
    const L = o.len * k;
    const g = rulerGrips(o, k, view), near = x => Math.hypot(lx - x, ly - RULER_H / 2) < GRIP / 2 + 3; if (near(g.turn)) return 'rotate'; if (near(g.stretch)) return 'resize';
    return lx >= -RULER_M && lx <= L + RULER_M && ly >= 0 && ly <= RULER_H ? 'move' : null;
  }
  if (kind === 'square') {
    const A = o.a1 * k, B = o.b1 * k;
    if (Math.hypot(lx - SQ_BTN, ly + SQ_BTN) < 22) return 'flip';
    const g = squareGrips(o, k, view), near = (x, y) => Math.hypot(lx - x, ly - y) < GRIP / 2 + 3; if (near(...g.stretch)) return 'resize'; if (near(g.a, 0) || near(0, -g.b)) return 'rotate';
    return lx >= -6 && ly <= 6 && lx / A - ly / B <= 1.03 ? 'move' : null;
  }
  if (kind === 'compass') {
    const x = lx / CF, y = ly / CF, s = compassShape(o, k);
    if (Math.hypot(x - s.pas.x, y - s.pas.y) < s.pas.r + 9) return 'resize';
    if (Math.hypot(x - s.hx, y - (s.hy - 25)) < 20) return 'rotate';
    if (segDist(x, y, s.R, 4, s.R, -73) < 20 || Math.hypot(x - s.R, y + 35) < 18) return 'trace';
    if (segDist(x, y, s.hx, s.hy - 30, 0, 0) < 15) return 'move';
    return segDist(x, y, s.hx, s.hy, s.R, -25) < 20 ? 'turn' : null;   /* la branche du crayon : tourner sans tracer */
  }
  const d = Math.hypot(lx, ly);
  if (Math.abs(lx) < 17) { if (ly > -63 && ly < -33) return 'lock'; if (ly > -95 && ly <= -65) return 'swap'; if (ly > -127 && ly <= -97) return 'dbl'; }
  if (o.locked) return d > PROT_R - 46 && d < PROT_R + 18 && ly <= 0 ? 'mark' : null;   /* verrouillé : le bord sert à marquer la graduation */
  if (Math.hypot(Math.abs(lx) - (PROT_R + 26), ly) < 26) return 'rotate';
  if (d > PROT_R - 34 && d < PROT_R + 12 && ly < 0) return 'rotate';
  return d < PROT_R && ly <= 16 ? 'move' : null;
}

/* bords le long desquels le stylo trace droit : { o: origine, d: direction unitaire, t0, t1 (en carreaux), perp, kind } */
export function trousseGuides() {
  const out = [], R = TROUSSE.ruler, Q = TROUSSE.square;
  if (R.on) out.push({ o: [R.x, R.y], d: [Math.cos(R.a), Math.sin(R.a)], t0: -0.4, t1: R.len + 0.4, kind: 'ruler' });
  if (Q.on) {
    out.push({ o: [Q.x, Q.y], d: [Math.cos(Q.a), Math.sin(Q.a)], t0: 0, t1: Q.a1, kind: 'square' });
    out.push({ o: [Q.x, Q.y], d: [-Math.sin(Q.a), Math.cos(Q.a)], t0: 0, t1: Q.b1, kind: 'square', perp: true });
  }
  return out;
}

/* Allonger la règle, agrandir l'équerre : le zéro ou l'angle droit ne bouge pas. from : l'instrument tel qu'on l'a pris ; d : de combien le doigt a bougé, dans le monde ; full : le côté du plan entier. */
export function stretch(kind, from, d, view, full) {
  const o = TROUSSE[kind], u = d[0] * Math.cos(o.a) + d[1] * Math.sin(o.a), v = d[1] * Math.cos(o.a) - d[0] * Math.sin(o.a);
  if (kind === 'ruler') { o.len = clamp(from.len + u, 2, Math.ceil(full * Math.SQRT2)); return; }
  const min = Math.max(2, Math.ceil(130 / trousseK(view)));   /* plus petite, ses prises se toucheraient */
  o.a1 = clamp(from.a1 + 2 * u, min, full); o.b1 = clamp(from.b1 + 2 * v, min, full);   /* la prise est au milieu du grand côté : elle suit le doigt */
}
/* au lâcher : des carreaux entiers */
export function settleSize(kind) { const o = TROUSSE[kind]; for (const q of ['len', 'a1', 'b1']) if (o[q]) o[q] = Math.round(o[q]); }

/* mine du compas, et position d'une graduation du rapporteur (deg : angle depuis son zéro géométrique, sens direct) */
export const compassTip = () => { const o = TROUSSE.compass; return [o.x + o.r * Math.cos(o.a), o.y + o.r * Math.sin(o.a)]; };
export function protMark(p, view) {
  const o = TROUSSE.prot, k = trousseK(view), raw = ((Math.atan2(p[1] - o.y, p[0] - o.x) - o.a) % TAU + TAU) % TAU;
  const deg = Math.round((raw > Math.PI * 1.5 ? 0 : Math.min(raw, Math.PI)) * 180 / Math.PI), th = o.a + deg * Math.PI / 180, d = (PROT_R + 14) / k;
  return { pt: [o.x + d * Math.cos(th), o.y + d * Math.sin(th)], label: (o.rev ? deg : 180 - deg) + '°' };
}

/* ---------- dessin ---------- */
function rotateHandle(c, x, y, s = 1.6) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.fillStyle = '#e0c3fc'; c.fill(); c.strokeStyle = '#000'; c.lineWidth = 1; c.stroke();
  c.lineWidth = 1.2; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.arc(0, 0, 4.5, 0, Math.PI * 1.5); c.stroke();
  c.beginPath(); c.moveTo(-2, -6.5); c.lineTo(0.5, -4.5); c.lineTo(-2, -2.5); c.stroke();
  c.restore();
}

/* graduations le long d'un bord : un trait par carreau, par demi-carreau, et par dixième quand il y a la place */
function graduate(c, n, k, tick, text) {
  c.strokeStyle = INK; c.fillStyle = INK; c.font = '700 15px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const fine = k >= 44;
  for (let i = 0; i <= n * 10; i++) {
    const unit = i % 10 === 0, half = i % 5 === 0; if (!half && !fine) continue;
    c.lineWidth = unit ? 1.7 : half ? 1.2 : 0.8; c.beginPath(); tick(i * k / 10, unit ? 22 : half ? 14 : 8); c.stroke();
    if (unit && i / 10 % pas(k) === 0) text(i / 10, i * k / 10);
  }
}
/* un nombre sur… : ils ne se touchent pas quand les carreaux sont petits */
const pas = k => [1, 2, 5, 10].find(n => n * k >= 24) || 20;
/* la pastille à deux flèches : écarter, allonger, agrandir */
function stretchHandle(c, x, y, r) {
  c.beginPath(); c.fillStyle = '#fff'; c.strokeStyle = '#34495e'; c.lineWidth = 1.5; c.arc(x, y, r, 0, TAU); c.fill(); c.stroke();
  c.save(); c.translate(x, y); c.scale(r / 13, r / 13); c.lineWidth = 1.8; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(-3.5, -3.5); c.lineTo(-7, 0); c.lineTo(-3.5, 3.5); c.moveTo(3.5, -3.5); c.lineTo(7, 0); c.lineTo(3.5, 3.5); c.stroke(); c.restore();
}

function drawRuler(c, o, k, view) {
  const L = o.len * k, g = rulerGrips(o, k, view);
  c.beginPath(); c.roundRect(-RULER_M, 0, L + RULER_M * 2, RULER_H, 6); c.fillStyle = WOOD; c.fill(); c.strokeStyle = EDGE; c.lineWidth = 2.6; c.stroke();
  graduate(c, o.len, k, (x, h) => { c.moveTo(x, 0); c.lineTo(x, h); }, (v, x) => c.fillText(v, x, 38));
  stretchHandle(c, g.stretch, RULER_H / 2, 23); rotateHandle(c, g.turn, RULER_H / 2, 2.8);
}

/* l'équerre de GéoMaster (style par défaut) : un gabarit qu'on regarde à travers, donc à moitié transparent et sans décor.
   Les graduations s'arrêtent là où le triangle devient trop étroit pour les loger. */
function drawSquare(c, o, k, view) {
  const A = o.a1 * k, B = o.b1 * k, fine = k >= 44, g = squareGrips(o, k, view);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(A, 0); c.lineTo(0, -B); c.closePath(); c.lineJoin = 'round';
  c.fillStyle = 'rgba(244, 233, 215, 0.5)'; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgb(140, 70, 47)'; c.stroke();
  c.fillStyle = c.strokeStyle = '#000'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 15px sans-serif';
  const edge = (len, other, tick, text) => {
    for (let i = 0; i * k / 10 <= len - 10; i++) {
      const px = i * k / 10, unit = i % 10 === 0, half = i % 5 === 0; if (other * (len - px) / len < 35) break; if (!half && !fine) continue;
      c.lineWidth = unit ? 1.5 : 1; c.beginPath(); tick(px, unit ? 14 : half ? 9 : 6); c.stroke();
      if (unit && i && i / 10 % pas(k) === 0) text(i / 10, px);
    }
  };
  const upright = (v, x, y) => { c.save(); c.translate(x, y); c.rotate(o.a); c.fillText(v, 0, 0); c.restore(); };   /* les nombres restent droits quand l'équerre tourne */
  edge(A, B, (x, h) => { c.moveTo(x, 0); c.lineTo(x, -h); }, (v, x) => upright(v, x, -26));
  edge(B, A, (y, h) => { c.moveTo(0, -y); c.lineTo(h, -y); }, (v, y) => upright(v, 26, -y));
  c.save(); c.translate(SQ_BTN, -SQ_BTN);   /* bouton : un quart de tour autour de l'angle droit */
  c.beginPath(); c.roundRect(-14, -14, 28, 28, 6); c.fillStyle = '#D97D55'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke();
  c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 6, 0, Math.PI * 1.5); c.stroke(); c.beginPath(); c.moveTo(-2, -8.5); c.lineTo(1.5, -6); c.lineTo(-2, -3.5); c.stroke(); c.restore();
  rotateHandle(c, g.a, 0, 2.4); rotateHandle(c, 0, -g.b, 2.4);
  c.save(); c.translate(...g.stretch); c.rotate(-Math.atan2(A, B)); stretchHandle(c, 0, 0, 23); c.restore();   /* ses flèches vont en travers du grand côté */
}

/* le compas de GéoMaster (style par défaut) */
const CMP = { light: '#D97D55', dark: '#A05030', joint: '#F4E9D7', pencil: '#6FA4AF', wood: '#F4E9D7', knob: '#F4E9D7', out: '#5e2a18' };
function drawCompass(c, o, k, live) {
  const s = compassShape(o, k), R = s.R;
  c.scale(CF, CF); c.lineCap = 'round'; c.lineJoin = 'round';
  const leg = (x0, y0, x1, y1) => { for (const [col, w] of [[CMP.out, 14], [CMP.light, 12]]) { c.beginPath(); c.strokeStyle = col; c.lineWidth = w; c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } };
  leg(s.hx, s.hy, 0, -15);
  c.beginPath(); c.fillStyle = '#000'; c.moveTo(-3, -15); c.lineTo(3, -15); c.lineTo(0, 0); c.fill();
  for (const [col, r] of [[CMP.out, 7], [CMP.dark, 6], [CMP.joint, 2]]) { c.beginPath(); c.fillStyle = col; c.arc(0, -15, r, 0, TAU); c.fill(); }
  leg(s.hx, s.hy, R - 6, -35);
  c.save(); c.translate(R, 0);
  c.beginPath(); c.fillStyle = '#000'; c.moveTo(0, 0); c.lineTo(1.5, -5); c.lineTo(-1.5, -5); c.fill();
  c.beginPath(); c.fillStyle = CMP.wood; c.moveTo(-1.5, -5); c.lineTo(1.5, -5); c.lineTo(5, -18); c.lineTo(-5, -18); c.fill();
  c.fillStyle = CMP.pencil; c.strokeStyle = CMP.out; c.lineWidth = 1; c.fillRect(-5, -73, 10, 55); c.strokeRect(-5, -73, 10, 55);
  c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-2, -73, 2, 55);
  c.beginPath(); c.fillStyle = CMP.dark; c.roundRect(-7, -33, 14, 16, 2); c.fill(); c.stroke();
  c.restore();
  c.lineCap = 'butt'; for (const [col, w] of [[CMP.out, 12], [CMP.light, 10]]) { c.beginPath(); c.strokeStyle = col; c.lineWidth = w; c.moveTo(R - 10, -35); c.lineTo(R, -35); c.stroke(); }
  c.lineCap = 'round';
  c.save(); c.translate(R, -35);   /* molette */
  c.beginPath(); c.fillStyle = CMP.knob; c.arc(0, 0, 14, 0, TAU); c.fill(); c.lineWidth = 1; c.strokeStyle = '#000'; c.stroke();
  c.beginPath(); c.fillStyle = CMP.dark; c.arc(0, 0, 8, 0, TAU); c.fill(); c.beginPath(); c.fillStyle = '#dfe6e9'; c.arc(0, 0, 3, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(10, 0); c.lineTo(14, 0); c.stroke(); }
  c.restore();
  c.beginPath(); c.fillStyle = CMP.light; c.arc(s.hx, s.hy, 13, 0, TAU); c.fill(); c.strokeStyle = CMP.out; c.lineWidth = 1.5; c.stroke();
  c.beginPath(); c.fillStyle = CMP.joint; c.arc(s.hx, s.hy, 5, 0, TAU); c.fill();
  rotateHandle(c, s.hx, s.hy - 25, 1.2);
  /* pastille d'ouverture : reliée à la molette, deux flèches pour écarter et resserrer */
  c.beginPath(); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2; c.moveTo(R + 12, -35); c.lineTo(s.pas.x - s.pas.r, s.pas.y); c.stroke();
  c.save(); c.translate(s.pas.x, s.pas.y); c.rotate(o.a); stretchHandle(c, 0, 0, s.pas.r); c.restore();
  if (live) {   /* l'écartement se lit pendant qu'on le règle */
    c.beginPath(); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1.5; c.setLineDash([3, 3]); c.moveTo(0, 0); c.lineTo(R, 0); c.stroke(); c.setLineDash([]);
    const txt = `${fmtCoord(o.r)} carreau${o.r >= 2 ? 'x' : ''}`;
    c.save(); c.translate(R / 2, -40); c.rotate(o.a); c.font = '700 13px sans-serif'; const w = c.measureText(txt).width + 12;
    c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(-w / 2, -12, w, 24, 4); c.fill();
    c.fillStyle = '#2c3e50'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 1); c.restore();
  }
}

/* le rapporteur de GéoMaster (style par défaut) : gradué au degré, verrou, sens des nombres, double graduation */
function drawProt(c, o) {
  const r = PROT_R, ech = r / 180;
  c.beginPath(); c.moveTo(-r, 16); c.lineTo(r, 16); c.lineTo(r, 0); c.arc(0, 0, r, 0, Math.PI, true); c.closePath();
  c.fillStyle = 'rgba(111, 164, 175, 0.4)'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#283e44'; c.stroke();
  c.beginPath(); c.moveTo(-(r - 50), 0); c.lineTo(r - 50, 0); c.moveTo(0, -6); c.lineTo(0, 8); c.moveTo(-6, 0); c.lineTo(6, 0); c.lineWidth = 1.5; c.strokeStyle = '#000'; c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i <= 180; i++) {
    const ang = Math.PI + i * Math.PI / 180, cs = Math.cos(ang), sn = Math.sin(ang), ten = i % 10 === 0, len = (ten ? 15 : i % 5 === 0 ? 10 : 6) * ech;
    c.lineWidth = (ten ? 2 : 1) * ech; c.beginPath(); c.moveTo(cs * (r - len), sn * (r - len)); c.lineTo(cs * r, sn * r); c.stroke();
    if (!ten) continue;
    const std = i, rev = 180 - i;   /* i se compte depuis la gauche : « rev » met le zéro à droite */
    /* les nombres restent droits quand le rapporteur tourne */
    const put = (v, d, font, col) => { c.save(); c.translate(cs * (r - d * ech), i === 0 || i === 180 ? -9 : sn * (r - d * ech)); c.rotate(o.a); c.font = font; c.fillStyle = col; c.fillText(v, 0, 0); c.restore(); };
    if (o.dbl) { put(o.rev ? rev : std, 25, '700 13px sans-serif', '#000'); put(o.rev ? std : rev, 42, '500 10px sans-serif', '#222'); }
    else put(o.rev ? rev : std, 26, '700 13px sans-serif', '#000');
  }
  const btn = (y, col, draw) => {
    c.save(); c.translate(0, y); c.beginPath(); c.roundRect(-13, -13, 26, 26, 6); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke();
    c.lineCap = 'round'; c.lineJoin = 'round'; draw(); c.restore();
  };
  btn(-48, o.locked ? '#D97D55' : '#B8C4A9', () => {   /* cadenas */
    c.fillStyle = c.strokeStyle = o.locked ? '#fff' : '#000'; c.beginPath(); c.roundRect(-5, 0, 10, 8, 2); c.fill();
    c.beginPath(); c.arc(o.locked ? 0 : -3, 0, 3.5, Math.PI, 0); c.stroke();
  });
  btn(-80, '#F4E9D7', () => { c.strokeStyle = '#000'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.moveTo(-2.5, -2.5); c.lineTo(-5, 0); c.lineTo(-2.5, 2.5); c.moveTo(2.5, -2.5); c.lineTo(5, 0); c.lineTo(2.5, 2.5); c.stroke(); });
  btn(-112, o.dbl ? '#3498db' : '#bdc3c7', () => { c.fillStyle = o.dbl ? '#fff' : '#000'; c.font = '700 11px sans-serif'; c.fillText('x2', 0, 1); });
  if (!o.locked) { rotateHandle(c, -r - 26, 0); rotateHandle(c, r + 26, 0); }
}

/* tous les instruments sortis, sur un canevas de N pixels montrant le plan [x0, y0, côté] ; live : l'instrument en cours de réglage */
export function drawTrousse(c, N, view, live) {
  const [x0, y0] = view, REF = trousseRef(), k = trousseK(view), s = N / REF;
  for (const kind of TROUSSE_KINDS) {
    const o = TROUSSE[kind]; if (!o.on) continue;
    c.save(); c.scale(s, s); c.translate((o.x - x0) * k, REF - (o.y - y0) * k); c.rotate(-o.a);
    if (kind === 'ruler') drawRuler(c, o, k, view); else if (kind === 'square') drawSquare(c, o, k, view); else if (kind === 'compass') drawCompass(c, o, k, live === 'compass'); else drawProt(c, o);
    c.restore();
  }
}
