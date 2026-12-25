/* Vue « Dans ses pas » (caméra dans le dos du détective) : une récompense.
   Chaque objectif réussi avec 3 étoiles (étape d'enquête, affaire express, affaire du défi) ajoute POV_GAIN secondes
   à une réserve, plafonnée à POV_MAX. La réserve se vide pendant qu'on utilise cette vue, et s'arrête pendant les dialogues.
   Elle est gratuite quand l'enseignant l'impose (vue=derriere) et tant que la barre de debug est ouverte. */
import { CFG } from './config.js';
import { POV } from './pov.js';
import { SAVE, saveGame } from './save.js';
import { S } from './state.js';

export const POV_GAIN = 120, POV_MAX = 600;

export const povReserve = () => SAVE.pov || (SAVE.pov = { sec: 0 });

/* La vue ne coûte rien ici */
export const povFree = () => CFG.vue === 'derriere' || !!S.debug;   /* la barre de debug a la priorité */

export const povAvailable = () => povFree() || povReserve().sec > 0;

export const fmtReserve = sec => { const s = Math.max(0, Math.ceil(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

/* Après un objectif réussi. Renvoie null (pas de gain), ou { text }. La toute première fois, la bulle l'annonce (NEWS, game/bulle.js). */
export function earnPov(stars) {
  if (stars < 3) return null;
  const r = povReserve(); r.sec = Math.min(POV_MAX, r.sec + POV_GAIN); saveGame();
  return { text: `👁 +${POV_GAIN / 60} min` };
}

/* Fait s'écouler la réserve. Renvoie vrai quand elle vient de se vider (il faut alors quitter la vue). */
export function tickPov(dt, paused) {
  if (!POV.on || povFree() || paused || S.dlg) return false;
  const r = povReserve(); r.sec -= dt;
  if (r.sec > 0) return false;
  r.sec = 0; saveGame(); return true;
}
