/* Le départ d'un nouveau joueur (mode 'depart') : deux minutes, sans menu ni fiche, sur une petite île presque vide (cities/clairiere.js).
   On poursuit un chat qui a volé un croissant ; ensuite, la grande enquête commence.
   Une seule chose à la fois, et chaque chose arrive quand l'histoire en a besoin :
     rien que le détective et le chat, vus de dessus : on marche ; l'axe des abscisses pousse, puis l'axe des ordonnées, puis le quadrillage : un point ; on fouille ;
     puis l'île se relève en 3D et une maison sort de terre : on tourne autour pour voir derrière, on s'approche pour lire de tout près,
     on touche « Plan » pour tout remettre droit, et l'on finit seul.
   Une scène : text (la phrase), hand (le geste montré), done() (réussie ?), bravo (la phrase d'après, avec « Continuer ») ; ou bien btn, un bouton qui la termine.
   walk : on peut marcher ; turn, zoom, plan : la vue se laisse tourner, grossir, passer en plan (sinon le départ la tient). */
import { CITY_ORDER } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { angDiff, BASE_SCALE, clamp } from '../core/util.js';
import { endDepartChapter, skipDepartChapter } from './adventure.js';
import { SFX } from './audio.js';
import { toMath, toWorld } from './coords.js';
import { EXPRESS, setMode } from './express.js';
import { burstConfetti, fireworks, walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { profileSeen } from './profiles.js';
import { isDone, SAVE, saveGame } from './save.js';
import { inSight } from './sight.js';
import { setSimple, wantsSimple } from './simple.js';
import { fingers, S } from './state.js';
import { emote, W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { guideHand, guideHide, guideRoom, guideSay } from '../ui/guide.js';
import { setPov } from '../ui/input.js';

export const DEPART = { on: false, i: 0, won: false, t: 0, ok: 0, cat: null, run: null, view: null, move: null };

const FLAT = Math.PI / 2 - 0.001, HIDE = [4.95, 4.9], DEN = [2, 3], STUCK = 14;   /* HIDE : la cachette du chat, derrière la maison ; DEN : son dernier refuge ; STUCK : secondes avant de proposer de montrer le geste */

/* le grossissement qui montre les n carreaux de large de la scène dans la place libre */
const fit = n => { const r = guideRoom(); return clamp(Math.min(r.w - 8, r.h) / (BASE_SCALE * n), 0.7, 2.2); };
const VIEWS = {
  ile: () => ({ yaw: 0, pitch: FLAT, zoom: fit(11.4), x: 2.8, y: 2.8 }),
  dessus: () => ({ yaw: 0, pitch: FLAT, zoom: fit(8.6), x: 2.75, y: 2.7 }),
  loupe: () => ({ yaw: 0, pitch: FLAT, zoom: 4, x: 3, y: 4.8 }),
  relief: () => ({ yaw: 0.7, pitch: 0.82, zoom: fit(9), x: 3, y: 3 }),
  chat: () => ({ yaw: S.tYaw, pitch: S.tPitch, zoom: fit(6), x: HIDE[0], y: HIDE[1] })
};

const FLATS = ['ile', 'dessus'];   /* celles qui sont vues de dessus */
/* La caméra glisse d'une vue à l'autre en dur secondes (la ville qui se relève : il faut que cela se voie) */
function look(name, dur = 0.8) { DEPART.view = name; DEPART.move = { from: { yaw: S.yaw, pitch: S.pitch, zoom: S.zoom, x: S.cx, y: S.cy }, t: 0, dur }; }
function tickLook(dt, sc) {
  const m = DEPART.move, v = VIEWS[DEPART.view](); let k = 1;
  if (m) { m.t += dt; k = clamp(m.t / m.dur, 0, 1); k = k * k * (3 - 2 * k); if (k >= 1) DEPART.move = null; }
  const mix = (a, b) => (m ? a + (b - a) * k : b), f = m ? m.from : v, free = !m && !FLATS.includes(DEPART.view), [vx, vy] = toWorld([v.x, v.y]);
  S.follow = false; S.cx = S.tCx = mix(f.x, vx); S.cy = S.tCy = mix(f.y, vy);
  if (!(free && sc.turn)) { S.tYaw = mix(f.yaw, f.yaw + angDiff(v.yaw, f.yaw)); S.tPitch = mix(f.pitch, v.pitch); if (m) { S.yaw = S.tYaw; S.pitch = S.tPitch; } } else S.tPitch = clamp(S.tPitch, 0.5, 1.1);
  if (!(free && sc.zoom)) { S.tZoom = mix(f.zoom, v.zoom); if (m) S.zoom = S.tZoom; }
}

/* ---------- le chat (ses points sont donnés dans le repère de l'île) ---------- */
const catGo = (pts, speed, then) => { DEPART.run = { pts: pts.map(toWorld), i: 0, speed, then }; DEPART.cat.sit = false; };
function tickCat(dt) {
  const k = DEPART.cat, r = DEPART.run; if (!k) return;
  k.mv += ((r ? 1 : 0) - k.mv) * Math.min(1, dt * 10); k.z = W.C.zAt(k.x, k.y) + (k.hop > 0 ? Math.abs(Math.sin(k.hop * 9)) * 0.16 : 0); if (k.hop > 0) k.hop -= dt;
  if (!r) return;
  const [x, y] = r.pts[r.i], d = Math.hypot(x - k.x, y - k.y), l = Math.min(d, r.speed * dt);
  if (d > 1e-3) { k.x += (x - k.x) / d * l; k.y += (y - k.y) / d * l; k.yaw += angDiff(Math.atan2(y - k.y, x - k.x), k.yaw) * Math.min(1, dt * 12); k.phase += l * 22; }
  if (d < 0.03 && ++r.i >= r.pts.length) { DEPART.run = null; if (r.then) r.then(); }
}
const showCat = on => { W.pets = on ? [DEPART.cat] : []; };
const putCat = (u, v, yaw) => { const [x, y] = toWorld([u, v]); Object.assign(DEPART.cat, { x, y, z: W.C.zAt(x, y), yaw, sit: true, mv: 0 }); DEPART.run = null; showCat(true); };

/* ---------- les scènes ---------- */
const at = () => toMath(W.player.x, W.player.y), still = () => !W.player.path, near = (p, r) => { const m = at(); return Math.hypot(m[0] - p[0], m[1] - p[1]) < r; };
const drop = (trace, p, a, s = 2.6) => { const w = toWorld(p); W.C.decoys.push({ trace, x: w[0], y: w[1], a, s }); };

const SCENES = [
  { view: 'ile', text: 'Un chat a volé un croissant ! À toi de jouer, détective.', btn: 'Jouer',
    enter: () => { DEPART.cat = { kind: 'cat', col: '#f5f5f4', col2: '#a8a29e', mask: true, sc: 2.6, seed: 3, phase: 0, mv: 0, hop: 0 }; putCat(1.4, 3.6, 0); catGo([[1.4, 3.6], [4, 3.4], [6.1, 3]], 0.9, () => showCat(false)); } },
  { view: 'dessus', walk: true, text: () => (fingers() ? 'Touche le rond jaune : le détective y va.' : 'Clique sur le rond jaune : le détective y va.'), ring: [3, 3], hand: 'tap',
    enter: () => showCat(false), done: () => near([3, 3], 0.4), bravo: 'Bravo ! Tu sais marcher.' },
  { view: 'dessus', walk: true, text: 'Voici l\'axe des abscisses. Il compte vers la droite. Va jusqu\'au 5 !', red: 5, goal: [5, 3], hand: 'tap', axis: 0,
    enter: () => drop('miettes', [5, 3], 0.4), done: () => still() && Math.abs(at()[0] - 5) < 0.3, bravo: 'Des miettes de croissant ! Tu es à l\'abscisse 5.' },
  { view: 'dessus', walk: true, text: 'Voici l\'axe des ordonnées. Il compte vers le haut. Va jusqu\'au 1 !', blue: 1, goal: [5, 1], hand: 'tap', axis: 1,
    done: () => still() && Math.abs(at()[1] - 1) < 0.3, bravo: 'Parfait ! Tu es à l\'ordonnée 1.' },
  { view: 'dessus', walk: true, me: true, text: 'Un point, c\'est les deux ensemble. Va au point (3 ; 5) !', red: 3, blue: 5, goal: [3, 5], hand: 'tap', enter: () => { S.showGrid = true; },
    done: () => still() && near([3, 5], 0.35), bravo: 'Oui ! 3 pour l\'abscisse, 5 pour l\'ordonnée.' },
  { view: 'dessus', text: 'Il y a quelque chose par terre…', btn: 'Fouiller',
    act: () => { drop('pattes', [3.05, 5], Math.PI, 3.4); const w = toWorld([3, 4.35]); W.player.x = w[0]; W.player.y = w[1]; W.player.yaw = Math.PI / 2; look('loupe', 0.9); }, bravo: 'Des traces de pattes ! Le chat est tout près.' },
  { view: 'relief', dur: 2.6, text: 'Et maintenant… tout en relief !', btn: 'Continuer',
    enter: () => { putCat(HIDE[0], HIDE[1], -0.6); const w = toWorld([4, 1.6]); Object.assign(W.player, { x: w[0], y: w[1], yaw: 1.4, sc: 1.6 }); buildHouse(); } },
  { view: 'relief', turn: true, hand: 'swipe', text: () => (fingers() ? 'Le chat est derrière la maison. Glisse ton doigt pour tourner autour.' : 'Le chat est derrière la maison. Fais glisser la souris pour tourner autour.'),
    done: () => [[0, 0.05], [0, 0.35], [0.15, 0.2], [-0.15, 0.2]].every(([d, z]) => inSight(DEPART.cat.x + d, DEPART.cat.y - d, z, S.yaw, S.pitch)), hold: 0.35, show: () => { S.tYaw += 1.1; }, won: () => { DEPART.cat.hop = 1.4; look('chat', 0.7); showMedal(); }, bravo: 'Le voilà ! Il porte une médaille.' },
  { view: 'chat', turn: true, zoom: true, hand: 'pinch', text: () => (fingers() ? 'Écarte deux doigts, ou touche +, pour lire sa médaille.' : 'Tourne la molette, ou clique sur +, pour lire sa médaille.'), medal: true,
    done: () => S.zoom > 2.75, hold: 0.2, show: () => { S.tZoom = 3.2; }, won: () => showMedal(), bravo: 'On lit (2 ; 3). C\'est sa cachette !' },
  { view: 'relief', dur: 1.2, turn: true, plan: true, hand: 'plan', text: 'Le chat file ! Tu es perdu ? Touche Plan : tout se remet droit.',
    enter: () => { const p = NAV.path(...toWorld([4.95, 5.2]), ...toWorld(DEN)) || [toWorld(DEN)]; catGo([...p.map(q => toMath(...q)), DEN], 2.4, () => { DEPART.cat.sit = true; }); },
    done: () => DEPART.view === 'dessus' && !DEPART.run, show: () => departPlan(), bravo: 'Voilà ! Touche encore Plan si tu veux revenir en relief.' },
  { walk: true, turn: true, plan: true, me: true, text: 'Rattrape le chat au point (2 ; 3) !', goal: [2, 3], help: true,
    done: () => still() && Math.hypot(W.player.x - DEPART.cat.x, W.player.y - DEPART.cat.y) < 0.6, won: () => { look('relief', 1.2); fireworks(); emote(W.player, 'cheer', 4); }, bravo: 'Attrapé ! Bravo, détective !' },
  { view: 'relief', turn: true, text: 'Le chat cachait aussi ceci : un morceau du Compas d\'Or, volé au musée !', btn: 'Continuer' },
  { view: 'relief', turn: true, text: 'Les autres morceaux sont cachés de ville en ville. En route, détective !', btn: 'C\'est parti' }
];
/* la maison sort de terre : à partir de là, on ne la traverse plus */
function buildHouse() { const C = W.C, h = C.house; if (h.col.length) { C.col.push(...h.col); h.col = []; NAV.build(C); } h.rise = true; }
/* Plan ou relief, au gré du joueur, dans les scènes qui le permettent */
export function departPlan() { if (!SCENES[DEPART.i].plan) return; look(DEPART.view === 'dessus' ? 'relief' : 'dessus', 0.7); faces(); }
const faces = () => { MARKS.faces = FLATS.includes(DEPART.view); $('btnPlan').setAttribute('aria-pressed', String(MARKS.faces && !!SCENES[DEPART.i].plan)); };
/* la médaille, à la hauteur de la tête du chat */
const showMedal = () => { const k = DEPART.cat; MARKS.medal = { x: k.x, y: k.y, z: 0.98, text: '(2 ; 3)' }; };
const say = v => (typeof v === 'function' ? v() : v);

export function startDepart() {
  $('homeModal').classList.remove('show'); document.body.classList.add('started', 'guided', 'depart');
  EXPRESS.mode = 'depart'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null; S.calm = S.plain = true; setPov(false); loadCity('clairiere', { quiet: true, snap: true });
  W.C.decoys = []; S.showLabels = false; for (const a of W.axes) a.k = 0;   /* rien que ce dont on parle : les axes poussent l'un après l'autre */
  Object.assign(DEPART, { on: true, i: 0, won: false, cat: null, run: null }); S.yaw = S.tYaw = 0; S.pitch = S.tPitch = FLAT;
  enterScene(); DEPART.move = null;
}


function enterScene() {
  const sc = SCENES[DEPART.i]; DEPART.won = false; DEPART.ok = 0; DEPART.t = 0; clearMarks(); W.player.path = null;
  Object.assign(MARKS, { red: sc.red ?? null, blue: sc.blue ?? null, ring: sc.ring || (sc.help ? null : sc.goal) || null, me: !!sc.me });
  if (sc.medal) showMedal(); if (sc.enter) sc.enter();
  guideSay({ text: say(sc.text), btn: sc.btn || '', fn: sc.btn ? press : null, alt: sc.help ? 'Aide-moi' : '', altFn: showWay });
  if (sc.view) look(sc.view, sc.dur); faces(); tools(sc); showHand();
}
/* les boutons de la vue dont la scène se sert */
function tools(sc) { $('guideZoom').classList.toggle('show', !!(sc && (sc.zoom || sc.plan))); for (const id of ['btnZoomIn', 'btnZoomOut']) $(id).hidden = !!sc && !sc.zoom; $('btnPlan').hidden = !!sc && !sc.plan; }
function showHand() { const sc = SCENES[DEPART.i], p = sc.goal || sc.ring; if (sc.hand === 'plan') guideHand('tap', $('btnPlan')); else guideHand(sc.hand || null, sc.hand === 'tap' ? toWorld(p) : null); }

/* « Montre-moi » : proposé à qui reste bloqué sur un geste, le jeu le fait pour lui */
function showIt() { const sc = SCENES[DEPART.i]; SFX.click(); if (sc.show) sc.show(); else walkTo(...toWorld(sc.goal || sc.ring)); }
/* « Aide-moi » : les deux lignes apparaissent, et la main montre où toucher */
function showWay() { const [a, b] = SCENES[DEPART.i].goal; Object.assign(MARKS, { red: a, blue: b, ring: [a, b] }); guideHand('tap', toWorld([a, b])); SFX.click(); }

function win() {
  const sc = SCENES[DEPART.i]; DEPART.won = true; guideHand(null); clearMarks(); MARKS.me = !!sc.me; SFX.ok(); burstConfetti(W.player.x, W.player.y);
  if (sc.won) sc.won(); faces(); if (sc.act) MARKS.faces = false;
  guideSay({ text: say(sc.bravo), btn: 'Continuer', fn: press, ok: true });
}

function press() {
  const sc = SCENES[DEPART.i]; SFX.click(); SFX.ensure();
  if (!DEPART.won && sc.act) { sc.act(); win(); return; }
  DEPART.i++; if (DEPART.i >= SCENES.length) { endDepart(); return; }
  enterScene();
}

/* On quitte le départ : par un autre mode, par « Passer », ou parce qu'il est fini */
export function leaveDepart() {
  if (!DEPART.on) return;
  DEPART.on = S.plain = false; S.showLabels = true; guideHide(); showCat(false); document.body.classList.remove('depart'); $('guideZoom').classList.remove('show'); tools(null); setSimple(wantsSimple());
}
export function skipDepart() { SFX.click(); profileSeen(); if (skipDepartChapter()) return; setMode('story'); loadCity('hameau'); }
/* Fini : on part pour la première ville qui n'est pas résolue. Chapitre de l'Aventure : c'est elle qui reprend. */
function endDepart() {
  profileSeen(); SAVE.depart = true; saveGame(); leaveDepart(); if (endDepartChapter()) return;
  setMode('story'); loadCity(CITY_ORDER.find(id => !isDone(id)) || 'hameau');
}

/* Toucher l'île : le détective y va. Près du point demandé, il se pose pile dessus ; sinon, sur le croisement le plus proche : il est toujours sur des nombres entiers. */
export function departTap(x, y) {
  const sc = SCENES[DEPART.i]; if (!sc.walk || DEPART.won) return;
  const g = sc.goal || sc.ring, w = g && toWorld(g); if (w && Math.hypot(x - w[0], y - w[1]) < 0.75) [x, y] = w; else [x, y] = toWorld(toMath(x, y).map(c => clamp(Math.round(c), 0, 6)));
  walkTo(x, y); SFX.click();
}

export function tickDepart(dt) {
  if (!DEPART.on) return;
  const sc = SCENES[DEPART.i], h = W.C.house; tickCat(dt); tickLook(dt, sc); DEPART.t += dt;
  if (sc.axis !== undefined) W.axes[sc.axis].k = Math.min(1, W.axes[sc.axis].k + dt / 1.1);
  if (h.rise && h.grow < 1) h.grow = Math.min(1, h.grow + dt / 0.9);
  if (DEPART.won || !sc.done || DEPART.move) return;
  DEPART.ok = sc.done() ? DEPART.ok + dt : 0; if (DEPART.ok > (sc.hold || 0.15)) win();
  else if (DEPART.t > STUCK) { if (sc.help && MARKS.red === null) showWay(); guideSay({ text: say(sc.text), alt: 'Montre-moi', altFn: showIt }); }   /* il cherche depuis un moment : on montre, sans attendre qu'il demande */
}
