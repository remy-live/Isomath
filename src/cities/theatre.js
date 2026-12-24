/* Le théâtre — un vrai intérieur, vu sans plafond : le foyer et sa billetterie, la salle et ses rangées de fauteuils, la fosse d'orchestre, la scène,
   les coulisses et l'arrière-scène. Repère : l'origine O est au milieu de la salle ; 1 carreau = 2 m ; coordonnées de −7 à 7
   (3e : fonctions — images et antécédents —, théorème de Thalès, probabilités, fractions irréductibles).
   Huit manipulations : la trappe de la scène, le monte-décor des cintres (deux où l'on est emmené), le rideau, le projecteur, la billetterie,
   le chapeau des rôles, les fauteuils, le piano de la fosse ; et les masques à ramasser. Et aussi : la poursuite de Tirade le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBlobPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f3e8d8', top: '#b08968' }, MOQUETTE = '#7f1d1d', PLANCHER = '#c8a06a', VELOURS = '#b91c1c', OR = '#eab308';
const RANGS = [-3.8, -2.9, -2.0, -1.1, -0.2];

export default {
  id: 'theatre',
  label: 'Le théâtre', icon: '🎭', meta: '1 carreau = 2 m • origine au milieu de la salle', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('theatre', { half: 7, salle: true, bg: '#1c1014', seed: 619, walkers: 6, crowd: ['elder', 'tourist', 'musicien', 'kid', 'plain', 'magicien'] });
    const X = L.X, Y = L.Y;
    /* ---------- les sols et les murs : foyer en bas, salle, fosse, scène, coulisses, arrière-scène ---------- */
    L.rect(-7, -7, 7, 7, '#3f2a2a'); L.rect(-7, -7, 7, -4.5, '#e9d8b8'); L.rect(-5, -4.5, 5, 1, MOQUETTE); L.rect(-5, 1, 5, 2, '#2a1c1c'); L.rect(-5, 2, 5, 5, PLANCHER); L.rect(-0.5, -4.5, 0.5, 1, '#9f2a2a');
    for (const [x0, y0, x1, y1] of [[-7, -7, -0.8, -7], [0.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7], [-7, -4.5, -3.6, -4.5], [-2.6, -4.5, 2.6, -4.5], [3.6, -4.5, 7, -4.5], [-5, 5, -1, 5], [1, 5, 5, 5], [-5, 2, -5, 2.5], [5, 2, 5, 2.5]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('Le foyer', 0, -5.6, 0.8, 'Le foyer : on y prend son billet, on y attend la sonnerie.'); L.poi('La scène', 0, 3.6, 0.5, 'La scène : 20 m de large, 6 m de profondeur, et une trappe bien cachée.');
    L.poi('Les coulisses', -6, 4, 0.8, 'Les coulisses : chut, on répète !'); L.poi("L'arrière-scène", 0, 6.2, 0.8, "L'arrière-scène : décors, malles et costumes.");
    /* ---------- les fauteuils : cinq rangées, une allée au milieu ---------- */
    for (const y of RANGS) for (const s of [-1, 1]) {   /* une rangée : le socle, puis neuf fauteuils de velours — coussin rebondi, dossier arrondi — entre des accoudoirs dorés */
      L.box(s * 2.4, y, 3.6, 0.36, 0.1, '#450a0a', { top: '#5b1212' });
      for (let k = 0; k < 9; k++) { const x = s * (0.8 + k * 0.4); C.parts.push(makeBlobPart(X(x), Y(y + 0.03), 0.15, 0.16, 0.14, 0.06, 8, 3, '#dc2626'), makeBlobPart(X(x), Y(y - 0.14), 0.3, 0.17, 0.045, 0.17, 8, 4, VELOURS)); }
      for (let k = 0; k <= 9; k++) { L.box(s * (0.6 + k * 0.4), y, 0.04, 0.3, 0.1, '#7f1d1d', { z: 0.1, ghost: true }); C.parts.push(makeBlobPart(X(s * (0.6 + k * 0.4)), Y(y + 0.02), 0.215, 0.03, 0.15, 0.018, 6, 3, OR)); }
    }
    L.gadget({ id: 'fauteuils', x: -4.65, y: -2.0, at: [-2.4, -2.0, 0.8], r: 0.5, name: 'Les fauteuils', verb: 'Compter', icon: '💺', dur: 1.5,
      text: "Le plan de la grande salle (celle-ci n'en est que la maquette) : la rangée 1 compte 10 fauteuils, et chaque rangée en compte 2 de plus que la précédente.",
      ask: [{ q: 'Combien de fauteuils compte la rangée 8 ?', answer: 24, hint: 'De la rangée 1 à la rangée 8, on ajoute 7 fois 2 fauteuils : 10 + 14.' }, { q: 'Combien de fauteuils y a-t-il en tout dans les 8 premières rangées ?', answer: 136, hint: 'Associe les rangées deux à deux : 10 + 24, 12 + 22… Cela fait 4 fois 34.' }], again: 'Dix, douze, quatorze… chaque rangée gagne deux fauteuils.' });
    /* ---------- la billetterie ---------- */
    L.box(-4.6, -5.9, 1.4, 0.6, 0.8, '#7c2d12', { top: OR }); L.box(-4.6, -5.59, 0.8, 0.012, 0.3, '#fef3c7', { z: 0.42, ghost: true });
    L.gadget({ id: 'billetterie', x: -4.6, y: -5.15, at: [-4.6, -5.9, 1.2], r: 0.5, name: 'La billetterie', verb: 'Demander à', icon: '🎟️', dur: 1.5,
      text: "La billetterie : 12 € la place, quel que soit le fauteuil. La recette est donc une fonction linéaire du nombre x de places vendues : f(x) = 12x.",
      ask: [{ q: 'Quelle est l\'image de 150 par f, c\'est-à-dire la recette pour 150 places, en euros ?', answer: 1800, hint: 'f(150) = 12 × 150.' }, { q: 'Quel est l\'antécédent de 2 400 par f, c\'est-à-dire le nombre de places à vendre pour une recette de 2 400 € ?', answer: 200, hint: 'On cherche x tel que 12x = 2 400 : x = 2 400 ÷ 12.' }], again: 'f(x) = 12x : l\'image donne la recette, l\'antécédent donne le nombre de places.' });
    /* ---------- le projecteur ---------- */
    for (const [dx, dy] of [[-0.2, -0.12], [0.2, -0.12], [0, 0.22]]) L.rod([5.9 + dx, -4.0 + dy, 0], [5.9, -4.0, 0.9], 0.016, '#1f2937');
    L.box(5.9, -4.0, 0.26, 0.36, 0.24, '#111827', { z: 0.9, top: '#374151', ghost: true }); L.solidCirc(5.9, -4.0, 0.22);
    const projo = L.gadget({ id: 'projecteur', x: 5.9, y: -3.2, at: [5.9, -4.0, 1.4], r: 0.5, name: 'Le projecteur', verb: 'Allumer', icon: '🔦', toggle: true, dur: 1,
      text: "La poursuite, le gros projecteur du fond de salle. Son faisceau est un cône : à 3 m du projecteur, le disque de lumière a un diamètre de 1,5 m. La scène est à 12 m.",
      ask: { q: 'Quel est le diamètre du disque de lumière sur la scène, en mètres ?', answer: 6, hint: 'C\'est une situation de Thalès : 12 m, c\'est 4 fois 3 m, donc le diamètre est 4 fois plus grand.' }, again: 'Le rond de lumière s\'allume ou s\'éteint sur la scène.' });
    L.glow(0, 3.5, 0.3, 1.6, '254,240,138', () => gadgetU(projo));
    fxShow(L, projo, [makeCylPart(0, 0, 0, 1.2, 0.012, 20, '#fef08a', '#fef9c3', { closeBottom: true })], 0, 3.5, 0.004);
    /* ---------- la fosse d'orchestre et son piano ---------- */
    L.box(3.0, 1.5, 1.0, 0.5, 0.45, '#111827', { top: '#1f2937' }); L.box(3.0, 1.2, 0.9, 0.12, 0.04, '#f8fafc', { z: 0.36, ghost: true });
    for (const x of [-3.6, -2.4, -1.2, 0.6, 1.6]) L.box(x, 1.5, 0.24, 0.24, 0.2, '#44403c', { ghost: true });
    const piano = L.gadget({ id: 'piano', x: 3.0, y: 0.65, at: [3.0, 1.5, 0.9], r: 0.55, name: 'Le piano de la fosse', verb: 'Jouer du', icon: '🎹', dur: 3,
      text: "Le piano de la fosse d'orchestre : 88 touches, dont 36 noires. Si l'on frappe une touche au hasard, la probabilité qu'elle soit noire est 36/88.",
      ask: { q: 'Écris cette fraction sous forme irréductible : 9 sur combien ?', answer: 22, hint: '36 et 88 sont tous les deux divisibles par 4 : 36 ÷ 4 = 9 et 88 ÷ 4 = 22.' },
      sfx: [[262, 0.2, 'triangle', 0.05, 0], [330, 0.2, 'triangle', 0.05, 0.25], [392, 0.2, 'triangle', 0.05, 0.5], [523, 0.5, 'triangle', 0.05, 0.75]], again: 'Do, mi, sol, do : la fosse résonne.' });
    fxRise(L, piano, 3.0, 1.5, 0.6, 4, ['#f8fafc', OR], 0.9, { size: 0.05 });
    /* ---------- le rideau ---------- */
    const rideau = L.gadget({ id: 'rideau', x: -5.9, y: 1.5, at: [-5.0, 2.1, 1.2], r: 0.55, name: 'Le rideau', verb: 'Tirer la corde du', icon: '🎭', toggle: true, dur: 2,
      text: "La corde du grand rideau rouge. Ce soir, la pièce compte 3 actes de 35 minutes, séparés par 2 entractes de 15 minutes.",
      ask: { q: 'Combien de minutes s\'écoulent entre le lever et le baisser du rideau ?', answer: 135, hint: '3 × 35 = 105 et 2 × 15 = 30.' }, sfx: [[120, 1.4, 'sawtooth', 0.03, 0]], again: 'Le rideau s\'ouvre ou se referme, dans un froissement de velours.' });
    for (const s of [-1, 1]) L.anim([makeBoxPart(-2.5, -0.05, 0, 5.0, 0.1, 1.5, VELOURS, '#7f1d1d'), makeBoxPart(-2.5, -0.06, 1.3, 5.0, 0.12, 0.08, OR, OR, { includeBottom: true })], () => { const k = gadgetU(rideau); return M4.mul(M4.T(X(s * (2.5 + 2.1 * k)), Y(2.08), 0), M4.S(1 - 0.84 * k, 1, 1)); });
    /* ---------- la trappe : on disparaît sous la scène, et l'on ressort de l'autre côté ---------- */
    for (const x of [-2, 2]) { L.rect(x - 0.4, 3.1, x + 0.4, 3.9, '#8a6a3c'); L.line(x - 0.4, 3.5, x + 0.4, 3.5, '#5b4424', 0.03); }
    L.gadget({ id: 'trappe', x: -2, y: 2.75, at: [-2, 3.5, 0.6], r: 0.5, name: 'La trappe de la scène', verb: 'Descendre par', icon: '🕳️', dur: 6,
      text: "Une trappe dans le plancher de la scène : les magiciens y disparaissent pour reparaître de l'autre côté. Sous la scène, le tunnel passe par le centre : la seconde trappe est le symétrique de la première par rapport à l'axe des ordonnées.",
      ask: { q: 'La première trappe est au point (−2 ; 3,5). Quelle est l\'abscisse de la seconde ?', answer: 2, hint: 'Par rapport à l\'axe des ordonnées, l\'abscisse devient son opposé et l\'ordonnée ne change pas.' },
      ride: { dur: 6, ease: false, at: u => { const k = Math.min(1, Math.max(0, (u - 0.25) / 0.5)), z = -0.9 * Math.max(0, Math.min(1, (u - 0.12) / 0.13, (0.88 - u) / 0.13)); return [X(-2 + 4 * k), Y(u < 0.12 ? 2.75 + 0.75 * u / 0.12 : u > 0.88 ? 3.5 - 0.75 * (u - 0.88) / 0.12 : 3.5), z, 0]; } },
      sfx: [[300, 0.3, 'sine', 0.05, 0.8], [600, 0.3, 'sine', 0.05, 4.6]], landed: 'Abracadabra ! Disparu d\'un côté, reparu de l\'autre.' });
    /* ---------- le chapeau des rôles ---------- */
    L.box(3.6, 4.3, 0.5, 0.4, 0.4, '#7c2d12', { top: '#92400e' }); L.cyl(3.6, 4.3, 0.16, 0.02, '#111827', { z: 0.4, ghost: true, n: 12 }); L.cyl(3.6, 4.3, 0.1, 0.16, '#111827', { z: 0.42, ghost: true, n: 10 });
    const chapeau = L.gadget({ id: 'chapeau', x: 3.6, y: 3.6, at: [3.6, 4.3, 1.0], r: 0.5, name: 'Le chapeau des rôles', verb: 'Tirer un papier dans', icon: '🎩', dur: 2,
      text: "Pour distribuer les rôles, le metteur en scène a glissé 5 papiers dans un chapeau : 2 « pirate », 2 « fée » et 1 « dragon ». Tu en tires un au hasard.",
      ask: { q: 'Quelle est la probabilité de tirer « pirate », en pourcentage ?', answer: 40, hint: '2 chances sur 5 : 2/5 = 4/10 = 40/100.' }, again: 'Tu tires… « dragon » ! Une chance sur cinq : 20 %.' });
    fxShow(L, chapeau, [makeBoxPart(-0.05, -0.035, 0, 0.1, 0.07, 0.006, '#fef3c7', '#fef3c7', { includeBottom: true })], 3.6, 4.3, 0.6, u => M4.T(0, 0, 0.3 * Math.sin(u * Math.PI)));
    /* ---------- le monte-décor des cintres, dans la coulisse de droite ---------- */
    for (const d of [-0.4, 0.4]) L.rod([6.0 + d, 3.6, 0], [6.0 + d, 3.6, 2.2], 0.025, '#44403c'); L.rod([5.6, 3.6, 2.2], [6.4, 3.6, 2.2], 0.03, '#44403c'); L.solidRect(6.0, 3.6, 0.9, 0.5);
    const monte = L.gadget({ id: 'cintres', x: 6.0, y: 2.85, at: [6.0, 3.6, 1.2], r: 0.5, name: 'Le monte-décor', verb: 'Monter sur', icon: '🧗', dur: 8,
      text: "Le monte-décor des cintres : une plate-forme, des cordes et un palan à 4 brins. Avec ce palan, la force à fournir est divisée par 4.",
      ask: { q: 'Le décor du château pèse 120 kg. C\'est comme si le machiniste en soulevait combien, en kilogrammes ?', answer: 30, hint: '120 ÷ 4.' },
      ride: { dur: 8, pose: 'cheer', at: u => { const k = Math.min(1, u / 0.4, (1 - u) / 0.4); return [X(6.0), Y(2.85 + 0.75 * Math.min(1, k * 3)), 0.06 + 1.5 * Math.max(0, (k - 0.33) / 0.67), 3.14]; } }, landed: 'Tout en haut des cintres, au milieu des toiles peintes, puis retour sur le plancher.' });
    fxMove(L, monte, [makeBoxPart(-0.38, -0.22, 0, 0.76, 0.44, 0.05, '#92400e', '#b45309', { includeBottom: true }), makeRodPart([-0.36, 0, 0.05], [0, 0, 0.6], 0.008, '#d6d3d1'), makeRodPart([0.36, 0, 0.05], [0, 0, 0.6], 0.008, '#d6d3d1')], 6.0, 3.6, 0.01, u => { const k = Math.min(1, u / 0.4, (1 - u) / 0.4); return M4.T(0, 0, u > 0 && u < 1 ? 1.5 * Math.max(0, (k - 0.33) / 0.67) : 0); });
    /* ---------- l'arrière-scène et les coulisses : malles, portants, toiles ---------- */
    for (const [x, y] of [[-3.6, 6.3], [3.2, 6.4], [-6.2, 6.2]]) { L.box(x, y, 0.7, 0.45, 0.4, '#92400e', { top: '#b45309' }); L.box(x, y, 0.74, 0.06, 0.42, OR, { ghost: true }); }
    L.rod([-6.6, 4.4, 0.9], [-5.6, 4.4, 0.9], 0.016, '#94a3b8'); for (const x of [-6.6, -5.6]) L.cyl(x, 4.4, 0.02, 0.9, '#94a3b8'); for (let k = 0; k < 5; k++) L.box(-6.4 + k * 0.2, 4.4, 0.12, 0.05, 0.5, ['#7c3aed', '#16a34a', '#dc2626', '#f59e0b', '#0ea5e9'][k], { z: 0.36, ghost: true });
    L.box(-3, 4.9, 3.6, 0.05, 1.3, '#38bdf8', { ghost: true }); L.box(3, 4.9, 3.6, 0.05, 1.3, '#4ade80', { ghost: true });
    /* ---------- cinq masques ---------- */
    [[-6.4, -6.3], [6.3, -6.2], [-6.3, 0.4], [6.4, -1.6], [4.4, 6.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'masque' + i, group: 'masques', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les masques' : 'Un masque', verb: 'Ramasser', icon: '🎭',
        done: 'Cinq masques retrouvés : deux qui rient, trois qui pleurent. Probabilité d\'en tirer un qui rit : 2 sur 5.' });
      fxItem(L, q, [makeBoxPart(-0.07, -0.01, 0.04, 0.14, 0.02, 0.16, i < 2 ? '#fef3c7' : '#e0e7ff', i < 2 ? OR : '#6366f1', { includeBottom: true })]);
    });
    /* ---------- les gens du théâtre ---------- */
    L.cast(-0.6, 4.3, 'Une comédienne', 'magicien', "« Mon rôle : 120 répliques. J'en sais déjà les trois quarts : 90. Plus que 30 ! »");
    L.cast(-5.9, -1.2, 'Un éclairagiste', 'operateur', "« Je passe la lumière de 100 % à 60 %, puis de 60 % à 30 %. La seconde fois, j'ai baissé de moitié : −50 %, pas −30 % ! »");
    L.cast(1.8, -5.8, 'Un spectateur', 'grandpere', "« Trois places à 12 € : 36 €. Le prix est proportionnel au nombre de places : c'est une fonction linéaire. »");
    L.chase(6, 1, 'Tirade le chapardeur', { col: '#7c3aed', col2: OR, boast: 'J\'ai salué le public. Il n\'y avait personne.' });
    L.spawn(0, -6.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['projecteur', 3], ['ficus', 2, '#2f7d3a', '#7f1d1d'], ['lampadaire', 2, '#fca5a5'], ['fauteuil', 2, '#991b1b'], ['tabouret', 1, '#facc15']], n: 10 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le compas de la décoratrice', piece: 'le compas à pointes sèches',
    intro: "Bienvenue au théâtre ! Un foyer, une salle aux fauteuils rouges, une scène et des coulisses pleines de secrets. L'origine du repère est au milieu de la salle, 1 carreau = 2 m, et les coordonnées vont de −7 à 7. Le compas à pointes sèches du Compas d'Or, qui servait à tracer les décors, a disparu de l'atelier. Interroge la troupe, et essaie tout : la trappe, le rideau, le monte-décor !",
    steps: [
      { lvl: '3e', title: "L'ouvreuse", at: [0, -5], who: { id: 'ouvreuse', name: "L'ouvreuse", look: 'billettiste', off: [0.6, -0.3] },
        clue: "L'ouvreuse t'attend dans le foyer, au point (0 ; −5).",
        hint: "Abscisse 0, ordonnée −5 : tout droit en entrant.",
        found: "« Le compas de la décoratrice a disparu ! Le régisseur a vu une ombre. Prends la fonction f : x ↦ 3x − 9. Son abscisse est l'image de 1 par f ; son ordonnée, l'image de 4. »" },
      { lvl: '3e', title: 'Le régisseur', at: [-6, 3], who: { id: 'regisseur', name: 'Le régisseur', look: 'operateur', off: [0.5, 0.4] },
        clue: "Le régisseur. Avec la fonction f : x ↦ 3x − 9, son abscisse est f(1) et son ordonnée est f(4).",
        hint: "f(1) = 3 × 1 − 9 = −6 et f(4) = 3 × 4 − 9 = 3. Le point (−6 ; 3), dans la coulisse.",
        found: "« Un oiseau qui répétait toutes mes consignes ! Il a traversé la scène. La costumière : avec g : x ↦ x² − 3, son abscisse est g(3) et son ordonnée g(−3). »",
        proof: [['pt', [-6, 3], '(−6 ; 3)']] },
      { lvl: '3e', title: 'La costumière', at: [6, 6], who: { id: 'costumiere', name: 'La costumière', look: 'peintre', off: [-0.5, 0.3] },
        clue: "La costumière. Avec la fonction g : x ↦ x² − 3, son abscisse est g(3) et son ordonnée est g(−3).",
        hint: "g(3) = 9 − 3 = 6. Et g(−3) = (−3)² − 3 = 9 − 3 = 6 aussi : deux nombres opposés ont le même carré. Le point (6 ; 6).",
        found: "« Il m'a pris une plume de chapeau, puis il s'est envolé. Le chien du metteur en scène a bondi derrière lui ! Le metteur en scène est dans l'allée, au point (0 ; −2). »",
        quiz: { q: 'Pour la fonction h : x ↦ 2x + 1, quel est l\'antécédent de 7 ?', opts: ['3', '15', '4', '7'], ok: 0, why: 'On cherche x tel que 2x + 1 = 7 : 2x = 6, donc x = 3. (15 est l\'image de 7, pas son antécédent.)' },
        proof: [['pt', [6, 6], '(6 ; 6)']] },
      { lvl: '3e', title: 'Le chien du metteur en scène', at: [0, -2], who: { id: 'livr', name: 'Le metteur en scène', look: 'loyal', off: [0, -0.6] },
        deliver: { item: { name: 'le chien du metteur en scène', kind: 'dog', col: '#44403c', col2: '#eab308' }, spots: [[-5, 5], [5, 5], [-5, -3]],
          wrong: p => `« Ce n'est pas Cabot ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : avec h : x ↦ −2x + 1, son abscisse est h(3) et son ordonnée h(−2). »` },
        clue: "Le metteur en scène est au point (0 ; −2). Avec la fonction h : x ↦ −2x + 1, l'abscisse de son chien est h(3) et son ordonnée est h(−2). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "h(3) = −2 × 3 + 1 = −5. Et h(−2) = −2 × (−2) + 1 = 4 + 1 = 5. Le point (−5 ; 5), dans la coulisse.",
        found: "« Cabot ! » Il était en (−5 ; 5). « Il grogne vers l'arrière-scène… Le voleur : avec k : x ↦ 2x + 1, son abscisse est l'antécédent de 1, et son ordonnée l'image de 2,5. »",
        proof: [['pt', [0, -2], ''], ['pt', [-5, 5], 'le bon']] },
      { lvl: '3e', title: 'Le voleur', at: [0, 6], who: { id: 'perroquetimage', ...THIEF('Le Perroquet Image', '#16a34a', '#facc15'), off: [0.5, 0.3] },
        clue: "Le voleur. Avec la fonction k : x ↦ 2x + 1, son abscisse est l'antécédent de 1, et son ordonnée est l'image de 2,5.",
        hint: "Antécédent de 1 : 2x + 1 = 1, donc x = 0. Image de 2,5 : 2 × 2,5 + 1 = 6. Le point (0 ; 6).",
        found: "Le Perroquet Image, caché derrière les décors ! « Image, image ! Antécédent, antécédent ! Je répète tout, mais je mélange les deux. Coco voulait tracer des ronds. Tiens, ton compas. »",
        proof: [['pt', [0, 6], '(0 ; 6)']] }
    ]
  }
};
