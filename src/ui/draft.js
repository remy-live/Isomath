/* Mini-carte et brouillon.
   Dans un coin de l'écran, le plan vu de dessus (quadrillage, axes nommés, bâtiments, détective et ses projections sur les axes, repères de l'énigme).
   Un clic l'agrandit en brouillon : à gauche les outils (point, stylo, gomme) et la trousse (règle, équerre, compas, rapporteur : voir instruments.js),
   au centre le plan, à droite l'objectif, l'indice et la liste des points posés.
   Les tracés (en coordonnées du monde) restent visibles sur la miniature ; ils s'effacent à chaque nouvel objectif.
   Utiliser le brouillon ne coûte rien : chercher en dessinant, c'est ce qu'on veut encourager.

   DRAFT.strokes mélange trois sortes d'objets, tous effaçables et annulables de la même façon :
     { col, w, pts }        un tracé (main levée, trait guidé par un instrument, arc de compas)
     { col, pt, mark? }     un point posé (nommé A, B, C… dans l'ordre) ou, avec mark, une marque de rapporteur (« 50° »)
     { col, rt: [x, y, a] } le codage d'un angle droit, posé quand on trace le long de l'équerre calée */
import { $ } from '../core/dom.js';
import { angDiff, clamp, fmtCoord, TAU } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { askHint, hintShown } from '../game/bulle.js';
import { toWorld } from '../game/coords.js';
import { EXPRESS } from '../game/express.js';
import { DEPART, tryCard, tryHint } from '../game/ile.js';
import { goal } from '../game/objectif.js';
import { usesBag } from '../game/sacoche.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { bagHtml } from './bag.js';
import { compassTip, drawTrousse, protMark, settleSize, stretch, texte, TROUSSE, TROUSSE_KINDS, trousseGuides, trousseHit, trousseOff, trousseToggle } from './instruments.js';
import { paintClue } from './paint.js';
import { toast } from './toast.js';

export const DRAFT = { strokes: [], past: [], future: [], tool: 'pen', color: '#1f2937', width: 3, open: false, cur: null, drag: null, base: null, baseCity: null, lastMini: 0, raf: 0, view: null, touch: new Map(), pinch: null, pan: null };

export const DRAFT_COLORS = ['#1f2937', '#d13448', '#1f6feb', '#15803d', '#b45309'];
const svg = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const DRAFT_TOOLS = [
  ['point', 'Point', svg('<path d="m6 6 12 12M18 6 6 18"/>')],
  ['beacon', 'Balise', svg('<path d="M12 21V11M12 11l5-4-5-4v8zM7 21h10"/>')],
  ['pen', 'Stylo', svg('<path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z"/>')],
  ['erase', 'Gomme', svg('<path d="M7 21h10M5 13l6-9 8 6-6 9H8l-3-6z"/>')]];
const TROUSSE_TOOLS = [
  ['ruler', 'Règle', svg('<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>')],
  ['square', 'Équerre', svg('<path d="M4 4v16h16L4 4z"/><path d="M4 15h5v5"/>')],
  ['compass', 'Compas', svg('<circle cx="12" cy="4.5" r="2"/><path d="M11 6.5 6 21M13 6.5 18 21"/>')],
  ['prot', 'Rapporteur', svg('<path d="M3 17a9 9 0 0 1 18 0H3z"/><path d="M12 17v-3M7 12l1.5 1.5M17 12l-1.5 1.5"/>')]];
const MAGNET_ICON = svg('<path d="M6 3v8a6 6 0 0 0 12 0V3M6 7h4M14 7h4"/>');

/* Balises lumineuses : après avoir travaillé au brouillon, on marque jusqu'à trois points du plan ; une colonne de lumière s'élève alors à cet endroit
   dans la ville (render/actors.js, pushBeacons), pour s'y repérer et s'y rendre. Une balise est un point du brouillon comme un autre ({ pt, beacon: n° }) :
   elle s'annule, se gomme, et s'efface à l'énigme suivante. Toucher une balise posée, avec l'outil Balise, la reprend. */
export const BEACON_MAX = 3, BEACON_COLS = ['#f59e0b', '#06b6d4', '#d946ef'];
export const beacons = () => DRAFT.strokes.filter(s => s.beacon);
export function placeBeacon(p) {
  const n = [Math.round(p[0]), Math.round(p[1])], q = Math.hypot(n[0] - p[0], n[1] - p[1]) < tol() ? n : snap(p);   /* un point entier tout proche : la balise s'y pose pile */
  const hit = beacons().find(s => Math.hypot(s.pt[0] - p[0], s.pt[1] - p[1]) < tol() || (s.pt[0] === q[0] && s.pt[1] === q[1]));
  if (hit) { setStrokes(DRAFT.strokes.filter(s => s !== hit)); SFX.click(); return; }
  if (beacons().length >= BEACON_MAX) { SFX.warn(); toast(`Tu as déjà posé tes ${BEACON_MAX} balises. Touche l'une d'elles pour la reprendre.`, 'warn'); return; }
  const slot = [1, 2, 3].find(k => !beacons().some(s => s.beacon === k));
  setStrokes([...DRAFT.strokes, { col: BEACON_COLS[slot - 1], pt: q, beacon: slot }]); SFX.ok();
}

export function clearDraft() { DRAFT.strokes = []; DRAFT.past = []; DRAFT.future = []; DRAFT.cur = null; DRAFT.drag = null; syncHistory(); }

/* Annuler / rétablir : DRAFT.strokes n'est jamais modifié sur place (chaque geste en fabrique un nouveau tableau),
   il suffit donc de garder les tableaux précédents (past) et ceux qu'on vient d'annuler (future). */
function setStrokes(next) { DRAFT.past.push(DRAFT.strokes); if (DRAFT.past.length > 80) DRAFT.past.shift(); DRAFT.future = []; DRAFT.strokes = next; syncHistory(); }
export function undoDraft() { if (!DRAFT.past.length) return; DRAFT.future.push(DRAFT.strokes); DRAFT.strokes = DRAFT.past.pop(); syncHistory(); SFX.click(); }
export function redoDraft() { if (!DRAFT.future.length) return; DRAFT.past.push(DRAFT.strokes); DRAFT.strokes = DRAFT.future.pop(); syncHistory(); SFX.click(); }
function syncHistory() { const u = $('btnDraftUndo'), r = $('btnDraftRedo'); if (u) { u.disabled = !DRAFT.past.length; r.disabled = !DRAFT.future.length; } syncSide(); }

/* La ville a été reconstruite : le fond du plan est à redessiner, et les instruments (taillés pour l'ancien plan) sont rangés */
export function resetPlan() { DRAFT.base = null; DRAFT.baseCity = null; DRAFT.view = null; trousseOff(); }

/* le carré du monde montré par le plan : toute la carte, ou seulement la terre d'une mini-ville (C.view = [x0, y0, côté]) */
const view = (N, V = W.C.view) => { const [x0, y0, size] = V, k = N / size; return { x0, y0, size, k, X: x => (x - x0) * k, Y: y => N - (y - y0) * k }; };
/* le brouillon agrandi peut zoomer : DRAFT.view est alors le carré montré, à l'intérieur de C.view (null : tout le plan) */
const planView = () => DRAFT.view || W.C.view;
const zoomed = () => !!DRAFT.view;
function setView(x0, y0, size) {
  const [X0, Y0, full] = W.C.view; size = clamp(size, full / 6, full);
  DRAFT.view = size > full - 1e-9 ? null : [clamp(x0, X0, X0 + full - size), clamp(y0, Y0, Y0 + full - size), size];
  const fit = $('btnDraftZoomFit'); if (fit) fit.disabled = !DRAFT.view;
}
/* zoom d'un facteur f en gardant le point p (monde) au même endroit de l'écran */
function zoomAt(p, f) { const [x0, y0, size] = planView(), full = W.C.view[2], n = clamp(size * f, full / 6, full), r = n / size; setView(p[0] - (p[0] - x0) * r, p[1] - (p[1] - y0) * r, n); }
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const mathPt = p => { const { ox, oy } = W.C.math; return `(${fmtCoord(p[0] - ox)} ; ${fmtCoord(p[1] - oy)})`; };

/* fond du plan, dessiné une fois par ville dans un canevas hors écran (1024 px) : sol, eau, rues, parcs, bâtiments, arbres, quadrillage et axes */
function baseLayer() {
  if (DRAFT.baseCity === W.id && DRAFT.base) return DRAFT.base;
  const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N * 2;   /* dessiné deux fois plus fin que l'écran : il reste net quand on zoome */
  const c = cv.getContext('2d'); c.scale(2, 2);
  const C = W.C, { x0, y0, size, k, X, Y } = view(N), st = size / 144, g0 = Math.ceil(x0), g1 = Math.floor(x0 + size), h0 = Math.ceil(y0), h1 = Math.floor(y0 + size);
  c.fillStyle = '#f3f1ea'; c.fillRect(0, 0, N, N);
  for (let y = y0; y < y0 + size; y += st) for (let x = x0; x < x0 + size; x += st) {   /* eau, rues et trottoirs, case par case */
    const cx = x + st / 2, cy = y + st / 2, z = C.zAt(cx, cy), r = C.roadAt(cx, cy);
    const col = C.planAt ? C.planAt(cx, cy) : z < -0.3 ? '#9fd3f0' : r === 1 ? '#d5dae2' : r === 2 ? '#e8e4da' : null;   /* planAt : un lieu dit lui-même ce qu'il y a là (eau, sentier, hors les murs) */
    if (col) { c.fillStyle = col; c.fillRect(X(x), Y(y + st), k * st + 0.6, k * st + 0.6); }
  }
  /* bâtiments et gros objets, avec une petite ombre portée */
  const shape = (o, dx, dy) => {
    if (o.r !== undefined) { c.beginPath(); c.arc(X(o.x) + dx, Y(o.y) + dy, o.r * k, 0, TAU); c.fill(); return; }
    c.save(); c.translate(X(o.cx) + dx, Y(o.cy) + dy); c.rotate(-Math.atan2(o.s, o.c)); c.beginPath(); c.roundRect(-o.hw * k, -o.hd * k, o.hw * 2 * k, o.hd * 2 * k, 4); c.fill(); c.restore();
  };
  const walls = C.col.filter(o => o.wall), big = C.col.filter(o => !o.wall && (o.r !== undefined ? o.r >= 0.25 : Math.min(o.hw, o.hd) >= 0.12)), small = C.col.filter(o => o.r !== undefined && o.r < 0.25 && o.r >= 0.1);
  c.fillStyle = 'rgba(15,23,42,0.13)'; big.forEach(o => shape(o, 4, 4));
  c.fillStyle = '#c3cad6'; big.forEach(o => shape(o, 0, 0));
  c.strokeStyle = '#94a3b8'; c.lineWidth = 1.5; big.forEach(o => { if (o.r === undefined) { c.save(); c.translate(X(o.cx), Y(o.cy)); c.rotate(-Math.atan2(o.s, o.c)); c.beginPath(); c.roundRect(-o.hw * k, -o.hd * k, o.hw * 2 * k, o.hd * 2 * k, 4); c.stroke(); c.restore(); } });
  c.fillStyle = '#475569'; walls.forEach(o => shape(o, 0, 0));   /* murs et cloisons d'une maison : fins, mais indispensables sur un plan */
  c.fillStyle = '#7fb77e'; small.forEach(o => { c.beginPath(); c.arc(X(o.x), Y(o.y), Math.max(5, o.r * k * 1.4), 0, TAU); c.fill(); });   /* arbres et petits objets */
  const { ox, oy } = C.math;
  c.strokeStyle = 'rgba(71,85,105,0.16)'; c.lineWidth = 1;
  for (let g = g0; g <= g1; g++) { c.beginPath(); c.moveTo(X(g), 0); c.lineTo(X(g), N); c.stroke(); }
  for (let g = h0; g <= h1; g++) { c.beginPath(); c.moveTo(0, Y(g)); c.lineTo(N, Y(g)); c.stroke(); }
  c.lineWidth = 3.5; c.strokeStyle = '#d13448'; c.beginPath(); c.moveTo(0, Y(oy)); c.lineTo(N, Y(oy)); c.stroke();
  c.strokeStyle = '#1f6feb'; c.beginPath(); c.moveTo(X(ox), 0); c.lineTo(X(ox), N); c.stroke();
  DRAFT.base = cv; DRAFT.baseCity = W.id;
  return cv;
}

/* le plan seul, avec ses axes gradués, dans une toile neuve (debug/, pour s'y repérer et pour les PDF) ; gros : les nombres, plus ou moins grands */
export function planImage(N, gros = 1) {
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), b = baseLayer(); c.imageSmoothingQuality = 'high'; c.drawImage(b, 0, 0, N, N); axisLabels(c, N, view(N), gros); return cv;
}

/* Les nombres des axes et leurs noms, écrits par-dessus le plan : contre l'axe, ou au bord quand il est hors de vue (plan zoomé, origine dans un coin) */
function axisLabels(c, N, { X, Y, size }, gros = texte()) {
  const { ox, oy } = W.C.math, C = W.C, u = N / 1024 * gros, px = 24 * u, lx = clamp(X(ox) + 6 * u, 6 * u, N - 60 * u), ly = clamp(Y(oy) + 6 * u, 6 * u, N - 30 * u), every = size * gros > 28 ? 4 : size * gros > 14 ? 2 : 1;
  const mot = (t, x, y, al, col, base) => { c.textAlign = al; c.textBaseline = base; c.fillStyle = col; c.strokeText(t, x, y); c.fillText(t, x, y); };
  /* ni sous la flèche de l'axe, ni coupées par le bord du plan */
  c.font = `800 ${px}px sans-serif`; c.lineJoin = 'round'; c.lineWidth = 5 * u; c.strokeStyle = 'rgba(243,241,234,0.95)';
  for (let g = C.land[0]; g <= C.land[1]; g++) {
    if ((g - ox) % every === 0 && g !== ox && X(g) > 34 * u && X(g) < N - 34 * u) mot(fmtCoord(g - ox), X(g), ly, 'center', '#b91c1c', 'top');
    if ((g - oy) % every === 0 && g !== oy && Y(g) > 34 * u && Y(g) < N - 8) mot(fmtCoord(g - oy), lx, Y(g), 'left', '#1d4ed8', 'middle');
  }
  /* le nom et la flèche de chaque axe, du côté des valeurs croissantes */
  const ay = clamp(Y(oy), 8 * u, N - 8 * u), ax = clamp(X(ox), 8 * u, N - 8 * u);
  c.fillStyle = '#d13448'; c.beginPath(); c.moveTo(N - 2, ay); c.lineTo(N - 24 * u, ay - 11 * u); c.lineTo(N - 24 * u, ay + 11 * u); c.fill();
  c.fillStyle = '#1f6feb'; c.beginPath(); c.moveTo(ax, 2); c.lineTo(ax - 11 * u, 24 * u); c.lineTo(ax + 11 * u, 24 * u); c.fill();
  c.font = `800 ${22 * u}px sans-serif`;
  mot('abscisses', N - 30 * u, ay <= 60 * u ? ay + 46 * u : Y(oy) > N - 36 * u ? ly - 15 * u : ay - 22 * u, 'right', '#b91c1c', 'middle'); mot('ordonnées', ax < N - 190 * u ? ax + 24 * u : ax - 20 * u, 16 * u, ax < N - 190 * u ? 'left' : 'right', '#1d4ed8', 'middle');
}

/* une étiquette en pastille, centrée en (x, y) et gardée dans le canevas */
function pill(c, N, txt, x, y, bg, fg, px, border) {
  c.font = `800 ${px}px sans-serif`; const w = c.measureText(txt).width + px * 0.8, h = px * 1.45;
  x = clamp(x, w / 2 + 2, N - w / 2 - 2); y = clamp(y, h / 2 + 2, N - h / 2 - 2);
  c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = bg; c.fill();
  if (border) { c.strokeStyle = border; c.lineWidth = Math.max(1, px / 12); c.stroke(); }
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + px * 0.06);
}

/* projections d'un point sur les deux axes, en pointillé ; avec « read », la valeur lue s'affiche sur chaque axe */
function project(c, N, g, p, col, read) {
  const { ox, oy } = W.C.math, u = N >= 600 ? N / 1024 * texte() : N / 240, ax = clamp(g.Y(oy), 0, N), ay = clamp(g.X(ox), 0, N), x = g.X(p[0]), y = g.Y(p[1]);
  c.strokeStyle = col; c.lineWidth = Math.max(1, 2 * u); c.setLineDash([Math.max(2, 7 * u), Math.max(2, 6 * u)]);
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, ax); c.moveTo(x, y); c.lineTo(ay, y); c.stroke(); c.setLineDash([]);
  if (!read) return;
  pill(c, N, fmtCoord(p[0] - ox), x, ax + 19 * u, col, '#fff', 20 * u);
  pill(c, N, fmtCoord(p[1] - oy), ay + 24 * u, y, col, '#fff', 20 * u);
}

/* le détective : un jeton blanc de rayon r, avec une flèche dans sa direction, et une onde qui bat pour qu'on le trouve d'un coup d'œil */
function drawMe(c, x, y, a, r) {
  const t = performance.now() / 1500 % 1;
  c.fillStyle = `rgba(23,32,42,${0.34 * (1 - t)})`; c.beginPath(); c.arc(x, y, r * (1 + 1.3 * t), 0, TAU); c.fill();
  c.fillStyle = '#fff'; c.strokeStyle = '#17202a'; c.lineWidth = r * 0.24; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke();
  c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#17202a'; c.beginPath(); c.moveTo(r * 0.72, 0); c.lineTo(-r * 0.5, r * 0.52); c.lineTo(-r * 0.22, 0); c.lineTo(-r * 0.5, -r * 0.52); c.closePath(); c.fill(); c.restore();
}

/* le plan complet (fond, repères de l'énigme, tracés et points, détective, instruments) sur un canevas carré de taille N */
function drawPlan(cv) {
  const N = cv.width, c = cv.getContext('2d'), big = N >= 600, V = big ? planView() : W.C.view, g = view(N, V), { X, Y } = g, u = N / 1024 * (big ? texte() : 1);
  const base = baseLayer(), [fx, fy, full] = W.C.view, kb = base.width / full;
  c.drawImage(base, (V[0] - fx) * kb, base.height - (V[1] + V[2] - fy) * kb, V[2] * kb, V[2] * kb, 0, 0, N, N);
  if (big) axisLabels(c, N, g);
  else {   /* miniature : le quadrillage et les axes de la carte de fond y deviennent des fils ; on les repasse en épais, avec les flèches et une graduation sur trois */
    c.strokeStyle = 'rgba(71,85,105,0.3)'; c.lineWidth = N / 260; const pas = full > 24 ? 6 : 3; for (let k = W.C.land[0]; k <= W.C.land[1]; k++) { if (full > 24 && (k - W.C.math.ox) % pas) continue; c.beginPath(); c.moveTo(X(k), 0); c.lineTo(X(k), N); c.moveTo(0, Y(k)); c.lineTo(N, Y(k)); c.stroke(); }
    const { ox, oy } = W.C.math, lw = Math.max(3, N / 70), ay = clamp(Y(oy), lw, N - lw), ax = clamp(X(ox), lw, N - lw), ar = lw * 2.6;
    c.lineWidth = lw; c.strokeStyle = '#d13448'; c.beginPath(); c.moveTo(0, ay); c.lineTo(N, ay); c.stroke();
    c.strokeStyle = '#1f6feb'; c.beginPath(); c.moveTo(ax, 0); c.lineTo(ax, N); c.stroke();
    c.fillStyle = '#d13448'; c.beginPath(); c.moveTo(N, ay); c.lineTo(N - ar, ay - ar * 0.6); c.lineTo(N - ar, ay + ar * 0.6); c.fill();
    c.fillStyle = '#1f6feb'; c.beginPath(); c.moveTo(ax, 0); c.lineTo(ax - ar * 0.6, ar); c.lineTo(ax + ar * 0.6, ar); c.fill();
    c.font = `800 ${Math.round(N / 13)}px sans-serif`; c.lineWidth = N / 60; c.strokeStyle = 'rgba(255,255,255,0.95)'; c.textBaseline = 'middle';
    for (let g = W.C.land[0]; g <= W.C.land[1]; g++) {
      if ((g - ox) % pas === 0 && g !== ox && X(g) > N * 0.08 && X(g) < N * 0.9) { c.textAlign = 'center'; c.fillStyle = '#b91c1c'; const y = ay > N * 0.85 ? ay - N / 14 : ay + N / 14; c.strokeText(fmtCoord(g - ox), X(g), y); c.fillText(fmtCoord(g - ox), X(g), y); }
      if ((g - oy) % pas === 0 && g !== oy && Y(g) > N * 0.1 && Y(g) < N * 0.92) { c.textAlign = ax < N * 0.15 ? 'left' : 'right'; c.fillStyle = '#1d4ed8'; const x = ax < N * 0.15 ? ax + N / 28 : ax - N / 28; c.strokeText(fmtCoord(g - oy), x, Y(g)); c.fillText(fmtCoord(g - oy), x, Y(g)); }
    }
  }
  if (W.C.fete && W.C.fete.zone) { c.font = `${N * 0.075}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(W.C.fete.item.icon, X(W.C.fete.zone[0]), Y(W.C.fete.zone[1])); }   /* la zone de fête */
  if (S.proof && S.proof.prims) {   /* points et segments de l'énigme (repère maths) */
    c.strokeStyle = '#f59e0b'; c.fillStyle = '#f59e0b'; c.lineWidth = N / (big ? 220 : 80);
    for (const p of S.proof.prims) {
      if (p[0] === 'pt') { const w = toWorld(p[1]); c.beginPath(); c.arc(X(w[0]), Y(w[1]), N / (big ? 110 : 32), 0, TAU); c.fill(); if (big && p[2] && (p[2].length <= 2 || DEPART.on)) pill(c, N, p[2], X(w[0]) + 20 * u, Y(w[1]) - 20 * u, '#fff', '#7c2d12', 20 * u, '#f59e0b'); }
      else if (p[0] === 'seg' || p[0] === 'vec' || p[0] === 'axis') { const a = toWorld(p[1]), b = toWorld(p[2]); c.setLineDash(p[3] || p[0] === 'axis' ? [5, 4] : []); c.beginPath(); c.moveTo(X(a[0]), Y(a[1])); c.lineTo(X(b[0]), Y(b[1])); c.stroke(); c.setLineDash([]); }
      else if (p[0] === 'circ' || p[0] === 'arc') { const o = toWorld(p[1]), [a0, a1] = p[0] === 'arc' ? [p[3], p[4]].map(d => -d * Math.PI / 180) : [0, -TAU]; c.setLineDash(p[0] === 'circ' ? [5, 4] : []); c.beginPath(); c.arc(X(o[0]), Y(o[1]), p[2] * g.k, a0, a1, a1 < a0); c.stroke(); c.setLineDash([]); }
      else if (p[0] === 'poly') { c.beginPath(); p[1].forEach((q, i) => { const w = toWorld(q); if (i) c.lineTo(X(w[0]), Y(w[1])); else c.moveTo(X(w[0]), Y(w[1])); }); c.closePath(); c.stroke(); }
    }
  }
  const P = W.player;
  project(c, N, g, [P.x, P.y], 'rgba(23,32,42,0.75)', false);   /* le détective se repère en suivant ses pointillés jusqu'aux axes : à lui de lire */
  c.lineCap = 'round'; c.lineJoin = 'round';
  let nth = 0; const labels = [];
  for (const s of [...DRAFT.strokes, ...(DRAFT.cur ? [DRAFT.cur] : [])]) {
    c.strokeStyle = s.col;
    if (s.beacon) {   /* une balise : un halo, une pastille de sa couleur, son numéro ; ses coordonnées dans la liste de droite */
      const x = X(s.pt[0]), y = Y(s.pt[1]), r = Math.max(4.5, 15 * u), halo = c.createRadialGradient(x, y, 0, x, y, r * 2.6);
      halo.addColorStop(0, s.col + 'cc'); halo.addColorStop(1, s.col + '00'); c.fillStyle = halo; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill();
      c.fillStyle = s.col; c.strokeStyle = '#fff'; c.lineWidth = Math.max(1.5, 3 * u); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke();
      if (big) { c.fillStyle = '#fff'; c.font = `800 ${18 * u}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(s.beacon), x, y + u); }
    } else if (s.pt) {
      const x = X(s.pt[0]), y = Y(s.pt[1]), r = Math.max(3, 9 * u);
      if (!s.mark) project(c, N, g, s.pt, s.col, big);
      c.strokeStyle = s.col; c.lineWidth = Math.max(1.5, 3.6 * u); c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); c.stroke();
      const name = s.mark || `${LETTERS[nth++ % 26]} ${mathPt(s.pt)}`; if (big) labels.push([name, x, y, s.col]);
    } else if (s.rt) {
      c.save(); c.translate(X(s.rt[0]), Y(s.rt[1])); c.rotate(-s.rt[2]); c.lineWidth = Math.max(1, 2.4 * u); c.strokeRect(0, -15 * u, 15 * u, 15 * u); c.restore();
    } else {
      c.lineWidth = s.w * N / 512; c.beginPath();
      s.pts.forEach((p, i) => (i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1])))); c.stroke();
    }
  }
  drawMe(c, X(P.x), Y(P.y), -P.yaw, (big ? 13 : 9.5) * N / (cv.clientWidth || N));
  if (!big) return;
  drawTrousse(c, N, V, DRAFT.drag && DRAFT.drag.zone === 'resize' ? DRAFT.drag.kind : null);
  for (const [name, x, y, col] of labels) { c.font = `800 ${19 * u}px sans-serif`; pill(c, N, name, x + c.measureText(name).width / 2 + 22 * u, y - 24 * u, '#fff', '#17202a', 19 * u, col); }   /* les noms restent lisibles par-dessus les instruments */
}

/* appelé à chaque image : la miniature se redessine dix fois par seconde */
export function updateMiniMap(now) {
  if (!W.C || now - DRAFT.lastMini < 100) return;
  DRAFT.lastMini = now;
  const mini = $('miniCv'); if (mini.offsetParent) drawPlan(mini);
  if (DRAFT.open) drawPlan($('draftCv'));
}

/* ---------- le brouillon agrandi ---------- */
function toPlan(ev) {
  const cv = $('draftCv'), r = cv.getBoundingClientRect();
  const [x0, y0, size] = planView();
  return [x0 + (ev.clientX - r.left) / r.width * size, y0 + (1 - (ev.clientY - r.top) / r.height) * size];
}
const tol = () => 0.42 * planView()[2] / 18;   /* portée de l'aimant et de la gomme, en carreaux : la même à l'écran quelle que soit la taille du plan */

/* ---------- aimant : points posés, extrémités des traits droits, repères de l'énigme, puis nœuds du quadrillage ---------- */
function targets() {
  const out = [];
  for (const s of DRAFT.strokes) { if (s.pt) out.push(s.pt); else if (s.pts && s.pts.length === 2) out.push(s.pts[0], s.pts[1]); }
  if (S.proof && S.proof.prims) for (const p of S.proof.prims) if (p[0] === 'pt') out.push(toWorld(p[1]));
  return out;
}
function snap(p, grid = true, reach = tol()) {
  if (!TROUSSE.magnet) return p;
  let best = null, bd = reach;
  for (const t of targets()) { const d = Math.hypot(t[0] - p[0], t[1] - p[1]); if (d < bd) { bd = d; best = t; } }
  if (best) return [best[0], best[1]];
  const n = [Math.round(p[0]), Math.round(p[1])];
  return grid && Math.hypot(n[0] - p[0], n[1] - p[1]) < reach ? n : p;
}
/* un instrument qu'on tourne vise d'abord un point (son zéro passe dessus), sinon il s'arrête sur les crans de 15° */
function snapAngle(o, a) {
  if (!TROUSSE.magnet) return a;
  let best = null, bd = 0.06;
  for (const t of targets()) { const dx = t[0] - o.x, dy = t[1] - o.y; if (Math.hypot(dx, dy) < 0.6) continue; const ta = Math.atan2(dy, dx), d = Math.abs(angDiff(ta, a)); if (d < bd) { bd = d; best = ta; } }
  if (best !== null) return best;
  const step = Math.PI / 12, q = Math.round(a / step) * step;
  return Math.abs(angDiff(q, a)) < 0.045 ? q : a;
}
/* l'équerre se cale sur le bord de la règle ou sur un trait droit, puis coulisse le long */
function restSquare(o) {
  o.snap = false; if (!TROUSSE.magnet) return;
  const lines = [], R = TROUSSE.ruler; if (R.on) lines.push([[R.x, R.y], R.a]);
  for (const s of DRAFT.strokes) if (s.pts && s.pts.length === 2) { const [p, q] = s.pts; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.3) lines.push([p, Math.atan2(q[1] - p[1], q[0] - p[0])]); }
  for (const [p, a] of lines) {
    const dx = o.x - p[0], dy = o.y - p[1], ca = Math.cos(a), sa = Math.sin(a), t = dx * ca + dy * sa;
    if (Math.abs(dy * ca - dx * sa) >= tol()) continue;
    o.x = p[0] + t * ca; o.y = p[1] + t * sa; o.a = a + Math.round(angDiff(o.a, a) / (Math.PI / 2)) * Math.PI / 2; o.snap = true; return;
  }
}
/* le stylo posé près d'un bord d'instrument le suit */
function guideAt(p) {
  let best = null, bd = tol();
  for (const g of trousseGuides()) { const dx = p[0] - g.o[0], dy = p[1] - g.o[1], t = dx * g.d[0] + dy * g.d[1], n = Math.abs(dy * g.d[0] - dx * g.d[1]); if (t >= g.t0 - 0.2 && t <= g.t1 + 0.2 && n < bd) { bd = n; best = g; } }
  return best;
}
function onGuide(g, p, final = false) {
  let t = clamp((p[0] - g.o[0]) * g.d[0] + (p[1] - g.o[1]) * g.d[1], g.t0, g.t1);
  if (final && TROUSSE.magnet) {   /* un point posé sur le bord attire le trait ; sinon les demi-carreaux de la graduation */
    let bt = null, bd = tol();
    for (const q of targets()) { const dx = q[0] - g.o[0], dy = q[1] - g.o[1], tq = dx * g.d[0] + dy * g.d[1]; if (Math.abs(dy * g.d[0] - dx * g.d[1]) < 0.08 && tq >= g.t0 && tq <= g.t1 && Math.abs(tq - t) < bd) { bd = Math.abs(tq - t); bt = tq; } }
    if (bt !== null) t = bt; else { const h = Math.round(t * 2) / 2; if (Math.abs(h - t) < 0.1) t = h; }
  }
  return [g.o[0] + g.d[0] * t, g.o[1] + g.d[1] * t];
}

/* ---------- prise en main d'un instrument ---------- */
function grab(kind, zone, p) {
  const o = TROUSSE[kind];
  if (zone === 'flip') { o.a += Math.PI / 2; o.snap = false; SFX.click(); return; }
  if (zone === 'lock') { o.locked = !o.locked; SFX.click(); return; }
  if (zone === 'swap') { o.rev = !o.rev; SFX.click(); return; }
  if (zone === 'dbl') { o.dbl = !o.dbl; SFX.click(); return; }
  if (zone === 'mark') { const m = protMark(p, planView()); setStrokes([...DRAFT.strokes, { col: DRAFT.color, pt: m.pt, mark: m.label }]); SFX.click(); return; }
  DRAFT.drag = { kind, zone, off: [p[0] - o.x, p[1] - o.y], from: { ...o }, ang: Math.atan2(p[1] - o.y, p[0] - o.x), free: o.a };
  if (zone === 'trace') DRAFT.cur = { col: DRAFT.color, w: DRAFT.width, pts: [compassTip()], sweep: 0 };
}
function dragTo(p) {
  const g = DRAFT.drag, o = TROUSSE[g.kind];
  /* pendant le geste l'instrument suit le doigt, sans palier : l'aimant n'agit qu'au lâcher (voir settle) */
  if (g.zone === 'move') { o.x = p[0] - g.off[0]; o.y = p[1] - g.off[1]; if (g.kind === 'square') restSquare(o); return; }
  if (g.zone === 'resize' && g.kind !== 'compass') { stretch(g.kind, g.from, [p[0] - o.x - g.off[0], p[1] - o.y - g.off[1]], planView(), W.C.view[2]); return; }
  if (g.zone === 'resize') { o.r = Math.max(0.3, Math.hypot(p[0] - o.x, p[1] - o.y)); o.a = Math.atan2(p[1] - o.y, p[0] - o.x); return; }
  /* tourner (et tracer, pour le compas) : l'instrument tourne du même angle que le doigt autour de son point de pose */
  const now = Math.atan2(p[1] - o.y, p[0] - o.x), d = angDiff(now, g.ang); g.ang = now;
  if (g.zone !== 'trace') { o.a += d; o.snap = false; return; }
  const a0 = o.a, cur = DRAFT.cur; o.a += d; cur.sweep += d;
  if (Math.abs(cur.sweep) > TAU + 0.05) return;   /* le tour est complet : inutile de repasser sur le cercle */
  const n = Math.max(1, Math.ceil(Math.abs(d) / 0.05));
  for (let i = 1; i <= n; i++) { const t = a0 + d * i / n; cur.pts.push([o.x + o.r * Math.cos(t), o.y + o.r * Math.sin(t)]); }
}

/* au lâcher, l'aimant finit le geste : le point de pose sur un point ou un nœud tout proche, le zéro vers un point ou un cran de 15°,
   la mine du compas sur un point ou un demi-carreau */
function settle(g) {
  const o = TROUSSE[g.kind]; if (g.zone === 'resize' && g.kind !== 'compass') { settleSize(g.kind); return; }   /* une règle, une équerre s'arrêtent sur des carreaux entiers */
  if (!TROUSSE.magnet) return;
  if (g.zone === 'move') { if (!o.snap) [o.x, o.y] = snap([o.x, o.y], true, tol() * 0.6); }   /* portée courte : un instrument posé entre deux nœuds y reste */
  else if (g.zone === 'rotate') { if (g.kind !== 'compass') o.a = snapAngle(o, o.a); }   /* le compas, lui, tourne librement */
  else if (g.zone === 'resize') {
    const tip = compassTip(), q = snap(tip, false);
    if (q !== tip) { o.r = Math.hypot(q[0] - o.x, q[1] - o.y); o.a = Math.atan2(q[1] - o.y, q[0] - o.x); }
    else { const h = Math.round(o.r * 2) / 2; if (h > 0 && Math.abs(h - o.r) < 0.12) o.r = h; }
  }
}

/* curseur : une main sur ce qui se déplace, une flèche tournante sur les poignées, sinon l'outil actif (stylo, croix du point, gomme) */
const cursorOf = (d, x, y, fb) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`)}") ${x} ${y}, ${fb}`;
const CURSORS = {
  pen: cursorOf('<path d="M3 21l4.5-1L20 7.5 16.5 4 4 16.5 3 21z" fill="#fff" stroke="#17202a" stroke-width="1.8"/><path d="M14 6.5l3.5 3.5" stroke="#17202a" stroke-width="1.8"/><path d="M3 21l1.6-.4-1.2-1.2z" fill="#17202a" stroke="#17202a"/>', 3, 25, 'crosshair'),
  erase: cursorOf('<path d="M5 13l6-9 8 6-6 9H8l-3-6z" fill="#fff" stroke="#17202a" stroke-width="1.8"/><path d="M7 21h10" stroke="#17202a" stroke-width="1.8"/>', 9, 21, 'cell'),
  rotate: cursorOf('<circle cx="12" cy="12" r="10" fill="#e0c3fc" stroke="#000" stroke-width="1.2"/><path d="M17 12a5 5 0 1 1-5-5M10 4.5l2.5 2.5L10 9.5" stroke="#000" stroke-width="1.8"/>', 14, 14, 'alias'),
  point: 'crosshair', beacon: 'crosshair' };
const ZONE_CURSOR = { move: 'grab', rotate: CURSORS.rotate, turn: CURSORS.rotate, resize: 'ew-resize', trace: CURSORS.pen, mark: 'crosshair', flip: 'pointer', lock: 'pointer', swap: 'pointer', dbl: 'pointer' };
/* Sans outil actif, la main prend l'instrument par où on le touche. Avec un outil (stylo, point, gomme), le corps d'un instrument ne se prend plus
   près d'un bord gradué : là, on trace contre le bord ou on pose un point sur une graduation. Ailleurs sur l'instrument, la main revient. */
function zoneAt(p) {
  for (const kind of [...TROUSSE_KINDS].reverse()) {
    const zone = trousseHit(kind, p, planView()); if (!zone) continue;
    if (DRAFT.tool && zone === 'move' && guideAt(p)) continue;
    return [kind, zone];
  }
  return null;
}
function setCursor(p) {
  const cv = $('draftCv'), g = DRAFT.drag, z = g ? [g.kind, g.zone] : zoneAt(p);
  cv.style.cursor = g && g.zone === 'move' ? 'grabbing' : DRAFT.pan ? 'grabbing' : z ? ZONE_CURSOR[z[1]] : DRAFT.tool ? CURSORS[DRAFT.tool] : zoomed() ? 'grab' : 'default';
}
/* le plan agrandi se redessine à chaque geste, au rythme de l'écran (la miniature, elle, se contente de dix images par seconde) */
function redraw() { if (!DRAFT.raf) DRAFT.raf = requestAnimationFrame(() => { DRAFT.raf = 0; if (DRAFT.open) drawPlan($('draftCv')); }); }

function eraseAt(p) {
  const r = tol() * 0.75, close = q => Math.hypot(q[0] - p[0], q[1] - p[1]) < r * 1.3;
  const near = s => (s.pt ? close(s.pt) : s.rt ? close(s.rt) : s.pts.some((q, i) => { if (i === 0) return Math.hypot(q[0] - p[0], q[1] - p[1]) < r; const a = s.pts[i - 1], dx = q[0] - a[0], dy = q[1] - a[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]) < r; }));
  const kept = DRAFT.strokes.filter(s => !near(s)); if (kept.length === DRAFT.strokes.length) return;
  /* un passage de gomme = un seul pas d'historique, même s'il efface plusieurs tracés */
  if (DRAFT.erasing === 'first') { setStrokes(kept); DRAFT.erasing = 'more'; } else DRAFT.strokes = kept;
}

export function openDraft() { DRAFT.open = true; $('draftModal').classList.add('show'); syncDraftUi(); syncHistory(); drawPlan($('draftCv')); SFX.click(); }
export function closeDraft() { DRAFT.open = false; DRAFT.cur = null; DRAFT.drag = null; DRAFT.pinch = null; DRAFT.pan = null; DRAFT.touch.clear(); $('draftModal').classList.remove('show'); }

function syncDraftUi() {
  document.querySelectorAll('#draftTools [data-tool]').forEach(b => b.classList.toggle('active', b.dataset.tool === DRAFT.tool));
  document.querySelectorAll('#draftTools [data-kit]').forEach(b => { const on = TROUSSE[b.dataset.kit].on; b.classList.toggle('out', on); b.setAttribute('aria-pressed', on); });
  const m = $('btnDraftMagnet'); m.classList.toggle('active', TROUSSE.magnet); m.setAttribute('aria-pressed', TROUSSE.magnet);
  document.querySelectorAll('#draftColors [data-col]').forEach(b => b.classList.toggle('active', b.dataset.col === DRAFT.color));
  document.querySelectorAll('#draftWidths [data-w]').forEach(b => b.classList.toggle('active', Number(b.dataset.w) === DRAFT.width));
}

const draftGoal = () => { const g = goal(); return { title: g.title, clue: g.text, hint: g.hint && `💡 ${g.hint}`, shown: hintShown(), can: !!g.hint && !hintShown() }; };
/* panneau de droite : l'énoncé et l'indice (la bulle est cachée derrière le brouillon), et les points posés */
function syncSide() {
  if (!DRAFT.open) return;
  const v = DEPART.on ? tryCard() : draftGoal(), hint = $('draftGoalHint'), btn = $('btnDraftHint');
  $('draftGoalTitle').textContent = v.title; $('draftGoalClue').innerHTML = paintClue(v.clue);
  $('draftBag').innerHTML = EXPRESS.mode === 'story' && usesBag(W.id) ? `<div class="draft-group">Ma sacoche</div>${bagHtml()}` : '';
  hint.textContent = v.hint; hint.classList.toggle('show', v.shown);
  btn.style.display = v.can ? '' : 'none';
  const pts = DRAFT.strokes.filter(s => s.pt && !s.mark && !s.beacon), list = $('draftPts'); list.textContent = '';
  if (!pts.length) { const e = document.createElement('p'); e.className = 'draft-empty'; e.textContent = 'Outil Point : touche le plan pour poser A, B, C…'; list.appendChild(e); }
  pts.forEach((s, i) => {
    const row = document.createElement('div'), n = document.createElement('span'), t = document.createElement('b');
    row.className = 'draft-pt'; n.textContent = LETTERS[i % 26]; n.style.background = s.col; t.textContent = mathPt(s.pt); row.append(n, t); list.appendChild(row);
  });
  /* les balises lumineuses : combien il en reste, et où sont celles qui sont posées */
  const bs = beacons().slice().sort((a, b) => a.beacon - b.beacon), head = document.createElement('p');
  head.className = 'draft-empty draft-beacons'; head.textContent = bs.length ? `Balises lumineuses : ${bs.length} sur ${BEACON_MAX}` : `Outil Balise : marque jusqu'à ${BEACON_MAX} points ; une colonne de lumière s'allume là, dans la ville.`;
  list.appendChild(head);
  for (const s of bs) {
    const row = document.createElement('div'), n = document.createElement('span'), t = document.createElement('b');
    row.className = 'draft-pt'; n.textContent = s.beacon; n.style.background = s.col; t.textContent = mathPt(s.pt); row.append(n, t); list.appendChild(row);
  }
}

export function bindDraft() {
  const tools = $('draftTools'), cols = $('draftColors');
  const group = (title, list, attr) => {
    const h = document.createElement('div'); h.className = 'draft-group'; h.textContent = title; tools.appendChild(h);
    list.forEach(([k, label, icon]) => { const b = document.createElement('button'); b.className = 'draft-tool'; b.dataset[attr] = k; b.innerHTML = icon; b.append(label); tools.appendChild(b); });
  };
  group('Tracer', DRAFT_TOOLS, 'tool'); group('Trousse', TROUSSE_TOOLS, 'kit');
  const mag = document.createElement('button'); mag.className = 'draft-tool magnet'; mag.id = 'btnDraftMagnet'; mag.title = 'Aimant : les points et les instruments s\'accrochent aux points et au quadrillage'; mag.innerHTML = MAGNET_ICON; mag.append('Aimant'); tools.appendChild(mag);
  const more = document.createElement('button'); more.className = 'draft-tool'; more.id = 'btnDraftMore'; more.innerHTML = svg('<path d="M5 12h.01M12 12h.01M19 12h.01"/>'); more.append('Plus'); tools.appendChild(more);   /* cinq outils d'abord (styles.css), tout le reste à la demande */
  DRAFT_COLORS.forEach(col => { const b = document.createElement('button'); b.className = 'draft-col'; b.dataset.col = col; b.style.background = col; b.setAttribute('aria-label', 'Couleur ' + col); cols.appendChild(b); });
  tools.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b === more) document.querySelector('.draft-box').classList.add('all');
    else if (b.dataset.tool) DRAFT.tool = DRAFT.tool === b.dataset.tool ? null : b.dataset.tool;   /* un outil se pose en recliquant dessus : il reste la main */
    else if (b.dataset.kit) trousseToggle(b.dataset.kit, planView()); else TROUSSE.magnet = !TROUSSE.magnet;
    SFX.click(); syncDraftUi(); redraw();
  });
  cols.addEventListener('click', ev => { const b = ev.target.closest('[data-col]'); if (b) { DRAFT.color = b.dataset.col; if (DRAFT.tool === 'erase') DRAFT.tool = 'pen'; syncDraftUi(); } });
  $('draftWidths').addEventListener('click', ev => { const b = ev.target.closest('[data-w]'); if (b) { DRAFT.width = Number(b.dataset.w); syncDraftUi(); } });
  $('miniMap').addEventListener('click', openDraft);
  $('btnDraftClose').addEventListener('click', closeDraft);
  $('btnDraftHint').addEventListener('click', () => { if (DEPART.on) tryHint(); else askHint(); syncSide(); });   /* le même indice que dans la bulle, avec les mêmes conséquences */
  $('btnDraftClear').addEventListener('click', () => { if (DRAFT.strokes.length) setStrokes([]); SFX.click(); });   /* « Tout effacer » s'annule aussi */
  $('btnDraftUndo').addEventListener('click', undoDraft); $('btnDraftRedo').addEventListener('click', redoDraft);
  document.addEventListener('keydown', ev => {   /* Ctrl+Z, Ctrl+Y ou Ctrl+Maj+Z quand le brouillon est ouvert */
    if (!DRAFT.open || !(ev.ctrlKey || ev.metaKey)) return;
    const k = ev.key.toLowerCase(); if (k !== 'z' && k !== 'y') return;
    ev.preventDefault(); ev.stopPropagation(); if (k === 'y' || ev.shiftKey) redoDraft(); else undoDraft();
  }, true);
  $('draftModal').addEventListener('click', ev => { if (ev.target === $('draftModal')) closeDraft(); });
  const cv = $('draftCv');
  cv.addEventListener('pointerdown', ev => {
    cv.setPointerCapture(ev.pointerId); const p = toPlan(ev);
    redraw(); DRAFT.touch.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (DRAFT.touch.size === 2) {   /* deuxième doigt : on abandonne le geste en cours, les deux doigts zooment et déplacent le plan */
      if (DRAFT.drag) settle(DRAFT.drag);
      DRAFT.cur = null; DRAFT.drag = null; DRAFT.erasing = false; DRAFT.pan = null;
      const [a, b] = [...DRAFT.touch.values()], r = cv.getBoundingClientRect(), [x0, y0, size] = planView(), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      DRAFT.pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, size, mid: [x0 + (mx - r.left) / r.width * size, y0 + (1 - (my - r.top) / r.height) * size] };
      return;
    }
    if (ev.button > 0) { if (zoomed()) { DRAFT.pan = p; setCursor(p); } return; }   /* clic droit ou molette enfoncée : glisser le plan, même avec un outil actif */
    const z = zoneAt(p); if (z) { grab(...z, p); setCursor(p); return; }   /* un instrument sous le doigt passe avant l'outil */
    if (!DRAFT.tool) { if (zoomed()) { DRAFT.pan = p; setCursor(p); } return; }   /* la main sur le plan zoomé : on le fait glisser */
    if (DRAFT.tool === 'erase') { DRAFT.erasing = 'first'; eraseAt(p); return; }
    if (DRAFT.tool === 'point') { setStrokes([...DRAFT.strokes, { col: DRAFT.color, pt: snap(p) }]); SFX.click(); return; }
    if (DRAFT.tool === 'beacon') { placeBeacon(p); return; }
    const guide = guideAt(p), q = guide ? onGuide(guide, p) : p;
    DRAFT.cur = { col: DRAFT.color, w: DRAFT.width, pts: [q, q], guide };
  });
  cv.addEventListener('pointermove', ev => {
    if (DRAFT.touch.has(ev.pointerId)) DRAFT.touch.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (DRAFT.pinch) {
      if (DRAFT.touch.size < 2) return;
      const [a, b] = [...DRAFT.touch.values()], r = cv.getBoundingClientRect(), z = DRAFT.pinch, size = clamp(z.size * z.d / (Math.hypot(a[0] - b[0], a[1] - b[1]) || 1), W.C.view[2] / 6, W.C.view[2]);
      setView(z.mid[0] - ((a[0] + b[0]) / 2 - r.left) / r.width * size, z.mid[1] - (1 - ((a[1] + b[1]) / 2 - r.top) / r.height) * size, size); redraw(); return;
    }
    const p = toPlan(ev);
    if (DRAFT.pan) { const [x0, y0, size] = planView(); setView(x0 + DRAFT.pan[0] - p[0], y0 + DRAFT.pan[1] - p[1], size); redraw(); return; }
    if (DRAFT.drag) { dragTo(p); redraw(); return; }
    setCursor(p);
    if (DRAFT.erasing) { eraseAt(p); redraw(); return; }
    if (!DRAFT.cur) return;
    redraw();
    if (DRAFT.cur.guide) DRAFT.cur.pts[1] = onGuide(DRAFT.cur.guide, p); else DRAFT.cur.pts.push(p);
  });
  const end = ev => {
    DRAFT.touch.delete(ev.pointerId); redraw();
    if (DRAFT.pinch) { if (!DRAFT.touch.size) DRAFT.pinch = null; return; }   /* le zoom à deux doigts finit quand les deux sont levés */
    DRAFT.erasing = false; DRAFT.pan = null;
    if (DRAFT.drag) { settle(DRAFT.drag); DRAFT.drag = null; }
    const s = DRAFT.cur; DRAFT.cur = null; if (!s) return;
    if (s.guide) s.pts = s.pts.map(q => onGuide(s.guide, q, true));
    if (s.pts.length < 2) return;
    if (s.pts.length <= 2 && Math.hypot(s.pts[1][0] - s.pts[0][0], s.pts[1][1] - s.pts[0][1]) <= 0.05) return;
    const add = [{ col: s.col, w: s.w, pts: s.pts }], Q = TROUSSE.square;
    if (s.guide && s.guide.perp && Q.snap) add.push({ col: s.col, rt: [Q.x, Q.y, Q.a] });   /* perpendiculaire tracée à l'équerre calée : on code l'angle droit */
    setStrokes([...DRAFT.strokes, ...add]);
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('contextmenu', ev => ev.preventDefault());
  cv.addEventListener('wheel', ev => { ev.preventDefault(); zoomAt(toPlan(ev), ev.deltaY > 0 ? 1.18 : 1 / 1.18); redraw(); }, { passive: false });
  const centre = () => { const [x0, y0, size] = planView(); return [x0 + size / 2, y0 + size / 2]; };
  $('btnDraftZoomIn').addEventListener('click', () => { zoomAt(centre(), 1 / 1.5); redraw(); });
  $('btnDraftZoomOut').addEventListener('click', () => { zoomAt(centre(), 1.5); redraw(); });
  $('btnDraftZoomFit').addEventListener('click', () => { DRAFT.view = null; $('btnDraftZoomFit').disabled = true; redraw(); });
}

/* ---------- schéma joint aux questions : les points cités dans l'énoncé, sur un petit quadrillage ---------- */
export function questionFigure(text, triangle = false) {
  const pts = [...text.matchAll(/(?:\b([A-Z])\s?)?\(\s*(−?-?\d+(?:,\d+)?)\s*;\s*(−?-?\d+(?:,\d+)?)\s*\)/g)]
    .map(m => ({ name: m[1] || '', x: Number(m[2].replace('−', '-').replace(',', '.')), y: Number(m[3].replace('−', '-').replace(',', '.')) }));
  if (pts.length < 2) return null;
  const x0 = Math.floor(Math.min(...pts.map(p => p.x))) - 1, x1 = Math.ceil(Math.max(...pts.map(p => p.x))) + 1;
  const y0 = Math.floor(Math.min(...pts.map(p => p.y))) - 1, y1 = Math.ceil(Math.max(...pts.map(p => p.y))) + 1;
  const cell = Math.max(12, Math.min(26, 240 / Math.max(x1 - x0, y1 - y0))), m = 26, Wd = Math.max(120, (x1 - x0) * cell + m + 8), H = (y1 - y0) * cell + m + 8;
  const X = x => m + (x - x0) * cell, Y = y => 8 + (y1 - y) * cell, fmt = v => String(v).replace('-', '−').replace('.', ',');
  let svg = `<svg class="dlg-fig" width="${Wd}" height="${H}" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Schéma des points de l'énoncé">`;
  for (let x = x0; x <= x1; x++) svg += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="#cbd5e1"/><text x="${X(x)}" y="${H - 4}" font-size="10" text-anchor="middle" fill="#b91c1c">${fmt(x)}</text>`;
  for (let y = y0; y <= y1; y++) svg += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="#cbd5e1"/><text x="${m - 5}" y="${Y(y) + 3.5}" font-size="10" text-anchor="end" fill="#1d4ed8">${fmt(y)}</text>`;
  if (triangle) {   /* indice : le triangle rectangle en pointillés, avec la longueur des deux côtés de l'angle droit */
    const [A, B] = pts, Cx = B.x, Cy = A.y, dx = Math.abs(B.x - A.x), dy = Math.abs(B.y - A.y);
    svg += `<path d="M${X(A.x)} ${Y(A.y)} L${X(Cx)} ${Y(Cy)} L${X(B.x)} ${Y(B.y)}" fill="none" stroke="#1f6feb" stroke-width="2" stroke-dasharray="5 4"/>`;
    const s = 9, ux = Math.sign(A.x - Cx) || 1, uy = Math.sign(B.y - Cy) || 1;
    svg += `<path d="M${X(Cx) + ux * s} ${Y(Cy)} L${X(Cx) + ux * s} ${Y(Cy) - uy * s} L${X(Cx)} ${Y(Cy) - uy * s}" fill="none" stroke="#1f6feb" stroke-width="1.5"/>`;
    if (dx) svg += `<text x="${(X(A.x) + X(Cx)) / 2}" y="${Y(Cy) + (uy > 0 ? 15 : -6)}" font-size="12" font-weight="800" text-anchor="middle" fill="#1d4ed8">${fmt(dx)}</text>`;
    if (dy) svg += `<text x="${X(Cx) + (ux > 0 ? -8 : 8)}" y="${(Y(Cy) + Y(B.y)) / 2 + 4}" font-size="12" font-weight="800" text-anchor="${ux > 0 ? 'end' : 'start'}" fill="#1d4ed8">${fmt(dy)}</text>`;
  }
  svg += `<line x1="${X(pts[0].x)}" y1="${Y(pts[0].y)}" x2="${X(pts[1].x)}" y2="${Y(pts[1].y)}" stroke="#f59e0b" stroke-width="2"/>`;
  const serre = i => pts.slice(0, i).some(q => Math.abs(X(q.x) - X(pts[i].x)) < 74 && Math.abs(Y(q.y) - Y(pts[i].y)) < 16);   /* deux points voisins : le nom du second passe en dessous */
  for (const [i, p] of pts.entries()) svg += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="#f59e0b" stroke="#fff" stroke-width="2"/><text x="${X(p.x) + (X(p.x) > Wd - 62 ? -7 : 7)}" y="${Y(p.y) + (serre(i) ? 17 : -7)}" text-anchor="${X(p.x) > Wd - 62 ? 'end' : 'start'}" font-size="12" font-weight="700" fill="#17202a">${p.name || `(${fmt(p.x)} ; ${fmt(p.y)})`}</text>`;
  return svg + '</svg>';
}

