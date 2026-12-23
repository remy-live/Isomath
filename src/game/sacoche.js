/* La sacoche : l'inventaire d'une enquête, et les messages codés qui s'en servent.
   Une étape déclare un code :  code: { kind, msg, sign: { at, name }, paper: { at, name } }
     kind  : le code employé (game/codes.js) ;
     msg   : le message, ligne par ligne (un nombre s'écrit dans le code, un texte reste tel quel) ;
     sign  : le support où on le lit (une borne, une lanterne, une guirlande : planté au point « at », c'est un obstacle) ;
     paper : le papier qui donne la clé du code, à ramasser au point « at » (rien pour un jeu de lettres).
   Le support et le papier sont dans le lieu dès l'arrivée : le papier se trouve donc toujours avant d'en avoir besoin.
   Ce qu'on ramasse et les messages relevés vont dans la sacoche (prog(ville).bag), vidée quand on rejoue l'enquête. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { SFX } from './audio.js';
import { codeHtml, CODES, LAMPIONS, morseOf } from './codes.js';
import { toWorld } from './coords.js';
import { EXPRESS } from './express.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { emote, W } from './world.js';
import { flashBag, openBag, syncBag } from '../ui/bag.js';
import { openDlg } from '../ui/dialog.js';
import { toast } from '../ui/toast.js';
import { colCirc } from '../world/kit.js';

const REACH = 0.75, POST_R = 0.1, MARK_R = 2.6;   /* à portée de main ; rayon du pied d'un support ; d'où l'on voit sa pastille */
export const SAC = { finds: [] };

const bagOf = id => { const p = prog(id); return p.bag || (p.bag = []); };
export const hasItem = key => bagOf(W.id).includes(key);
export const usesBag = id => QUESTS[id].steps.some(st => st.code);
export function emptyBag(id) { prog(id).bag = []; }

/* avant le calcul des chemins : le pied de chaque support est un obstacle */
export function plantCodes(C, q) { for (const st of q.steps) if (st.code) { const [x, y] = toWorld(st.code.sign.at); colCirc(C, x, y, POST_R); } }

/* les éclats d'une lanterne : [durée allumée, durée éteinte] pour chaque signal de chaque chiffre du message */
function blinkOf(msg) {
  const seq = [];
  for (const n of msg.flat().filter(p => typeof p === 'number')) { for (const m of morseOf(n)) { for (const c of m) seq.push([c === '.' ? 0.22 : 0.7, 0.25]); seq[seq.length - 1][1] = 1; } seq[seq.length - 1][1] = 2; }
  if (seq.length) seq[seq.length - 1][1] = 3.5;
  return { seq, total: seq.reduce((a, s) => a + s[0] + s[1], 0) };
}
export function blinkOn(f, t) { let u = t % f.blink.total; for (const [on, off] of f.blink.seq) { if (u < on) return true; u -= on + off; if (u < 0) return false; } return false; }

/* après le calcul des chemins : les supports, les papiers, et où se tenir pour s'en servir (du côté d'où l'on regarde le lieu) */
export function spawnCodes(C, q) {
  SAC.finds = [];
  const yaw = CITY_DEFS[C.id].yaw, eye = [-Math.sin(yaw), -Math.cos(yaw)];
  q.steps.forEach((st, i) => {
    const c = st.code; if (!c) return;
    const K = CODES[c.kind], [x, y] = toWorld(c.sign.at);
    let stand = null, best = -9;
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, sx = x + Math.cos(a) * 0.45, sy = y + Math.sin(a) * 0.45, v = Math.cos(a) * eye[0] + Math.sin(a) * eye[1]; if (v > best && NAV.free(sx, sy)) { best = v; stand = [sx, sy]; } }
    const f = { sign: true, step: i, kind: c.kind, x, y, z: C.zAt(x, y), yaw: -yaw, name: c.sign.name, read: c.sign.read || K.read, icon: K.icon, verb: K.verb, msg: c.msg, sx: stand ? stand[0] : x, sy: stand ? stand[1] : y, h: 0.95,
      lamps: c.kind === 'lampions' ? c.msg.flat().filter(p => typeof p === 'number').map(n => String(n).split('').map(d => LAMPIONS[d][1])) : null };
    if (c.kind === 'morse') f.blink = blinkOf(c.msg);
    SAC.finds.push(f);
    if (c.paper) { const [px, py] = toWorld(c.paper.at); SAC.finds.push({ paper: true, step: i, kind: c.kind, key: 'p:' + c.kind, x: px, y: py, z: C.zAt(px, py), name: c.paper.name || K.paper, icon: K.tool || '📄', sx: px, sy: py, h: 0.5, seed: i * 1.7 }); }
  });
}

const live = f => EXPRESS.mode === 'story' && !(f.paper && hasItem(f.key));
/* ce qu'on voit dans le lieu (render/actors.js), et les pastilles de ce qui est tout près (render/overlay.js) */
export const codeFinds = () => SAC.finds.filter(live);
export const codeMarks = () => codeFinds().filter(f => Math.hypot(f.x - W.player.x, f.y - W.player.y) < MARK_R);

export function codeAction() {
  const P = W.player; let best = null, bd = REACH;
  for (const f of codeFinds()) { const d = Math.hypot(f.x - P.x, f.y - P.y); if (d < bd) { bd = d; best = f; } }
  return best ? { kind: 'code', o: best, label: best.paper ? `${best.icon} Ramasser : ${best.name}` : `${best.icon} ${best.verb} : ${best.name}` } : null;
}

/* le support ou le papier cliqué à l'écran (sa pastille, ou l'objet lui-même) */
export function codeAt(sx, sy, cam) {
  for (const f of codeFinds()) for (const z of [f.h, f.h * 0.5]) { const q = cam.proj(f.x, f.y, f.z + z); if (Math.hypot(sx - q.x, sy - q.y) < 20) return f; }
  return null;
}

export function doCodeAction(f) {
  const P = W.player, bag = bagOf(W.id), K = CODES[f.kind];
  P.yaw = Math.atan2(f.y - P.y, f.x - P.x); P.anim = 'inspect'; P.animT = 0.6;
  if (f.paper) {
    bag.push(f.key); saveGame(); SFX.ok(); emote(P, 'cheer', 1); syncBag(); flashBag();
    toast(`🎒 Dans ta sacoche : ${f.name}. Ouvre-la quand tu veux (bouton Sacoche).`, 'ok');
    return;
  }
  const who = `${f.icon} ${f.name[0].toUpperCase()}${f.name.slice(1)}`;
  if (K.blank && !hasItem('p:' + f.kind)) { openDlg([{ who, text: K.blank }]); return; }
  const key = 'n:' + f.step, isNew = !bag.includes(key);
  if (isNew) { bag.push(key); saveGame(); syncBag(); flashBag(); }
  openDlg([{ who, text: `${f.read} ${isNew ? 'Le message est maintenant dans ta sacoche.' : 'Le message est déjà dans ta sacoche.'}`, html: `<div class="code-msg">${codeHtml(f.kind, f.msg)}</div>`,
    buttons: [{ label: '🎒 Ouvrir la sacoche', cls: '', fn: openBag }, { label: 'OK', cls: 'green' }] }]);
}

/* le contenu de la sacoche, pour l'afficher : les papiers, puis les messages relevés */
export function bagItems() {
  const steps = QUESTS[W.id].steps;
  return bagOf(W.id).map(key => {
    if (key.startsWith('p:')) { const kind = key.slice(2), st = steps.find(s => s.code && s.code.kind === kind), K = CODES[kind]; return st ? { icon: K.tool || '📄', title: st.code.paper.name || K.paper, html: K.table() } : null; }
    const st = steps[Number(key.slice(2))];
    return st && st.code ? { icon: '✍️', title: `Message relevé : ${st.code.sign.name}`, html: `<div class="code-msg">${codeHtml(st.code.kind, st.code.msg)}</div>` } : null;
  }).filter(Boolean);
}
