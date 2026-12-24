/* Le départ d'un nouveau joueur (mode 'depart') : deux minutes, au Hameau, sans menu ni fiche. On poursuit un chat qui a volé un croissant ;
   le Hameau est alors résolu, et la grande enquête continue dans la ville suivante.
   Une seule chose à la fois, et chaque commande arrive quand l'histoire en a besoin :
     vu de dessus, on marche, on suit le nombre rouge, puis le bleu, puis un point ; on fouille ;
     puis la ville se relève en 3D : on tourne autour d'une maison pour voir derrière, on s'approche pour lire de tout près, et l'on finit seul.
   Une scène : text (la phrase), hand (le geste montré), done() (réussie ?), bravo (la phrase d'après, avec « Continuer ») ; ou bien btn, un bouton qui la termine.
   walk : on peut marcher ; turn, zoom : la vue se laisse tourner, grossir (sinon le départ la tient). */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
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
import { isDone, prog, saveGame } from './save.js';
import { setSimple, wantsSimple } from './simple.js';
import { fingers, S } from './state.js';
import { emote, W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { guideHand, guideHide, guideRoom, guideSay } from '../ui/guide.js';
import { curCam, setPov } from '../ui/input.js';
import { colDist } from '../world/kit.js';

export const DEPART = { on: false, i: 0, won: false, t: 0, ok: 0, cat: null, run: null, view: null, move: null };

const FLAT = Math.PI / 2 - 0.001, HIDE = [2.25, 5.45], DEN = [2, 3], TALL = 1.1, STUCK = 14;   /* HIDE : la cachette du chat, derrière la maison du fond ; DEN : son dernier refuge ; TALL : la hauteur d'une maison ; STUCK : secondes avant de proposer de montrer le geste */

/* le grossissement qui montre les n carreaux de large de la scène dans la place libre */
const fit = n => { const r = guideRoom(); return clamp(Math.min(r.w - 8, r.h) / (BASE_SCALE * n), 0.7, 2.2); };
const VIEWS = {
  dessus: () => ({ yaw: 0, pitch: FLAT, zoom: fit(8), x: 3, y: 2.8 }),
  loupe: () => ({ yaw: 0, pitch: FLAT, zoom: 4, x: 3, y: 4.8 }),
  relief: () => ({ yaw: 0.7, pitch: 0.82, zoom: fit(8.8), x: 3, y: 3 }),
  chat: () => ({ yaw: S.tYaw, pitch: S.tPitch, zoom: fit(6), x: HIDE[0], y: HIDE[1] })
};

/* La caméra glisse d'une vue à l'autre en dur secondes (la ville qui se relève : il faut que cela se voie) */
function look(name, dur = 0.8) { DEPART.view = name; DEPART.move = { from: { yaw: S.yaw, pitch: S.pitch, zoom: S.zoom, x: S.cx, y: S.cy }, t: 0, dur }; }
function tickLook(dt, sc) {
  const m = DEPART.move, v = VIEWS[DEPART.view](); let k = 1;
  if (m) { m.t += dt; k = clamp(m.t / m.dur, 0, 1); k = k * k * (3 - 2 * k); if (k >= 1) DEPART.move = null; }
  const mix = (a, b) => (m ? a + (b - a) * k : b), f = m ? m.from : v, free = !m;
  S.follow = false; S.cx = S.tCx = mix(f.x, v.x); S.cy = S.tCy = mix(f.y, v.y);
  if (!(free && sc.turn)) { S.tYaw = mix(f.yaw, f.yaw + angDiff(v.yaw, f.yaw)); S.tPitch = mix(f.pitch, v.pitch); if (m) { S.yaw = S.tYaw; S.pitch = S.tPitch; } } else S.tPitch = clamp(S.tPitch, 0.5, 1.1);
  if (!(free && sc.zoom)) { S.tZoom = mix(f.zoom, v.zoom); if (m) S.zoom = S.tZoom; }
}

/* ---------- le chat ---------- */
const catGo = (pts, speed, then) => { DEPART.run = { pts, i: 0, speed, then }; DEPART.cat.sit = false; };
function tickCat(dt) {
  const k = DEPART.cat, r = DEPART.run; if (!k) return;
  k.mv += ((r ? 1 : 0) - k.mv) * Math.min(1, dt * 10); k.z = W.C.zAt(k.x, k.y) + (k.hop > 0 ? Math.abs(Math.sin(k.hop * 9)) * 0.16 : 0); if (k.hop > 0) k.hop -= dt;
  if (!r) return;
  const [x, y] = r.pts[r.i], d = Math.hypot(x - k.x, y - k.y), l = Math.min(d, r.speed * dt);
  if (d > 1e-3) { k.x += (x - k.x) / d * l; k.y += (y - k.y) / d * l; k.yaw += angDiff(Math.atan2(y - k.y, x - k.x), k.yaw) * Math.min(1, dt * 12); k.phase += l * 22; }
  if (d < 0.03 && ++r.i >= r.pts.length) { DEPART.run = null; if (r.then) r.then(); }
}
const showCat = on => { W.pets = on ? [DEPART.cat] : []; };
const putCat = (x, y, yaw) => { Object.assign(DEPART.cat, { x, y, z: W.C.zAt(x, y), yaw, sit: true, mv: 0 }); DEPART.run = null; showCat(true); };

/* La caméra voit-elle ce point, ou une maison le cache-t-elle ? On remonte du point vers l'œil. */
export function inSight(x, y, z, cam = curCam()) {
  for (let s = 0.05; z + cam.eye[2] * s < TALL; s += 0.05) { const px = x + cam.eye[0] * s, py = y + cam.eye[1] * s; if (W.C.col.some(k => (k.r === undefined ? Math.min(k.hw, k.hd) > 0.4 : k.r > 0.3) && colDist(k, px, py) < 0)) return false; }
  return true;
}

/* ---------- les scènes ---------- */
const at = () => toMath(W.player.x, W.player.y), still = () => !W.player.path, near = (p, r) => { const m = at(); return Math.hypot(m[0] - p[0], m[1] - p[1]) < r; };
const drop = (trace, p, a, s = 2.6) => { const w = toWorld(p); W.C.decoys.push({ trace, x: w[0], y: w[1], a, s }); };

const SCENES = [
  { view: 'dessus', text: 'Un chat a volé un croissant ! Aide le détective à le retrouver.', btn: 'Jouer',
    enter: () => { DEPART.cat = { kind: 'cat', col: '#f5f5f4', col2: '#a8a29e', mask: true, sc: 2.6, seed: 3, phase: 0, mv: 0, hop: 0 }; putCat(2, 3, 0); catGo([[3, 3], [5, 3], [5.9, 3]], 0.9, () => showCat(false)); } },
  { view: 'dessus', walk: true, text: () => (fingers() ? 'Touche le rond jaune : le détective y va.' : 'Clique sur le rond jaune : le détective y va.'), ring: [3, 3], hand: 'tap',
    enter: () => showCat(false), done: () => near([3, 3], 0.4), bravo: 'Bravo ! Tu sais marcher.' },
  { view: 'dessus', walk: true, text: 'Le chat est parti vers le 5 rouge. Vas-y !', red: 5, goal: [5, 3], hand: 'tap',
    enter: () => drop('miettes', [5, 3], 0.4), done: () => still() && Math.abs(at()[0] - 5) < 0.3, bravo: 'Des miettes de croissant ! Tu es sur la bonne piste.' },
  { view: 'dessus', walk: true, text: 'Maintenant, va vers le 1 bleu.', blue: 1, goal: [3, 1], hand: 'tap',
    done: () => still() && Math.abs(at()[1] - 1) < 0.3, bravo: 'Parfait ! Le rouge compte vers la droite, le bleu vers le haut.' },
  { view: 'dessus', walk: true, me: true, text: 'Les deux ensemble : va au point (3 ; 5).', red: 3, blue: 5, goal: [3, 5], hand: 'tap',
    done: () => still() && near([3, 5], 0.35), bravo: 'Oui ! (3 ; 5), c\'est 3 en rouge, 5 en bleu.' },
  { view: 'dessus', text: 'Il y a quelque chose par terre…', btn: 'Fouiller',
    act: () => { drop('pattes', [3.05, 5], Math.PI, 3.4); const w = toWorld([3, 4.35]); W.player.x = w[0]; W.player.y = w[1]; W.player.yaw = Math.PI / 2; look('loupe', 0.9); }, bravo: 'Des traces de pattes ! Le chat est tout près.' },
  { view: 'relief', dur: 2.6, text: 'Et maintenant… la ville en relief !', btn: 'Continuer',
    enter: () => { putCat(HIDE[0], HIDE[1], -0.6); W.player.sc = 1.6; } },
  { view: 'relief', turn: true, hand: 'swipe', text: () => (fingers() ? 'Le chat est derrière une maison. Glisse ton doigt pour tourner autour.' : 'Le chat est derrière une maison. Fais glisser la souris pour tourner autour.'),
    done: () => [[0, 0.05], [0, 0.35], [0.15, 0.2], [-0.15, 0.2]].every(([d, z]) => inSight(DEPART.cat.x + d, DEPART.cat.y - d, z)), hold: 0.35, show: () => { S.tYaw += 1.1; }, won: () => { DEPART.cat.hop = 1.4; look('chat', 0.7); showMedal(); }, bravo: 'Le voilà ! Il porte une médaille.' },
  { view: 'chat', turn: true, zoom: true, hand: 'pinch', text: () => (fingers() ? 'Écarte deux doigts, ou touche +, pour lire sa médaille.' : 'Tourne la molette, ou clique sur +, pour lire sa médaille.'), medal: true,
    done: () => S.zoom > 2.75, hold: 0.2, show: () => { S.tZoom = 3.2; }, won: () => showMedal(), bravo: 'On lit (2 ; 3). C\'est sa cachette !' },
  { view: 'relief', dur: 1.2, walk: true, turn: true, me: true, text: 'Le chat file ! Rattrape-le au point (2 ; 3).', goal: [2, 3], help: true,
    enter: () => { const p = NAV.path(2.9, 5.2, DEN[0], DEN[1]) || [DEN]; catGo([[2.6, 5.35], [2.95, 5.1], ...p, DEN], 2.4, () => { DEPART.cat.sit = true; }); },
    done: () => still() && !DEPART.run && Math.hypot(W.player.x - DEPART.cat.x, W.player.y - DEPART.cat.y) < 0.6, won: () => { fireworks(); emote(W.player, 'cheer', 4); }, bravo: 'Attrapé ! Tu as résolu ta première enquête.' },
  { view: 'relief', turn: true, text: 'Le chat cachait aussi ceci : un morceau du Compas d\'Or, volé au musée !', btn: 'Continuer' },
  { view: 'relief', turn: true, text: 'Les autres morceaux sont cachés de ville en ville. En route, détective !', btn: 'C\'est parti' }
];
/* la médaille, à la hauteur de la tête du chat */
const showMedal = () => { const k = DEPART.cat; MARKS.medal = { x: k.x, y: k.y, z: 0.98, text: '(2 ; 3)' }; };
const say = v => (typeof v === 'function' ? v() : v);

export function startDepart() {
  $('homeModal').classList.remove('show'); document.body.classList.add('started', 'guided', 'depart');
  EXPRESS.mode = 'depart'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null; S.calm = S.plain = true; setPov(false); loadCity('hameau', { quiet: true, snap: true });
  W.walkers = []; W.npcs = []; W.C.spots = []; W.C.decoys = []; S.showLabels = false;   /* rien que ce dont on parle */
  Object.assign(DEPART, { on: true, i: 0, won: false, cat: null, run: null }); S.yaw = S.tYaw = 0; S.pitch = S.tPitch = FLAT;
  enterScene(); DEPART.move = null;
}


function enterScene() {
  const sc = SCENES[DEPART.i]; DEPART.won = false; DEPART.ok = 0; DEPART.t = 0; clearMarks(); W.player.path = null;
  Object.assign(MARKS, { red: sc.red ?? null, blue: sc.blue ?? null, ring: sc.ring || (sc.help ? null : sc.goal) || null, me: !!sc.me, faces: sc.view === 'dessus' });
  if (sc.medal) showMedal(); if (sc.enter) sc.enter();
  guideSay({ text: say(sc.text), btn: sc.btn || '', fn: sc.btn ? press : null, alt: sc.help ? 'Aide-moi' : '', altFn: showWay });
  look(sc.view, sc.dur); showHand();
  $('guideZoom').classList.toggle('show', !!sc.zoom);
}
function showHand() { const sc = SCENES[DEPART.i], p = sc.goal || sc.ring; guideHand(sc.hand || null, sc.hand === 'tap' ? toWorld(p) : null); }

/* « Montre-moi » : proposé à qui reste bloqué sur un geste, le jeu le fait pour lui */
function showIt() { const sc = SCENES[DEPART.i]; SFX.click(); if (sc.show) sc.show(); else walkTo(...toWorld(sc.goal || sc.ring)); }
/* « Aide-moi » : les deux lignes apparaissent, et la main montre où toucher */
function showWay() { const [a, b] = SCENES[DEPART.i].goal; Object.assign(MARKS, { red: a, blue: b, ring: [a, b] }); guideHand('tap', toWorld([a, b])); SFX.click(); }

function win() {
  const sc = SCENES[DEPART.i]; DEPART.won = true; guideHand(null); clearMarks(); MARKS.me = !!sc.me; MARKS.faces = sc.view === 'dessus' && !sc.act; SFX.ok(); burstConfetti(W.player.x, W.player.y);
  if (sc.won) sc.won();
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
  DEPART.on = S.plain = false; S.showLabels = true; guideHide(); showCat(false); document.body.classList.remove('depart'); $('guideZoom').classList.remove('show'); setSimple(wantsSimple());
}
export function skipDepart() { SFX.click(); profileSeen(); if (skipDepartChapter()) return; setMode('story'); loadCity('hameau'); }
/* Fini : le Hameau est résolu (sauf s'il l'était déjà), et l'on part pour la première ville qui ne l'est pas. Chapitre de l'Aventure : c'est elle qui reprend. */
function endDepart() {
  profileSeen(); leaveDepart(); if (endDepartChapter()) return;
  if (!isDone('hameau')) { const p = prog('hameau'), n = QUESTS.hameau.steps.length; Object.assign(p, { step: n, stars: Array(n).fill(3), fails: 0, intro: true }); saveGame(); }
  setMode('story'); loadCity(CITY_ORDER.find(id => !isDone(id)) || 'hameau');
}

/* Toucher la ville : le détective y va. Près du point demandé, il se pose pile dessus ; sur une maison, il va juste à côté : on n'est jamais refusé. */
export function departTap(x, y) {
  const sc = SCENES[DEPART.i]; if (!sc.walk || DEPART.won) return;
  const g = sc.goal || sc.ring, w = g && toWorld(g); if (w && Math.hypot(x - w[0], y - w[1]) < 0.75) [x, y] = w;
  walkTo(x, y); SFX.click();
}

export function tickDepart(dt) {
  if (!DEPART.on) return;
  const sc = SCENES[DEPART.i]; tickCat(dt); tickLook(dt, sc); DEPART.t += dt;
  if (DEPART.won || !sc.done || DEPART.move) return;
  DEPART.ok = sc.done() ? DEPART.ok + dt : 0; if (DEPART.ok > (sc.hold || 0.15)) win();
  else if (DEPART.t > STUCK) { if (sc.help && MARKS.red === null) showWay(); guideSay({ text: say(sc.text), alt: 'Montre-moi', altFn: showIt }); }   /* il cherche depuis un moment : on montre, sans attendre qu'il demande */
}
