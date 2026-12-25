/* La maison du détective : un lieu à part (cities/maison.js), sans enquête, une par joueur puisqu'elle vit dans sa sauvegarde.
   Elle grandit : le salon d'abord, puis le jardin, le bureau et le grenier, avec les enquêtes résolues ou le grade.
   - Les trophées arrivent tout seuls (game/trophies.js), les morceaux du Compas d'Or se rassemblent sous sa cloche.
   - Les meubles (game/furniture.js) s'achètent avec les pièces et se posent en donnant leurs coordonnées : un point fantôme montre où ils vont tomber.
   - Les animaux (game/animals.js) se promènent, font la sieste, se laissent caresser.
   L'écran (panneau, barre de pose) est dans ui/maison-panel.js ; ce qui est posé est bâti avec le lieu, on le reconstruit donc à chaque changement. */
import { CITY_ORDER } from '../cities/index.js';
import { clamp } from '../core/util.js';
import { companion, petLook, petName, petSave } from './animals.js';
import { SFX } from './audio.js';
import { CFG } from './config.js';
import { fmtPt, toWorld } from './coords.js';
import { coinsLeft, currentGrade, wardrobe } from './cosmetics.js';
import { EXPRESS, setMode } from './express.js';
import { currentFete } from './fetes.js';
import { FURNITURE, furnitureOf } from './furniture.js';
import { walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { PLAN } from './plan.js';
import { isDone, lastCity, SAVE, saveGame } from './save.js';
import { S } from './state.js';
import { emote, W } from './world.js';

/* la maison grandit : [enquêtes résolues, ou grade], nom, ce qu'on annonce */
export const ROOMS = [
  { id: 'salon', need: 0, grade: 0, name: 'le salon' },
  { id: 'jardin', need: 2, grade: 1, name: 'le jardin' },
  { id: 'bureau', need: 6, grade: 2, name: 'le bureau' },
  { id: 'grenier', need: 12, grade: 3, name: 'le grenier' }
];
export const solvedCount = () => CITY_ORDER.filter(isDone).length;
/* une pièce gagnée le reste, même si l'on rejoue ensuite une enquête : ce qu'on y a posé ne disparaît pas */
export const roomOpen = id => { const r = ROOMS.find(q => q.id === id); return maisonSave().rooms.includes(id) || solvedCount() >= r.need || currentGrade() >= r.grade; };
export const nextRoom = () => ROOMS.find(r => !roomOpen(r.id)) || null;

/* own : combien on possède de chaque meuble ; put : ceux qui sont posés [{ id, x, y, r (quarts de tour) }] ; rooms : les pièces déjà annoncées ; shown : les trophées déjà vus, fresh : ceux qui brillent encore, arrivés depuis la dernière visite. Le lit et la bibliothèque sont déjà en place à l'emménagement ; un tapis et un fauteuil sont offerts, à poser. */
export function maisonSave() {
  const m = SAVE.maison || (SAVE.maison = {});
  m.own ??= { tapis: 1, fauteuil: 1, lit: 1, bibliotheque: 1 }; m.put ??= [{ id: 'lit', x: 2, y: 6, r: 0 }, { id: 'bibliotheque', x: 7, y: 6, r: 3 }]; m.rooms ??= ['salon']; m.shown ??= []; m.fresh ??= [];
  if (m.put.some(p => !furnitureOf(p.id))) m.put = m.put.filter(p => furnitureOf(p.id));   /* un meuble disparu du jeu ne casse pas la maison */
  return m;
}
export const atMaison = () => W.id === 'maison';
export const maisonAllowed = () => !CFG.lock.has('ville') && !CFG.lock.has('mode');

/* ---------- les points de la maison (repère du lieu, origine dans le coin du terrain) ---------- */
const AREAS = { salon: [2, 6, 7, 9], jardin: [2, 2, 13, 4], bureau: [9, 6, 12, 9], grenier: [9, 11, 12, 12] };
export const COMPAS_AT = [2, 9], STAIRS_AT = [12, 9], SHELF = { x0: 3.0, x1: 7.86, y: 9.76 };
const TAKEN = [[...COMPAS_AT, 'la vitrine du Compas d\'Or']];
export const areaAt = (x, y) => Object.keys(AREAS).find(k => { const [x0, y0, x1, y1] = AREAS[k]; return x >= x0 && x <= x1 && y >= y0 && y <= y1; }) || null;
/* les murs du salon ; ceux du bureau n'existent qu'une fois le bureau bâti */
const inWall = (x, y) => (y >= 5 && y <= 10 && (x === 1 || x === 8)) || (x >= 1 && x <= 8 && (y === 5 || y === 10)) || (roomOpen('bureau') && ((y >= 5 && y <= 10 && x === 13) || (x >= 8 && x <= 13 && (y === 5 || y === 10))));

export const stockOf = id => (maisonSave().own[id] || 0) - maisonSave().put.filter(p => p.id === id).length;
export const forSale = () => { const f = currentFete(); return FURNITURE.filter(m => !m.fete || (f && f.id === m.fete) || maisonSave().own[m.id]); };

/* Peut-on poser ce meuble en (x ; y) ? Rend '' si oui, sinon la raison. skip : celui qu'on est en train de déplacer. */
export function whyNot(id, x, y, skip = null) {
  const f = furnitureOf(id), a = areaAt(x, y);
  if (inWall(x, y)) return 'Ce point est dans un mur.';
  if (roomOpen('jardin') && ((x === 1 && y >= 1 && y <= 4) || (y === 1 && x >= 1 && x <= 13))) return 'Ce point est sur la clôture.';
  if (!a) return 'Ce point n\'est ni dans la maison ni dans le jardin.';
  if (!roomOpen(a)) return `Ce point sera dans ${ROOMS.find(r => r.id === a).name}, qui n'est pas encore ouvert.`;
  if (f.where === 'in' && a === 'jardin') return 'Pas dehors, à cause de la pluie : choisis un point de la maison.';
  if (f.where === 'out' && a !== 'jardin') return `Pas dans la maison : ${roomOpen('jardin') ? 'choisis un point du jardin.' : 'attends d\'avoir le jardin.'}`;
  const t = TAKEN.find(q => q[0] === x && q[1] === y); if (t) return `La place est prise par ${t[2]}.`;
  if (x === STAIRS_AT[0] && y === STAIRS_AT[1]) return roomOpen('grenier') ? 'L\'escalier du grenier passe ici.' : 'L\'escalier du grenier passera ici.';
  if (f.rug && maisonSave().put.some(p => p !== skip && furnitureOf(p.id).rug && Math.hypot(p.x - x, p.y - y) < 1.5)) return 'Deux tapis se chevaucheraient.';
  const o = maisonSave().put.find(p => p !== skip && p.x === x && p.y === y && !!furnitureOf(p.id).rug === !!f.rug);   /* un tapis et un meuble peuvent partager un point */
  return o ? `Il y a déjà : ${furnitureOf(o.id).label}.` : '';
}

/* ---------- bâtir ---------- */
/* ce qui fait la vue : gardé quand la maison est rebâtie, et pendant qu'on pose un meuble (ui/maison-panel.js) */
export const CAM_KEYS = ['yaw', 'pitch', 'zoom', 'cx', 'cy', 'tYaw', 'tPitch', 'tZoom', 'tCx', 'tCy', 'follow', 'is2D', 'showGrid', 'showAxes'];
/* Rebâtit la maison après un changement, sans bouger ni le détective, ni la caméra, ni les animaux */
export function rebuildMaison() {
  const P = W.player, was = { x: P.x, y: P.y, yaw: P.yaw }, pets = new Map(W.pets.filter(d => d.petId).map(d => [d.petId, d]));
  const cam = Object.fromEntries(CAM_KEYS.map(k => [k, S[k]])), plan = PLAN.on;
  loadCity('maison', { quiet: true });
  const Q = W.player; if (NAV.free(was.x, was.y)) { Q.x = was.x; Q.y = was.y; } else { const c = NAV.nearest(NAV.cell(was.x, was.y)); if (c >= 0) [Q.x, Q.y] = NAV.pos(c); }
  Q.yaw = was.yaw; Q.z = W.C.zAt(Q.x, Q.y); Object.assign(S, cam); PLAN.on = plan;
  for (const d of W.pets) { const o = pets.get(d.petId); if (o && NAV.free(o.x, o.y)) { d.x = o.x; d.y = o.y; d.yaw = o.yaw; d.sit = o.sit; } }
}

/* peut-on encore aller partout ? (l'étagère, la vitrine, la porte et chaque pièce ouverte) */
function allReachable() {
  const seen = NAV.reachable(W.player.x, W.player.y), ok = pts => pts.some(p => { const [x, y] = toWorld(p); return NAV.free(x, y) && seen[NAV.cell(x, y)]; });
  return ok([[4, 9.15], [5.5, 9.15], [7, 9.15]]) && ok([[2.6, 8.6], [1.5, 8.4], [2.7, 9.2]]) && ok([[4.5, 4.4]]) && (!roomOpen('bureau') || ok([[8.6, 7.5]])) && (!roomOpen('grenier') || ok([[11.3, 10.4], [12, 10.6], [12.6, 10.6]]));
}

/* Pose un meuble (acheté au passage s'il n'est pas en réserve), ou déplace `moving`. Rend '' si c'est fait, sinon la raison. */
export function putFurniture(id, x, y, r, moving = null) {
  const m = maisonSave(), f = furnitureOf(id), no = whyNot(id, x, y, moving); if (no) return no;
  const buy = !moving && stockOf(id) <= 0; if (buy && coinsLeft() < f.price) return `Il te manque ${f.price - coinsLeft()} 💰.`;
  const back = moving && { ...moving }, p = moving || { id }; Object.assign(p, { x, y, r }); if (!moving) m.put.push(p);
  rebuildMaison();
  if (!allReachable()) {   /* on ne se barre pas le passage */
    if (moving) Object.assign(moving, back); else m.put.pop();
    rebuildMaison(); return 'Là, le passage serait bloqué.';
  }
  if (buy) { m.own[id] = (m.own[id] || 0) + 1; wardrobe().spent += f.price; }
  saveGame(); return '';
}
/* le dernier lit et la dernière bibliothèque ne se rangent pas : un détective dort et lit chez lui */
export const canStore = p => !furnitureOf(p.id).keep || maisonSave().put.filter(q => q.id === p.id).length > 1;
export function storeFurniture(p) { const m = maisonSave(); if (!canStore(p)) return; m.put = m.put.filter(q => q !== p); saveGame(); rebuildMaison(); }
export function turnFurniture(p) { p.r = ((p.r || 0) + 1) % 4; saveGame(); rebuildMaison(); }

/* ---------- entrer, sortir ---------- */
export function goMaison() {
  if (EXPRESS.mode !== 'story') setMode('story');
  if (atMaison()) return;
  const m = maisonSave(), done = CITY_ORDER.filter(isDone); m.fresh = done.filter(id => !m.shown.includes(id)); m.shown = done;
  loadCity('maison', { quiet: true, snap: true });
}
/* un autre mode ne se joue pas à la maison : on revient d'abord dans la dernière ville (game/express.js) */
export function leaveMaison() { if (atMaison()) { EXPRESS.mode = 'story'; loadCity(lastCity(), { quiet: true, snap: true }); } }

/* ---------- les animaux chez eux ---------- */
export function spawnHomePets() {
  if (!atMaison()) return;
  { const C = W.C, at = w => areaAt(Math.round(w.x - C.math.ox), Math.round(w.y - C.math.oy)), inside = C.wander.filter(w => at(w) && roomOpen(at(w))); C.petSpots = inside.length ? inside : C.wander; }   /* les animaux restent dans les pièces ouvertes et le jardin */
  const C = W.C, seen = NAV.reachable(W.player.x, W.player.y), spots = C.wander.filter(w => seen[NAV.cell(w.x, w.y)] && areaAt(Math.round(w.x - C.math.ox), Math.round(w.y - C.math.oy)) === 'salon');
  petSave().home.forEach((id, i) => {
    const s = spots[(i * 7 + 3) % (spots.length || 1)] || C.spawn;
    W.pets.push({ ...petLook(id), petId: id, x: s.x, y: s.y, z: C.zAt(s.x, s.y), yaw: i * 2, phase: 0, mv: 0, seed: 11 + i * 5, sc: 1.4, sit: true, wait: 1.5 + i * 1.3 });
  });
}

const naps = () => maisonSave().put.filter(p => furnitureOf(p.id).nap).map(p => toWorld([p.x, p.y]));
export function tickMaison(dt) {
  if (W.hearts) { for (const h of W.hearts) h.t += dt; W.hearts = W.hearts.filter(h => h.t < 1.4); }   /* avant tout : ils finissent de s'envoler même si l'on sort */
  if (!atMaison()) return;
  const C = W.C, P = W.player;
  for (const d of W.pets) {
    if (!d.petId) continue;
    const near = Math.hypot(P.x - d.x, P.y - d.y);
    if (d.path && d.path.length) {   /* il trotte jusqu'au bout de son chemin, et laisse passer le détective */
      const [x, y] = d.path[0], dx = x - d.x, dy = y - d.y, dd = Math.hypot(dx, dy), st = Math.min(dd, dt * 0.62);
      if (dd > 1e-4 && !(near < 0.24 && dx * (P.x - d.x) + dy * (P.y - d.y) > 0)) { d.x += dx / dd * st; d.y += dy / dd * st; d.phase += st * 40; d.mv += (1 - d.mv) * Math.min(1, dt * 10); d.yaw = Math.atan2(dy, dx); }
      else { d.mv += (0 - d.mv) * Math.min(1, dt * 10); d.held = (d.held || 0) + dt; if (d.held > 1.5) { d.path = []; d.wait = 0.6; d.held = 0; } }   /* le détective barre le chemin : il renonce et ira ailleurs */
      if (d.path.length && dd <= st + 0.02) d.path.shift();
      d.sit = false; d.nap = false;
    } else {
      d.mv += (0 - d.mv) * Math.min(1, dt * 10); d.sit = d.mv < 0.1; d.wait -= dt;
      if (near < 1.1 && !d.nap) d.yaw = Math.atan2(P.y - d.y, P.x - d.x);   /* il regarde qui vient */
      if (d.wait <= 0 && !S.dlg) {
        const beds = naps().filter(b => !W.pets.some(o => o !== d && o.petId && Math.hypot(o.x - b[0], o.y - b[1]) < 0.3)), bed = beds.length && Math.random() < 0.35 ? beds[Math.floor(Math.random() * beds.length)] : null;
        const w = bed || (q => q && [q.x, q.y])(C.petSpots[Math.floor(Math.random() * C.petSpots.length)]), way = w && NAV.path(d.x, d.y, w[0], w[1]);
        d.path = way ? way.slice(1) : null; d.wait = bed ? 14 : 3 + Math.random() * 6; d.bed = bed;
      } else if (d.bed && Math.hypot(d.x - d.bed[0], d.y - d.bed[1]) < 0.12) d.nap = true;
    }
    d.z = C.zAt(d.x, d.y);
  }
}

const PATTED = ['ferme les yeux de plaisir.', 'se frotte contre ta jambe.', 'te suit du regard, ravi.', 'fait un petit bond.', 'a l\'air de sourire.'];
export function patPet(d) {
  const P = W.player; P.yaw = Math.atan2(d.y - P.y, d.x - P.x); d.yaw = Math.atan2(P.y - d.y, P.x - d.x); d.path = null; d.nap = false; d.bed = null; d.wait = 3; P.anim = 'inspect'; P.animT = 0.7;
  W.hearts = [...(W.hearts || []), ...[0, 1, 2].map(k => ({ x: d.x + (k - 1) * 0.09, y: d.y, z: d.z + 0.3, t: -k * 0.16 }))];
  SFX.tone(660, 0.09, 'sine', 0.05); SFX.tone(880, 0.14, 'sine', 0.05, 0.09); emote(P, 'cheer', 0.9);
  return `${petName(d.petId)} ${PATTED[Math.floor(Math.random() * PATTED.length)]}`;
}

/* ---------- ce qu'on peut faire ici : le meuble, l'animal ou la vitrine à portée ---------- */
/* chacun : kind, le point visé (x, y), la hauteur de sa pastille (z), sa portée */
export function maisonTargets() {
  if (!atMaison()) return [];
  const T = [], C = W.C, add = (what, x, y, z, r, icon, label, o) => T.push({ kind: 'maison', what, x, y, z: C.zAt(x, y) + z, r, icon, label, o });
  for (const d of W.pets) if (d.petId) add('pet', d.x, d.y, 0.58, 0.55, '💗', `💗 Caresser : ${petName(d.petId)}`, d);
  for (const p of maisonSave().put) { const f = furnitureOf(p.id), [x, y] = toWorld([p.x, p.y]); add('meuble', x, y, 0.8, f.r ? f.r + 0.42 : f.rug ? 0.74 : 0.4, f.icon, f.books ? '📖 Lire : mes livres d\'énigmes' : `${f.icon} ${f.label}`, p); }
  const [cx, cy] = toWorld(COMPAS_AT); add('compas', cx, cy, 1.45, 0.85, '📐', '📐 Regarder : le Compas d\'Or');
  const [ax] = toWorld([SHELF.x0, 0]), [bx, by] = toWorld([SHELF.x1, SHELF.y]); add('trophees', clamp(W.player.x, ax, bx), by, 1.5, 0.75, '🏆', '🏆 Regarder : mes trophées');
  return T;
}
export function maisonAction() {
  if (!atMaison()) return null;
  const P = W.player; let best = null, bd = 1;
  for (const t of maisonTargets()) { const q = Math.hypot(t.x - P.x, t.y - P.y) / t.r * (t.what === 'meuble' && furnitureOf(t.o.id).rug ? 1.6 : 1); if (q < bd) { bd = q; best = t; } }
  return best;
}
/* un clic sur l'un d'eux : on va à côté ; then() s'exécute à l'arrivée */
export function maisonTap(sx, sy, cam, then) {
  let best = null, bd = 26;
  for (const t of maisonTargets()) for (const k of [0.25, 0.6, 1]) { const q = cam.proj(t.x, t.y, t.z * k), d = Math.hypot(sx - q.x, sy - q.y); if (d < bd) { bd = d; best = t; } }
  if (!best) return false;
  const P = W.player, a = Math.atan2(P.y - best.y, P.x - best.x), go = [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, 3.14].map(k => [best.x + Math.cos(a + k) * best.r * 0.8, best.y + Math.sin(a + k) * best.r * 0.8]).find(p => NAV.free(p[0], p[1]) && NAV.path(P.x, P.y, p[0], p[1]));
  if (Math.hypot(P.x - best.x, P.y - best.y) < best.r) then(best); else if (go) walkTo(go[0], go[1], () => { const n = maisonTargets().find(t => t.what === best.what && t.o === best.o); if (n) then(n); });
  return true;
}

/* le compagnon ne s'ajoute au détective que dehors : ici, il est chez lui avec les autres */
export const outdoorPet = () => (atMaison() ? null : companion());

/* ce qui vient d'arriver à la maison depuis la dernière visite : les pièces qui se sont ouvertes */
export function newRooms() { const m = maisonSave(), n = ROOMS.filter(r => roomOpen(r.id) && !m.rooms.includes(r.id)); if (n.length) { m.rooms.push(...n.map(r => r.id)); saveGame(); } return n; }
export const placeName = p => fmtPt(...toWorld([p.x, p.y]));
