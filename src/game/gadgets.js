/* Manipulations : les objets d'un lieu que l'on actionne avec le bouton d'action (canon, cloche, levier, manège, tyrolienne, objets à ramasser…).
   Un lieu les déclare avec L.gadget (world/lieu.js) ; leurs pièces animées lisent l'horloge du gadget (g.t, g.on, gadgetU, ridePos).
   La première fois, on lit ce que c'est ; si le gadget pose une question (ask), il faut y répondre pour qu'il se déclenche.
   Chaque manipulation essayée est notée dans la sauvegarde (prog(ville).gad) : toutes essayées, le lieu offre des pièces.
   Passages : les portes qui mènent d'un lieu à un autre (du campement au chapiteau), ouvertes quand le lieu d'arrivée est débloqué. */
import { CITY_DEFS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { souvenirOf } from './cosmetics.js';
import { passDoor } from './door.js';
import { EXPRESS } from './express.js';
import { curStep, walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { prog, SAVE, saveGame } from './save.js';
import { SIDE } from './sidequests.js';
import { S, seeAll } from './state.js';
import { openTable, tickTable } from './tabletop.js';
import { emote, W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { cityUnlocked, renderProgress } from '../ui/hud.js';
import { toast } from '../ui/toast.js';
import { colDist } from '../world/kit.js';

const ALL_COINS = 3;   /* pièces offertes quand tout a été essayé dans un lieu */
export const GAD = { ride: null, text: '', tracks: [] };

const tried = () => prog(W.id).gad || (prog(W.id).gad = []);
const todo = () => W.C.gadgets.filter(g => !(g.item || g.plate) || g.first);   /* un groupe d'objets à ramasser, ou de dalles, compte pour une manipulation */

/* tout essayé ? Dans un immeuble (game/etages.js), à tous les étages */
const complete = () => todo().every(g => tried().includes(g.group || g.id)) && tried().length >= (W.floors ? W.floors.tries : 0);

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

/* Le graphique que l'étape en cours demande de lire (see : le nom du gadget) ; unread : seulement tant qu'on ne l'a pas lu */
export const stepGadget = () => { const st = curStep(); return (st && st.see && W.C.gadgets.find(g => g.id === st.see)) || null; };
export const unread = () => { const g = stepGadget(); return g && !tried().includes(g.group || g.id) ? g : null; };

/* La manipulation à portée du détective : la plus proche, par rapport à sa portée */
export function gadgetAction() {
  if (GAD.ride) return null;
  const P = W.player; let best = null, bq = 1;
  for (const g of W.C.gadgets) { if (g.item && g.taken) continue; const q = Math.hypot(g.x - P.x, g.y - P.y) / g.r; if (q < bq) { bq = q; best = g; } }
  return best ? { kind: 'gadget', o: best, label: `${best.icon} ${best.verb} : ${best.name}` } : null;
}

/* L'objet lui-même, au sol : ce qui est sous sa pastille, et l'obstacle qui s'y trouve, limité aux environs (une paillasse ou un mur portent plusieurs objets) */
const NEAR_OBJ = 0.4, SIDE_WALK = 5, UNDER_MARK = 0.3;   /* à portée de bras de l'objet ; le détour qu'on accepte pour passer du bon côté ; rayon sous la pastille */
function bodyOf(g) {
  if (g.body) return g.body;
  let col = null, bd = UNDER_MARK;
  for (const k of W.C.col) { const d = colDist(k, g.mark[0], g.mark[1]); if (d < bd) { bd = d; col = k; } }
  const ext = col ? (col.r ?? Math.max(col.hw, col.hd)) : 0;
  return (g.body = { col, r: ext > 1.6 ? 0.6 : ext * 1.5 + 0.4 });
}
function distObject(g, x, y) { const b = bodyOf(g), d = Math.hypot(x - g.mark[0], y - g.mark[1]); return Math.min(d - UNDER_MARK, b.col ? Math.max(d - b.r, colDist(b.col, x, y)) : Infinity); }

/* L'objet cliqué à l'écran (sa pastille quand on la voit, ou l'objet lui-même sur toute sa hauteur) ; les dalles, on marche dessus */
export function gadgetAt(sx, sy, cam) {
  const shown = new Set(gadgetMarks().map(m => m.g)); let best = null, bd = Infinity;
  for (const g of W.C.gadgets) {
    if (g.plate || (g.item && g.taken)) continue;
    const q = cam.proj(g.mark[0], g.mark[1], g.mark[2]), d = Math.hypot(sx - q.x, sy - q.y); let hit = shown.has(g) && d < 18;
    for (let z = 0; !hit && z <= g.mark[2] * 0.8; z += 0.08) { const p = cam.unproj(sx, sy, z); hit = distObject(g, p.x, p.y) < 0.05; }
    if (hit && d < bd) { bd = d; best = g; }
  }
  return best;
}

/* À côté ou derrière un objet : on peut l'actionner aussi, le détective en fait le tour (si le bon côté est tout près à pied : pas à travers un mur ou une grille) */
const side = { key: '', cost: null, g: null };
export function gadgetBeside() {
  if (GAD.ride) return null;
  const P = W.player, key = W.id + NAV.cell(P.x, P.y);
  if (side.key !== key || side.cost !== NAV.cost) {
    side.key = key; side.cost = NAV.cost; side.g = null; let bd = NEAR_OBJ;
    for (const g of W.C.gadgets) {
      if (g.item || g.plate) continue;
      const d = distObject(g, P.x, P.y); if (d >= bd) continue;
      const way = NAV.path(P.x, P.y, g.x, g.y); if (!way) continue;
      const len = way.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - way[i][0], p[1] - way[i][1]), 0);
      if (len < SIDE_WALK) { bd = d; side.g = g; }
    }
  }
  return side.g ? { kind: 'gadget', o: side.g, label: `${side.g.icon} ${side.g.verb} : ${side.g.name}` } : null;
}

/* Actionner un objet d'où que l'on soit : on va d'abord à sa place */
export function useGadget(g) {
  if (GAD.ride) return;
  const near = () => Math.hypot(g.x - W.player.x, g.y - W.player.y) < g.r;
  if (near()) doGadget(g); else walkTo(g.x, g.y, () => { if (near()) doGadget(g); });
}

function note(g) {
  const list = tried(), id = g.group || g.id;
  if (list.includes(id)) return;
  list.push(id);
  if (g.bonus) { prog(W.id).coins += g.bonus; renderProgress(); toast(`${g.icon} ${g.name} : +${g.bonus} 💰`, 'ok'); }
  if (complete()) {   /* tout essayé : des pièces, et le souvenir du lieu à porter (garde-robe du menu Design) */
    const gift = souvenirOf(W.id); prog(W.id).coins += ALL_COINS; prog(W.id).gadAll = true;
    toast(`🖐 Tu as tout essayé ici : +${ALL_COINS} 💰${gift ? ` • souvenir gagné : ${gift.label} (dans ta garde-robe)` : ''}`, 'ok');
  }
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
  const locked = g.lock && g.lock(); if (locked) { SFX.warn(); toast(`${g.icon} ${locked}`, 'warn'); return; }   /* lock() : pourquoi on ne peut pas l'actionner maintenant */
  if (g.choose) {   /* un réglage à choisir à chaque fois (la vitesse du canon) : un bouton par réglage, et l'on part avec celui qu'on a choisi */
    g.choose.setup();
    openDlg([...(known ? [] : [{ who, text: g.text }]), { who: '🎚️ ' + g.name, text: g.choose.text(), buttons: [   /* choose.free (une question) : on peut aussi écrire le nombre de son choix */
      ...(g.choose.free ? [{ label: '✏️ Un autre nombre', fn: () => openDlg([{ who: '🎚️ ' + g.name, text: g.choose.free, num: { free: v => fireGadget(g, v), max: 100, signed: true } }]) }] : []),
      ...g.choose.opts().map(o => ({ label: o.label, fn: () => fireGadget(g, o.value) }))] }]);
    return;
  }
  if (g.figure && (known || (S.calm && g === stepGadget()))) { openDlg([{ who, text: g === stepGadget() ? curStep().clue : g.again, html: g.figure }], () => trigger(g)); return; }   /* une figure à lire : on la relit autant qu'on veut ; l'interface simple la montre tout de suite à qui en a besoin pour son étape */
  if (known) { trigger(g); if (g.again) toast(`${g.icon} ${g.again}`); return; }
  if (g.game) {   /* un casse-tête à résoudre pour l'actionner : il se joue dans le décor, sur une table (game/tabletop.js) */
    openDlg([{ who, text: g.text }, { who: '🎲 ' + g.name, text: g.game.rule }], () => openTable(g, won => { if (won) { SAVE.xp = (SAVE.xp || 0) + 5; trigger(g); } }));
  } else if (g.ask) {   /* il faut répondre juste pour l'actionner (ask : une question, ou plusieurs à la suite) : XP comme pour un objet à question (5, 3 ou 1) */
    const asks = [].concat(g.ask); let ok = 0;
    openDlg([{ who, text: g.text }, ...asks.map(a => ({ who: '❓ ' + g.name, text: a.q, html: a.html, num: {   /* html : une figure à lire (un graphique, un tableau) */ answer: a.answer, hint: a.hint, signed: a.signed,
      onGood: tries => { const xp = tries === 0 ? 5 : tries === 1 ? 3 : 1; SAVE.xp = (SAVE.xp || 0) + xp; ok++; return xp; } } }))], () => { if (ok === asks.length) trigger(g); });
  } else openDlg([{ who, text: g.text }], () => trigger(g));
}

/* Déclenche une manipulation à réglage avec la valeur choisie */
export function fireGadget(g, value) { g.choose.pick(value); trigger(g); }

/* À chaque image : les horloges des gadgets, et le détective emmené par une tyrolienne, un canon, une pirogue… */
export function tickGadgets(dt) {
  const C = W.C, P = W.player;
  /* la caméra accompagne en hauteur le détective emmené dans les airs, puis redescend */
  if (GAD.ride) { GAD.lift = true; S.cz += (Math.max(0, P.z - C.zAt(P.x, P.y)) * 0.7 - S.cz) * Math.min(1, dt * 4); }
  else if (GAD.lift) { S.cz *= Math.max(0, 1 - dt * 4); if (S.cz < 0.01) { S.cz = 0; GAD.lift = false; } }
  for (const g of C.gadgets) {
    if (g.t < 0) continue;
    g.t += dt;
    if (g === GAD.ride) {
      const q = ridePos(g); P.x = q[0]; P.y = q[1]; P.z = q[2]; P.yaw = q[3];
      if (!g.ride.over) { makeWay(q, dt); clearTrack(g, dt); }   /* over : le trajet passe au-dessus des têtes (les rails du grand huit, sur leurs pilotis) */
      P.mv = g.ride.walk ? g.ride.walk(g.t / g.ride.dur) : 0; P.phase += dt * 9 * P.mv; P.anim = g.ride.pose || ''; P.animT = 0.1;   /* pose : la posture du trajet (« hang » : suspendu par les bras) */   /* walk(u) : il marche pendant ce bout du trajet (le fil du funambule) */
      if (g.t >= g.ride.dur) {   /* arrivée : pied à terre, sur une case libre */
        GAD.ride = null; P.aloft = false; W.frozen = !!S.dlg; for (const w of W.walkers) w.aside = null;
        let [x, y] = q;
        if (!NAV.free(x, y)) { const c = NAV.nearest(NAV.cell(x, y)); if (c >= 0) [x, y] = NAV.pos(c); }
        P.x = x; P.y = y; P.z = C.zAt(x, y); emote(P, 'cheer', 1.4);
        const msg = typeof g.landed === 'function' ? g.landed() : g.landed; if (msg) toast(`${g.icon} ${msg}`, 'ok');
        if (g.ride.after) g.ride.after();
      }
    }
    if (g.t >= (g.ride ? g.ride.dur : g.dur) && g !== GAD.ride) g.t = -1;
  }
  comeBack(dt); tickTable(dt);
}

/* Les couloirs des trajets au sol (le tour de la parcelle en tracteur, le wagonnet…) : personne ne doit s'y tenir, on se ferait rouler dessus.
   Chaque trajet est joué à blanc pour relever par où il passe près du sol. */
const TRACK_H = 0.6, TRACK_R = 0.6;
export function scanRides() {
  const C = W.C; GAD.tracks = [];
  for (const g of C.gadgets) {
    if (!g.ride || g.ride.over) continue;
    g.track = [];   /* son propre couloir : les passants le libèrent pendant tout le trajet (clearTrack) */
    for (let k = 0; k <= 120; k++) { GAD.ride = g; g.t = k / 120 * g.ride.dur; const q = ridePos(g); if (q[2] - C.zAt(q[0], q[1]) < TRACK_H) { GAD.tracks.push([q[0], q[1]]); g.track.push([q[0], q[1]]); } }
    g.t = -1; GAD.ride = null;
  }
}
export const onTrack = (x, y, r = TRACK_R) => GAD.tracks.some(p => Math.hypot(p[0] - x, p[1] - y) < r);

/* Place ! Devant ce qui roule au sol, tout le monde fait un pas de côté : les passants s'écartent, et ceux qui ont leur place à eux
   (témoins, habitants qui demandent un service, animaux assis) la quittent le temps du passage, puis y reviennent (comeBack). */
const AHEAD = 1.3, BEHIND = 1.2, PAS = 0.55;   /* devant, derrière (la remorque) et de chaque côté de ce qui roule */
const folk = () => [...W.npcs, ...SIDE.givers, ...W.pets.filter(p => !p.carried)];
function makeWay(q, dt) {
  const C = W.C, last = GAD.last; GAD.last = [q[0], q[1]];
  if (!last || q[2] - C.zAt(q[0], q[1]) >= TRACK_H) return;
  const vx = q[0] - last[0], vy = q[1] - last[1], v = Math.hypot(vx, vy); if (v < dt * 0.25) return;   /* à l'arrêt, on ne dérange personne */
  const ux = vx / v, uy = vy / v, ahead = Math.max(AHEAD, v / dt * 0.6), ok = (x, y) => NAV.free(x, y) && !C.blocked(x, y);   /* plus ça va vite, plus on se range tôt */
  /* où se ranger, depuis (hx ; hy) : un pas du côté où l'on est déjà ; s'il n'y a pas la place, de l'autre côté, ou un peu plus loin */
  const refuge = (hx, hy) => {
    const dx = hx - q[0], dy = hy - q[1], along = dx * ux + dy * uy, lat = dy * ux - dx * uy; if (along < -BEHIND || along > ahead || Math.abs(lat) >= PAS) return null;
    const s = lat < 0 ? -1 : 1, a = Math.abs(lat) - 0.1, to = (k, d, f) => [hx - uy * k * d + ux * f, hy + ux * k * d + uy * f];
    return [to(s, PAS - a, 0), to(-s, PAS + a, 0), to(s, PAS - a, 0.5), to(-s, PAS + a, 0.5), to(s, PAS - a, -0.5), to(-s, PAS + a, -0.5), to(s, 0.95 - a, 0), to(-s, 0.95 + a, 0)]
      .find(t => ok(t[0], t[1]) && ok((t[0] + hx) / 2, (t[1] + hy) / 2)) || [hx, hy];
  };
  for (const o of folk()) {   /* ceux qui ont leur place : ils y reviendront */
    const h = o.seat || [o.x, o.y], from = o.aside || h, t = refuge(from[0], from[1]) || o.aside; if (!t) continue;   /* si ça tourne vers son refuge, il se range encore */
    o.seat = h; o.aside = t; o.away = 0.4;
  }
}
/* Les passants, eux, libèrent tout le couloir du trajet dès qu'il commence, et n'y remettent pas les pieds avant la fin :
   chacun glisse vers le point libre le plus proche hors du couloir, quelle que soit la vitesse de ce qui roule. */
function clearTrack(g, dt) {
  const C = W.C, near = (x, y, r) => g.track.some(p => Math.hypot(p[0] - x, p[1] - y) < r), k = Math.min(1, dt * 9);
  for (const w of W.walkers) {
    if (!near(w.x, w.y, TRACK_R + 0.1)) { w.aside = null; continue; }
    if (!w.aside) for (let r = 0.3; r <= 2.1 && !w.aside; r += 0.3) for (let a = 0; a < 12; a++) { const x = w.x + Math.cos(a * 0.5236) * r, y = w.y + Math.sin(a * 0.5236) * r; if (NAV.free(x, y) && !C.blocked(x, y) && !near(x, y, TRACK_R + 0.2)) { w.aside = [x, y]; break; } }
    if (w.aside) { w.x += (w.aside[0] - w.x) * k; w.y += (w.aside[1] - w.y) * k; }
    w.path = null; w.wait = 0.6;
  }
}
function comeBack(dt) {
  if (!GAD.ride && GAD.last) { GAD.last = null; for (const w of W.walkers) w.aside = null; }   /* trajet fini (ou interrompu) : les passants reprennent leur promenade */
  const k = Math.min(1, dt * 9), slide = (o, t) => { o.x += (t[0] - o.x) * k; o.y += (t[1] - o.y) * k; };
  for (const o of folk()) {
    if (!o.seat) continue;
    const t = o.away > 0 ? o.aside : o.seat; o.away = Math.max(0, o.away - dt); slide(o, t);
    if (t === o.seat && Math.hypot(o.x - t[0], o.y - t[1]) < 0.01) { o.x = t[0]; o.y = t[1]; o.seat = o.aside = null; }
  }
}

/* Changement de lieu : aucun trajet ne reste en cours */
export function resetGadgets() {
  GAD.ride = null; GAD.lift = false; GAD.last = null;
  if (W.C.gadgets.length && complete()) prog(W.id).gadAll = true;   /* une sauvegarde d'avant les souvenirs */
  updateGadgetLine();
}

/* Le carnet du lieu (ui/hud.js) : ce qu'on a déjà essayé porte son nom, le reste n'est qu'un « ??? » à découvrir */
export function gadgetBook() {
  if (!W.C || !W.C.gadgets.length) return null;
  const got = tried();
  return { items: todo().map(g => ({ icon: g.icon, name: g.name, done: got.includes(g.group || g.id) })), traps: W.C.hazards.length ? prog(W.id).traps || 0 : null };
}

/* Ligne sous l'objectif : combien de manipulations il reste à essayer dans ce lieu */
export function updateGadgetLine() {
  const el = $('gadLine'); let t = '';
  if (W.C && W.C.gadgets.length && EXPRESS.mode === 'story') {
    const all = todo(), n = all.filter(g => tried().includes(g.group || g.id)).length;
    t = n < all.length ? `🖐 À essayer ${W.floors ? 'à cet étage' : 'ici'} : ${n}/${all.length}. Explore : une pastille orange apparaît près de ce qui s'actionne. Touche cette ligne pour ouvrir le carnet du lieu.` : `🖐 Tu as tout essayé ${W.floors ? 'à cet étage' : 'ici'} : ${all.length}/${all.length}`;
    const Z = curPuzzle(); if (Z) t += ` • 🗿 Dalles : ${Z.rule}`;
  }
  if (t !== GAD.text) { GAD.text = t; el.textContent = t; el.classList.toggle('show', !!t); }
}

/* Les pastilles des manipulations (render/overlay.js). Elles n'apparaissent que de près : à l'élève d'explorer le lieu pour trouver ce qui s'actionne.
   Barre de debug ouverte, on les voit toutes. */
const MARK_R = 2.6;
export const gadgetMarks = () => W.C.gadgets.filter(g => !g.plate && !(g.item && g.taken) && (seeAll() || Math.hypot(g.mark[0] - W.player.x, g.mark[1] - W.player.y) < MARK_R)).map(g => ({ g, done: tried().includes(g.group || g.id) }));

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
