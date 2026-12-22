/* Manipulations : les objets d'un lieu que l'on actionne avec le bouton d'action (canon, cloche, levier, manège, tyrolienne, objets à ramasser…).
   Un lieu les déclare avec L.gadget (world/lieu.js) ; leurs pièces animées lisent l'horloge du gadget (g.t, g.on, gadgetU, ridePos).
   La première fois, on lit ce que c'est ; si le gadget pose une question (ask), il faut y répondre pour qu'il se déclenche.
   Chaque manipulation essayée est notée dans la sauvegarde (prog(ville).gad) : toutes essayées, le lieu offre des pièces.
   Passages : les portes qui mènent d'un lieu à un autre (du campement au chapiteau), ouvertes quand le lieu d'arrivée est débloqué. */
import { CITY_DEFS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { passDoor } from './door.js';
import { EXPRESS } from './express.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { prog, SAVE, saveGame } from './save.js';
import { S } from './state.js';
import { emote, W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { cityUnlocked } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

const ALL_COINS = 3;   /* pièces offertes quand tout a été essayé dans un lieu */
export const GAD = { ride: null, text: '' };

const tried = () => prog(W.id).gad || (prog(W.id).gad = []);
const todo = () => W.C.gadgets.filter(g => !(g.item || g.plate) || g.first);   /* un groupe d'objets à ramasser, ou de dalles, compte pour une manipulation */

/* Avancement de l'animation d'un gadget, de 0 à 1 (0 au repos) ; pour un interrupteur : 0 éteint, 1 allumé, avec la transition */
export function gadgetU(g) {
  if (g.toggle) { const k = g.t < 0 ? 1 : clamp(g.t / g.dur, 0, 1); return g.on ? k : 1 - k; }
  return g.t < 0 ? 0 : clamp(g.t / g.dur, 0, 1);
}

/* Position [x, y, z, cap] le long du trajet d'un gadget qui emmène le détective ; au repos : le départ */
export function ridePos(g) {
  const R = g.ride, pts = R.pts, u = GAD.ride === g ? clamp(g.t / R.dur, 0, 1) : 0, e = R.ease === false ? u : u * u * (3 - 2 * u);
  if (R.at) return R.at(u);   /* un trajet calculé (le balancement du trapèze) */
  let len = 0; const seg = pts.slice(1).map((p, i) => { const l = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2]); len += l; return l; });
  let d = e * len, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
  const a = pts[i], b = pts[i + 1], k = seg[i] ? clamp(d / seg[i], 0, 1) : 0;
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])];
}

/* La manipulation à portée du détective : la plus proche, par rapport à sa portée */
export function gadgetAction() {
  if (GAD.ride) return null;
  const P = W.player; let best = null, bq = 1;
  for (const g of W.C.gadgets) { if (g.item && g.taken) continue; const q = Math.hypot(g.x - P.x, g.y - P.y) / g.r; if (q < bq) { bq = q; best = g; } }
  return best ? { kind: 'gadget', o: best, label: `${best.icon} ${best.verb} : ${best.name}` } : null;
}

function note(g) {
  const list = tried(), id = g.group || g.id;
  if (list.includes(id)) return;
  list.push(id);
  const all = todo().every(q => list.includes(q.group || q.id));
  if (all) { prog(W.id).coins += ALL_COINS; toast(`🖐 Tu as tout essayé ici : +${ALL_COINS} 🪙`, 'ok'); }
  saveGame(); updateGadgetLine();
}

function trigger(g) {
  const P = W.player;
  g.t = 0; if (g.toggle) g.on = !g.on;
  if (g.gate) { g.gate.open = g.toggle ? g.on : true; g.gate.t0 = W.time; NAV.build(W.C); }
  if (g.ride) { GAD.ride = g; P.path = null; P.aloft = true; W.frozen = true; }
  if (g.fire) g.fire(g);
  if (g.sfx) g.sfx.forEach(n => SFX.tone(...n)); else SFX.ok();   /* sfx : ses propres notes [fréquence, durée, onde, volume, retard] */
  if (!g.ride) emote(P, 'cheer', 1.2);
  note(g);
}

/* ramasser un objet d'un groupe (les quilles du jongleur…) : le dernier ramassé vaut la manipulation */
function take(g) {
  g.taken = true; SFX.click();
  const grp = W.C.gadgets.filter(q => q.group === g.group), left = grp.filter(q => !q.taken).length;
  if (left) toast(`${g.icon} ${grp.length - left}/${grp.length} : ${g.name}`, 'ok');
  else { const f = grp.find(q => q.first) || g; openDlg([{ who: `${g.icon} ${f.name}`, text: f.done || 'Tout est ramassé !' }]); if (f.fire) f.fire(f); note(f); }
}

/* Dalles à énigmes : le lieu déclare C.puzzles = [{ rule, ok(v), why(v), yes, gate }] et des gadgets « plate » qui portent un nombre (value).
   On appuie sur la dalle qui répond à la règle en cours : la bonne ouvre un passage, une autre explique pourquoi ce n'est pas elle. */
export const curPuzzle = () => (W.C.puzzles || []).find(p => !p.done) || null;

function press(g) {
  const C = W.C, P = W.player, Z = curPuzzle();
  g.t = 0;
  if (!Z) { toast(`La dalle ${g.value} s'enfonce un peu… mais tous les passages sont déjà ouverts.`); return; }
  if (Z.ok(g.value)) {
    Z.done = true; Z.gate.open = true; Z.gate.t0 = W.time; NAV.build(C); SFX.ok(); emote(P, 'cheer', 1.4);
    openDlg([{ who: `🗿 La dalle ${g.value}`, text: Z.yes }]);
    if (!curPuzzle()) note(C.gadgets.find(q => q.plate && q.first) || g);
    updateGadgetLine();
  } else { SFX.warn(); emote(P, 'think'); toast(`La dalle ${g.value} s'enfonce… et rien ne bouge. ${Z.why(g.value)}`, 'warn'); }
}

export function doGadget(g) {
  const P = W.player, known = tried().includes(g.group || g.id), who = `${g.icon} ${g.name}`;
  P.yaw = Math.atan2(g.y - P.y, g.x - P.x); P.anim = 'inspect'; P.animT = 0.6;
  if (g.item) { take(g); return; }
  if (g.plate) { press(g); return; }
  if (g.t >= 0 && !g.toggle) return;   /* déjà en train de jouer */
  if (known) { trigger(g); if (g.again) toast(`${g.icon} ${g.again}`); return; }
  if (g.ask) {   /* il faut répondre juste pour l'actionner : XP comme pour un objet à question (5, 3 ou 1) */
    let ok = false;
    openDlg([{ who, text: g.text }, { who: '❓ ' + g.name, text: g.ask.q, num: { answer: g.ask.answer, hint: g.ask.hint, signed: g.ask.signed,
      onGood: tries => { const xp = tries === 0 ? 5 : tries === 1 ? 3 : 1; SAVE.xp = (SAVE.xp || 0) + xp; ok = true; return xp; } } }], () => { if (ok) trigger(g); });
  } else openDlg([{ who, text: g.text }], () => trigger(g));
}

/* À chaque image : les horloges des gadgets, et le détective emmené par une tyrolienne, un canon, une pirogue… */
export function tickGadgets(dt) {
  const C = W.C, P = W.player;
  for (const g of C.gadgets) {
    if (g.t < 0) continue;
    g.t += dt;
    if (g === GAD.ride) {
      const q = ridePos(g); P.x = q[0]; P.y = q[1]; P.z = q[2]; P.yaw = q[3];
      P.mv = g.ride.walk ? g.ride.walk(g.t / g.ride.dur) : 0; P.phase += dt * 9 * P.mv;   /* walk(u) : il marche pendant ce bout du trajet (le fil du funambule) */
      if (g.t >= g.ride.dur) {   /* arrivée : pied à terre, sur une case libre */
        GAD.ride = null; P.aloft = false; W.frozen = !!S.dlg;
        let [x, y] = q;
        if (!NAV.free(x, y)) { const c = NAV.nearest(NAV.cell(x, y)); if (c >= 0) [x, y] = NAV.pos(c); }
        P.x = x; P.y = y; P.z = C.zAt(x, y); emote(P, 'cheer', 1.4);
        if (g.landed) toast(`${g.icon} ${g.landed}`, 'ok');
      }
    }
    if (g.t >= (g.ride ? g.ride.dur : g.dur) && g !== GAD.ride) g.t = -1;
  }
}

/* Changement de lieu : aucun trajet ne reste en cours */
export function resetGadgets() { GAD.ride = null; updateGadgetLine(); }

/* Ligne sous l'objectif : combien de manipulations il reste à essayer dans ce lieu */
export function updateGadgetLine() {
  const el = $('gadLine'); let t = '';
  if (W.C && W.C.gadgets.length && EXPRESS.mode === 'story') {
    const all = todo(), n = all.filter(g => tried().includes(g.group || g.id)).length;
    t = n < all.length ? `🖐 À essayer ici : ${n}/${all.length}. Explore : une pastille orange apparaît près de ce qui s'actionne.` : `🖐 Tu as tout essayé ici : ${all.length}/${all.length}`;
    const Z = curPuzzle(); if (Z) t += ` • 🗿 Dalles : ${Z.rule}`;
  }
  if (t !== GAD.text) { GAD.text = t; el.textContent = t; el.classList.toggle('show', !!t); }
}

/* Les pastilles des manipulations (render/overlay.js). Elles n'apparaissent que de près : à l'élève d'explorer le lieu pour trouver ce qui s'actionne.
   Barre de debug ouverte, on les voit toutes. */
const MARK_R = 2.6;
export const gadgetMarks = () => W.C.gadgets.filter(g => !g.plate && !(g.item && g.taken) && (S.debug || Math.hypot(g.mark[0] - W.player.x, g.mark[1] - W.player.y) < MARK_R)).map(g => ({ g, done: tried().includes(g.group || g.id) }));

/* ---------- passages d'un lieu à l'autre ---------- */
export function passageAction() {
  if (EXPRESS.mode !== 'story') return null;
  const P = W.player, d = W.C.passages.find(q => Math.hypot(q.x - P.x, q.y - P.y) < 0.7);
  return d ? { kind: 'passage', o: d, label: `🚪 Entrer : ${d.name}` } : null;
}

export function doPassage(d) {
  if (!cityUnlocked(d.to)) { openDlg([{ who: `🚪 ${d.name}`, text: d.text || `C'est fermé pour l'instant. Termine d'abord l'enquête d'ici : ${CITY_DEFS[d.to].label} ouvrira ensuite.` }]); return; }
  passDoor(() => loadCity(d.to, { snap: true }));
}
