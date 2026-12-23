/* La gare de Géomé — une vraie gare, sans rues : le bâtiment des voyageurs, trois quais, deux voies que l'on traverse sur des passages planchéiés,
   la locomotive à vapeur, la draisine, le château d'eau. Repère : origine dans le coin de la gare, 1 carreau = 10 m, coordonnées de 0 à 16
   (6e : horaires, durées, proportionnalité). Neuf manipulations : le train (d'un quai à l'autre), la draisine (deux où l'on est emmené), le sifflet de la
   locomotive, l'aiguillage, l'horloge, le tableau des départs, le composteur, le château d'eau, les billets à ramasser.
   Et aussi : la course d'orientation du chef de gare, la poursuite de Ballast le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylHorizY, makeCylPart, makeRodPart, makeVaultPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const HERBE = '#c3dfa8', QUAI = '#d6d3d1', BALLAST = '#78716c';
const VOIES = [[6, 7.4], [9.4, 10.8]];   /* les deux voies : entre ces ordonnées, on ne passe que sur les passages */
const PASSAGES = [[3, 4.2], [12, 13.2]];   /* les passages planchéiés, entre ces abscisses */
const surVoie = y => VOIES.some(([a, b]) => y > a && y < b), surPassage = x => PASSAGES.some(([a, b]) => x > a && x < b);
/* une voiture de train, centrée en d, longue de `len` : châssis et bogies à roues, caisse à bande de fenêtres et portes, toit bombé ;
   nez : -1 ou 1 pour une voiture de tête (pare-brise et phares de ce côté), 0 pour une voiture du milieu */
const voiture = (d, len, col, nez = 0) => {
  const x0 = d - len / 2, P = [makeBoxPart(x0 + 0.04, -0.36, 0.1, len - 0.08, 0.72, 0.05, '#334155', '#475569', { includeBottom: true }), makeBoxPart(x0, -0.4, 0.15, len, 0.8, 0.36, col, col),
    makeVaultPart(d, 0, 0.51, len, 0.4, 0.1, 6, '#e2e8f0', { endCol: '#cbd5e1', endAlpha: 1 }), makeBoxPart(x0 + 0.2, -0.12, 0.6, len - 0.4, 0.24, 0.025, '#94a3b8', '#cbd5e1')];
  for (const side of [-1, 1]) {
    const y = side > 0 ? 0.4 : -0.407;
    P.push(makeBoxPart(x0 + 0.1, y, 0.33, len - 0.2, 0.007, 0.13, '#1e3a5f', '#1e3a5f', { includeBottom: true }), makeBoxPart(x0 + 0.1, y, 0.2, len - 0.2, 0.007, 0.025, '#facc15', '#facc15', { includeBottom: true }));   /* les fenêtres, le filet jaune */
    for (const dx of [-len * 0.28, len * 0.28]) P.push(makeBoxPart(d + dx - 0.09, side > 0 ? 0.404 : -0.414, 0.16, 0.18, 0.01, 0.32, '#f1f5f9', '#f1f5f9', { includeBottom: true }), makeBoxPart(d + dx - 0.06, side > 0 ? 0.41 : -0.422, 0.33, 0.12, 0.012, 0.12, '#1e3a5f', '#1e3a5f', { includeBottom: true }));   /* deux portes */
  }
  for (const bx of [-len * 0.3, len * 0.3]) { P.push(makeBoxPart(d + bx - 0.2, -0.3, 0.05, 0.4, 0.6, 0.05, '#1f2937', '#1f2937', { includeBottom: true })); for (const wx of [-0.11, 0.11]) for (const wy of [-0.33, 0.33]) P.push(makeCylHorizY(d + bx + wx, wy, 0.075, 0.075, 0.05, 10, '#111827', '#9ca3af', { smooth: true })); }
  if (nez) { const xf = nez > 0 ? x0 + len : x0 - 0.008; P.push(makeBoxPart(xf, -0.3, 0.32, 0.008, 0.6, 0.15, '#1e3a5f', '#1e3a5f', { includeBottom: true }), ...[-0.27, 0.27].map(y => makeBallPart(xf + (nez > 0 ? 0.008 : 0), y, 0.21, 0.03, 6, 4, '#fde047'))); }
  return P;
};

export default {
  id: 'gare',
  label: 'La gare de Géomé', icon: '🚉', meta: '1 carreau = 10 m • origine dans le coin de la gare', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('gare', { half: 8, origin: 'coin', ground: HERBE, seed: 503, walkers: 10, crowd: ['shopper', 'cheminot', 'kid', 'phone', 'elder', 'controleur', 'tourist', 'kid', 'plain', 'cheminot'],
      shape: (x, y) => !surVoie(y) || surPassage(x) });
    const X = L.X, Y = L.Y;
    /* ---------- le parvis, les quais, les voies et leurs traverses, les passages ---------- */
    L.rect(4.4, 0, 11.6, 4.6, '#e7e1d0'); L.rect(0.4, 4.6, 15.6, 6, QUAI); L.rect(0.4, 7.4, 15.6, 9.4, QUAI); L.rect(0.4, 10.8, 15.6, 12.2, QUAI);
    for (const [a, b] of VOIES) { L.rect(0, a, 16, b, BALLAST); for (const y of [(a + b) / 2 - 0.35, (a + b) / 2 + 0.35]) L.line(0, y, 16, y, '#cbd5e1', 0.06); for (let x = 0.3; x < 16; x += 0.6) L.line(x, a + 0.2, x, b - 0.2, '#57534e', 0.1); for (const [p, q] of PASSAGES) L.rect(p, a, q, b, '#b08968'); }
    L.poi('Le quai 1', 8, 5.3, 0.6, 'Le quai 1 : les trains pour la ville.'); L.poi('Le quai 2', 8, 8.4, 0.6, 'Le quai 2 : entre les deux voies.'); L.poi('Le quai 3', 8, 11.5, 0.6, 'Le quai 3 : la voie de service et le dépôt.');
    /* ---------- le bâtiment des voyageurs, l'horloge, le tableau des départs, le composteur ---------- */
    L.box(8, 3.4, 5.6, 1.5, 0.95, '#fde68a', { top: '#b91c1c' }); L.box(8, 3.4, 1.5, 1.7, 1.3, '#fef3c7', { top: '#b91c1c' }); L.box(8, 2.6, 0.8, 0.12, 0.7, '#7c2d12', { ghost: true });
    L.poi('Le bâtiment des voyageurs', 8, 3.4, 1.5, 'Le bâtiment des voyageurs : guichets, salle d\'attente, buffet.');
    L.cyl(8, 4.9, 0.03, 1.2, '#475569', { ghost: true }); L.cyl(8, 4.9, 0.22, 0.06, '#f8fafc', { z: 1.2, ghost: true, n: 14 });
    L.gadget({ id: 'horloge', x: 8.7, y: 5.2, at: [8, 4.9, 1.7], r: 0.45, name: "L'horloge de la gare", verb: 'Lire', icon: '🕰️', dur: 1.5,
      text: "La grande horloge du quai indique 10 h 47. Le prochain train part à 11 h 05.",
      ask: { q: 'Dans combien de minutes part-il ?', answer: 18, hint: 'De 10 h 47 à 11 h : 13 minutes. Puis 5 minutes encore.' }, again: 'Dix-huit minutes : le temps d\'un chocolat au buffet.' });
    L.box(5.6, 2.2, 1.3, 0.14, 0.8, '#111827', { z: 0.4, top: '#f59e0b', ghost: true }); for (const d of [-0.5, 0.5]) L.cyl(5.6 + d, 2.2, 0.04, 0.4, '#475569');
    L.gadget({ id: 'departs', x: 5.6, y: 1.5, at: [5.6, 2.2, 1.5], r: 0.5, name: 'Le tableau des départs', verb: 'Lire', icon: '🚆', dur: 1.5,
      text: "Le tableau des départs. L'express part à 11 h 05 et arrive à 13 h 20. L'omnibus part à 11 h 10 et met 45 minutes de plus que l'express.",
      ask: [{ q: 'Combien de minutes dure le trajet de l\'express ?', answer: 135, hint: 'De 11 h 05 à 13 h 05 : 2 heures, soit 120 minutes. Puis 15 minutes.' },
        { q: 'L\'omnibus arrive à 14 h combien ? (donne les minutes)', answer: 10, hint: 'Son trajet dure 135 + 45 = 180 minutes, soit 3 heures : 11 h 10 + 3 h.' }], again: 'Express : 2 h 15. Omnibus : 3 h tout rond.' });
    L.box(10.6, 4.4, 0.3, 0.3, 0.6, '#f59e0b', { top: '#b45309' });
    const composteur = L.gadget({ id: 'composteur', x: 10.6, y: 5.1, at: [10.6, 4.4, 1.0], r: 0.45, name: 'Le composteur', verb: 'Composter son billet au', icon: '🎫', dur: 1.5,
      text: "Le composteur jaune. Un billet aller coûte 12,40 €. Avec la carte jeune, on paie moitié prix.",
      ask: { q: 'Combien coûte un aller-retour avec la carte jeune, en centimes ?', answer: 1240, hint: 'Moitié prix : 6,20 € l\'aller. Deux trajets : 12,40 €, soit 1 240 centimes.' }, again: 'Clac ! Billet composté.' });
    fxShow(L, composteur, [makeBoxPart(-0.05, -0.004, 0, 0.1, 0.008, 0.06, '#f8fafc', '#fde68a', { includeBottom: true })], 10.6, 4.7, 0.5, u => M4.T(0, 0, 0.12 * Math.sin(u * Math.PI)));
    /* ---------- le train de la voie 1 : on monte au quai 1, on descend au quai 2 ---------- */
    const VA = 6.7, roule = () => { if (GAD.ride !== train) return 0; const u = train.t / train.ride.dur, k = Math.min(1, Math.max(0, (u - 0.15) / 0.7)); return k * k * (3 - 2 * k); };
    const train = L.gadget({ id: 'train', x: 7.4, y: 5.6, at: [7.4, VA, 1.2], r: 0.5, name: 'Le train de la voie 1', verb: 'Monter dans', icon: '🚃', dur: 10,
      text: "Un train régional attend voie 1, portes ouvertes. Il roule à 90 km/h, et la prochaine gare est à 30 km.",
      ask: { q: 'Combien de minutes dure le trajet jusqu\'à la prochaine gare ?', answer: 20, hint: '90 km en 60 minutes : 30 km, c\'est le tiers, donc le tiers de 60 minutes.' },
      ride: { dur: 10, ease: false, at: u => { const x = 7.4 + 1.6 * roule(); return [X(x), Y(u < 0.15 ? 5.6 + (VA - 5.6) * u / 0.15 : u > 0.85 ? VA + (7.8 - VA) * (u - 0.85) / 0.15 : VA), 0.13 * Math.min(1, u / 0.15, (1 - u) / 0.15), 1.57]; } },
      sfx: [[700, 0.2, 'square', 0.05, 1.2], [100, 3, 'sawtooth', 0.04, 1.6]], landed: 'Tu descends de l\'autre côté, sur le quai 2 : pratique pour traverser la voie.' });
    L.anim([...voiture(-1.6, 1.5, '#dc2626', -1), ...voiture(0, 1.5, '#f8fafc'), ...voiture(1.6, 1.5, '#dc2626', 1), ...[-0.8, 0.8].map(x => makeBoxPart(x - 0.06, -0.3, 0.2, 0.12, 0.6, 0.28, '#1f2937', '#1f2937'))], () => M4.T(X(7.4 + 1.6 * roule()), Y(VA), 0));
    /* ---------- voie 2 : la locomotive à vapeur et son sifflet, la draisine ---------- */
    const VB = 10.1;
    L.put([makeBoxPart(-0.9, -0.4, 0.08, 1.8, 0.8, 0.06, '#1f2937', '#1f2937', { includeBottom: true }), makeRodPart([-0.3, 0, 0.42], [0.85, 0, 0.42], 0.3, '#111827'), makeBoxPart(-0.9, -0.38, 0.14, 0.6, 0.76, 0.62, '#7f1d1d', '#450a0a'), makeCylPart(0.6, 0, 0.7, 0.09, 0.26, 8, '#111827', '#111827'),
      ...[-0.55, 0, 0.55].flatMap(x => [-0.42, 0.42].map(y => makeCylPart(x, y, 0.02, 0.16, 0.04, 10, '#b91c1c', '#b91c1c')))], 14.6, VB);
    const sifflet = L.gadget({ id: 'sifflet', x: 14.6, y: 11.1, at: [14.6, VB, 1.4], r: 0.5, name: 'La locomotive à vapeur', verb: 'Tirer le sifflet de', icon: '🚂', dur: 3,
      text: "Une vieille locomotive à vapeur, la 141 R. Sa chaudière contient 9 000 litres d'eau, et elle en consomme 150 litres au kilomètre.",
      ask: { q: 'Combien de kilomètres peut-elle parcourir avec une chaudière pleine ?', answer: 60, hint: '9 000 ÷ 150 : combien de fois 150 dans 900 ? Six. Donc 60.' }, sfx: [[1175, 0.5, 'square', 0.06, 0], [1175, 0.25, 'square', 0.06, 0.6], [1175, 1.0, 'square', 0.06, 0.95]], again: 'Tchou-tchouuu ! La vapeur monte.' });
    fxRise(L, sifflet, 15.2, VB, 1.0, 6, ['#f8fafc', '#e2e8f0'], 1.2, { size: 0.09, spread: 0.3 });
    const pompe = () => (GAD.ride === draisine ? Math.min(1, Math.max(0, draisine.t / draisine.ride.dur)) : 0), allee = k => 6 + 3.4 * Math.sin(Math.min(1, k) * Math.PI);   /* elle part, s'arrête, revient */
    const draisine = L.gadget({ id: 'draisine', x: 6, y: 9.0, at: [6, VB, 0.9], r: 0.5, name: 'La draisine', verb: 'Pomper sur', icon: '🛤️', dur: 8,
      text: "Une draisine à bras : on avance en pompant sur le levier. Chaque coup de levier la fait rouler de 1,5 m.",
      ask: { q: 'Combien de coups de levier faut-il pour parcourir 60 m ?', answer: 40, hint: '60 ÷ 1,5 : avec 2 coups on fait 3 m, donc 20 fois plus pour 60 m.' },
      ride: { dur: 8, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(allee(pompe())), Y(9.0 + (VB - 9.0) * on), 0.14 * on, 0]; } }, landed: 'Quarante coups de levier à l\'aller… et quarante au retour. Ouf !' });
    L.anim([makeBoxPart(-0.45, -0.36, 0.08, 0.9, 0.72, 0.06, '#a16207', '#ca8a04', { includeBottom: true }), makeCylPart(0, 0, 0.14, 0.03, 0.3, 6, '#1f2937', '#1f2937')], () => M4.T(X(allee(pompe())), Y(VB), 0));
    L.anim([makeRodPart([-0.35, 0, 0], [0.35, 0, 0], 0.02, '#1f2937')], t => M4.mul(M4.T(X(allee(pompe())), Y(VB), 0.44), M4.RY(GAD.ride === draisine ? 0.4 * Math.sin(t * 9) : 0.3)));
    /* ---------- l'aiguillage, le château d'eau ---------- */
    L.cyl(1.4, 11.2, 0.04, 0.5, '#1f2937', { ghost: true });
    const aiguille = L.gadget({ id: 'aiguillage', x: 1.4, y: 11.75, at: [1.4, 11.2, 1.0], r: 0.45, name: "Le levier d'aiguillage", verb: 'Basculer', icon: '🔀', toggle: true, dur: 0.8,
      text: "Le levier de l'aiguillage. En une heure, 12 trains passent ici ; un sur quatre est dévié vers la voie de service.",
      ask: { q: 'Combien de trains par heure continuent tout droit ?', answer: 9, hint: 'Un quart de 12, c\'est 3 trains déviés. Les autres continuent.' }, again: 'Clong ! L\'aiguille change de voie.' });
    fxMove(L, aiguille, [makeRodPart([0, 0, 0], [0, 0, 0.5], 0.025, '#dc2626'), makeBoxPart(-0.05, -0.05, 0.5, 0.1, 0.1, 0.1, '#f8fafc', '#f8fafc', { includeBottom: true })], 1.4, 11.2, 0.3, u => M4.RX(0.6 - 1.2 * u));
    L.anim([makeRodPart([0, 0, 0.05], [1.6, 0, 0.05], 0.03, '#e2e8f0')], () => M4.mul(M4.T(X(0.3), Y(VB + 0.35), 0), M4.RZ(-0.22 * gadgetU(aiguille))));
    for (const [dx, dy] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) L.cyl(13.8 + dx, 13.6 + dy, 0.05, 1.2, '#57534e'); L.cyl(13.8, 13.6, 0.75, 0.8, '#b45309', { z: 1.2, top: '#78350f', ghost: true, n: 12 }); L.solidRect(13.8, 13.6, 1.0, 1.0);
    L.gadget({ id: 'chateaudeau', x: 13.8, y: 12.7, at: [13.8, 13.6, 2.3], r: 0.5, name: "Le château d'eau", verb: 'Ouvrir la vanne du', icon: '💧', dur: 2.5,
      text: "Le château d'eau de la gare remplit les locomotives : sa cuve contient 30 000 litres. Une locomotive en prend 9 000 à chaque passage.",
      ask: { q: 'Combien de locomotives peut-il remplir entièrement avec une cuve pleine ?', answer: 3, hint: '3 × 9 000 = 27 000 litres. Pour une quatrième, il ne resterait que 3 000 litres.' }, again: 'L\'eau gronde dans la colonne : 9 000 litres de moins.' });
    /* ---------- le dépôt : wagons de marchandises ---------- */
    for (const [x, col] of [[4.6, '#15803d'], [6.4, '#1d4ed8'], [8.2, '#a16207']]) { L.box(x, 13.4, 1.5, 0.8, 0.6, col, { top: '#e5e7eb' }); }
    L.poi('Le dépôt', 6.4, 13.4, 0.9, 'Le dépôt : trois wagons de marchandises de 20 tonnes chacun.');
    /* ---------- cinq billets perdus ---------- */
    [[1.2, 5.2], [14.6, 5.3], [9.6, 8.3], [0.9, 8.9], [11.0, 13.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'billet' + i, group: 'billets', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les billets perdus' : 'Un billet perdu', verb: 'Ramasser', icon: '🎟️',
        done: 'Cinq billets à 12,40 € : 62 € de voyages retrouvés sur les quais !' });
      fxItem(L, q, [makeBoxPart(-0.07, -0.004, 0, 0.14, 0.008, 0.08, '#fde68a', '#f8fafc', { includeBottom: true })]);
    });
    /* ---------- bancs, arbres, gens de la gare ---------- */
    for (const [x, y] of [[2.4, 5.0], [13.6, 8.9], [5.6, 8.9]]) L.prop('bench', x, y, 0);
    L.scatter(1.5, (x, y) => (y < 4.2 && (x < 3.8 || x > 12.2)) || y > 14.7, (x, y, i) => L.prop('tree', x, y, i % 2 ? 'round' : 'pine'));
    L.cast(6.4, 0.9, 'Une voyageuse', 'grandmere', "« Mon train part à 11 h 05. Je suis arrivée à 10 h 20 : trois quarts d'heure d'avance. On ne sait jamais ! »");
    L.cast(11.6, 8.2, 'Un contrôleur', 'controleur', "« L'express fait 180 km en 2 h 15. L'omnibus, lui, s'arrête 9 fois, 5 minutes à chaque arrêt : voilà ses 45 minutes de plus. »");
    L.cast(10.2, 11.6, 'Un chauffeur de locomotive', 'cheminot', "« Cent cinquante litres d'eau au kilomètre, et 15 kg de charbon ! Pour 60 km, je pellette 900 kg. »");
    L.cast(0.9, 14.4, 'Une aiguilleuse', 'cheminot', "« Douze trains à l'heure : un toutes les 5 minutes. Et un sur quatre vient chez moi, sur la voie de service. »");
    L.spot(8, 8.4, 0.5, '🚉', 'Entre deux voies', 'Le quai 2 est entre les voies : on n\'y arrive que par un passage planchéié… ou en train.');
    L.course(9.6, 1.4, 'Le chef de gare', 'controleur');
    L.chase(2, 8, 'Ballast le chapardeur', { col: '#57534e', col2: '#d6d3d1', boast: 'J\'ai dormi dans le wagon-restaurant.' });
    L.spawn(8, 0.8);
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#facc15'], ['futs', 1, '#16a34a', '#dc2626'], ['touret', 1], ['massif', 1], ['rocher', 1]], n: 9 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 4, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 1.5, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], ['caillou', 1.5, ['#9ca3af', '#a8a29e']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le train de 11 h 05', piece: 'la vis moletée',
    intro: "Bienvenue à la gare de Géomé ! Pas de rues : un parvis, trois quais, deux voies qu'on ne traverse que sur les passages de planches. L'origine du repère est dans le coin de la gare, et 1 carreau = 10 m. La vis moletée du Compas d'Or devait partir par le train de 11 h 05… et le colis est vide. Interroge les cheminots, et essaie tout : le train, la draisine, le sifflet !",
    steps: [
      { lvl: '6e', title: 'Le chef de gare', at: [8, 1], who: { id: 'chefgare', name: 'Le chef de gare', look: 'controleur', off: [-0.6, 0.3] },
        clue: "Le chef de gare t'attend sur le parvis, au point (8 ; 1).",
        hint: "Abscisse 8, ordonnée 1 : juste devant toi.",
        found: "« Le colis du train de 11 h 05 a été ouvert sur le quai ! La contrôleuse du quai 2 a vu quelqu'un. Son abscisse : le nombre d'heures entre 9 h 30 et 13 h 30. Son ordonnée : le nombre de minutes entre 10 h 55 et 11 h 03. »" },
      { lvl: '6e', title: 'La contrôleuse', at: [4, 8], who: { id: 'controleuse', name: 'La contrôleuse', look: 'conductrice', off: [0.3, 0.6] },
        clue: "La contrôleuse, sur le quai 2 (traverse par un passage de planches). Son abscisse : le nombre d'heures entre 9 h 30 et 13 h 30. Son ordonnée : le nombre de minutes entre 10 h 55 et 11 h 03.",
        hint: "De 9 h 30 à 13 h 30 : 4 heures. De 10 h 55 à 11 h : 5 minutes, puis 3 : 8 minutes. Le point (4 ; 8).",
        found: "« Il a traversé la voie 2 en trois bonds, vers le dépôt ! Le mécanicien de la locomotive y est. Son abscisse : le nombre de quarts d'heure dans 3 heures. Son ordonnée : le nombre de minutes dans 660 secondes. »",
        quiz: { q: 'Un train part à 14 h 48 et arrive à 16 h 12. Combien de temps dure le trajet ?', opts: ['1 h 24 min', '2 h 36 min', '1 h 36 min', '1 h 64 min'], ok: 0, why: 'De 14 h 48 à 15 h : 12 minutes. De 15 h à 16 h 12 : 1 h 12 min. En tout : 1 h 24 min.' },
        proof: [['pt', [4, 8], '(4 ; 8)']] },
      { lvl: '6e', title: 'Le mécanicien', at: [12, 11], who: { id: 'mecanicien', name: 'Le mécanicien', look: 'cheminot', off: [-0.55, 0.45] },
        clue: "Le mécanicien, sur le quai 3. Son abscisse : le nombre de quarts d'heure dans 3 heures. Son ordonnée : le nombre de minutes dans 660 secondes.",
        hint: "3 heures = 180 minutes, soit 12 quarts d'heure. 660 ÷ 60 = 11 minutes. Le point (12 ; 11).",
        found: "« Douze quarts d'heure, onze minutes : te voilà ! Il a fait peur au chien d'un voyageur, qui s'est sauvé. Le voyageur attend au point (13 ; 5). »",
        proof: [['pt', [12, 11], '(12 ; 11)']] },
      { lvl: '6e', title: 'Le chien du voyageur', at: [13, 5], who: { id: 'livr', name: 'Le voyageur', look: 'vacancier', off: [0.5, 0.35] },
        deliver: { item: { name: 'le chien du voyageur', kind: 'dog', col: '#d6a77a', col2: '#1f2937' }, spots: [[5, 8], [5, 5], [13, 8]],
          wrong: p => `« Ce n'est pas Wagon ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : mon abscisse moins 8, mon ordonnée plus 3. »` },
        clue: "Le voyageur est au point (13 ; 5), sur le quai 1. Pour trouver son chien, enlève 8 à l'abscisse du voyageur et ajoute 3 à son ordonnée. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "13 − 8 = 5 et 5 + 3 = 8 : le point (5 ; 8), sur le quai 2.",
        found: "« Wagon ! » Il était en (5 ; 8). « Il regarde le bout du dépôt… Le voleur : abscisse, le nombre d'heures dans 120 minutes ; ordonnée, l'heure qu'il est 45 minutes après 12 h 15. »",
        proof: [['pt', [13, 5], ''], ['pt', [5, 8], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [2, 13], who: { id: 'chattender', ...THIEF('Le Chat Tender', '#1f2937', '#dc2626'), off: [0.5, 0.35] },
        clue: "Le voleur. Son abscisse : le nombre d'heures dans 120 minutes. Son ordonnée : l'heure qu'il est 45 minutes après 12 h 15.",
        hint: "120 minutes = 2 heures. 12 h 15 + 45 min = 13 h. Le point (2 ; 13), au bout du dépôt.",
        found: "Le Chat Tender, roulé en boule derrière les wagons ! « Miaou… 2 et 13. J'allais rater mon train. Tiens, ta vis moletée. »",
        proof: [['pt', [2, 13], '(2 ; 13)']] }
    ]
  }
};
