/* Chargement d'une ville : géométrie, ombres, témoins, acteurs, caméra. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { resetAmbiance } from './ambiance.js';
import { lifeOf } from './bulle.js';
import { LOOKS, OUTFITS } from './characters.js';
import { resetChase } from './chase.js';
import { fmtPt, onFloor, toWorld } from './coords.js';
import { resetCourse } from './course.js';
import { resetDelivery, spotsAt } from './delivery.js';
import { leaveFloor } from './etages.js';
import { caseContext, EXPRESS, onCityLoaded } from './express.js';
import { spawnExtras } from './extras.js';
import { spawnFauna } from './fauna.js';
import { currentFete } from './fetes.js';
import { plantBoxes, restoreBoxes } from './fouille.js';
import { onTrack, resetGadgets, scanRides } from './gadgets.js';
import { resetHazards } from './hazards.js';
import { spawnHunt } from './hunt.js';
import { spawnHomePets } from './maison.js';
import { NAV } from './nav.js';
import { poiText } from './places.js';
import { PLAN } from './plan.js';
import { enterPov, POV } from './pov.js';
import { plantCodes, spawnCodes } from './sacoche.js';
import { isDone, prog, SAVE, saveGame, stepDone } from './save.js';
import { reglerPortes } from './serrures.js';
import { spawnSideQuests } from './sidequests.js';
import { baseZoom, S } from './state.js';
import { startSurvol } from './survol.js';
import { curTheme } from './themes.js';
import { plantDecoys } from './traces.js';
import { spawnActors, W } from './world.js';
import { GLR } from '../render/gl.js';
import { buildShadows } from '../render/shadows.js';
import { dressPlayer } from '../ui/design.js';
import { openDlg } from '../ui/dialog.js';
import { clearDraft, resetPlan } from '../ui/draft.js';
import { renderProgress, syncToggles } from '../ui/hud.js';
import { toast } from '../ui/toast.js';
import { decorate } from '../world/decor.js';
import { festive } from '../world/fetes-decor.js';
import { axeY } from '../world/kit.js';

const MARK = 1.02;   /* la sorte des marques du repère (axes, graduations) : la neige ne les recouvre pas (render/gl.js) */

export function buildHelpers(C) {
  const gl = [], ax = [], { ox, oy } = C.math;
  const seg = (x0, y0, x1, y1, w) => {
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, [a, b] = C.land; if (!C.inside(mx, my) && !(C.gridOut && Math.min(x0, y0) >= a && Math.max(x1, y1) <= b)) return;
    if (C.stepped && C.stepped(mx, my)) return;   /* pas de trait sur un escalier : posé à plat, il flotterait au-dessus des marches */
    const zz = C.zAt(mx, my); if (zz < -0.2) return;
    const z = (C.terraced ? zz : Math.min(zz, 0)) + 0.011, h = w / 2, vert = x0 === x1;   /* ville en terrasses : le quadrillage suit chaque niveau */
    gl.push({ verts: vert ? [[x0 - h, y0, z], [x0 + h, y0, z], [x0 + h, y1, z], [x0 - h, y1, z]] : [[x0, y0 - h, z], [x1, y0 - h, z], [x1, y0 + h, z], [x0, y0 + h, z]], color: '#0f172a', alpha: 0.15, noEdge: true, n: [0, 0, 1], kind: 1.05 });   /* sorte 1,05 : le quadrillage (render/gl.js le garde lisible sous la neige) */
  };
  for (let i = 0; i <= C.size; i++) for (let s = 0; s < C.size; s += 0.5) {
    seg(i, s, i, s + 0.5, (i - ox) % 3 === 0 ? 0.034 : 0.018); seg(s, i, s + 0.5, i, (i - oy) % 3 === 0 ? 0.034 : 0.018);
  }
  const z = 0.03, [A0, A1] = C.land, L = A1 + 0.75, [B0, B1] = axeY(C), M = B1 + 0.75;
  for (const [x0, x1] of A0 < ox ? [[A0, ox], [ox, L]] : [[A0, L]]) ax.push({ verts: [[x0, oy - 0.04, z], [x1, oy - 0.04, z], [x1, oy + 0.04, z], [x0, oy + 0.04, z]], color: '#d13448', noEdge: true, n: [0, 0, 1], kind: MARK });
  ax.push(
    { verts: [[L, oy - 0.16, z], [L + 0.34, oy, z], [L, oy + 0.16, z]], color: '#d13448', noEdge: true, n: [0, 0, 1], kind: MARK },
    ...Array.from({ length: B1 - B0 + 1 }, (_, n) => { const i = B0 + n, y0 = i, y1 = i < B1 ? i + 1 : M, zz = (C.terraced ? Math.max(0, C.zAt(ox + 0.05, Math.min(B1 - 0.01, i + 0.5))) : 0) + z;   /* axe des ordonnées, niveau par niveau */
      return { verts: [[ox - 0.04, y0, zz], [ox + 0.04, y0, zz], [ox + 0.04, y1, zz], [ox - 0.04, y1, zz]], color: '#1f6feb', noEdge: true, n: [0, 0, 1], kind: MARK }; }),
    { verts: [[ox - 0.16, M, z], [ox + 0.16, M, z], [ox, M + 0.34, z]], color: '#1f6feb', noEdge: true, n: [0, 0, 1], kind: MARK });
  /* une petite graduation en travers de chaque axe, à chaque point entier (le nombre est peint à côté : render/plates.js) */
  for (let i = A0; i <= A1; i++) {
    ax.push({ verts: [[i - 0.03, oy - 0.11, z + 0.001], [i + 0.03, oy - 0.11, z + 0.001], [i + 0.03, oy + 0.11, z + 0.001], [i - 0.03, oy + 0.11, z + 0.001]], color: '#9f1239', noEdge: true, n: [0, 0, 1], kind: MARK });
    if (i >= B0 && i <= B1) ax.push({ verts: [[ox - 0.11, i - 0.03, z + 0.001], [ox + 0.11, i - 0.03, z + 0.001], [ox + 0.11, i + 0.03, z + 0.001], [ox - 0.11, i + 0.03, z + 0.001]], color: '#1e40af', noEdge: true, n: [0, 0, 1], kind: MARK });
  }
  /* quatre demi-axes : les abscisses, les ordonnées, puis leurs côtés négatifs (vides quand l'origine est dans le coin) ; k : ce qu'on en voit, de 0 à 1 (sur la Clairière, ils poussent : game/ile.js) */
  const red = new Set(['#d13448', '#9f1239']), half = (i, neg) => ({ i, k: 1, mesh: GLR.mesh([{ faces: ax.filter(f => { const o = i ? oy : ox, mid = f.verts.reduce((a, v) => a + v[i], 0) / f.verts.length; return red.has(f.color) === !i && (mid < o - 0.05) === neg; }) }]) });
  return { grid: GLR.mesh([{ faces: gl }]), axes: [half(0, false), half(1, false), half(0, true), half(1, true)] };
}

/* Ombre de contact : un liseré sombre au sol autour de chaque bâtiment, pour qu'il ait l'air posé et non collé sur le plan */
function contactShadows(C) {
  for (const k of C.col) {
    if (k.r !== undefined ? k.r < 0.3 : Math.min(k.hw, k.hd) < 0.28) continue;
    if (C.zAt(k.cx ?? k.x, k.cy ?? k.y) < -0.05) continue;
    const pts = [];
    if (k.r !== undefined) for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; pts.push([k.x + Math.cos(a) * (k.r + 0.07), k.y + Math.sin(a) * (k.r + 0.07)]); }
    else for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lx = sx * (k.hw + 0.07), ly = sy * (k.hd + 0.07); pts.push([k.cx + lx * k.c - ly * k.s, k.cy + lx * k.s + ly * k.c]); }
    C.ground.push({ verts: pts.map(p => [p[0], p[1], 0.0076]), color: '#1e293b', n: [0, 0, 1], noEdge: true, alpha: 0.14, kind: 1 });
  }
}

/* la vue de départ d'une ville */
function frameCity(def, x, y, snap) {
  S.tYaw = def.yaw; S.tPitch = def.pitch; S.showGrid = def.showGrid; S.showAxes = def.showAxes; S.follow = true; S.tZoom = baseZoom(def);
  if (POV.on) enterPov();   /* la vue derrière le détective repart dans le dos du personnage */
  clearDraft(); PLAN.on = false; S.cx = S.tCx = x; S.cy = S.tCy = y;
  if (snap) { S.yaw = S.tYaw; S.pitch = S.tPitch; S.zoom = S.tZoom; }
}

export function loadCity(id, opts = {}) {
  if (W.mesh) { leaveFloor(W.mesh, opts.stay); GLR.free(W.gridMesh); W.axes.forEach(a => GLR.free(a.mesh)); GLR.free(W.shadow); W.anim.forEach(a => GLR.free(a.mesh)); }
  const def = CITY_DEFS[id]; W.floors = def.floors || null; W.floor = opts.floor || 0;   /* stay : on change seulement d'étage (game/etages.js) */
  const C = def.build(W.floor); S.cz = 0;   /* la caméra revient au niveau du sol (la Tour la fait monter avec l'ascenseur) */
  C.mini = !!def.mini;   /* mini-ville : une prise en main, sans services des passants ni chasse de fête (trop peu de place) */
  C.life = lifeOf(id); if (C.life < 5) C.spots = [];   /* ce qui vit autour de l'enquête arrive peu à peu (game/bulle.js) */
  W.C = C; W.id = id; W.smoke = [];
  const q = QUESTS[id], p = prog(id);
  const keep = q.steps.flatMap(st => [...(onFloor(st) ? [st.at] : []), ...(st.deliver && onFloor(spotsAt(st)) ? st.deliver.spots : [])]).map(pt => toWorld(pt));
  decorate(C, keep);
  festive(C, currentFete(), keep);
  contactShadows(C);
  reglerPortes(C, id); plantCodes(C, q);   /* les supports des messages codés sont des obstacles */
  NAV.build(C);
  /* Un témoin se tient pile au point de l'énigme : là où l'élève le voit, il lit les bonnes coordonnées. Si ce point est pris (la chaussée d'un carrefour,
     un monument, un autre témoin), il attend juste à côté, au coin du carrefour. Vu sous l'angle de départ de la ville, le coin tourné vers la caméra est caché par l'immeuble
     qui le borde : un témoin placé là passe au coin d'en face, où on le voit en arrivant. */
  const eye = [-Math.sin(def.yaw), -Math.cos(def.yaw)], hidden = o => Math.abs(o[0]) > 0.4 && Math.abs(o[1]) > 0.4 && Math.abs(eye[0]) > 0.3 && Math.abs(eye[1]) > 0.3 && o[0] * eye[0] > 0 && o[1] * eye[1] > 0;
  q.steps.forEach((st, i) => {
    if (!st.who || !onFloor(st)) return;
    const t = toWorld(st.at), exact = NAV.free(t[0], t[1]) && !C.roadAt(t[0], t[1]) && !C.npcs.some(n => Math.hypot(n.x - t[0], n.y - t[1]) < 0.3), off = hidden(st.who.off) ? [-st.who.off[0], -st.who.off[1]] : st.who.off; let x = t[0] + (exact ? 0 : off[0]), y = t[1] + (exact ? 0 : off[1]);
    if (!NAV.free(x, y)) { const c = NAV.nearest(NAV.cell(x, y)); if (c >= 0) [x, y] = NAV.pos(c); }
    const who = st.who;
    C.npcs.push({ id: who.id, name: who.name, look: who.look ? LOOKS[who.look] : null, cat: !!who.cat, kind: who.kind, col: who.col, col2: who.col2, mask: who.mask, sit: who.sit,
      sc: who.sc || 1, x, y, yaw: exact ? Math.atan2(eye[1], eye[0]) : Math.atan2(t[1] - y, t[0] - x), step: i, hidden: !!who.cat && !stepDone(p, i) });
  });
  C.wander = C.wander.filter(w => NAV.free(w.x, w.y));
  if (C.lieu) { const seen = NAV.reachable(C.spawn.x, C.spawn.y); C.wander = C.wander.filter(w => seen[NAV.cell(w.x, w.y)]); }   /* un lieu sème ses points de promenade partout : on retire ceux d'un enclos ou d'une salle fermée par une grille */
  spawnExtras(C, q.steps, st => toWorld(st.at));
  plantDecoys(C, keep);   /* quelques objets sans importance par terre : tout ce qui se voit n'est pas un indice (game/traces.js) */
  plantBoxes(C, keep);   /* et de quoi fouiller, s'il n'y en a pas assez (game/fouille.js) */
  W.mesh = GLR.mesh([{ faces: C.ground }, ...C.parts]);
  W.shadowSun = curTheme().sun; W.shadow = GLR.shadowMesh(buildShadows(C, W.shadowSun));
  C.pois.forEach(p => C.looks.push({ k: 'poi', x: p.x, y: p.y, r: 1.05, name: p.name, text: p.text || poiText(p.name) }));
  const h = buildHelpers(C); W.gridMesh = h.grid; W.axes = h.axes;
  W.anim = C.anim.map(a => ({ mesh: GLR.mesh(a.parts), fn: a.fn }));
  spawnActors(C); spawnFauna(C); resetDelivery(); spawnCodes(C, q);
  let sx = C.spawn.x, sy = C.spawn.y;
  if (!NAV.free(sx, sy)) { const c = NAV.nearest(NAV.cell(sx, sy)); if (c >= 0) [sx, sy] = NAV.pos(c); }
  W.player = { kind: 'player', x: sx, y: sy, z: C.zAt(sx, sy), yaw: C.spawn.yaw || 0, look: OUTFITS[S.outfit].look, sc: 1.12, seed: 1, phase: 0, mv: 0, path: null, pi: 0 };
  dressPlayer(); spawnHomePets();
  S.proof = null; S.wrong = null; S.rulerA = S.rulerB = null; S.dest = null; S.confetti = [];
  resetPlan(); if (!opts.stay) frameCity(def, sx, sy, opts.snap);
  syncToggles(); renderProgress();
  if (!def.place) SAVE.last = id;   /* on ne reprend pas une partie dans l'Entrepôt */
  saveGame();
  if (!opts.stay) { startSurvol(!!def.survol && !opts.quiet); onCityLoaded(); }
  restoreBoxes();
  const X = caseContext();
  scanRides(); C.wander = C.wander.filter(w => !onTrack(w.x, w.y));   /* personne ne s'arrête là où passe un tracteur ou un wagonnet */
  spawnSideQuests(C, X); spawnHunt(C, keep); resetGadgets(); resetHazards(); resetAmbiance(); resetCourse(); resetChase();
  if (!opts.quiet) {
    if (EXPRESS.mode === 'story' && !p.intro && !isDone(id)) { p.intro = true; saveGame(); openDlg([{ who: '📁 ' + q.title, text: q.intro }]); }
    else toast(C.fete && C.fete.zone ? `${def.label} : ${currentFete().label} ! ${C.fete.name} : près du point ${fmtPt(...C.fete.zone.map(Math.round))}.` : def.label, C.fete ? 'ok' : undefined);
  }
}

/* Où l'on est, pour y revenir après une leçon, ou pour refaire une étape : même ville, même étage, même endroit */
export const hereNow = () => ({ city: W.id, floor: W.floor, x: W.player.x, y: W.player.y, yaw: W.player.yaw });
export function returnTo(back) {
  loadCity(back.city, { quiet: true, snap: true, floor: back.floor }); if (!NAV.free(back.x, back.y)) return;
  Object.assign(W.player, { x: back.x, y: back.y, yaw: back.yaw }); S.cx = S.tCx = back.x; S.cy = S.tCy = back.y;
}
