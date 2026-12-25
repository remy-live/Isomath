/* ★ Les leçons : une notion, une minute, sur la Clairière (game/ile.js). La première fois qu'une étape demande une notion, le jeu propose de s'y entraîner d'abord,
   sur l'île vide, avec de petits nombres ; puis on revient à l'enquête, là où l'on était. On n'applique donc jamais une notion qu'on n'a pas vue plus simplement.
   Une leçon = { name (ce qu'on dit d'elle), re (ce qui la réclame dans un énoncé) ou need(st), place ('clairiere0' : de −3 à 3), axes (ceux qu'on voit au début), scenes }.
   Toujours le même chemin : on montre, on essaie avec le dessin, on essaie avec moins, et le dernier essai s'écrit comme dans une enquête. Quatre essais au plus.
   Les leçons vues sont notées dans SAVE.lecons ; on peut toutes les revoir depuis l'accueil (« S'entraîner »). */
import { $ } from '../core/dom.js';
import { setMode } from './express.js';
import { leaveDepart, playScenes, putHero } from './ile.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { SAVE, saveGame } from './save.js';
import { S } from './state.js';
import { W } from './world.js';
import { openHome, storyCity } from '../ui/hud.js';

/* ---------- écrire une scène ---------- */
const montre = (text, prims, o) => ({ view: 'dessus', text, prims, btn: 'Continuer', ...o });
/* text : l'énoncé ; goal : le point ; hint : le coup de pouce ; aide : le tracé qui vient avec lui */
const essai = (text, goal, hint, o) => ({ view: 'dessus', walk: true, me: true, clue: true, try: true, text, goal, hint, bravo: 'Oui, c\'est ça !', ...o });
/* un essai sur le seul axe des abscisses : la réponse est un nombre */
const nombre = (text, v, hint, bravo, o) => essai(text, [v, 0], hint, { only: 0, bravo, ...o });
const depart = (u, v) => ({ enter: () => putHero(u, v) });
const pt = (x, y, nom = `(${x} ; ${y})`.replace(/-/g, '−')) => ['pt', [x, y], nom], seg = (a, b) => ['seg', a, b], tiret = (a, b) => ['seg', a, b, 1], fleche = (a, b) => ['vec', a, b], droite = (a, b) => ['axis', a, b];
const saut = (a, b, h = 0.55) => fleche([a, h], [b, h]);   /* un déplacement sur l'axe des abscisses, dessiné juste au-dessus */
const sauts = (n, d) => Array.from({ length: n }, (_, i) => saut(i * d, (i + 1) * d));   /* n fois d */
const carre = n => [['poly', [[0, 0], [n, 0], [n, n], [0, n]]]];   /* n × n carreaux */
const barre = (y, p) => [tiret([0, y], [6, y]), seg([0, y], [6 * p / 100, y]), pt(6 * p / 100, y, `${p} %`)];   /* p % d'une barre */
const rang = (...v) => v.map(x => pt(x, 2, `${x}`));   /* une série de nombres, rangée au-dessus de l'axe */
const FIN = home => montre(home ? 'Tu sais faire ! Bravo, détective !' : 'Tu sais faire ! On retourne à l\'enquête.', null, { btn: home ? 'Terminé' : 'C\'est parti' });

const ROUGE = { place: 'clairiere', axes: [1, 0] }, ROUGE0 = { place: 'clairiere0', axes: [1, 0, 1, 0] };   /* seulement l'axe des abscisses */
const negatif = p => !!p && p.some(c => c < 0);

export const LECONS = {
  relatifs: { name: 'les nombres négatifs', need: st => negatif(st.at) || negatif([st.floor || 0]) || (st.deliver && negatif(st.deliver.spots[0])), place: 'clairiere0', axes: [1, 1, 0, 0], grid: false, scenes: [
    montre('Tu connais la droite et le haut. Mais de l\'autre côté de 0, qu\'y a-t-il ?', null, depart(1, 1)),
    essai('À gauche de 0, on compte −1, −2, −3. Va jusqu\'à l\'abscisse −2 !', [-2, 0], '−2, c\'est 2 pas à gauche de 0.', { grow: [2], only: 0, bravo: 'Oui ! −2, c\'est 2 à gauche de 0.' }),
    essai('Sous 0, c\'est pareil : −1, −2, −3. Va jusqu\'à l\'ordonnée −3 !', [0, -3], '−3, c\'est 3 pas sous 0.', { grow: [3], only: 1, bravo: 'Oui ! −3, c\'est 3 en dessous de 0.' }),
    essai('Les deux ensemble : va au point (2 ; −1).', [2, -1], '2 à droite de 0, puis 1 vers le bas.', { grid: true, aide: [tiret([2, 0], [2, -1]), tiret([0, -1], [2, -1])], bravo: 'Oui ! 2 à droite, 1 en dessous.' }),
    essai('Va au point (−1 ; −3).', [-1, -3], '1 à gauche de 0, puis 3 vers le bas.', { aide: [tiret([-1, 0], [-1, -3]), tiret([0, -3], [-1, -3])] }),
    essai('Le chat se cache. Abscisse : −3. Ordonnée : 2.', [-3, 2], '3 à gauche de 0, puis 2 vers le haut.', { aide: [tiret([-3, 0], [-3, 2]), tiret([0, 2], [-3, 2])] })
  ] },
  pas: { name: 'se déplacer', re: /Pars d.*(de plus|de moins)/, scenes: [
    montre('3 de plus en abscisse : on avance de 3 vers la droite.', [pt(1, 2), fleche([1, 2], [4, 2])], depart(1, 2)),
    essai('Pars du point (1 ; 2). Abscisse : 4 de plus. Ordonnée : la même.', [5, 2], '1 + 4 = 5 : va jusqu\'à l\'abscisse 5, sans monter ni descendre.', { prims: [pt(1, 2), fleche([1, 2], [5, 2])], bravo: 'Oui ! 1 + 4 = 5, et l\'ordonnée reste 2.' }),
    essai('Pars du point (5 ; 2). Abscisse : la même. Ordonnée : 3 de plus.', [5, 5], '3 de plus en ordonnée : on monte de 3.', { prims: [pt(5, 2)], aide: [fleche([5, 2], [5, 5])], bravo: 'Oui ! On est monté de 3.' }),
    essai('Pars du point (5 ; 5). Abscisse : 4 de moins. Ordonnée : 2 de moins.', [1, 3], '4 pas vers la gauche, puis 2 vers le bas.', { aide: [pt(5, 5), fleche([5, 5], [1, 5]), fleche([1, 5], [1, 3])] })
  ] },
  milieu: { name: 'le milieu', re: /milieu/, scenes: [
    montre('Le milieu est juste entre les deux points : aussi loin de l\'un que de l\'autre.', [seg([1, 3], [5, 3]), pt(1, 3), pt(5, 3), pt(3, 3, 'le milieu')], depart(3, 1)),
    essai('Va au milieu de (0 ; 2) et (4 ; 2).', [2, 2], 'Il y a 4 carreaux entre les deux. La moitié, c\'est 2.', { prims: [seg([0, 2], [4, 2]), pt(0, 2), pt(4, 2)] }),
    essai('Va au milieu de (5 ; 1) et (5 ; 5).', [5, 3], 'L\'abscisse reste 5. Entre 1 et 5, le milieu est 3.', { prims: [pt(5, 1), pt(5, 5)], aide: [seg([5, 1], [5, 5])] }),
    essai('En biais ! Va au milieu de (1 ; 1) et (5 ; 5).', [3, 3], 'Entre 1 et 5, le milieu est 3. Pareil pour les ordonnées.', { prims: [pt(1, 1), pt(5, 5)], aide: [seg([1, 1], [5, 5])] }),
    essai('Va au milieu de (0 ; 6) et (4 ; 2).', [2, 4], 'Entre 0 et 4 : 2. Entre 6 et 2 : 4.', { aide: [seg([0, 6], [4, 2]), pt(0, 6), pt(4, 2)] })
  ] },
  miroir: { name: 'le symétrique par rapport à une droite', re: /symétrique.*(droite|canal|axe|allée)/, scenes: [
    montre('La droite d\'abscisse 3 est un miroir. Le symétrique est en face, à la même distance.', [droite([3, 0], [3, 6]), tiret([1, 4], [5, 4]), pt(1, 4), pt(5, 4, 'le symétrique')], depart(5, 1)),
    essai('Va au symétrique de (2 ; 2) par rapport à la droite d\'abscisse 3.', [4, 2], '(2 ; 2) est à 1 carreau du miroir. Va à 1 carreau de l\'autre côté.', { prims: [droite([3, 0], [3, 6]), pt(2, 2)], aide: [tiret([2, 2], [4, 2])] }),
    essai('Le miroir est couché. Va au symétrique de (4 ; 5) par rapport à la droite d\'ordonnée 3.', [4, 1], 'De 5 à 3, on descend de 2. On continue de 2.', { prims: [droite([0, 3], [6, 3]), pt(4, 5)], aide: [tiret([4, 5], [4, 1])] }),
    essai('Va au symétrique de (0 ; 4) par rapport à la droite d\'abscisse 3.', [6, 4], 'De 0 à 3, il y a 3 carreaux. On continue de 3.', { aide: [droite([3, 0], [3, 6]), pt(0, 4), tiret([0, 4], [6, 4])] })
  ] },
  demitour: { name: 'le symétrique par rapport à un point', re: /symétrique/, scenes: [
    montre('Par rapport à un point : on va jusqu\'à lui, et l\'on continue tout droit, autant.', [seg([1, 2], [5, 4]), pt(1, 2), pt(3, 3, 'le centre'), pt(5, 4, 'le symétrique')], depart(3, 1)),
    essai('Va au symétrique de (1 ; 3) par rapport à (3 ; 3).', [5, 3], 'De 1 à 3, on avance de 2. Encore 2.', { prims: [pt(1, 3), pt(3, 3)], aide: [seg([1, 3], [5, 3])] }),
    essai('Va au symétrique de (1 ; 1) par rapport à (3 ; 3).', [5, 5], 'De (1 ; 1) à (3 ; 3) : 2 à droite, 2 en haut. Refais le même chemin.', { prims: [pt(1, 1), pt(3, 3)], aide: [seg([1, 1], [5, 5])] }),
    essai('Va au symétrique de (5 ; 2) par rapport à (3 ; 3).', [1, 4], 'De (5 ; 2) à (3 ; 3) : 2 à gauche, 1 en haut. Encore une fois.', { aide: [pt(5, 2), pt(3, 3), seg([5, 2], [1, 4])] })
  ] },
  distance: { name: 'à la même distance', re: /à \d+ carreaux(?! de l'axe)|même distance/, scenes: [
    montre('Tous les points de ce cercle sont à 2 carreaux de (3 ; 3).', [['circ', [3, 3], 2], pt(3, 3)], depart(3, 0)),
    essai('Va à 2 carreaux de (3 ; 3), tout en haut du cercle.', [3, 5], 'Monte de 2 depuis (3 ; 3).', { prims: [['circ', [3, 3], 2], pt(3, 3)] }),
    essai('Va à 3 carreaux de (2 ; 1). Ordonnée : 1. Abscisse : plus grande que 2.', [5, 1], 'Pars de (2 ; 1) et avance de 3 vers la droite.', { prims: [pt(2, 1)], aide: [['circ', [2, 1], 3]] }),
    essai('À 2 carreaux de (1 ; 3) ET à 2 carreaux de (3 ; 1). Ordonnée : plus grande que 2.', [3, 3], 'Les deux cercles se coupent en deux points. Prends celui du haut.', { prims: [pt(1, 3), pt(3, 1)], aide: [['circ', [1, 3], 2], ['circ', [3, 1], 2]] })
  ] },
  tour: { name: 'tourner autour d\'un point', re: /quart de tour|tourné de/, scenes: [
    montre('Tourner autour d\'un point, c\'est rester sur le même cercle.', [['circ', [3, 3], 2], ['arc', [3, 3], 2, 0, 90], pt(3, 3), pt(5, 3), pt(3, 5)], depart(3, 0)),
    essai('Pars de (5 ; 3). Fais un demi-tour autour de (3 ; 3).', [1, 3], 'Un demi-tour : tu arrives juste en face.', { prims: [['circ', [3, 3], 2], pt(3, 3), pt(5, 3)], aide: [['arc', [3, 3], 2, 0, 180]] }),
    essai('Pars de (3 ; 5). Fais un quart de tour autour de (3 ; 3), dans le sens des aiguilles d\'une montre.', [5, 3], 'Pense à la grande aiguille : elle part du 12 et va vers le 3.', { prims: [['circ', [3, 3], 2], pt(3, 3), pt(3, 5)], aide: [['arc', [3, 3], 2, 90, 0]] })
  ] },
  glisse: { name: 'la translation', re: /translation|parallélogramme/, scenes: [
    montre('Une translation : tout le monde fait le même déplacement.', [fleche([1, 1], [3, 2]), fleche([1, 4], [3, 5]), pt(1, 1, 'A'), pt(3, 2, 'B')], depart(5, 1)),
    essai('La translation envoie (1 ; 1) sur (3 ; 2). Où envoie-t-elle (2 ; 3) ?', [4, 4], 'Le déplacement : 2 à droite, 1 en haut. Fais-le depuis (2 ; 3).', { prims: [fleche([1, 1], [3, 2]), pt(1, 1), pt(2, 3)], aide: [fleche([2, 3], [4, 4])] }),
    essai('La translation envoie (5 ; 5) sur (4 ; 2). Où envoie-t-elle (3 ; 4) ?', [2, 1], 'Le déplacement : 1 à gauche, 3 en bas.', { aide: [fleche([5, 5], [4, 2]), fleche([3, 4], [2, 1]), pt(3, 4)] })
  ] },
  oppose: { name: 'l\'opposé d\'un nombre', re: /l'opposé/, ...ROUGE0, scenes: [
    montre('L\'opposé : le même nombre, de l\'autre côté de 0. L\'opposé de 3, c\'est −3.', [pt(3, 0, '3'), pt(-3, 0, '−3'), tiret([-3, 0], [3, 0])], depart(0, 1)),
    nombre('Va à l\'abscisse qui est l\'opposé de 2.', -2, 'Le même nombre, à gauche de 0.', 'Oui ! L\'opposé de 2, c\'est −2.', { prims: [pt(2, 0, '2')], aide: [tiret([2, 0], [-2, 0])] }),
    nombre('Va à l\'abscisse qui est l\'opposé de −1.', 1, '−1 est à gauche de 0. Son opposé est à droite.', 'Oui ! L\'opposé de −1, c\'est 1.', { aide: [pt(-1, 0, '−1'), tiret([-1, 0], [1, 0])] })
  ] },
  somme: { name: 'calculer avec des nombres négatifs', need: st => /: [−-]\d+ [+−] \(?|[+−] \([−-]\d/.test(st.clue), ...ROUGE0, scenes: [
    montre('−3 + 5 : on part de −3, et l\'on avance de 5.', [pt(-3, 0, '−3'), saut(-3, 2)], depart(0, 2)),
    nombre('Va à l\'abscisse −2 + 3.', 1, 'Pars de −2 et avance de 3 vers la droite.', 'Oui ! −2 + 3 = 1.', { prims: [pt(-2, 0, '−2'), saut(-2, 1)] }),
    nombre('Va à l\'abscisse 1 − 2.', -1, 'Pars de 1 et recule de 2 vers la gauche.', 'Oui ! 1 − 2 = −1.', { prims: [pt(1, 0, '1')], aide: [saut(1, -1)] }),
    nombre('Va à l\'abscisse −1 − 2.', -3, 'Pars de −1 et recule encore de 2.', 'Oui ! −1 − 2 = −3.', { aide: [pt(-1, 0, '−1'), saut(-1, -3)] }),
    nombre('Enlever −2, c\'est ajouter 2. Va à l\'abscisse 1 − (−2).', 3, '1 − (−2), c\'est 1 + 2.', 'Oui ! 1 − (−2) = 1 + 2 = 3.', { aide: [pt(1, 0, '1'), saut(1, 3)] })
  ] },
  parts: { name: 'la moitié, le tiers, le quart', re: /\bla moitié de|\ble tiers de|\ble quart de|trois quarts de|deux tiers de/, ...ROUGE, scenes: [
    montre('La moitié de 6 : on partage 6 en deux parts égales. C\'est 3.', [...sauts(2, 3), pt(3, 0, '3')], depart(3, 2)),
    nombre('Va à l\'abscisse : la moitié de 4.', 2, 'Partage 4 en 2 parts égales.', 'Oui ! La moitié de 4, c\'est 2.', { aide: sauts(2, 2) }),
    nombre('Va à l\'abscisse : le quart de 4.', 1, 'Partage 4 en 4 parts égales.', 'Oui ! Le quart de 4, c\'est 1.', { aide: sauts(4, 1) }),
    nombre('Va à l\'abscisse : les deux tiers de 6.', 4, 'Partage 6 en 3 parts de 2. Prends-en 2.', 'Oui ! Le tiers, c\'est 2 ; les deux tiers, 4.', { aide: [...sauts(2, 2), tiret([4, 0.55], [6, 0.55])] })
  ] },
  pourcents: { name: 'les pourcentages', re: /\d %/, ...ROUGE, scenes: [
    montre('50 %, c\'est la moitié. 25 %, c\'est le quart. 10 %, c\'est le dixième.', [...barre(5, 50), ...barre(3.5, 25), ...barre(2, 10)], depart(5, 1)),
    nombre('Va à l\'abscisse : 50 % de 6.', 3, '50 %, c\'est la moitié.', 'Oui ! La moitié de 6, c\'est 3.', { aide: sauts(2, 3) }),
    nombre('Va à l\'abscisse : 25 % de 4.', 1, '25 %, c\'est le quart : partage 4 en 4.', 'Oui ! Le quart de 4, c\'est 1.', { aide: sauts(4, 1) }),
    nombre('Va à l\'abscisse : 10 % de 50.', 5, '10 %, c\'est le dixième : partage 50 en 10.', 'Oui ! Le dixième de 50, c\'est 5.')
  ] },
  lettre: { name: 'calculer avec x', re: /avec x =|pour x =/, ...ROUGE, scenes: [
    montre('La lettre x remplace un nombre. Si x = 2, alors 3x, c\'est 3 × 2 = 6.', sauts(3, 2), depart(3, 2)),
    nombre('Ici, x = 2. Va à l\'abscisse 2x.', 4, 'Remplace x par 2 : 2 × 2.', 'Oui ! 2 × 2 = 4.', { aide: sauts(2, 2) }),
    nombre('Ici, x = 3. Va à l\'abscisse 2x − 1.', 5, 'Remplace x par 3 : 2 × 3, puis enlève 1.', 'Oui ! 2 × 3 − 1 = 5.', { aide: [...sauts(2, 3), saut(6, 5, 1.1)] })
  ] },
  fonction: { name: 'les fonctions', re: /[fghk]\(x\) =/, ...ROUGE, scenes: [
    montre('f est une machine. f(x) = 2x + 1 : elle multiplie par 2, puis ajoute 1.', null, depart(3, 2)),
    nombre('f(x) = 2x + 1. Va à l\'abscisse f(2).', 5, 'Mets 2 dans la machine : 2 × 2 + 1.', 'Oui ! f(2) = 5 : 5 est l\'image de 2.', { aide: [...sauts(2, 2), saut(4, 5)] }),
    nombre('f(x) = 3x − 2. Va à l\'abscisse f(2).', 4, 'Mets 2 dans la machine : 3 × 2 − 2.', 'Oui ! f(2) = 4.', { aide: [...sauts(3, 2), saut(6, 4, 1.1)] }),
    nombre('f(x) = 2x + 1. Quel nombre donne 7 ? Va à cette abscisse.', 3, 'À l\'envers : enlève 1, puis partage en 2.', 'Oui ! f(3) = 7 : 3 est l\'antécédent de 7.', { aide: sauts(2, 3) })
  ] },
  equation: { name: 'résoudre une équation', re: /solution de|nombre x (tel que|pour lequel)/, ...ROUGE, scenes: [
    montre('2x + 1 = 5 : on enlève 1, il reste 2x = 4. On partage en 2 : x = 2.', [...sauts(2, 2), saut(4, 5)], depart(3, 2)),
    nombre('Va à l\'abscisse : la solution de x + 4 = 5.', 1, 'Quel nombre, plus 4, donne 5 ?', 'Oui ! 1 + 4 = 5.', { aide: [pt(5, 0, '5'), saut(5, 1)] }),
    nombre('Va à l\'abscisse : la solution de 2x = 6.', 3, 'Deux fois x fait 6 : partage en 2.', 'Oui ! 2 × 3 = 6.', { aide: sauts(2, 3) }),
    nombre('Va à l\'abscisse : la solution de 3x − 1 = 14.', 5, 'Ajoute 1 : 3x = 15. Partage en 3.', 'Oui ! 3 × 5 − 1 = 14.')
  ] },
  puissance: { name: 'les puissances', re: /\d[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]|\)[²³]|au cube|au carré/, ...ROUGE, scenes: [
    montre('3², c\'est 3 × 3 : un carré de 9 carreaux. Et 2³, c\'est 2 × 2 × 2.', carre(3), depart(5, 2)),
    nombre('Va à l\'abscisse 2².', 4, '2², c\'est 2 × 2. Compte les carreaux.', 'Oui ! 2 × 2 = 4.', { aide: carre(2) }),
    nombre('Va à l\'abscisse 2³ − 3.', 5, '2³ = 2 × 2 × 2 = 8. Puis enlève 3.', 'Oui ! 8 − 3 = 5.'),
    nombre('Multiplier par 10⁻¹, c\'est diviser par 10. Va à l\'abscisse 10⁻¹ × 30.', 3, 'Partage 30 en 10.', 'Oui ! 30 ÷ 10 = 3.')
  ] },
  racine: { name: 'la racine carrée', re: /√|racine carrée/, ...ROUGE, scenes: [
    montre('Ce carré a 9 carreaux. Son côté mesure 3, car 3 × 3 = 9. On écrit √9 = 3.', carre(3), depart(5, 2)),
    nombre('Va à l\'abscisse √16.', 4, 'Un carré de 16 carreaux : combien mesure son côté ?', 'Oui ! 4 × 4 = 16.', { aide: carre(4) }),
    nombre('Va à l\'abscisse √36 − 1.', 5, '6 × 6 = 36. Puis enlève 1.', 'Oui ! 6 − 1 = 5.')
  ] },
  moyenne: { name: 'moyenne, médiane, étendue', re: /moyenne|médiane|étendue/, ...ROUGE, scenes: [
    montre('Moyenne de 2 et 6 : on additionne, 2 + 6 = 8, puis on partage en 2. C\'est 4.', [seg([2, 2], [6, 2]), ...rang(2, 6), pt(4, 2, 'la moyenne')], depart(3, 4)),
    nombre('Va à l\'abscisse : la moyenne de 1 ; 3 ; 5.', 3, '1 + 3 + 5 = 9. Il y a 3 nombres : 9 ÷ 3.', 'Oui ! 9 ÷ 3 = 3.', { aide: rang(1, 3, 5) }),
    nombre('La médiane est au milieu, une fois les nombres rangés. Va à la médiane de 6 ; 1 ; 2.', 2, 'Range-les : 1 ; 2 ; 6.', 'Oui ! Celui du milieu, c\'est 2.', { aide: rang(1, 2, 6) }),
    nombre('L\'étendue : le plus grand moins le plus petit. Va à l\'étendue de 1 ; 4 ; 6.', 5, 'Du plus petit au plus grand : 6 − 1.', 'Oui ! 6 − 1 = 5.', { aide: [...rang(1, 4, 6), saut(1, 6, 2)] })
  ] }
};
/* l'ordre dans lequel on les cherche : quand une étape en demande plusieurs, la plus simple d'abord */
const ORDRE = Object.keys(LECONS);
const seen = () => SAVE.lecons || (SAVE.lecons = []);
/* les notions que demande une étape */
export const notionsOf = st => ORDRE.filter(id => { const L = LECONS[id]; return !st.code && (L.need ? L.need(st) : L.re.test(st.clue)) && !(id === 'demitour' && LECONS.miroir.re.test(st.clue)); });
/* la leçon à proposer avant cette étape, ou null */
export const lessonFor = st => notionsOf(st).find(id => !seen().includes(id)) || null;
export const lessonDone = id => { if (!seen().includes(id)) { seen().push(id); saveGame(); } };

/* Jouer une leçon, puis revenir d'où l'on vient : même ville, même endroit. home : choisie depuis l'accueil, on y revient, la liste ouverte */
export function startLesson(id, home = false) {
  const L = LECONS[id], P = W.player, back = { city: W.id, x: P.x, y: P.y, yaw: P.yaw };
  playScenes([...L.scenes, FIN(home)], { place: L.place, axes: L.axes, grid: L.grid, end: () => {
    lessonDone(id); leaveDepart(); setMode('story');
    if (home) { loadCity(storyCity(), { quiet: true, snap: true }); openHome(); $('homeLecons').open = true; return; }
    loadCity(back.city, { quiet: true, snap: true });
    if (NAV.free(back.x, back.y)) { Object.assign(W.player, { x: back.x, y: back.y, yaw: back.yaw }); S.cx = S.tCx = back.x; S.cy = S.tCy = back.y; }
  } });
}
