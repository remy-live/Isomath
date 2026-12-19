/* Enquête : étapes, témoins, objets à regarder, passants, bouton d'action. */
import { CITY_DEFS, CITY_ORDER, NB_TXT, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { clamp, TAU } from '../core/util.js';
import { SFX } from './audio.js';
import { fmtPt, toWorld } from './coords.js';
import { catAction, doCatAction, EXPRESS, expressSolve, expressStep, expressWrong } from './express.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { ASK_INTROS, CHATS, QGEN } from './questions.js';
import { isDone, prog, saveGame } from './save.js';
import { S } from './state.js';
import { TUTO, tutoSolved, tutoStep } from './tuto.js';
import { W } from './world.js';
import { nextDlg, openDlg } from '../ui/dialog.js';
import { foldCardOnSmall, renderCityBtns, updateCard } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

export const curStep = () => {
  if (EXPRESS.mode === 'tuto') return tutoStep();
  if (EXPRESS.mode !== 'story') return expressStep();
  const q = QUESTS[W.id], p = prog(W.id); return p.step < q.steps.length ? q.steps[p.step] : null;
};

export function burstConfetti(wx, wy) {
  const cols = ['#1f6feb', '#d13448', '#15803d', '#f59e0b', '#6d28d9', '#ec4899'];
  for (let i = 0; i < 46; i++) { const a = Math.random() * TAU, spd = 90 + Math.random() * 210; S.confetti.push({ wx, wy, x: null, y: 0, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 120, s: 5 + Math.random() * 4, col: cols[i % cols.length], a: 1 }); }
}

export function solveStep() {
  if (EXPRESS.mode === 'tuto') { tutoSolved(); return; }
  if (EXPRESS.mode !== 'story') { expressSolve(); return; }
  const q = QUESTS[W.id], p = prog(W.id), st = q.steps[p.step], last = p.step === q.steps.length - 1, t = toWorld(st.at), P = W.player;
  S.proof = st.proof ? { prims: st.proof, t: 0 } : null; S.wrong = null; S.quizFails = 0; P.path = null;
  const n = st.who && W.npcs.find(k => k.id === st.who.id);
  if (n) { n.hidden = false; n.talking = true; P.yaw = Math.atan2(n.y - P.y, n.x - P.x); }
  SFX.ok(); burstConfetti(t[0], t[1]);
  const pages = [{ who: st.who ? '💬 ' + st.who.name : '🔍 Indice trouvé — ' + fmtPt(t[0], t[1]), text: st.found }];
  if (st.quiz) pages.push({ who: st.who ? '❓ ' + st.who.name : '❓ Question du détective', text: st.quiz.q, quiz: st.quiz });
  openDlg(pages, () => {
    if (n) n.talking = false;
    p.stars[p.step] = clamp(3 - p.fails - S.quizFails, 1, 3); p.step++; p.fails = 0; saveGame(); updateCard(); renderCityBtns();
    if (last) chapterDone(); else { toast('Nouvel indice ! Lis la fiche d\'enquête.', 'ok'); $('caseCard').classList.remove('collapsed'); $('btnFoldCase').textContent = '−'; }
  });
}

export function chapterDone() {
  const q = QUESTS[W.id], p = prog(W.id), got = p.stars.reduce((a, b) => a + (b || 0), 0), max = q.steps.length * 3;
  const next = CITY_ORDER.find(id => !isDone(id)), all = !next;
  burstConfetti(W.player.x, W.player.y);
  const text = all ? `Tu as retrouvé ${q.piece}… et le Compas d'Or est entièrement reconstitué ! Les ${NB_TXT} voleurs sont démasqués. Bravo, détective : ${got} étoiles sur ${max} dans cette ville.`
    : `Affaire résolue ! Tu récupères ${q.piece} du Compas d'Or : ${got} étoiles sur ${max}. La piste continue dans une autre ville…`;
  const buttons = [{ label: 'Rester ici', cls: '' }];
  if (next) buttons.push({ label: `Aller à ${CITY_DEFS[next].label} →`, cls: 'green', fn: () => loadCity(next) });
  openDlg([{ who: all ? "🏆 Le Compas d'Or est complet !" : '🏆 ' + q.title, text, buttons }]);
}

export function nearNpc(r = 0.8) {
  const P = W.player; let best = null, bd = r;
  for (const n of W.npcs) { if (n.hidden) continue; const d = Math.hypot(n.x - P.x, n.y - P.y); if (d < bd) { bd = d; best = n; } }
  return best;
}

/* Ce que le bouton d'action fera ici (même ordre de priorité que doAction) */
export function findInteract() {
  const ca = catAction(); if (ca) return ca;   /* Pythagoria : poser ou reprendre un chat */
  const P = W.player, st = curStep(), n = nearNpc();
  if (st) { const t = toWorld(st.at); if (Math.hypot(P.x - t[0], P.y - t[1]) <= (st.r || 0.55) || (n && st.who && n.id === st.who.id)) return { kind: 'solve' }; }
  if (n) return { kind: 'npc', o: n, label: `💬 Parler : ${n.name}` };
  let bw = null, bd = 0.7;
  for (const w of W.walkers) { const d = Math.hypot(w.x - P.x, w.y - P.y); if (d < bd) { bd = d; bw = w; } }
  if (bw) { const asked = prog(W.id).asked.includes(bw.idx); return { kind: 'walker', o: bw, label: bw.quiz && !asked ? '🙋 Répondre à sa question' : '💬 Parler au passant' }; }
  let bl = null, br = 1;
  for (const l of W.C.looks) { const q = Math.hypot(l.x - P.x, l.y - P.y) / l.r; if (q < br) { br = q; bl = l; } }
  if (bl) return { kind: 'look', o: bl, label: `👁 Regarder : ${bl.name}` };
  return { kind: 'inspect' };
}

export function talkWalker(w) {
  const P = W.player, p = prog(W.id);
  w.talking = true; w.path = null; P.yaw = Math.atan2(w.y - P.y, w.x - P.x); TUTO.ev.walker = true;
  const done = () => { w.talking = false; w.wait = 1.2; };
  if (w.quiz && !p.asked.includes(w.idx)) {
    const Q = QGEN[Math.floor(Math.random() * QGEN.length)]();
    p.asked.push(w.idx); saveGame();       /* la question est « consommée » dès qu'elle est posée */
    Q.onAnswer = good => { if (good) { p.coins++; saveGame(); renderCityBtns(); } };
    openDlg([{ who: '🙋 Un passant', text: ASK_INTROS[Math.floor(Math.random() * ASK_INTROS.length)] + ' ' + Q.q, quiz: Q }], done);
  } else {
    const text = w.quiz ? '« On a déjà parlé, détective ! Une question, pas plus. Bonne enquête ! »' : CHATS[Math.floor(Math.random() * CHATS.length)];
    openDlg([{ who: '💬 Un passant', text }], done);
  }
}

export function doAction(forceInspect) {
  SFX.ensure();
  if (S.dlg) { nextDlg(); return; }
  let it = findInteract(); const P = W.player, st = curStep();
  if (forceInspect === true && it.kind !== 'solve') it = { kind: 'inspect' };
  if (it.kind === 'solve') { solveStep(); return; }
  if (it.kind === 'place' || it.kind === 'pick') { doCatAction(it); return; }
  if (it.kind === 'npc') {
    const n = it.o, q = QUESTS[W.id], p = prog(W.id), own = q.steps[n.step];
    if (n.express) { P.yaw = Math.atan2(n.y - P.y, n.x - P.x); openDlg([{ who: '🐾 ' + n.name, text: '« Bon, d\'accord, tu m\'as eu… Je rends tout et je file au commissariat. »' }]); return; }
    n.talking = true; P.yaw = Math.atan2(n.y - P.y, n.x - P.x);
    const text = n.step < p.step ? own.found : (n.cat ? '« Miaou ? »' : '« Bonjour, détective ! Je n\'ai rien remarqué d\'anormal pour l\'instant… Suis bien tes indices. »');
    openDlg([{ who: '💬 ' + n.name, text }], () => { n.talking = false; });
    return;
  }
  if (it.kind === 'walker') { talkWalker(it.o); return; }
  if (it.kind === 'look') {
    P.yaw = Math.atan2(it.o.y - P.y, it.o.x - P.x); P.anim = 'inspect'; P.animT = 0.9;
    openDlg([{ who: '👁 ' + it.o.name, text: it.o.text }]);
    return;
  }
  P.anim = 'inspect'; P.animT = 0.8;
  if (st) {
    S.wrong = { x: P.x, y: P.y, t: 2.2 }; SFX.warn();
    toast(`Rien d'anormal au point ${fmtPt(P.x, P.y)}… Relis l'indice.`, 'warn');
    if (EXPRESS.mode === 'express' || EXPRESS.mode === 'daily') expressWrong();
    else if (EXPRESS.mode === 'tuto') { /* le tutoriel ne compte pas les essais */ }
    else { const p = prog(W.id); p.fails++; if (p.fails >= 2) $('caseHint').classList.add('show'); }
  } else toast('Rien de spécial ici.');
}

export function walkTo(x, y, cb) {
  const P = W.player, path = NAV.path(P.x, P.y, x, y);
  if (!path) { toast('Le détective ne peut pas aller là.', 'warn'); return; }
  P.path = path; P.pi = 0; P.onArrive = cb || null; S.follow = true; S.dest = path[path.length - 1];
  foldCardOnSmall();
}
