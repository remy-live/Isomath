/* La Clairière (cities/clairiere.js) : l'île presque vide où l'on apprend. On y joue une suite de scènes, sans menu ni fiche : le départ d'un nouveau joueur (game/depart.js)
   et les leçons, une par notion (game/lecons.js). Une seule chose à la fois : une phrase en bas, et la vue que tient le jeu.
   Une scène :
     text (la phrase), clue (elle se lit ligne par ligne) ; prims (ce qui est dessiné sur l'île : les tracés de S.proof), red, blue, ring (les lignes et le rond jaune) ;
     btn : un bouton la termine ; act : ce que fait ce bouton, avant bravo ; ou bien goal, done() (réussie ?), et bravo (la phrase d'après, avec « Continuer ») ;
     faire() : un essai, tiré au hasard à chaque fois (ce qu'il contient : game/lecons.js) — il se joue comme une scène, mais le point n'est jamais montré ; voir « les essais », plus bas ;
     walk : on peut marcher ; turn, zoom, plan : la vue se laisse tourner, grossir, passer en plan ; me : l'étiquette du détective ; grow : les axes qui poussent (W.axes) ; grid : le quadrillage apparaît ;
     hand (le geste montré), show() (le jeu le fait pour lui), enter(), won(). */
import { $ } from '../core/dom.js';
import { angDiff, BASE_SCALE, clamp, fmtCoord } from '../core/util.js';
import { SFX } from './audio.js';
import { resetBulle } from './bulle.js';
import { toMath, toWorld } from './coords.js';
import { explainMiss, EXPRESS } from './express.js';
import { burstConfetti, walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { deuxTemps } from './mouvement.js';
import { S } from './state.js';
import { emote, W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { clearDraft } from '../ui/draft.js';
import { guideHand, guideHide, guideNote, guideRoom, guideSay, tickNote } from '../ui/guide.js';
import { setPov } from '../ui/input.js';

/* list : les scènes ; sc : celle qu'on joue ; end : la fin.
   Dans un essai — helped : 0 rien, 1 l'indice, 2 l'exemple ; moved : le détective a marché depuis sa dernière réponse ; errs : ses erreurs ; show : ce qu'on regarde (« exemple » ou « solution »), ex : l'essai qu'on y voit résolu ;
   redo : combien de fois on l'a refait avec d'autres nombres ; missed : un essai n'a pas été réussi seul, la leçon est à revoir */
export const DEPART = { on: false, list: [], sc: null, i: 0, end: null, won: false, t: 0, ok: 0, helped: 0, moved: false, parti: false, errs: 0, show: null, ex: null, redo: 0, missed: false, cat: null, run: null, view: null, move: null };
const FLAT = Math.PI / 2 - 0.001, STUCK = 14;   /* STUCK : secondes avant de proposer de montrer */
const TROP = 3, REDO = 2;   /* TROP : à partir de tant d'erreurs, trouver ne prouve rien ; REDO : combien de fois on refait un essai, avec d'autres nombres */
const scene = () => DEPART.sc, say = v => (typeof v === 'function' ? v() : v);

/* ---------- la vue ---------- */
/* le grossissement qui montre les n carreaux de large de la scène dans la place libre ; et, quand la petite carte serait devant, de combien se décaler pour l'éviter (en carreaux) */
const fit = n => {
  const r = guideRoom(), k = (w, h) => clamp(Math.min(w - 8, h) / (BASE_SCALE * n), 0.7, 2.2), zoom = k(r.w, r.h), b = $('miniMap').getBoundingClientRect(); if (!b.width || r.w / 2 - BASE_SCALE * zoom * n / 2 > b.right) return { zoom, dx: 0, dy: 0 };
  const under = k(r.w, r.h - b.bottom + 24), beside = k(r.w - b.right, r.h), z = Math.max(under, beside), u = 2 * BASE_SCALE * z; return { zoom: z, dx: beside > under ? b.right / u : 0, dy: beside > under ? 0 : (b.bottom - 24) / u };   /* l'île passe dessous, ou à côté : là où elle est la plus grande */
};
const mid = () => (W.C.land[0] + W.C.land[1]) / 2 - W.C.math.ox;   /* le milieu de l'île, dans son repère : 3, ou 0 quand l'origine est au centre */
const VIEWS = {
  ile: () => ({ yaw: 0, pitch: FLAT, zoom: fit(11.4).zoom, x: mid() - 0.2, y: mid() - 0.2 }),
  dessus: () => { const f = fit(8.6); return { yaw: 0, pitch: FLAT, zoom: f.zoom, x: mid() - 0.25 - f.dx, y: mid() - 0.3 + f.dy }; },
  loupe: () => ({ yaw: 0, pitch: FLAT, zoom: 4, x: 3, y: 4.8 }),
  relief: () => ({ yaw: 0.7, pitch: 0.82, zoom: fit(9).zoom, x: mid(), y: mid() }),
  chat: () => { const k = DEPART.cat, [x, y] = toMath(k.x, k.y); return { yaw: S.tYaw, pitch: S.tPitch, zoom: fit(6).zoom, x, y }; }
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

/* ---------- jouer ---------- */
/* list : les scènes ; place : le côté de l'île ; axes : ce qu'on voit déjà de chaque axe (0 ou 1) ; end() : quand c'est fini, ou passé (end(true)) */
export function playScenes(list, { place = 'clairiere', axes = 1, grid = true, end }) {
  $('homeModal').classList.remove('show'); document.body.classList.add('started', 'guided', 'depart');
  EXPRESS.mode = 'depart'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null; S.plain = true; setPov(false); loadCity(place, { quiet: true, snap: true });
  W.C.decoys = []; S.showLabels = false; S.showGrid = grid; W.axes.forEach((a, i) => { a.k = Array.isArray(axes) ? axes[i] || 0 : axes; });   /* rien que ce dont on parle */
  Object.assign(DEPART, { on: true, list, end, i: 0, redo: 0, missed: false, cat: null, run: null }); S.yaw = S.tYaw = 0; S.pitch = S.tPitch = FLAT; guideNote('');
  enterScene(); DEPART.move = null;
}

function enterScene() {
  const def = DEPART.list[DEPART.i], sc = DEPART.sc = def.faire ? { ...def, ...tirer(def.faire, DEPART.sc) } : def;
  Object.assign(DEPART, { won: false, ok: 0, t: 0, helped: 0, errs: 0, moved: false, show: null, parti: false }); clearMarks(); W.player.path = null;
  Object.assign(MARKS, { red: sc.red ?? null, blue: sc.blue ?? null, ring: sc.ring || (sc.help || sc.faire ? null : sc.goal) || null, me: !!sc.me });
  if (sc.grid) S.showGrid = true; if (sc.faire) { clearDraft(); sketch(); } else draw(sc.prims); if (sc.enter) sc.enter();
  $('miniMap').hidden = !sc.faire;   /* la petite carte où l'on dessine (ui/draft.js) : seulement quand il y a un point à trouver */
  if (sc.view) lookAt(sc.view, sc.dur); faces(); tools(sc); showHand(); speak();
}
const draw = prims => { S.proof = prims ? { prims, t: 0 } : null; };
/* les boutons de la vue dont la scène se sert */
function tools(sc) { $('guideZoom').classList.toggle('show', !!(sc && (sc.zoom || sc.plan))); for (const id of ['btnZoomIn', 'btnZoomOut']) $(id).hidden = !!sc && !sc.zoom; $('btnPlan').hidden = !!sc && !sc.plan; }
function showHand() { const sc = scene(), p = sc.goal || sc.ring; if (sc.hand === 'plan') guideHand('tap', $('btnPlan')); else guideHand(sc.hand || null, sc.hand === 'tap' ? toWorld(p) : null); }

/* ---------- les essais ---------- */
/* Le point n'est jamais donné. On s'aide en trois temps : l'indice (la méthode, et ce que dit l'énoncé, dessiné) ; un exemple, avec d'autres nombres ; et, si vraiment l'on ne trouve pas, la solution.
   Trouver après la solution, ou après trop d'erreurs, ne prouve rien : on refait alors l'essai avec d'autres nombres. Au bout de REDO fois, la leçon s'arrête là, et sera à revoir. */
const misses = (e, p) => (e.only === undefined ? Math.hypot(p[0] - e.goal[0], p[1] - e.goal[1]) : Math.abs(p[e.only] - e.goal[e.only]));   /* à combien du but */
const plain = e => (e.v === undefined ? e : { ...e, goal: [e.v, 0], only: 0 });   /* un nombre à trouver : un essai sur la seule abscisse */
/* tirer un essai : pas celui d'avant (old), et un but où le détective n'est pas déjà */
function tirer(faire, old) {
  const here = herePt(); let e;
  for (let i = 0; i < 300; i++) { e = plain(faire()); if (misses(e, here) > 0.7 && !(old && old.goal && (e.text === old.text || (e.only === old.only && misses(e, old.goal) < 0.1)))) break; }
  return e;
}
/* les tracés d'un essai : ce que dit l'énoncé, puis de quoi s'aider, puis la solution */
const dessin = (e, all) => { const goal = [e.goal[0], e.only === 0 ? 0 : e.goal[1]]; return [...(e.data || []), ...(e.aide || []), ...(all ? [...(e.sol || []), ['pt', goal, e.only === undefined ? `(${goal.map(fmtCoord).join(' ; ')})` : fmtCoord(goal[e.only])]] : [])]; };
function sketch() { const sc = scene(); draw(aller(sc) ? null : DEPART.helped ? dessin(sc) : sc.dessin || deuxTemps(sc.text) ? sc.data : null); }
const rate = () => DEPART.errs >= TROP || DEPART.show === 'solution' || DEPART.helped > 2;   /* il n'a pas trouvé seul */
/* « Pars du point… » : tant qu'il n'est pas au départ, on ne demande que d'y aller (game/mouvement.js) */
const aller = sc => (DEPART.parti ? null : deuxTemps(sc.text));
function versLeDepart(sc, T) {
  if (!stopped()) { DEPART.moved = true; return; }
  if (misses({ goal: T.depart }, herePt()) < 0.3) { Object.assign(DEPART, { parti: true, moved: false }); guideNote(''); clearMarks(); MARKS.me = true; SFX.ok(); emote(W.player, 'yes'); sketch(); return; }
  if (!DEPART.moved) return; DEPART.moved = false; const m = explainMiss({ at: T.depart }, herePt()); SFX.warn(); guideNote(m && m.kind !== 'loin' ? m.text : 'Ce n\'est pas encore le départ.', 'warn', m ? m.axis : '');
}
/* « Aide-moi », « Un exemple », « Voir la réponse » */
function aid() {
  const sc = scene(); SFX.click(); guideNote('');
  if (!sc.faire) { point(sc); return; }
  DEPART.helped++; if (DEPART.helped === 1) { sketch(); return; }
  look(DEPART.helped === 2 ? 'exemple' : 'solution');
}
function look(kind) {
  const sc = scene(), e = DEPART.ex = kind === 'solution' ? sc : tirer(sc.faire, sc); DEPART.show = kind; guideNote(''); MARKS.me = false; W.player.path = null; draw(dessin(e, true)); MARKS.ring = [e.goal[0], e.only === 0 ? 0 : e.goal[1]];
}
/* on a regardé : retour à son essai après l'exemple ; après la solution, un autre essai */
function looked() {
  SFX.click(); if (DEPART.show === 'solution') { next(); return; }
  Object.assign(DEPART, { show: null, helped: Math.max(2, DEPART.helped), moved: false }); MARKS.ring = null; MARKS.me = true; sketch();
}
/* arrivé quelque part : c'est juste, ou l'on dit quelle coordonnée revoir ; puis l'indice ; puis un exemple */
function tickTry(sc) {
  const T = aller(sc); if (T) { versLeDepart(sc, T); return; }
  if (!stopped()) { DEPART.moved = true; return; }
  if (!DEPART.moved) return; DEPART.moved = false;
  if (misses(sc, herePt()) < 0.3) { win(); return; }
  SFX.warn(); const n = ++DEPART.errs, miss = sc.only === undefined && explainMiss({ at: sc.goal }, herePt());
  if (n === TROP && DEPART.helped < 2) { DEPART.helped = 2; look('exemple'); return; }
  if (n >= 2 && DEPART.helped < 1) { DEPART.helped = 1; sketch(); }
  guideNote(n >= 2 && sc.rappel ? sc.rappel : miss && miss.kind !== 'loin' ? miss.text : 'Pas encore. Essaie autre part !', 'warn', n < 2 && miss ? miss.axis : '');
}
/* l'essai, vu du brouillon : l'énoncé, et l'indice ; « Indice » y fait la même chose que « Aide-moi » */
export const tryCard = () => { const sc = scene(); const T = deuxTemps(sc.text), va = aller(sc); return { title: 'À toi de jouer', clue: va ? va.aller : T ? T.suite : sc.text, hint: va ? '' : `💡 ${sc.hint}`, shown: DEPART.helped > 0, can: !va && !DEPART.helped }; };
export const tryHint = () => { if (!DEPART.helped && !aller(scene())) aid(); };

/* la bulle, pendant un essai */
function speakTry(sc) {
  const D = DEPART, tries = D.list.filter(q => q.faire), dots = [tries.indexOf(D.list[D.i]), tries.length];
  if (D.show) { guideSay({ tale: D.show === 'exemple' ? 'Un exemple, avec d\'autres nombres :' : 'Voici comment on trouve :', text: D.ex.text, clue: true, aid: D.ex.why, btn: D.show === 'exemple' ? 'À moi !' : 'J\'ai compris', fn: looked, dots }); return; }
  const T = deuxTemps(sc.text); if (T && !D.parti) { guideSay({ tale: D.redo ? 'Encore une fois, avec d\'autres nombres :' : '', text: T.aller, clue: true, alt: MARKS.red === null ? 'Aide-moi' : '', altFn: () => { SFX.click(); point({ goal: T.depart }); }, dots }); return; }
  guideSay({ tale: T && !D.helped ? 'Te voilà au départ. Maintenant, bouge !' : D.redo ? 'Encore une fois, avec d\'autres nombres :' : dots[0] ? '' : 'Tu peux dessiner sur la petite carte.', text: T ? T.suite : sc.text, clue: true, aid: D.helped ? sc.hint : '', alt: ['Aide-moi', 'Un exemple', 'Voir la réponse'][D.helped] || '', altFn: aid, dots });
}

/* ce que dit la bulle, à chaque image */
function speak() {
  const sc = scene(), D = DEPART;
  if (D.won) { guideSay({ text: sc.faire ? `Oui ! ${sc.why}` : say(sc.bravo), btn: 'Continuer', fn: press, ok: true }); return; }
  if (sc.faire) { speakTry(sc); return; }
  const late = D.t > STUCK && !!sc.done, alt = late ? ['Montre-moi', showIt] : sc.help ? ['Aide-moi', aid] : null;
  guideSay({ text: say(sc.text), clue: !!sc.clue, btn: sc.btn || '', fn: sc.btn ? press : null, alt: alt ? alt[0] : '', altFn: alt && alt[1] });
}
/* « Montre-moi » : proposé à qui reste bloqué sur un geste, le jeu le fait pour lui */
function showIt() { const sc = scene(); SFX.click(); if (sc.help && MARKS.red === null) point(sc); if (sc.show) sc.show(); else walkTo(...toWorld(sc.goal || sc.ring)); }
/* « Aide-moi », hors des essais : les deux lignes, le rond jaune et la main */
const point = sc => { const [a, b] = sc.goal; Object.assign(MARKS, { red: a, blue: b, ring: [a, b] }); guideHand('tap', toWorld([a, b])); };

function win() {
  const sc = scene(); DEPART.won = true; guideNote(''); guideHand(null); clearMarks(); MARKS.me = !!sc.me; SFX.ok(); burstConfetti(W.player.x, W.player.y);
  if (sc.faire) { draw(dessin(sc, true)); const m = herePt(), side = m[0] > mid() ? -0.95 : 0.95; putCat(m[0] + side, m[1] + 0.2, side > 0 ? Math.PI : 0); DEPART.cat.hop = 1.2; }   /* trouvé : le chat sort de sa cachette */
  if (sc.won) sc.won(); faces(); if (sc.act) MARKS.faces = false;
  speak();
}
function press() {
  const sc = scene(); SFX.click(); SFX.ensure();
  if (!DEPART.won && sc.act) { sc.act(); win(); return; }
  next();
}
/* la scène suivante ; ou le même essai, avec d'autres nombres ; ou la fin de la leçon, quand un essai n'a jamais été réussi seul */
function next() {
  const D = DEPART, sc = scene(); if (sc.faire) showCat(false);
  if (sc.faire && rate()) { if (D.redo < REDO) D.redo++; else { D.missed = true; D.redo = 0; D.i = D.list.length - 1; } } else { D.redo = 0; D.i++; }
  if (D.i >= D.list.length) { D.end(false); return; }
  enterScene();
}

/* On quitte l'île : par un autre mode, par « Passer », ou parce que c'est fini */
export function leaveDepart() {
  if (!DEPART.on) return;
  DEPART.on = S.plain = false; S.showLabels = true; S.proof = null; guideNote(''); guideHide(); showCat(false); document.body.classList.remove('depart'); $('guideZoom').classList.remove('show'); tools(null); resetBulle();
}
export function skipDepart() { SFX.click(); DEPART.end(true); }

/* Toucher l'île : le détective y va. Près du point demandé, il se pose pile dessus (sauf dans un essai : c'est à lui de viser) ; sinon, sur le croisement le plus proche : il est toujours sur des nombres entiers. */
export function departTap(x, y) {
  const sc = scene(); if (!sc.walk || DEPART.won || DEPART.show) return;
  const g = !sc.faire && (sc.goal || sc.ring), w = g && toWorld(g), { math, land } = W.C;
  if (w && Math.hypot(x - w[0], y - w[1]) < 0.75) [x, y] = w; else [x, y] = toWorld(toMath(x, y).map(c => clamp(Math.round(c), land[0] - math.ox, land[1] - math.ox)));
  walkTo(x, y); SFX.click();
}

export function tickDepart(dt) {
  if (!DEPART.on) return;
  const sc = scene(), h = W.C.house; tickCat(dt); tickLook(dt, sc); DEPART.t += dt; tickNote(dt);
  for (const i of sc.grow || []) W.axes[i].k = Math.min(1, W.axes[i].k + dt / 1.1);
  if (h.rise && h.grow < 1) h.grow = Math.min(1, h.grow + dt / 0.9);
  if (!DEPART.won && !DEPART.move && !DEPART.show) { if (sc.faire) tickTry(sc); else if (sc.done) { DEPART.ok = sc.done() ? DEPART.ok + dt : 0; if (DEPART.ok > (sc.hold || 0.15)) win(); } }
  if (DEPART.on && scene() === sc) speak();
}
