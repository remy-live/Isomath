/* Les étages : un lieu à plusieurs niveaux et son ascenseur (le Grand Hôtel, cities/hotel.js). L'abscisse, l'ordonnée, et un troisième nombre : l'étage.
   Voir aussi le panneau des boutons (ui/lift-panel.js) et l'aide (game/bulle.js).
   La définition du lieu porte floors : { min, max, H (hauteur d'un étage), cab: [x0, y0, x1, y1] (la cabine, repère de l'énigme), names (étage → son nom), tries (combien de manipulations, tous étages réunis),
   facade(n) et ground() (les murs extérieurs d'un étage, la rue : world/immeuble.js) }, et build(n) construit l'étage n. Une étape dit le sien : floor (0 par défaut).
   Un seul étage vit à la fois, W.floor : ses gens, ses objets, sa grille de déplacement. Il est toujours à la hauteur 0 du monde ; ceux du dessous ne montrent que leur façade.
   Pendant un trajet, l'étage d'arrivée est déjà chargé : la cabine et la caméra partent de la hauteur de l'étage quitté, et l'on voit passer chaque étage. */
import { CITY_DEFS } from '../cities/index.js';
import { M4 } from '../core/math3d.js';
import { clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { lifeOf } from './bulle.js';
import { toMath, toWorld } from './coords.js';
import { DELIV, keepCarried } from './delivery.js';
import { EXPRESS } from './express.js';
import { loadCity } from './loader.js';
import { atMaison } from './maison.js';
import { S } from './state.js';
import { visiting } from './visit.js';
import { W } from './world.js';
import { pushBox } from '../render/actors.js';
import { GLR } from '../render/gl.js';
import { pushPlate } from '../render/plates.js';

/* t : le temps du trajet (négatif : les portes se ferment) ; z : la hauteur de la cabine, vue de l'étage d'arrivée ; lots : les étages dessinés, faces : les façades, une fois construits */
export const ASC = { id: '', ride: false, from: 0, to: 0, t: 0, dur: 0, z: 0, heard: 0, lots: new Map(), faces: new Map() };
const DOORS = 0.45, GREEN = '#15803d';

/* l'étage où se trouve la cabine, au dixième près pendant un trajet */
export const liftLevel = () => (W.floors ? W.floor + ASC.z / W.floors.H : 0);
/* pendant un trajet, l'étage d'arrivée ne se montre qu'à mi-chemin du dernier palier : avant, il cacherait la cabine */
export const floorHidden = () => ASC.ride && Math.round(liftLevel()) !== ASC.to;
export const inLift = () => { if (!W.floors) return false; const [x, y] = toMath(W.player.x, W.player.y), [x0, y0, x1, y1] = W.floors.cab; return x > x0 && x < x1 && y > y0 && y < y1; };
export const liftSpot = () => { const [x0, y0, x1, y1] = W.floors.cab; return [(x0 + x1) / 2, (y0 + y1) / 2]; };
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
/* La vie de la ville suit ce qu'on a le droit de voir : la barre de debug s'ouvre ou se ferme, ou l'on passe à la « vue de l'élève » (ui/debug.js) */
export function refreshLife() {
  if (!W.C || EXPRESS.mode !== 'story' || atMaison() || visiting() || ASC.ride || W.C.life === lifeOf(W.id)) return;
  const { x, y, z, yaw } = reload(W.floor); Object.assign(W.player, { x, y, z, yaw, path: null });
}

/* Aller à l'étage n. ride = false : tout de suite, sans le trajet (la barre de debug, les tests). */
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
  if (!ASC.ride) return;
  ASC.t += dt; const u = clamp(ASC.t / ASC.dur, 0, 1), e = u * u * (3 - 2 * u); ASC.z = (ASC.from - ASC.to) * W.floors.H * (1 - e); W.player.z = S.cz = ASC.z;
  const at = Math.round(liftLevel()); if (at !== ASC.heard) { ASC.heard = at; SFX.tone(392 + 40 * at, 0.09, 'triangle', 0.04); }
  if (ASC.t >= ASC.dur + DOORS) { Object.assign(ASC, { ride: false, z: 0 }); W.player.z = S.cz = 0; SFX.tone(1046, 0.3, 'sine', 0.06); SFX.tone(1318, 0.4, 'sine', 0.05, 0.12); }
}

/* À chaque image : les façades des étages du dessous, la rue, l'étage que l'on traverse, la gaine et ses numéros, la cabine */
export function drawFloors(I) {
  const F = W.floors; if (!F) return;
  const H = F.H, L = liftLevel(), top = ASC.ride ? Math.round(L) : W.floor, z = n => (n - W.floor) * H, still = (mesh, h) => I.push({ mesh, M: M4.T(0, 0, h), air: true });
  if (top !== W.floor) still(lot(top), z(top));
  for (let n = F.min; n < top; n++) still(face(n, () => F.facade(n)), z(n));
  if (top >= 0) still(face('rue', F.ground), z(0));
  still(face('socle', F.base), z(F.min));
  const { ox, oy } = W.C.math, [x0, y0, x1, y1] = F.cab, cx = ox + (x0 + x1) / 2, cy = oy + (y0 + y1) / 2, w = x1 - x0, d = y1 - y0, post = 0.05;
  /* la gaine : quatre montants, de l'étage où l'on est jusqu'au toit, et le numéro de chaque étage à sa hauteur */
  const G0 = M4.T(cx, cy, z(top)), tall = z(F.max) + H * 0.9 - z(top);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) pushBox(I, G0, post, post, tall, '#b08d3c', sx * w / 2, sy * d / 2, 0);
  for (let n = top + 1; n <= F.max; n++) for (const [sx, sy, tx, ty] of [[w, post, 0, -d / 2], [w, post, 0, d / 2], [post, d, -w / 2, 0], [post, d, w / 2, 0]]) pushBox(I, M4.T(cx, cy, z(n)), sx, sy, 0.05, '#d4af37', tx, ty, 0, true);
  pushBox(I, M4.T(cx + w / 2 + 0.06, cy - d / 2, z(top)), 0.035, 0.035, z(F.max) - z(top) + 0.75, GREEN, 0, 0, 0, true);   /* l'axe des étages, et ses numéros */
  const plate = (n, x, y, h, s) => pushPlate(I, String(n).replace('-', '−'), GREEN, M4.mul(M4.T(x, y, h), M4.RZ(-S.yaw), M4.RX(Math.PI / 2), M4.S(s, s, 1)));
  for (let n = top; n <= F.max; n++) plate(n, cx + w / 2 + 0.34, cy - d / 2, z(n) + 0.42, n === top ? 1.9 : 1.25);
  for (let n = F.min; n < top; n++) plate(n, ox - 0.28, oy - 0.28, z(n) + H * 0.5, 1.25);
  /* la cabine : un plancher doré, un fond vitré, un toit fin, et deux grilles basses qui s'ouvrent à l'arrivée */
  const M = M4.T(cx, cy, ASC.z), open = !ASC.ride ? 1 : ASC.t < 0 ? -ASC.t / DOORS : clamp((ASC.t - ASC.dur) / DOORS, 0, 1), iw = w - 0.12, id = d - 0.12;
  pushBox(I, M, iw, id, 0.02, '#7f1d1d', 0, 0, 0.004); pushBox(I, M, iw, 0.03, 0.75, '#e8d9a8', 0, id / 2, 0.02); pushBox(I, M, iw, 0.04, 0.05, '#d4af37', 0, id / 2, 0.77);
  for (const s of [-1, 1]) { pushBox(I, M, 0.035, 0.035, 0.8, '#d4af37', s * iw / 2, -id / 2, 0.02); pushBox(I, M, 0.03, id, 0.04, '#d4af37', s * iw / 2, 0, 0.79); pushBox(I, M, iw / 2 * (1 - 0.86 * open), 0.03, 0.26, '#d4af37', s * (iw / 2 - iw / 4 * (1 - 0.86 * open)), -id / 2, 0.02); }
}
