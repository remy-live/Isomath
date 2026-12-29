/* Enquête : étapes, témoins, objets à regarder, passants, bouton d'action. */
import { CITY_ORDER, NB_TXT, QUESTS } from '../cities/index.js';
import { clamp, TAU } from '../core/util.js';
import { advAction, doAdvAction } from './adventure.js';
import { petFrom, petName, petSave } from './animals.js';
import { SFX } from './audio.js';
import { ledThere, offerHelp, tellTale } from './bulle.js';
import { stepCalc } from './calc.js';
import { fmtPt, onFloor, toMath, toWorld } from './coords.js';
import { DELIV, deliveryAction, doDeliveryAction, spotsAt } from './delivery.js';
import { ASC } from './etages.js';
import { catAction, countError, doCatAction, explainMiss, EXPRESS, expressSolve, expressStep, expressWrong } from './express.js';
import { EXTRA_LINES } from './extras.js';
import { figAction } from './figprops.js';
import { figPage } from './figures.js';
import { boxAction, openBox } from './fouille.js';
import { doPassage, gadgetAction, gadgetBeside, passageAction, unread, useGadget } from './gadgets.js';
import { collectHunt, huntAction } from './hunt.js';
import { enPerso } from './invente.js';
import { loadCity } from './loader.js';
import { atMaison, maisonAction, maisonAllowed } from './maison.js';
import { NAV } from './nav.js';
import { estMonument, tamponner } from './passeport.js';
import { ASK_INTROS, CHATS, QEASY, QGEN } from './questions.js';
import { finishRun } from './reprise.js';
import { startReveal } from './reveal.js';
import { earnPov } from './reward.js';
import { codeAction, doCodeAction } from './sacoche.js';
import { isDone, prog, reached, SAVE, saveGame, stepDone } from './save.js';
import { doSideAction, SIDE, sideAction, strayDogAction, talkGiver } from './sidequests.js';
import { S, seeAll } from './state.js';
import { recordMiss, recordSolved, themeOf } from './suivi.js';
import { traceHeading } from './traces.js';
import { doorAction, enterDoor } from './trials.js';
import { TROPHIES, trophyParts } from './trophies.js';
import { variante } from './variantes.js';
import { doVisitAction, visitAction, visiting } from './visit.js';
import { emote, W } from './world.js';
import { nextDlg, openDlg } from '../ui/dialog.js';
import { clearDraft } from '../ui/draft.js';
import { renderProgress } from '../ui/hud.js';
import { inputVec } from '../ui/input.js';
import { finPerso } from '../ui/invente-panel.js';
import { openPoursuite } from '../ui/kart-panel.js';
import { openEnigme } from '../ui/livres-panel.js';
import { doMaison, enterMaison } from '../ui/maison-panel.js';
import { openPasseport } from '../ui/passeport-panel.js';
import { toast } from '../ui/toast.js';

export const curStep = () => {
  if (EXPRESS.mode === 'aventure' || EXPRESS.mode === 'depart') return null;   /* l'aventure et le départ ont leurs propres objectifs */
  if (EXPRESS.mode !== 'story') return expressStep();
  const q = QUESTS[W.id], p = prog(W.id); return p.step < q.steps.length ? q.steps[p.step] : null;
};

/* feu d'artifice de fin : une série de gerbes autour du détective */
export function fireworks() {
  const P = W.player;
  for (let k = 0; k < 9; k++) setTimeout(() => { burstConfetti(P.x + (Math.random() - 0.5) * 5, P.y + (Math.random() - 0.5) * 5); SFX.click(); }, 250 + k * 380);
}

export function burstConfetti(wx, wy) {
  const cols = ['#1f6feb', '#d13448', '#15803d', '#f59e0b', '#6d28d9', '#ec4899'];
  for (let i = 0; i < 46; i++) { const a = Math.random() * TAU, spd = 90 + Math.random() * 210; S.confetti.push({ wx, wy, x: null, y: 0, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 120, s: 5 + Math.random() * 4, col: cols[i % cols.length], a: 1 }); }
}

/* Le témoin d'une étape attend sur le trottoir, au coin du carrefour : on ne lui parle pas depuis l'autre côté de la rue.
   Si le détective est trop loin de lui, il le rejoint d'abord, puis la conversation commence. */
const MEET = { cur: null };   /* { n, then, t, fin : le bout du chemin } : le détective est en train de rejoindre le témoin n */
function reachWitness(then) {
  const st = EXPRESS.mode === 'story' ? curStep() : null, P = W.player, n = st && st.who && W.npcs.find(k => k.id === st.who.id && !k.hidden);
  if (!n || Math.hypot(n.x - P.x, n.y - P.y) < 0.8) { then(); return; }
  const a = Math.atan2(P.y - n.y, P.x - n.x), path = NAV.path(P.x, P.y, n.x + Math.cos(a) * 0.62, n.y + Math.sin(a) * 0.62);   /* à un pas de lui : deux personnages ne se chevauchent pas */
  if (!path) { then(); return; }
  P.path = path; P.pi = 0; P.onArrive = null; S.follow = true; S.dest = path[path.length - 1]; MEET.cur = { n, then, t: 0, fin: S.dest };
}
/* À chaque image : la conversation commence dès que le détective est à côté du témoin. S'il est retenu en chemin (un passant, une voiture)
   plus de quelques secondes, elle commence quand même, et aussi quand il est au bout du chemin sans pouvoir s'approcher plus (le témoin est sur l'autre rive) ; si le joueur reprend la main pour aller ailleurs, on n'insiste pas. */
export function tickMeet(dt) {
  /* le témoin de l'étape en cours fait signe au détective quand il approche (n.alert, voir game/world.js) */
  const st = EXPRESS.mode === 'story' ? curStep() : null; for (const n of W.npcs) n.alert = !!st && !!st.who && n.id === st.who.id;
  const m = MEET.cur; if (!m) return;
  const P = W.player, d = Math.hypot(m.n.x - P.x, m.n.y - P.y); m.t += P.yield ? dt * 0.4 : dt;   /* il s'est écarté pour laisser passer un véhicule (giveWay, game/world.js) : il viendra ensuite, on l'attend plus longtemps */
  if (S.dlg || EXPRESS.mode !== 'story') { MEET.cur = null; return; }
  if (d < 0.8 || m.t > 5 || !(P.path || P.yield)) { MEET.cur = null; const auBout = Math.hypot(m.fin[0] - P.x, m.fin[1] - P.y) < 0.35; if (d < 1.1 || auBout || P.path || P.yield) { P.path = P.yield = null; m.then(); } }
}

/* Dans un lieu à épreuves (C.autoSteps), l'étape en cours se valide dès qu'on arrive à son point : on ne peut pas traverser tout le sanctuaire avec un objectif en retard. */
export function tickAutoSteps() {
  const C = W.C; if (!C.autoSteps || EXPRESS.mode !== 'story' || S.dlg || W.frozen) return;
  const st = curStep(); if (!st) return;
  const t = toWorld(st.at), P = W.player; if (Math.hypot(P.x - t[0], P.y - t[1]) < 0.8) solveStep();
}

/* ce que dit le témoin, précédé de son nom ; ou ce que l'on voit */
export const spoken = st => (st.who && /^«/.test(st.found) ? `${st.who.name} : ${st.found}` : st.found);

/* le dessin de la solution d'une étape, dans la grande enquête ou une affaire ; null si ses nombres ont été changés (game/variantes.js) */
export const proofOf = st => (st.proof && !(EXPRESS.mode === 'story' && variante(W.id, prog(W.id).step)) ? st.proof : null);

export function solveStep() {
  if (EXPRESS.mode !== 'story') { expressSolve(); return; }
  const q = QUESTS[W.id], p = prog(W.id), st = q.steps[p.step], again = p.back !== undefined, next = again ? p.back : p.step + 1, last = !again && next === q.steps.length, t = toWorld(st.at), P = W.player;
  S.proof = proofOf(st) && { prims: st.proof, t: 0 }; S.wrong = null; S.quizFails = 0; P.path = null;
  const n = st.who && W.npcs.find(k => k.id === st.who.id);
  if (n) { if (n.hidden) { n.hidden = false; n.shown = W.time; } n.talking = true; P.yaw = Math.atan2(n.y - P.y, n.x - P.x); }   /* le voleur caché sort de sa cachette (render/actors.js) */
  SFX.ok(); burstConfetti(t[0], t[1]);
  /* la caméra plonge sur ce qu'on vient de trouver : le témoin, le voleur, ou la trace qu'il a laissée. Sans question : pas de fenêtre, la réplique se lit dans la bulle au-dessus de l'indice suivant. */
  const inBubble = !st.quiz && !st.enigme && !last, hold = inBubble ? 2.8 : 0;
  if (n) startReveal(n.x, n.y, { hold, step: p.step }); else startReveal(t[0], t[1], { away: st.trace ? traceHeading(q, p.step) : null, hold, step: p.step });
  const done = () => {
    if (n) { n.talking = false; if (inBubble) n.talkUntil = W.time + 4; }
    const helped = ledThere(), errs = p.fails + S.quizFails; recordSolved(themeOf(st), errs, helped);
    const stars = clamp(3 - (helped ? 1 : 0) - S.quizFails, 1, 3), pov = again ? null : earnPov(stars);   /* se tromper ne coûte rien, se faire donner le point coûte une étoile */
    p.stars[p.step] = again ? Math.max(stars, p.stars[p.step] || 0) : stars; p.step = next; delete p.back; p.fails = 0;   /* une étape refaite (game/etapes.js) : on reprend l'enquête où elle en était */
    clearDraft(); saveGame(); renderProgress();
    if (last && st.poursuite && !visiting()) laPoursuite(st, () => chapterDone(pov)); else if (last) chapterDone(pov, st.quiz ? null : st);
  };
  const who = st.who ? st.who.name : '';
  if (inBubble) { tellTale(spoken(st), next); done(); return; }
  if (st.enigme) { openEnigme({ titre: st.title, dit: spoken(st), ...st.enigme }, () => { tellTale(st.enigme.apres, next); done(); }, () => { if (n) n.talking = false; }); return; }   /* une énigme à manipuler (game/puzzles.js) : l'étape est résolue quand elle l'est ; refermée avant, on la rouvre au même endroit */
  if (!st.quiz) { done(); return; }   /* la fin de l'enquête : la dernière réplique et le résultat, dans une seule fenêtre */
  openDlg([{ who: who ? '❓ ' + who : '❓ Question du détective', tale: st.found, text: st.quiz.q, quiz: st.quiz }], done);
}

/* Le voleur s'enfuit en kart (poursuite, sur la dernière étape : le circuit) : on le rattrape, ou non ; dans les deux cas, l'enquête se termine (suite) */
function laPoursuite(st, suite) {
  const w = st.who; openDlg([{ who: w.name, tale: spoken(st), text: 'Prends ton kart ! Roule vers la bonne réponse : elle te donne un turbo.', buttons: [{ label: 'Le laisser filer', cls: '', fn: suite }, { label: 'Le rattraper !', cls: 'green', fn: () => openPoursuite(st.poursuite, { nom: w.name, animal: { kind: w.kind, col: w.col, col2: w.col2, mask: w.mask }, col: w.col, col2: w.col2 }, suite) }] }]);
}

/* pov : la récompense « Dans ses pas » gagnée à la dernière étape (game/reward.js) ; st : la dernière étape, si sa réplique n'a pas encore été dite */
export function chapterDone(pov, st = null) {
  if (enPerso()) { finPerso(st ? spoken(st) : ''); return; }   /* une enquête inventée (game/invente.js) : ni trophée ni morceau du Compas */
  const q = QUESTS[W.id], id = W.id, tampon = tamponner(id), run = finishRun(id), next = CITY_ORDER.find(id => !isDone(id)), all = !next;
  burstConfetti(W.player.x, W.player.y);
  const text = (run.again ? 'Enquête refaite, détective !' : all ? `Tu as retrouvé ${q.piece}… et le Compas d'Or est complet ! Les ${NB_TXT} voleurs sont démasqués. Bravo, détective !` : `Affaire résolue ! Tu récupères ${q.piece} du Compas d'Or.`) + `\n${run.text}`;
  const buttons = [...(maisonAllowed() ? [{ label: '🏡 Voir chez moi', cls: '', fn: () => enterMaison() }] : []), { label: 'Rester ici', cls: '' }];   /* « Rester ici » ou la ville suivante en dernier : c'est le bouton mis en avant */
  if (estMonument(id)) buttons.push({ label: 'Mon passeport', cls: 'green', fn: () => openPasseport(tampon ? id : null) });
  else if (next) buttons.push({ label: 'Ville suivante', cls: 'green', fn: () => loadCity(next) });
  const pet = petFrom(W.id), gain = maisonAllowed() && !run.again ? `\n🏆 Pour ta maison : ${TROPHIES[W.id][0]}.${pet && !petSave().home.includes(pet.id) ? ` ${pet.icon} ${petName(pet.id)} peut être adopté !` : ''}` : '';
  const res = { who: all && !run.again ? "🏆 Le Compas d'Or est complet !" : '🏆 ' + q.title, tale: st ? spoken(st) : '', model: gain ? trophyParts(W.id) : null, text: (pov ? `${text}\n${pov.text}` : text) + (tampon ? '\n✈️ Un nouveau tampon !' : '') + gain, buttons };
  /* la ville fête la fin de l'enquête : feu d'artifice, le détective et les passants proches lèvent les bras */
  fireworks(); emote(W.player, 'cheer', 4); for (const w of W.walkers) if (Math.hypot(w.x - W.player.x, w.y - W.player.y) < 5) emote(w, 'cheer', 4);
  openDlg([res]);
}

/* Message caché sur une affiche pour l'objectif en cours (étape d'enquête, affaire express), ou null */
export function posterNote(look) {
  if (!look.poster) return null;
  const st = EXPRESS.mode === 'story' ? curStep() : null, c = EXPRESS.running ? EXPRESS.cur : null;
  if (st && st.poster && st.poster.id === look.poster.id) return st.poster.msg;
  if (c && c.poster === look) return c.posterMsg;
  return null;
}

export function nearNpc(r = 0.8) {
  const P = W.player; let best = null, bd = r;
  for (const n of W.npcs) { if (n.hidden) continue; const d = Math.hypot(n.x - P.x, n.y - P.y); if (d < bd) { bd = d; best = n; } }
  return best;
}

/* un simple objet à regarder, à portée (ou null) */
function homeLook() {
  const P = W.player, l = W.C.looks.find(q => Math.hypot(q.x - P.x, q.y - P.y) < q.r);
  return l ? { kind: 'look', o: l, label: `👁 Regarder : ${l.name}` } : null;
}

/* Ce que le bouton d'action fera ici (même ordre de priorité que doAction) */
/* Le nom d'un personnage ne s'affiche que si on le connaît : un témoin déjà trouvé, quelqu'un à qui l'on a parlé, ou quelqu'un qui propose une épreuve.
   Sinon il suffirait de lire les étiquettes pour trouver le témoin, sans calculer ses coordonnées. */
const npcKey = n => n.id || n.name;
export const knownNpc = n => seeAll() || !!n.act || !!n.express || (n.step !== undefined && n.step < reached(prog(W.id))) || prog(W.id).met.includes(npcKey(n));
const meet = n => { const m = prog(W.id).met; if (!m.includes(npcKey(n))) { m.push(npcKey(n)); saveGame(); } };

export function findInteract() {
  if (atMaison()) return maisonAction() || homeLook() || { kind: 'inspect' };   /* chez soi : les meubles, les animaux, les trophées (game/maison.js) */
  const aa = advAction(); if (aa) return aa;   /* aventure : ramasser un objet, pousser une caisse, taper un code */
  const da = deliveryAction(); if (da) return da;   /* livraison : prendre, échanger, donner */
  const ca = catAction(); if (ca) return ca;   /* Pythagoria : poser ou reprendre un chat */
  const sa = sideAction(); if (sa) return sa;   /* quête d'un passant : prendre ou rendre le chien */
  const P = W.player, st = curStep(), n = nearNpc();
  if (st && !st.deliver && onFloor(st)) { const t = toWorld(st.at); if (Math.hypot(P.x - t[0], P.y - t[1]) <= (st.r || 0.55) || (n && st.who && n.id === st.who.id)) return { kind: 'solve' }; }
  /* après l'objectif en cours (jamais masqué), avant les conversations : objet doré de la chasse de fête, porte d'un bâtiment */
  const ha = huntAction(); if (ha) return ha;
  const dr = doorAction(); if (dr) return dr;
  const ga = gadgetAction(); if (ga && ga.o === unread()) return ga;   /* le graphique que l'étape demande de lire, même si quelqu'un se tient à côté */
  if (n) return { kind: 'npc', o: n, label: knownNpc(n) ? `💬 Parler : ${n.name}` : '💬 Parler' };
  let bg = null, bgd = 0.8;
  for (const g of SIDE.givers) { const d = Math.hypot(g.x - P.x, g.y - P.y); if (d < bgd) { bgd = d; bg = g; } }
  if (bg) return { kind: 'giver', o: bg, label: bg.done || SIDE.active === bg ? `💬 Parler : ${bg.name}` : `🤝 ${bg.name} a besoin d'aide` };
  const pa = passageAction(); if (pa) return pa;   /* la porte d'un autre lieu (du campement au chapiteau) */
  const fa = figAction(); if (fa) return fa;   /* la figure de l'énoncé, dressée sur son chevalet (game/figprops.js) */
  const co = codeAction(); if (co) return co;   /* un message codé à relever, un papier à ramasser (game/sacoche.js) */
  if (ga) return ga;   /* une manipulation du lieu : canon, levier, tyrolienne… */
  const va = visitAction(); if (va) return va;   /* visite libre : entrer dans un magasin, y acheter, en sortir (après les personnes à qui parler) */
  const sd = strayDogAction(); if (sd) return sd;   /* un chien perdu, pas encore réclamé */
  let bw = null, bd = 0.7;
  for (const w of W.walkers) { const d = Math.hypot(w.x - P.x, w.y - P.y); if (d < bd) { bd = d; bw = w; } }
  if (bw) { const asked = prog(W.id).asked.includes(bw.idx); return { kind: 'walker', o: bw, label: bw.quiz && !asked ? '🙋 Répondre à sa question' : '💬 Parler au passant' }; }
  const gb = gadgetBeside(); if (gb) return gb;   /* la même manipulation, approchée par le côté ou par derrière */
  const bo = boxAction(); if (bo) return bo;   /* un cadeau, une poubelle… à ouvrir (game/fouille.js) */
  let bl = null, br = 1;
  for (const l of W.C.looks) { const q = Math.hypot(l.x - P.x, l.y - P.y) / l.r; if (q < br) { br = q; bl = l; } }
  if (bl) return { kind: 'look', o: bl, label: `👁 Regarder : ${bl.name}` };
  return { kind: 'inspect' };
}

export function talkWalker(w) {
  const P = W.player, p = prog(W.id);
  w.talking = true; w.path = null; P.yaw = Math.atan2(w.y - P.y, w.x - P.x);
  const done = () => { w.talking = false; w.wait = 1.2; };
  if (w.quiz && !p.asked.includes(w.idx)) {
    const pool = W.C.life <= 6 ? QEASY : QGEN, Q = pool[Math.floor(Math.random() * pool.length)]();   /* dans les premières villes : des questions de début de 6e */
    p.asked.push(w.idx); saveGame();       /* la question est « consommée » dès qu'elle est posée */
    Q.onAnswer = good => { if (good) { p.coins++; saveGame(); renderProgress(); } };
    openDlg([{ who: '🙋 Un passant', text: ASK_INTROS[Math.floor(Math.random() * ASK_INTROS.length)] + ' ' + Q.q, quiz: Q }], done);
  } else {
    const text = w.quiz ? '« On a déjà parlé, détective ! Une question, pas plus. Bonne enquête ! »' : CHATS[Math.floor(Math.random() * CHATS.length)];
    openDlg([{ who: '💬 Un passant', text }], done);
  }
}

/* Cliquer sur un passant, c'est le héler : il s'arrête et attend (game/world.js) pendant que le détective le rejoint, et la conversation commence à l'arrivée.
   Il repart si le détective prend une autre direction, ou s'il n'arrive pas à le rejoindre. */
export function hailWalker(w) { W.hailed = { w, tries: 0 }; }
function releaseHail() { const h = W.hailed; W.hailed = null; if (h) h.w.wait = 0.5; }
export function tickHail() {
  const h = W.hailed; if (!h) return;
  const P = W.player, w = h.w, d = Math.hypot(w.x - P.x, w.y - P.y);
  if (S.dlg || !W.walkers.includes(w) || inputVec().mag > 0) { releaseHail(); return; }   /* le joueur reprend la main au clavier ou à la manette */
  if (d < 0.6) { W.hailed = null; P.path = null; talkWalker(w); return; }
  if (P.path) return;
  /* au départ, ou arrivé là où le passant était quand il traversait encore : on (re)part vers lui */
  const a = Math.atan2(P.y - w.y, P.x - w.x), path = h.tries++ < 3 ? NAV.path(P.x, P.y, w.x + Math.cos(a) * 0.4, w.y + Math.sin(a) * 0.4) : null;
  if (!path) { releaseHail(); return; }
  P.path = path; P.pi = 0; P.onArrive = null; S.follow = true; S.dest = path[path.length - 1];
}

/* forceInspect : true = fouiller le sol même si quelque chose est à portée ; un objet { kind, o } = faire cette action-là (tests) */
export function doAction(forceInspect) {
  SFX.ensure();
  if (S.dlg) { nextDlg(); return; }
  let it = forceInspect && forceInspect.kind ? forceInspect : findInteract(); const P = W.player, st = curStep();
  if (forceInspect === true && it.kind !== 'solve') it = { kind: 'inspect' };
  if (it.kind === 'maison') { doMaison(it); return; }
  if (it.kind === 'adv') { doAdvAction(it); return; }
  if (it.kind === 'visit') { doVisitAction(it); return; }
  if (it.kind === 'gadget') { useGadget(it.o); return; }
  if (it.kind === 'code') { doCodeAction(it.o); return; }
  if (it.kind === 'fig') { P.yaw = Math.atan2(it.o.y - P.y, it.o.x - P.x); SFX.click(); openDlg([figPage(it.o.fig)]); return; }
  if (it.kind === 'passage') { doPassage(it.o); return; }
  if (it.kind === 'solve') { reachWitness(solveStep); return; }
  if (it.kind === 'place' || it.kind === 'pick') { doCatAction(it); return; }
  if (it.kind === 'take' || it.kind === 'give') {
    if (EXPRESS.mode === 'story') doDeliveryAction(it, solveStep, () => { const p = prog(W.id); p.fails++; offerHelp(p.fails); });
    else doDeliveryAction(it, expressSolve, countError);
    return;
  }
  if (it.kind === 'npc') {
    const n = it.o, q = QUESTS[W.id], p = prog(W.id), own = q.steps[n.step];
    if (n.act) { P.yaw = Math.atan2(n.y - P.y, n.x - P.x); n.act(n); return; }   /* un figurant qui propose une épreuve : moniteur d'orientation, chapardeur à poursuivre */
    /* On cherche un témoin et l'on s'adresse à celui d'une étape à venir : interroger tout le monde n'est pas calculer.
       Il ne dit rien, garde son nom, et l'essai compte comme une erreur (une fois par personne et par étape). */
    if (EXPRESS.mode === 'story' && st && st.who && !st.deliver && n.step > p.step && !stepDone(p, n.step)) {
      n.talking = true; P.yaw = Math.atan2(n.y - P.y, n.x - P.x);
      const first = n.wrongAt !== p.step; n.wrongAt = p.step;
      if (first) { p.fails++; saveGame(); SFX.warn(); emote(P, 'think'); offerHelp(p.fails); }
      openDlg([{ who: '💬 Mauvais témoin', text: '« Bonjour ! Ce n\'est pas moi que tu cherches. Regarde bien les deux nombres de l\'indice. »' }], () => { n.talking = false; });
      return;
    }
    meet(n);
    if (n.extra) { n.talking = true; P.yaw = Math.atan2(n.y - P.y, n.x - P.x); openDlg([{ who: '💬 ' + n.name, text: n.text || EXTRA_LINES[n.line] }], () => { n.talking = false; }); return; }
    if (n.deliv || (DELIV.npc === n && st)) { P.yaw = Math.atan2(n.y - P.y, n.x - P.x); openDlg([{ who: '💬 ' + n.name, text: `« Tu as retrouvé ${DELIV.obj.deliver.item.name} ? Relis bien l'indice. »\n${(st && st.clue) || ''}` }]); return; }
    if (n.express) { P.yaw = Math.atan2(n.y - P.y, n.x - P.x); openDlg([{ who: '🐾 ' + n.name, text: '« Bon, d\'accord, tu m\'as eu… Je rends tout et je file au commissariat. »' }]); return; }
    n.talking = true; P.yaw = Math.atan2(n.y - P.y, n.x - P.x);
    const text = stepDone(p, n.step) ? own.found : (n.cat ? '« Miaou ? »' : '« Bonjour, détective ! Je n\'ai rien remarqué d\'anormal pour l\'instant… Suis bien tes indices. »');
    openDlg([{ who: '💬 ' + n.name, text }], () => { n.talking = false; });
    return;
  }
  if (it.kind === 'walker') { talkWalker(it.o); return; }
  if (it.kind === 'giver') { talkGiver(it.o); return; }
  if (it.kind === 'hunt') { collectHunt(it.o); return; }
  if (it.kind === 'door') { enterDoor(it.o); return; }
  if (it.kind === 'sidePick' || it.kind === 'sideGive') { doSideAction(it); return; }
  if (it.kind === 'box') { openBox(it.o); return; }
  if (it.kind === 'look') {
    P.yaw = Math.atan2(it.o.y - P.y, it.o.x - P.x); P.anim = 'inspect'; P.animT = 0.9;
    const note = posterNote(it.o), o = it.o, p = prog(W.id), known = (p.objs || []).includes(o.k);
    const pages = [{ who: '👁 ' + o.name, text: note ? `${o.text}\n\n✏️ Griffonné au crayon : « ${note} »` : o.ask && known ? `${o.text}\n\n✔ Tu as déjà répondu à la question de cet objet dans cette ville.` : o.text }];
    /* question de l'objet : réponse au pavé numérique, XP une fois par sorte d'objet et par ville (5, 3 ou 1 selon le nombre d'essais) */
    if (o.ask && !known) pages.push({ who: '❓ ' + o.name, tale: o.text, text: o.ask.q, num: { answer: o.ask.answer, hint: o.ask.hint,
      onGood: tries => { const xp = tries === 0 ? 5 : tries === 1 ? 3 : 1; SAVE.xp = (SAVE.xp || 0) + xp; (p.objs || (p.objs = [])).push(o.k); saveGame(); renderProgress(); return xp; } } });
    openDlg(pages);
    return;
  }
  P.anim = 'inspect'; P.animT = 0.8;
  if (st) {
    S.wrong = { x: P.x, y: P.y, t: 2.2 }; SFX.warn(); emote(P, 'think');
    const story = EXPRESS.mode === 'story', cell = tableCell(), rien = `Rien d'anormal au point ${fmtPt(P.x, P.y)}… Relis bien l'indice.`;
    const wrong = cell ? `Cette case vaut ${cell[0]} × ${cell[1]} = ${cell[0] * cell[1]} : ce n'est pas la bonne.` : '';
    if (!story) { expressWrong(wrong || rien); return; }
    const p = prog(W.id), calc = stepCalc(W.id, p.step), trap = calc && calc.wrong && Math.hypot(P.x - toWorld(calc.wrong)[0], P.y - toWorld(calc.wrong)[1]) < 0.6;   /* la fausse piste : là où mène le calcul fait de gauche à droite */
    const miss = !trap && !cell && st.at ? explainMiss({ at: st.at, diagnose: st.diagnose, floor: st.deliver && !DELIV.carried ? spotsAt(st).floor : st.floor }, toMath(P.x, P.y)) : null; if (miss) recordMiss(miss.kind);
    toast(trap ? `Fausse piste ! Tu as calculé de gauche à droite. ${calc.why}` : wrong || (miss ? miss.text : rien), 'warn', miss && miss.axis);
    p.fails++; saveGame(); offerHelp(p.fails);
  } else toast('Rien de spécial ici.');
}

/* case de la table de Pythagoria sous le détective, ou null */
export function tableCell() {
  const T = W.C.table; if (!T) return null;
  const m = toMath(W.player.x, W.player.y), i = Math.round(m[0]), j = Math.round(m[1]);
  return Math.hypot(m[0] - i, m[1] - j) < 0.42 && i >= 1 && j >= 1 && i <= T.n && j <= T.n ? [i, j] : null;
}

export function walkTo(x, y, cb) {
  if (ASC.ride) return;   /* dans l'ascenseur, on attend l'arrivée */
  const P = W.player, go = (u, v) => NAV.pathAmong(W.npcs.filter(n => !n.hidden), P.x, P.y, u, v); let path = go(x, y);
  if (!path) { const c = NAV.nearest(NAV.cell(x, y)); if (c >= 0) path = go(...NAV.pos(c)); }   /* on a touché un bâtiment ou un arbre : il va juste à côté */
  if (!path) { toast('Le détective ne peut pas aller là.', 'warn'); return; }
  P.path = path; P.pi = 0; P.onArrive = cb || null; S.follow = true; S.dest = path[path.length - 1];
}
