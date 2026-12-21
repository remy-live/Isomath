/* Mini-carte et brouillon.
   Dans un coin de l'écran, le plan vu de dessus (quadrillage, axes, bâtiments, détective, repères de l'énigme).
   Un clic l'agrandit en brouillon : on y dessine à main levée ou à la règle, en couleur, et on gomme.
   Les tracés (en coordonnées du monde) restent visibles sur la miniature ; ils s'effacent à chaque nouvel objectif.
   Utiliser le brouillon ne coûte rien : chercher en dessinant, c'est ce qu'on veut encourager. */
import { $ } from '../core/dom.js';
import { fmtCoord, GRID, TAU } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { toWorld } from '../game/coords.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';

export const DRAFT = { strokes: [], tool: 'pen', color: '#1f2937', width: 3, open: false, cur: null, base: null, baseCity: null, lastMini: 0 };

export const DRAFT_COLORS = ['#1f2937', '#d13448', '#1f6feb', '#15803d', '#f59e0b'];
export const DRAFT_TOOLS = [['pen', '✏️ Stylo'], ['line', '📏 Trait droit'], ['erase', '🧽 Gomme']];

export function clearDraft() { DRAFT.strokes = []; DRAFT.cur = null; }

/* La ville a été reconstruite : le fond du plan est à redessiner */
export function resetPlan() { DRAFT.base = null; DRAFT.baseCity = null; }

/* fond du plan, dessiné une fois par ville dans un canevas hors écran (1024 px) : sol, eau, rues, parcs, bâtiments, arbres, axes */
function baseLayer() {
  if (DRAFT.baseCity === W.id && DRAFT.base) return DRAFT.base;
  const N = 1024, k = N / GRID, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const c = cv.getContext('2d'), C = W.C, X = x => x * k, Y = y => N - y * k, st = 0.125;
  c.fillStyle = '#f3f1ea'; c.fillRect(0, 0, N, N);
  for (let y = 0; y < GRID; y += st) for (let x = 0; x < GRID; x += st) {   /* eau, rues et trottoirs, case par case */
    const cx = x + st / 2, cy = y + st / 2, z = C.zAt(cx, cy), r = C.roadAt(cx, cy);
    const col = z < -0.3 ? '#9fd3f0' : r === 1 ? '#d5dae2' : r === 2 ? '#e8e4da' : null;
    if (col) { c.fillStyle = col; c.fillRect(X(x), Y(y + st), k * st + 0.6, k * st + 0.6); }
  }
  /* bâtiments et gros objets, avec une petite ombre portée */
  const shape = (o, dx, dy) => {
    if (o.r !== undefined) { c.beginPath(); c.arc(X(o.x) + dx, Y(o.y) + dy, o.r * k, 0, TAU); c.fill(); return; }
    c.save(); c.translate(X(o.cx) + dx, Y(o.cy) + dy); c.rotate(-Math.atan2(o.s, o.c)); c.beginPath(); c.roundRect(-o.hw * k, -o.hd * k, o.hw * 2 * k, o.hd * 2 * k, 4); c.fill(); c.restore();
  };
  const big = C.col.filter(o => (o.r !== undefined ? o.r >= 0.25 : Math.min(o.hw, o.hd) >= 0.12)), small = C.col.filter(o => o.r !== undefined && o.r < 0.25 && o.r >= 0.1);
  c.fillStyle = 'rgba(15,23,42,0.13)'; big.forEach(o => shape(o, 4, 4));
  c.fillStyle = '#c3cad6'; big.forEach(o => shape(o, 0, 0));
  c.strokeStyle = '#94a3b8'; c.lineWidth = 1.5; big.forEach(o => { if (o.r === undefined) { c.save(); c.translate(X(o.cx), Y(o.cy)); c.rotate(-Math.atan2(o.s, o.c)); c.beginPath(); c.roundRect(-o.hw * k, -o.hd * k, o.hw * 2 * k, o.hd * 2 * k, 4); c.stroke(); c.restore(); } });
  c.fillStyle = '#7fb77e'; small.forEach(o => { c.beginPath(); c.arc(X(o.x), Y(o.y), Math.max(5, o.r * k * 1.4), 0, TAU); c.fill(); });   /* arbres et petits objets */
  const { ox, oy } = C.math;
  c.strokeStyle = 'rgba(71,85,105,0.16)'; c.lineWidth = 1;
  for (let g = 0; g <= GRID; g++) { c.beginPath(); c.moveTo(X(g), 0); c.lineTo(X(g), N); c.moveTo(0, Y(g)); c.lineTo(N, Y(g)); c.stroke(); }
  c.lineWidth = 3.5; c.strokeStyle = '#d13448'; c.beginPath(); c.moveTo(0, Y(oy)); c.lineTo(N, Y(oy)); c.stroke();
  c.strokeStyle = '#1f6feb'; c.beginPath(); c.moveTo(X(ox), 0); c.lineTo(X(ox), N); c.stroke();
  /* graduations : contre l'axe, ou à l'intérieur du plan quand l'origine est au bord */
  const lx = Math.max(X(ox) + 6, 6), ly = Math.min(Y(oy) + 6, N - 30);
  c.font = '800 24px sans-serif'; c.textBaseline = 'top'; c.lineWidth = 5; c.strokeStyle = 'rgba(243,241,234,0.95)';
  for (let g = 1; g < GRID; g++) {
    if ((g - ox) % 2 === 0) { c.textAlign = 'center'; c.fillStyle = '#b91c1c'; c.strokeText(fmtCoord(g - ox), X(g), ly); c.fillText(fmtCoord(g - ox), X(g), ly); }
    if ((g - oy) % 2 === 0) { c.textAlign = 'left'; c.fillStyle = '#1d4ed8'; c.strokeText(fmtCoord(g - oy), lx, Y(g) - 13); c.fillText(fmtCoord(g - oy), lx, Y(g) - 13); }
  }
  DRAFT.base = cv; DRAFT.baseCity = W.id;
  return cv;
}

/* le plan complet (fond, repères de l'énigme, tracés, détective) sur un canevas carré de taille N */
function drawPlan(cv) {
  const N = cv.width, k = N / GRID, c = cv.getContext('2d'), X = x => x * k, Y = y => N - y * k;
  c.drawImage(baseLayer(), 0, 0, N, N);
  if (W.C.fete && W.C.fete.zone) { c.font = `${N * 0.075}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(W.C.fete.item.icon, X(W.C.fete.zone[0]), Y(W.C.fete.zone[1])); }   /* la zone de fête */
  if (S.proof && S.proof.prims) {   /* points et segments de l'énigme (repère maths) */
    c.strokeStyle = '#f59e0b'; c.fillStyle = '#f59e0b'; c.lineWidth = Math.max(1.5, N / 220);
    for (const p of S.proof.prims) {
      if (p[0] === 'pt') { const w = toWorld(p[1]); c.beginPath(); c.arc(X(w[0]), Y(w[1]), Math.max(3, N / 110), 0, TAU); c.fill(); }
      else if (p[0] === 'seg' || p[0] === 'vec' || p[0] === 'axis') { const a = toWorld(p[1]), b = toWorld(p[2]); c.setLineDash(p[3] || p[0] === 'axis' ? [5, 4] : []); c.beginPath(); c.moveTo(X(a[0]), Y(a[1])); c.lineTo(X(b[0]), Y(b[1])); c.stroke(); c.setLineDash([]); }
    }
  }
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const s of [...DRAFT.strokes, ...(DRAFT.cur ? [DRAFT.cur] : [])]) {
    c.strokeStyle = s.col; c.lineWidth = s.w * N / 512; c.beginPath();
    s.pts.forEach((p, i) => (i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1])))); c.stroke();
  }
  /* le détective : une flèche orientée dans sa direction */
  const P = W.player, r = Math.max(6, N / 60), a = -P.yaw;
  c.save(); c.translate(X(P.x), Y(P.y)); c.rotate(a);
  c.fillStyle = '#17202a'; c.strokeStyle = '#fff'; c.lineWidth = Math.max(2, N / 300);
  c.beginPath(); c.moveTo(r * 1.4, 0); c.lineTo(-r, r * 0.9); c.lineTo(-r * 0.45, 0); c.lineTo(-r, -r * 0.9); c.closePath(); c.fill(); c.stroke(); c.restore();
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
  return [(ev.clientX - r.left) / r.width * GRID, (1 - (ev.clientY - r.top) / r.height) * GRID];
}
function eraseAt(p) {
  const near = s => s.pts.some((q, i) => { if (i === 0) return Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.3; const a = s.pts[i - 1], dx = q[0] - a[0], dy = q[1] - a[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]) < 0.3; });
  const n = DRAFT.strokes.length; DRAFT.strokes = DRAFT.strokes.filter(s => !near(s)); return n !== DRAFT.strokes.length;
}

export function openDraft() { DRAFT.open = true; $('draftModal').classList.add('show'); syncDraftUi(); drawPlan($('draftCv')); SFX.click(); }
export function closeDraft() { DRAFT.open = false; DRAFT.cur = null; $('draftModal').classList.remove('show'); }

function syncDraftUi() {
  document.querySelectorAll('#draftTools [data-tool]').forEach(b => b.classList.toggle('active', b.dataset.tool === DRAFT.tool));
  document.querySelectorAll('#draftColors [data-col]').forEach(b => b.classList.toggle('active', b.dataset.col === DRAFT.color));
  document.querySelectorAll('#draftWidths [data-w]').forEach(b => b.classList.toggle('active', Number(b.dataset.w) === DRAFT.width));
}

export function bindDraft() {
  const tools = $('draftTools'), cols = $('draftColors');
  DRAFT_TOOLS.forEach(([k, label]) => { const b = document.createElement('button'); b.className = 'seg-btn'; b.dataset.tool = k; b.textContent = label; tools.appendChild(b); });
  DRAFT_COLORS.forEach(col => { const b = document.createElement('button'); b.className = 'draft-col'; b.dataset.col = col; b.style.background = col; b.setAttribute('aria-label', 'Couleur ' + col); cols.appendChild(b); });
  tools.addEventListener('click', ev => { const b = ev.target.closest('[data-tool]'); if (b) { DRAFT.tool = b.dataset.tool; syncDraftUi(); } });
  cols.addEventListener('click', ev => { const b = ev.target.closest('[data-col]'); if (b) { DRAFT.color = b.dataset.col; if (DRAFT.tool === 'erase') DRAFT.tool = 'pen'; syncDraftUi(); } });
  $('draftWidths').addEventListener('click', ev => { const b = ev.target.closest('[data-w]'); if (b) { DRAFT.width = Number(b.dataset.w); syncDraftUi(); } });
  $('miniMap').addEventListener('click', openDraft);
  $('btnDraftClose').addEventListener('click', closeDraft);
  $('btnDraftClear').addEventListener('click', () => { clearDraft(); SFX.click(); });
  $('draftModal').addEventListener('click', ev => { if (ev.target === $('draftModal')) closeDraft(); });
  const cv = $('draftCv');
  cv.addEventListener('pointerdown', ev => {
    cv.setPointerCapture(ev.pointerId); const p = toPlan(ev);
    if (DRAFT.tool === 'erase') { DRAFT.erasing = true; eraseAt(p); return; }
    DRAFT.cur = { col: DRAFT.color, w: DRAFT.width, pts: [p, p], line: DRAFT.tool === 'line' };
  });
  cv.addEventListener('pointermove', ev => {
    const p = toPlan(ev);
    if (DRAFT.erasing) { eraseAt(p); return; }
    if (!DRAFT.cur) return;
    if (DRAFT.cur.line) DRAFT.cur.pts[1] = p; else DRAFT.cur.pts.push(p);
  });
  const end = () => { DRAFT.erasing = false; if (DRAFT.cur) { const s = DRAFT.cur; if (s.pts.length > 2 || Math.hypot(s.pts[1][0] - s.pts[0][0], s.pts[1][1] - s.pts[0][1]) > 0.05) DRAFT.strokes.push(s); DRAFT.cur = null; } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
}

/* ---------- schéma joint aux questions : les points cités dans l'énoncé, sur un petit quadrillage ---------- */
export function questionFigure(text, triangle = false) {
  const pts = [...text.matchAll(/(?:\b([A-Z])\s?)?\(\s*(−?-?\d+(?:,\d+)?)\s*;\s*(−?-?\d+(?:,\d+)?)\s*\)/g)]
    .map(m => ({ name: m[1] || '', x: Number(m[2].replace('−', '-').replace(',', '.')), y: Number(m[3].replace('−', '-').replace(',', '.')) }));
  if (pts.length < 2) return null;
  const x0 = Math.floor(Math.min(...pts.map(p => p.x))) - 1, x1 = Math.ceil(Math.max(...pts.map(p => p.x))) + 1;
  const y0 = Math.floor(Math.min(...pts.map(p => p.y))) - 1, y1 = Math.ceil(Math.max(...pts.map(p => p.y))) + 1;
  const cell = Math.max(12, Math.min(26, 240 / Math.max(x1 - x0, y1 - y0))), m = 26, Wd = (x1 - x0) * cell + m + 8, H = (y1 - y0) * cell + m + 8;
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
  for (const p of pts) svg += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="#f59e0b" stroke="#fff" stroke-width="2"/><text x="${X(p.x) + 7}" y="${Y(p.y) - 7}" font-size="12" font-weight="700" fill="#17202a">${p.name || `(${fmt(p.x)} ; ${fmt(p.y)})`}</text>`;
  return svg + '</svg>';
}

