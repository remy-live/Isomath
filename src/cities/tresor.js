/* L'île au trésor — une vraie île, sans rues : du sable, la mer tout autour, un ponton, une lagune, des cocotiers, une épave, un feu de détresse.
   Repère : l'origine O est le grand rocher du milieu de l'île ; 1 carreau = 20 m ; coordonnées de −8 à 8 (5e : nombres relatifs, symétries, angles, distances).
   Huit manipulations : le radeau (un tour de l'île), la boussole géante (un cadran d'angles), le coffre enterré, le cocotier, la longue-vue, le feu de détresse,
   la bouteille à la mer, les pièces d'or à ramasser. Et aussi : la course d'orientation (une vraie chasse au trésor), la poursuite de Vendredi. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const MER = '#5aa9e6', SABLE = '#f1dfa9', HERBE = '#a9d08e', RX = 6.2, RY = 5.2;   /* l'île : une ellipse de demi-axes RX et RY */
const surIle = (x, y, k = 1) => (x / (RX * k)) ** 2 + (y / (RY * k)) ** 2 < 1;
const ellipse = (k, n = 40) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * TAU) * RX * k, Math.sin(i / n * TAU) * RY * k]);
const TOUR = (() => { const p = ellipse(1.17, 32).map((_, i, a) => a[(i + 24) % 32]); return [...p, p[0]]; })();   /* le tour de l'île en radeau, depuis le ponton */

export default {
  id: 'tresor',
  label: "L'île au trésor", icon: '🏝️', meta: '1 carreau = 20 m • origine au grand rocher', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('tresor', { half: 8, ground: MER, seed: 509, walkers: 6, dust: '#f6ecc9', crowd: ['marin', 'exploratrice', 'pecheur', 'capitaine', 'marin', 'vacancier'],
      shape: (x, y) => surIle(x, y, 0.985) || (Math.abs(x) < 0.5 && y > -7.3 && y < -4.9) });
    const X = L.X, Y = L.Y;
    /* ---------- l'île : le sable, l'herbe du milieu, la lagune, le ponton ---------- */
    L.poly(ellipse(1), SABLE); L.poly(ellipse(0.62), HERBE);
    L.pond(0.5, 2.9, 1.3, 0.85, '#7dd3fc'); L.poi('La lagune', 0.5, 2.9, 0.4, 'La lagune : de l\'eau douce, au cœur de l\'île.');
    L.rect(-0.5, -7.3, 0.5, -4.9, '#b08968'); for (let y = -7.2; y < -5; y += 0.3) L.line(-0.5, y, 0.5, y, '#8d6e4f', 0.03);
    L.dome(0, 0, 0.5, 0.5, '#9ca3af'); L.poi('Le grand rocher', 0, 0, 0.8, 'Le grand rocher : l\'origine du repère, le point (0 ; 0).');
    /* ---------- le radeau : un tour de l'île ---------- */
    const vogue = () => (GAD.ride === radeau ? Math.min(1, Math.max(0, (radeau.t / radeau.ride.dur - 0.08) / 0.84)) : 0);
    const radeau = L.gadget({ id: 'radeau', x: 0, y: -6.9, at: [TOUR[0][0], TOUR[0][1], 0.7], r: 0.5, name: 'Le radeau', verb: 'Embarquer sur', icon: '🚣', dur: 16,
      text: "Un radeau de bambou amarré au ponton. Le tour de l'île fait 800 m, et le radeau avance de 2 mètres par seconde.",
      ask: { q: 'Combien de secondes dure le tour de l\'île ?', answer: 400, hint: '800 ÷ 2 = 400 secondes, soit 6 minutes 40.' },
      ride: { dur: 16, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOUR, vogue()); return [X(q[0] * on), Y(q[1] * on - 6.9 * (1 - on)), 0.08 * on, u < 0.08 ? -1.57 : u > 0.92 ? 1.57 : q[2]]; } },
      landed: 'Le tour de l\'île : 800 m de côte, 400 secondes de radeau.' });
    L.anim([...[-0.24, -0.08, 0.08, 0.24].map(d => makeRodPart([-0.45, d, 0.05], [0.45, d, 0.05], 0.07, '#c9a66b')), makeRodPart([0, 0, 0.05], [0, 0, 0.8], 0.02, '#78350f'), makeBoxPart(-0.01, -0.3, 0.3, 0.02, 0.6, 0.45, '#f8fafc', '#f8fafc', { includeBottom: true })],
      t => { const q = polyAt(TOUR, vogue()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0.01 + 0.012 * Math.sin(t * 2)), M4.RZ(q[2])); });
    /* ---------- la boussole géante : un cadran de pierre et sa flèche ---------- */
    const BX = -2.6, BY = 0.9, SUITE = [90, -30, 120], FIN = 180;
    L.ring(BX, BY, 0.8, 0.9, '#7c3aed', 32);   /* pas de fond sous le cadran : au plus quatre niveaux de sol peint */
    for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r0 = k % 2 ? 0.72 : 0.6; L.line(BX + Math.cos(a) * r0, BY + Math.sin(a) * r0, BX + Math.cos(a) * 0.79, BY + Math.sin(a) * 0.79, '#1e293b', k % 2 ? 0.02 : 0.04); }
    C.floorText = C.floorText || []; for (const deg of [0, 90, 180, 270]) C.floorText.push({ x: X(BX + Math.cos(deg * TAU / 360) * 1.22), y: Y(BY + Math.sin(deg * TAU / 360) * 1.22), txt: String(deg), col: '#4c1d95' });
    const boussole = L.gadget({ id: 'boussole', x: BX, y: BY - 1.2, at: [BX, BY, 0.9], r: 0.55, name: 'La boussole des pirates', verb: 'Tourner la flèche de', icon: '🗺️', dur: 6,
      text: "Un grand cadran de pierre gradué en degrés, et une flèche de bronze posée sur 0. Gravé sur le bord : « Le sens direct est le sens inverse des aiguilles d'une montre ; le sens indirect, celui des aiguilles. La flèche montrera le trésor. »",
      ask: [{ q: 'Tourne la flèche de 90° dans le sens direct, puis de 30° dans le sens indirect. Sur quelle graduation est-elle ?', answer: 60, hint: 'Sens direct : on ajoute. Sens indirect : on retire. 90 − 30.' },
        { q: 'Puis encore 120° dans le sens direct : sur quelle graduation s\'arrête-t-elle ?', answer: FIN, hint: '60 + 120.' }],
      fire: () => { boussole.ok = true; }, again: 'La flèche pointe vers 180 : droit sur la croix du trésor !' });
    const angle = () => { if (boussole.t < 0) return boussole.ok ? FIN : 0; let a = 0, u = Math.min(1, boussole.t / 5.5) * SUITE.length; for (const d of SUITE) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a; };
    L.anim([makeRodPart([-0.15, 0, 0.06], [0.62, 0, 0.06], 0.03, '#92400e'), makeRodPart([0.56, 0, 0.06], [0.74, 0, 0.06], 0.055, '#f59e0b'), makeCylPart(0, 0, 0.01, 0.09, 0.09, 10, '#57534e', '#f59e0b')], () => M4.mul(M4.T(X(BX), Y(BY), 0), M4.RZ(angle() * TAU / 360)));
    /* ---------- la croix et le coffre enterré : à 180° de la boussole, 30 m plus loin ---------- */
    const TX = BX - 1.5, TY = BY;
    for (const a of [0.785, -0.785]) L.line(TX - Math.cos(a) * 0.3, TY - Math.sin(a) * 0.3, TX + Math.cos(a) * 0.3, TY + Math.sin(a) * 0.3, '#dc2626', 0.09);
    const coffre = L.gadget({ id: 'coffre', x: TX, y: TY - 0.7, at: [TX, TY, 0.7], r: 0.5, name: 'La croix rouge', verb: 'Creuser sous', icon: '⛏️', dur: 4, lock: () => (boussole.ok ? null : 'Une croix dans le sable… mais est-ce la bonne ? Fais d\'abord parler la boussole des pirates.'),
      text: "La flèche de la boussole pointe ici. Sous le sable, un coffre ! Sur le couvercle : « 3 sacs de 40 doublons et 5 bourses de 12 doublons. »",
      ask: { q: 'Combien de doublons contient le coffre ?', answer: 180, hint: '3 × 40 = 120 et 5 × 12 = 60.' }, bonus: 3, again: 'Cent quatre-vingts doublons, comme la graduation de la boussole.' });
    fxShow(L, coffre, [makeBoxPart(-0.25, -0.17, 0, 0.5, 0.34, 0.26, '#78350f', '#b45309'), makeBoxPart(-0.27, -0.03, 0.08, 0.54, 0.06, 0.2, '#facc15', '#facc15', { includeBottom: true })], TX, TY, 0, u => M4.T(0, 0, -0.26 + 0.3 * Math.min(1, u * 2)));
    fxSpray(L, coffre, TX, TY, 0.1, 10, ['#f1dfa9', '#facc15'], 0.5, 0.5, { rate: 1.4 });
    /* ---------- le cocotier, la longue-vue, le feu de détresse, la bouteille ---------- */
    L.prop('palm', 4.3, -2.2);
    const coco = L.gadget({ id: 'cocotier', x: 4.3, y: -2.9, at: [4.3, -2.2, 1.6], r: 0.5, name: 'Le cocotier', verb: 'Secouer', icon: '🥥', dur: 2.2,
      text: "Un cocotier chargé de noix. Une noix de coco donne 250 mL d'eau de coco.",
      ask: { q: 'Combien de noix faut-il pour remplir une gourde de 2 litres ?', answer: 8, hint: '2 litres = 2 000 mL. Combien de fois 250 mL ?' }, again: 'Boum ! Une noix de plus dans le sable.' });
    for (const [dx, dy, k] of [[0.3, 0.1, 0], [-0.2, 0.3, 0.2], [0.1, -0.3, 0.4]]) fxShow(L, coco, [makeBallPart(0, 0, 0, 0.08, 6, 4, '#78350f')], 4.3 + dx, -2.2 + dy, 0.08, u => M4.T(0, 0, 1.3 * Math.max(0, 1 - Math.max(0, u - k) * 3) ** 2));
    L.cyl(5.0, 1.2, 0.04, 0.5, '#475569', { ghost: true }); L.rod([4.85, 1.2, 0.5], [5.25, 1.2, 0.62], 0.035, '#92400e');
    L.gadget({ id: 'longuevue', x: 4.5, y: 1.2, at: [5.0, 1.2, 1.0], r: 0.45, name: 'La longue-vue', verb: 'Regarder dans', icon: '🔭', dur: 2,
      text: "Une longue-vue de marine, pointée vers le large. Un voilier passe : il parcourt 300 m en une minute.",
      ask: { q: 'Quelle est sa vitesse, en mètres par seconde ?', answer: 5, hint: 'Une minute, c\'est 60 secondes : 300 ÷ 60.' }, again: 'Le voilier s\'éloigne : 5 mètres chaque seconde.' });
    L.ring(-1.2, 4.2, 0.2, 0.32, '#78716c');
    const feu = L.gadget({ id: 'feu', x: -1.2, y: 3.5, at: [-1.2, 4.2, 0.8], r: 0.5, name: 'Le feu de détresse', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: "Le feu de détresse des naufragés. Il brûle 6 bûches à l'heure, et la réserve en compte 45.",
      ask: { q: 'Pendant combien d\'heures entières peut-il brûler ?', answer: 7, hint: '7 × 6 = 42 bûches. Pour une huitième heure, il n\'en resterait que 3.' }, again: 'Le feu de détresse flambe ou s\'éteint.' });
    fxFlames(L, feu, -1.2, 4.2, 0.03, 5, 0.09, 0.42);
    const bouteille = L.gadget({ id: 'bouteille', x: -5.2, y: 1.6, at: [-5.6, 1.9, 0.6], r: 0.5, name: 'La bouteille à la mer', verb: 'Déboucher', icon: '🍾', dur: 2,
      text: "Une bouteille échouée, avec un message : « Naufragé le 12 mars. Je jette cette bouteille après 25 jours sur l'île. »",
      ask: { q: 'Quel jour d\'avril la bouteille a-t-elle été jetée ?', answer: 6, hint: 'Du 12 au 31 mars : 19 jours. Il en reste 6 à compter en avril.' }, again: 'Le message est toujours là : « Venez me chercher ! »' });
    fxMove(L, bouteille, [makeCylPart(0, 0, 0, 0.05, 0.16, 8, '#16a34a', '#15803d'), makeCylPart(0, 0, 0.16, 0.02, 0.07, 6, '#16a34a', '#a16207')], -5.6, 1.9, 0.02, u => M4.RY(0.9 - 0.9 * Math.sin(u * Math.PI)));
    /* ---------- l'épave, les cocotiers, les pièces d'or ---------- */
    L.put([makeBoxPart(-0.7, -0.25, 0, 1.4, 0.5, 0.2, '#78350f', '#92400e'), makeBoxPart(-0.7, -0.25, 0.2, 0.3, 0.5, 0.15, '#78350f', '#92400e'), makeRodPart([0.1, 0, 0.2], [0.5, 0.2, 1.0], 0.03, '#78350f')], -2.6, 3.9, 0.5); L.solidRect(-2.6, 3.9, 1.4, 0.5, 0.5);
    L.poi("L'épave", -2.6, 3.9, 0.8, "L'épave d'une barque : la coque est fendue, le mât penche.");
    for (const [x, y] of [[-4.6, 3.0], [-2.2, -3.6], [5.2, -0.4], [1.9, 4.3], [-5.3, -0.9]]) L.prop('palm', x, y);
    [[-1.9, -2.0], [5.2, 2.6], [-1.6, -4.3], [2.6, 0.6], [1.2, -4.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'doublon' + i, group: 'doublons', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les doublons égarés' : 'Un doublon égaré', verb: 'Ramasser', icon: '💰',
        done: 'Cinq doublons de 7 g d\'or chacun : 35 g d\'or dans ta poche !' });
      fxItem(L, q, [makeCylPart(0, 0, 0, 0.06, 0.016, 10, '#facc15', '#fde047', { closeBottom: true })]);
    });
    /* ---------- les gens de l'île ---------- */
    L.cast(1.6, -1.2, 'Un vieux marin', 'marin', "« L'île mesure 248 m de long et 208 m de large. J'en fais le tour à pied en dix minutes : 800 m de plage. »");
    L.cast(-1.6, 2.1, 'Une chercheuse de trésor', 'exploratrice', "« La boussole d'abord, la pelle ensuite ! Et retiens : le sens direct, c'est celui qui fait grandir les graduations. »");
    L.cast(1.4, 1.4, 'Un pêcheur', 'pecheur', "« J'ai pris 12 poissons ce matin. J'en garde le quart, je relâche les autres : 9 retournent à la mer. »");
    L.spot(0, 0, 0.9, '🗿', 'Le grand rocher', "Le grand rocher est l'origine du repère : le point (0 ; 0), au milieu de l'île.");
    L.course(0.9, -4.2, 'La capitaine', 'capitaine');
    L.chase(-1, -3, 'Vendredi le chapardeur', { col: '#fb923c', col2: '#431407', boast: 'J\'ai déterré trois trésors… et je les ai enterrés ailleurs.' });
    L.spawn(0, -6.4);
    return C;
  },
  quest: {
    title: "Le secret de l'île", piece: "la pointe d'or",
    intro: "Te voilà sur l'île au trésor ! Du sable, des cocotiers, la mer tout autour. L'origine du repère est le grand rocher du milieu de l'île, 1 carreau = 20 m, et les coordonnées vont de −8 à 8. La pointe d'or du Compas d'Or a été cachée ici par des pirates… Interroge les naufragés, fais parler la boussole, et creuse au bon endroit !",
    steps: [
      { lvl: '5e', title: 'La naufragée', at: [0, -4], who: { id: 'naufragee', name: 'La naufragée', look: 'vacancier', off: [-0.55, 0.3] },
        clue: "La naufragée t'attend au bout du ponton, au point (0 ; −4).",
        hint: "Abscisse 0 : reste sur l'axe des ordonnées. Arrête-toi à la graduation −4.",
        found: "« Enfin quelqu'un ! Des pirates ont caché une pointe en or sur cette île. Le vieux pirate sait où. Son abscisse est l'opposé de 4, son ordonnée vaut −3 + 5. »" },
      { lvl: '5e', title: 'Le vieux pirate', at: [-4, 2], who: { id: 'vieuxpirate', name: 'Le vieux pirate', look: 'capitaine', off: [0.5, 0.4] },
        clue: "Le vieux pirate. Son abscisse : l'opposé de 4. Son ordonnée : −3 + 5.",
        hint: "L'opposé de 4 est −4. Et −3 + 5 = 2 : le point (−4 ; 2).",
        found: "« Hé hé… La carte, c'est la cartographe qui l'a. Elle campe au symétrique de ma place, (−4 ; 2), par rapport à l'axe des ordonnées. »",
        proof: [['pt', [-4, 2], '(−4 ; 2)']] },
      { lvl: '5e', title: 'La cartographe', at: [4, 2], who: { id: 'cartographe', name: 'La cartographe', look: 'exploratrice', off: [0.3, -0.55] },
        clue: "La cartographe est au symétrique du point (−4 ; 2) par rapport à l'axe des ordonnées.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« Ma carte s'est envolée, et le chien du mousse a couru après ! Le mousse est au point (−3 ; −3). »",
        quiz: { q: 'Quelle est la distance entre les points (−4 ; 2) et (4 ; 2), en carreaux ?', opts: ['8', '4', '0', '6'], ok: 0, why: 'Ils ont la même ordonnée ; de −4 à 4, on compte 8 graduations.' },
        proof: [['axis', [0, -8], [0, 8]], ['seg', [-4, 2], [4, 2], 1], ['pt', [-4, 2], ''], ['pt', [4, 2], 'symétrique']] },
      { lvl: '5e', title: 'Le chien du mousse', at: [-3, -3], who: { id: 'livr', name: 'Le mousse', look: 'marin', off: [-0.5, 0.4] },
        deliver: { item: { name: 'le chien du mousse', kind: 'dog', col: '#f5f5f4', col2: '#92400e' }, spots: [[3, 3], [-3, 3], [3, -3]],
          wrong: p => `« Ce n'est pas Biscuit ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (−3 ; −3), par rapport à l'origine. »` },
        clue: "Le mousse est au point (−3 ; −3). Son chien est au symétrique du point (−3 ; −3) par rapport à l'origine O, le grand rocher. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. Le point (3 ; 3).",
        found: "« Biscuit ! » Il était en (3 ; 3), de l'autre côté du grand rocher, la carte dans la gueule. Dessus : « Le gardien du trésor : abscisse −5 + 7, ordonnée 2 − 5. »",
        proof: [['seg', [-3, -3], [3, 3], 1], ['pt', [0, 0], 'O'], ['pt', [-3, -3], ''], ['pt', [3, 3], 'le bon']] },
      { lvl: '5e', title: 'Le gardien du trésor', at: [2, -3], who: { id: 'perroquetflibuste', ...THIEF('Le Chat Flibuste', '#dc2626', '#facc15'), off: [0.5, 0.35] },
        clue: "Le gardien du trésor. Son abscisse : −5 + 7. Son ordonnée : 2 − 5.",
        hint: "−5 + 7 = 2 et 2 − 5 = −3 : le point (2 ; −3).",
        found: "Le Chat Flibuste, un bandeau sur l'œil ! « Miaou, moussaillon… 2 et −3. La pointe d'or est à toi. Mais le coffre, lui, il faut encore le trouver : demande à la boussole ! »",
        proof: [['pt', [2, -3], '(2 ; −3)']] }
    ]
  }
};
