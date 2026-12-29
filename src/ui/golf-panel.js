/* Le golf à l'écran (game/golf.js) : la barre où l'on règle l'angle et la distance, la vue de dessus pendant que l'on vise (le rapporteur y est juste) et en relief pendant que la balle vole, puis le score de chaque trou, en nombre relatif. */
import { CITY_DEFS } from '../cities/index.js';
import { $, ecranH, ecranL } from '../core/dom.js';
import { BASE_SCALE, typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { toWorld } from '../game/coords.js';
import { setMode } from '../game/express.js';
import { balle, commencerGolf, commencerTrou, enRelatif, finirPartie, frapper, GOLF, golfSave, longueur, nomScore, quitterGolf, reglerAngle, reglerDistance, total, trouDe } from '../game/golf.js';
import { loadCity } from '../game/loader.js';
import { CAM_KEYS } from '../game/maison.js';
import { setPlan } from '../game/plan.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { makeCamera } from '../render/gl.js';
import { rayonRapporteur } from '../render/golf-marks.js';
import { openDlg } from './dialog.js';
import { renderProgress } from './hud.js';
import { PITCH_MAX, setPov } from './input.js';

const V = { cam: null, vise: null, dernier: '', monde: null };   /* monde : le terrain où la partie a commencé ; rechargé (on refait l'enquête) ou quitté, la partie s'arrête */
/* de l'accueil : on va au golf, et on joue tout de suite */
export function openGolf() { setMode('story'); if (W.id !== 'golf') loadCity('golf', { quiet: true, snap: true }); jouerGolf(); }
export function jouerGolf() {
  setPov(false); setPlan(false); V.cam ||= Object.fromEntries(CAM_KEYS.map(k => [k, S[k]])); W.frozen = true; W.player.path = null; GOLF.apres = apresTrou;
  document.body.classList.add('placing', 'au-golf'); $('golfBar').hidden = false; commencerGolf(); V.vise = null; V.monde = W.C; tickGolfVue();
}
export function arreterGolf() {
  if (!GOLF.on) return; quitterGolf(); $('golfBar').hidden = true; document.body.classList.remove('placing', 'au-golf'); W.frozen = !!S.dlg;
  if (V.cam) { const { cx, cy, zoom, yaw, pitch } = S, d = CITY_DEFS[W.id]; Object.assign(S, V.cam, { cx, cy, zoom, yaw, pitch, follow: true, tYaw: d.yaw, tPitch: d.pitch }); V.cam = null; } renderProgress();
}

/* la vue : de dessus, avec la balle et le drapeau dans la place que laisse la barre ; en vol, en relief, derrière la balle */
function cadrer() {
  const t = trouDe(), [bx, by] = toWorld(GOLF.b), [fx, fy] = toWorld(t.a), w = ecranL(), h = ecranH(), B = $('golfBar').getBoundingClientRect(), J = $('jeu').getBoundingClientRect(), cote = B.left - J.left > w * 0.35, aw = cote ? B.left - J.left : w, ah = cote ? h : B.top - J.top;
  /* autour de la balle il faut la place du rapporteur, autour du drapeau celle de son étiquette : à l'échelle s, la boîte qui les contient, comptée depuis la balle */
  const R = rayonRapporteur(w, h) + 8, dx = fx - bx, dy = by - fy, s = Math.min(1.7 * BASE_SCALE, Math.max(0.25 * BASE_SCALE, Math.min((aw - R - 34) / Math.max(1, Math.abs(dx)), (ah - R - 54) / Math.max(1, Math.abs(dy))))), X = [Math.min(-R, dx * s - 34), Math.max(R, dx * s + 34)], Y = [Math.min(-R, dy * s - 54), Math.max(R, dy * s + 24)];
  Object.assign(S, { follow: false, showGrid: true, showAxes: false, tYaw: 0, tPitch: PITCH_MAX, tZoom: s / BASE_SCALE });
  const ux = aw / 2 - (X[0] + X[1]) / 2, uy = ah / 2 - (Y[0] + Y[1]) / 2, c = makeCamera(0, PITCH_MAX, bx, by, 0, s, w / 2, h * 0.52, w, h).unproj(w - ux, h * 1.04 - uy, 0); S.tCx = c.x; S.tCy = c.y;   /* (ux ; uy) : où la balle doit tomber à l'écran */
}
export function tickGolfVue() {
  if (!GOLF.on) return; if (W.C !== V.monde) { arreterGolf(); return; }
  W.frozen = true; if (S.dlg) return;   /* pendant les questions, la vue ne bouge plus */
  if (GOLF.scores.length > GOLF.i) { arreterGolf(); return; }   /* « Plus tard », devant le total : la partie s'arrête là */
  const cle = GOLF.vol ? 'vol' : `${GOLF.i}/${GOLF.coups}/${ecranL()}x${ecranH()}`;
  if (GOLF.vol) { const [x, y] = balle(), q = toWorld([x, y]); if (V.vise !== cle) { const g = GOLF.angle * Math.PI / 180; Object.assign(S, { tPitch: 0.8, tYaw: S.yaw + Math.atan2(Math.sin(0.5 - S.yaw), Math.cos(0.5 - S.yaw)) + 0.2 * Math.cos(g), tZoom: Math.max(1.1, S.tZoom) }); } S.tCx = q[0]; S.tCy = q[1]; }
  else if (V.vise !== cle) cadrer();
  V.vise = cle; ecrire();
}
function ecrire() {
  const t = trouDe(), k = [GOLF.i, GOLF.coups, GOLF.angle, GOLF.dist, GOLF.maxi, !!GOLF.vol, GOLF.mot].join('|'); if (k === V.dernier) return; V.dernier = k;
  $('golfTrou').textContent = typo(`Trou ${GOLF.i + 1} • par ${t.par} • ${longueur(t)} m`); $('golfVent').textContent = t.vent ? typo(`Vent : ${enRelatif(t.vent)} m`) : '';
  $('golfMot').textContent = typo(GOLF.mot || (GOLF.vol ? 'La balle vole…' : '')); $('golfMot').className = GOLF.ton; $('golfAngleV').textContent = `${GOLF.angle}°`; $('golfDistV').textContent = typo(`${GOLF.dist} m`);
  $('golfAngle').value = GOLF.angle; $('golfDist').max = GOLF.maxi; $('golfDist').value = GOLF.dist; $('golfBar').classList.toggle('vole', !!GOLF.vol); $('btnGolfFrapper').textContent = GOLF.coups ? `Frapper le coup ${GOLF.coups + 1}` : 'Frapper !';
}

/* ---------- les scores ---------- */
const cls = v => (v < 0 ? 'moins' : v > 0 ? 'plus' : '');
export const carteGolf = () => { const T = W.C.golf.trous; return `<table class="dlg-table carte-golf"><tr><th>Trou</th>${T.map((_, i) => `<td>${i + 1}</td>`).join('')}</tr><tr><th>Par</th>${T.map(t => `<td>${t.par}</td>`).join('')}</tr><tr><th>Coups</th>${T.map((t, i) => `<td>${GOLF.scores[i] === undefined ? '' : t.par + GOLF.scores[i]}</td>`).join('')}</tr><tr><th>Score</th>${T.map((_, i) => `<td class="${cls(GOLF.scores[i])}">${GOLF.scores[i] === undefined ? '' : enRelatif(GOLF.scores[i])}</td>`).join('')}</tr></table>`; };
/* un trou est fini : combien de coups de plus ou de moins que le par ? */
function apresTrou(mot, v) {
  const t = trouDe(), n = t.par + v, faux = [...new Set([-v, v + 1, n, v - 1])].filter(x => x !== v).slice(0, 2), L = [v, ...faux].sort((a, b) => a - b), dernier = GOLF.i === W.C.golf.trous.length - 1;
  openDlg([{ who: `⛳ Trou ${GOLF.i + 1}`, tale: mot, text: `${n} coup${n > 1 ? 's' : ''}, pour un par ${t.par}. Quel est ton score ?`, quiz: { q: '', opts: L.map(enRelatif), ok: L.indexOf(v), why: `${n} − ${t.par} = ${enRelatif(v)} : c'est ${nomScore(v)}.` } }], () => { if (!GOLF.on) return; if (dernier) bilan(); else { commencerTrou(GOLF.i + 1); SFX.click(); } });
}
function bilan() {
  const t = total(), somme = GOLF.scores.map((v, i) => (i && v < 0 ? `(${enRelatif(v)})` : i ? String(v) : enRelatif(v).replace('+', ''))).join(' + '); let neuf = false;
  openDlg([{ who: '⛳ La carte de score', html: carteGolf(), text: 'Additionne tes cinq scores. Quel est ton total ?', num: { answer: t, signed: true, hint: 'Regroupe d\'abord les scores positifs, puis les scores négatifs.', onGood: tries => (tries ? 2 : 5) } }], () => {
    neuf = finirPartie(); const s = golfSave(), autre = n => `${enRelatif(n)}${n === 0 ? ' : pile le par' : ''}`;
    openDlg([{ who: '🏆 Partie finie', html: carteGolf(), text: `${typo(somme)} = ${enRelatif(t).replace('+', '')}.\nTon total : ${autre(t)}. ${neuf ? s.parties > 1 ? 'Nouveau record !' : 'C\'est ton premier record : au golf, le plus petit total gagne.' : `Ton record : ${autre(s.best)}.`}`, buttons: [{ label: 'Rejouer', cls: '', fn: () => jouerGolf() }, { label: 'Continuer', cls: 'green', fn: arreterGolf }] }]);
  });
}

export function bindGolf() {
  $('golfAngle').addEventListener('input', e => { reglerAngle(+e.target.value); ecrire(); }); $('golfDist').addEventListener('input', e => { reglerDistance(+e.target.value); ecrire(); });
  /* − et + : un pas à chaque appui, puis de plus en plus vite tant qu'on reste appuyé */
  for (const b of $('golfBar').querySelectorAll('[data-d]')) { let h = 0, n = 0; const pas = () => { const d = +b.dataset.d * (n > 24 ? 5 : 1); if (b.parentNode.dataset.r === 'angle') reglerAngle(GOLF.angle + d); else reglerDistance(GOLF.dist + d); ecrire(); n++; }, fin = () => { clearInterval(h); h = 0; };
    b.addEventListener('pointerdown', e => { e.preventDefault(); fin(); n = 0; SFX.click(); pas(); h = setInterval(() => { if (++n > 5) pas(); }, 70); }); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, fin); b.addEventListener('click', e => { if (e.detail === 0) pas(); }); }
  $('btnGolfFrapper').addEventListener('click', () => { if (!GOLF.vol && !S.dlg) frapper(); }); $('btnGolfStop').addEventListener('click', () => { SFX.click(); arreterGolf(); });
}
/* au clavier : ← → l'angle, ↑ ↓ la distance (avec Maj : 10 à la fois), Entrée frappe, Échap arrête */
export function golfKey(e) {
  const k = e.shiftKey ? 10 : 1; if (S.dlg) return false;
  if (e.code === 'ArrowLeft') reglerAngle(GOLF.angle + k); else if (e.code === 'ArrowRight') reglerAngle(GOLF.angle - k); else if (e.code === 'ArrowUp') reglerDistance(GOLF.dist + k); else if (e.code === 'ArrowDown') reglerDistance(GOLF.dist - k); else if (e.code === 'Enter' || e.code === 'Space') { if (!GOLF.vol && !e.repeat) frapper(); } else if (e.code === 'Escape') arreterGolf(); else return false;
  e.preventDefault(); ecrire(); return true;
}
