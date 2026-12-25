/* La Clairière (cities/clairiere.js) : l'île presque vide où l'on apprend. On y joue une suite de scènes, sans menu ni fiche : le départ d'un nouveau joueur (game/depart.js)
   et les leçons, une par notion (game/lecons.js). Une seule chose à la fois : une phrase en bas, et la vue que tient le jeu.
   Une scène :
     text (la phrase), clue (elle se lit ligne par ligne) ; prims (ce qui est dessiné sur l'île : les tracés de S.proof), red, blue, ring (les lignes et le rond jaune) ;
     btn : un bouton la termine ; act : ce que fait ce bouton, avant bravo ; ou bien goal, done() (réussie ?), et bravo (la phrase d'après, avec « Continuer ») ;
     try : un essai — on va au point goal sans qu'il soit montré ; ailleurs, le jeu dit quelle coordonnée revoir ; hint et aide (des tracés) viennent après une erreur ou « Aide-moi » ;
     only : l'essai ne porte que sur l'abscisse (0) ou l'ordonnée (1) ;
     walk : on peut marcher ; turn, zoom, plan : la vue se laisse tourner, grossir, passer en plan ; me : l'étiquette du détective ; grow : les axes qui poussent (W.axes) ; grid : le quadrillage apparaît ;
     hand (le geste montré), show() (le jeu le fait pour lui), enter(), won(). */
import { $ } from '../core/dom.js';
import { angDiff, BASE_SCALE, clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { toMath, toWorld } from './coords.js';
import { explainMiss, EXPRESS } from './express.js';
import { burstConfetti, walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { setSimple, wantsSimple } from './simple.js';
import { S } from './state.js';
import { W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { guideHand, guideHide, guideNote, guideRoom, guideSay, tickNote } from '../ui/guide.js';
import { setPov } from '../ui/input.js';

/* list : les scènes ; end : la fin ; helped : 0 rien, 1 l'indice, 2 le rond jaune ; moved : il a marché depuis son dernier essai ; from : d'où l'on est parti, dans un essai */
export const DEPART = { on: false, list: [], i: 0, end: null, won: false, t: 0, ok: 0, helped: 0, moved: false, errs: 0, cat: null, run: null, view: null, move: null };
const FLAT = Math.PI / 2 - 0.001, STUCK = 14;   /* STUCK : secondes avant de proposer de montrer */
const scene = () => DEPART.list[DEPART.i], say = v => (typeof v === 'function' ? v() : v);

/* ---------- la vue ---------- */
/* le grossissement qui montre les n carreaux de large de la scène dans la place libre */
const fit = n => { const r = guideRoom(); return clamp(Math.min(r.w - 8, r.h) / (BASE_SCALE * n), 0.7, 2.2); };
const mid = () => (W.C.land[0] + W.C.land[1]) / 2 - W.C.math.ox;   /* le milieu de l'île, dans son repère : 3, ou 0 quand l'origine est au centre */
const VIEWS = {
  ile: () => ({ yaw: 0, pitch: FLAT, zoom: fit(11.4), x: mid() - 0.2, y: mid() - 0.2 }),
  dessus: () => ({ yaw: 0, pitch: FLAT, zoom: fit(8.6), x: mid() - 0.25, y: mid() - 0.3 }),
  loupe: () => ({ yaw: 0, pitch: FLAT, zoom: 4, x: 3, y: 4.8 }),
  relief: () => ({ yaw: 0.7, pitch: 0.82, zoom: fit(9), x: mid(), y: mid() }),
  chat: () => { const k = DEPART.cat, [x, y] = toMath(k.x, k.y); return { yaw: S.tYaw, pitch: S.tPitch, zoom: fit(6), x, y }; }
};
const FLATS = ['ile', 'dessus'];   /* celles qui sont vues de dessus */
/* La caméra glisse d'une vue à l'autre en dur secondes (l'île qui se relève : il faut que cela se voie) */
export function lookAt(name, dur = 0.8) { DEPART.view = name; DEPART.move = { from: { yaw: S.yaw, pitch: S.pitch, zoom: S.zoom, x: S.cx, y: S.cy }, t: 0, dur }; }
function tickLook(dt, sc) {
  const m = DEPART.move, v = VIEWS[DEPART.view](); let k = 1;
  if (m) { m.t += dt; k = clamp(m.t / m.dur, 0, 1); k = k * k * (3 - 2 * k); if (k >= 1) DEPART.move = null; }
  const mix = (a, b) => (m ? a + (b - a) * k : b), f = m ? m.from : v, free = !m && !FLATS.includes(DEPART.view), [vx, vy] = toWorld([v.x, v.y]);
  S.follow = false; S.cx = S.tCx = mix(f.x, vx); S.cy = S.tCy = mix(f.y, vy);
  if (!(free && sc.turn)) { S.tYaw = mix(f.yaw, f.yaw + angDiff(v.yaw, f.yaw)); S.tPitch = mix(f.pitch, v.pitch); if (m) { S.yaw = S.tYaw; S.pitch = S.tPitch; } } else S.tPitch = clamp(S.tPitch, 0.5, 1.1);
  if (!(free && sc.zoom)) { S.tZoom = mix(f.zoom, v.zoom); if (m) S.zoom = S.tZoom; }
}
const faces = () => { MARKS.faces = FLATS.includes(DEPART.view); $('btnPlan').setAttribute('aria-pressed', String(MARKS.faces && !!scene().plan)); };
/* Plan ou relief, au gré du joueur, dans les scènes qui le permettent */
export function departPlan() { if (!scene().plan) return; lookAt(DEPART.view === 'dessus' ? 'relief' : 'dessus', 0.7); faces(); }

/* ---------- le chat (ses points sont donnés dans le repère de l'île) ---------- */
export const catGo = (pts, speed, then) => { DEPART.run = { pts: pts.map(toWorld), i: 0, speed, then }; DEPART.cat.sit = false; };
export const showCat = on => { W.pets = on && DEPART.cat ? [DEPART.cat] : []; };
export const putCat = (u, v, yaw) => { const [x, y] = toWorld([u, v]); DEPART.cat ||= { kind: 'cat', col: '#f5f5f4', col2: '#a8a29e', mask: true, sc: 2.6, seed: 3, phase: 0, hop: 0 }; Object.assign(DEPART.cat, { x, y, z: W.C.zAt(x, y), yaw, sit: true, mv: 0 }); DEPART.run = null; showCat(true); };
function tickCat(dt) {
  const k = DEPART.cat, r = DEPART.run; if (!k) return;
  k.mv += ((r ? 1 : 0) - k.mv) * Math.min(1, dt * 10); k.z = W.C.zAt(k.x, k.y) + (k.hop > 0 ? Math.abs(Math.sin(k.hop * 9)) * 0.16 : 0); if (k.hop > 0) k.hop -= dt;
  if (!r) return;
  const [x, y] = r.pts[r.i], d = Math.hypot(x - k.x, y - k.y), l = Math.min(d, r.speed * dt);
  if (d > 1e-3) { k.x += (x - k.x) / d * l; k.y += (y - k.y) / d * l; k.yaw += angDiff(Math.atan2(y - k.y, x - k.x), k.yaw) * Math.min(1, dt * 12); k.phase += l * 22; }
  if (d < 0.03 && ++r.i >= r.pts.length) { DEPART.run = null; if (r.then) r.then(); }
}

/* ---------- où en est le détective ---------- */
export const herePt = () => toMath(W.player.x, W.player.y);
export const stopped = () => !W.player.path;
export const nearPt = (p, r) => { const m = herePt(); return Math.hypot(m[0] - p[0], m[1] - p[1]) < r; };
export const putHero = (u, v, yaw = 1.57) => { const [x, y] = toWorld([u, v]); Object.assign(W.player, { x, y, yaw, path: null }); };
const right = sc => (sc.only === undefined ? nearPt(sc.goal, 0.3) : Math.abs(herePt()[sc.only] - sc.goal[sc.only]) < 0.3);

/* ---------- jouer ---------- */
/* list : les scènes ; place : le côté de l'île ; axes : ce qu'on voit déjà de chaque axe (0 ou 1) ; end() : quand c'est fini, ou passé (end(true)) */
export function playScenes(list, { place = 'clairiere', axes = 1, grid = true, end }) {
  $('homeModal').classList.remove('show'); document.body.classList.add('started', 'guided', 'depart');
  EXPRESS.mode = 'depart'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null; S.calm = S.plain = true; setPov(false); loadCity(place, { quiet: true, snap: true });
  W.C.decoys = []; S.showLabels = false; S.showGrid = grid; W.axes.forEach((a, i) => { a.k = Array.isArray(axes) ? axes[i] || 0 : axes; });   /* rien que ce dont on parle */
  Object.assign(DEPART, { on: true, list, end, i: 0, won: false, cat: null, run: null }); S.yaw = S.tYaw = 0; S.pitch = S.tPitch = FLAT; guideNote('');
  enterScene(); DEPART.move = null;
}

function enterScene() {
  const sc = scene(); Object.assign(DEPART, { won: false, ok: 0, t: 0, helped: 0, errs: 0, moved: false }); clearMarks(); W.player.path = null;
  Object.assign(MARKS, { red: sc.red ?? null, blue: sc.blue ?? null, ring: sc.ring || (sc.help || sc.try ? null : sc.goal) || null, me: !!sc.me });
  if (sc.grid) S.showGrid = true; draw(sc.prims); if (sc.enter) sc.enter();
  if (sc.view) lookAt(sc.view, sc.dur); faces(); tools(sc); showHand(); speak();
}
const draw = prims => { S.proof = prims ? { prims, t: 0 } : null; };
/* les boutons de la vue dont la scène se sert */
function tools(sc) { $('guideZoom').classList.toggle('show', !!(sc && (sc.zoom || sc.plan))); for (const id of ['btnZoomIn', 'btnZoomOut']) $(id).hidden = !!sc && !sc.zoom; $('btnPlan').hidden = !!sc && !sc.plan; }
function showHand() { const sc = scene(), p = sc.goal || sc.ring; if (sc.hand === 'plan') guideHand('tap', $('btnPlan')); else guideHand(sc.hand || null, sc.hand === 'tap' ? toWorld(p) : null); }

/* ce que dit la bulle, à chaque image */
function speak() {
  const sc = scene(), D = DEPART;
  if (D.won) { guideSay({ text: say(sc.bravo), btn: 'Continuer', fn: press, ok: true }); return; }
  const canHelp = sc.help || sc.try, late = D.t > STUCK && !!sc.done;
  const alt = sc.try ? (D.helped < 1 && sc.hint ? ['Aide-moi', aid] : D.helped < 2 ? ['Montre-moi', aid] : null) : late ? ['Montre-moi', showIt] : canHelp ? ['Aide-moi', aid] : null;
  guideSay({ text: say(sc.text), clue: !!sc.clue, aid: sc.try && D.helped ? sc.hint || '' : '', btn: sc.btn || '', fn: sc.btn ? press : null, alt: alt ? alt[0] : '', altFn: alt && alt[1] });
}
/* « Montre-moi » : proposé à qui reste bloqué sur un geste, le jeu le fait pour lui */
function showIt() { const sc = scene(); SFX.click(); if (sc.help && MARKS.red === null) point(sc); if (sc.show) sc.show(); else walkTo(...toWorld(sc.goal || sc.ring)); }
/* « Aide-moi » : dans un essai, l'indice et son tracé, puis le rond jaune ; ailleurs, les deux lignes et la main */
const point = sc => { const [a, b] = sc.goal; Object.assign(MARKS, { red: sc.only === 1 ? null : a, blue: sc.only === 0 ? null : b, ring: [a, b] }); guideHand('tap', toWorld([a, b])); };
function aid() {
  const sc = scene(); SFX.click(); guideNote(''); if (!sc.try) { point(sc); return; }
  DEPART.helped = sc.hint ? DEPART.helped + 1 : 2; if (sc.aide) draw([...(sc.prims || []), ...sc.aide]); if (DEPART.helped >= 2) point(sc);
}

function win() {
  const sc = scene(); DEPART.won = true; guideNote(''); guideHand(null); clearMarks(); MARKS.me = !!sc.me; SFX.ok(); burstConfetti(W.player.x, W.player.y);
  if (sc.try) { if (sc.aide) draw([...(sc.prims || []), ...sc.aide]); const m = herePt(), side = m[0] > mid() ? -0.55 : 0.55; putCat(m[0] + side, m[1] + 0.2, side > 0 ? Math.PI : 0); DEPART.cat.hop = 1.2; }   /* trouvé : le chat sort de sa cachette */
  if (sc.won) sc.won(); faces(); if (sc.act) MARKS.faces = false;
  speak();
}
function press() {
  const sc = scene(); SFX.click(); SFX.ensure();
  if (!DEPART.won && sc.act) { sc.act(); win(); return; }
  if (sc.try) showCat(false);
  DEPART.i++; if (DEPART.i >= DEPART.list.length) { DEPART.end(false); return; }
  enterScene();
}

/* On quitte l'île : par un autre mode, par « Passer », ou parce que c'est fini */
export function leaveDepart() {
  if (!DEPART.on) return;
  DEPART.on = S.plain = false; S.showLabels = true; S.proof = null; guideNote(''); guideHide(); showCat(false); document.body.classList.remove('depart'); $('guideZoom').classList.remove('show'); tools(null); setSimple(wantsSimple());
}
export function skipDepart() { SFX.click(); DEPART.end(true); }

/* Toucher l'île : le détective y va. Près du point demandé, il se pose pile dessus (sauf dans un essai : c'est à lui de viser) ; sinon, sur le croisement le plus proche : il est toujours sur des nombres entiers. */
export function departTap(x, y) {
  const sc = scene(); if (!sc.walk || DEPART.won) return;
  const g = !sc.try && (sc.goal || sc.ring), w = g && toWorld(g), { math, land } = W.C;
  if (w && Math.hypot(x - w[0], y - w[1]) < 0.75) [x, y] = w; else [x, y] = toWorld(toMath(x, y).map(c => clamp(Math.round(c), land[0] - math.ox, land[1] - math.ox)));
  walkTo(x, y); SFX.click();
}

/* un essai : arrivé quelque part, c'est juste, ou l'on dit quelle coordonnée revoir */
function tickTry(sc) {
  if (!stopped()) { DEPART.moved = true; return; }
  if (!DEPART.moved) return; DEPART.moved = false;
  if (right(sc)) { win(); return; }
  SFX.warn(); DEPART.errs++; const miss = sc.only === undefined && explainMiss({ at: sc.goal }, herePt());
  guideNote(miss && miss.kind !== 'loin' ? miss.text : 'Pas encore. Essaie autre part !', 'warn', miss ? miss.axis : '');
  if (DEPART.errs >= 2 && DEPART.helped < 1) { DEPART.helped = 1; if (sc.aide) draw([...(sc.prims || []), ...sc.aide]); }
}

export function tickDepart(dt) {
  if (!DEPART.on) return;
  const sc = scene(), h = W.C.house; tickCat(dt); tickLook(dt, sc); DEPART.t += dt; tickNote(dt);
  for (const i of sc.grow || []) W.axes[i].k = Math.min(1, W.axes[i].k + dt / 1.1);
  if (h.rise && h.grow < 1) h.grow = Math.min(1, h.grow + dt / 0.9);
  if (!DEPART.won && !DEPART.move) { if (sc.try) tickTry(sc); else if (sc.done) { DEPART.ok = sc.done() ? DEPART.ok + dt : 0; if (DEPART.ok > (sc.hold || 0.15)) win(); } }
  if (DEPART.on && scene() === sc) speak();
}
