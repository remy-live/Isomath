/* La bibliothèque — un vrai intérieur, vu sans plafond : le hall d'accueil, les rayonnages, la salle de lecture, et une réserve cachée derrière une étagère.
   Repère : origine dans le coin du bâtiment, 1 carreau = 2 m, coordonnées de 0 à 14 (6e : nombres décimaux — dixièmes, centièmes, comparer, ranger, calculer).
   Huit manipulations : l'échelle roulante, le chariot de livres (deux où l'on est emmené), le fichier à tiroirs (une cote à ranger, à chaque fois différente),
   le tampon dateur, la photocopieuse, le globe, la lampe, le livre secret (il ouvre la réserve) ; et les marque-pages à ramasser.
   Et aussi : la poursuite de Signet le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxItem, fxMove, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f5efe2', top: '#b9ad98' }, PARQUET = '#d9b98a', BOIS = '#7c4a21', BOIS2 = '#9a6234';
const LIVRES = ['#b91c1c', '#1d4ed8', '#15803d', '#a16207', '#7c3aed', '#0e7490'];
const RONDE = [[6.0, 5.8], [8.0, 5.8], [8.0, 9.3], [6.0, 9.3], [6.0, 5.8]];   /* la tournée du chariot, dans l'allée centrale */
const FICHES = [['512,38', ['de 512 à 512,3', 'de 512,3 à 512,5', 'de 512,5 à 513'], 1], ['7,09', ['de 7 à 7,1', 'de 7,1 à 7,5', 'de 7,5 à 8'], 0], ['94,6', ['de 94 à 94,25', 'de 94,25 à 94,5', 'de 94,5 à 95'], 2], ['30,205', ['de 30 à 30,2', 'de 30,2 à 30,21', 'de 30,21 à 30,3'], 1]];

export default {
  id: 'biblio',
  label: 'La bibliothèque', icon: '📚', meta: '1 carreau = 2 m • origine dans le coin du bâtiment', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('biblio', { half: 7, origin: 'coin', salle: true, bg: '#231a12', seed: 599, walkers: 6, crowd: ['elder', 'kid', 'biblio', 'plain', 'kid', 'elder'] });
    const X = L.X, Y = L.Y;
    /* un rayonnage le long des ordonnées : un meuble, et des dos de livres de chaque côté */
    const rayon = (x, y0, y1, t = 0.3) => { L.box(x, (y0 + y1) / 2, t, y1 - y0, 0.85, BOIS, { top: BOIS2 }); for (let y = y0 + 0.15, k = 0; y < y1 - 0.1; y += 0.3, k++) for (const s of [-1, 1]) for (const z of [0.12, 0.48]) L.box(x + s * (t / 2 + 0.006), y, 0.012, 0.26, 0.28, LIVRES[(k + (z > 0.3 ? 2 : 0) + (s > 0 ? 1 : 0)) % LIVRES.length], { z, ghost: true }); };
    /* ---------- les sols et les murs ---------- */
    L.rect(0, 0, 14, 14, PARQUET); L.rect(0, 0, 14, 5, '#e8dcc6'); L.rect(0, 10, 9, 14, '#c9d8c0'); L.rect(9, 10, 14, 14, '#8d8377'); L.rect(5.0, 5.2, 9.0, 9.8, '#b4534a');
    for (const [x0, y0, x1, y1] of [[0, 0, 6.2, 0], [7.8, 0, 14, 0], [0, 14, 14, 14], [0, 0, 0, 14], [14, 0, 14, 14], [0, 5, 3, 5], [4.2, 5, 9.8, 5], [11, 5, 14, 5], [0, 10, 3.4, 10], [4.6, 10, 14, 10], [9, 10, 9, 11.5], [9, 12.5, 9, 14]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi("Le hall d'accueil", 7, 3.6, 0.8, "Le hall d'accueil : on y emprunte, on y rend, on y photocopie."); L.poi('Les rayonnages', 7, 7.5, 0.9, 'Les rayonnages : 40 000 livres, rangés par cote, comme des nombres décimaux.');
    L.poi('La salle de lecture', 4.5, 12.6, 0.8, 'La salle de lecture : chut !'); L.poi('La réserve', 11.5, 13.2, 0.8, 'La réserve : les livres rares… et une porte bien cachée.');
    /* ---------- le hall : la banque d'accueil, le fichier, la photocopieuse, le coin des petits ---------- */
    L.box(4.4, 3.2, 1.8, 0.5, 0.45, BOIS, { top: '#e7d3b0' }); L.box(4.9, 3.2, 0.2, 0.14, 0.1, '#1e3a8a', { z: 0.45, ghost: true });
    L.gadget({ id: 'tampon', x: 4.4, y: 2.5, at: [4.9, 3.2, 1.0], r: 0.5, name: 'Le tampon dateur', verb: 'Tamponner avec', icon: '📅', dur: 1.5,
      text: "Le tampon dateur de la banque d'accueil. Un livre est emprunté le 12 mars, pour 21 jours. Le mois de mars compte 31 jours.",
      ask: { q: 'Quel jour d\'avril faut-il le rendre ?', answer: 2, hint: 'Du 12 au 31 mars : 19 jours. Il en reste 2 à compter en avril.' }, sfx: [[180, 0.08, 'square', 0.07, 0.3]], again: 'Tchac ! « À rendre le 2 avril. »' });
    L.box(1.0, 3.6, 0.5, 1.1, 0.7, BOIS, { top: BOIS2 }); for (let k = 0; k < 3; k++) for (const z of [0.1, 0.4]) L.box(1.256, 3.25 + k * 0.35, 0.012, 0.28, 0.22, '#e7d3b0', { z, ghost: true });
    const fiche = { k: -1, v: 0 };
    const fichier = L.gadget({ id: 'fichier', x: 1.8, y: 3.6, at: [1.0, 3.6, 1.1], r: 0.5, name: 'Le fichier à tiroirs', verb: 'Ranger une fiche dans', icon: '🗂️', dur: 1.5,
      text: "Le vieux fichier de la bibliothèque : une fiche par livre, classée par cote. Les cotes se rangent comme des nombres décimaux.",
      choose: {
        setup() { fiche.k = (fiche.k + 1) % FICHES.length; },
        text: () => `Ce livre porte la cote ${FICHES[fiche.k][0]}. Dans quel tiroir ranger sa fiche ?`,
        opts: () => FICHES[fiche.k][1].map((label, v) => ({ label: `Tiroir « ${label} »`, value: v, good: v === FICHES[fiche.k][2] })),
        pick(v) { fiche.v = v; }
      },
      fire() { const [cote, tiroirs, ok] = FICHES[fiche.k]; toast(fiche.v === ok ? `🗂️ Bien rangé : ${cote} va dans le tiroir « ${tiroirs[ok]} ».` : `🗂️ Mal rangé : ${cote} va dans le tiroir « ${tiroirs[ok]} ». Compare chiffre par chiffre, en partant de la gauche.`, fiche.v === ok ? 'ok' : 'warn'); },
      sfx: [[300, 0.1, 'triangle', 0.05, 0.2]] });
    fxShow(L, fichier, [makeBoxPart(0, -0.13, 0, 0.3, 0.26, 0.2, '#e7d3b0', BOIS2, { includeBottom: true })], 1.25, 3.6, 0.4, u => M4.T(0.22 * Math.sin(u * Math.PI) - 0.28, 0, 0));
    L.box(12.7, 1.3, 0.6, 0.5, 0.5, '#e5e7eb', { top: '#9ca3af' }); L.box(12.7, 1.3, 0.5, 0.4, 0.04, '#1f2937', { z: 0.5, ghost: true });
    const copie = L.gadget({ id: 'photocopieuse', x: 11.95, y: 1.3, at: [12.7, 1.3, 1.0], r: 0.5, name: 'La photocopieuse', verb: 'Lancer', icon: '🖨️', dur: 2.5,
      text: "La photocopieuse du hall : 0,15 € la copie. Une élève veut 12 copies de son exposé.",
      ask: { q: 'Combien paie-t-elle, en centimes ?', answer: 180, hint: '10 copies : 1,50 €. 2 copies : 0,30 €. En tout 1,80 €.' }, sfx: [[500, 0.3, 'sine', 0.03, 0.2], [500, 0.3, 'sine', 0.03, 0.9], [500, 0.3, 'sine', 0.03, 1.6]], again: 'Vrrr, vrrr : douze copies toutes chaudes.' });
    fxShow(L, copie, [makeBoxPart(-0.12, -0.16, 0, 0.24, 0.32, 0.01, '#f8fafc', '#f8fafc', { includeBottom: true })], 12.7, 1.3, 0.56, u => M4.T(-0.5 * ((u * 3) % 1), 0, 0));
    L.rect(0.5, 0.5, 2.7, 2.3, '#f9a8d4'); for (const [x, y, col] of [[1.0, 1.0, '#60a5fa'], [2.1, 0.9, '#facc15'], [1.5, 1.8, '#4ade80']]) L.dome(x, y, 0.2, 0.14, col);
    L.box(13.4, 3.6, 0.5, 0.7, 0.5, '#1e3a8a', { top: '#3b82f6' });   /* la boîte de retour */
    /* ---------- les rayonnages ---------- */
    for (const x of [2.5, 4.5, 10.5, 12.5]) rayon(x, 5.7, 9.3);
    rayon(0.3, 5.5, 9.5, 0.3); rayon(13.7, 5.5, 9.5, 0.3);
    /* ---------- l'échelle roulante, le long du mur ---------- */
    const glisse = () => (GAD.ride === echelle ? Math.sin(Math.min(1, Math.max(0, (echelle.t / echelle.ride.dur - 0.12) / 0.76)) * Math.PI) : 0);
    const echelle = L.gadget({ id: 'echelle', x: 1.3, y: 5.6, at: [0.7, 5.9, 0.9], r: 0.5, name: "L'échelle roulante", verb: 'Grimper sur', icon: '🪜', dur: 9,
      text: "L'échelle roulante des grands rayonnages : on grimpe, et elle glisse le long des livres. Le livre que tu cherches a pour cote 4,7.",
      ask: { q: 'Combien de dixièmes y a-t-il, en tout, dans 4,7 ?', answer: 47, hint: 'Une unité, c\'est 10 dixièmes. 4 unités : 40 dixièmes, et encore 7.' },
      ride: { dur: 9, ease: false, pose: 'hang', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12); return [X(0.74 + 0.56 * (1 - on)), Y(5.9 + 3.2 * glisse() - 0.3 * (1 - on)), 0.5 * on, Math.PI]; } }, landed: 'D\'un bout à l\'autre du rayon, sans poser le pied par terre !' });
    L.anim([makeRodPart([0.16, -0.12, 0], [0, -0.12, 0.9], 0.014, BOIS2), makeRodPart([0.16, 0.12, 0], [0, 0.12, 0.9], 0.014, BOIS2), ...[1, 2, 3, 4].map(k => makeRodPart([0.16 - k * 0.032, -0.12, k * 0.18], [0.16 - k * 0.032, 0.12, k * 0.18], 0.01, BOIS2))], () => M4.T(X(0.48), Y(5.9 + 3.2 * glisse()), 0));
    /* ---------- le chariot de livres ---------- */
    const roule = () => (GAD.ride === chariot ? Math.min(1, Math.max(0, (chariot.t / chariot.ride.dur - 0.08) / 0.84)) : 0);
    const chariot = L.gadget({ id: 'chariot', x: 5.4, y: 5.5, at: [RONDE[0][0], RONDE[0][1], 0.8], r: 0.5, name: 'Le chariot de livres', verb: 'Pousser', icon: '🛒', dur: 9,
      text: "Le chariot des livres rendus, à remettre en rayon. Il porte 20 livres de 0,45 kg chacun.",
      ask: { q: 'Quelle masse de livres porte-t-il, en kilogrammes ?', answer: 9, hint: '10 livres pèsent 4,5 kg ; 20 livres, le double.' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(RONDE, roule()); return [X(q[0] - 0.6 * (1 - on)), Y(q[1] - 0.3 * (1 - on)), 0.22 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } }, landed: 'Un tour de l\'allée centrale, debout sur le chariot. Chut, pas un bruit !' });
    L.anim([makeBoxPart(-0.2, -0.14, 0.06, 0.4, 0.28, 0.04, '#64748b', '#94a3b8', { includeBottom: true }), makeBoxPart(-0.2, -0.14, 0.3, 0.4, 0.28, 0.03, '#64748b', '#94a3b8', { includeBottom: true }), ...[-0.18, 0.18].flatMap(x => [-0.12, 0.12].map(y => makeRodPart([x, y, 0], [x, y, 0.5], 0.01, '#64748b'))),
      ...[0, 1, 2, 3].map(k => makeBoxPart(-0.16 + k * 0.08, -0.1, 0.33, 0.06, 0.2, 0.16, LIVRES[k], LIVRES[k], { includeBottom: true }))], () => { const q = polyAt(RONDE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(RONDE[0][0], RONDE[0][1], 0.24);
    /* ---------- la salle de lecture : les tables, la lampe, le globe ---------- */
    for (const [x, y] of [[4.6, 12.7], [6.6, 11.3]]) { L.box(x, y, 1.0, 0.5, 0.34, BOIS2, { top: '#e7d3b0' }); for (const d of [-0.3, 0.3]) L.box(x + d, y - 0.42, 0.2, 0.2, 0.2, '#15803d', { ghost: true }); }
    L.cyl(6.9, 11.3, 0.03, 0.3, '#ca8a04', { z: 0.34, ghost: true }); L.cone(6.9, 11.3, 0.12, 0.12, '#15803d', { z: 0.6, n: 8, ghost: true });
    const lampe = L.gadget({ id: 'lampe', x: 6.6, y: 10.55, at: [6.9, 11.3, 1.0], r: 0.5, name: 'La lampe de lecture', verb: 'Allumer', icon: '💡', toggle: true, dur: 0.8,
      text: "Une lampe verte de bibliothèque. La salle de lecture ouvre à 9 h 30 et ferme à 18 h, sans interruption.",
      ask: { q: 'Combien de minutes reste-t-elle ouverte chaque jour ?', answer: 510, hint: 'De 9 h 30 à 18 h : 8 heures et demie. 8 × 60 + 30.' }, again: 'Clic : la lampe s\'allume ou s\'éteint.' });
    L.glow(6.9, 11.3, 0.6, 0.9, '253,224,71', () => gadgetU(lampe));
    L.cyl(1.2, 13.1, 0.16, 0.3, BOIS, { top: BOIS2 });
    const globe = L.gadget({ id: 'globe', x: 1.9, y: 13.1, at: [1.2, 13.1, 1.0], r: 0.5, name: 'Le globe', verb: 'Faire tourner', icon: '🌍', dur: 3,
      text: "Un grand globe terrestre. Sur ce globe, 1 cm représente 400 km. Entre Paris et Le Caire, tu mesures 8 cm.",
      ask: { q: 'Quelle distance sépare les deux villes, en kilomètres ?', answer: 3200, hint: '8 × 400.' }, again: 'Le globe tourne : 8 cm de Paris au Caire, 3 200 km à vol d\'oiseau.' });
    fxMove(L, globe, [makeBallPart(0, 0, 0, 0.24, 12, 8, '#38bdf8'), makeBoxPart(-0.1, -0.245, -0.06, 0.2, 0.02, 0.16, '#22c55e', '#22c55e', { includeBottom: true }), makeBoxPart(0.05, 0.225, -0.02, 0.14, 0.02, 0.12, '#22c55e', '#22c55e', { includeBottom: true }), makeBoxPart(-0.245, -0.06, 0, 0.02, 0.14, 0.1, '#22c55e', '#22c55e', { includeBottom: true })], 1.2, 13.1, 0.56, (u, t) => M4.RZ(u * TAU * 2 + t * 0.05));
    /* ---------- le livre secret : il fait pivoter l'étagère de la réserve ---------- */
    const porte = L.gate(9, 12, 0.3, 1.0);
    L.anim([makeBoxPart(-0.14, -0.5, 0, 0.28, 1.0, 0.9, BOIS, BOIS2), ...[0, 1, 2].flatMap(k => [0.1, 0.5].map(z => makeBoxPart(-0.152, -0.42 + k * 0.3, z, 0.012, 0.26, 0.3, LIVRES[(k + (z > 0.3 ? 3 : 0)) % LIVRES.length], LIVRES[k], { includeBottom: true })))],
      t => { porte.k = Math.max(0, Math.min(1, (porte.k || 0) + (porte.open ? 0.03 : -0.03))); return M4.T(X(9) + 0.3 * porte.k, Y(12 + 0.95 * porte.k), 0); });
    L.gadget({ id: 'livresecret', x: 8.35, y: 12.0, at: [8.85, 12.0, 1.0], r: 0.5, name: 'Le livre secret', verb: 'Tirer', icon: '📕', dur: 2, gate: porte, bonus: 3,
      text: "Sur cette étagère, tous les livres sont couverts de poussière… sauf un, tout rouge. Sa cote : « 4 unités et 7 centièmes ».",
      ask: { q: 'Combien de centièmes y a-t-il, en tout, dans ce nombre ?', answer: 407, hint: '4 unités, c\'est 400 centièmes. Et encore 7 : le nombre s\'écrit 4,07.' }, sfx: [[90, 1.2, 'sawtooth', 0.05, 0.3]], again: 'L\'étagère pivote : la réserve est ouverte.' });
    for (const [x, y] of [[10.2, 13.2], [13.0, 11.0], [13.2, 13.3], [10.4, 10.8]]) { L.box(x, y, 0.5, 0.4, 0.3, '#92400e', { top: '#b45309' }); L.box(x, y, 0.3, 0.24, 0.12, LIVRES[Math.round(x * 3) % 6], { z: 0.3, ghost: true }); }
    /* ---------- cinq marque-pages ---------- */
    [[13.2, 0.8], [1.4, 9.4], [13.1, 9.4], [7.6, 13.3], [3.5, 6.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'marquepage' + i, group: 'marquepages', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les marque-pages' : 'Un marque-page', verb: 'Ramasser', icon: '🔖',
        done: 'Cinq marque-pages de 2,4 g : 12 g de papier, et cinq lecteurs qui retrouveront leur page.' });
      fxItem(L, q, [makeBoxPart(-0.025, -0.07, 0.03, 0.05, 0.14, 0.008, LIVRES[i], LIVRES[i], { includeBottom: true })]);
    });
    /* ---------- les gens de la bibliothèque ---------- */
    L.cast(9.2, 1.6, 'Un lecteur de romans', 'grandpere', "« Ce roman a 320 pages. J'en lis 40 chaque soir : je l'aurai fini dans 8 jours. »");
    L.cast(5.3, 7.5, 'Une documentaliste', 'biblio', "« Les cotes se rangent comme des nombres décimaux : 512,3 vient avant 512,38, qui vient avant 512,4. »");
    L.cast(2.4, 1.4, 'Un petit lecteur', 'vacancier', "« J'ai lu sept BD et demie. La moitié de la huitième, ça compte pour 0,5 ! »");
    L.chase(9, 7, 'Signet le chapardeur', { col: '#b91c1c', col2: '#fef3c7', boast: 'J\'ai corné une page. Une seule. Pardon.' });
    L.spawn(7, 0.7);
    L.dress({ on: 'tout', gap: 1.8, mix: [['fauteuil', 3, '#7c2d12'], ['fauteuil', 2, '#166534'], ['lampadaire', 3], ['plante', 2], ['ficus', 2], ['tabouret', 1, '#92400e']], n: 14 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'La règle graduée', piece: 'la réglette des dixièmes',
    intro: "Bienvenue à la bibliothèque ! Un hall, des rayonnages, une salle de lecture… et, dit-on, une réserve secrète. L'origine du repère est dans le coin du bâtiment, et 1 carreau = 2 m. La réglette des dixièmes du Compas d'Or, exposée dans une vitrine, a disparu. Interroge les lecteurs — à voix basse — et essaie tout : l'échelle roulante, le chariot, le fichier !",
    steps: [
      { lvl: '6e', title: 'La bibliothécaire', at: [7, 2], who: { id: 'bibliothecaire', name: 'La bibliothécaire', look: 'biblio', off: [-0.6, 0.3] },
        clue: "La bibliothécaire t'attend dans le hall, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : juste après la porte.",
        found: "« Chut… La réglette des dixièmes a disparu ! Un lecteur a vu quelque chose. Son abscisse est le chiffre des dixièmes de 28,35 ; son ordonnée, le chiffre des unités de 47,2. »" },
      { lvl: '6e', title: 'Le lecteur', at: [3, 7], who: { id: 'lecteur', name: 'Le lecteur', look: 'profmaths', off: [0.5, 0.4] },
        clue: "Le lecteur. Son abscisse : le chiffre des dixièmes de 28,35. Son ordonnée : le chiffre des unités de 47,2.",
        hint: "Dans 28,35, le chiffre juste après la virgule est celui des dixièmes : 3. Dans 47,2, le chiffre des unités est 7. Le point (3 ; 7).",
        found: "« Une toute petite bête grise, qui grignotait une virgule ! Elle a trotté vers la salle de lecture. L'étudiante : son abscisse vaut 0,2 × 10 ; son ordonnée, 1,2 × 10. »",
        proof: [['pt', [3, 7], '(3 ; 7)']] },
      { lvl: '6e', title: "L'étudiante", at: [2, 12], who: { id: 'etudiante', name: "L'étudiante", look: 'exploratrice', off: [-0.5, 0.3] },
        clue: "L'étudiante. Son abscisse : 0,2 × 10. Son ordonnée : 1,2 × 10.",
        hint: "Multiplier par 10 décale la virgule d'un rang : 0,2 × 10 = 2 et 1,2 × 10 = 12. Le point (2 ; 12).",
        found: "« Elle a disparu derrière une étagère, je t'assure ! Et le chat du conteur s'est lancé à sa poursuite. Le conteur est dans le hall, au point (11 ; 3). »",
        quiz: { q: 'Quel est le plus grand de ces nombres ?', opts: ['3,7', '3,65', '3,095', '3,609'], ok: 0, why: 'Ils ont tous 3 unités. On compare les dixièmes : 7 dixièmes, c\'est plus que 6 ou 0 dixième. Le nombre de chiffres ne compte pas !' },
        proof: [['pt', [2, 12], '(2 ; 12)']] },
      { lvl: '6e', title: 'Le chat du conteur', at: [11, 3], who: { id: 'livr', name: 'Le conteur', look: 'magicien', off: [0.5, 0.3] },
        deliver: { item: { name: 'le chat du conteur', kind: 'cat', col: '#1f2937', col2: '#f8fafc' }, spots: [[11, 8], [11, 7], [10, 8]],
          wrong: p => `« Ce n'est pas Grimoire ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut 4,6 + 6,4 et son ordonnée 9,5 − 1,5. »` },
        clue: "Le conteur est au point (11 ; 3). L'abscisse de son chat vaut 4,6 + 6,4 ; son ordonnée, 9,5 − 1,5. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "4,6 + 6,4 : 6 dixièmes et 4 dixièmes font une unité, donc 11. 9,5 − 1,5 = 8. Le point (11 ; 8), entre deux rayonnages.",
        found: "« Grimoire ! » Il était en (11 ; 8). « Il fixe la plaque en braille de la salle de lecture, au point (9 ; 9)… Quelqu'un y a collé des points en plus ! »",
        proof: [['pt', [11, 3], ''], ['pt', [11, 8], 'le bon']] },
      { lvl: '6e', title: 'La plaque en braille', at: [4, 11],
        code: { kind: 'braille', msg: [['Abscisse : ', 4], ['Ordonnée : ', 11]], sign: { at: [9, 9], name: 'la plaque en braille' }, paper: { at: [5, 1] } },
        clue: "Sur la plaque en braille de la salle de lecture, au point (9 ; 9), quelqu'un a ajouté deux nombres en points. L'alphabet braille de la bibliothèque permet de les lire : il est posé au point (5 ; 1). Ramasse-le, lis la plaque, puis va au point que donnent les deux nombres.",
        hint: "Ouvre ta sacoche : le premier signe de chaque nombre veut seulement dire « nombre ». Ensuite, chaque case est un chiffre. L'ordonnée a deux cases : c'est un nombre à deux chiffres.",
        trace: 'miettes:#f8fafc+mot', found: "Le premier nombre est 4. Le second s'écrit avec deux fois le chiffre 1 : c'est 11. Le point (4 ; 11) ! Des miettes de papier, et un mot à moitié rongé : « Le voleur est dans la réserve : abscisse, 1,2 × 10 ; ordonnée, 120 ÷ 10. Mais pour y entrer, il faut trouver le livre secret ! »",
        quiz: { q: 'Une case de braille a deux colonnes de trois points. Combien de points au maximum dans une case ?', opts: ['6', '5', '8', '9'], ok: 0, why: 'Deux colonnes de trois points : 2 × 3 = 6.' },
        proof: [['pt', [4, 11], '(4 ; 11)']] },
      { lvl: '6e', title: 'Le voleur', at: [12, 12], who: { id: 'sourisvirgule', ...THIEF('La Souris Virgule', '#9ca3af', '#fda4af'), off: [0.5, 0.3] },
        clue: "Le voleur se cache dans la réserve. Son abscisse : 1,2 × 10. Son ordonnée : 120 ÷ 10. Pour entrer, tire le livre secret, dans la salle de lecture.",
        hint: "1,2 × 10 = 12 et 120 ÷ 10 = 12 : le point (12 ; 12). L'étagère qui ferme la réserve est sur le mur de la salle de lecture, vers (9 ; 12).",
        found: "La Souris Virgule, assise sur un dictionnaire ! « Couic… Je déplace les virgules la nuit : 3,5 devient 35, c'est plus copieux. Bon, tiens, ta réglette. »",
        proof: [['pt', [12, 12], '(12 ; 12)']] }
    ]
  }
};
