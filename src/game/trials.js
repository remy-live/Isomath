/* ★ Épreuves : certains bâtiments ont une porte (C.doors, voir cities/_modele.js). On y « entre » avec le bouton d'action :
   une épreuve de trois questions, tirées au hasard, sur le thème du lieu. Chaque bonne réponse vaut une étoile ;
   le meilleur score est gardé (prog(id).trials) et chaque étoile gagnée pour la première fois rapporte une pièce.
   Pour ajouter une épreuve : une entrée dans TRIALS, puis { trial: 'clé' } sur une porte. Chaque question vient de mkQ (réponse calculée). */
import { mkQ, rint } from './questions.js';
import { prog, saveGame } from './save.js';
import { W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress } from '../ui/hud.js';

const pick = a => a[rint(0, a.length - 1)];

export const TRIALS = {
  biblio: { title: 'La Bibliothèque', icon: '📚', intro: "Des rayonnages jusqu'au plafond. La bibliothécaire sourit : « Trois questions pour ranger mes livres, détective ! »", make() {
    const n = rint(1, 9), k = rint(3, 9), p = pick([120, 160, 200, 240, 360]);
    return [
      mkQ(`Quatre livres portent les cotes ${n},5 ; ${n},45 ; ${n},09 et ${n},4. Quelle est la plus grande ?`, n + 0.5, [n + 0.45, n + 0.09, n + 0.4], `${n},5 = ${n},50 : c'est plus que ${n},45, que ${n},40 et que ${n},09.`),
      mkQ(`Chaque étagère porte 12 livres. Combien de livres sur ${k} étagères ?`, 12 * k, [12 + k, 10 * k, 12 * k + 12], `${k} × 12 = ${12 * k}.`),
      mkQ(`Un livre a ${p} pages. Tu en as lu le quart. Combien de pages te reste-t-il à lire ?`, p * 3 / 4, [p / 4, p / 2, p - 4], `Le quart : ${p} ÷ 4 = ${p / 4} pages lues. Il en reste ${p} − ${p / 4} = ${p * 3 / 4}.`)
    ];
  } },
  horloger: { title: "L'Horlogerie", icon: '🕰️', intro: "Tic, tac, tic, tac… Des dizaines de pendules. L'horloger lève les yeux : « Voyons si tu sais lire l'heure et les angles ! »", make() {
    const h = rint(1, 6), k = rint(1, 4), m = pick([5, 10, 15, 20, 30, 45]);
    return [
      mkQ(`Il est ${h} h pile. Quel angle forment les deux aiguilles ?`, 30 * h, [6 * h, 15 * h, 90 + 30 * h], `Entre deux chiffres du cadran : 360° ÷ 12 = 30°. À ${h} h : ${h} × 30° = ${30 * h}°.`, '°'),
      mkQ(`Combien de minutes y a-t-il dans ${k} h et quart ?`, 60 * k + 15, [60 * k + 25, 100 * k + 15, 60 * k + 4], `${k} × 60 = ${60 * k} minutes, plus un quart d'heure (15 minutes) : ${60 * k + 15}.`, ' min'),
      mkQ(`La grande aiguille fait un tour complet (360°) en 60 minutes. De quel angle tourne-t-elle en ${m} minutes ?`, 6 * m, [m, 60 - m, 360 - 6 * m], `En 1 minute : 360° ÷ 60 = 6°. En ${m} minutes : ${m} × 6° = ${6 * m}°.`, '°')
    ];
  } },
  atelier: { title: "L'Atelier du géomètre", icon: '📐', intro: "Règles, équerres et compas partout. Le géomètre te tend une craie : « Trois figures, trois calculs ! »", make() {
    const a = rint(3, 9), b = rint(2, 8), c = 2 * rint(2, 5), d = rint(3, 9), A = 10 * rint(3, 7), B = 10 * rint(2, 6);
    return [
      mkQ(`Un rectangle mesure ${a} cm sur ${b} cm. Quel est son périmètre ?`, 2 * (a + b), [a * b, a + b, 2 * a + b], `Périmètre : 2 × (${a} + ${b}) = ${2 * (a + b)} cm.`, ' cm'),
      mkQ(`Un triangle rectangle a ses deux côtés de l'angle droit qui mesurent ${c} cm et ${d} cm. Quelle est son aire ?`, c * d / 2, [c * d, c + d, 2 * (c + d)], `C'est la moitié d'un rectangle de ${c} cm sur ${d} cm : ${c} × ${d} ÷ 2 = ${c * d / 2} cm².`, ' cm²'),
      mkQ(`Dans un triangle, deux angles mesurent ${A}° et ${B}°. Combien mesure le troisième ?`, 180 - A - B, [360 - A - B, A + B, 90 - B], `La somme des trois angles vaut 180° : 180 − ${A} − ${B} = ${180 - A - B}°.`, '°')
    ];
  } },
  observatoire: { title: "L'Observatoire", icon: '🔭', intro: "Sous la coupole, une grande lunette pointe vers le ciel. L'astronome chuchote : « Trois questions avant de regarder les étoiles ! »", make() {
    const k = rint(3, 9), m = pick([5, 10, 12, 15, 20]), a = 10 * rint(3, 7), b = 10 * rint(2, 6);
    return [
      mkQ(`L'observatoire est à l'altitude 24 m. Sa cave est à l'altitude −${k} m. Quel est l'écart entre les deux ?`, 24 + k, [24 - k, k, 26 + k], `De −${k} m à 0 m : ${k} m. De 0 m à 24 m : 24 m. En tout : ${k} + 24 = ${24 + k} m.`, ' m'),
      mkQ(`Cette nuit, on voit une étoile filante toutes les ${m} minutes. Combien en voit-on en une heure ?`, 60 / m, [60 - m, 60 + m, 6 * m], `Une heure, c'est 60 minutes : 60 ÷ ${m} = ${60 / m}.`),
      mkQ(`La lunette a tourné de ${a}°, puis encore de ${b}°. De combien de degrés doit-elle encore tourner pour avoir fait un demi-tour (180°) ?`, 180 - a - b, [360 - a - b, 180 - a, 185 - b], `Elle a déjà tourné de ${a} + ${b} = ${a + b}°. Il manque 180 − ${a + b} = ${180 - a - b}°.`, '°')
    ];
  } },
  tresor: { title: 'La Salle du Trésor', icon: '🔐', intro: "Une lourde porte blindée, et un cadran à trois chiffres. Sur un papier : « Chaque calcul donne un chiffre du code. »", make() {
    const a = rint(2, 9), b = rint(2, 5), c = rint(2, 5), u = rint(6, 12), v = rint(2, 5), n = rint(3, 9), x = rint(2, 9);
    return [
      mkQ(`Premier nombre du code : ${a} + ${b} × ${c} = ?`, a + b * c, [(a + b) * c, a * b + c, a + b + c], `La multiplication d'abord : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`),
      mkQ(`Deuxième nombre : (−${u}) + ${v} = ?`, v - u, [u + v, u - v, -u - v], `On part de −${u} et on avance de ${v} : on arrive à ${v - u < 0 ? '−' + (u - v) : v - u}.`),
      mkQ(`Troisième nombre : quel nombre faut-il multiplier par ${n} pour obtenir ${n * x} ?`, x, [n * x - n, x + 1, n], `${n * x} ÷ ${n} = ${x}, car ${n} × ${x} = ${n * x}.`)
    ];
  } }
};

/* meilleur score d'une porte (0 à 3) */
export const trialBest = door => ((prog(W.id).trials || {})[door.trial] || 0);

/* La porte à portée du détective, ou null */
export function doorAction() {
  const P = W.player, d = (W.C.doors || []).find(q => Math.hypot(q.x - P.x, q.y - P.y) < 0.6);
  return d ? { kind: 'door', o: d, label: `🚪 Entrer : ${d.name}` } : null;
}

export function enterDoor(door) {
  const T = TRIALS[door.trial], qs = T.make(); let good = 0;
  const pages = [{ who: `${T.icon} ${T.title}`, text: `${T.intro}\n\nTrois questions : une étoile par bonne réponse. Meilleur score ici : ${'★'.repeat(trialBest(door))}${'☆'.repeat(3 - trialBest(door))}` }];
  qs.forEach((Q, i) => { Q.onAnswer = ok => { if (ok) good++; }; pages.push({ who: `${T.icon} ${T.title} — question ${i + 1}/3`, text: Q.q, quiz: Q }); });
  openDlg(pages, () => {
    const p = prog(W.id), best = trialBest(door), gain = Math.max(0, good - best);
    if (gain) { (p.trials || (p.trials = {}))[door.trial] = good; p.coins += gain; saveGame(); renderProgress(); }
    openDlg([{ who: `${T.icon} ${T.title}`, text: `${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} sur 3 : ${'★'.repeat(good)}${'☆'.repeat(3 - good)}${gain ? `\n+${gain} 💰` : good < 3 ? '\nReviens tenter les 3 étoiles : les questions changent à chaque fois.' : ''}` }]);
  });
}
