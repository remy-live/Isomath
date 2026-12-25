/* L'interface simple : une phrase en bas, « Aide-moi », et un gros bouton. C'est celle de tout le jeu, dans tous les modes ; la fiche d'enquête,
   les barres et la manette (« Interface complète », dans le menu) restent pour qui les veut. Le choix est gardé dans la partie (SAVE.ui).
   À chaque image, goal() dit ce qu'il y a à faire (étape de la grande enquête, ou ce qu'affiche la fiche dans les autres modes), et la bulle le montre.
   L'aide vient en deux temps : un indice, puis l'accompagnement. Quand le point est écrit dans l'énoncé, on suit la ligne rouge, puis la bleue ; quand il faut le trouver, le jeu ne le donne pas :
   il fait chercher, une coordonnée à la fois (game/cherche.js). Si l'on cherche longtemps ou qu'on se trompe deux fois, c'est le jeu qui la propose.
   Rien n'arrive d'un coup : la vie de la ville (C.life, lu au chargement) et les outils s'ajoutent un par un, annoncés par une phrase (NEWS). */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { SFX } from './audio.js';
import { stepClue, stepHint } from './calc.js';
import { donnees, FIND, finding, findView, forgetFind } from './cherche.js';
import { CFG } from './config.js';
import { toMath, toWorld } from './coords.js';
import { DELIV, spotsAt } from './delivery.js';
import { ASC, floorName, inLift, liftLevel, liftSpot, liftWorks } from './etages.js';
import { catWay, EXPRESS } from './express.js';
import { unread } from './gadgets.js';
import { HUNT } from './hunt.js';
import { DEPART } from './ile.js';
import { curStep, doAction, findInteract, posterNote, tableCell } from './investigation.js';
import { LECONS, lessonDone, lessonFor, lessonForget, lessonToReview, notionsOf, startLesson } from './lecons.js';
import { loadCity } from './loader.js';
import { atMaison } from './maison.js';
import { NAV } from './nav.js';
import { askReplay, maxStars } from './reprise.js';
import { bagItems, hasItem } from './sacoche.js';
import { isDone, prog, SAVE, saveGame, starSum } from './save.js';
import { SIDE, sideLineText } from './sidequests.js';
import { S } from './state.js';
import { TABLE } from './tabletop.js';
import { visiting } from './visit.js';
import { W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { guideHide, guideNote, guideNoting, guideSay, tickNote } from '../ui/guide.js';
import { cardActs, cardView } from '../ui/hud.js';
import { cueFloor } from '../ui/lift-panel.js';
import { PLACING } from '../ui/maison-panel.js';

/* help : 0 rien, 1 l'indice, 2 l'accompagnement ; offer : le jeu propose son aide ; from : d'où l'on est parti (« Fouiller » n'apparaît qu'après avoir marché) ;
   tale : { key, text }, la réplique qu'on vient d'entendre, en petit au-dessus de l'indice suivant */
export const SIMPLE = { on: false, key: '', t: 0, errs: 0, help: 0, offer: false, from: [0, 0], way: null, told: '', tale: null };
/* s'est-il fait accompagner jusqu'au point, sans le trouver lui-même ? (une étoile de moins) */
export const ledThere = () => SIMPLE.help === 2 && (!FIND.todo.length || FIND.seen);
const SLOW = 45;   /* secondes de recherche avant de proposer de l'aide */

export const wantsSimple = () => (CFG.interface || SAVE.ui) !== 'complete';
export function setSimple(on) {
  SIMPLE.on = S.calm = on; SIMPLE.key = ''; clearMarks(); MARKS.me = false;
  document.body.classList.toggle('guided', on); document.body.classList.toggle('simple', on); if (!on) { guideHide(); $('miniMap').hidden = false; }
}
export function chooseSimple(on) { SAVE.ui = on ? 'simple' : 'complete'; saveGame(); setSimple(on); }

/* Ce qui vit autour de l'enquête, selon le rang de la ville : 0 rien d'autre que l'enquête ; 3 les questions des passants et la chasse de fête ; 4 les services ; 5 les curiosités */
export const lifeOf = id => (EXPRESS.mode === 'depart' ? 0 : !SIMPLE.on ? 99 : EXPRESS.mode === 'story' ? CITY_ORDER.indexOf(id) : 0);

/* ---------- les nouveautés : chacune s'annonce une seule fois ---------- */
const NEWS = [
  { id: 'regle', tool: 'btnRuler', name: 'La règle', text: 'Nouvel outil : la règle ! Touche deux points, elle te donne la distance.' },
  { id: 'brouillon', tool: 'btnDraft', name: 'Dessiner', when: () => { const st = curStep(); return !!st && notionsOf(st).length > 0; }, text: 'Nouvel outil : la petite carte, en haut à gauche. Touche-la pour dessiner : des points, des traits, des cercles.' },
  { id: 'calculatrice', tool: 'btnCalc', name: 'La calculatrice', text: 'Nouvel outil : la calculatrice ! Elle fait les calculs trop longs.' },
  { id: 'etage', when: () => { const st = curStep(); return !!W.floors && !!st && floorOf(st) !== W.floor; }, text: 'Nouvel indice : l\'étage ! Entre dans l\'ascenseur, et choisis. L\'étage 0, c\'est le hall ; dessous, ce sont −1 et −2.' },
  { id: 'passants', when: () => W.walkers.some(w => w.quiz), text: 'Des passants ont un « ? ». Touche-les : une bonne réponse rapporte une pièce.' },
  { id: 'services', when: () => SIDE.givers.some(g => !g.done), text: 'Un habitant qui te fait signe a besoin d\'aide. À toi de voir !' },
  { id: 'chasse', when: () => HUNT.items.some(q => !q.found), text: 'C\'est la fête ! Des objets dorés sont cachés dans la ville : ramasse-les.' }
];
const seen = () => SAVE.seen || (SAVE.seen = []);
const tell = n => { seen().push(n.id); SIMPLE.told = W.id; saveGame(); SFX.click(); };
function news(tool) {
  const fresh = NEWS.find(n => !seen().includes(n.id) && ((n.tool && tool === n.id) || (n.when && EXPRESS.mode === 'story' && SIMPLE.told !== W.id && n.when())));   /* une nouveauté de la ville à la fois ; un outil, dès que l'étape s'en sert */
  if (!fresh) return false;
  guideSay({ text: fresh.text, btn: 'Continuer', fn: () => tell(fresh), ok: true }); return true;
}

/* Ce qu'on vient d'apprendre à l'étape en cours se lit dans la bulle, avec l'indice de l'étape suivante, jusqu'à ce que le détective s'en aille (game/investigation.js) */
export function tellTale(text) { SIMPLE.tale = { key: W.id + (prog(W.id).step + 1), text }; }
function tale(g) {
  const t = SIMPLE.tale; if (!t || t.key !== g.key) return '';
  if (SIMPLE.help || Math.hypot(W.player.x - SIMPLE.from[0], W.player.y - SIMPLE.from[1]) > 1.2) { SIMPLE.tale = null; return ''; }
  return t.text;
}

/* une étape qui demande une notion jamais vue : on propose d'abord de s'y entraîner ; une notion mal comprise à une autre étape : on propose de la revoir (game/lecons.js) */
function lesson(g) {
  if (EXPRESS.mode !== 'story' || !g.st) return false;
  const neuf = lessonFor(g.st), id = neuf || lessonToReview(g.key); if (!id) return false;
  guideSay({ text: neuf ? `À savoir d'abord : ${LECONS[id].name}.\nOn s'entraîne ?` : `On revoit ça ensemble : ${LECONS[id].name} ?`, tale: tale(g), btn: 'D\'accord', fn: () => { SFX.click(); startLesson(id, { key: g.key }); },
    alt: neuf ? 'Je sais déjà' : 'Non merci', altFn: () => { SFX.click(); lessonForget(id); lessonDone(id); }, dots: g.dots });
  return true;
}

/* ---------- ce qu'il y a à faire ---------- */
function goal() {
  if (EXPRESS.mode === 'story' && !visiting() && !atMaison() && QUESTS[W.id]) {
    const st = curStep(), n = prog(W.id).step, next = CITY_ORDER.find(id => !isDone(id));
    if (st) return { key: W.id + n, text: stepClue(W.id, n), hint: stepHint(W.id, n), st, dots: [n, QUESTS[W.id].steps.length], acts: [] };
    const n3 = starSum(prog(W.id)), max = maxStars(W.id);
    return { key: W.id + 'fin', text: `${next ? 'Affaire résolue !' : 'Tu as résolu toutes les enquêtes. Bravo, détective !'} Ici, tu as ${n3} étoiles sur ${max}.${n3 < max ? ' Tu peux faire mieux !' : ''}`, btn: next && 'Ville suivante', fn: () => { SFX.click(); loadCity(next); }, free: true, acts: [{ label: 'Refaire l\'enquête', fn: () => { SFX.click(); askReplay(); } }] };
  }
  const v = cardView(), st = !EXPRESS.running ? null : EXPRESS.cur.deliver ? EXPRESS.cur : curStep(), acts = cardActs(), main = acts.find(a => a.main), cats = catWay(), d = EXPRESS.daily;
  return { key: EXPRESS.mode + W.id + v.title, text: v.clue, hint: v.can ? v.hint.replace(/^💡\s*/u, '') : '', st, tool: EXPRESS.running && EXPRESS.cur.tool, btn: main && main.label, fn: main && main.fn, acts: acts.filter(a => a !== main),
    way: cats, sub: EXPRESS.mode === 'aventure' ? $('caseMeta').textContent : '', dots: d && d.cases.length ? [d.idx, d.cases.length] : null };
}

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
  if (!SIMPLE.way || SIMPLE.way.k !== k) { const mid = [a, Math.round(m[1])]; SIMPLE.way = { k, mid: !okX && !okY && reach(mid) ? mid : null }; }   /* calculé une fois par point : chercher un chemin est long */
  if (SIMPLE.way.mid && !okX) { Object.assign(MARKS, { red: a, blue: null, ring: SIMPLE.way.mid }); return `D'abord, va jusqu'au ${num(a)} rouge.`; }
  Object.assign(MARKS, { red: a, blue: b, ring: g });
  if (okX && okY) return 'Tu y es !';
  return okX ? `Puis va jusqu'au ${num(b)} bleu.` : okY ? `Va jusqu'au ${num(a)} rouge.` : `C'est là où le ${num(a)} rouge croise le ${num(b)} bleu.`;
}

/* le point est à trouver, et il ne l'est pas encore : on cherche ensemble */
const seeking = (g, st) => !!st && !g.way && W.C.coords !== false && !unread() && !!wayOf(st) && finding(g.key, g.text, wayOf(st), W.floors && floorOf(st) !== W.floor ? floorOf(st) : null);

function ask(v, level) { SFX.click(); SIMPLE.offer = false; SIMPLE.t = 0; SIMPLE.help = level; guideNote(''); if (level === 1 && !v.shown && v.can) $('btnCaseHint').click(); if (level === 1 && W.C.coords !== false) S.proof ||= donnees(v.clue); }   /* l'indice passe par la fiche : chaque mode y compte et y dessine le sien ; à défaut, on dessine ce que dit l'énoncé */

/* ---------- le gros bouton ---------- */
/* Il ne montre que ce qui fait avancer l'étape, ou ce que le joueur a sous la main et veut ouvrir (un cadeau, une poubelle : game/fouille.js). Le reste (regarder un objet, actionner une manipulation, répondre à un passant…) est un petit bouton. */
const FORWARD = new Set(['box', 'give', 'adv', 'sidePick', 'sideGive']);
const forward = (it, st, step) => FORWARD.has(it.kind) || (it.kind === 'take' && (SIMPLE.help === 2 ? it.item.good : !DELIV.carried)) || (it.kind === 'look' && !!posterNote(it.o)) || (it.kind === 'gadget' && it.o === unread())
  || (it.kind === 'code' && it.o.step === step && !(it.o.sign && hasItem('n:' + step))) || (it.kind === 'npc' && !!st.who && it.o.step > step && SIMPLE.help < 2);   /* un inconnu, quand l'étape cherche un témoin : c'est peut-être lui */
/* Quand le jeu n'attend pas un point (une affaire à question, l'aventure…), ce qui n'est là que pour l'ambiance n'est qu'un petit bouton. */
const AMBIENT = new Set(['walker', 'npc', 'giver', 'gadget', 'look', 'pick']);
const useful = it => !it.leave && (atMaison() || visiting() || !AMBIENT.has(it.kind) || (it.kind === 'look' && !!posterNote(it.o)) || (it.kind === 'pick' && SIMPLE.help === 2));   /* leave : la porte de sortie */
const bare = label => label.replace(/^[^\p{L}«]+/u, '');
/* le petit bouton de ce qui est à portée ; un objet à regarder, ou quelqu'un qui n'a rien de plus à dire : on peut le toucher, mais le jeu ne le propose pas */
function chip(it) {
  const p = prog(W.id), mute = (it.kind === 'npc' && it.o.step < p.step) || (it.kind === 'walker' && !(it.o.quiz && !p.asked.includes(it.o.idx))) || (it.kind === 'look' && !posterNote(it.o));
  return it.label && !mute ? [{ label: it.kind === 'npc' ? 'Parler' : bare(it.label), fn: () => doAction() }] : [];
}
function actions(g) {
  const it = findInteract(), st = g.st, P = W.player, step = prog(W.id).step, fn = () => doAction();
  if (it.kind === 'solve') return { btn: st.who ? 'Parler' : 'Fouiller', fn, side: [] };
  if (it.label && (st ? forward(it, st, step) : useful(it))) return { btn: it.kind === 'npc' ? 'Parler' : bare(it.label), fn, side: [] };
  const moved = Math.hypot(P.x - SIMPLE.from[0], P.y - SIMPLE.from[1]) > 0.4;
  return { btn: st && st.at && !st.deliver && !P.path && moved && SIMPLE.help < 2 && !inLift() ? (st.who ? 'C\'est ici !' : 'Fouiller') : '', fn: miss, side: chip(it) };
}
/* Se tromper ne coûte rien : le jeu dit où l'on est (sa réponse passe par la bulle), et l'on continue. */
function miss() { SIMPLE.errs++; doAction(true); if (SIMPLE.errs >= 2) SIMPLE.offer = true; SIMPLE.from = [W.player.x, W.player.y]; }

const busy = () => !!S.dlg || !!TABLE.g || !!PLACING.id;

export function tickSimple(dt) {
  S.aim = null;
  if (!SIMPLE.on || DEPART.on) return;
  if (busy()) { if (!S.dlg) { guideHide(); $('miniMap').hidden = true; } return; }
  if (ASC.ride) { guideNote(''); guideSay({ text: ASC.to > ASC.from ? 'On monte !' : 'On descend !', sub: floorName(Math.round(liftLevel())) }); return; }
  cueFloor(null); tickNote(dt); const g = goal(), st = g.st, v = cardView();
  if (g.key !== SIMPLE.key) { Object.assign(SIMPLE, { key: g.key, t: 0, errs: 0, help: 0, offer: false, from: [W.player.x, W.player.y], way: null }); forgetFind(); document.body.classList.remove('seeking'); clearMarks(); if (EXPRESS.mode === 'story') S.proof = null; }
  MARKS.me = !!st && !!st.at && W.C.coords !== false; MARKS.unit = st && st.at && st.at.some(c => c % 1) ? 0.5 : 1; $('miniMap').hidden = !MARKS.me || (inLift() && liftWorks());   /* la petite carte où l'on dessine : quand il y a un point à trouver ; dans l'ascenseur, elle laisse la place aux boutons */
  if (lesson(g) || news(st ? st.tool : g.tool)) return;
  const canLead = !!g.way || (!!st && !!wayOf(st)); SIMPLE.t += dt;
  if (canLead && SIMPLE.t > SLOW && SIMPLE.help < 2) SIMPLE.offer = true;
  if (SIMPLE.offer && !guideNoting()) {
    guideSay({ text: 'Tu veux qu\'on cherche ensemble ?', btn: 'Oui', fn: () => ask(v, 2), alt: 'Non merci', altFn: () => { SFX.click(); SIMPLE.offer = false; SIMPLE.t = 0; SIMPLE.errs = 0; }, dots: g.dots }); return;
  }
  const { side, ...main } = g.btn ? { btn: g.btn, fn: g.fn, side: g.free ? chip(findInteract()) : [] } : actions(g), acts = [...side, ...g.acts];
  const tool = st ? st.tool : g.tool; if (tool) { const n = NEWS.find(q => q.id === tool); acts.push({ label: n.name, fn: () => $(n.tool).click() }); }
  if (st && st.code && bagItems().length) acts.push({ label: 'La sacoche', fn: () => $('btnBag').click() });
  if (DELIV.carried) acts.push({ label: 'Laisser l\'animal', fn: () => $('btnFree').click() });
  const seek = SIMPLE.help === 2 && canLead && seeking(g, st); document.body.classList.toggle('seeking', seek);
  if (seek) { const { acts: more, ...look } = findView(g); guideSay({ text: g.text, clue: true, ...main, ...look, acts: [...acts, ...more], dots: g.dots }); return; }
  const help = SIMPLE.help === 0 && g.hint ? ['Aide-moi', 1] : SIMPLE.help < 2 && canLead ? [SIMPLE.help ? 'On cherche ensemble' : 'Aide-moi', 2] : null;
  guideSay({ text: SIMPLE.help === 2 && canLead ? lead(st, g.way) : SIMPLE.help === 1 ? g.hint : g.text, clue: !g.free && !(SIMPLE.help === 2 && canLead), tale: tale(g), ...main, alt: help ? help[0] : '', altFn: help && (() => ask(v, help[1])), acts, sub: sideLineText() || g.sub || '', dots: g.dots });
}
