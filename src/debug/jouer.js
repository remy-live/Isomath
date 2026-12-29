/* Les onglets « Jouer » (tous les modes, à la demande) et « Réglages » (l'ambiance, ce que l'on affiche, les gains). */
import { CITY_DEFS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { bouton, case_, elt, groupe, lancerModele, liberer, liste, rangee, ZONE } from './outils.js';
import { openTestTable } from './tableau.js';
import { CHAPTERS } from '../game/adventure-chapters.js';
import { ADV, advChapters, advGoto, advSave, advSkip } from '../game/adventure.js';
import { refreshLife } from '../game/etages.js';
import { TEMPLATES, TIER_LVL } from '../game/express-cases.js';
import { EXPRESS, exSave, setMode } from '../game/express.js';
import { FETES } from '../game/fetes.js';
import { commencerTrou, coupParfait, frapper, GOLF, reglerAngle, reglerDistance } from '../game/golf.js';
import { auHasard, entrerPerso, MONDES_PERSO } from '../game/invente.js';
import { LECONS, startLesson } from '../game/lecons.js';
import { loadCity } from '../game/loader.js';
import { earnPov } from '../game/reward.js';
import { resetSave, saveGame } from '../game/save.js';
import { S } from '../game/state.js';
import { THEMES } from '../game/themes.js';
import { W } from '../game/world.js';
import { WEATHERS } from '../render/weather.js';
import { applyDesign, applyFete } from '../ui/design.js';
import { openGolf } from '../ui/golf-panel.js';
import { renderProgress } from '../ui/hud.js';
import { openInvente } from '../ui/invente-panel.js';
import { openGrandPrix } from '../ui/kart-panel.js';

const jouer = f => () => { liberer(); f(); ZONE.montrerJeu(); }, CHOIX = { modele: '', niveau: 1, monde: 'plage' };

export function ongletJouer(corps) {
  CHOIX.modele ||= TEMPLATES[0].id;
  const m = EXPRESS.mode, on = k => ({ className: `z-btn${m === k ? ' on' : ''}` });
  corps.append(groupe('Mode', rangee(bouton('Grande enquête', jouer(() => setMode('story')), on('story')), bouton('Affaire express', jouer(() => { if (CITY_DEFS[W.id].place) { setMode('story'); loadCity('grid', { quiet: true }); } setMode('express'); }), on('express')), bouton('Aventure', jouer(() => setMode('aventure')), on('aventure')), bouton('Défi du jour', jouer(() => setMode('daily')), on('daily')), bouton('Le départ guidé', jouer(() => setMode('depart')), on('depart')), bouton('Grand Prix', jouer(() => openGrandPrix())))));
  corps.append(groupe('Tout le jeu en un tableau', rangee(bouton('Tableau de test', openTestTable, { className: 'z-btn fort' }), elt('small', { textContent: 'chaque étape, chapitre, modèle, circuit (Ctrl+Maj+E)' }))));
  corps.append(groupe('Une affaire express', rangee(liste(TEMPLATES.map(t => [t.id, `${t.id}${t.table ? ' (Pythagoria)' : ''}`]), CHOIX.modele, v => { CHOIX.modele = v; }), liste([1, 2, 3].map(k => [k, TIER_LVL[k]]), CHOIX.niveau, v => { CHOIX.niveau = Number(v); }), bouton('Générer', () => { if (lancerModele(TEMPLATES.find(t => t.id === CHOIX.modele), CHOIX.niveau)) ZONE.montrerJeu(); }, { className: 'z-btn fort' }))));
  corps.append(groupe('L\'aventure des nombres', rangee(liste(advChapters(), m === 'aventure' ? ADV.i : advSave().cur, v => jouer(() => advGoto(Number(v)))())), rangee(bouton('Chapitre précédent', jouer(() => advGoto(Math.max(0, ADV.i - 1)))), bouton('Valider', jouer(() => { if (EXPRESS.mode === 'aventure') advSkip(); })), bouton('Chapitre suivant', jouer(() => advGoto(Math.min(advChapters().length - 1, ADV.i + 1))))),
    rangee(bouton('L\'Entrepôt', jouer(() => advGoto(CHAPTERS.findIndex(c => c.type === 'soko')))), bouton('La Tour', jouer(() => advGoto(CHAPTERS.findIndex(c => c.type === 'lift')))))));
  corps.append(groupe('Invente ton enquête', rangee(bouton('Ouvrir', jouer(openInvente), { className: 'z-btn fort' }), liste(MONDES_PERSO.map(id => [id, CITY_DEFS[id].label]), CHOIX.monde, v => { CHOIX.monde = v; }), bouton('Jouer une enquête au hasard', jouer(() => { setMode('story'); entrerPerso('joue', auHasard(CHOIX.monde)); })))));
  corps.append(groupe('Le golf', rangee(bouton('Jouer', jouer(openGolf), { className: 'z-btn fort' }), ...[1, 2, 3, 4, 5].map(n => bouton(`Trou ${n}`, jouer(() => { openGolf(); GOLF.scores = Array(n - 1).fill(0); commencerTrou(n - 1); }))), bouton('Le coup parfait', () => { if (!GOLF.on || GOLF.vol) return; const c = coupParfait(); reglerAngle(c.angle); reglerDistance(c.dist); frapper(); ZONE.montrerJeu(); }))));
  corps.append(groupe('Les leçons', rangee(...Object.entries(LECONS).map(([id, L]) => bouton(L.name, jouer(() => startLesson(id)))))));
}

export function ongletReglages(corps) {
  corps.append(groupe('Ambiance', rangee(liste(THEMES.map((t, i) => [i, t.label || t.id]), S.theme, v => { S.theme = Number(v); applyDesign(); }), liste(WEATHERS.map(w => [w.id, w.label]), S.weather || 'beau', v => { S.weather = v; applyDesign(); }), liste(FETES.map(f => [f.id, f.label]), S.fete || 'auto', v => { S.fete = v; applyFete(); applyDesign(); loadCity(W.id, { quiet: true, floor: W.floor }); }))));
  const coche = (texte, cle, suite = () => {}) => case_(texte, !!S[cle], v => { S[cle] = v; suite(); });
  corps.append(groupe('Afficher', elt('div', { className: 'z-cases' }, coche('la vue de l\'élève (ce qu\'il voit, rien de plus)', 'vueEleve', refreshLife), coche('les zones bloquées', 'debugCol'), coche('les valeurs de Pythagoria', 'tableShow'), coche('les noms des lieux', 'showLabels'), coche('le quadrillage', 'showGrid'), coche('les axes', 'showAxes'))));
  corps.append(groupe('Gains', rangee(bouton('+ 50 pièces', () => { exSave().coins += 50; saveGame(); renderProgress(); }), bouton('+ 2 min « Dans ses pas »', () => earnPov(3)))));
  let sur = false; corps.append(groupe('La partie', elt('p', { className: 'z-note', textContent: 'Ce que tu fais ici compte dans la partie du joueur en cours : étapes, pièces, étoiles.' }), rangee(bouton('Effacer toute la partie', e => { if (!sur) { sur = true; e.target.textContent = 'Sûr ? Tout sera perdu'; return; } resetSave(); setMode('story'); loadCity(W.id); }, { className: 'z-btn rouge' }))));
  $('zCorps').append(elt('p', { className: 'z-meta', textContent: 'Raccourcis : Ctrl+Maj+D ouvre et ferme la zone ; Page préc. et Page suiv. changent de monde.' }));
}
