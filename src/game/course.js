/* Course d'orientation d'un site (world/lieu.js : L.course). Le moniteur donne trois balises, chacune par deux petits calculs (son abscisse, son ordonnée).
   L'élève calcule, pose ses balises lumineuses sur le plan du brouillon s'il veut, puis court : une balise est trouvée dès qu'il passe dessus. Le chrono tourne.
   Les points changent à chaque course ; ce sont toujours des points entiers, libres, que l'on peut atteindre à pied. */
import { $ } from '../core/dom.js';
import { fmtFr, mulberry32 } from '../core/util.js';
import { SFX } from './audio.js';
import { fmtPt, toMath } from './coords.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { S } from './state.js';
import { emote, SPEED, W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

export const COURSE = { on: false, t: 0, legs: [], par: 0, round: 0, text: '' };
const N_LEGS = 3, REACH = 0.45, COINS = 2;

export function resetCourse() { COURSE.on = false; COURSE.legs = []; COURSE.t = 0; updateCourseLine(); }

/* Un calcul dont le résultat est v, écrit comme au collège. Avec des nombres négatifs (repère centré), on travaille les relatifs. */
export function calcFor(v, rnd) {
  const k = 2 + Math.floor(rnd() * 5), a = 2 + Math.floor(rnd() * 4), b = 2 + Math.floor(rnd() * 4), forms = [];
  if (v >= 0) {
    forms.push(`${v + k} − ${k}`, `${a} × ${b} − ${a * b - v}`);
    if (v > 0 && v * k <= 60) forms.push(`${v * k} ÷ ${k}`);
    if (v >= 2) { const p = 1 + Math.floor(rnd() * (v - 1)); forms.push(`${p} + ${v - p}`); }
  } else {
    forms.push(`${k} − ${k - v}`, `−${k - v} + ${k}`);
    if (-v * k <= 60) forms.push(`(−${-v * k}) ÷ ${k}`);
  }
  return forms[Math.floor(rnd() * forms.length)];
}

/* Trois points entiers, libres, atteignables, loin les uns des autres et du moniteur */
function pickLegs(C, rnd) {
  const M = C.course, cand = [], [a, b] = C.land;
  for (let x = Math.ceil(a) + 1; x <= b - 1; x++) for (let y = Math.ceil(a) + 1; y <= b - 1; y++) {
    if (!C.inside(x, y) || C.blocked(x, y) || !NAV.free(x, y) || Math.hypot(x - M.x, y - M.y) < 3) continue;
    if ([...W.npcs, ...C.gadgets, ...C.passages].some(o => Math.hypot(o.x - x, o.y - y) < 0.7)) continue;
    const p = NAV.path(M.x, M.y, x, y); if (p && Math.hypot(p[p.length - 1][0] - x, p[p.length - 1][1] - y) < 0.2) cand.push([x, y]);
  }
  const legs = [];
  for (let t = 0; t < 400 && legs.length < N_LEGS && cand.length; t++) { const q = cand[Math.floor(rnd() * cand.length)]; if (legs.every(l => Math.hypot(l.x - q[0], l.y - q[1]) >= 3)) legs.push({ x: q[0], y: q[1] }); }
  return legs.length === N_LEGS ? legs : null;
}

const clues = () => COURSE.legs.map((l, i) => `Balise ${i + 1} : abscisse = ${l.cx} ; ordonnée = ${l.cy}`).join('\n');

export function startCourse() {
  const C = W.C, rnd = mulberry32(C.id.length * 131 + COURSE.round * 977 + 7), legs = pickLegs(C, rnd); COURSE.round++;
  if (!legs) return false;
  let d = 0, from = C.course; for (const l of legs) { d += Math.hypot(l.x - from.x, l.y - from.y); from = l; }
  for (const l of legs) { const m = toMath(l.x, l.y); l.mx = m[0]; l.my = m[1]; l.cx = calcFor(m[0], rnd); l.cy = calcFor(m[1], rnd); l.found = false; }
  COURSE.legs = legs; COURSE.t = 0; COURSE.on = true; COURSE.par = Math.round(d * 1.5 / SPEED.run + 90);   /* le temps d'un bon coureur qui fait quelques détours, plus une minute et demie pour les six calculs */
  updateCourseLine(); SFX.ok(); return true;
}

function finish() {
  const p = prog(W.id), T = COURSE.t, stars = T <= COURSE.par ? 3 : T <= COURSE.par * 1.6 ? 2 : 1, first = !p.course, best = !p.course || T < p.course.best;
  COURSE.on = false; p.course = { best: best ? Math.round(T) : p.course.best, stars: Math.max(stars, (p.course && p.course.stars) || 0) };
  if (first) p.coins += COINS;
  saveGame(); renderProgress(); updateCourseLine(); emote(W.player, 'cheer', 2);
  const sol = COURSE.legs.map((l, i) => `Balise ${i + 1} : ${l.cx} = ${fmtFr(l.mx, 0)} et ${l.cy} = ${fmtFr(l.my, 0)}, donc ${fmtPt(l.x, l.y)}.`).join('\n');
  openDlg([{ who: '🏃 ' + W.C.course.name, text: `« Les trois balises en ${clock(T)} ! ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}${best && !first ? ' Nouveau record !' : ''}${first ? ` +${COINS} 🪙` : ''} »\n\n${sol}` }]);
}

const clock = t => `${Math.floor(t / 60)} min ${String(Math.floor(t % 60)).padStart(2, '0')} s`;

/* Parler au moniteur : lancer la course, ou, en pleine course, relire les calculs ou abandonner */
export function courseTalk(n) {
  const who = '🏃 ' + n.name, p = prog(W.id);
  if (COURSE.on) {
    openDlg([{ who, text: `« Tu cherches encore ? Voici de nouveau mes calculs. »\n\n${clues()}`, buttons: [{ label: 'Je continue', cls: 'green' }, { label: 'J\'abandonne', fn: () => { resetCourse(); toast('Course abandonnée. Reviens voir le moniteur quand tu veux.'); } }] }]);
    return;
  }
  openDlg([{ who, text: `« Une course d'orientation, ça te dit ? Je cache trois balises et je te donne leur position… par un calcul. À toi de trouver chaque abscisse et chaque ordonnée, puis de courir jusqu'au bon point ! Astuce : pose tes balises lumineuses sur le plan du brouillon, elles te guideront. »${p.course ? `\n\nTon record ici : ${clock(p.course.best)} ${'★'.repeat(p.course.stars)}.` : ''}`,
    buttons: [{ label: 'Plus tard' }, { label: 'C\'est parti !', cls: 'green', fn: () => {
      if (!startCourse()) { toast('Pas assez de place ici pour cacher trois balises.', 'warn'); return; }
      openDlg([{ who, text: `« Top chrono ! »\n\n${clues()}\n\nLes calculs restent affichés sous ton objectif.` }]);
    } }] }]);
}

export function tickCourse(dt) {
  if (!COURSE.on || S.dlg) return;
  const P = W.player, was = Math.floor(COURSE.t); COURSE.t += dt;
  for (const [i, l] of COURSE.legs.entries()) if (!l.found && Math.hypot(P.x - l.x, P.y - l.y) < REACH) {
    l.found = true; SFX.ok(); emote(P, 'cheer', 1); toast(`🚩 Balise ${i + 1} trouvée : ${fmtPt(l.x, l.y)} !`, 'ok');
    if (COURSE.legs.every(q => q.found)) { finish(); return; }
  }
  if (Math.floor(COURSE.t) !== was) updateCourseLine();
}

export function updateCourseLine() {
  const el = $('courseLine'); if (!el) return;
  const t = COURSE.on ? `🏃 Course d'orientation : ${COURSE.legs.filter(l => l.found).length}/${COURSE.legs.length} • ${clock(COURSE.t)}\n${COURSE.legs.map((l, i) => `${l.found ? '✔' : '○'} Balise ${i + 1} : x = ${l.cx} ; y = ${l.cy}`).join('\n')}` : '';
  if (t !== COURSE.text) { COURSE.text = t; el.textContent = t; el.classList.toggle('show', !!t); }
}
