/* Le Collège Thalès — un vrai collège, vu sans plafond : un grand couloir à casiers, et cinq salles (maths, cantine, CDI, sciences, gymnase).
   Repère : origine dans le coin du bâtiment, 1 carreau = 4 m, coordonnées de 0 à 14 (6e : nombres décimaux, fractions simples, durées).
   Dix manipulations : tableau de la salle de maths, vidéoprojecteur, casier à code, sonnerie, globe du CDI, éprouvettes (un casse-tête de transvasement),
   corde du gymnase (on grimpe), chaise à roulettes (on traverse le couloir), plateau de la cantine, craies à ramasser. Et aussi : la poursuite de Buvard. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeConePart, makeCylPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.5, col: '#fef3c7', top: '#d6c9a4' }, LINO = '#e2e8f0';
/* les cinq salles : [x0, y0, x1, y1, sol, nom, abscisse de la porte sur le couloir] */
const SALLES = [[0, 0, 6, 6, '#dbeafe', 'La salle de maths', 3], [8, 0, 14, 6, '#fde68a', 'La cantine', 11], [0, 8, 5, 14, '#e9d5ff', 'Le CDI', 2.5], [5, 8, 9.5, 14, '#bbf7d0', 'La salle de sciences', 7.2], [9.5, 8, 14, 14, '#fed7aa', 'Le gymnase', 11.8]];
const table = (L, x, y, w = 0.7, d = 0.45) => {   /* une table d'élèves : plateau sur pieds, chaises derrière, un cahier et une trousse */
  L.desk(x, y, w, d); const n = Math.max(1, Math.round(w / 0.5));
  for (let k = 0; k < n; k++) { const cx = x + (k - (n - 1) / 2) * (w / n); L.chair(cx, y + d / 2 + 0.16, -1.5708, k % 2 ? '#2563eb' : '#dc2626', '#475569');
    L.box(cx - 0.05, y + 0.04, 0.14, 0.1, 0.012, ['#f8fafc', '#fde68a', '#bbf7d0'][k % 3], { z: 0.28, ghost: true }); L.cyl(cx + 0.1, y - 0.06, 0.02, 0.09, ['#ef4444', '#3b82f6', '#22c55e'][(k + 1) % 3], { z: 0.28, n: 6, ghost: true }); }
};

export default {
  id: 'college',
  label: 'Le Collège Thalès', icon: '🏫', meta: '1 carreau = 4 m • origine dans le coin du bâtiment', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('college', { half: 7, origin: 'coin', salle: true, bg: '#1e293b', seed: 479, walkers: 8, crowd: ['kid', 'kid', 'profmaths', 'kid', 'surveillant', 'kid', 'cuisinier', 'kid'] });
    const X = L.X, Y = L.Y;
    /* ---------- les sols, les murs : chaque salle a une porte sur le couloir ; l'entrée est en bas, entre la salle de maths et la cantine ---------- */
    L.rect(0, 0, 14, 14, LINO);
    for (const [x0, y0, x1, y1, col, name, px] of SALLES) {
      L.rect(x0, y0, x1, y1, col); L.poi(name, (x0 + x1) / 2, (y0 + y1) / 2, 0.8, `${name} du Collège Thalès.`);
      const yc = y0 === 0 ? y1 : y0; L.wall(x0, yc, px - 0.6, yc, MUR); L.wall(px + 0.6, yc, x1, yc, MUR);
    }
    for (const [x0, y0, x1, y1] of [[0, 0, 6.3, 0], [7.7, 0, 14, 0], [0, 14, 14, 14], [0, 0, 0, 14], [14, 0, 14, 14], [6, 0, 6, 6], [8, 0, 8, 6], [5, 8, 5, 14], [9.5, 8, 9.5, 14]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('Le couloir', 7, 7, 0.7, 'Le grand couloir : 56 m de long, et des casiers contre le mur.');
    /* ---------- le couloir : les casiers, la sonnerie, la chaise à roulettes du surveillant ---------- */
    for (let k = 0; k < 6; k++) { const x = 3.5 + k * 0.42; L.box(x, 7.82, 0.4, 0.26, 0.6, ['#2563eb', '#dc2626', '#16a34a'][k % 3], { top: '#94a3b8' }); }
    L.gadget({ id: 'casier', x: 4.6, y: 7.3, at: [4.6, 7.82, 1.0], r: 0.5, name: 'Le casier 12', verb: 'Composer le code de', icon: '🔐', dur: 2,
      text: "Le casier 12, celui qu'on a forcé. Son cadenas a un code à trois chiffres : « le chiffre des unités, puis celui des dixièmes, puis celui des centièmes du nombre 4,57 ».",
      ask: { q: 'Quel est le code du cadenas ?', answer: 457, hint: 'Dans 4,57 : 4 unités, 5 dixièmes, 7 centièmes.' }, again: 'Clic ! Le casier 12 est vide : le voleur est passé par là.' });
    L.box(13.7, 7, 0.1, 0.3, 0.2, '#dc2626', { z: 0.5, ghost: true });
    L.gadget({ id: 'sonnerie', x: 13.2, y: 7, at: [13.7, 7, 1.1], r: 0.5, name: 'La sonnerie', verb: 'Déclencher', icon: '🔔', dur: 1.6,
      text: "Le bouton de la sonnerie. Une heure de cours dure 55 minutes, et la matinée compte 4 heures de cours et une récréation de 15 minutes.",
      ask: { q: 'Combien de minutes dure la matinée ?', answer: 235, hint: '4 × 55 = 220 minutes de cours, plus 15 minutes de récréation.' }, sfx: [[880, 0.25, 'square', 0.06, 0], [880, 0.25, 'square', 0.06, 0.35], [880, 0.5, 'square', 0.06, 0.7]], again: 'Driiing ! Tout le monde en récréation.' });
    const glisse = () => (GAD.ride === chaise ? Math.min(1, Math.max(0, (chaise.t / chaise.ride.dur - 0.1) / 0.8)) : 0);
    const chaise = L.gadget({ id: 'chaise', x: 3.6, y: 6.6, at: [3.6, 7, 0.9], r: 0.5, name: 'La chaise à roulettes', verb: 'S\'élancer sur', icon: '💺', dur: 6,
      text: "La chaise à roulettes du surveillant, abandonnée dans le couloir. Bien lancée, elle roule 2,5 mètres par seconde… jusqu'à la porte du gymnase, 30 m plus loin.",
      ask: { q: 'Combien de secondes met-elle pour parcourir ces 30 m ?', answer: 12, hint: '30 ÷ 2,5 : en 2 secondes elle fait 5 m, donc 30 m en 12 secondes.' },
      ride: { dur: 6, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), k = glisse(), e = 1 - (1 - k) ** 2; return [X(3.6 + 7.5 * e), Y(6.6 + 0.4 * on), 0.12 * on, e * TAU * 2]; } },
      landed: 'Douze secondes de glisse en vrai. Chut… le surveillant n\'a rien vu.' });
    L.anim([makeCylPart(0, 0, 0.1, 0.14, 0.04, 8, '#1f2937', '#334155'), makeBoxPart(-0.02, 0.1, 0.14, 0.04, 0.04, 0.24, '#1f2937', '#334155'), makeCylPart(0, 0, 0, 0.03, 0.1, 6, '#64748b', '#64748b')], () => { const k = glisse(), e = 1 - (1 - k) ** 2; return M4.mul(M4.T(X(3.6 + 7.5 * e), Y(7), 0), M4.RZ(e * TAU * 2)); });
    /* ---------- la salle de maths : le tableau, le vidéoprojecteur, les tables ---------- */
    L.box(3, 0.25, 3.4, 0.1, 0.7, '#14532d', { top: '#166534', z: 0.2, ghost: true }); L.solidRect(3, 0.2, 3.4, 0.2);
    for (const x of [1.3, 3, 4.7]) for (const y of [2.2, 3.6]) table(L, x, y);
    const tableau = L.gadget({ id: 'tableau', x: 3, y: 0.95, at: [3, 0.25, 1.3], r: 0.55, name: 'Le tableau', verb: 'Résoudre le calcul du', icon: '📐', dur: 2.4,
      text: "Au tableau, le calcul du jour : « 3 + 4 × 5 ». En dessous, quelqu'un a écrit 35, et le professeur l'a barré en rouge.",
      ask: { q: 'Quel est le bon résultat de 3 + 4 × 5 ?', answer: 23, hint: 'La multiplication est prioritaire : 4 × 5 d\'abord, puis on ajoute 3.' }, again: 'La craie crisse : 3 + 4 × 5 = 3 + 20 = 23.' });
    fxShow(L, tableau, [makeBoxPart(-0.03, -0.02, 0, 0.06, 0.04, 0.02, '#f8fafc', '#f8fafc', { includeBottom: true })], 2.4, 0.33, 0.6, u => M4.T(u * 1.2, 0, 0.08 * Math.sin(u * 25)));
    L.box(3, 4.8, 0.3, 0.3, 0.12, '#475569', { z: 0.3, top: '#64748b' });
    const projo = L.gadget({ id: 'projecteur', x: 3.7, y: 4.8, at: [3, 4.8, 0.9], r: 0.5, name: 'Le vidéoprojecteur', verb: 'Allumer', icon: '📽️', toggle: true, dur: 0.6,
      text: "Le vidéoprojecteur de la salle. À 2 m du tableau, l'image mesure 1,20 m de large. Plus on recule, plus elle grandit, dans les mêmes proportions.",
      ask: { q: 'À 5 m du tableau, quelle est la largeur de l\'image, en centimètres ?', answer: 300, hint: 'À 1 m : 60 cm de large. À 5 m : 5 fois plus.' }, again: 'Le faisceau s\'allume ou s\'éteint.' });
    L.anim([makeConePart(0, 0, 0, 0.5, 1, 4, '#fef9c3', { alpha: 0.18, closeBottom: false, smooth: true })], () => (gadgetU(projo) <= 0 ? M4.S(0) : M4.mul(M4.T(X(3), Y(4.8), 0.5), M4.RZ(-Math.PI / 2), M4.T(4.4, 0, 0), M4.RY(-Math.PI / 2), M4.S(1.6, 1.0, 4.4))));
    L.glow(3, 0.4, 0.7, 1.2, '255,250,200', () => gadgetU(projo));
    /* ---------- la cantine : la rampe des plateaux, les grandes tables ---------- */
    L.box(11, 0.6, 4.4, 0.5, 0.42, '#94a3b8', { top: '#cbd5e1' }); for (const x of [9.4, 12.6]) for (const y of [2.6, 4.2]) table(L, x, y, 1.6, 0.6);
    const plateau = L.gadget({ id: 'plateau', x: 11, y: 1.35, at: [11, 0.6, 1.0], r: 0.55, name: 'La rampe des plateaux', verb: 'Prendre un plateau à', icon: '🍽️', dur: 2,
      text: "Le self de la cantine. Au menu : une entrée parmi 3, un plat parmi 2, un dessert parmi 4.",
      ask: { q: 'Combien de menus différents peut-on composer ?', answer: 24, hint: 'Pour chaque entrée, 2 plats possibles ; pour chaque couple, 4 desserts : 3 × 2 × 4.' }, again: 'Carottes râpées, gratin, compote : bon appétit !' });
    fxShow(L, plateau, [makeBoxPart(-0.16, -0.1, 0, 0.32, 0.2, 0.02, '#f97316', '#fdba74', { includeBottom: true }), makeCylPart(-0.05, 0, 0.02, 0.06, 0.02, 8, '#f8fafc', '#f8fafc')], 9.4, 0.6, 0.43, u => M4.T(u * 3.0, 0, 0));
    /* ---------- le CDI : les rayonnages, le globe ---------- */
    for (const y of [9.4, 10.8, 12.2]) L.box(1.1, y, 1.6, 0.36, 0.5, '#92400e', { top: '#fde68a' }); table(L, 3.6, 12.4, 1.0, 0.7);
    L.cyl(3.6, 9.4, 0.05, 0.5, '#78350f');
    const globe = L.gadget({ id: 'globe', x: 3.6, y: 10.05, at: [3.6, 9.4, 1.1], r: 0.5, name: 'Le globe terrestre', verb: 'Faire tourner', icon: '🌍', dur: 3,
      text: "Le globe du CDI. La Terre fait un tour sur elle-même en 24 heures : 360° en 24 heures.",
      ask: { q: 'De combien de degrés tourne-t-elle en une heure ?', answer: 15, hint: '360° à partager en 24 heures.' }, again: 'Le globe tourne : l\'Europe, l\'Asie, le Pacifique…' });
    fxMove(L, globe, [makeBallPart(0, 0, 0, 0.2, 10, 7, '#2563eb', { band: '#16a34a' })], 3.6, 9.4, 0.7, (u, t) => M4.mul(M4.RX(0.4), M4.RZ(u * TAU * 2 + t * 0.1)));
    /* ---------- la salle de sciences : la paillasse et ses éprouvettes ---------- */
    L.box(7.2, 13.3, 3.4, 0.6, 0.42, '#f8fafc', { top: '#0f766e' }); for (const [d, c, hgt] of [[-0.5, '#38bdf8', 0.3], [0, '#a3e635', 0.22], [0.5, '#f472b6', 0.16]]) L.cyl(7.2 + d, 13.3, 0.07, hgt, c, { z: 0.42, ghost: true });
    table(L, 6.2, 10.2); table(L, 8.2, 10.2);
    L.gadget({ id: 'eprouvettes', x: 7.2, y: 12.55, at: [7.2, 13.3, 1.1], r: 0.55, name: 'Les éprouvettes', verb: 'Mesurer avec', icon: '⚗️', dur: 2,
      text: "L'expérience du jour demande exactement 3 décilitres d'eau. Sur la paillasse : un robinet et deux béchers sans graduation, un de 7 dL et un de 5 dL.",
      game: { kind: 'jugs', a: 7, b: 5, goal: 3, unit: ['décilitres', 'dL'], names: ['le bécher de 7 dL', 'le bécher de 5 dL'], rule: 'Obtiens exactement 3 décilitres dans un des deux béchers. Tu peux en remplir un au robinet, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Trois décilitres : par exemple 5 + 5 − 7 = 3.' });
    /* ---------- le gymnase : la corde à grimper, le panier ---------- */
    L.rect(10.2, 9, 13.3, 13, '#fdba74'); L.ring(11.75, 11, 0.7, 0.76, '#f8fafc');
    const CORDE = [13.2, 12.8], HAUTEUR = 1.6;
    L.rod([CORDE[0], CORDE[1], 0.05], [CORDE[0], CORDE[1], HAUTEUR + 0.3], 0.02, '#d6b98c'); L.box(CORDE[0], CORDE[1], 0.5, 0.5, 0.05, '#64748b', { z: HAUTEUR + 0.3, ghost: true });
    L.gadget({ id: 'corde', x: CORDE[0] - 0.55, y: CORDE[1] - 0.2, at: [CORDE[0], CORDE[1], 2.2], r: 0.5, name: 'La corde à grimper', verb: 'Grimper à', icon: '🧗', dur: 7,
      text: "La corde lisse du gymnase : 5 m jusqu'au plafond. Le record du collège est de 8 secondes pour monter.",
      ask: { q: 'À cette allure, combien de centimètres le champion monte-t-il en 4 secondes ?', answer: 250, hint: 'En 8 secondes : 500 cm. En 4 secondes, la moitié.' },
      ride: { dur: 7, ease: false, pose: 'hang', at: u => { const k = Math.min(1, u / 0.45, (1 - u) / 0.45); return [X(CORDE[0] - 0.55 + 0.42 * Math.min(1, k * 4)), Y(CORDE[1] - 0.2 + 0.2 * Math.min(1, k * 4)), HAUTEUR * 0.8 * k, 0.4]; } },
      landed: 'Tout en haut, on touche le plafond : 5 m. Redescends doucement, sans te brûler les mains !' });
    /* ---------- cinq craies tombées ---------- */
    [[5.3, 1.1], [0.7, 5.2], [9.0, 6.9], [4.3, 8.7], [12.9, 9.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'craie' + i, group: 'craies', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les craies tombées' : 'Une craie tombée', verb: 'Ramasser', icon: '🖍️',
        done: 'Cinq craies : une boîte en contient 12. Il t\'en manque sept pour qu\'elle soit pleine.' });
      fxItem(L, q, [makeBoxPart(-0.012, -0.05, 0, 0.024, 0.1, 0.024, ['#f8fafc', '#fde047', '#f9a8d4', '#93c5fd', '#f8fafc'][i], '#f8fafc', { includeBottom: true })]);
    });
    /* ---------- les gens du collège ---------- */
    L.cast(5.0, 3.0, 'Une élève de 6e', 'vacancier', "« Au tableau, j'avais trouvé 35. Mais non : on fait d'abord la multiplication. 3 + 20, ça fait 23 ! »");
    L.cast(12.9, 5.0, 'Le chef cuisinier', 'cuisinier', "« 480 repas par jour, 4 jours par semaine : 1 920 repas chaque semaine. Et pas un grain de riz en trop ! »");
    L.cast(2.5, 13.2, 'Une lectrice', 'biblio', "« Le CDI a 3 rayonnages de 6 étagères, 40 livres par étagère : 720 livres. J'en ai lu 72 : un dixième, tout juste. »");
    L.cast(10.6, 9.6, 'Le professeur d\'EPS', 'sportif', "« Le cercle central du gymnase a un rayon de 1,80 m en vrai. Son diamètre ? Le double : 3,60 m. »");
    L.cast(9.6, 7.4, 'Un surveillant', 'surveillant', "« Qui a encore pris ma chaise ? … La récréation dure 15 minutes : un quart d'heure, pas une seconde de plus. »");
    L.chase(6, 7, 'Buvard le chapardeur', { col: '#1e3a8a', col2: '#93c5fd', boast: 'J\'ai bu toute l\'encre des stylos rouges.' });
    L.spawn(7, 0.8);
    L.dress({ on: 'tout', gap: 1.8, mix: [['plante', 3], ['ficus', 2], ['poubelle', 2, '#16a34a'], ['tabouret', 2, '#2563eb'], ['ballon', 2], ['fauteuil', 1, '#f59e0b']], n: 16 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le casier forcé du Collège Thalès', piece: 'la mine',
    intro: "Bienvenue au Collège Thalès, vu sans plafond : un grand couloir et cinq salles. L'origine du repère est dans le coin du bâtiment, et 1 carreau = 4 m. Ce matin, le casier 12 a été forcé : la mine du Compas d'Or n'y est plus. Mène l'enquête de salle en salle, et essaie tout : le tableau, la corde du gymnase, la chaise à roulettes !",
    steps: [
      { lvl: '6e', title: 'La principale', at: [7, 2], who: { id: 'principale', name: 'La principale', look: 'maitre', off: [0, 0.6] },
        clue: "La principale du collège t'attend dans l'entrée, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : juste après la porte.",
        found: "« Le casier 12 a été forcé pendant la récréation ! Le professeur de maths a tout vu depuis sa salle. Son abscisse : le chiffre des dixièmes de 7,26. Son ordonnée : le chiffre des unités de 14,9. »" },
      { lvl: '6e', title: 'Le professeur de maths', at: [2, 4], who: { id: 'profmaths', name: 'Le professeur de maths', look: 'profmaths', off: [-0.5, 0.4] },
        clue: "Le professeur de maths, dans sa salle. Son abscisse : le chiffre des dixièmes de 7,26. Son ordonnée : le chiffre des unités de 14,9.",
        hint: "Dans 7,26 : 7 unités, 2 dixièmes, 6 centièmes. Dans 14,9 : 1 dizaine, 4 unités, 9 dixièmes. Le point (2 ; 4).",
        found: "« Une queue rousse a filé dans le couloir, vers le CDI ! La documentaliste y est. Son abscisse : 0,3 × 10. Son ordonnée : 1,1 × 10. »",
        quiz: { q: 'Dans le nombre 38,507, quel est le chiffre des centièmes ?', opts: ['0', '5', '7', '8'], ok: 0, why: '38,507 : 5 dixièmes, 0 centième, 7 millièmes.' },
        proof: [['pt', [2, 4], '(2 ; 4)']] },
      { lvl: '6e', title: 'La documentaliste', at: [3, 11], who: { id: 'documentaliste', name: 'La documentaliste', look: 'biblio', off: [0.55, 0.3] },
        clue: "La documentaliste, au CDI. Son abscisse : 0,3 × 10. Son ordonnée : 1,1 × 10.",
        hint: "Multiplier par 10 décale la virgule d'un rang vers la droite : 0,3 × 10 = 3 et 1,1 × 10 = 11.",
        found: "« Chut… Il a renversé le globe, puis il est reparti vers la cantine. Le cuisinier a perdu son chat dans la course. Va voir le cuisinier, au point (11 ; 3). »",
        proof: [['pt', [3, 11], '(3 ; 11)']] },
      { lvl: '6e', title: 'Le chat du cuisinier', at: [11, 3], who: { id: 'livr', name: 'Le cuisinier', look: 'cuisinier', off: [0.2, 0.6] },
        deliver: { item: { name: 'le chat du cuisinier', kind: 'cat', col: '#f59e0b', col2: '#fef3c7' }, spots: [[10, 11], [10, 5], [7, 11]],
          wrong: p => `« Ce n'est pas Ratatouille ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : abscisse 2,5 × 4, ordonnée 5,5 × 2. »` },
        clue: "Le cuisinier est au point (11 ; 3), à la cantine. Son chat a filé : son abscisse vaut 2,5 × 4, son ordonnée 5,5 × 2. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "2,5 × 4 = 10 (quatre fois deux et demi). 5,5 × 2 = 11. Le point (10 ; 11), dans le gymnase.",
        found: "« Ratatouille ! » Il était en (10 ; 11), au gymnase. « Il sent le renard… et il gratte sous le panneau d'affichage du couloir, au point (7 ; 5). »",
        proof: [['pt', [11, 3], ''], ['pt', [10, 11], 'le bon']] },
      { lvl: '6e', title: "Le panneau d'affichage", at: [11, 7],
        code: { kind: 'mots', msg: [['Abscisse : ZONE'], ['Ordonnée : STEP']], sign: { at: [7, 5], name: "le panneau d'affichage", read: 'Deux mots sont griffonnés sur le panneau. Tu les recopies.' } },
        clue: "Sur le panneau d'affichage du couloir, au point (7 ; 5), deux mots ont été griffonnés. Ce sont des anagrammes : remets leurs lettres dans l'ordre pour lire deux nombres, puis va à ce point.",
        hint: "Chaque mot cache un nombre écrit en lettres, avec exactement les mêmes lettres. ZONE : un nombre entre dix et douze. STEP : un nombre entre six et huit.",
        trace: 'poils:#ea580c+mot', found: "ZONE, c'est ONZE. STEP, c'est SEPT. Le point (11 ; 7) ! Une touffe de poils roux, et un mot : « La suite est au tableau : abscisse, la valeur de 3x − 6 pour x = 4 ; ordonnée, le nombre, parmi 8, 9 et 10, pour lequel 2x + 1 = 19. »",
        quiz: { q: 'Quel nombre se cache dans l\'anagramme « ZEDOU » ?', opts: ['12', '10', '2', '16'], ok: 0, why: 'Z, E, D, O, U : ce sont les lettres de DOUZE.' },
        proof: [['pt', [11, 7], '(11 ; 7)']] },
      { lvl: '5e', title: 'Écrit au tableau', at: [6, 9],
        clue: "Deux lignes sont écrites au tableau. Abscisse : la valeur de 3x − 6 pour x = 4. Ordonnée : le nombre, parmi 8, 9 et 10, pour lequel 2x + 1 = 19.",
        hint: "3x veut dire 3 × x : remplace x par 4. Pour l'ordonnée, essaie 8, puis 9, puis 10 à la place de x.",
        trace: 'craie', found: "3 × 4 − 6 = 12 − 6 = 6. Et 2 × 9 + 1 = 19 : c'est 9. Le point (6 ; 9) ! Sur le sol, à la craie : « Cherche du côté des sciences : abscisse 4,5 × 2, ordonnée 2,4 × 5. »",
        quiz: { q: 'Combien vaut 5x − 3 pour x = 2 ?', opts: ['7', '49', '4', '10'], ok: 0, why: '5x veut dire 5 × x : 5 × 2 − 3 = 10 − 3 = 7 (et non 52 − 3).' },
        proof: [['pt', [6, 9], '(6 ; 9)']] },
      { lvl: '6e', title: 'Le voleur', at: [9, 12], who: { id: 'renardepsilon', ...THIEF('Le Renard Epsilon', '#c2410c', '#fed7aa'), off: [-0.45, 0.4] },
        clue: "Le voleur se cache dans une salle : son abscisse vaut 4,5 × 2, son ordonnée 2,4 × 5.",
        hint: "4,5 × 2 = 9 et 2,4 × 5 = 12 : le point (9 ; 12), dans la salle de sciences.",
        found: "Le Renard Epsilon, tapi au bout de la paillasse ! « Glap… 9 et 12, bien calculé. Je voulais écrire mes devoirs avec une mine en or. Tiens, la voilà. »",
        proof: [['pt', [9, 12], '(9 ; 12)']] }
    ]
  }
};
