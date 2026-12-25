/* Calque 2D : noms des lieux, graduations, règle, tracés de preuve, lumières de nuit, confettis. */
import { $ } from '../core/dom.js';
import { clamp, fmtFr, TAU } from '../core/util.js';
import { advLabels } from '../game/adventure.js';
import { AMB } from '../game/ambiance.js';
import { fmtPt, toMath, toWorld } from '../game/coords.js';
import { ASC } from '../game/etages.js';
import { EXPRESS } from '../game/express.js';
import { figProps } from '../game/figprops.js';
import { gadgetMarks, stepGadget } from '../game/gadgets.js';
import { DEPART } from '../game/ile.js';
import { knownNpc } from '../game/investigation.js';
import { atMaison, maisonAction } from '../game/maison.js';
import { NAV } from '../game/nav.js';
import { PLAN } from '../game/plan.js';
import { REV } from '../game/reveal.js';
import { codeMarks } from '../game/sacoche.js';
import { prog } from '../game/save.js';
import { SIDE } from '../game/sidequests.js';
import { S, seeAll } from '../game/state.js';
import { tableTargets } from '../game/tabletop.js';
import { curTheme } from '../game/themes.js';
import { trialBest } from '../game/trials.js';
import { W } from '../game/world.js';
import { drawGuideMarks, MARKS, meBox } from './guide-marks.js';
import { drawWeather } from './weather.js';
import { beacons } from '../ui/draft.js';
import { guideTells } from '../ui/guide.js';
import { PLACING } from '../ui/maison-panel.js';

/* Calque 2D (canvas #ov) posé sur la scène WebGL : noms, repères, règle, tracés de preuve, effets */
const ovc = $('ov'), octx = ovc.getContext('2d');
export function resizeOverlay(vis) {
  const w = Math.floor(vis.W * vis.dpr), h = Math.floor(vis.H * vis.dpr);
  if (ovc.width !== w || ovc.height !== h) { ovc.width = w; ovc.height = h; }
}

export /* une tarte coupée en d parts égales, dont n sont colorées : l'étiquette des fractions (mode Aventure) */
function drawPie(c, x, y, n, d) {
  const R = 17, a0 = -Math.PI / 2;
  c.save();
  c.beginPath(); c.arc(x, y, R + 3, 0, TAU); c.fillStyle = 'rgba(15,23,42,0.92)'; c.fill();
  c.beginPath(); c.arc(x, y, R, 0, TAU); c.fillStyle = '#fef3c7'; c.fill();
  c.beginPath(); c.moveTo(x, y); c.arc(x, y, R, a0, a0 + TAU * n / d); c.closePath(); c.fillStyle = '#f59e0b'; c.fill();
  c.strokeStyle = '#78350f'; c.lineWidth = 1.2;
  for (let k = 0; k < d; k++) { const a = a0 + TAU * k / d; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); c.stroke(); }
  c.restore();
}

const LABEL_R = 4.5;   /* dans un lieu, distance (en carreaux) en deçà de laquelle un nom s'affiche */

/* Une flèche au bord de l'écran vers un point hors champ : (dx, dy) est sa direction à l'écran, vue du détective */
function edgeArrow(c, vis, dx, dy, text, o) {
  const n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, cx = vis.W / 2, cy = vis.H / 2 + 10, k = Math.min((vis.W / 2 - 30) / Math.abs(ux || 1e-6), (vis.H / 2 - 84) / Math.abs(uy || 1e-6)), x = cx + ux * k, y = cy + uy * k;
  c.save(); c.translate(x, y); c.rotate(Math.atan2(uy, ux)); c.fillStyle = o.bg; c.strokeStyle = '#fff'; c.lineWidth = 2; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(15, 0); c.lineTo(-7, -10); c.lineTo(-2, 0); c.lineTo(-7, 10); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.font = o.font; const half = c.measureText(text).width / 2 + 8;
  pill(c, text, Math.max(half + 6, Math.min(vis.W - half - 6, x - ux * 30)), y - uy * 30 + 24, o);
}

function pill(c, text, x, y, o = {}) {
  if (x < -1e4) return;   /* point derrière la caméra */
  c.font = o.font || '700 10.8px ' + 'sans-serif';
  const tw = c.measureText(text).width + 12, h = o.h || 18;
  c.fillStyle = o.bg || 'rgba(255,255,255,0.92)'; c.strokeStyle = o.stroke || 'rgba(15,23,42,0.18)'; c.lineWidth = 1;
  c.beginPath(); if (c.roundRect) c.roundRect(x - tw / 2, y - h / 2, tw, h, h / 2); else c.rect(x - tw / 2, y - h / 2, tw, h); c.fill(); if (!o.noStroke) c.stroke();
  c.fillStyle = o.fg || '#0f172a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 0.5);
}

/* Les étiquettes se placent sans se recouvrir : chacune est demandée pendant le dessin (label), puis posée à la fin (placeLabels), des plus utiles aux moins utiles,
   à côté de son point si la place est prise. Elles évitent les pastilles (mark) et les panneaux de l'interface, et restent entières à l'écran.
   Un nom de lieu qui ne tient nulle part attend que l'on s'approche ; le nom d'un personnage à qui l'on peut parler (must) s'affiche toujours. */
const LAB = { ask: [], taken: [], last: new Map(), hud: [], hudT: -1 };
const HUD_BOXES = ['caseCard', 'miniMap', 'coordPill', 'btnAct', 'viewSeg', 'joy'];
const label = (key, text, x, y, o, prio, must) => LAB.ask.push({ key, text, x, y, o, prio, must });
const mark = (x, y, r) => LAB.taken.push([x - r, y - r, x + r, y + r]);
const hits = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
function placeLabels(c, vis, t) {
  if (t - LAB.hudT > 0.4 || t < LAB.hudT) { LAB.hudT = t; LAB.hud = [...HUD_BOXES.map($), ...document.querySelectorAll('.bar-group')].filter(e => e && e.checkVisibility()).map(e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }); }
  const last = LAB.last; LAB.last = new Map();
  for (const l of LAB.ask.sort((a, b) => b.prio - a.prio)) {
    c.font = l.o.font || '700 10.8px sans-serif'; const w = c.measureText(l.text).width / 2 + 7, h = (l.o.h || 18) / 2 + 1, side = w + 14;
    const at = ([dx, dy]) => { const x = clamp(l.x + dx, w + 3, vis.W - w - 3), y = clamp(l.y + dy, h + 3, vis.H - h - 3); return [x - w, y - h, x + w, y + h]; };
    const free = b => !LAB.taken.some(q => hits(b, q)) && !LAB.hud.some(q => hits(b, q));
    const spots = [[0, 0], [0, -20], [0, 20], [side, 0], [-side, 0], [0, -38], [0, 38], [side, -20], [-side, -20], [side, 20], [-side, 20]], was = last.get(l.key);
    let d = (was ? [was, ...spots] : spots).find(q => free(at(q)));   /* la place de l'image d'avant d'abord : une étiquette ne saute pas d'un côté à l'autre */
    if (!d) { if (!l.must) continue; d = [0, 0]; }
    const b = at(d); LAB.last.set(l.key, d); LAB.taken.push(b); pill(c, l.text, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, l.o);
  }
  LAB.ask = [];
}

/* Trace une ligne brisée de points 3D (segments coupés proprement s'ils passent derrière la caméra) */
function polyline(c, cam, pts, closed) {
  const n = pts.length, m = closed ? n : n - 1;
  c.beginPath();
  for (let i = 0; i < m; i++) { const sg = cam.projSeg(pts[i], pts[(i + 1) % n]); if (!sg) continue; c.moveTo(sg[0].x, sg[0].y); c.lineTo(sg[1].x, sg[1].y); }
}

export function drawOverlay(cam, vis, dt) {
  /* en vue derrière le détective, seuls les noms proches sont affichés */
  const tooFar = o => cam.persp && Math.hypot(o.x - W.player.x, o.y - W.player.y) > 8;
  const c = octx, C = W.C, P = W.player, t = W.time; LAB.taken = [];
  c.setTransform(vis.dpr, 0, 0, vis.dpr, 0, 0); c.clearRect(0, 0, vis.W, vis.H);
  if (ASC.ride) return;   /* dans l'ascenseur : ni étiquettes ni repères */
  drawWeather(c, vis, dt, C.indoor || S.plain ? 'beau' : S.weather);   /* sous les étiquettes, qui restent lisibles */
  const pr = (x, y, z = 0) => cam.proj(x, y, z), gz = (x, y) => Math.max(C.zAt(x, y), -0.14);
  /* lumières de la nuit */
  const T = S.T || curTheme();   /* l'ambiance du moment (elle change avec l'heure en « Journée qui passe ») */
  const glow = (x, y, rad, a, col) => { const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.arc(x, y, rad, 0, TAU); c.fill(); };
  if (T.lamps) {
    c.globalCompositeOperation = 'lighter';
    for (const l of C.lamps) {
      const top = pr(l.x, l.y, l.z), gr = pr(l.x, l.y, 0.01);
      if (top.x < -80 || top.y < -80 || top.x > vis.W + 80 || top.y > vis.H + 80) continue;
      if (top.behind || gr.behind) continue;
      /* le halo a la taille de la lampe à l'écran : loin, il rapetisse ; tout près (vue de derrière), il est plafonné et adouci pour ne pas éblouir */
      const sc = cam.scaleAt(l.x, l.y, l.z), k = cam.persp ? Math.min(sc, vis.H * 0.16) : sc, soft = cam.persp ? 0.55 : 1;
      glow(gr.x, gr.y, k * 0.85, 0.22 * soft, '255,200,110'); glow(top.x, top.y, k * 0.22, 0.55 * soft, '255,225,150');
    }
    for (const v of W.vehicles) {
      const f = pr(v.x + Math.cos(v.yaw) * (v.spec.half + 0.35), v.y + Math.sin(v.yaw) * (v.spec.half + 0.35), 0.02);
      if (!f.behind) glow(f.x, f.y, (cam.persp ? Math.min(cam.scaleAt(v.x, v.y, 0.02), vis.H * 0.16) : cam.scale) * 0.45, cam.persp ? 0.16 : 0.28, '255,240,190');
    }
    c.globalCompositeOperation = 'source-over';
  }
  c.globalAlpha = 1;
  /* les lueurs d'un lieu (torches, feu de camp, projecteurs) : de jour comme de nuit, tant que leur flamme brûle */
  if (C.glows.length) {
    c.globalCompositeOperation = 'lighter';
    for (const l of C.glows) {
      const u = l.on ? l.on() : 1; if (u <= 0) continue;
      const q = pr(l.x, l.y, l.z); if (q.behind || q.x < -120 || q.y < -120 || q.x > vis.W + 120 || q.y > vis.H + 120) continue;
      const sc = cam.scaleAt(l.x, l.y, l.z), k = cam.persp ? Math.min(sc, vis.H * 0.2) : sc;
      glow(q.x, q.y, k * l.r, u * (0.3 + 0.05 * Math.sin(t * 9 + l.x * 7)), l.col);
    }
    c.globalCompositeOperation = 'source-over';
  }
  /* les feuilles qui tombent (game/ambiance.js) */
  for (const f of AMB.leaves) {
    const q = pr(f.x, f.y, f.z); if (q.behind) continue;
    const k = (cam.persp ? Math.min(cam.scaleAt(f.x, f.y, f.z), vis.H * 0.3) : cam.scale) * 0.045;
    c.save(); c.translate(q.x, q.y); c.rotate(t * 1.4 + f.ph); c.fillStyle = f.col; c.globalAlpha = Math.min(1, f.z * 3); c.beginPath(); c.ellipse(0, 0, k, k * 0.5, 0, 0, TAU); c.fill(); c.restore();
  }
  c.globalAlpha = 1;
  /* fumées et autres particules */
  for (const s of W.smoke) { const p = pr(s.x, s.y, s.z); c.globalAlpha = clamp(s.a, 0, 1); c.fillStyle = s.col || '#e2e8f0'; c.beginPath(); c.arc(p.x, p.y, s.r * cam.scale, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
  /* le nom des deux axes, au bout des flèches (pas en vue de derrière) */
  if (S.showAxes && !cam.persp && !DEPART.on && !PLAN.on) {
    const { ox, oy } = C.math, A1 = C.land[1];
    c.font = '800 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const xe = pr(A1 + 1.5, oy, 0.03), ye = pr(ox, A1 + 1.5, 0.03); c.fillStyle = '#d13448'; c.fillText('x', xe.x, xe.y); c.fillStyle = '#1f6feb'; c.fillText('y', ye.x, ye.y);
  }
  /* Pythagoria : facteurs peints sur les bords, calcul de la case sous le détective,
     miaulement près des cachettes, nombre aimé par chaque chat à poser */
  if (C.table) {
    const cur = EXPRESS.cur, { ox, oy } = C.math, n = C.table.n;
    const f = clamp(cam.scale * 0.3, 9, 22), fh = clamp(cam.scale * 0.42, 11, 30), vis2 = q => !q.behind && q.x > -30 && q.y > -30 && q.x < vis.W + 30 && q.y < vis.H + 30;
    const near = (x, y) => !cam.persp || Math.hypot(x - P.x, y - P.y) < 8;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `900 ${fh.toFixed(0)}px sans-serif`; c.fillStyle = '#fff';
    for (let k = 1; k <= n; k++) for (const [x, y] of [[ox + k, oy], [ox, oy + k]]) { if (!near(x, y)) continue; const q = pr(x, y, 0.02); if (vis2(q)) c.fillText(String(k), q.x, q.y); }
    { const q = pr(ox, oy, 0.02); if (vis2(q)) c.fillText('×', q.x, q.y); }
    c.font = `800 ${f.toFixed(0)}px sans-serif`; c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,0.85)';
    for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) {
      const x = ox + i, y = oy + j; if (!near(x, y)) continue;
      if (!S.tableShow) continue;   /* valeurs affichées seulement si l'enseignant le demande (réglage valeurs=1 ou barre de debug) */
      const q = pr(x, y, 0.02); if (!vis2(q)) continue;
      const v = String(i * j); c.strokeText(v, q.x, q.y); c.fillStyle = '#475569'; c.fillText(v, q.x, q.y);
    }
    { /* sous les pieds du détective : le calcul seulement, jamais le résultat */
      const m = toMath(P.x, P.y), i = Math.round(m[0]), j = Math.round(m[1]);
      if (Math.hypot(m[0] - i, m[1] - j) < 0.42 && i >= 1 && j >= 1 && i <= n && j <= n) { const q = pr(P.x, P.y, P.z - 0.02); if (vis2(q)) pill(c, `${i} × ${j}`, q.x, q.y + 16, { bg: '#17202a', fg: '#fff', noStroke: true, h: 20, font: '800 12.5px sans-serif' }); }
    }
    if (cur && EXPRESS.running && cur.meow && cur.targets) {   /* on entend miauler quand on s'approche d'une cachette */
      for (const tg of cur.targets) {
        if (EXPRESS.found.some(f2 => f2[0] === tg[0] && f2[1] === tg[1])) continue;
        const x = ox + tg[0], y = oy + tg[1], d = Math.hypot(x - P.x, y - P.y); if (d > 2.2) continue;
        const q = pr(x, y, 0.03); if (!vis2(q)) continue;
        c.strokeStyle = `rgba(245,158,11,${(1 - d / 2.2) * 0.9})`; c.lineWidth = 2.5; c.setLineDash([4, 4]);
        for (let r = 0; r < 3; r++) { const rr = (cam.scale * 0.25) * (1 + r * 0.6 + (t * 0.8 % 0.6)); c.beginPath(); c.ellipse(q.x, q.y, rr, rr * Math.max(0.35, Math.sin(cam.pitch)), 0, 0, TAU); c.stroke(); }
        c.setLineDash([]);
      }
    }
    for (const k of EXPRESS.cats) {   /* chats à poser : leur nombre au-dessus de la tête, et la valeur de leur case une fois assis */
      const d = k.pet, q = pr(d.x, d.y, d.z + 0.42); if (!vis2(q)) continue;
      pill(c, k.at ? `${k.def.label} → ${k.v}` : `♥ ${k.def.label}`, q.x, q.y, { bg: k.def.col === '#f8fafc' ? '#475569' : k.def.col, fg: '#fff', noStroke: true, h: 18, font: '800 11px sans-serif' });
    }
  }
  /* tracé de preuve (se dessine progressivement) */
  if (S.proof && !REV.cur) {   /* la preuve se trace après la découverte : son point et son étiquette tomberaient pile sur la trace qu'on vient de trouver */
    S.proof.t = Math.min(1, S.proof.t + dt * 0.9); const k = S.proof.t;
    c.lineCap = 'round';
    for (const pm of S.proof.prims) {
      const kind = pm[0];
      if (kind === 'seg' || kind === 'vec' || kind === 'axis') {
        const a = toWorld(pm[1]), b = toWorld(pm[2]), A3 = [a[0], a[1], gz(a[0], a[1]) + 0.05], B3 = [b[0], b[1], gz(b[0], b[1]) + 0.05];
        const sg = cam.projSeg(A3, A3.map((v, i) => v + (B3[i] - v) * k)); if (!sg) continue;
        const [A, E] = sg, B = E;
        c.strokeStyle = kind === 'axis' ? '#0f766e' : (pm[3] ? '#f59e0b' : '#15803d'); c.lineWidth = kind === 'axis' ? 2.4 : (pm[3] ? 2.2 : 3.4);
        c.setLineDash(kind === 'axis' ? [9, 6] : (pm[3] ? [5, 4] : []));
        c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(E.x, E.y); c.stroke(); c.setLineDash([]);
        if (kind === 'vec' && k > 0.95) { const an = Math.atan2(B.y - A.y, B.x - A.x); c.fillStyle = '#15803d'; c.beginPath(); c.moveTo(B.x, B.y); c.lineTo(B.x - 12 * Math.cos(an - 0.4), B.y - 12 * Math.sin(an - 0.4)); c.lineTo(B.x - 12 * Math.cos(an + 0.4), B.y - 12 * Math.sin(an + 0.4)); c.closePath(); c.fill(); }
      } else if (kind === 'circ' || kind === 'arc') {
        const ce = toWorld(pm[1]), r = pm[2], a0 = kind === 'arc' ? pm[3] * Math.PI / 180 : 0, a1 = kind === 'arc' ? pm[4] * Math.PI / 180 : TAU, n = 64;
        c.strokeStyle = kind === 'arc' ? '#15803d' : '#6d28d9'; c.lineWidth = kind === 'arc' ? 3.4 : 2.2; c.setLineDash(kind === 'arc' ? [] : [6, 5]); c.beginPath();
        const pts = []; for (let i = 0; i <= n * k; i++) { const an = a0 + (a1 - a0) * i / n; pts.push([ce[0] + Math.cos(an) * r, ce[1] + Math.sin(an) * r, 0.05]); }
        polyline(c, cam, pts, false); c.stroke(); c.setLineDash([]);
      } else if (kind === 'poly') {
        c.strokeStyle = '#15803d'; c.lineWidth = 3; c.fillStyle = 'rgba(21,128,61,0.12)'; c.globalAlpha = k;
        const pts = pm[1].map(m => { const w = toWorld(m); return [w[0], w[1], 0.05]; }), qs = pts.map(p => pr(p[0], p[1], p[2]));
        if (!qs.some(q => q.behind)) { c.beginPath(); qs.forEach((q, i) => (i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y))); c.closePath(); c.fill(); }
        polyline(c, cam, pts, true); c.stroke(); c.globalAlpha = 1;
      }
    }
    for (const pm of S.proof.prims) if (pm[0] === 'pt') {
      const w = toWorld(pm[1]), q = pr(w[0], w[1], gz(w[0], w[1]) + 0.06);
      c.fillStyle = '#15803d'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(q.x, q.y, (S.calm ? 8 : 6) * Math.min(1, k * 1.5), 0, TAU); c.fill(); c.stroke();
      if (pm[2] && k > 0.6) pill(c, pm[2], q.x, q.y + (S.calm ? 24 : 17), { bg: '#15803d', fg: '#fff', noStroke: true, h: S.calm ? 24 : 16, font: S.calm ? '800 16px sans-serif' : '700 10.4px sans-serif' });
    }
  }
  /* debug : emprises des objets solides (rouge) et cases interdites de la grille de déplacement (points) */
  if (S.debugCol) {
    c.strokeStyle = 'rgba(220,38,38,0.85)'; c.lineWidth = 1.5;
    for (const o of C.col) {
      const pts = o.r !== undefined ? [...Array(12)].map((_, i) => [o.x + Math.cos(i / 12 * TAU) * o.r, o.y + Math.sin(i / 12 * TAU) * o.r])
        : [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [o.cx + u * o.hw * o.c - v * o.hd * o.s, o.cy + u * o.hw * o.s + v * o.hd * o.c]);
      polyline(c, cam, pts.map(([x, y]) => [x, y, gz(x, y) + 0.02]), true); c.stroke();
    }
    c.fillStyle = 'rgba(220,38,38,0.55)';
    for (let y = P.y - 4; y < P.y + 4; y += 0.125) for (let x = P.x - 4; x < P.x + 4; x += 0.125) if (!NAV.free(x, y)) { const q = pr(x, y, gz(x, y) + 0.01); if (!q.behind) c.fillRect(q.x - 1.5, q.y - 1.5, 3, 3); }
  }
  /* destination, erreur */
  if (S.dest && P.path) { const q = pr(S.dest[0], S.dest[1], gz(S.dest[0], S.dest[1]) + 0.02); c.strokeStyle = '#1f6feb'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(q.x, q.y, 9 + Math.sin(t * 6) * 1.5, (9 + Math.sin(t * 6) * 1.5) * Math.max(0.35, Math.sin(cam.pitch)), 0, 0, TAU); c.stroke(); }
  if (S.wrong) { S.wrong.t -= dt; const q = pr(S.wrong.x, S.wrong.y, gz(S.wrong.x, S.wrong.y) + 0.03); c.globalAlpha = clamp(S.wrong.t, 0, 1); c.strokeStyle = '#d13448'; c.lineWidth = 3; c.beginPath(); c.moveTo(q.x - 8, q.y - 8); c.lineTo(q.x + 8, q.y + 8); c.moveTo(q.x + 8, q.y - 8); c.lineTo(q.x - 8, q.y + 8); c.stroke(); c.globalAlpha = 1; if (S.wrong.t <= 0) S.wrong = null; }
  /* règle */
  if (S.ruler && S.rulerA) {
    const B = S.rulerB || S.hover;
    if (!B) {   /* au doigt, rien ne survole le plan : le premier point se montre seul, en attendant le second */
      const A = S.rulerA, q = pr(A.x, A.y, 0.06); c.fillStyle = '#1f6feb'; c.beginPath(); c.arc(q.x, q.y, 6, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      $('rulerText').textContent = `Premier point : ${fmtPt(A.x, A.y)}. Touche le second.`;
    } else {
      const A = S.rulerA, pA = pr(A.x, A.y, 0.06), pB = pr(B.x, B.y, 0.06), A3 = [A.x, A.y, 0.06], B3 = [B.x, B.y, 0.06], C3 = [B.x, A.y, 0.06];
      c.strokeStyle = '#f59e0b'; c.lineWidth = 2.2; c.setLineDash([5, 4]); polyline(c, cam, [A3, C3, B3], false); c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#1f6feb'; c.lineWidth = 3; polyline(c, cam, [A3, B3], false); c.stroke();
      for (const q of [pA, pB]) { c.fillStyle = '#1f6feb'; c.beginPath(); c.arc(q.x, q.y, 5, 0, TAU); c.fill(); }
      const dx = Math.abs(B.x - A.x), dy = Math.abs(B.y - A.y), d = Math.hypot(dx, dy) * 100;
      pill(c, `${fmtFr(d, d % 1 < 0.05 ? 0 : 1)} m`, (pA.x + pB.x) / 2, (pA.y + pB.y) / 2 - 12, { bg: '#1f6feb', fg: '#fff', noStroke: true });
      $('rulerText').textContent = `${fmtPt(A.x, A.y)} → ${fmtPt(B.x, B.y)} : écart x = ${fmtFr(dx * 100, 0)} m • écart y = ${fmtFr(dy * 100, 0)} m • distance ≈ ${fmtFr(d, 1)} m`;
    }
  }
  /* noms des lieux */
  if (S.showLabels) {
    for (const lm of C.pois) {
      if (S.calm && !guideTells(lm.name)) continue;   /* interface simple : seulement les lieux dont la phrase parle */
      if (tooFar(lm) || (C.lieu && !seeAll() && Math.hypot(lm.x - P.x, lm.y - P.y) > LABEL_R)) continue;   /* dans un lieu, les noms n'apparaissent qu'en s'approchant */
      const q = pr(lm.x, lm.y, lm.z + 0.3); if (q.x < -60 || q.y < -20 || q.x > vis.W + 60 || q.y > vis.H + 20) continue;
      label(lm, lm.ax !== undefined && lm.ax !== null && lm.ay !== null ? `${lm.name} ${fmtPt(lm.ax, lm.ay)}` : lm.name, q.x, q.y, {}, 20 - Math.hypot(lm.x - P.x, lm.y - P.y) / 10);
    }
    if (S.calm) { const g = stepGadget(); if (g) { const q = pr(g.mark[0], g.mark[1], g.mark[2] + 0.25); label(g, g.name, q.x, q.y, {}, 30); } }   /* le graphique que l'étape demande de lire */
    for (const lb of C.labels) {
      if (S.calm && !guideTells(lb.name)) continue;
      if (lb.axis ? false : (!cam.persp && S.zoom < 1.25)) continue;
      if (tooFar(lb)) continue;
      const q = pr(lb.x, lb.y, lb.z + 0.2); if (q.x < -40 || q.y < -20 || q.x > vis.W + 40 || q.y > vis.H + 20) continue; label(lb, lb.name, q.x, q.y, { bg: lb.axis ? 'rgba(15,118,110,0.92)' : 'rgba(255,255,255,0.78)', fg: lb.axis ? '#fff' : '#334155', font: '700 10px sans-serif', h: 16, noStroke: true }, 10);
    }
  }
  for (const lb of advLabels()) { const q = pr(lb.x, lb.y, lb.z); if (lb.pie) drawPie(c, q.x, q.y - 8, lb.pie[0], lb.pie[1]); else pill(c, lb.text, q.x, q.y, lb.o); }   /* mode Aventure : nombres des objets et des caisses, toujours visibles */
  /* curiosités */
  const got = prog(W.id).spots;
  C.spots.forEach((ms, i) => {
    const q = pr(ms.x, ms.y, ms.z + 0.42 + Math.sin(t * 3 + ms.x) * 0.05), done = got.includes(i);
    c.globalAlpha = done ? 0.55 : 1; c.fillStyle = 'rgba(255,255,255,0.96)'; c.strokeStyle = done ? '#94a3b8' : '#6d28d9'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(q.x, q.y, 11.5, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y, 12);
    c.font = '12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(ms.icon, q.x, q.y + 0.5); c.globalAlpha = 1;
  });
  /* balises lumineuses : leur numéro au pied de la colonne, pour faire le lien avec le plan ; hors champ, une flèche au bord de l'écran dit où elle est, et à combien de carreaux */
  for (const s of beacons()) {
    const [bx, by] = s.pt, q = pr(bx, by, Math.max(0, C.zAt(bx, by)) + 0.75), o = { bg: s.col, fg: '#fff', noStroke: true, font: '800 10.4px sans-serif', h: 17 };
    if (!q.behind && q.x > 12 && q.x < vis.W - 12 && q.y > 64 && q.y < vis.H - 44) { pill(c, `Balise ${s.beacon}`, q.x, q.y, o); continue; }
    const d = Math.round(Math.hypot(bx - P.x, by - P.y)), label = `Balise ${s.beacon} • ${d} carreau${d > 1 ? 'x' : ''}`;
    if (cam.persp) { const fx = P.x - cam.eye[0], fy = P.y - cam.eye[1], n = Math.hypot(fx, fy), ux = n > 0.01 ? fx / n : Math.cos(P.yaw), uy = n > 0.01 ? fy / n : Math.sin(P.yaw);   /* vue « Dans ses pas » : devant = du regard vers le détective */
      edgeArrow(c, vis, (bx - P.x) * uy - (by - P.y) * ux, -((bx - P.x) * ux + (by - P.y) * uy), label, o); }
    else { const p0 = pr(P.x, P.y, P.z); edgeArrow(c, vis, q.x - p0.x, q.y - p0.y, label, o); }
  }
  /* manipulations du lieu : une pastille orange tant qu'on ne l'a pas essayée, grise ensuite */
  for (const { g, done } of gadgetMarks()) {
    const m = g.mark, q = pr(m[0], m[1], m[2] + Math.sin(t * 3 + g.x) * 0.04);
    c.globalAlpha = done ? 0.5 : 1; c.fillStyle = done ? 'rgba(255,255,255,0.9)' : '#fb923c'; c.strokeStyle = done ? '#94a3b8' : '#9a3412'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(q.x, q.y, 11.5, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y, 12);
    c.font = '12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(g.icon, q.x, q.y + 0.5); c.globalAlpha = 1;
  }
  /* la maison : une pastille sur ce qui est à portée, et les cœurs d'un animal qu'on caresse */
  { const a = !S.dlg && !PLACING.id && maisonAction(); if (a) { const q = pr(a.x, a.y, a.z + Math.sin(t * 3) * 0.03); c.font = '17px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,255,255,0.94)'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.4; c.beginPath(); c.arc(q.x, q.y, 14, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y, 14); c.fillStyle = '#000'; c.fillText(a.icon, q.x, q.y + 1); } }
  if (atMaison()) C.sparkles.forEach((k, i) => { const q = pr(k.x, k.y, k.z); c.globalAlpha = 0.65 + 0.35 * Math.sin(t * 4 + i); c.font = `${(11 + 3 * Math.sin(t * 4 + i)).toFixed(1)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('✨', q.x, q.y); c.globalAlpha = 1; });
  for (const h of W.hearts || []) if (h.t > 0) { const q = pr(h.x, h.y, h.z + h.t * 0.35); c.globalAlpha = Math.min(1, 1.4 - h.t); c.font = '20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('❤️', q.x, q.y); c.globalAlpha = 1; }
  /* la figure de l'énoncé sur son chevalet (game/figprops.js) : la même pastille */
  for (const f of figProps()) {
    const q = pr(f.x, f.y, f.z + 0.86 + Math.sin(t * 3 + f.x) * 0.04);
    c.fillStyle = '#fb923c'; c.strokeStyle = '#9a3412'; c.lineWidth = 1.6; c.beginPath(); c.arc(q.x, q.y, 11.5, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y, 12);
    c.font = '12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(f.icon, q.x, q.y + 0.5);
  }
  /* messages codés et papiers à ramasser (game/sacoche.js) : la même pastille */
  for (const f of codeMarks()) {
    const q = pr(f.x, f.y, f.z + f.h + 0.14 + Math.sin(t * 3 + f.x) * 0.04);
    c.fillStyle = '#fb923c'; c.strokeStyle = '#9a3412'; c.lineWidth = 1.6; c.beginPath(); c.arc(q.x, q.y, 11.5, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y, 12);
    c.font = '12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(f.icon, q.x, q.y + 0.5);
  }
  /* le casse-tête sur la table (game/tabletop.js) : une pastille par emplacement à toucher, la contenance au-dessus des récipients */
  for (const s of tableTargets()) {
    const q = pr(s.x, s.y, s.z), w = s.wide ? 26 : 13; c.font = '800 13px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.globalAlpha = s.dim ? 0.55 : 1; c.fillStyle = s.sel ? '#f97316' : '#ffffff'; c.strokeStyle = s.sel ? '#9a3412' : '#334155'; c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(q.x - w, q.y - 13, w * 2, 26, 13); c.fill(); c.stroke(); c.fillStyle = s.sel ? '#ffffff' : '#0f172a'; c.fillText(s.text, q.x, q.y + 1); c.globalAlpha = 1;
  }
  /* témoins proches */
  for (const n of W.npcs) {
    if (n.hidden || S.calm) continue; const d = Math.hypot(n.x - P.x, n.y - P.y); if (d > 2.6) continue;   /* interface simple : le gros bouton dit déjà « Parler » */
    const q = pr(n.x, n.y, n.z + (n.cat ? 0.3 : 0.52)); if (q.x < -20 || q.y < -20 || q.x > vis.W + 20 || q.y > vis.H + 20) continue;
    const known = knownNpc(n); if (!known && d >= 0.8) continue;   /* un inconnu : pas de nom, seulement la bulle quand on est assez près pour lui parler */
    label(n, known ? (d < 0.8 ? '💬 ' : '') + n.name : '💬', q.x, q.y, { bg: 'rgba(15,23,42,0.88)', fg: '#fff', noStroke: true, font: '700 10.4px sans-serif', h: 17 }, 40 - d, d < 0.8);
  }
  /* passants qui ont une question */
  { const asked = prog(W.id).asked;
    for (const w of W.walkers) {
      if (!w.quiz || asked.includes(w.idx) || w.talking) continue;
      const q = pr(w.x, w.y, w.z + 0.5 + Math.sin(t * 3 + w.seed) * 0.03);
      if (q.x < -20 || q.y < -20 || q.x > vis.W + 20 || q.y > vis.H + 20) continue;
      c.fillStyle = '#f59e0b'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(q.x, q.y, 8.5, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y, 9);
      c.fillStyle = '#fff'; c.font = '900 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', q.x, q.y + 0.5);
    } }
  /* portes des bâtiments où l'on peut entrer : icône et étoiles gagnées */
  for (const d of C.doors || []) {
    const q = pr(d.x, d.y, C.zAt(d.x, d.y) + 0.75 + Math.sin(t * 2.5 + d.x) * 0.03); if (q.x < -30 || q.y < -30 || q.x > vis.W + 30 || q.y > vis.H + 30) continue;
    const b = trialBest(d); label(d, `🚪 Entrer • ${b}/3 ★`, q.x, q.y, { bg: 'rgba(124,58,237,0.92)', fg: '#fff', noStroke: true, font: '700 11px sans-serif', h: 19 }, 25);
  }
  /* habitants qui demandent un service (« ! ») */
  for (const g of SIDE.givers) {
    const d = Math.hypot(g.x - P.x, g.y - P.y), q = pr(g.x, g.y, g.z + 0.52 + Math.sin(t * 3 + g.seed) * 0.03);
    if (q.x < -20 || q.y < -20 || q.x > vis.W + 20 || q.y > vis.H + 20) continue;
    if (!g.done && !g.talking) { c.fillStyle = SIDE.active === g ? '#16a34a' : '#eab308'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(q.x, q.y - 4, 9.5, 0, TAU); c.fill(); c.stroke(); mark(q.x, q.y - 4, 10);
      c.fillStyle = '#fff'; c.font = '900 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(SIDE.active === g ? '…' : '!', q.x, q.y - 3.5); }
    if (d < 2.2) label(g, g.name, q.x, q.y + 15, { bg: 'rgba(15,23,42,0.88)', fg: '#fff', noStroke: true, font: '700 10.4px sans-serif', h: 17 }, 38 - d);
  }
  { const b = meBox(cam); if (b) LAB.taken.push(b); }   /* le nom d'un lieu ne passe pas sous l'étiquette du détective */
  placeLabels(c, vis, t); drawGuideMarks(c, cam, vis, t);
  /* repère du détective (visible même derrière un bâtiment) ; vu de dessus au départ, son portrait le remplace */
  if (!MARKS.faces) { const q = pr(P.x, P.y, P.z + 0.62), b = Math.sin(t * 4) * 2.5; c.fillStyle = '#f59e0b'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(q.x - 7, q.y - 9 + b); c.lineTo(q.x + 7, q.y - 9 + b); c.lineTo(q.x, q.y + 1 + b); c.closePath(); c.stroke(); c.fill(); }
  /* mouettes */
  if (C.gulls) { c.strokeStyle = '#ffffff'; c.lineWidth = 2; for (const g of C.gulls) { g.a += g.spd * dt; const q = pr(g.cx + Math.cos(g.a) * g.r, g.cy + Math.sin(g.a) * g.r * 0.58, g.z + Math.sin(t * 3 + g.a) * 0.12), fl = Math.sin(t * 7 + g.a * 2) * 4;
    c.beginPath(); c.moveTo(q.x - 7, q.y - fl); c.quadraticCurveTo(q.x - 2, q.y - 4, q.x, q.y); c.quadraticCurveTo(q.x + 2, q.y - 4, q.x + 7, q.y - fl); c.stroke(); } }
  /* confettis */
  for (let i = S.confetti.length - 1; i >= 0; i--) {
    const f = S.confetti[i]; if (f.x === null) { const q = pr(f.wx, f.wy, 0.6); f.x = q.x; f.y = q.y; }
    f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt; f.a -= dt * 0.5;
    if (f.a <= 0) { S.confetti.splice(i, 1); continue; }
    c.globalAlpha = clamp(f.a, 0, 1); c.fillStyle = f.col; c.fillRect(f.x, f.y, f.s, f.s * 0.65);
  }
  c.globalAlpha = 1;
}
