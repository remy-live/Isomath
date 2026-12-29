/* La bulle : une phrase en bas, « Aide-moi », et un gros bouton. C'est l'interface de tout le jeu, dans tous les modes.
   À chaque image, goal() (game/objectif.js) dit ce qu'il y a à faire, et la bulle le montre (ui/guide.js).
   L'aide vient en deux temps : un indice, puis l'accompagnement. Quand le point est écrit dans l'énoncé, on suit la ligne rouge, puis la bleue ; quand il faut le trouver, le jeu ne le donne pas :
   il fait chercher, une coordonnée à la fois (game/cherche.js). Si l'on cherche longtemps ou qu'on se trompe deux fois, c'est le jeu qui la propose.
   Rien n'arrive d'un coup : la vie de la ville (C.life, lu au chargement) et les outils s'ajoutent un par un, annoncés par une phrase (NEWS). Zone de debug ouverte, tout est là d'emblée (seeAll). */
import { CITY_ORDER } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { SFX } from './audio.js';
import { donnees, FIND, finding, findView, forgetFind } from './cherche.js';
import { toMath, toWorld } from './coords.js';
import { courseLine } from './course.js';
import { DELIV, releaseDelivery, spotsAt } from './delivery.js';
import { ASC, enterLift, floorName, inLift, liftLevel, liftSpot, liftWorks } from './etages.js';
import { explainMiss, EXPRESS, expressHint } from './express.js';
import { GAD, puzzleLine, unread } from './gadgets.js';
import { GOLF } from './golf.js';
import { HUNT, huntLine } from './hunt.js';
import { DEPART } from './ile.js';
import { curStep, doAction, findInteract, posterNote, tableCell } from './investigation.js';
import { LECONS, lessonDone, lessonFor, lessonForget, lessonToReview, notionsOf, startLesson } from './lecons.js';
import { atMaison } from './maison.js';
import { auDepart, PARTI } from './mouvement.js';
import { NAV } from './nav.js';
import { goal, stepKey } from './objectif.js';
import { clearRuler, rulerText, toggleRuler } from './regle.js';
import { povReserve } from './reward.js';
import { hasItem } from './sacoche.js';
import { prog, SAVE, saveGame, stepDone } from './save.js';
import { SIDE, sideLineText } from './sidequests.js';
import { S, seeAll } from './state.js';
import { TABLE } from './tabletop.js';
import { visiting } from './visit.js';
import { emote, W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { guideHide, guideNote, guideNoting, guideSay, tickNote } from '../ui/guide.js';
import { cueFloor } from '../ui/lift-panel.js';
import { PLACING } from '../ui/maison-panel.js';

/* help : 0 rien, 1 l'indice, 2 l'accompagnement ; offer : le jeu propose son aide ; from : d'où l'on est parti (« Fouiller » n'apparaît qu'après avoir marché) ;
   step, led : l'étape, et si l'on s'est déjà fait accompagner dans son premier temps (une livraison en a deux : game/objectif.js) ;
   tale : { key, text }, la réplique qu'on vient d'entendre, en petit au-dessus de l'indice suivant */
export const BULLE = { key: '', t: 0, help: 0, offer: false, from: [0, 0], way: null, told: '', tale: null, step: '', led: false, aller: false };
/* s'est-il fait accompagner jusqu'au point, sans le trouver lui-même ? (une étoile de moins) */
export const ledThere = () => BULLE.led || (BULLE.help === 2 && (!FIND.todo.length || FIND.seen));
const SLOW = 45;   /* secondes de recherche avant de proposer de l'aide */

/* tout reprendre à zéro : on revient d'une leçon ou du départ */
export function resetBulle() { BULLE.key = BULLE.step = ''; clearMarks(); MARKS.me = false; }

/* Ce qui vit autour de l'enquête, selon le rang de la ville : 0 rien d'autre que l'enquête ; 3 les questions des passants et la chasse de fête ; 4 les services ; 5 les curiosités ; 99 tout, d'emblée (debug) */
export const lifeOf = id => (EXPRESS.mode === 'depart' ? 0 : seeAll() ? 99 : EXPRESS.mode === 'story' ? CITY_ORDER.indexOf(id) : 0);

/* ---------- les nouveautés : chacune s'annonce une seule fois ---------- */
/* tool : le bouton de l'outil dont l'étape se sert ; when : ce qui la rend vraie ; always : dans tous les modes, pas seulement dans la grande enquête */
const NEWS = [
  { id: 'regle', tool: 'btnRuler', name: 'La règle', text: 'Nouvel outil : la règle ! Touche deux points, elle te donne la distance.' },
  { id: 'brouillon', tool: 'btnDraft', name: 'Dessiner', when: () => { const st = curStep(); return !!st && notionsOf(st).length > 0; }, text: 'Nouvel outil : la petite carte, en haut à gauche. Touche-la pour dessiner : des points, des traits, des cercles.' },
  { id: 'calculatrice', tool: 'btnCalc', name: 'La calculatrice', text: 'Nouvel outil : la calculatrice ! Elle fait les calculs trop longs.' },
  { id: 'etage', when: () => { const st = curStep(); return !!W.floors && !!st && floorOf(st) !== W.floor; }, text: 'Nouvel indice : l\'étage ! Entre dans l\'ascenseur, et choisis. L\'étage 0, c\'est le hall ; dessous, ce sont −1 et −2.' },
  { id: 'pas', always: true, when: () => povReserve().sec > 0 && (EXPRESS.mode !== 'story' || CITY_ORDER.indexOf(W.id) >= 2), text: 'Trois étoiles : tu gagnes une nouvelle vue ! Touche l\'œil, et tu marches dans les pas du détective.' },
  { id: 'passants', when: () => W.walkers.some(w => w.quiz), text: 'Des passants ont un « ? ». Touche-les : une bonne réponse rapporte une pièce.' },
  { id: 'services', when: () => SIDE.givers.some(g => !g.done), text: 'Un habitant qui te fait signe a besoin d\'aide. À toi de voir !' },
  { id: 'chasse', when: () => HUNT.items.some(q => !q.found), text: 'C\'est la fête ! Des objets dorés sont cachés dans la ville : ramasse-les.' }
];
const seen = () => SAVE.seen || (SAVE.seen = []);
const tell = n => { seen().push(n.id); BULLE.told = W.id; saveGame(); SFX.click(); };
function news(tool) {
  if (seeAll()) return false;
  const fresh = NEWS.find(n => !seen().includes(n.id) && ((n.tool && tool === n.id) || (n.when && (n.always || EXPRESS.mode === 'story') && BULLE.told !== W.id && n.when())));   /* une nouveauté de la ville à la fois ; un outil, dès que l'étape s'en sert */
  if (!fresh) return false;
  guideSay({ text: fresh.text, btn: 'Continuer', fn: () => tell(fresh), ok: true }); return true;
}

/* Ce qu'on vient d'apprendre à l'étape en cours se lit dans la bulle, avec l'indice de l'étape suivante (next), jusqu'à ce que le détective s'en aille (game/investigation.js) */
export function tellTale(text, next) { BULLE.tale = { key: stepKey(W.id, next), text }; }
function tale(g) {
  const t = BULLE.tale; if (!t || t.key !== (g.depart ? g.step : g.key)) return g.depart && Math.hypot(W.player.x - BULLE.from[0], W.player.y - BULLE.from[1]) < 0.4 ? 'Te voilà au départ. Maintenant, bouge !' : '';
  if (BULLE.help || Math.hypot(W.player.x - BULLE.from[0], W.player.y - BULLE.from[1]) > 1.2) { BULLE.tale = null; return ''; }
  return t.text;
}

/* une étape qui demande une notion jamais vue : on propose d'abord de s'y entraîner ; une notion mal comprise à une autre étape : on propose de la revoir (game/lecons.js) */
function lesson(g) {
  if (EXPRESS.mode !== 'story' || !g.st || seeAll()) return false;
  const neuf = lessonFor(g.st), id = neuf || lessonToReview(g.step); if (!id) return false;
  guideSay({ text: neuf ? `À savoir d'abord : ${LECONS[id].name}.\nOn s'entraîne ?` : `On revoit ça ensemble : ${LECONS[id].name} ?`, tale: tale(g), btn: 'D\'accord', fn: () => { SFX.click(); startLesson(id, { key: g.step }); },
    alt: neuf ? 'Je sais déjà' : 'Non merci', altFn: () => { SFX.click(); lessonForget(id); lessonDone(id); }, dots: g.dots });
  return true;
}

/* ---------- le chemin ---------- */
/* l'étage où aller pour cette étape (game/etages.js) */
const floorOf = st => (st.deliver && !(DELIV.carried && DELIV.carried.good) ? spotsAt(st).floor : st.floor) ?? 0;
/* les points où aller pour cette étape, l'un après l'autre : le papier et le message codé, l'animal à ramener, puis le point de l'énigme */
function wayOf(st) {
  if (st.deliver) return DELIV.carried && DELIV.carried.good ? st.at || st.deliver.to.at : st.deliver.spots[0];
  if (st.code) { const c = st.code, k = 'p:' + c.kind; if (c.paper && !hasItem(k)) return c.paper.at; if (!hasItem('n:' + prog(W.id).step)) return c.sign.at; }
  return st.at || null;
}
const num = v => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−');
const reach = p => { const [x, y] = toWorld(p), P = W.player; return NAV.free(x, y) && !!NAV.path(P.x, P.y, x, y); };

/* Accompagner : d'abord l'abscisse, puis l'ordonnée. Quand on ne peut pas longer le quadrillage (une salle, une rivière), les deux lignes d'un coup. */
function lead(st, cat) {
  if (cat) { MARKS.ring = cat; const p = tableCell(), here = p && p[0] === cat[0] && p[1] === cat[1]; return here ? 'C\'est cette case !' : `La case (${cat[0]} ; ${cat[1]}) : suis la flèche jaune.`; }
  const r = unread(); if (r) { Object.assign(MARKS, { red: null, blue: null, ring: toMath(r.x, r.y) }); return 'Suis la flèche jaune, et lis le graphique.'; }
  const f = floorOf(st);
  if (W.floors && f !== W.floor) {   /* d'abord le bon étage */
    if (inLift()) { clearMarks(); cueFloor(f); return `Appuie sur ${num(f)}.`; }
    Object.assign(MARKS, { red: null, blue: null, ring: liftSpot() }); return 'D\'abord l\'étage : va dans l\'ascenseur.';
  }
  const g = wayOf(st); if (W.C.coords === false) { MARKS.ring = g; return 'Suis la flèche jaune.'; }   /* un lieu où l'on ne se repère pas avec les axes */
  const m = toMath(W.player.x, W.player.y), [a, b] = g, k = [W.floor, ...g].join(), okX = Math.abs(m[0] - a) < 0.35, okY = Math.abs(m[1] - b) < 0.35;
  if (!BULLE.way || BULLE.way.k !== k) { const mid = [a, Math.round(m[1])]; BULLE.way = { k, mid: !okX && !okY && reach(mid) ? mid : null }; }   /* calculé une fois par point : chercher un chemin est long */
  if (BULLE.way.mid && !okX) { Object.assign(MARKS, { red: a, blue: null, ring: BULLE.way.mid }); return `D'abord, va jusqu'au ${num(a)} rouge.`; }
  Object.assign(MARKS, { red: a, blue: b, ring: g });
  if (okX && okY) return 'Tu y es !';
  return okX ? `Puis va jusqu'au ${num(b)} bleu.` : okY ? `Va jusqu'au ${num(a)} rouge.` : `C'est là où le ${num(a)} rouge croise le ${num(b)} bleu.`;
}

/* le point est à trouver, et il ne l'est pas encore : on cherche ensemble */
const seeking = (g, st) => !!st && !g.way && W.C.coords !== false && !unread() && !!wayOf(st) && finding(g.step, g.text, wayOf(st), W.floors && floorOf(st) !== W.floor ? floorOf(st) : null);

/* demander de l'aide : 1 l'indice (dans une affaire, il compte et se dessine : expressHint ; ailleurs, on dessine ce que dit l'énoncé), 2 l'accompagnement */
function ask(g, level) {
  SFX.click(); Object.assign(BULLE, { offer: false, t: 0, help: level }); guideNote(''); if (level !== 1) return;
  if (EXPRESS.running) expressHint(); if (g.st && W.C.coords !== false) S.proof ||= donnees(g.text);
}
/* l'indice, demandé d'ailleurs : la touche H, le brouillon */
export function askHint() { const g = goal(); if (g.hint && !BULLE.help) ask(g, 1); }
export const hintShown = () => BULLE.help > 0;
/* deux erreurs de suite : le jeu propose son aide */
export function offerHelp(errs) { if (errs && errs % 2 === 0) BULLE.offer = true; }

/* ---------- le gros bouton ---------- */
/* Il ne montre que ce qui fait avancer l'étape, ou ce que le joueur a sous la main et veut ouvrir (un cadeau, une poubelle : game/fouille.js). Le reste (regarder un objet, actionner une manipulation, répondre à un passant…) est un petit bouton. */
const FORWARD = new Set(['box', 'give', 'adv', 'sidePick', 'sideGive']);
const forward = (it, st, step) => FORWARD.has(it.kind) || (it.kind === 'take' && (BULLE.help === 2 ? it.item.good : !DELIV.carried)) || (it.kind === 'look' && !!posterNote(it.o)) || (it.kind === 'gadget' && it.o === unread())
  || (it.kind === 'code' && it.o.step === step && !(it.o.sign && hasItem('n:' + step))) || (it.kind === 'npc' && !!st.who && it.o.step > step && !stepDone(prog(W.id), it.o.step) && BULLE.help < 2);   /* un inconnu, quand l'étape cherche un témoin : c'est peut-être lui */
/* Quand le jeu n'attend pas un point (une affaire à question, l'aventure…), ce qui n'est là que pour l'ambiance n'est qu'un petit bouton. */
const AMBIENT = new Set(['walker', 'npc', 'giver', 'gadget', 'look', 'pick']);
const useful = it => !it.leave && (atMaison() || visiting() || !AMBIENT.has(it.kind) || (it.kind === 'look' && !!posterNote(it.o)) || (it.kind === 'pick' && BULLE.help === 2));   /* leave : la porte de sortie */
const bare = label => label.replace(/^[^\p{L}«]+/u, '');
/* le petit bouton de ce qui est à portée ; un objet à regarder, ou quelqu'un qui n'a rien de plus à dire : on peut le toucher, mais le jeu ne le propose pas */
function chip(it) {
  const p = prog(W.id), mute = (it.kind === 'npc' && stepDone(p, it.o.step)) || (it.kind === 'walker' && !(it.o.quiz && !p.asked.includes(it.o.idx))) || (it.kind === 'look' && !posterNote(it.o));
  return it.label && !mute ? [{ label: it.kind === 'npc' ? 'Parler' : bare(it.label), fn: () => doAction() }] : [];
}
function actions(g) {
  const it = findInteract(), st = g.st, P = W.player, step = prog(W.id).step, fn = () => doAction();
  if (g.aller) return { btn: !P.path && !GAD.ride && Math.hypot(P.x - BULLE.from[0], P.y - BULLE.from[1]) > 0.4 && BULLE.help < 2 ? 'C\'est ici !' : '', fn: () => ailleurs(g.aller), side: it.kind === 'solve' ? [] : chip(it) };   /* arrivé au départ, le jeu s'en aperçoit tout seul (tickBulle) : ce bouton ne sert qu'à qui se croit au bon endroit */
  if (it.kind === 'solve') return { btn: st.who ? 'Parler' : 'Fouiller', fn, side: [] };
  if (it.label && (st ? forward(it, st, step) : useful(it))) return { btn: it.kind === 'npc' ? 'Parler' : bare(it.label), fn, side: [] };
  const moved = Math.hypot(P.x - BULLE.from[0], P.y - BULLE.from[1]) > 0.4;
  return { btn: st && st.at && !st.deliver && !P.path && !GAD.ride && moved && BULLE.help < 2 && !inLift() ? (st.who ? 'C\'est ici !' : 'Fouiller') : '', fn: miss, side: chip(it) };
}
/* Se tromper ne coûte rien : le jeu dit où l'on est (sa réponse passe par la bulle), et l'on continue. */
function miss() { doAction(true); BULLE.from = [W.player.x, W.player.y]; }

/* pas encore au point de départ : on dit quelle coordonnée revoir. C'est un point donné, pas une réponse : cela ne compte pas comme une erreur. */
function ailleurs(p) { const m = explainMiss({ at: p }, toMath(W.player.x, W.player.y)); SFX.warn(); guideNote(m ? m.text : 'Ce n\'est pas encore le départ.', 'warn', m ? m.axis : null); BULLE.from = [W.player.x, W.player.y]; }
/* au départ, et il s'y tient : on donne le mouvement */
function tickDepartDe(g, dt) { PARTI.pose = auDepart(g.aller) ? PARTI.pose + dt : 0; if (PARTI.pose < 0.3) return false; Object.assign(PARTI, { key: g.key, pose: 0 }); SFX.ok(); emote(W.player, 'yes'); return true; }

const busy = () => !!S.dlg || !!TABLE.g || !!PLACING.id || GOLF.on;

export function tickBulle(dt) {
  S.aim = null;
  if (DEPART.on) return;
  if (busy()) { if (!S.dlg) { guideHide(); $('miniMap').hidden = true; } return; }
  if (ASC.ride) { guideNote(''); guideSay({ text: ASC.to > ASC.from ? 'On monte !' : 'On descend !', sub: floorName(Math.round(liftLevel())) }); return; }
  cueFloor(null); tickNote(dt); let g = goal(); if (PARTI.key && g.step !== PARTI.key) PARTI.key = ''; if (g.aller && tickDepartDe(g, dt)) g = goal(); const st = g.st;
  if (g.key !== BULLE.key) { Object.assign(BULLE, { led: BULLE.step === g.step && !BULLE.aller && ledThere(), aller: !!g.aller, step: g.step, key: g.key, t: 0, help: 0, offer: false, from: [W.player.x, W.player.y], way: null }); forgetFind(); document.body.classList.remove('seeking'); clearMarks(); if (EXPRESS.mode === 'story') S.proof = g.depart ? { prims: [['pt', g.depart, 'départ']], t: 0 } : null; }
  const target = !!st && !!st.at && W.C.coords !== false; MARKS.me = (target && S.gps) || !!g.me; MARKS.unit = st && st.at && st.at.some(c => c % 1) ? 0.5 : 1; $('miniMap').hidden = !target || (inLift() && liftWorks());   /* la petite carte où l'on dessine : quand il y a un point à trouver ; dans l'ascenseur, elle laisse la place aux boutons */
  if (S.ruler) { const r = rulerText(); guideSay({ text: g.text, clue: true, aid: r, acts: [...(S.rulerA ? [{ label: 'Effacer', fn: clearRuler }] : []), { label: 'Ranger la règle', fn: toggleRuler }], dots: g.dots }); return; }
  if (!g.carry && (lesson(g) || news(g.tool))) return;
  const canLead = !!g.way || (!!st && !!wayOf(st)); BULLE.t += dt;
  if (canLead && BULLE.t > SLOW && BULLE.help < 2) BULLE.offer = true;
  if (BULLE.offer && !guideNoting()) {
    guideSay({ text: 'Tu veux qu\'on cherche ensemble ?', btn: 'Oui', fn: () => ask(g, 2), alt: 'Non merci', altFn: () => { SFX.click(); BULLE.offer = false; BULLE.t = 0; }, dots: g.dots }); return;
  }
  const { side, ...main } = g.btn ? { btn: g.btn, fn: g.fn, side: g.free ? chip(findInteract()) : [] } : actions(g), acts = [...side, ...g.acts];
  if (g.tool) { const n = NEWS.find(q => q.id === g.tool); acts.push({ label: n.name, fn: () => $(n.tool).click() }); }
  if (DELIV.carried) acts.push({ label: 'Laisser l\'animal', fn: releaseDelivery });
  if (liftWorks() && !inLift() && st) acts.push({ label: 'Prendre l\'ascenseur', fn: enterLift });
  const led = BULLE.help === 2 && canLead, faux = g.carry && !DELIV.carried.good, seek = led && !faux && seeking(g, st); document.body.classList.toggle('seeking', seek);
  if (seek) { const { acts: more, ...look } = findView(g); guideSay({ text: g.text, clue: true, recall: g.recall, ...main, ...look, acts: [...acts, ...more], dots: g.dots }); return; }
  const aid = !led ? (BULLE.help === 1 ? g.hint : '') : faux ? 'Ce n\'est pas le bon. Laisse-le repartir, et relis l\'énoncé.' : lead(st, g.way);   /* l'énoncé reste affiché : l'indice, puis le chemin, s'écrivent dessous */
  const help = BULLE.help === 0 && g.hint ? ['Aide-moi', 1] : BULLE.help < 2 && canLead ? [BULLE.help ? 'On cherche ensemble' : 'Aide-moi', 2] : null;
  guideSay({ text: g.text, clue: !g.free, aid, tale: tale(g), recall: g.recall, ...main, alt: help ? help[0] : '', altFn: help && (() => ask(g, help[1])), acts, sub: courseLine() || sideLineText() || g.sub || puzzleLine() || huntLine(), dots: g.dots });
}
