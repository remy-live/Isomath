/* Refaire une enquête déjà résolue, pour gagner des étoiles ou battre son temps. On n'y perd rien : elle reste résolue, son trophée et la ville suivante aussi,
   et seules les meilleures étoiles et le meilleur temps sont gardés. Les lieux ne bougent pas, mais les calculs changent à chaque reprise (game/variantes.js).
   Dans prog(id) : done (déjà résolue), best (les meilleures étoiles, étape par étape), round (combien de fois on l'a refaite), t (le chrono de la partie en cours, en secondes), time (le record). */
import { QUESTS } from '../cities/index.js';
import { EXPRESS } from './express.js';
import { curStep } from './investigation.js';
import { loadCity } from './loader.js';
import { curProfile, otherSaves } from './profiles.js';
import { emptyBag } from './sacoche.js';
import { isDone, prog, replaying, saveGame, starsIn, starSum } from './save.js';
import { S } from './state.js';
import { tickSuivi } from './suivi.js';
import { W } from './world.js';
import { openDlg } from '../ui/dialog.js';

export const maxStars = id => QUESTS[id].steps.length * 3;
/* « 4 min 05 s », « 48 s » */
export const fmtTime = s => { const n = Math.max(1, Math.round(s)), m = Math.floor(n / 60); return m ? `${m} min${n % 60 ? ` ${String(n % 60).padStart(2, '0')} s` : ''}` : `${n} s`; };

export function replay(id) {
  const p = prog(id); if (!isDone(id)) return; delete p.back;
  Object.assign(p, { done: true, best: starsIn(p), round: (p.round || 0) + 1, redo: {}, step: 0, fails: 0, stars: [], met: [], t: 0, intro: true });
  emptyBag(id); saveGame(); loadCity(id);
}

/* « Refaire l'enquête » : on dit d'abord ce qu'on garde */
export function askReplay(id = W.id) {
  const p = prog(id), n = starSum(p), max = maxStars(id);
  openDlg([{ who: `↺ Refaire : ${QUESTS[id].title}`, text: `Tu as ${n} ★ sur ${max}${p.time ? `, en ${fmtTime(p.time)}` : ''}. Tu gardes tes étoiles et ton trophée : seul le meilleur compte.\nLes calculs changent, et le chrono est lancé. Il s'arrête quand tu lis une fenêtre.`,
    buttons: [{ label: 'Pas maintenant', cls: '', fn: () => {} }, { label: 'C\'est parti !', cls: 'green', fn: () => replay(id) }] }]);
}

/* Le chrono : il part avec l'enquête, et s'arrête pendant qu'on lit une fenêtre ou un menu : on ne gagne rien à lire vite. */
export function tickRun(dt) {
  if (document.querySelector('.modal-backdrop.show')) return; tickSuivi(dt);   /* le temps passé à jouer : pour la page du parent */
  if (EXPRESS.mode !== 'story' || !QUESTS[W.id] || S.dlg || !curStep()) return;
  const p = prog(W.id); if (p.back !== undefined) return;   /* une étape refaite à part ne compte pas dans le temps */
  if (p.t === undefined && p.step === 0) p.t = 0;   /* une enquête commencée avant le chrono n'a pas de temps */
  if (p.t !== undefined) p.t += dt;
}
/* le chrono à montrer : seulement quand on refait une enquête (la première fois, on prend son temps) */
export const runClock = () => (EXPRESS.mode === 'story' && QUESTS[W.id] && replaying(W.id) && prog(W.id).t !== undefined ? `⏱ ${fmtTime(prog(W.id).t)}${prog(W.id).time ? ` • record ${fmtTime(prog(W.id).time)}` : ''}` : '');

/* Le meilleur temps des autres joueurs de l'appareil pour cette enquête : { name, time }, ou null */
export function houseRecord(id) {
  const list = otherSaves().map(o => ({ name: o.name, time: ((o.save.cities || {})[id] || {}).time })).filter(o => o.time).sort((a, b) => a.time - b.time);
  return list[0] || null;
}

/* L'enquête vient de se finir : on garde le meilleur. Rend ce qu'il faut en dire. */
export function finishRun(id) {
  const p = prog(id), again = !!p.done, was = starSum({ best: p.best }), now = starSum({ stars: p.stars }), t = p.t, old = p.time;
  p.best = starsIn(p); p.done = true; if (t !== undefined && (!old || t < old)) p.time = t; delete p.t; saveGame();
  const other = houseRecord(id), max = maxStars(id), lines = [`${now} ★ sur ${max}`];
  if (again && now > was) lines[0] += ` : ${now - was} de plus qu'avant !`; else if (again && now < was) lines[0] += `. Tu gardes tes ${was} ★.`;
  if (t !== undefined) {
    const mine = old && t < old ? ' Ton record est battu !' : old ? ` Ton record : ${fmtTime(old)}.` : '';
    const house = !other || !curProfile() ? '' : p.time < other.time ? (t === p.time ? ' C\'est aussi le record de la maison !' : '') : ` Record de la maison : ${fmtTime(other.time)}, par ${other.name}.`;
    lines.push(`Ton temps : ${fmtTime(t)}.${mine}${house}`);
  }
  return { text: lines.join('\n'), again };
}
