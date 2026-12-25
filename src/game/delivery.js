/* Livraisons : retrouver un objet (un animal perdu) parmi plusieurs qui se ressemblent, et l'apporter à quelqu'un.
   Un objectif de livraison (étape de grande enquête ou affaire express) porte :
     deliver: { item: { name, kind, col, col2 }, spots: [[x, y], …] (repère maths, le PREMIER est le bon),
                to: { name, look, at: [x, y] } (affaire express ; dans la grande enquête, c'est le témoin de l'étape),
                wrong(p) → ce que répond le destinataire si on lui apporte celui trouvé en p }
   Touche Espace : prendre l'animal, l'échanger contre un autre, le donner. Une mauvaise livraison est une erreur.
   Bouton « Laisser repartir » (touche L) : l'animal qui suit le détective retourne tout seul au point où on l'a trouvé ; un animal échangé aussi. */
import { fmtCoord } from '../core/util.js';
import { SFX } from './audio.js';
import { LOOKS } from './characters.js';
import { onFloor, toWorld } from './coords.js';
import { NAV } from './nav.js';
import { W } from './world.js';
import { toast } from '../ui/toast.js';

export const DELIV = { obj: null, items: [], carried: null, npc: null, kept: null };   /* kept : l'animal qu'on emmène d'un étage à l'autre (le point où on l'a trouvé) */
/* Dans un immeuble (game/etages.js), les animaux ne sont pas forcément à l'étage de leur maître : deliver.floor dit le leur */
export const spotsAt = d => ({ floor: d.deliver.floor ?? d.floor });

const cap = s => s[0].toUpperCase() + s.slice(1);
const toWhom = n => `à ${n.replace(/^(?:L[ae]s? |L')/, m => m.toLowerCase())}`.replace(/^à le /, 'au ').replace(/^à les /, 'aux ');   /* « Le pêcheur » : au pêcheur ; « Madame » garde sa majuscule */

/* aussi appelé au chargement d'une ville : ses personnages et ses animaux sont neufs, la livraison en cours y est recréée à l'image suivante */
export function resetDelivery() { W.pets = W.pets.filter(d => !d.deliv); W.npcs = W.npcs.filter(n => !n.deliv); DELIV.items = []; DELIV.carried = null; DELIV.obj = null; DELIV.npc = null; }

/* destinataire : le témoin de l'étape (grande enquête), ou un personnage créé pour l'affaire express */
/* on vient de changer d'étage : il a pris l'ascenseur avec nous */
export function keepCarried(it) { DELIV.kept = it && it.spot; }

const receiverOf = d => d.deliver.to || { name: d.who.name, at: d.at };
/* à qui l'apporter, et où, si l'énoncé le dit (ce point est parfois à calculer : game/calc.js) : { to: 'au pêcheur', at: 'en (−3 ; 0)' ou '' } */
export function deliverTo(d, clue) { const r = receiverOf(d), pt = `(${r.at.map(fmtCoord).join(' ; ')})`; return { to: toWhom(r.name), at: clue.includes(pt) ? `${W.floors ? `à l'étage ${fmtCoord(d.floor ?? 0)}, ` : ''}en ${pt}` : '' }; }

/* appelé à chaque image avec l'objectif en cours : (re)crée les animaux quand l'objectif change */
export function syncDelivery(goal) {
  const d = goal && goal.deliver ? goal : null;
  if (d === DELIV.obj) return;
  resetDelivery(); if (!d) return;
  DELIV.obj = d;
  if (d.who) DELIV.npc = W.npcs.find(n => n.id === d.who.id) || null;
  else {
    const to = d.deliver.to, [x, y] = toWorld(to.at), P = W.player;
    DELIV.npc = { kind: 'npc', deliv: true, id: 'deliv-to', name: cap(to.name), look: LOOKS[to.look], x, y, z: W.C.zAt(x, y), yaw: Math.atan2(P.y - y, P.x - x), yaw0: 0, sc: 1.15, seed: x * 3 + y, phase: 0, mv: 0, step: -1, hidden: false };
    W.npcs.push(DELIV.npc);
  }
  const kept = DELIV.kept, P0 = W.player; DELIV.kept = null;
  DELIV.items = d.deliver.spots.filter(sp => onFloor(spotsAt(d)) || sp === kept).map(sp => {
    const i = d.deliver.spots.indexOf(sp), [x, y] = sp === kept ? [P0.x, P0.y] : toWorld(sp), it = d.deliver.item;
    const pet = { kind: it.kind || 'cat', deliv: true, col: it.col, col2: it.col2, x, y, z: W.C.zAt(x, y), yaw: i * 1.3, phase: 0, mv: 0, seed: 21 + i, sc: 1, sit: sp !== kept };
    W.pets.push(pet);
    return { pet, spot: sp, good: i === 0, home: null };   /* home : le chemin du retour, quand il rentre à sa place */
  });
  DELIV.carried = DELIV.items.find(it => it.spot === kept) || null;
}

/* le destinataire de la livraison, s'il est tout près, ou si l'on est au point où l'énigme dit qu'il attend */
function nearReceiver() {
  const n = DELIV.npc; if (!n || !onFloor(DELIV.obj)) return null;
  const r = receiverOf(DELIV.obj), P = W.player, [x, y] = toWorld(r.at);
  return Math.hypot(P.x - n.x, P.y - n.y) < 0.9 || Math.hypot(P.x - x, P.y - y) < 0.55 ? r : null;
}

/* ce que la touche Espace fera ici (null : rien à voir avec la livraison) */
export function deliveryAction() {
  if (!DELIV.obj) return null;
  const P = W.player;
  const to = nearReceiver();
  if (to && DELIV.carried) return { kind: 'give', label: `🎁 Donner l'animal ${toWhom(to.name)}` };
  let best = null, bd = 0.5;
  for (const it of DELIV.items) { if (it === DELIV.carried || it.home) continue; const dd = Math.hypot(it.pet.x - P.x, it.pet.y - P.y); if (dd < bd) { bd = dd; best = it; } }
  if (best) return { kind: 'take', item: best, label: DELIV.carried ? `🔄 Échanger contre celui-ci` : '🐾 Prendre cet animal' };
  return null;
}

/* exécute l'action ; onGood() quand la bonne livraison est faite, onBad() pour compter une erreur */
export function doDeliveryAction(a, onGood, onBad) {
  const d = DELIV.obj.deliver;
  if (a.kind === 'take') {
    if (DELIV.carried) sendHome(DELIV.carried);   /* échange : l'autre rentre à sa place */
    DELIV.carried = a.item; a.item.pet.sit = false; SFX.click(); return;   /* la bulle dit alors où l'apporter (game/objectif.js) */
  }
  if (a.kind === 'give') {
    if (DELIV.carried.good) { SFX.ok(); onGood(); return; }
    SFX.warn(); toast(d.wrong(DELIV.carried.spot), 'warn'); onBad();   /* spot : là où on l'avait trouvé */
  }
}

/* l'animal retourne à pied au point où on l'a trouvé : les coordonnées de chacun restent vraies */
function sendHome(it) {
  const [x, y] = toWorld(it.spot), way = NAV.path(it.pet.x, it.pet.y, x, y) || [];
  it.home = [...way.slice(1), [x, y]]; it.pet.sit = false;
}

export function releaseDelivery() {
  const c = DELIV.carried; if (!c) return;
  DELIV.carried = null; SFX.click();
  if (onFloor(spotsAt(DELIV.obj))) sendHome(c); else { W.pets = W.pets.filter(d => d !== c.pet); DELIV.items = DELIV.items.filter(it => it !== c); }   /* il reprend l'ascenseur tout seul */
  toast('Il retourne à sa place. Tu peux en chercher un autre.');
}

/* ceux qui rentrent chez eux trottinent jusqu'à leur point, puis se rassoient */
export function tickHome(dt) {
  for (const it of DELIV.items) {
    if (!it.home) continue;
    const d = it.pet; let left = dt * 2.6;
    while (left > 0 && it.home.length) {
      const [x, y] = it.home[0], dx = x - d.x, dy = y - d.y, dd = Math.hypot(dx, dy);
      if (dd > 1e-6) d.yaw = Math.atan2(dy, dx);
      if (dd <= left) { d.x = x; d.y = y; left -= dd; it.home.shift(); } else { d.x += dx / dd * left; d.y += dy / dd * left; left = 0; }
    }
    d.phase += dt * 2.6 * 40; d.mv = 1; d.z = W.C.zAt(d.x, d.y);
    if (!it.home.length) { it.home = null; d.mv = 0; d.sit = true; }
  }
}

/* l'animal porté suit le détective */
export function followDelivery(dt) {
  const c = DELIV.carried; if (!c) return;
  const P = W.player, d = c.pet, dx = P.x - d.x, dy = P.y - d.y, dd = Math.hypot(dx, dy), gap = 0.28;
  if (dd > 4) { d.x = P.x; d.y = P.y; }
  else if (dd > gap) { const st = Math.min(dd - gap, dt * (1.4 + dd * 3)); d.x += dx / dd * st; d.y += dy / dd * st; d.yaw = Math.atan2(dy, dx); d.phase += st * 40; }
  d.mv += ((dd > gap + 0.03 ? 1 : 0) - d.mv) * Math.min(1, dt * 10); d.sit = d.mv < 0.1; d.z = W.C.zAt(d.x, d.y);
}
