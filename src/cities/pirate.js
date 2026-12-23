/* Le bateau pirate — le pont d'un trois-mâts, vu d'en haut, la mer tout autour : la dunette et sa barre, le grand mât et sa vigie, le cabestan, les canons,
   la planche. Repère : l'origine O est au pied du grand mât… ou presque ; 1 carreau = 2 m ; le pont va de −3 à 3 en abscisse et de −6 à 6 en ordonnée
   (4e : théorème de Pythagore, racines carrées, puissances, division euclidienne, vitesses).
   Huit manipulations : la vigie (on grimpe au grand mât), la planche (plouf), le cabestan (trois où l'on est emmené), la barre (un cadran d'angles),
   le canon (on choisit la charge), le coffre, la carte au trésor, la cloche ; et les doublons à ramasser. Et aussi : la poursuite de Mousse le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxItem, fxMove, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const PONT = '#c79a5e', PONT2 = '#b98a4f', BOIS = '#7c4a21', BOIS2 = '#5b3716', VOILE = '#f5efe0', MER = '#2f86b5';
const LARG = 3.5, POUPE = -6.2, FLANC = 1, PROUE = 5.6;   /* demi-largeur, arrière, fin des flancs droits, longueur de l'étrave */
const dansCoque = (x, y, m = 1) => y > POUPE * m && (y < FLANC ? Math.abs(x) < LARG * m : (x / (LARG * m)) ** 2 + ((y - FLANC) / (PROUE * m)) ** 2 < 1);
const ETRAVE = Array.from({ length: 11 }, (_, i) => { const a = i / 10 * Math.PI; return [LARG * Math.cos(a), FLANC + PROUE * Math.sin(a)]; });   /* du flanc droit au flanc gauche, par la proue */
const COQUE = [[-LARG, POUPE], [LARG, POUPE], ...ETRAVE];

export default {
  id: 'pirate',
  label: 'Le bateau pirate', icon: '🏴‍☠️', meta: '1 carreau = 2 m • origine au milieu du pont', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('pirate', { half: 7, salle: true, bg: '#1d5f85', seed: 641, walkers: 5, crowd: ['marin', 'capitaine', 'marin', 'pecheur', 'marin'], shape: (x, y) => dansCoque(x, y) });
    const X = L.X, Y = L.Y;
    const LISSE = { h: 0.32, t: 0.14, col: BOIS, top: BOIS2 };
    /* ---------- la mer, le pont, le bastingage ---------- */
    /* la mer entoure la coque sans passer dessous : deux nappes, de part et d'autre de l'axe du navire */
    L.poly([[-7, -7], [0, -7], [0, POUPE], [-LARG, POUPE], ...ETRAVE.slice(5).reverse(), [0, 7], [-7, 7]], MER, { water: true });
    L.poly([[7, -7], [7, 7], [0, 7], ...ETRAVE.slice(0, 6).reverse(), [LARG, POUPE], [0, POUPE], [0, -7]], MER, { water: true });
    L.poly(COQUE, PONT); L.rect(-LARG, POUPE, LARG, -3.5, PONT2);
    for (let y = -3; y < 6.4; y += 0.5) { const w = y < FLANC ? LARG : LARG * Math.sqrt(Math.max(0, 1 - ((y - FLANC) / PROUE) ** 2)); if (w > 0.4) L.line(-w + 0.1, y, w - 0.1, y, PONT2, 0.03); }
    L.wall(-LARG, POUPE, LARG, POUPE, LISSE); L.wall(LARG, POUPE, LARG, FLANC, LISSE); L.wall(-LARG, POUPE, -LARG, -0.35, LISSE); L.wall(-LARG, 0.35, -LARG, FLANC, LISSE);
    for (let i = 0; i < ETRAVE.length - 1; i++) L.wall(ETRAVE[i][0], ETRAVE[i][1], ETRAVE[i + 1][0], ETRAVE[i + 1][1], LISSE);
    L.rod([0, 6.5, 0.3], [0, 8.2, 0.9], 0.05, BOIS);
    L.poi('La dunette', 0, -4.8, 0.7, 'La dunette : le château arrière, d\'où le capitaine commande.'); L.poi('La proue', 0, 5.6, 0.7, 'La proue : l\'avant du navire, et son beaupré pointé vers le large.');
    /* ---------- les mâts et leurs voiles ---------- */
    for (const [x, y, hgt, col] of [[0, -0.5, 3.2, VOILE], [0, 3.8, 2.6, VOILE]]) {
      L.cyl(x, y, 0.15, hgt, BOIS, { top: BOIS2 }); for (const z of [hgt * 0.5, hgt * 0.88]) { L.rod([x - 1.6, y, z], [x + 1.6, y, z], 0.035, BOIS2); L.box(x, y + 0.06, 3.0, 0.03, hgt * 0.3, col, { z: z - hgt * 0.32, ghost: true }); }
    }
    L.cyl(0, -0.5, 0.5, 0.08, BOIS2, { z: 2.3, ghost: true, n: 10 }); L.box(0.1, -0.5, 0.5, 0.02, 0.3, '#111827', { z: 3.2, ghost: true });
    L.poi('Le grand mât', 0, -0.5, 3.4, 'Le grand mât : 12 m de haut, la vigie aux trois quarts, le pavillon noir tout en haut.');
    /* ---------- la vigie ---------- */
    for (let k = 1; k < 11; k++) L.rod([0.17, -0.62, k * 0.21], [0.17, -0.38, k * 0.21], 0.012, VOILE);
    L.gadget({ id: 'vigie', x: 0.75, y: -0.5, at: [0, -0.5, 2.6], r: 0.55, name: 'La vigie', verb: 'Grimper à', icon: '🔭', dur: 9,
      text: "La vigie, aux trois quarts du grand mât. Le mât mesure 12 m ; un hauban, ce gros cordage qui le tient, part de son sommet et s'attache au pont à 5 m de son pied.",
      ask: { q: 'Quelle est la longueur du hauban, en mètres ?', answer: 13, hint: 'Le mât, le pont et le hauban forment un triangle rectangle : 12² + 5² = 144 + 25 = 169 = 13².' },
      ride: { dur: 9, pose: 'hang', at: u => { const k = Math.min(1, u / 0.4, (1 - u) / 0.4); return [X(0.75 - 0.4 * Math.min(1, k * 4)), Y(-0.5), 2.38 * k, Math.PI]; } }, landed: 'Terre en vue ! Enfin… un rocher, à deux cents mètres par tribord.' });
    /* ---------- le cabestan ---------- */
    L.cyl(0, 1.6, 0.26, 0.5, BOIS, { top: BOIS2, n: 10 });
    const cabestan = L.gadget({ id: 'cabestan', x: 0, y: 0.75, at: [0, 1.6, 0.9], r: 0.55, name: 'Le cabestan', verb: 'Pousser', icon: '⚓', dur: 8,
      text: "Le cabestan : on pousse ses barres en tournant en rond, et la chaîne de l'ancre s'enroule. Chaque tour remonte 1,5 m de chaîne. L'ancre repose par 18 m de fond.",
      ask: { q: 'Combien de tours faut-il pour la remonter ?', answer: 12, hint: '18 ÷ 1,5 : c\'est 180 ÷ 15.' },
      ride: { dur: 8, ease: false, walk: () => 0.9, at: u => { const a = -Math.PI / 2 + u * TAU * 2; return [X(Math.cos(a) * 0.85), Y(1.6 + Math.sin(a) * 0.85), 0, a + Math.PI / 2]; } },
      sfx: [1, 2, 3, 4, 5, 6].map(t => [200, 0.06, 'square', 0.04, t]), landed: 'Deux tours de cabestan : trois mètres de chaîne. Encore dix tours, moussaillon !' });
    fxMove(L, cabestan, [0, 1, 2, 3].map(k => makeRodPart([0, 0, 0], [Math.cos(k * TAU / 4) * 0.75, Math.sin(k * TAU / 4) * 0.75, 0], 0.025, BOIS2)), 0, 1.6, 0.4, u => M4.RZ(u * TAU * 2));
    /* ---------- la planche ---------- */
    L.box(-4.4, 0, 1.9, 0.4, 0.05, '#d6b98c', { z: 0.3, ghost: true });
    const planche = L.gadget({ id: 'planche', x: -2.7, y: 0, at: [-3.5, 0, 0.9], r: 0.55, name: 'La planche', verb: "S'avancer sur", icon: '🦈', dur: 9,
      text: "La fameuse planche des pirates ! Elle dépasse de 3 m au-dessus des vagues, et tu avances d'un demi-mètre par seconde, pas plus vite.",
      ask: { q: 'Combien de secondes mets-tu pour arriver au bout ?', answer: 6, hint: '3 ÷ 0,5 : il faut 2 secondes par mètre.' },
      ride: { dur: 9, ease: false, walk: u => (u < 0.42 ? 0.4 : 0), pose: 'fly', at: u => { if (u < 0.42) return [X(-2.7 - 2.5 * u / 0.42), Y(0.04 * Math.sin(u * 60)), 0.34 * Math.min(1, u / 0.1), Math.PI]; if (u < 0.55) { const k = (u - 0.42) / 0.13; return [X(-5.2 - 0.5 * k), Y(0), 0.34 + 0.5 * k * (1 - k) * 4 * 0.3 - 0.6 * k * k, Math.PI]; } const k = (u - 0.55) / 0.45; return [X(-5.7 + 3.0 * Math.min(1, k * 1.3)), Y(0), k < 0.77 ? -0.26 : -0.26 + 0.26 * (k - 0.77) / 0.23, 0]; } },
      sfx: [[180, 0.4, 'sawtooth', 0.05, 4.6]], landed: 'Plouf ! Pas un requin en vue… cette fois. Tu remontes à bord, trempé.' });
    fxSpray(L, planche, -5.7, 0, 0.02, 12, ['#e0f2fe', '#bae6fd', '#f8fafc'], 0.6, 0.5, { rate: 1.3 });
    L.anim([makeBoxPart(-0.1, -0.02, 0, 0.3, 0.04, 0.22, '#475569', '#475569', { includeBottom: true })], t => M4.T(X(-5.6 + 0.8 * Math.sin(t * 0.5)), Y(1.5 + 0.9 * Math.cos(t * 0.5)), -0.04));
    /* ---------- les canons, et celui que l'on charge ---------- */
    const canon = (x, y, s) => { L.box(x, y, 0.5, 0.36, 0.16, BOIS2, { top: BOIS }); L.rod([x - s * 0.2, y, 0.26], [x + s * 0.5, y, 0.3], 0.08, '#1f2937'); };
    canon(-2.9, -2.6, -1); canon(2.9, -2.6, 1); canon(2.9, 0.6, 1);
    L.cyl(6.5, 0.6, 0.3, 0.3, '#57534e', { ghost: true, n: 8 }); L.cone(6.5, 0.6, 0.26, 0.3, '#78716c', { z: 0.3, ghost: true, n: 8 });
    const CIBLE = 200, tir = { k: -1, par: 40, n: 5 }, CHARGES = [[40, [4, 5, 6]], [50, [3, 4, 5]], [25, [6, 8, 10]]];
    const piece = L.gadget({ id: 'canon', x: 2.1, y: 0.6, at: [2.9, 0.6, 0.9], r: 0.55, name: 'Le canon de tribord', verb: 'Charger', icon: '💥', dur: 2.6,
      text: "Le canon de tribord, pointé sur un rocher qui dépasse de l'eau, à 200 m. Plus on met de mesures de poudre, plus le boulet porte loin.",
      choose: {
        setup() { tir.k = (tir.k + 1) % CHARGES.length; tir.par = CHARGES[tir.k][0]; },
        text: () => `Aujourd'hui, la poudre est ${tir.par < 40 ? 'humide' : tir.par > 40 ? 'bien sèche' : 'ordinaire'} : chaque mesure donne ${tir.par} m de portée. Le rocher est à ${CIBLE} m. Combien de mesures ?`,
        opts: () => CHARGES[tir.k][1].map(n => ({ label: `${n} mesures`, value: n, good: n * tir.par === CIBLE })),
        pick(n) { tir.n = n; }
      },
      fire() { const d = tir.n * tir.par; toast(d === CIBLE ? `💥 En plein sur le rocher : ${tir.n} × ${tir.par} = ${CIBLE} m !` : `💥 ${tir.n} × ${tir.par} = ${d} m : ${d < CIBLE ? 'trop court' : 'trop long'} de ${Math.abs(CIBLE - d)} m. Plouf !`, d === CIBLE ? 'ok' : 'warn'); },
      sfx: [[70, 0.5, 'sawtooth', 0.1, 0.1]] });
    fxShow(L, piece, [makeBallPart(0, 0, 0, 0.08, 8, 6, '#1f2937')], 3.4, 0.6, 0.3, u => { const k = Math.min(1, u * 1.5), d = 3.1 * tir.n * tir.par / CIBLE; return M4.T(d * k, 0, 1.4 * k * (1 - k) * 2 - 0.3 * k); });
    fxSpray(L, piece, 3.5, 0.6, 0.3, 8, ['#e5e7eb', '#9ca3af', '#fde047'], 0.5, 0.2, { dir: 0, fan: 1.0, rate: 1.8 });
    /* ---------- la barre : un cadran d'angles ---------- */
    const BX = 1.6, BY = -4.6, CAPS = [50, -20, 90], FIN = 120;
    L.ring(BX, BY, 0.5, 0.58, '#eab308', 24); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; L.line(BX + Math.cos(a) * 0.38, BY + Math.sin(a) * 0.38, BX + Math.cos(a) * 0.5, BY + Math.sin(a) * 0.5, BOIS2, 0.03); }
    L.cyl(BX, BY, 0.06, 0.5, BOIS, { ghost: true }); L.solidCirc(BX, BY, 0.12);
    const barre = L.gadget({ id: 'barre', x: BX, y: BY - 0.85, at: [BX, BY, 1.0], r: 0.5, name: 'La barre', verb: 'Tourner', icon: '☸️', dur: 6,
      text: "La barre du navire, posée sur une rose graduée en degrés : l'aiguille du cap est sur 0. Le capitaine grogne : « Le sens direct, c'est le sens inverse des aiguilles d'une montre ; le sens indirect, celui des aiguilles. »",
      ask: [{ q: 'Tourne de 50° dans le sens direct, puis de 20° dans le sens indirect. Sur quelle graduation est l\'aiguille ?', answer: 30, hint: 'Sens direct : on ajoute. Sens indirect : on retire. 50 − 20.' },
        { q: 'Puis encore un angle droit dans le sens direct : sur quelle graduation s\'arrête-t-elle ?', answer: FIN, hint: '30 + 90.' }],
      fire: () => { barre.ok = true; }, again: 'Cap au 120 : un angle obtus, et vogue la galère !' });
    const cap = () => { if (barre.t < 0) return barre.ok ? FIN : 0; let a = 0, u = Math.min(1, barre.t / 5.5) * CAPS.length; for (const d of CAPS) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a; };
    L.anim([makeRodPart([-0.1, 0, 0.03], [0.44, 0, 0.03], 0.02, '#dc2626'), makeCylPart(0, 0, 0.5, 0.26, 0.04, 12, BOIS2, BOIS, { closeBottom: true }), ...[0, 1, 2, 3, 4, 5].map(k => makeRodPart([0, 0, 0.52], [Math.cos(k * TAU / 6) * 0.36, Math.sin(k * TAU / 6) * 0.36, 0.52], 0.014, BOIS2))], () => M4.mul(M4.T(X(BX), Y(BY), 0), M4.RZ(cap() * TAU / 360)));
    /* ---------- le coffre, la carte au trésor, la cloche ---------- */
    L.box(-2.5, -5.5, 0.6, 0.4, 0.36, '#92400e', { top: '#eab308' }); L.box(-2.5, -5.29, 0.12, 0.012, 0.12, '#eab308', { z: 0.14, ghost: true });
    L.gadget({ id: 'coffre', x: -1.7, y: -5.5, at: [-2.5, -5.5, 0.9], r: 0.5, name: 'Le coffre du butin', verb: 'Partager', icon: '💰', dur: 2, bonus: 3,
      text: "Le coffre du butin : 347 pièces d'or, à partager équitablement entre les 12 pirates de l'équipage. Ce qui reste est pour le perroquet.",
      ask: [{ q: 'Combien de pièces chaque pirate reçoit-il ?', answer: 28, hint: '12 × 28 = 336, et 12 × 29 = 348 : trop.' }, { q: 'Combien de pièces reste-t-il pour le perroquet ?', answer: 11, hint: '347 − 336.' }], again: '347 = 12 × 28 + 11 : vingt-huit pièces chacun, onze pour le perroquet.' });
    L.box(1.9, -3.1, 0.6, 0.5, 0.4, BOIS, { top: '#fef3c7' }); L.line(1.75, -3.2, 2.05, -3.0, '#dc2626', 0.02);
    L.gadget({ id: 'carte', x: 1.9, y: -2.35, at: [1.9, -3.1, 0.9], r: 0.5, name: 'La carte au trésor', verb: 'Étudier', icon: '🗺️', dur: 1.5,
      text: "La carte au trésor, clouée sur un tonneau : « Du grand palmier, 3 lieues dans le sens des abscisses, puis 4 lieues dans le sens des ordonnées. » Le perroquet, lui, y va tout droit.",
      ask: [{ q: 'Combien de lieues le perroquet parcourt-il, à vol d\'oiseau ?', answer: 5, hint: 'Les deux trajets forment un angle droit : 3² + 4² = 9 + 16 = 25 = 5².' }, { q: 'Sur une autre carte : 8 lieues, puis 15 lieues à angle droit. Et à vol d\'oiseau ?', answer: 17, hint: '8² + 15² = 64 + 225 = 289, et 289 = 17².' }], again: 'Trois, quatre, cinq ; huit, quinze, dix-sept : deux triangles rectangles à côtés entiers.' });
    L.rod([-0.16, 3.9, 0.9], [-0.5, 3.9, 0.9], 0.02, BOIS2);
    const cloche = L.gadget({ id: 'cloche', x: -0.8, y: 3.2, at: [-0.5, 3.9, 1.0], r: 0.5, name: 'La cloche du bord', verb: 'Piquer', icon: '🔔', dur: 2.2,
      text: "La cloche du bord rythme les quarts : on la pique d'un coup de plus à chaque demi-heure, et un quart dure 4 heures.",
      ask: { q: 'Combien de coups pique-t-on à la fin du quart ?', answer: 8, hint: '4 heures, c\'est 8 demi-heures.' }, sfx: [[880, 0.4, 'sine', 0.07, 0], [880, 0.4, 'sine', 0.07, 0.3], [880, 0.4, 'sine', 0.07, 0.9], [880, 0.4, 'sine', 0.07, 1.2]], again: 'Ding-ding, ding-ding : « Huit coups, la relève ! »' });
    fxMove(L, cloche, [makeCylPart(0, 0, -0.2, 0.1, 0.18, 10, '#ca8a04', '#eab308')], -0.5, 3.9, 0.9, u => M4.RY(0.5 * Math.sin(u * Math.PI * 6) * (1 - u)));
    /* ---------- tonneaux, cordages ---------- */
    L.prop('barrels', 1.9, 4.4); L.prop('barrels', 2.6, -5.6, 1.57); L.cyl(-2.4, 2.2, 0.3, 0.12, '#d6b98c', { top: '#b98a4f', n: 12 });
    /* ---------- cinq doublons ---------- */
    [[-2.3, -1.9], [2.7, -4.2], [-1.2, 5.3], [2.6, 1.9], [-0.3, -3.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'doublon' + i, group: 'doublons', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les doublons' : 'Un doublon', verb: 'Ramasser', icon: '🪙',
        done: 'Cinq doublons de 27 g : 135 g d\'or. Avec les 347 du coffre, le butin compte 352 pièces : 29 chacun, et 4 pour le perroquet.' });
      fxItem(L, q, [makeCylPart(0, 0, 0.03, 0.05, 0.012, 10, '#eab308', '#fde047', { closeBottom: true })]);
    });
    /* ---------- l'équipage ---------- */
    L.cast(-1.6, 3.4, 'Un vieux loup de mer', 'pecheur', "« Trois lieues marines font un peu moins de 17 km : une lieue, c'est à peu près 5,5 km. »");
    L.cast(1.5, 1.8, 'Une mousse', 'marin', "« J'ai briqué un quart du pont ce matin, un tiers cet après-midi : sept douzièmes en tout. Il m'en reste cinq douzièmes ! »");
    L.cast(-0.9, -1.8, 'Un gabier', 'marin', "« La grand-voile est un rectangle de 6 m sur 4 m : 24 m² de toile à recoudre. »");
    L.chase(-1, 0, 'Mousse le chapardeur', { col: '#dc2626', col2: '#f8fafc', boast: 'J\'ai le mal de mer. Sur un bateau à quai.' });
    L.spawn(0, -5.7);
    L.dress({ on: 'tout', gap: 1.8, mix: [['futs', 3, '#92400e', '#78350f'], ['jarre', 2], ['bouee', 1], ['tabouret', 1, '#92400e'], ['ballon', 1, '#1f2937', '#1f2937']], n: 9 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le compas de marine', piece: 'le compas de marine',
    intro: "Bienvenue à bord du bateau pirate ! Un pont de bois, deux mâts, la mer tout autour : pas question de passer par-dessus bord, sauf par la planche. L'origine du repère est au milieu du pont, 1 carreau = 2 m. Le compas de marine du Compas d'Or, qui servait à tracer les routes sur la carte, a disparu de la cabine. Interroge l'équipage, et essaie tout : la vigie, le cabestan, le canon !",
    steps: [
      { lvl: '4e', title: 'Le capitaine', at: [0, -5], who: { id: 'capitainepirate', name: 'Le capitaine', look: 'capitaine', off: [-0.6, 0.3] },
        clue: "Le capitaine t'attend sur la dunette, au point (0 ; −5).",
        hint: "Abscisse 0, ordonnée −5 : à l'arrière du navire.",
        found: "« Mille sabords ! Mon compas a disparu ! Le maître canonnier a vu une ombre. Son abscisse : l'opposé de la racine carrée de 4. Son ordonnée : 2² − 5. »" },
      { lvl: '4e', title: 'Le maître canonnier', at: [-2, -1], who: { id: 'canonnierpirate', name: 'Le maître canonnier', look: 'canonnier', off: [0.5, 0.3] },
        clue: "Le maître canonnier. Son abscisse : l'opposé de √4. Son ordonnée : 2² − 5.",
        hint: "√4 = 2, dont l'opposé est −2. Et 2² − 5 = 4 − 5 = −1. Le point (−2 ; −1).",
        found: "« Une bestiole qui marchait de travers, en claquant des pinces ! Elle a filé vers l'avant. La vigie est descendue de son mât : son abscisse est la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8, divisée par 5 ; son ordonnée, √9. »",
        proof: [['pt', [-2, -1], '(−2 ; −1)']] },
      { lvl: '4e', title: 'La vigie', at: [2, 3], who: { id: 'vigiepirate', name: 'La vigie', look: 'marin', off: [0.4, 0.4] },
        clue: "La vigie. Son abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8, divisée par 5. Son ordonnée : √9.",
        hint: "6² + 8² = 36 + 64 = 100 = 10² : l'hypoténuse mesure 10, et 10 ÷ 5 = 2. √9 = 3. Le point (2 ; 3).",
        found: "« Je l'ai vue d'en haut : elle a pincé la queue du chat du coq, qui a détalé ! Le coq — le cuisinier du bord — est au point (−2 ; −4). »",
        quiz: { q: 'Un triangle a des côtés de 5 cm, 12 cm et 13 cm. Est-il rectangle ?', opts: ['Oui, car 5² + 12² = 13²', 'Oui, car 5 + 12 > 13', 'Non, car 5 + 12 ≠ 13', 'Non, car 5² + 12² ≠ 13²'], ok: 0, why: '25 + 144 = 169, et 13² = 169 : d\'après la réciproque du théorème de Pythagore, le triangle est rectangle.' },
        proof: [['pt', [2, 3], '(2 ; 3)']] },
      { lvl: '4e', title: 'Le chat du coq', at: [-2, -4], who: { id: 'livr', name: 'Le coq', look: 'cuisinier', off: [-0.5, 0.3] },
        deliver: { item: { name: 'le chat du coq', kind: 'cat', col: '#1f2937', col2: '#f8fafc' }, spots: [[1, 5], [0, 5], [1, 3]],
          wrong: p => `« Ce n'est pas Biscuit ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut 10⁰, et son ordonnée 2³ − 3. »` },
        clue: "Le coq est au point (−2 ; −4). L'abscisse de son chat vaut 10⁰ ; son ordonnée, 2³ − 3. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Tout nombre non nul à la puissance 0 vaut 1 : 10⁰ = 1. Et 2³ − 3 = 8 − 3 = 5. Le point (1 ; 5), à la proue.",
        found: "« Biscuit ! » Il était en (1 ; 5), près du mât de misaine. « Il crache vers la pointe du navire… Le voleur : abscisse, 5 − √25 ; ordonnée, √36. »",
        proof: [['pt', [-2, -4], ''], ['pt', [1, 5], 'le bon']] },
      { lvl: '4e', title: 'Le voleur', at: [0, 6], who: { id: 'crabehypotenuse', ...THIEF('Le Crabe Hypoténuse', '#dc2626', '#fca5a5'), off: [0.4, -0.4] },
        clue: "Le voleur. Son abscisse : 5 − √25. Son ordonnée : √36.",
        hint: "√25 = 5, donc 5 − 5 = 0. Et √36 = 6. Le point (0 ; 6), tout à l'avant.",
        found: "Le Crabe Hypoténuse, le compas entre les pinces ! « Clac, clac… Je marche toujours de côté : je voulais mesurer la diagonale, pour changer. Tiens, ton compas. »",
        proof: [['pt', [0, 6], '(0 ; 6)']] }
    ]
  }
};
