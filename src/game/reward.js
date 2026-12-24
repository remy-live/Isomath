/* Vue « Dans ses pas » (caméra dans le dos du détective) : une récompense.
   Chaque objectif réussi avec 3 étoiles (étape d'enquête, affaire express, affaire du défi) ajoute POV_GAIN secondes
   à une réserve, plafonnée à POV_MAX. La réserve se vide pendant qu'on utilise cette vue, et s'arrête pendant les dialogues.
   Elle est gratuite dans le tutoriel, quand l'enseignant l'impose (vue=derriere) et tant que la barre de debug est ouverte. */
import { CFG } from './config.js';
import { EXPRESS } from './express.js';
import { POV } from './pov.js';
import { SAVE, saveGame } from './save.js';
import { S } from './state.js';

export const POV_GAIN = 120, POV_MAX = 600;

export const povReserve = () => SAVE.pov || (SAVE.pov = { sec: 0, seen: false });

/* La vue ne coûte rien ici */
export const povFree = () => EXPRESS.mode === 'tuto' || CFG.vue === 'derriere' || !!S.debug;   /* la barre de debug a la priorité */

export const povAvailable = () => povFree() || povReserve().sec > 0;

export const fmtReserve = sec => { const s = Math.max(0, Math.ceil(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

/* Après un objectif réussi. Renvoie null (pas de gain), ou { first, text } : first vaut vrai à la toute première récompense. */
export function earnPov(stars) {
  if (stars < 3) return null;
  const r = povReserve(), first = !r.seen;
  r.sec = Math.min(POV_MAX, r.sec + POV_GAIN); r.seen = true; saveGame();
  return { first, text: `👁 +${POV_GAIN / 60} min de vue « Dans ses pas » (réserve : ${fmtReserve(r.sec)})` };
}

/* Page de dialogue qui annonce la toute première récompense. buttons : ceux de la page qu'elle suit ;
   « Essayer maintenant » allume la vue puis fait aussi l'action principale de cette page (affaire suivante…). */
export function povUnlockPage(buttons, tryIt) {
  const main = (buttons || []).find(b => b.cls === 'green'), rest = (buttons || [{ label: 'Plus tard' }]).map(b => ({ ...b, cls: '' }));
  return { who: '👁 Nouvelle vue débloquée : Dans les pas du détective',
    text: `Trois étoiles ! Tu gagnes ${POV_GAIN / 60} minutes de vue « Dans ses pas » : la caméra suit le détective de dos, comme dans un jeu vidéo.\n\nChaque affaire à 3 étoiles en rapporte ${POV_GAIN / 60} de plus (jusqu'à ${POV_MAX / 60} minutes en réserve). Le bouton « Dans ses pas » est à côté des vues « iso » et « dessus ».`,
    buttons: [...rest, { label: '👁 Essayer maintenant', cls: 'green', fn: () => { tryIt(); if (main && main.fn) main.fn(); } }] };
}

/* Fait s'écouler la réserve. Renvoie vrai quand elle vient de se vider (il faut alors quitter la vue). */
export function tickPov(dt, paused) {
  if (!POV.on || povFree() || paused || S.dlg) return false;
  const r = povReserve(); r.sec -= dt;
  if (r.sec > 0) return false;
  r.sec = 0; saveGame(); return true;
}
