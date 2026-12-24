/* Le désert et l'oasis — sans rues : des dunes, une oasis et ses palmiers, le campement des caravaniers, une vieille tour de guet, un cadran solaire.
   Repère : origine dans le coin de la carte, 1 carreau = 100 m, coordonnées de 0 à 16 (6e : grands nombres, durées, proportionnalité, fractions).
   Huit manipulations : le dromadaire (un tour de l'oasis), la planche de sable (on dévale la grande dune), la tour de guet (on monte), le cadran solaire,
   le puits, les outres (un casse-tête de transvasement), le mirage, les roses des sables à ramasser. Et aussi : la course d'orientation, la poursuite de Simoun. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeConePart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const SABLE = '#efd9a0', PISTE = '#e3c98a', OASIS = [8, 9];
const DUNE = { x: 13, y: 12.6, r: 1.9, h: 1.3 };   /* la grande dune : un dôme ; la planche part du sommet */
const duneZ = (x, y) => { const d = Math.hypot(x - DUNE.x, y - DUNE.y) / DUNE.r; return d >= 1 ? 0 : DUNE.h * Math.sqrt(1 - d * d); };
const BOUCLE = (() => { const p = Array.from({ length: 20 }, (_, k) => { const a = -Math.PI / 2 + k / 20 * TAU; return [OASIS[0] + Math.cos(a) * 3.0, OASIS[1] + Math.sin(a) * 2.3]; }); return [...p, p[0]]; })();   /* la piste des dromadaires, autour de l'oasis */
/* un dromadaire : corps, bosse, cou, tête, quatre pattes */
const dromadaire = col => [makeBoxPart(-0.22, -0.09, 0.26, 0.44, 0.18, 0.16, col, col, { includeBottom: true }), makeBoxPart(-0.08, -0.07, 0.42, 0.2, 0.14, 0.1, col, col), makeRodPart([0.2, 0, 0.38], [0.34, 0, 0.62], 0.04, col), makeBoxPart(0.3, -0.045, 0.6, 0.14, 0.09, 0.08, col, col, { includeBottom: true }),
  ...[-0.17, 0.17].flatMap(x => [-0.06, 0.06].map(y => makeBoxPart(x - 0.025, y - 0.025, 0, 0.05, 0.05, 0.27, col, col)))];

export default {
  id: 'desert',
  label: "Le désert et l'oasis", icon: '🏜️', meta: '1 carreau = 100 m • origine dans le coin de la carte', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('desert', { half: 8, origin: 'coin', ground: SABLE, seed: 521, walkers: 7, dust: '#f6e7b8', crowd: ['guide', 'vacancier', 'berger', 'exploratrice', 'tourist', 'guide', 'berger'] });
    const X = L.X, Y = L.Y;
    /* ---------- les pistes, l'oasis ---------- */
    L.path([[8, 0], [8, 3.6], [5.4, 5.4], [5.2, 8]], 0.9, PISTE); L.path(BOUCLE, 0.7, PISTE); L.path([[8, 3.6], [11.6, 4.6], [12.6, 7]], 0.8, PISTE);
    L.disc(OASIS[0], OASIS[1], 2.0, '#b7d98f'); L.pond(OASIS[0], OASIS[1], 1.25, 0.9, '#5fb7e8'); L.poi("L'oasis", OASIS[0], OASIS[1], 0.5, "L'oasis : une source, de l'herbe, et l'ombre des palmiers.");
    for (const a of [0.4, 1.5, 2.6, 3.6, 4.7, 5.6]) L.prop('palm', OASIS[0] + Math.cos(a) * 1.7, OASIS[1] + Math.sin(a) * 1.45);
    /* ---------- les dunes ---------- */
    L.dome(DUNE.x, DUNE.y, DUNE.r, DUNE.h, '#e8cf92'); L.poi('La grande dune', DUNE.x, DUNE.y, DUNE.h + 0.3, 'La grande dune : 130 m de haut, et du sable fin comme de la farine.');
    for (const [x, y, r, hgt] of [[2.1, 13.5, 1.4, 0.8], [3.2, 2.2, 1.2, 0.6], [13.8, 1.8, 1.4, 0.7], [1.4, 8.6, 1.0, 0.5]]) L.dome(x, y, r, hgt, '#ead49a');
    /* ---------- le dromadaire : un tour de l'oasis ---------- */
    const marche = () => (GAD.ride === monture ? Math.min(1, Math.max(0, (monture.t / monture.ride.dur - 0.08) / 0.84)) : 0);
    const monture = L.gadget({ id: 'dromadaire', x: BOUCLE[0][0], y: BOUCLE[0][1] - 0.8, at: [BOUCLE[0][0], BOUCLE[0][1], 1.0], r: 0.5, name: 'Le dromadaire', verb: 'Monter sur', icon: '🐪', dur: 14,
      text: "Un dromadaire sellé attend au bord de la piste. Une caravane parcourt 30 km par jour, et l'oasis suivante est à 210 km.",
      ask: { q: 'Combien de jours de marche faut-il pour l\'atteindre ?', answer: 7, hint: 'Combien de fois 30 km dans 210 km ?' },
      ride: { dur: 14, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(BOUCLE, marche()); return [X(q[0]), Y(q[1] - 0.8 * (1 - on)), 0.5 * on + 0.02 * Math.sin(u * 90) * on, u < 0.08 ? 1.57 : u > 0.92 ? -1.57 : q[2]]; } },
      landed: 'Un tour d\'oasis à dos de dromadaire : ça tangue, mais on voit loin.' });
    L.anim(dromadaire('#c9a35f'), t => { const q = polyAt(BOUCLE, marche()); return M4.mul(M4.T(X(q[0]), Y(q[1]), GAD.ride === monture ? 0.02 * Math.abs(Math.sin(t * 5)) : 0), M4.RZ(q[2])); });
    L.put(dromadaire('#b8935a'), 4.2, 6.6, 0.8); L.put(dromadaire('#d1ad6b'), 3.6, 7.3, 2.4); L.solidCirc(4.2, 6.6, 0.3); L.solidCirc(3.6, 7.3, 0.3);
    /* ---------- le campement : tentes, tapis, le puits, les outres ---------- */
    for (const [x, y, col] of [[4.2, 9.2, '#7c2d12'], [3.0, 10.4, '#1e3a8a'], [5.0, 11.0, '#7c2d12']]) { L.cone(x, y, 0.7, 0.75, col, { n: 6 }); L.box(x, y - 0.55, 0.3, 0.06, 0.4, '#1c1917', { ghost: true }); }
    L.rect(3.7, 9.9, 4.7, 10.5, '#b91c1c'); L.poi('Le campement', 4.0, 10.2, 0.9, 'Le campement des caravaniers : trois tentes et un tapis pour le thé.');
    L.prop('well', 6.2, 6.6);
    const puits = L.gadget({ id: 'puits', x: 6.2, y: 5.9, at: [6.2, 6.6, 1.0], r: 0.5, name: 'Le puits', verb: 'Tirer l\'eau du', icon: '💧', dur: 3,
      text: "Le puits du campement. Un dromadaire assoiffé peut boire 100 litres d'eau en 10 minutes ! Le seau contient 8 litres.",
      ask: { q: 'Combien de seaux faut-il au moins tirer pour lui donner ses 100 litres ?', answer: 13, hint: '12 seaux : 96 litres, pas assez. Il en faut un treizième.' }, again: 'Encore un seau : le dromadaire a soif.' });
    fxShow(L, puits, [makeCylPart(0, 0, 0, 0.06, 0.09, 8, '#78350f', '#38bdf8')], 6.2, 6.6, 0.3, u => M4.T(0, 0, 0.3 * Math.sin(u * Math.PI)));
    L.gadget({ id: 'outres', x: 2.2, y: 8.3, at: [2.2, 9.0, 0.9], r: 0.5, name: 'Les outres', verb: 'Remplir', icon: '💧', dur: 2,
      text: "Pour la traversée, le guide veut exactement 4 litres d'eau dans la gourde du chef. Il n'a que deux outres sans repère : une de 8 litres et une de 5 litres.",
      prop() { for (const [d, r, hgt] of [[-0.25, 0.15, 0.24], [0.2, 0.1, 0.16]]) L.cyl(2.2 + d, 9.0, r, hgt, '#92400e', { top: '#78350f' }); },
      game: { kind: 'jugs', a: 8, b: 5, goal: 4, names: ["l'outre de 8 L", "l'outre de 5 L"], rule: 'Obtiens exactement 4 litres dans une des deux outres. Tu peux en remplir une à la source, la vider, ou la verser dans l\'autre (jusqu\'à ce que l\'une soit vide ou l\'autre pleine).' },
      again: 'Quatre litres : quatre outres de 5 L versées, deux outres de 8 L vidées, car 4 × 5 − 2 × 8 = 4.' });
    /* ---------- la tour de guet ---------- */
    const TG = [12.6, 7.6], HT = 1.7;
    L.box(TG[0], TG[1], 0.8, 0.8, HT, '#d6b98c', { top: '#b8935a' }); for (const [dx, dy] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) L.box(TG[0] + dx, TG[1] + dy, 0.2, 0.2, 0.18, '#d6b98c', { z: HT, ghost: true });
    L.poi('La tour de guet', TG[0], TG[1], HT + 0.4, 'La tour de guet : de là-haut, on voyait venir les caravanes à une demi-journée de marche.');
    L.gadget({ id: 'tour', x: TG[0], y: TG[1] - 0.95, at: [TG[0], TG[1], HT + 0.7], r: 0.5, name: 'La tour de guet', verb: 'Monter à', icon: '🏯', dur: 7,
      text: "La vieille tour de guet : 17 m de haut. Son escalier intérieur a des marches de 25 cm.",
      ask: { q: 'Combien de marches faut-il monter ?', answer: 68, hint: '17 m = 1 700 cm. Quatre marches par mètre : 17 × 4.' },
      ride: { dur: 7, ease: false, at: u => { const k = Math.min(1, u / 0.35, (1 - u) / 0.35); return [X(TG[0]), Y(TG[1] - 0.95 + 0.95 * Math.min(1, k * 2.5)), HT * k * k * (3 - 2 * k), 1.57 + (u > 0.35 && u < 0.65 ? (u - 0.35) / 0.3 * TAU : 0)]; } },
      landed: 'Soixante-huit marches. D\'en haut : la grande dune, l\'oasis, et pas une route.' });
    /* ---------- la planche de sable : du sommet de la grande dune jusqu'en bas ---------- */
    const glisseAt = u => {
      if (u < 0.45) { const k = u / 0.45, x = DUNE.x - (DUNE.r + 0.3) * (1 - k), y = DUNE.y; return [x, y, duneZ(x, y), 0]; }
      const k = (u - 0.45) / 0.55, e = k * k, y = DUNE.y - (DUNE.r + 0.5) * e, x = DUNE.x + 0.35 * Math.sin(e * 7); return [x, y, duneZ(x, y), -1.57 + 0.5 * Math.cos(e * 7)];
    };
    const planche = L.gadget({ id: 'planche', x: DUNE.x - DUNE.r - 0.3, y: DUNE.y, at: [DUNE.x - DUNE.r, DUNE.y, 0.9], r: 0.5, name: 'La planche de sable', verb: 'Grimper avec', icon: '🏄', dur: 9,
      text: "Une planche de sable plantée au pied de la grande dune. La dune mesure 130 m de haut ; on la grimpe à 0,5 mètre par seconde… et on la dévale en 20 secondes.",
      ask: { q: 'Combien de secondes dure la montée ?', answer: 260, hint: '130 ÷ 0,5 : monter d\'un demi-mètre par seconde, c\'est 2 secondes par mètre.' },
      ride: { dur: 9, ease: false, at: u => { const q = glisseAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u < 0.45 ? 0.6 : 0) }, landed: 'Plus de 4 minutes pour monter, 20 secondes pour descendre : ça valait la peine !' });
    fxSpray(L, planche, DUNE.x, DUNE.y - DUNE.r - 0.3, 0.03, 10, ['#efd9a0', '#f6e7b8'], 0.5, 0.3, { rate: 1.3 });
    /* ---------- le cadran solaire ---------- */
    const SX = 10.6, SY = 2.4;
    L.disc(SX, SY, 0.8, '#d6d3d1', 28); L.ring(SX, SY, 0.68, 0.78, '#78716c', 28); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; L.line(SX + Math.cos(a) * 0.55, SY + Math.sin(a) * 0.55, SX + Math.cos(a) * 0.67, SY + Math.sin(a) * 0.67, '#44403c', 0.04); }
    L.put([makeBoxPart(-0.02, -0.02, 0, 0.04, 0.04, 0.5, '#78716c', '#57534e'), makeRodPart([0, 0, 0.5], [0, 0.45, 0.02], 0.015, '#78716c')], SX, SY);
    const cadran = L.gadget({ id: 'cadran', x: SX, y: SY - 1.1, at: [SX, SY, 1.0], r: 0.5, name: 'Le cadran solaire', verb: 'Lire l\'heure sur', icon: '☀️', dur: 4,
      text: "Un cadran solaire de pierre. L'ombre du style tourne avec le soleil : un tour complet en 24 heures, donc 15° chaque heure.",
      ask: { q: 'De combien de degrés l\'ombre tourne-t-elle entre 9 h et 13 h ?', answer: 60, hint: 'De 9 h à 13 h : 4 heures, à 15° par heure.' }, again: 'L\'ombre avance : 15° par heure, sans jamais se presser.' });
    L.anim([makeBoxPart(0, -0.02, 0, 0.62, 0.04, 0.004, '#44403c', '#44403c', { alpha: 0.6, includeBottom: true })], () => M4.mul(M4.T(X(SX), Y(SY), 0.012), M4.RZ(2.2 - gadgetU(cadran) * 60 * TAU / 360)));
    /* ---------- le mirage ---------- */
    const mirage = L.gadget({ id: 'mirage', x: 13.6, y: 4.2, at: [14.4, 4.6, 0.9], r: 0.5, name: 'Le mirage', verb: 'Regarder', icon: '🌫️', toggle: true, dur: 2,
      text: "À l'horizon, l'air chaud tremble : on croirait voir un lac. À midi, il fait 45 °C au soleil ; la nuit, la température tombe à 7 °C.",
      ask: { q: 'De combien de degrés la température baisse-t-elle entre midi et la nuit ?', answer: 38, hint: '45 − 7.' }, again: 'Le lac apparaît… et s\'efface. Ce n\'était que de l\'air chaud.' });
    L.anim([makeCylPart(0, 0, 0, 0.9, 0.006, 20, '#7dd3fc', '#bae6fd', { alpha: 0.45, closeBottom: true }), makeConePart(0.5, 0.2, 0, 0.12, 0.5, 6, '#86efac', { alpha: 0.5 })], t => (gadgetU(mirage) <= 0 ? M4.S(0) : M4.mul(M4.T(X(14.6), Y(5.0), 0.02 + 0.01 * Math.sin(t * 5)), M4.S(gadgetU(mirage) * (1 + 0.04 * Math.sin(t * 7)), gadgetU(mirage), 1))));
    /* ---------- cinq roses des sables ---------- */
    [[1.0, 5.2], [10.0, 13.6], [14.8, 9.4], [6.6, 14.6], [11.4, 0.8]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'rose' + i, group: 'roses', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les roses des sables' : 'Une rose des sables', verb: 'Ramasser', icon: '🌹',
        done: 'Cinq roses des sables : des cristaux en forme de pétales, que le désert met des milliers d\'années à faire.' });
      fxItem(L, q, [makeBoxPart(-0.06, -0.012, 0, 0.12, 0.024, 0.1, '#d6a85a', '#e8c98a', { includeBottom: true }), makeBoxPart(-0.012, -0.06, 0, 0.024, 0.12, 0.08, '#c9955a', '#e8c98a', { includeBottom: true })]);
    });
    /* ---------- les gens du désert ---------- */
    L.cast(5.6, 9.6, 'Un caravanier', 'guide', "« Trente kilomètres par jour, sept jours de marche : 210 km jusqu'à la prochaine oasis. Et douze dromadaires à faire boire chaque soir. »");
    L.cast(9.6, 6.2, 'Une voyageuse', 'exploratrice', "« Le jour, 45 °C. La nuit, 7 °C. Trente-huit degrés d'écart : je dors avec deux couvertures ! »");
    L.cast(11.2, 7.4, 'Un ancien guetteur', 'berger', "« Du haut de la tour, je vois à 15 km. Une caravane met donc une demi-journée à arriver après que je l'ai aperçue. »");
    L.spot(OASIS[0], OASIS[1] - 1.2, 0.5, '🌴', "Le bord de l'eau", "La source donne 4 litres d'eau par minute : 240 litres à l'heure, de quoi faire boire deux dromadaires assoiffés.");
    L.course(9.2, 1.6, 'Le guide du désert', 'guide');
    L.chase(7, 4, 'Simoun le chapardeur', { col: '#eab308', col2: '#713f12', boast: 'J\'ai bu le thé du chef. Avec trois sucres.' });
    L.spawn(8, 0.9);
    L.dress({ mix: [['rocher', 4, '#d2b48c', '#b08968'], ['cactus', 3, '#5a9b57'], ['termitiere', 1, '#d2b48c']], n: 14 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['caillou', 4, ['#d2b48c', '#c2a06e', '#b08968']], ['touffe', 1.5, ['#b5a55a']], ['brindille', 0.5, ['#f5f5dc']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: "La soif de l'or", piece: "la goupille d'argent",
    intro: "Bienvenue dans le désert ! Pas de rues : des pistes de sable, des dunes, une oasis. L'origine du repère est dans le coin de la carte, et 1 carreau = 100 m. Une caravane transportait la goupille d'argent du Compas d'Or… et elle est arrivée sans. Interroge les caravaniers, et essaie tout : dromadaire, tour de guet, planche de sable !",
    steps: [
      { lvl: '6e', title: 'Le chef de caravane', at: [8, 2], who: { id: 'chefcaravane', name: 'Le chef de caravane', look: 'guide', off: [-0.55, 0.3] },
        clue: "Le chef de caravane t'attend sur la piste, au point (8 ; 2).",
        hint: "Abscisse 8, ordonnée 2 : avance tout droit sur la piste.",
        found: "« La goupille d'argent était dans mon coffret : envolée pendant la halte ! La puisatière a vu des traces. Son abscisse : le nombre de centaines dans 600. Son ordonnée : le nombre de dizaines dans 50. »" },
      { lvl: '6e', title: 'La puisatière', at: [6, 5], who: { id: 'puisatiere', name: 'La puisatière', look: 'botaniste', off: [-0.55, -0.3] },
        clue: "La puisatière. Son abscisse : le nombre de centaines dans 600. Son ordonnée : le nombre de dizaines dans 50.",
        hint: "600 = 6 centaines. 50 = 5 dizaines. Le point (6 ; 5), près du puits.",
        found: "« De toutes petites traces de pattes, et une ombre à grandes oreilles ! Elles filaient vers la tour de guet. Le guetteur : son abscisse est le quart de 48, son ordonnée la moitié de 18. »",
        quiz: { q: 'Combien y a-t-il de dizaines dans 1 250 ?', opts: ['125', '5', '25', '12'], ok: 0, why: '1 250 = 125 × 10 : il y a 125 dizaines (et le chiffre des dizaines est 5).' },
        proof: [['pt', [6, 5], '(6 ; 5)']] },
      { lvl: '6e', title: 'Le guetteur', at: [12, 9], who: { id: 'guetteur', name: 'Le guetteur', look: 'garde', off: [0.5, 0.4] },
        clue: "Le guetteur. Son abscisse : le quart de 48. Son ordonnée : la moitié de 18.",
        hint: "48 ÷ 4 = 12 et 18 ÷ 2 = 9 : le point (12 ; 9), au pied de la tour.",
        found: "« Du haut de ma tour, j'ai vu une boule de poils blonds traverser le campement. La nomade y cherche son chien : elle est au point (3 ; 12). »",
        proof: [['pt', [12, 9], '(12 ; 9)']] },
      { lvl: '6e', title: 'Le chien de la nomade', at: [3, 12], who: { id: 'livr', name: 'La nomade', look: 'fermiere', off: [0.5, 0.4] },
        deliver: { item: { name: 'le chien de la nomade', kind: 'dog', col: '#e8c98a', col2: '#78350f' }, spots: [[9, 12], [3, 4], [9, 4]],
          wrong: p => `« Ce n'est pas Sloughi ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même ordonnée que moi, 12, et une abscisse triple de la mienne. »` },
        clue: "La nomade est au point (3 ; 12). Son chien a la même ordonnée qu'elle, et une abscisse triple de la sienne. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Abscisse triple : 3 × 3 = 9. Même ordonnée : 12. Le point (9 ; 12).",
        found: "« Sloughi ! » Il était en (9 ; 12), derrière l'oasis. « Il gratte le sable vers la grande dune… Le voleur : abscisse, les trois quarts de 20 ; ordonnée, les deux tiers de 15. »",
        proof: [['seg', [3, 12], [9, 12], 1], ['pt', [3, 12], ''], ['pt', [9, 12], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [15, 10], who: { id: 'fenneczero', ...THIEF('Le Fennec Zéro', '#f5d78e', '#78350f'), off: [-0.45, 0.4] },
        clue: "Le voleur. Son abscisse : les trois quarts de 20. Son ordonnée : les deux tiers de 15.",
        hint: "Un quart de 20, c'est 5 : trois quarts font 15. Un tiers de 15, c'est 5 : deux tiers font 10. Le point (15 ; 10).",
        found: "Le Fennec Zéro, enfoui dans le sable jusqu'aux oreilles ! « Kaï… 15 et 10. Elle brillait trop pour rester dans un coffret. Tiens, ta goupille. »",
        proof: [['pt', [15, 10], '(15 ; 10)']] }
    ]
  }
};
