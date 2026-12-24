/* Le restaurant — un vrai intérieur, vu sans plafond : la salle et ses tables rondes, le bar, la cuisine, la chambre froide.
   Repère : origine dans le coin du bâtiment, 1 carreau = 1,5 m, coordonnées de 0 à 14 (5e : fractions d'une quantité, sommes de fractions, proportionnalité des recettes, pourcentages).
   Huit manipulations : le chariot de desserts (le tour de la salle), le four à pizza, les fourneaux, la plonge, le passe-plat, le sablier, l'addition,
   le thermomètre de la chambre froide ; et les petites cuillères à ramasser. Et aussi : la poursuite de Mirliton le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#fdf3e0', top: '#c9a66b' }, PARQUET = '#d9b98a', CARREAU = '#e5e7eb', INOX = '#cbd5e1', INOX2 = '#94a3b8', NAPPE = '#f8fafc';
const TABLES = [[5, 4.0], [9, 4.0], [11.4, 6.9], [7, 7.0], [11.4, 2.0], [4.4, 1.3]];
const RONDE = [[2.6, 5.5], [12.9, 5.5], [12.9, 8.3], [2.6, 8.3], [2.6, 5.5]];   /* la tournée du chariot de desserts */

export default {
  id: 'restaurant',
  label: 'Le restaurant', icon: '🍽️', meta: '1 carreau = 1,5 m • origine dans le coin du bâtiment', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('restaurant', { half: 7, origin: 'coin', salle: true, bg: '#2a1a12', seed: 631, walkers: 6, crowd: ['serveur', 'elder', 'kid', 'plain', 'serveur', 'tourist'] });
    const X = L.X, Y = L.Y;
    /* ---------- les sols et les murs : la salle en bas, la cuisine et la chambre froide en haut ---------- */
    L.rect(0, 0, 14, 14, PARQUET); L.rect(0, 9, 10, 14, CARREAU); L.rect(10, 9, 14, 14, '#bfdbfe');
    for (const [x0, y0, x1, y1] of [[0, 0, 6.2, 0], [7.8, 0, 14, 0], [0, 14, 14, 14], [0, 0, 0, 14], [14, 0, 14, 14], [0, 9, 4.4, 9], [5.6, 9, 6.6, 9], [8.2, 9, 14, 9], [10, 9, 10, 11], [10, 12, 10, 14]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('La salle', 8, 5.6, 0.8, 'La salle : douze tables… dont six dans cette moitié.'); L.poi('La cuisine', 5, 11.6, 0.8, 'La cuisine : fourneaux, four à pizza, plonge.'); L.poi('La chambre froide', 12, 13.2, 0.8, 'La chambre froide : −18 °C. Ferme bien la porte !');
    /* ---------- les tables, le bar ---------- */
    TABLES.forEach(([x, y], i) => {   /* la table ronde sous sa nappe, le bouquet, quatre couverts et quatre chaises */
      L.cyl(x, y, 0.07, 0.19, '#5b3a1e', { n: 8, ghost: true }); L.cyl(x, y, 0.45, 0.035, NAPPE, { z: 0.3, top: NAPPE, n: 16, ghost: true }); L.cyl(x, y, 0.455, 0.1, NAPPE, { z: 0.2, n: 16, ghost: true }); L.solidCirc(x, y, 0.45);
      L.cyl(x, y, 0.035, 0.07, '#bae6fd', { z: 0.335, ghost: true, n: 8 }); for (const [dx, dy, c] of [[0, 0, 0], [0.03, 0.02, 1], [-0.03, 0.015, 2]]) C.parts.push(makeBallPart(X(x + dx), Y(y + dy), 0.44 + c * 0.012, 0.03, 6, 4, ['#f472b6', '#facc15', '#f87171'][(i + c) % 3]));
      for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.785, c = Math.cos(a), s = Math.sin(a);
        L.cyl(x + c * 0.29, y + s * 0.29, 0.085, 0.01, '#f8fafc', { z: 0.335, top: '#e2e8f0', n: 10, ghost: true }); L.cyl(x + c * 0.2 - s * 0.1, y + s * 0.2 + c * 0.1, 0.02, 0.05, '#e0f2fe', { z: 0.335, n: 6, ghost: true });
        L.chair(x + c * 0.68, y + s * 0.68, a + Math.PI); }
    });
    L.box(1.5, 3.2, 0.6, 2.6, 0.5, '#7c2d12', { top: '#fde68a' }); for (const y of [2.2, 2.8, 3.4, 4.0]) L.cyl(1.5, y, 0.05, 0.16, ['#16a34a', '#dc2626', '#f59e0b', '#0ea5e9'][Math.round(y * 2) % 4], { z: 0.5, ghost: true, n: 6 });
    L.poi('Le bar', 1.5, 3.2, 0.9, 'Le bar : jus de fruits, sirops et limonade.');
    /* ---------- l'addition ---------- */
    L.box(1.5, 1.5, 0.4, 0.3, 0.2, '#1f2937', { z: 0.5, ghost: true }); L.solidRect(1.5, 1.5, 0.5, 0.4);
    L.gadget({ id: 'addition', x: 2.35, y: 1.6, at: [1.5, 1.5, 1.1], r: 0.5, name: "L'addition", verb: 'Calculer', icon: '📃', dur: 1.5,
      text: "La caisse du bar. La table 4 a une addition de 64 €, et veut laisser un pourboire de 10 %.",
      ask: [{ q: 'Quel est le montant du pourboire, en centimes ?', answer: 640, hint: '10 %, c\'est le dixième : 64 € ÷ 10 = 6,40 €.' }, { q: 'Combien la table paie-t-elle en tout, en centimes ?', answer: 7040, hint: '64 € + 6,40 € = 70,40 €.' }], sfx: [[1200, 0.1, 'sine', 0.05, 0.2]], again: 'Ding ! Soixante-dix euros et quarante centimes, pourboire compris.' });
    /* ---------- le chariot de desserts ---------- */
    const roule = () => (GAD.ride === chariot ? Math.min(1, Math.max(0, (chariot.t / chariot.ride.dur - 0.08) / 0.84)) : 0);
    const chariot = L.gadget({ id: 'chariot', x: 1.9, y: 5.5, at: [RONDE[0][0], RONDE[0][1], 0.8], r: 0.5, name: 'Le chariot de desserts', verb: 'Pousser', icon: '🍰', dur: 11,
      text: "Le chariot de desserts. La tarte aux pommes était coupée en 12 parts égales. Ce midi, on en a servi 7 ; ce soir, on en sert encore le quart de la tarte entière.",
      ask: { q: 'Combien de parts restera-t-il ?', answer: 2, hint: 'Le quart de 12 parts, c\'est 3 parts. 12 − 7 − 3.' },
      ride: { dur: 11, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(RONDE, roule()); return [X(q[0] - 0.7 * (1 - on)), Y(q[1]), 0.2 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } }, landed: 'Le tour de la salle, debout sur le chariot : « Qui veut du dessert ? »' });
    L.anim([makeBoxPart(-0.22, -0.15, 0.1, 0.44, 0.3, 0.03, '#a16207', '#fde68a', { includeBottom: true }), makeBoxPart(-0.22, -0.15, 0.34, 0.44, 0.3, 0.03, '#a16207', '#fde68a', { includeBottom: true }), ...[-0.2, 0.2].flatMap(x => [-0.13, 0.13].map(y => makeRodPart([x, y, 0], [x, y, 0.5], 0.01, '#a16207'))),
      makeCylPart(-0.08, 0, 0.37, 0.1, 0.05, 10, '#d97706', '#fbbf24', { closeBottom: true }), makeCylPart(0.12, 0.04, 0.37, 0.06, 0.08, 8, '#f472b6', '#fdf2f8', { closeBottom: true })], () => { const q = polyAt(RONDE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(RONDE[0][0], RONDE[0][1], 0.24);
    /* ---------- le passe-plat ---------- */
    L.box(7.4, 9, 1.6, 0.3, 0.42, '#c9a66b', { top: INOX });
    const passe = L.gadget({ id: 'passeplat', x: 7.4, y: 8.3, at: [7.4, 9, 0.9], r: 0.5, name: 'Le passe-plat', verb: 'Sonner au', icon: '🛎️', dur: 2.5,
      text: "Le passe-plat entre la cuisine et la salle. La table 5 a commandé 4 menus du jour à 14,50 € chacun.",
      ask: { q: 'Quel est le prix des quatre menus, en euros ?', answer: 58, hint: '4 × 14 = 56, et 4 × 0,50 = 2.' }, sfx: [[1568, 0.3, 'sine', 0.06, 0]], again: 'Ding ! « Table 5, quatre menus, ça marche ! »' });
    fxShow(L, passe, [0, 1, 2, 3].map(k => makeCylPart(-0.54 + k * 0.36, 0, 0, 0.13, 0.03, 10, NAPPE, ['#f87171', '#facc15', '#4ade80', '#fb923c'][k], { closeBottom: true })), 7.4, 9, 0.42, u => M4.T(0, -0.1 + 0.1 * Math.min(1, u * 3), 0));
    /* ---------- la cuisine : les fourneaux, le four à pizza, la plonge, le plan de travail et son sablier ---------- */
    L.box(3.2, 13.5, 3.0, 0.6, 0.5, INOX2, { top: '#1f2937' }); for (const x of [2.2, 3.2, 4.2]) L.cyl(x, 13.5, 0.17, 0.16, INOX, { z: 0.5, ghost: true, top: ['#b91c1c', '#f59e0b', '#65a30d'][Math.round(x) % 3], n: 10 });
    const fourneaux = L.gadget({ id: 'fourneaux', x: 3.2, y: 12.7, at: [3.2, 13.5, 1.1], r: 0.55, name: 'Les fourneaux', verb: 'Allumer', icon: '🍳', toggle: true, dur: 1,
      text: "Les fourneaux de la cheffe. Sa recette de risotto pour 4 personnes demande 300 g de riz. Ce soir, une table de 10 l'a commandé.",
      ask: { q: 'Combien de grammes de riz faut-il ?', answer: 750, hint: 'Pour 2 personnes : 150 g. Pour 10 personnes : 5 fois plus.' }, again: 'Les brûleurs s\'allument ou s\'éteignent.' });
    for (const x of [2.2, 3.2, 4.2]) fxFlames(L, fourneaux, x, 13.5, 0.5, 0.2);
    L.dome(0.95, 11.2, 0.62, 0.7, '#b45309'); L.box(1.45, 11.2, 0.14, 0.5, 0.3, '#1c1917', { z: 0.1, ghost: true });
    const pizza = L.gadget({ id: 'pizza', x: 2.0, y: 11.2, at: [0.95, 11.2, 1.1], r: 0.55, name: 'Le four à pizza', verb: 'Enfourner dans', icon: '🍕', dur: 3,
      text: "Le four à pizza. Chaque pizza est coupée en 8 parts égales. La table 3 n'a pas très faim : elle commande les trois quarts d'une pizza.",
      ask: { q: 'Combien de parts faut-il lui servir ?', answer: 6, hint: 'Un quart de 8 parts, c\'est 2 parts. Trois quarts : 6 parts.' }, again: 'La pelle glisse la pizza sur la pierre brûlante : deux minutes de cuisson.' });
    L.glow(1.4, 11.2, 0.3, 0.7, '251,146,60', () => 0.5 + 0.5 * (gadgetU(pizza) > 0 && gadgetU(pizza) < 1 ? 1 : 0));
    fxShow(L, pizza, [makeCylPart(0, 0, 0, 0.2, 0.025, 12, '#fbbf24', '#dc2626', { closeBottom: true }), makeRodPart([0.1, 0, 0.01], [0.7, 0, 0.06], 0.012, '#a16207')], 1.5, 11.2, 0.2, u => M4.T(-0.4 * Math.sin(u * Math.PI), 0, 0));
    L.box(6.6, 13.5, 1.6, 0.6, 0.5, INOX2, { top: '#7dd3fc' });
    const plonge = L.gadget({ id: 'plonge', x: 6.6, y: 12.7, at: [6.6, 13.5, 1.0], r: 0.55, name: 'La plonge', verb: 'Faire la vaisselle à', icon: '💦', toggle: true, dur: 1,
      text: "La plonge. Après le service, il y a 120 assiettes à laver ; le lave-vaisselle en prend 15 par panier.",
      ask: { q: 'Combien de paniers faut-il passer ?', answer: 8, hint: '120 ÷ 15 : 15 × 8 = 120.' }, again: 'Ça mousse ou ça s\'arrête : huit paniers, pas un de moins.' });
    fxRise(L, plonge, 6.6, 13.5, 0.5, 6, ['#f8fafc', '#e0f2fe'], 0.5, { size: 0.05, spread: 0.4, rate: 1.0 });
    L.box(5.0, 11.2, 2.0, 0.7, 0.45, INOX2, { top: INOX }); L.cyl(5.5, 11.2, 0.05, 0.14, '#fde68a', { z: 0.45, ghost: true, n: 6 });
    L.gadget({ id: 'sablier', x: 5.0, y: 10.4, at: [5.5, 11.2, 1.0], r: 0.5, name: 'Le sablier', verb: 'Retourner', icon: '⏳', dur: 2,
      text: "Le sablier des œufs. Un œuf dur cuit 10 minutes. Le commis le plonge dans l'eau bouillante à 12 h 53.",
      ask: { q: 'À combien de minutes après 13 h l\'œuf sera-t-il prêt ?', answer: 3, hint: 'De 12 h 53 à 13 h : 7 minutes. Il en reste 3.' }, again: 'Le sable coule : l\'œuf sera prêt à 13 h 03.' });
    /* ---------- la chambre froide ---------- */
    for (const y of [9.6, 13.4]) L.box(13.5, y, 0.6, 0.9, 0.8, INOX, { top: INOX2 }); for (const [x, y] of [[11.2, 13.4], [12.2, 9.7]]) { L.box(x, y, 0.6, 0.5, 0.3, '#93c5fd', { top: '#dbeafe' }); }
    L.box(9.9, 12.5, 0.06, 0.2, 0.2, '#f8fafc', { z: 0.5, ghost: true });
    L.gadget({ id: 'thermometre', x: 9.3, y: 12.5, at: [9.9, 12.5, 1.0], r: 0.5, name: 'Le thermomètre de la chambre froide', verb: 'Lire', icon: '🌡️', dur: 1.5,
      text: "Le thermomètre accroché près de la porte de la chambre froide indique −18 °C à l'intérieur. Dans la cuisine, il fait 21 °C.",
      ask: { q: 'Quel est l\'écart de température entre la cuisine et la chambre froide, en degrés ?', answer: 39, hint: '21 − (−18) = 21 + 18.' }, again: 'Trente-neuf degrés d\'écart, de part et d\'autre d\'une simple porte.' });
    /* ---------- plantes, porte-manteau ---------- */
    for (const [x, y] of [[0.6, 0.6], [13.4, 0.6], [13.4, 8.4], [0.6, 8.4]]) { L.cyl(x, y, 0.16, 0.24, '#b45309', { top: '#78350f' }); L.dome(x, y, 0.26, 0.4, '#16a34a', { z: 0.24, ghost: true }); }
    /* ---------- cinq petites cuillères ---------- */
    [[13.2, 4.4], [0.8, 6.9], [9.2, 13.3], [0.7, 13.3], [9.0, 1.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'cuillere' + i, group: 'cuilleres', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les petites cuillères' : 'Une petite cuillère', verb: 'Ramasser', icon: '🥄',
        done: 'Cinq petites cuillères de 5 mL : de quoi doser 25 mL de vanille pour la crème.' });
      fxItem(L, q, [makeRodPart([-0.06, 0, 0.03], [0.04, 0, 0.03], 0.008, INOX), makeCylPart(0.06, 0, 0.025, 0.025, 0.01, 8, INOX, INOX, { closeBottom: true })]);
    });
    /* ---------- les gens du restaurant ---------- */
    L.cast(8.0, 5.4, 'Un client gourmand', 'grandpere', "« J'ai mangé la moitié de ma pizza, puis le tiers de ce qui restait. Il m'en reste un tiers ! »");
    L.cast(3.4, 10.4, 'Un commis', 'cuisinier', "« La recette dit 3 œufs pour 250 g de farine. Avec un kilo de farine, j'en casse 12. »");
    L.cast(11.0, 4.6, 'Une serveuse', 'serveur', "« Douze tables de quatre : 48 couverts. Ce midi, les trois quarts étaient occupés : 36 clients. »");
    L.chase(9, 2, 'Mirliton le chapardeur', { col: '#f8fafc', col2: '#dc2626', boast: 'J\'ai goûté la sauce. Avec le doigt. Chut.' });
    L.spawn(7, 0.7);
    L.dress({ on: 'tout', gap: 1.8, mix: [['plante', 3], ['ficus', 3, '#2f7d3a', '#b45309'], ['lampadaire', 2], ['tabouret', 2, '#7c2d12'], ['jarre', 1]], n: 12 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le verre doseur de la cheffe', piece: 'le verre doseur',
    intro: "Bienvenue au restaurant ! Une salle aux nappes blanches, une cuisine qui fume, une chambre froide. L'origine du repère est dans le coin du bâtiment, et 1 carreau = 1,5 m. Le verre doseur du Compas d'Or, gradué au millilitre, a disparu de la cuisine. Interroge l'équipe, et essaie tout : le chariot de desserts, le four à pizza, les fourneaux !",
    steps: [
      { lvl: '5e', title: 'La cheffe', at: [7, 2], who: { id: 'cheffe', name: 'La cheffe', look: 'cheffe', off: [-0.6, 0.3] },
        clue: "La cheffe t'attend à l'entrée de la salle, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : juste après la porte.",
        found: "« Mon verre doseur a disparu ! Le serveur a vu passer quelqu'un. Son abscisse vaut 1/2 + 5/2 ; son ordonnée, les 7/4 de 4. »" },
      { lvl: '5e', title: 'Le serveur', at: [3, 7], who: { id: 'serveurresto', name: 'Le serveur', look: 'serveur', off: [0.5, 0.4] },
        clue: "Le serveur. Son abscisse : 1/2 + 5/2. Son ordonnée : les 7/4 de 4.",
        hint: "Même dénominateur : 1/2 + 5/2 = 6/2 = 3. Un quart de 4, c'est 1 ; sept quarts, c'est 7. Le point (3 ; 7).",
        found: "« Un animal masqué, qui lavait tout ce qu'il touchait ! Il a filé en cuisine. Le pâtissier : son abscisse vaut 7/3 + 17/3 ; son ordonnée, les 2/5 de 30. »",
        proof: [['pt', [3, 7], '(3 ; 7)']] },
      { lvl: '5e', title: 'Le pâtissier', at: [8, 12], who: { id: 'patissier', name: 'Le pâtissier', look: 'boulangere', off: [0.5, 0.3] },
        clue: "Le pâtissier. Son abscisse : 7/3 + 17/3. Son ordonnée : les 2/5 de 30.",
        hint: "7/3 + 17/3 = 24/3 = 8. Un cinquième de 30, c'est 6 ; deux cinquièmes, c'est 12. Le point (8 ; 12).",
        found: "« Il a trempé mes macarons dans l'eau ! Puis il est reparti en salle, et le chat de la sommelière l'a suivi. Elle est au point (12 ; 4). »",
        quiz: { q: 'Combien vaut 1/4 + 1/2 ?', opts: ['3/4', '2/6', '1/6', '2/4'], ok: 0, why: 'On met au même dénominateur : 1/2 = 2/4, donc 1/4 + 2/4 = 3/4. On n\'additionne jamais les dénominateurs !' },
        proof: [['pt', [8, 12], '(8 ; 12)']] },
      { lvl: '5e', title: 'Le chat de la sommelière', at: [12, 4], who: { id: 'livr', name: 'La sommelière', look: 'taverniere', off: [0.5, -0.4] },
        deliver: { item: { name: 'le chat de la sommelière', kind: 'cat', col: '#a16207', col2: '#fef3c7' }, spots: [[6, 6], [6, 5], [8, 6]],
          wrong: p => `« Ce n'est pas Bouchon ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut les 3/2 de 4, et son ordonnée 1/3 + 2/3 + 5. »` },
        clue: "La sommelière est au point (12 ; 4). L'abscisse de son chat vaut les 3/2 de 4 ; son ordonnée, 1/3 + 2/3 + 5. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "La moitié de 4, c'est 2 ; trois moitiés, c'est 6. Et 1/3 + 2/3 = 1, donc 1 + 5 = 6. Le point (6 ; 6).",
        found: "« Bouchon ! » Il était en (6 ; 6), entre deux tables. « Il frissonne en regardant la chambre froide… Le voleur : abscisse, 26/2 ; ordonnée, 39/3. »",
        proof: [['pt', [12, 4], ''], ['pt', [6, 6], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [13, 13], who: { id: 'ratonfraction', ...THIEF('Le Raton Fraction', '#6b7280', '#f8fafc'), off: [-0.5, -0.4] },
        clue: "Le voleur se cache dans la chambre froide. Son abscisse : 26/2. Son ordonnée : 39/3.",
        hint: "26 ÷ 2 = 13 et 39 ÷ 3 = 13. Le point (13 ; 13).",
        found: "Le Raton Fraction, qui grelotte entre deux caisses ! « Je v-voulais doser l'eau de mon b-bain : trois quarts de chaude, un quart de f-froide. Tiens, ton v-verre. »",
        proof: [['pt', [13, 13], '(13 ; 13)']] }
    ]
  }
};
