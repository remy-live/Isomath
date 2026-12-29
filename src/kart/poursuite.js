/* La poursuite : le voleur s'enfuit en kart, on le rattrape. Un circuit à part (poursuite : l'enquête où elle a lieu ; kart/circuits.js), sans tours ni podium : il a de l'avance, et chaque bonne réponse, avec son turbo, la réduit.
   Le voleur passe toujours aux portes, sans se tromper ; il jette des peaux de banane sur la route. On ne peut pas perdre : il ne s'échappe jamais trop loin, et il finit par se fatiguer.
   KART.fuite : { voleur (son kart), ecart (en carreaux), depart (l'écart du début), peaux : [{ s, d, t }], jette (l'heure de la prochaine), pris }. */
import { clamp } from '../core/util.js';
import { piloter } from './conduite.js';
import { ecartS } from './piste.js';
import { centreFile } from './portes.js';

export const AVANCE = 24, PRIS = 0.95, LOIN = 27, METRES = 5;   /* son avance au départ ; l'écart où on l'attrape ; au-delà, il ralentit pour attendre ; combien de mètres vaut un carreau, pour l'écran */
const FATIGUE = 60;   /* au bout de tant de secondes, il ralentit peu à peu */
const SOUFFLE = 5;   /* tant que le joueur n'a pas répondu juste ce nombre de fois, le voleur repart de plus belle quand on le talonne : une poursuite n'est pas finie en trois calculs. Une fois fatigué, il ne le peut plus */
export const fuir = (voleur, t) => ({ voleur, ecart: AVANCE, depart: AVANCE, peaux: [], jette: t + 5, pris: false });

/* à chaque pas : ce que fait le voleur. justes : les bonnes réponses du joueur, qui l'essoufflent peu à peu ; t : le temps de course ; vmax : la vitesse du joueur ; rnd : le hasard de la course */
export function conduireVoleur(F, piste, justes, vmax, t, rnd) {
  const k = F.voleur, { P, portes } = piste, q = portes.find(p => ((p.s - k.s) % P.len + P.len) % P.len < 8);
  if (q && k.vu !== q) { k.vu = q; k.file = Math.floor(rnd() * P.files); }
  const peur = F.ecart < 5 ? 0.62 : 0.4, vise = q ? centreFile(P, k.file) : P.w * peur * Math.sin(t * (F.ecart < 5 ? 1.5 : 0.6)); k.vise += clamp(vise - k.vise, -0.06, 0.06);
  if (t > F.jette && F.ecart < 26 && F.ecart > 2.5 && portes.every(p => Math.abs(ecartS(P, p.s, k.s)) > 4.5)) { F.peaux.push({ s: (k.s - 0.6 + P.len) % P.len, d: clamp(k.d + (rnd() - 0.5), -P.w + 0.4, P.w - 0.4), t }); if (F.peaux.length > 8) F.peaux.shift(); F.jette = t + 4.5 + rnd() * 3; }
  const las = 1 - 0.0035 * Math.max(0, t - FATIGUE) - 0.008 * justes, attend = clamp(1 - 0.1 * (F.ecart - LOIN), 0.45, 1), sursaut = justes < SOUFFLE && t < FATIGUE ? 1 + 0.5 * clamp((8 - F.ecart) / 3, 0, 1) : 1;
  return { dir: piloter(k, piste, clamp(k.vise, -P.w + 0.28, P.w - 0.28)), vmax: vmax * Math.max(0.72, las) * attend * sursaut };
}
/* le joueur a-t-il roulé sur une peau ? elle disparaît */
export function glisser(F, P, k) { const i = F.peaux.findIndex(p => Math.abs(ecartS(P, p.s, k.s)) < 0.35 && Math.abs(p.d - k.d) < 0.38 && !k.air); if (i < 0) return false; F.peaux.splice(i, 1); return true; }
/* combien d'étoiles pour une poursuite : trois sans une erreur, deux jusqu'à deux erreurs */
export const etoilesFuite = (justes, poses) => (poses - justes === 0 ? 3 : poses - justes <= 2 ? 2 : 1);
