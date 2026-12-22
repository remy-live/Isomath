/* Le sanctuaire du Totem — la quête façon Indiana Jones : au fond du temple perdu, six épreuves gardent le Totem des nombres.
   Un parcours en spirale, vu sans plafond : le sol piégé (multiples de 3 : la bonne dalle s'illumine, la mauvaise se brise), le couloir des flèches (le rythme des salves),
   la boule de pierre (elle remplit le couloir : un seul abri, le renfoncement), les engrenages qui lèvent la grille (rapport des nombres de dents),
   la balance des idoles (une équation ouvre la porte de pierre), le cadran du coffre (angles, sens direct et sens indirect).
   Ici, on ne se repère pas avec des coordonnées : ni axes ni quadrillage ; chaque étape se valide en arrivant sur sa rune dorée (autoSteps).
   Touché par un piège (game/hazards.js), on repart du dernier point de reprise. Lieu « mini » : ni passants, ni services, ni livraison. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { fireworks } from '../game/investigation.js';
import { W } from '../game/world.js';
import { makeBoxPart, makeCylPart, makeDomePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

/* les salles : [x0, y0, x1, y1, couleur du sol] — on ne marche que dedans */
const SALLES = [[0, 0, 4.5, 6, '#b9a98a'], [4.5, 0.5, 10.5, 5.5, '#14110d'], [10.5, 0, 16, 6, '#b9a98a'], [13, 6, 15, 12, '#a8977a'], [12, 12, 16, 16, '#b9a98a'],
  [3, 13, 12, 15, '#9c8c70'], [7, 15, 8.4, 15.9, '#b9a98a'], [3, 11.5, 4.5, 13, '#b9a98a'], [0.5, 6.5, 6, 11.5, '#c2b28f'], [6, 6.5, 12.5, 12.5, '#c9b57f']];
/* les murs : [x0, y0, x1, y1] ; les trous entre deux morceaux sont les passages */
const MURS = [[0, 0, 16, 0], [0, 0, 0, 6], [16, 0, 16, 6], [0, 6, 13, 6], [15, 6, 16, 6], [4.5, 0, 4.5, 0.5], [4.5, 5.5, 4.5, 6], [10.5, 0, 10.5, 0.5], [10.5, 5.5, 10.5, 6], [4.5, 0.5, 10.5, 0.5], [4.5, 5.5, 10.5, 5.5],
  [13, 6, 13, 12], [15, 6, 15, 12], [12, 12, 13, 12], [15, 12, 16, 12], [16, 12, 16, 16], [12, 16, 16, 16], [12, 12, 12, 13], [12, 15, 12, 16],
  [3, 15, 7, 15], [8.4, 15, 12, 15], [7, 15, 7, 15.9], [8.4, 15, 8.4, 15.9], [7, 15.9, 8.4, 15.9], [4.5, 13, 12, 13], [3, 11.5, 3, 13], [4.5, 11.5, 4.5, 13], [1.3, 13, 3, 13], [1.3, 15, 3, 15], [1.3, 13, 1.3, 15],
  [0.5, 11.5, 3, 11.5], [4.5, 11.5, 6, 11.5], [0.5, 6.5, 0.5, 11.5], [0.5, 6.5, 12.5, 6.5], [6, 6.5, 6, 8.4], [6, 9.6, 6, 11.5], [6, 12.5, 12.5, 12.5], [12.5, 6.5, 12.5, 12.5], [6, 11.5, 6, 12.5]];
/* le dallage : les nombres rangée par rangée, ordonnée 5 d'abord, abscisses de 5 à 10. Un seul chemin de multiples de 3 le traverse. */
const DALLAGE = [[16, 25, 44, 35, 52, 13], [22, 9, 33, 21, 32, 41], [14, 45, 28, 48, 37, 20], [27, 12, 23, 15, 43, 31], [19, 34, 26, 39, 6, 54]];
const MUR = { h: 0.6, t: 0.2, col: '#a8977a', top: '#8f8168' }, PIERRE = '#78716c', OR = '#facc15';
const RUNES = [[12, 3], [14, 14], [4, 12], [7, 9]];   /* les runes dorées où chaque épreuve se termine */

/* une roue dentée posée à plat : rayon, nombre de dents (le pas des dents est le même pour toutes : rayon ÷ dents constant) */
const gear = (r, n, col, top) => [makeCylPart(0, 0, 0.01, r, 0.06, Math.max(12, n), col, top), makeCylPart(0, 0, 0.07, r * 0.25, 0.03, 8, '#44403c', '#57534e'),
  ...Array.from({ length: n }, (_, k) => { const a = k / n * TAU; return makeRotZBox(Math.cos(a) * (r + 0.035), Math.sin(a) * (r + 0.035), 0.01, 0.09, 0.07, 0.06, a, col, top); })];

export default {
  id: 'totem', mini: true,
  label: 'Le sanctuaire du Totem', icon: '🗿', meta: 'six épreuves • ici, pas de coordonnées : suis les runes dorées', yaw: 0.7, pitch: 0.9, showGrid: false, showAxes: false,
  build() {
    const { C, L } = makeLieu('totem', { half: 8, origin: 'coin', salle: true, bg: '#12140f', seed: 353, walkers: 0, coords: false, autoSteps: true,
      shape: (x, y) => SALLES.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1) });
    const X = L.X, Y = L.Y, etat = { balance: false, totem: false };
    for (const [x0, y0, x1, y1, col] of SALLES) L.rect(x0, y0, x1, y1, col);
    for (const [x0, y0, x1, y1] of MURS) L.wall(x0, y0, x1, y1, MUR);
    for (const [x, y] of RUNES) { L.disc(x, y, 0.3, '#e7c86a', 20); L.ring(x, y, 0.36, 0.43, '#a16207', 24); L.glow(x, y, 0.1, 0.7, '255,210,90', () => 0.5 + 0.2 * Math.sin(W.time * 2 + x)); }
    L.poi("L'entrée", 2, 3, 0.8, "L'entrée du sanctuaire : une salle nue, une stèle, deux torches."); L.poi('Le sol piégé', 7.5, 3, 0.6, 'Le sol piégé : trente dalles numérotées au-dessus d\'une fosse.');
    L.poi('Le couloir des flèches', 14, 9, 0.8, 'Le couloir des flèches : quatre rangées de trous dans les murs.'); L.poi('Le couloir de la boule', 9.5, 14, 1.2, 'Le grand couloir : une boule de pierre attend sur sa corniche.');
    /* ---------- épreuve 1 : le sol piégé (seuls les multiples de 3 tiennent) ---------- */
    L.trapFloor({ cells: DALLAGE.flatMap((row, j) => row.map((n, i) => [5 + i, 5 - j, n])), ok: n => n % 3 === 0,
      msg: n => `La dalle ${n} se brise sous ton pied ! ${n} n'est pas un multiple de 3 : la somme de ses chiffres, ${String(n).split('').join(' + ')} = ${String(n).split('').reduce((a, c) => a + Number(c), 0)}, ne l'est pas non plus.` });
    L.checkpoint(2, 3, 1.2); L.checkpoint(12, 3, 1.3);
    /* ---------- épreuve 2 : le couloir des flèches (quatre rangées, décalées dans le temps) ---------- */
    [[7.2, 0], [8.6, 1.3], [10.0, 0.65], [11.3, 1.95]].forEach(([y, phase], k) => L.arrows(k % 2 ? 15 : 13, y, k % 2 ? 13 : 15, { period: 2.6, phase }));
    L.checkpoint(14, 14, 1.3);
    /* ---------- épreuve 3 : la boule de pierre remplit le couloir ; un seul abri, le renfoncement ; elle finit dans la fosse du bout ---------- */
    L.box(11.3, 14, 1.2, 1.9, 0.1, '#8f8168', { z: 1.6, top: '#a8977a', ghost: true }); for (const y of [13.12, 14.88]) L.box(11.3, y, 0.2, 0.2, 1.6, '#8f8168', { ghost: true });
    L.rect(1.3, 13, 3, 15, '#0c0a09'); L.poi('Le renfoncement', 7.7, 15.5, 0.7, 'Un renfoncement dans le mur du couloir : juste la place de se plaquer.');
    const boule = L.boulder({ from: [11.3, 14], to: [3.0, 14], r: 0.95, band: 1.0, speed: 2.6, perch: 1.72, zone: [4, 13, 10.2, 15], safe: [7.7, 15.45] });
    /* ---------- épreuve 4 : les engrenages lèvent la grille du passage (quand la boule est tombée dans la fosse) ---------- */
    const GX = 5.9, GY = 14.1, PETITE = [GX - 0.87, GY];   /* la grande roue (24 dents) et la petite (8 dents), qui s'engrènent */
    const grille = L.gate(3.75, 12.92, 1.5, 0.3);
    L.anim([...[-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].map(d => makeBoxPart(d - 0.025, -0.025, 0, 0.05, 0.05, 0.52, '#44403c', '#292524')), makeBoxPart(-0.66, -0.03, 0.26, 1.32, 0.06, 0.05, '#44403c', '#292524')], () => M4.T(X(3.75), Y(12.92), grille.open ? 0.5 * Math.min(1, (W.time - grille.t0) / 2.4) : 0));
    L.line(GX - 0.87, GY - 0.3, 3.9, 13.1, '#57534e', 0.04);
    const rouages = L.gadget({ id: 'engrenages', x: PETITE[0], y: GY - 0.62, at: [GX - 0.4, GY, 0.8], r: 0.55, name: 'Les engrenages de la grille', verb: 'Tourner la manivelle de', icon: '⚙️', dur: 5, gate: grille,
      lock: () => (boule.done() ? null : 'Pas maintenant : la boule arrive ! File te mettre à l\'abri dans le renfoncement.'),
      text: "Deux roues dentées scellées dans le sol : une petite de 8 dents, avec une manivelle, et une grande de 24 dents, reliée par une chaîne à la grille du passage. Quand la petite roue tourne, ses dents poussent celles de la grande, une par une.",
      ask: [{ q: 'La petite roue fait 1 tour : elle pousse 8 dents. Combien de tours de la petite roue faut-il pour que la grande (24 dents) fasse 1 tour complet ?', answer: 3, hint: 'Combien de fois 8 dents dans 24 dents ?' },
        { q: 'La grille est levée quand la grande roue a fait 2 tours complets. Combien de tours de manivelle faut-il donner ?', answer: 6, hint: '3 tours de manivelle pour 1 tour de la grande roue : il en faut le double.' }],
      sfx: [[220, 0.1, 'square', 0.04, 0], [220, 0.1, 'square', 0.04, 0.8], [220, 0.1, 'square', 0.04, 1.6], [220, 0.1, 'square', 0.04, 2.4], [220, 0.1, 'square', 0.04, 3.2], [220, 0.1, 'square', 0.04, 4.0]],
      again: 'Six tours de manivelle, deux tours de grande roue : la grille est levée.' });
    fxMove(L, rouages, gear(0.6, 24, '#a8a29e', '#d6d3d1'), GX, GY, 0, u => M4.RZ(-u * 2 * TAU + TAU / 48));
    fxMove(L, rouages, [...gear(0.2, 8, '#b45309', '#f59e0b'), makeRodPart([0, 0, 0.1], [0.16, 0, 0.1], 0.016, '#44403c'), makeCylPart(0.16, 0, 0.1, 0.022, 0.1, 6, '#dc2626', '#dc2626')], PETITE[0], PETITE[1], 0, u => M4.RZ(u * 6 * TAU));
    L.checkpoint(3.75, 12.2, 0.6);
    /* ---------- épreuve 5 : la balance des idoles ; résoudre son équation fait descendre la porte de pierre ---------- */
    const porte = L.gate(6, 9, 1.2, 0.36, Math.PI / 2);
    L.anim([makeBoxPart(-0.56, -0.08, 0, 1.12, 0.16, 0.54, PIERRE, '#57534e'), makeBoxPart(-0.2, -0.1, 0.2, 0.4, 0.2, 0.2, OR, '#eab308')], () => M4.mul(M4.T(X(6), Y(9), porte.open ? -0.53 * Math.min(1, (W.time - porte.t0) / 1.6) : 0), M4.RZ(Math.PI / 2)));
    const BX = 3.2, BY = 9.6;   /* le pied de la balance */
    L.box(BX, BY, 0.5, 0.5, 0.12, '#8f8168', { top: '#a8977a' }); L.cyl(BX, BY, 0.05, 0.85, OR, { z: 0.12, ghost: true }); L.box(BX, BY, 2.0, 0.07, 0.06, OR, { z: 0.95, ghost: true });
    for (const s of [-1, 1]) { for (const d of [-0.2, 0.2]) L.rod([BX + s * 0.95, BY, 0.97], [BX + s * 0.95 + d, BY, 0.5], 0.008, '#a16207'); L.cyl(BX + s * 0.95, BY, 0.42, 0.04, OR, { z: 0.46, ghost: true, n: 16 }); }
    for (let k = 0; k < 3; k++) { L.box(BX - 1.17 + k * 0.2, BY + 0.08, 0.13, 0.13, 0.2, '#d97706', { z: 0.5, ghost: true }); L.dome(BX - 1.17 + k * 0.2, BY + 0.08, 0.065, 0.08, '#f59e0b', { z: 0.7, ghost: true }); }
    L.box(BX - 0.86, BY - 0.2, 0.16, 0.16, 0.12, '#475569', { z: 0.5, top: '#64748b', ghost: true }); L.box(BX + 0.95, BY, 0.44, 0.44, 0.3, '#475569', { z: 0.5, top: '#64748b', ghost: true });
    L.poi('3 idoles + 2 kg', BX - 0.95, BY, 1.05, 'Le plateau de gauche : trois idoles identiques et un petit poids de 2 kg.'); L.poi('17 kg', BX + 0.95, BY, 1.05, 'Le plateau de droite : un seul gros bloc, 17 kg.');
    L.gadget({ id: 'balance', x: BX, y: BY - 0.85, at: [BX, BY, 1.6], r: 0.6, name: 'La balance des idoles', verb: 'Résoudre', icon: '⚖️', dur: 2, gate: porte,
      text: "Une grande balance dorée, parfaitement en équilibre. Sur le plateau de gauche : 3 idoles identiques et un poids de 2 kg. Sur le plateau de droite : un bloc de 17 kg. Sur le socle : « Trois fois mon poids et deux font dix-sept. Dis combien pèse une idole, et la porte de pierre s'ouvrira. »",
      ask: [{ q: 'On retire 2 kg de chaque plateau : la balance reste en équilibre. Combien de kilogrammes reste-t-il sur le plateau de droite ?', answer: 15, hint: '17 kg, moins les 2 kg que l\'on retire.' },
        { q: 'À gauche, il ne reste que les 3 idoles : elles pèsent donc 15 kg ensemble. Combien pèse une idole, en kilogrammes ?', answer: 5, hint: 'Partage 15 kg en 3 parts égales.' }],
      fire: () => { etat.balance = true; }, again: '3 × 5 + 2 = 17 : la balance est juste, et la porte de pierre est ouverte.' });
    /* ---------- épreuve 6 : le coffre du Totem et son cadran d'angles ; l'ouvrir libère la sortie secrète ---------- */
    const CX = 9.25, CY = 9.3, SUITE = [70, -30, 80], FIN = 120;   /* le cadran ; les rotations (positif : sens direct) ; la graduation d'arrivée */
    L.disc(CX, CY, 0.98, '#d9c9a0', 36); L.ring(CX, CY, 0.86, 0.96, '#a16207', 36);
    for (let k = 0; k < 36; k++) { const a = k / 36 * TAU, r0 = k % 3 ? 0.78 : 0.66; L.line(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0, CX + Math.cos(a) * 0.85, CY + Math.sin(a) * 0.85, '#78350f', k % 3 ? 0.02 : 0.04); }
    for (const deg of [0, 90, 180, 270]) C.floorText.push({ x: X(CX + Math.cos(deg * TAU / 360) * 1.28), y: Y(CY + Math.sin(deg * TAU / 360) * 1.28), txt: String(deg), col: '#78350f' });
    const sortie = L.gate(11.4, 7.45, 2.0, 1.7);
    L.anim([makeBoxPart(-1.0, -0.09, 0, 2.0, 0.18, 0.5, PIERRE, '#57534e'), makeBoxPart(-1.09, -1.7, 0, 0.18, 1.7, 0.5, PIERRE, '#57534e')], () => M4.T(X(11.4), Y(8.3), sortie.open ? -0.49 * Math.min(1, (W.time - sortie.t0) / 2) : 0));
    L.box(CX, CY + 2.0, 1.0, 0.62, 0.42, '#5b3a1e', { top: '#7c4a21' }); for (const d of [-0.36, 0.36]) L.box(CX + d, CY + 2.0, 0.08, 0.66, 0.44, OR, { ghost: true });
    const coffre = L.gadget({ id: 'totem', x: CX, y: CY - 1.25, at: [CX, CY, 1.0], r: 0.6, name: 'Le coffre du Totem', verb: 'Tourner le cadran du', icon: '🗿', dur: 7, bonus: 5, gate: sortie,
      text: "Le coffre du Totem des nombres ! Devant lui, dans le sol, un grand cadran gradué en degrés et une flèche de pierre, posée sur 0. Une inscription : « Le sens direct est le sens inverse des aiguilles d'une montre. Le sens indirect est celui des aiguilles d'une montre. Amène la flèche où il faut, et le coffre s'ouvrira. »",
      ask: [{ q: 'La flèche est sur 0. Tourne-la de 70° dans le sens direct, puis de 30° dans le sens indirect. Sur quelle graduation est-elle ?', answer: 40, hint: 'Sens direct : la graduation augmente. Sens indirect : elle diminue. 70 − 30.' },
        { q: 'Depuis la graduation 40, tourne encore de 80° dans le sens direct. Sur quelle graduation la flèche s\'arrête-t-elle ?', answer: FIN, hint: 'Sens direct : on ajoute. 40 + 80.' }],
      fire: () => { if (!etat.totem) { etat.totem = true; fireworks(); } }, sfx: [[330, 0.2, 'sine', 0.06, 0.3], [392, 0.2, 'sine', 0.06, 2.3], [523, 0.5, 'sine', 0.07, 4.3]],
      again: '70° dans le sens direct, 30° dans le sens indirect, 80° dans le sens direct : la flèche est sur 120, et le Totem est à toi.' });
    const cadran = () => {   /* la flèche : chaque rotation l'une après l'autre pendant l'ouverture, puis elle reste sur la graduation d'arrivée */
      if (coffre.t < 0) return etat.totem ? FIN : 0;
      let a = 0, u = Math.min(1, coffre.t / 6) * SUITE.length; for (const d of SUITE) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a;
    };
    L.anim([makeRodPart([-0.12, 0, 0.07], [0.7, 0, 0.07], 0.03, '#44403c'), makeRodPart([0.62, 0, 0.07], [0.8, 0, 0.07], 0.055, OR), makeCylPart(0, 0, 0.01, 0.1, 0.1, 10, '#57534e', OR)], () => M4.mul(M4.T(X(CX), Y(CY), 0), M4.RZ(cadran() * TAU / 360)));
    L.anim([makeBoxPart(-0.5, -0.62, 0, 1.0, 0.62, 0.07, '#5b3a1e', '#7c4a21', { includeBottom: true }), makeBoxPart(-0.1, -0.64, 0.01, 0.2, 0.04, 0.05, OR, OR)], () => {   /* le couvercle : sa charnière est au fond ; il se lève quand la flèche arrive */
      const k = !etat.totem ? 0 : coffre.t < 0 ? 1 : Math.min(1, Math.max(0, coffre.t - 5.6)); return M4.mul(M4.T(X(CX), Y(CY + 2.31), 0.42), M4.RX(-1.35 * k));
    });
    ['#dc2626', OR, '#16a34a', '#2563eb'].forEach((col, k) => L.anim([makeBoxPart(-0.13, -0.13, 0, 0.26, 0.26, 0.22, col, '#78350f'), makeBoxPart(-0.08, -0.14, 0.09, 0.05, 0.012, 0.06, '#f8fafc', '#f8fafc'), makeBoxPart(0.03, -0.14, 0.09, 0.05, 0.012, 0.06, '#f8fafc', '#f8fafc')], t => {
      if (!etat.totem) return M4.S(0);
      const up = coffre.t < 0 ? 1 : Math.min(1, Math.max(0, (coffre.t - 6) / 1));   /* il sort du coffre à la fin de l'ouverture, puis flotte en tournant */
      return M4.mul(M4.T(X(CX), Y(CY + 2.0), 0.1 + up * 0.5 + k * 0.22 + 0.03 * Math.sin(t * 2)), M4.RZ(t * 0.6));
    }));
    L.glow(CX, CY + 2.0, 1.0, 1.6, '255,215,90', () => (etat.totem ? 1 : 0));
    fxSpray(L, coffre, CX, CY + 2.0, 0.5, 16, [OR, '#fde047', '#fef3c7'], 0.9, 0.8, { rate: 1.2, size: 0.04 });
    L.poi('Le cadran du coffre', CX, CY, 0.5, 'Un cadran gradué en degrés. Le sens direct est le sens inverse des aiguilles d\'une montre.');
    L.passage(11.9, 7.0, 'La sortie secrète', 'temple');
    /* ---------- ce qu'on actionne ou qu'on regarde en chemin ---------- */
    L.box(1.0, 4.9, 0.5, 0.2, 0.6, PIERRE, { top: '#a8a29e' });
    L.gadget({ id: 'stele', x: 1.0, y: 4.3, at: [1.0, 4.9, 1.0], r: 0.5, name: 'La stèle du sanctuaire', verb: 'Lire', icon: '📜', dur: 0.5,
      text: "« Voyageur, six épreuves gardent le Totem des nombres. Le sol ne porte que les multiples de 3. Les flèches partent en cadence. La boule remplit le couloir : un seul abri. Les roues dentées comptent leurs tours. La balance veut le poids d'une idole. Et le cadran tourne dans les deux sens. »" });
    const torches = L.gadget({ id: 'torches', x: 3.6, y: 0.9, at: [4.0, 0.5, 1.0], r: 0.55, name: 'Les torches', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: 'Six torches jalonnent le sanctuaire. Chacune brûle 40 minutes ; on les allume toutes en même temps.',
      ask: { q: 'Au bout de combien de minutes fera-t-il noir ?', answer: 40, hint: 'Elles brûlent toutes en même temps : pas plus longtemps qu\'une seule.' }, again: 'Les six torches s\'allument ou s\'éteignent ensemble.' });
    for (const [x, y] of [[4.0, 0.5], [0.5, 5.5], [11, 5.5], [15.5, 0.5], [15.5, 15.5], [1, 11]]) { L.cyl(x, y, 0.06, 0.6, '#57534e'); fxFlames(L, torches, x, y, 0.62, 3, 0.03, 0.24); }
    L.put([makeBoxPart(-0.3, -0.05, 0, 0.6, 0.1, 0.05, '#e7e5e4', '#f5f5f4'), makeDomePart(0.36, 0, 0, 0.08, 0.08, 0.09, 6, 3, '#f5f5f4', { closeBottom: true }), makeBoxPart(-0.1, -0.2, 0, 0.05, 0.4, 0.04, '#e7e5e4', '#f5f5f4')], 12.2, 0.9, 0.6);
    L.look(12.2, 1.4, 0.5, 'Un squelette', "Le squelette d'un explorateur malchanceux, près de son carnet. Dernière ligne : « J'ai compté 206 os dans mon corps. Il m'en reste 206, c'est toujours ça. »",
      { q: 'Un humain a 206 os, dont 27 dans chaque main. Combien d\'os y a-t-il hors des deux mains ?', answer: 152, hint: 'Les deux mains : 2 × 27 = 54 os. Enlève-les de 206.' });
    /* cinq idoles d'or à ramasser, dans les endroits les plus risqués (dont le fond du renfoncement) */
    [[14, 7.9], [14, 9.3], [14, 10.65], [7.7, 15.55], [1.2, 7.3]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'idole' + i, group: 'idoles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? "Les idoles d'or" : "Une idole d'or", verb: 'Ramasser', icon: '🏺',
        done: "Les cinq idoles d'or ! Chacune pèse 5 kg : tu portes 25 kg de trésor… et tu cours quand même." });
      fxItem(L, q, [makeBoxPart(-0.05, -0.05, 0, 0.1, 0.1, 0.13, '#d97706', '#f59e0b'), makeDomePart(0, 0, 0.13, 0.05, 0.05, 0.06, 6, 3, OR, { closeBottom: true })]);
    });
    L.cast(3.4, 4.6, 'Un explorateur prudent', 'archeologue', "« Je n'ose pas traverser. Retiens ceci : un nombre est multiple de 3 quand la somme de ses chiffres est un multiple de 3. 45 → 4 + 5 = 9 : celui-là tient ! »");
    L.cast(13.2, 14.6, 'Une aventurière', 'exploratrice', "« Écoute bien. La boule remplit tout le couloir : inutile de courir jusqu'au bout, il est fermé par une grille. Un seul abri : le renfoncement, à mi-chemin. Ensuite, les roues dentées : quand la petite (8 dents) fait un tour, la grande (24 dents) n'en fait qu'un tiers. »");
    L.passage(0.7, 1.2, 'Le temple perdu', 'temple');
    L.spawn(1.6, 2.2, 0.4);
    return C;
  },
  quest: {
    title: 'Le Totem des nombres', piece: 'la charnière dorée',
    intro: "Derrière la statue du jaguar, un passage secret : le sanctuaire du Totem des nombres ! Six épreuves le gardent, parfois de calcul, parfois de réflexes. Ici, pas de coordonnées : avance d'épreuve en épreuve, jusqu'à la rune dorée qui termine chacune. Un piège qui te prend ne t'arrête pas : tu repars du dernier point de reprise.",
    steps: [
      { lvl: '6e', title: 'Le seuil du sanctuaire', at: [2, 3], who: { id: 'gardientotem', name: 'Le vieux gardien', look: 'chaman', off: [-0.6, 0.45] },
        clue: "Le vieux gardien du sanctuaire t'attend juste devant toi, près de la stèle.",
        hint: "Avance de quelques pas dans la salle d'entrée : il est à côté de la stèle.",
        found: "« Six épreuves gardent le Totem. La première est devant toi : un dallage au-dessus d'une fosse. Ne pose le pied que sur les multiples de 3 : une bonne dalle s'illumine, une mauvaise se brise ! »" },
      { lvl: '6e', title: 'Le sol piégé', at: RUNES[0],
        clue: "Traverse le dallage au-dessus de la fosse : seules les dalles dont le nombre est un multiple de 3 tiennent. Une bonne dalle s'illumine sous ton pied. Rejoins la rune dorée, de l'autre côté.",
        hint: "Un nombre est multiple de 3 quand la somme de ses chiffres est un multiple de 3 : 27 → 2 + 7 = 9, oui ; 25 → 2 + 5 = 7, non. Avance d'une dalle à la fois, sans couper les coins.",
        found: "Traversé ! Onze dalles, onze multiples de 3, de 27 jusqu'à 54. Devant toi, un couloir dont les murs sont percés de trous…",
        quiz: { q: 'Lequel de ces nombres est un multiple de 3 ?', opts: ['51', '52', '53', '55'], ok: 0, why: '5 + 1 = 6, un multiple de 3 : 51 = 3 × 17.' } },
      { lvl: '6e', title: 'Le couloir des flèches', at: RUNES[1],
        clue: "Quatre rangées de flèches barrent le couloir. Chacune tire toutes les 2,6 secondes : le trou rougeoie, puis la salve part. Passe juste après une salve, rangée après rangée, jusqu'à la rune dorée de la salle suivante.",
        hint: "Entre deux rangées, tu es à l'abri : arrête-toi, regarde la rangée suivante faire un cycle complet, et passe dès que la salve est finie.",
        found: "Pas une égratignure ! Quatre rangées, quatre fois le bon moment. Le grand couloir s'ouvre devant toi, et là-haut, sur sa corniche, une boule de pierre.",
        quiz: { q: 'Une rangée tire une salve toutes les 2,6 secondes. Combien de salves tire-t-elle en 26 secondes ?', opts: ['10', '26', '100', '6'], ok: 0, why: '26 ÷ 2,6 = 10 : dix salves.' } },
      { lvl: '5e', title: 'La boule et les engrenages', at: RUNES[2],
        clue: "Dans le grand couloir, la boule tombe derrière toi et remplit tout le passage. Cours (touche Maj, ou un clic loin devant) te plaquer dans le renfoncement du mur, à mi-chemin, et laisse-la passer : elle finit dans la fosse. Tourne ensuite la manivelle des engrenages pour lever la grille, et rejoins la rune dorée.",
        hint: "Le renfoncement est du côté opposé à la salle du Totem, au milieu du couloir. Pour les engrenages : la petite roue a 8 dents, la grande 24 ; il faut 3 tours de petite roue pour 1 tour de grande.",
        found: "La boule a disparu dans la fosse, la grille est levée : 6 tours de manivelle pour 2 tours de grande roue. Devant toi, une balance dorée… et une porte de pierre.",
        quiz: { q: 'Une roue de 10 dents entraîne une roue de 40 dents. Quand la petite fait 8 tours, combien de tours fait la grande ?', opts: ['2', '4', '32', '80'], ok: 0, why: '8 tours de 10 dents : 80 dents passent. 80 ÷ 40 = 2 tours de la grande roue.' } },
      { lvl: '5e', title: 'La balance des idoles', at: RUNES[3],
        clue: "Une porte de pierre ferme la salle du Totem. Elle descend quand on donne à la balance le poids d'une idole : 3 idoles et 2 kg d'un côté, 17 kg de l'autre. Résous l'énigme de la balance, puis franchis la porte jusqu'à la rune dorée.",
        hint: "Retire 2 kg de chaque côté : il reste 3 idoles pour 15 kg. Partage en 3.",
        found: "La porte de pierre est descendue : 3 idoles + 2 kg = 17 kg, donc 3 idoles = 15 kg, et une idole pèse 5 kg. Le coffre du Totem est là, devant son grand cadran !" },
      { lvl: '5e', title: 'Le coffre du Totem', at: [11.6, 7.2], who: { id: 'chattotem', ...THIEF('Le Chat des Ruines', '#78716c', '#44403c'), off: [-0.5, 0.45] },
        clue: "Ouvre le coffre du Totem : amène la flèche du cadran sur la bonne graduation (sens direct : sens inverse des aiguilles d'une montre ; sens indirect : sens des aiguilles). Une porte secrète s'ouvrira alors dans un angle de la salle : c'est la sortie.",
        hint: "Sens direct : la graduation augmente. Sens indirect : elle diminue. 70 − 30 = 40, puis 40 + 80 = 120.",
        found: "Le Totem des nombres est à toi ! Le Chat des Ruines, qui te suivait depuis le temple, en lâche de dépit la charnière dorée du Compas d'Or. La porte secrète s'ouvre sur le temple perdu." }
    ]
  }
};
