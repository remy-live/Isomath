/* La présentation du jeu, pour un joueur qui arrive : quelques pages très courtes qui disent qui l'on est et ce qu'on cherche,
   puis l'entraînement pas à pas (game/tuto.js), où ce qu'il faut toucher clignote. À la fin seulement, le menu. On peut la passer. */
import { $ } from '../core/dom.js';
import { SFX } from './audio.js';
import { profileSeen } from './profiles.js';
import { startTuto, TUTO } from './tuto.js';
import { closeDlg, openDlg } from '../ui/dialog.js';
import { openHome } from '../ui/hud.js';

export function startWelcome(name) {
  SFX.ensure(); $('homeModal').classList.remove('show'); document.body.classList.add('started'); closeDlg(true);
  TUTO.first = true; startTuto();
  openDlg([
    { who: '🕵️ Bienvenue, ' + name + ' !', text: 'Tu es détective à Géomé-Ville.\nLe Compas d\'Or a été volé, morceau par morceau ! Pour le retrouver, tu vas suivre la piste du voleur de ville en ville.' },
    { who: '🗺️ Le secret des détectives', text: 'Dans chaque ville, le sol est quadrillé. Chaque point a deux nombres : son abscisse, puis son ordonnée.\nLes indices te donnent ces deux nombres. À toi de trouver le bon point !' },
    { who: '⭐ Les étoiles', text: 'Chaque étape rapporte jusqu\'à 3 étoiles. Une erreur ou un indice demandé en coûte une.\nRien ne presse : mieux vaut calculer que chercher au hasard.' },
    { who: '🎓 D\'abord, l\'entraînement', text: 'Je te montre tout, pas à pas. Lis la consigne sur la fiche jaune, en haut à gauche : ce qu\'il faut toucher clignote en orange.',
      buttons: [{ label: 'Passer', cls: '', fn: () => { TUTO.first = false; profileSeen(); openHome(); } }, { label: 'C\'est parti →', cls: 'green', fn: () => {} }] }
  ]);
}
