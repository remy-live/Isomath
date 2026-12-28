/* Les étages : un lieu à plusieurs niveaux et son ascenseur (le Grand Hôtel, cities/hotel.js). L'abscisse, l'ordonnée, et un troisième nombre : l'étage.
   Voir aussi le panneau des boutons (ui/lift-panel.js) et l'aide (game/bulle.js).
   La définition du lieu porte floors : { min, max, H (hauteur d'un étage), cab: [x0, y0, x1, y1] (la cabine, repère de l'énigme), names (étage → son nom), tries (combien de manipulations, tous étages réunis),
   facade(n) et ground() (les murs extérieurs d'un étage, la rue : world/immeuble.js), plein (de l'étage 0, on voit tout l'immeuble, dessiné en petit par build(0) : la hauteur de chacun de ses étages) }, et build(n) construit l'étage n. Une étape dit le sien : floor (0 par défaut).
   Un seul étage vit à la fois, W.floor : ses gens, ses objets, sa grille de déplacement. Il est toujours à la hauteur 0 du monde ; ceux du dessous ne montrent que leur façade.
   Pendant un trajet, l'étage d'arrivée est déjà chargé : la cabine et la caméra partent de la hauteur de l'étage quitté, et l'on voit passer chaque étage. */
import { CITY_DEFS } from '../cities/index.js';
import { M4 } from '../core/math3d.js';
import { clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { lifeOf } from './bulle.js';
import { LOOKS } from './characters.js';
import { toMath, toWorld } from './coords.js';
import { DELIV, keepCarried } from './delivery.js';
import { EXPRESS } from './express.js';
import { walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { atMaison } from './maison.js';
import { S } from './state.js';
import { visiting } from './visit.js';
import { W } from './world.js';
import { pushBox, pushPerson } from '../render/actors.js';
import { GLR } from '../render/gl.js';
import { pushPlate } from '../render/plates.js';
import { cabineParts, porteParts } from '../world/cabine.js';

/* t : le temps du trajet (négatif : les portes se ferment) ; z : la hauteur de la cabine, vue de l'étage d'arrivée ; lots : les étages dessinés, faces : les façades, une fois construits */
export const ASC = { id: '', ride: false, from: 0, to: 0, t: 0, dur: 0, z: 0, heard: 0, door: 0, lots: new Map(), faces: new Map() };   /* door : de 0 (portes fermées) à 1 (ouvertes) */
const DOORS = 0.7, GREEN = '#15803d', GASTON = { kind: 'npc', look: LOOKS.liftier, sc: 1.12, seed: 4.2, phase: 0, mv: 0 };

/* l'étage où se trouve la cabine, au dixième près pendant un trajet */
export const liftLevel = () => (W.floors ? W.floor + ASC.z / W.floors.H : 0);
/* pendant un trajet, l'étage d'arrivée ne se montre qu'à mi-chemin du dernier palier : avant, il cacherait la cabine */
export const floorHidden = () => ASC.ride && Math.round(liftLevel()) !== ASC.to;
export const inLift = () => { if (!W.floors) return false; const [x, y] = toMath(W.player.x, W.player.y), [x0, y0, x1, y1] = W.floors.cab; return x > x0 && x < x1 && y > y0 && y < y1; };
export const liftSpot = () => { const [x0, y0, x1, y1] = W.floors.cab; return [(x0 + x1) / 2, (y0 + y1) / 2]; };
/* le détective est-il à moins de r carreaux de l'entrée ? */
const nearLift = r => { const [x, y] = toWorld([liftSpot()[0], W.floors.cab[1]]); return Math.hypot(W.player.x - x, W.player.y - y) < r; };
/* On touche l'ascenseur : le détective y entre. Rend vrai si le doigt était dessus. */
export function liftTap(sx, sy, cam) {
  if (!liftWorks() || ASC.ride) return false;
  const [x0, y0, x1, y1] = W.floors.cab, on = z => { const p = cam.unproj(sx, sy, z), [x, y] = toMath(p.x, p.y); return x > x0 - 0.1 && x < x1 + 0.1 && y > y0 - 0.1 && y < y1 + 0.1; };
  if (![0, 0.25, 0.5, 0.75, 1].some(on)) return false;
  if (!inLift()) enterLift(); return true;
}
export function enterLift() { SFX.click(); const [x, y] = toWorld(liftSpot()); walkTo(x, y); }
/* L'ascenseur ne sert qu'à la grande enquête : une affaire express se joue sur un seul étage. */
export const liftWorks = () => !!W.floors && EXPRESS.mode === 'story';
export const floorName = n => `Étage ${String(n).replace('-', '−')}`;

function forget() { for (const m of [...ASC.lots.values(), ...ASC.faces.values()]) GLR.free(m); ASC.lots.clear(); ASC.faces.clear(); ASC.id = ''; }
/* Au chargement (game/loader.js), l'ancien décor : gardé si l'on change seulement d'étage, libéré sinon */
export function leaveFloor(mesh, stay) {
  if (stay) { const old = ASC.lots.get(ASC.from); if (old) GLR.free(old); ASC.lots.set(ASC.from, mesh); return; }
  GLR.free(mesh); forget(); Object.assign(ASC, { ride: false, z: 0 });
}
const meshOf = C => GLR.mesh([{ faces: C.ground }, ...C.parts]);
const lot = n => { if (!ASC.lots.has(n)) ASC.lots.set(n, meshOf(CITY_DEFS[W.id].build(n))); return ASC.lots.get(n); };
const face = (k, make) => { if (!ASC.faces.has(k)) ASC.faces.set(k, GLR.mesh(make())); return ASC.faces.get(k); };

/* reconstruire l'étage n sans quitter le lieu : la caméra ne bouge pas, et l'animal qu'on ramène suit. Rend le détective tel qu'il était. */
function reload(n) {
  const was = W.player, cam = { yaw: S.yaw, tYaw: S.tYaw, pitch: S.pitch, tPitch: S.tPitch, zoom: S.zoom, tZoom: S.tZoom, follow: S.follow }, animal = DELIV.carried;
  ASC.from = W.floor; ASC.to = n; loadCity(W.id, { quiet: true, floor: n, stay: true }); Object.assign(S, cam); keepCarried(animal); return was;
}
/* La vie de la ville suit ce qu'on a le droit de voir : la zone de debug s'ouvre ou se ferme, ou l'on passe à la « vue de l'élève » (debug/) */
export function refreshLife() {
  if (!W.C || EXPRESS.mode !== 'story' || atMaison() || visiting() || ASC.ride || W.C.life === lifeOf(W.id)) return;
  const { x, y, z, yaw } = reload(W.floor); Object.assign(W.player, { x, y, z, yaw, path: null });
}

/* Aller à l'étage n. ride = false : tout de suite, sans le trajet (la zone de debug, les tests). */
export function goFloor(n, ride = true) {
  const F = W.floors; if (!F || ASC.ride || n === W.floor || n < F.min || n > F.max) return false;
  const from = W.floor, was = reload(n);
  const [x, y] = ride ? [was.x, was.y] : toWorld(liftSpot()); Object.assign(W.player, { x, y, z: 0, yaw: was.yaw, path: null }); S.cx = S.tCx = x; S.cy = S.tCy = y;
  if (!ride) return true;
  for (let k = Math.min(from, n); k <= Math.max(from, n); k++) if (k !== n) lot(k);   /* construits avant de partir : le trajet ne saccade pas */
  Object.assign(ASC, { ride: true, t: -DOORS, dur: 0.6 + 0.65 * Math.abs(n - from), z: (from - n) * F.H, heard: from });
  W.player.z = S.cz = ASC.z; W.player.yaw = -Math.PI / 2; SFX.tone(180, 0.35, 'sine', 0.05); return true;
}

export function tickFloors(dt) {
  if (!W.floors) return;
  const open = ASC.ride ? 0 : liftWorks() && (inLift() || nearLift(1.5)) ? 1 : 0; if (open && ASC.door < 0.02) SFX.tone(660, 0.12, 'sine', 0.03);   /* les portes s'ouvrent quand on approche */
  ASC.door += clamp(open - ASC.door, -dt / DOORS * 1.4, dt / DOORS * 1.4);
  if (!ASC.ride) return;
  ASC.t += dt; const u = clamp(ASC.t / ASC.dur, 0, 1), e = u * u * (3 - 2 * u); ASC.z = (ASC.from - ASC.to) * W.floors.H * (1 - e); W.player.z = S.cz = ASC.z;
  const at = Math.round(liftLevel()); if (at !== ASC.heard) { ASC.heard = at; SFX.tone(392 + 40 * at, 0.09, 'triangle', 0.04); }
  if (ASC.t >= ASC.dur) { Object.assign(ASC, { ride: false, z: 0 }); W.player.z = S.cz = 0; SFX.tone(1046, 0.3, 'sine', 0.06); SFX.tone(1318, 0.4, 'sine', 0.05, 0.12); walkTo(W.C.spawn.x, W.C.spawn.y); }   /* ding ! il sort de la cabine */
}

/* la cabine (world/cabine.js) et ses deux portes, plus ou moins ouvertes (porte : de 0 à 1) ; rend la place de Gaston, le liftier */
function pousserCabine(I, x, y, z, porte) {
  const [x0, y0, x1, y1] = W.floors.cab, w = x1 - x0, d = y1 - y0; I.push({ mesh: face('cabine', () => cabineParts(w, d)), M: M4.T(x, y, z), air: true });
  for (const s of [-1, 1]) I.push({ mesh: face('porte', () => porteParts(w)), M: M4.T(x + s * (w / 4 + porte * (w / 2 - 0.12)), y - d / 2 - 0.045, z), air: true });
  return [x + w / 2 - 0.3, y + d / 2 - 0.3];
}
/* l'ascenseur tout seul, pour la vitrine (ui/vitrine.js) : ses portes s'ouvrent et se ferment */
export const cabineSeule = () => ({ box: [(W.floors.cab[2] - W.floors.cab[0]) * 0.8, 0.95], insts: t => { const I = []; if (!W.floors) return I; const [x, y] = pousserCabine(I, 0, 0, 0, clamp(0.5 + Math.sin(t * 0.9), 0, 1)); pushPerson(I, { ...GASTON, x, y, z: 0, yaw: -Math.PI / 2 }, t); return I; } });

/* À chaque image : les façades des étages du dessous, la rue, l'étage que l'on traverse, la gaine et ses numéros, la cabine */
export function drawFloors(I) {
  const F = W.floors; if (!F) return;
  const H = F.H, L = liftLevel(), top = ASC.ride ? Math.round(L) : W.floor, z = n => (n - W.floor) * H, still = (mesh, h) => I.push({ mesh, M: M4.T(0, 0, h), air: true });
  if (top !== W.floor) still(lot(top), z(top));
  for (let n = F.min; n < top; n++) still(face(n, () => F.facade(n)), z(n));
  if (top > 0 || (top === 0 && !F.plein)) still(face('rue', F.ground), z(0));
  still(face('socle', F.base), z(F.min));
  const { ox, oy } = W.C.math, [x0, y0, x1, y1] = F.cab, cx = ox + (x0 + x1) / 2, cy = oy + (y0 + y1) / 2, w = x1 - x0, d = y1 - y0;
  /* la gaine : deux rails au fond, de l'étage où l'on est jusqu'au toit ; l'axe des étages, et le numéro de chacun à sa hauteur */
  const petit = F.plein && top === 0, haut = n => (petit ? F.plein[n] : z(n)), tall = z(F.max) + H * 0.9 - z(top); if (!petit) for (const s of [-1, 1]) pushBox(I, M4.T(cx, cy, z(top)), 0.045, 0.045, tall, '#b08d3c', s * w / 2, d / 2, 0);
  if (!petit) for (let n = top + 1; n <= F.max; n++) pushBox(I, M4.T(cx, cy, z(n)), w, 0.045, 0.045, '#d4af37', 0, d / 2, 0, true);
  pushBox(I, M4.T(cx + w / 2 + 0.06, cy - d / 2, z(top)), 0.035, 0.035, haut(F.max) - haut(top) + 0.75, GREEN, 0, 0, 0, true);
  const plate = (n, x, y, h, s) => pushPlate(I, String(n).replace('-', '−'), GREEN, M4.mul(M4.T(x, y, h), M4.RZ(-S.yaw), M4.RX(Math.PI / 2), M4.S(s, s, 1)));
  for (let n = top; n <= F.max; n++) plate(n, cx + w / 2 + 0.34, cy - d / 2, haut(n) + 0.42, n === top ? 1.9 : 1.25);
  for (let n = F.min; n < top; n++) plate(n, ox - 0.28, oy - 0.28, z(n) + H * 0.5, 1.25);
  const P = W.player, [gx, gy] = pousserCabine(I, cx, cy, ASC.z, ASC.door), near = nearLift(2.4);
  pushPerson(I, { ...GASTON, x: gx, y: gy, z: ASC.z, yaw: near ? Math.atan2(P.y - gy, P.x - gx) : -Math.PI / 2, anim: inLift() ? (ASC.ride ? '' : 'talk') : near ? 'wave' : '' }, W.time);
}
