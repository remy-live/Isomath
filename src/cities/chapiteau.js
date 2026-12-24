/* Sous le chapiteau — l'intérieur du Grand Chapiteau, une salle ronde vue sans sa toile : la piste au centre, les gradins de part et d'autre,
   quatre mâts, le fil du funambule, l'estrade de l'orchestre près de l'entrée, le rideau des coulisses au fond.
   Repère : l'origine O est le centre de la piste ; 1 carreau = 2 m ; la piste est le cercle de centre O et de rayon 3 carreaux.
   Dix manipulations : fil de fer, trampoline, projecteurs, grosse caisse, micro, cerceau de feu, boule d'équilibre, rideau (ouvre les coulisses),
   malle du magicien, nez rouges à ramasser. Thèmes (5e) : cercle (rayon, diamètre, points diamétralement opposés), relatifs, milieu. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const R_SALLE = 6.5, R_PISTE = 3, MAT = 2.75, FIL_Z = 1.5;
const deg = d => d * Math.PI / 180;

export default {
  id: 'chapiteau',
  label: 'Sous le chapiteau', icon: '🤹', meta: '1 carreau = 2 m • origine au centre de la piste', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('chapiteau', { dust: '#e8d5a6', crowd: ['kid', 'plain', 'acrobate', 'kid', 'elder', 'musicien'], half: 7, salle: true, bg: '#1a1420', seed: 311, walkers: 6, shape: (x, y) => x * x + y * y < R_SALLE * R_SALLE });
    const X = L.X, Y = L.Y;
    /* ---------- le sol : tapis rouge, allée de sciure autour de la piste, la piste et sa banquette rouge et blanche ---------- */
    L.disc(0, 0, R_SALLE, '#7a1f2b', 56); L.disc(0, 0, 4.45, '#c9a36a', 48); L.disc(0, 0, R_PISTE, '#ecd9a6', 48); L.path([[0, -5.4], [0, -4.3]], 1.9, '#c9a36a');
    L.arcBlock(0, 0, R_PISTE - 0.07, R_PISTE + 0.07, 0, TAU, 24, 0.06, null, { cols: ['#f8fafc', '#dc2626'], ghost: true });
    L.poi('La piste', 0, 0, 0.5, "La piste : un cercle de centre O, l'origine du repère, et de rayon 3 carreaux. Sa banquette est rouge et blanche.");
    /* ---------- la toile (un mur rond, ouvert à l'entrée) et les gradins des deux côtés ---------- */
    L.arcWall(0, 0, R_SALLE, deg(-78), deg(258), { h: 0.5, col: '#b91c1c', top: '#fef3c7' });
    for (const [a0, a1] of [[-65, 65], [115, 245]]) [[4.85, 0.5, 0.2], [5.35, 0.5, 0.38], [5.95, 0.7, 0.56]].forEach(([r, dp, hg], tier) => {
      const n = 13;
      L.arcBlock(0, 0, r - dp / 2, r + dp / 2, deg(a0), deg(a1), n, hg, tier % 2 ? '#1e3a8a' : '#1d4ed8', { top: '#3b82f6' });
      for (let i = 0; i < n; i++) {
        const a = deg(a0 + (a1 - a0) * (i + 0.5) / n);
        if ((i + tier) % 2 === 0) {   /* un spectateur sur deux places : un buste et une tête */
          const col = ['#f87171', '#facc15', '#4ade80', '#f8fafc', '#c084fc'][(i * 3 + tier) % 5], sx = Math.cos(a) * r, sy = Math.sin(a) * r;
          C.parts.push(makeBoxPart(X(sx) - 0.06, Y(sy) - 0.06, hg, 0.12, 0.12, 0.15, col, col), makeDomePart(X(sx), Y(sy), hg + 0.15, 0.055, 0.055, 0.07, 6, 3, '#f3d2b3'));
        }
      }
    });
    L.poi('Les gradins', 5.3, 0, 0.9, 'Les gradins : trois rangées de bancs bleus de chaque côté de la piste.'); L.poi("L'estrade de l'orchestre", -1.6, -5.25, 0.6, "L'estrade de l'orchestre, près de l'entrée : la grosse caisse y attend son batteur.");
    L.poi('Le rideau des coulisses', 0, 4.6, 0.9, 'Le rideau rouge des coulisses, au fond de la salle.');
    L.look(4.3, 0, 0.5, 'Les gradins', 'Les gradins : de chaque côté de la piste, 3 rangées de bancs bleus, de plus en plus hautes. Chaque rangée a 40 places.',
      { q: 'Combien de places assises y a-t-il en tout sous le chapiteau ?', answer: 240, hint: '2 côtés, 3 rangées par côté, 40 places par rangée.' });
    /* ---------- les quatre mâts, le fil du funambule tendu entre les deux du fond ---------- */
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { L.cyl(sx * MAT, sy * MAT, 0.07, 2.7, '#dc2626', { top: '#facc15' }); }
    L.look(MAT, -MAT + 0.5, 0.45, 'Un mât', 'Un des quatre mâts du chapiteau. Ils sont aux quatre coins d\'un carré dont le centre est le centre de la piste.');
    L.rod([-MAT, MAT, FIL_Z], [MAT, MAT, FIL_Z], 0.008, '#e5e7eb');
    for (const s of [-1, 1]) { C.parts.push(makeBoxPart(X(s * MAT) - 0.16, Y(MAT) - 0.16, FIL_Z - 0.03, 0.32, 0.32, 0.03, '#92400e', '#b45309', { includeBottom: true })); for (let k = 1; k < 8; k++) L.rod([s * (MAT + 0.1), MAT - 0.08, k * 0.18], [s * (MAT + 0.1), MAT + 0.08, k * 0.18], 0.008, '#92400e'); }
    const filAt = u => {   /* le funambule : au pied du mât, il grimpe, traverse le fil pas à pas, redescend de l'autre côté */
      const A = [-3.3, 2.2], B = [3.3, 2.2], wob = Math.sin(u * 60) * 0.03;
      if (u < 0.1) { const k = u / 0.1; return [A[0] + (-MAT - 0.1 - A[0]) * k, A[1] + (MAT - A[1]) * k, 0, 1.2]; }
      if (u < 0.25) return [-MAT - 0.1, MAT, (u - 0.1) / 0.15 * FIL_Z, 0];
      if (u < 0.75) { const k = (u - 0.25) / 0.5; return [-MAT + 2 * MAT * k, MAT + wob, FIL_Z, 0]; }
      if (u < 0.9) return [MAT + 0.1, MAT, (1 - (u - 0.75) / 0.15) * FIL_Z, Math.PI];
      const k = (u - 0.9) / 0.1; return [MAT + 0.1 + (B[0] - MAT - 0.1) * k, MAT + (B[1] - MAT) * k, 0, -1.2];
    };
    L.gadget({ id: 'fil', x: -3.3, y: 2.2, at: [0, MAT, FIL_Z + 0.75], name: 'Le fil du funambule', verb: 'Traverser', icon: '🤸', dur: 10,
      text: "Le fil du funambule, tendu entre deux mâts. D'un mât à l'autre, il mesure 11 m. Sur le fil, on avance à petits pas de 50 cm.",
      ask: { q: 'Combien de pas faut-il pour traverser le fil ?', answer: 22, hint: '50 cm, c\'est la moitié d\'un mètre : 2 pas par mètre.' },
      ride: { dur: 10, at: u => { const q = filAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u < 0.1 || u > 0.9 || (u > 0.25 && u < 0.75) ? 0.6 : 0) }, landed: 'Traversée réussie : 22 petits pas au-dessus de la piste !' });
    /* ---------- le trampoline, au centre de la piste ---------- */
    L.cyl(0, 0, 0.5, 0.12, '#1e3a8a', { top: '#111827', n: 16 });
    const BOND = [0.2, 0.4, 0.8, 1.6];   /* quatre rebonds, chacun deux fois plus haut que le précédent */
    const trampoAt = u => {
      if (u < 0.1) return [0, -0.9 + 0.9 * u / 0.1, 0.12 * u / 0.1 + 0.25 * Math.sin(u / 0.1 * Math.PI), 1.57];
      if (u > 0.9) { const k = (u - 0.9) / 0.1; return [0, -0.9 * k, 0.12 * (1 - k) + 0.25 * Math.sin(k * Math.PI), -1.57]; }
      const s = (u - 0.1) / 0.8 * 4, i = Math.min(3, Math.floor(s)), k = s - i; return [0, 0, 0.12 + 4 * BOND[i] * k * (1 - k), 1.57 + s * 1.57];
    };
    const trampo = L.gadget({ id: 'trampoline', x: 0, y: -0.9, at: [0, 0, 0.9], r: 0.6, name: 'Le trampoline', verb: 'Sauter', icon: '🤸', dur: 7,
      text: 'Le trampoline des acrobates, au centre exact de la piste. À chaque rebond, on monte 2 fois plus haut qu\'au rebond précédent. Le premier rebond monte à 25 cm.',
      ask: { q: 'À quelle hauteur monte le 4e rebond, en centimètres ?', answer: 200, hint: 'Double à chaque rebond : 25, puis 50, puis…' },
      ride: { dur: 7, pose: 'cheer', at: u => { const q = trampoAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: '25 cm, 50 cm, 1 m, 2 m : quatre rebonds, chacun le double du précédent.' });
    fxMove(L, trampo, [makeCylPart(0, 0, 0, 0.42, 0.012, 16, '#334155', '#475569', { closeBottom: true })], 0, 0, 0.122, u => { const s = u > 0.1 && u < 0.9 ? (u - 0.1) / 0.8 * 4 % 1 : 0.5; return M4.S(1, 1, s < 0.08 || s > 0.92 ? 0.2 : 1); });
    /* ---------- deux chevaux au trot sur la piste, et le cerceau de feu qu'ils traversent ---------- */
    const HA = deg(20);   /* l'angle où est planté le cerceau, sur le cercle que suivent les chevaux : ils sautent à travers */
    L.animals('cheval', 0, 0, 2, { r: 2.1, speed: 0.95, z: 0.02, round: true, jump: [HA, 0.34, 0.42] });
    const hx = Math.cos(HA) * 2.1, hy = Math.sin(HA) * 2.1, ring = [];
    for (const s of [-0.34, 0.34]) L.cyl(hx + Math.cos(HA) * s, hy + Math.sin(HA) * s, 0.025, 0.5, '#475569');
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, b = (i + 1) / 14 * TAU, P = a2 => [hx + Math.cos(HA) * Math.cos(a2) * 0.34, hy + Math.sin(HA) * Math.cos(a2) * 0.34, 0.62 + Math.sin(a2) * 0.34]; L.rod(P(a), P(b), 0.014, '#facc15'); ring.push(P(a)); }
    const cerceau = L.gadget({ id: 'cerceau', x: 2.7, y: 1.35, at: [hx, hy, 1.25], r: 0.6, name: 'Le cerceau de feu', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: "Le cerceau à travers lequel sautent les chevaux, planté sur leur chemin. C'est un cercle de 60 cm de rayon. Une torche attend à côté…",
      ask: { q: 'Quel est le diamètre du cerceau, en centimètres ?', answer: 120, hint: 'Le diamètre est le double du rayon.' }, again: 'Le cerceau s\'allume ou s\'éteint. Les chevaux n\'ont même pas peur !' });
    ring.forEach((p, i) => { if (i % 2 === 0) fxFlames(L, cerceau, p[0], p[1], p[2], 1, 0, 0.16); });
    /* ---------- la boule d'équilibre ---------- */
    const boule = L.gadget({ id: 'boule', x: -1.2, y: 1.45, at: [-1.2, 0.9, 0.85], r: 0.6, name: "La boule d'équilibre", verb: 'Pousser', icon: '🔵', dur: 4,
      text: "La grosse boule d'équilibre des clowns, bleue à bande jaune. À chaque tour complet, elle avance de 3 m. La piste mesure 12 m d'un bord à l'autre.",
      ask: { q: 'Combien de tours fait la boule pour traverser la piste ?', answer: 4, hint: 'Combien de fois 3 m dans 12 m ?' }, again: 'Elle roule, elle roule… puis elle revient.' });
    L.solidCirc(-1.2, 0.9, 0.26);   /* à l'intérieur du cercle des chevaux (rayon 2,1), et elle roule sans couper leur piste ni le trampoline */
    fxMove(L, boule, [makeBallPart(0, 0, 0, 0.27, 12, 8, '#2563eb', { band: '#facc15' })], -1.2, 0.9, 0.27, u => { const k = Math.sin(u * Math.PI); return M4.mul(M4.T(0, -1.3 * k, 0), M4.RX(k * 4.8)); });
    /* ---------- la régie des projecteurs : trois ronds de lumière font le tour de la piste ---------- */
    L.box(-3.75, -1.0, 0.5, 0.36, 0.3, '#1f2937', { top: '#475569' }); for (let k = 0; k < 3; k++) L.box(-3.9 + k * 0.15, -1.0, 0.07, 0.12, 0.05, ['#f87171', '#4ade80', '#60a5fa'][k], { z: 0.3, ghost: true });
    const spots = L.gadget({ id: 'projecteurs', x: -3.2, y: -1.0, at: [-3.75, -1.0, 0.8], r: 0.55, name: 'La régie des projecteurs', verb: 'Allumer', icon: '🔦', toggle: true, dur: 0.6,
      text: 'La régie : trois boutons, un rouge, un vert, un bleu, pour les trois projecteurs. Chaque rond de lumière fait le tour de la piste en 12 secondes.',
      ask: { q: 'Combien de tours de piste un rond de lumière fait-il en 1 minute ?', answer: 5, hint: 'Une minute, c\'est 60 secondes : combien de fois 12 secondes ?' }, again: 'Trois ronds de lumière : un tour de piste en 12 secondes.' });
    ['#f87171', '#4ade80', '#60a5fa'].forEach((col, i) => L.anim([makeCylPart(0, 0, 0, 0.6, 0.006, 20, col, col, { alpha: 0.5, closeBottom: true })], t => {
      if (gadgetU(spots) <= 0) return M4.S(0);
      const a = t * TAU / 12 + i * TAU / 3; return M4.T(X(Math.cos(a) * 1.9), Y(Math.sin(a) * 1.9), 0.068);
    }));
    /* les faisceaux : du haut d'un mât jusqu'au rond de lumière (un cône penché, à base plate) */
    const FAISCEAU = 2.6;   /* hauteur des projecteurs, accrochés en haut de trois mâts */
    [[-MAT, -MAT], [MAT, -MAT], [-MAT, MAT]].forEach(([mx, my], i) => {
      const col = ['#f87171', '#4ade80', '#60a5fa'][i];
      L.anim([makeConePart(0, 0, 0, 0.6, 1, 16, col, { alpha: 0.13, closeBottom: false, smooth: true })], t => {
        if (gadgetU(spots) <= 0) return M4.S(0);
        const a = t * TAU / 12 + i * TAU / 3, bx = Math.cos(a) * 1.9, by = Math.sin(a) * 1.9; return M4.mul(M4.T(X(bx), Y(by), 0.075), M4.lean(mx - bx, my - by, FAISCEAU - 0.075));
      });
    });
    /* ---------- l'orchestre : une estrade près de l'entrée, la grosse caisse ; le micro de Monsieur Loyal ---------- */
    L.box(-1.6, -5.25, 1.1, 0.7, 0.1, '#7c2d12', { top: '#92400e' });
    const caisse = L.gadget({ id: 'grossecaisse', x: -1.6, y: -4.55, at: [-1.6, -5.25, 0.85], r: 0.55, name: 'La grosse caisse', verb: 'Frapper', icon: '🥁', dur: 1.6,
      text: "La grosse caisse de l'orchestre, sur son estrade. Pendant un roulement, le batteur frappe 2 coups par seconde.",
      ask: { q: 'Combien de coups frappe-t-il pendant un roulement de 1 minute ?', answer: 120, hint: '2 coups chaque seconde, pendant 60 secondes.' }, again: 'Boum, boum, boum !',
      sfx: [[70, 0.3, 'sine', 0.12, 0], [70, 0.3, 'sine', 0.12, 0.35], [70, 0.45, 'sine', 0.12, 0.7]] });
    fxMove(L, caisse, [makeCylPart(0, 0, 0, 0.26, 0.2, 14, '#dc2626', '#fef3c7'), makeBoxPart(-0.02, -0.3, 0.02, 0.04, 0.04, 0.2, '#475569', '#475569')], -1.6, -5.25, 0.1, u => M4.S(1, 1, 1 + (u > 0 ? 0.18 * Math.abs(Math.sin(u * 3 * Math.PI)) : 0)));
    L.box(-1.15, -5.1, 0.12, 0.12, 0.22, '#facc15', { z: 0.1, ghost: true }); L.box(-2.05, -5.4, 0.3, 0.2, 0.16, '#1f2937', { z: 0.1, ghost: true });
    L.cyl(-1.3, -3.3, 0.03, 0.42, '#475569');
    const micro = L.gadget({ id: 'micro', x: -1.3, y: -2.75, at: [-1.3, -3.3, 0.85], r: 0.5, name: 'Le micro de Monsieur Loyal', verb: 'Annoncer', icon: '🎤', dur: 3.5,
      text: "Le micro de Monsieur Loyal. Au programme de ce soir : 8 numéros de 6 minutes chacun, et un entracte de 15 minutes.",
      ask: { q: 'Combien de minutes dure le spectacle en tout ?', answer: 63, hint: '8 numéros de 6 minutes, puis ajoute l\'entracte.' }, again: '« Mesdames et messieurs… que le spectacle commence ! »',
      sfx: [[523, 0.14, 'triangle', 0.07, 0], [659, 0.14, 'triangle', 0.07, 0.15], [784, 0.14, 'triangle', 0.07, 0.3], [1046, 0.4, 'triangle', 0.07, 0.45]] });
    C.parts.push(makeDomePart(X(-1.3), Y(-3.3), 0.42, 0.045, 0.045, 0.06, 8, 4, '#1f2937', { closeBottom: true }));
    fxSpray(L, micro, 0, 0, 1.6, 26, ['#f87171', '#facc15', '#4ade80', '#60a5fa', '#f472b6'], 2.6, 0.5, { rate: 0.6, size: 0.05 });
    /* ---------- le rideau des coulisses (une grille : il faut l'ouvrir) et ce qu'il cache ---------- */
    L.wall(-1.95, 4.6, -0.8, 4.6, { h: 0.5, col: '#7f1d1d', top: '#facc15' }); L.wall(0.8, 4.6, 1.95, 4.6, { h: 0.5, col: '#7f1d1d', top: '#facc15' });
    const gate = L.gate(0, 4.6, 1.5, 0.34);
    const rideau = L.gadget({ id: 'rideau', x: 1.25, y: 4.05, at: [0, 4.6, 1.0], r: 0.55, name: 'Le rideau des coulisses', verb: 'Tirer la corde', icon: '🎭', toggle: true, dur: 1.2, gate,
      text: "Le rideau rouge des coulisses : deux pans, chacun tenu par 4 anneaux dorés. Le cirque possède 3 rideaux exactement comme celui-ci.",
      ask: { q: "Combien d'anneaux dorés faut-il pour les 3 rideaux ?", answer: 24, hint: '3 rideaux, 2 pans par rideau, 4 anneaux par pan.' }, again: 'Le rideau glisse sur sa tringle.' });
    L.cyl(1.25, 4.42, 0.02, 0.5, '#facc15', { ghost: true });
    for (const s of [-1, 1]) fxMove(L, rideau, [makeBoxPart(-0.38, -0.04, 0, 0.76, 0.08, 0.62, '#b91c1c', '#b91c1c'), ...[-0.28, -0.1, 0.1, 0.28].map(x => makeBoxPart(x - 0.025, -0.05, 0.62, 0.05, 0.1, 0.05, '#facc15', '#facc15'))], s * 0.38, 4.6, 0, u => M4.mul(M4.T(s * 0.62 * u, 0, 0), M4.S(1 - 0.55 * u, 1, 1)));
    L.box(-1.2, 5.85, 0.7, 0.4, 0.34, '#78350f', { top: '#92400e' });
    const malle = L.gadget({ id: 'malle', x: -1.2, y: 5.3, at: [-1.2, 5.85, 0.85], r: 0.5, name: 'La malle du magicien', verb: 'Ouvrir', icon: '🎩', dur: 3,
      text: "La malle du magicien, cachée dans les coulisses. Sur le couvercle : « Un jeu de 52 cartes. J'en fais disparaître le quart. »",
      ask: { q: 'Combien de cartes reste-t-il dans le jeu ?', answer: 39, hint: 'Le quart de 52, c\'est 52 ÷ 4. Enlève-le de 52.' }, again: 'Un lapin blanc sort de la malle, puis y retourne.' });
    fxShow(L, malle, [makeBoxPart(-0.07, -0.05, 0, 0.14, 0.1, 0.12, '#f8fafc', '#f8fafc'), makeBoxPart(-0.05, -0.01, 0.12, 0.03, 0.02, 0.1, '#f8fafc', '#fda4af'), makeBoxPart(0.02, -0.01, 0.12, 0.03, 0.02, 0.1, '#f8fafc', '#fda4af')], -1.2, 5.85, 0.3, u => M4.T(0, 0, Math.sin(u * Math.PI) * 0.3));
    L.box(1.3, 5.9, 0.9, 0.12, 0.5, '#475569', { top: '#94a3b8' }); for (let k = 0; k < 5; k++) L.box(0.96 + k * 0.17, 5.8, 0.12, 0.05, 0.34, ['#dc2626', '#facc15', '#2563eb', '#16a34a', '#c026d3'][k], { z: 0.12, ghost: true });
    L.look(1.3, 5.45, 0.5, 'Le portant des costumes', 'Un portant dans les coulisses : 5 costumes de couleurs différentes y sont suspendus.',
      { q: 'Chaque costume a 9 boutons dorés. Combien de boutons pour les 5 costumes ?', answer: 45, hint: '5 costumes de 9 boutons.' });
    /* ---------- les six nez rouges des clowns ---------- */
    [[3.6, -1.7], [-3.9, 1.3], [1.1, -1.9], [-0.9, 3.8], [0.8, -5.4], [3.9, 1.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'nez' + i, group: 'nez', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les nez rouges des clowns' : 'Un nez rouge', verb: 'Ramasser', icon: '🔴',
        done: 'Tu as retrouvé les 6 nez rouges ! Les clowns sont 3 : cela fait 2 nez chacun, un sur le nez et un de rechange.' });
      fxItem(L, q, [makeDomePart(0, 0, 0.03, 0.05, 0.05, 0.05, 8, 4, '#ef4444', { closeBottom: true })]);
    });
    /* ---------- les gens du cirque ---------- */
    L.cast(3.5, -1.0, 'Un clown', 'clown', "« Catastrophe ! Nous avons perdu nos nez rouges : six en tout, éparpillés sous le chapiteau. Tu nous aides ? »");
    L.cast(4.0, 0.9, 'La funambule', 'acrobate', "« Mon fil est tendu entre les deux mâts du fond. Tu veux essayer ? On monte par l'échelle du mât. »");
    L.cast(-0.75, -5.9, "Le chef d'orchestre", 'musicien', "« Trois coups de grosse caisse, et le spectacle commence. En fanfare, nous sommes 12 : 4 cuivres, 4 bois et 4 percussions. »");
    L.cast(-3.6, 2.6, 'Le dresseur de chevaux', 'palefrenier', "« Mes deux chevaux font le tour de la piste. Le bord de la piste mesure un peu moins de 38 m : 2 × π × 6 m. »");
    /* une passerelle de lumière : le trapèze qui se balance tout en haut */
    L.anim([makeRodPart([0, -0.2, -0.7], [0, 0.2, -0.7], 0.012, '#f8fafc'), makeRodPart([0, -0.2, 0], [0, -0.2, -0.7], 0.006, '#cbd5e1'), makeRodPart([0, 0.2, 0], [0, 0.2, -0.7], 0.006, '#cbd5e1')], t => M4.mul(M4.T(X(0), Y(-1.2), 2.6), M4.RY(0.5 * Math.sin(t * 1.4))));
    fxRise(L, cerceau, hx, hy, 1.0, 3, ['#9ca3af', '#d1d5db'], 0.9, { size: 0.05, rate: 0.5 });
    L.passage(0, -6.05, 'Le campement du cirque', 'cirque');
    L.spot(0, 0, 2.3, '🎯', 'Le centre', "Le trampoline est au centre de la piste : c'est l'origine O du repère, le point (0 ; 0).");
    L.spawn(0, -5.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['ballon', 3, '#dc2626', '#facc15'], ['tabouret', 2, '#dc2626'], ['plot', 2], ['projecteur', 2], ['futs', 1, '#dc2626', '#2563eb']], n: 10 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'La grande première', piece: "l'écrou doré",
    intro: "Te voilà sous le Grand Chapiteau. La salle est ronde ; l'origine O du repère est le centre de la piste, et 1 carreau = 2 m. Pendant la répétition, l'écrou doré du grand trapèze a disparu… et c'est une pièce du Compas d'Or ! Interroge les artistes, et profites-en pour tout essayer : le fil, le trampoline, les projecteurs, la grosse caisse !",
    steps: [
      { lvl: '5e', title: "L'ouvreuse", at: [0, -4], who: { id: 'ouvreuse', name: "L'ouvreuse", look: 'billettiste', off: [0.6, -0.25] },
        clue: "L'ouvreuse t'attend dans l'allée d'entrée, au point (0 ; −4).",
        hint: "Abscisse 0 : reste sur l'axe des ordonnées. Avance jusqu'à la graduation −4.",
        found: "« Bonsoir, détective ! L'écrou doré du grand trapèze a disparu pendant la répétition. Va voir le régisseur : il est au bord de la piste. La piste est un cercle de centre O et de rayon 3 carreaux ; lui se tient sur l'axe des abscisses, du côté des abscisses négatives. »" },
      { lvl: '5e', title: 'Le régisseur', at: [-3, 0], who: { id: 'regisseur', name: 'Le régisseur', look: 'operateur', off: [-0.55, 0.4] },
        clue: "Le régisseur est au bord de la piste, un cercle de centre O (0 ; 0) et de rayon 3 carreaux. Il est sur l'axe des abscisses, et son abscisse est négative.",
        hint: "Sur l'axe des abscisses, l'ordonnée vaut 0. À 3 carreaux de O, du côté négatif : l'abscisse vaut −3.",
        found: "« L'écuyère a tout vu ! Elle est sur le cercle de la piste, elle aussi : diamétralement opposée au point (0 ; −3). »",
        quiz: { q: 'La piste a un rayon de 3 carreaux, et 1 carreau = 2 m. Quel est son diamètre ?', opts: ['12 m', '6 m', '3 m', '9 m'], ok: 0, why: 'Rayon : 3 × 2 m = 6 m. Diamètre : 2 × 6 m = 12 m.' },
        proof: [['circ', [0, 0], 3], ['pt', [0, 0], 'O'], ['pt', [-3, 0], '(−3 ; 0)']] },
      { lvl: '5e', title: "L'écuyère", at: [0, 3], who: { id: 'ecuyere', name: "L'écuyère", look: 'acrobate', off: [0.5, 0.45] },
        clue: "L'écuyère est sur le bord de la piste, diamétralement opposée au point (0 ; −3) : le centre O est le milieu des deux points.",
        hint: "C'est le symétrique de (0 ; −3) par rapport à O : on prend l'opposé de chaque coordonnée.",
        found: "« J'ai vu un chat gris traverser la piste ! La chatte du magicien le suivait de près. Demande-lui : il est près du rideau. »",
        proof: [['circ', [0, 0], 3], ['seg', [0, -3], [0, 3], 1], ['pt', [0, -3], ''], ['pt', [0, 0], 'O'], ['pt', [0, 3], 'opposé']] },
      { lvl: '5e', title: 'La chatte du magicien', at: [-1, 4], who: { id: 'livr', name: 'Le magicien', look: 'magicien', off: [-0.55, -0.1] },
        deliver: { item: { name: 'la chatte du magicien', kind: 'cat', col: '#f8fafc', col2: '#111827' }, spots: [[-1, -1], [1, 1], [-2, -1]],
          wrong: p => `« Ce n'est pas Abscisse ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le milieu de (−3 ; 0) et (1 ; −2) : la moitié de −3 + 1 pour l'abscisse, la moitié de 0 − 2 pour l'ordonnée. »` },
        clue: "Le magicien attend au point (−1 ; 4). Sa chatte Abscisse se cache sur la piste, au milieu du segment qui joint les points (−3 ; 0) et (1 ; −2). Trois chats se ressemblent : prends le bon (Espace) et ramène-le au magicien.",
        hint: "Milieu : (−3 + 1) ÷ 2 pour l'abscisse, (0 + (−2)) ÷ 2 pour l'ordonnée.",
        found: "« Abscisse ! » Elle était en (−1 ; −1) : (−3 + 1) ÷ 2 = −1 et (0 − 2) ÷ 2 = −1. « Regarde : elle fixe un coin de la salle… et il y a un mot dans son collier. »",
        proof: [['seg', [-3, 0], [1, -2]], ['pt', [-3, 0], ''], ['pt', [1, -2], ''], ['pt', [-1, -1], 'milieu']] },
      { lvl: '5e', title: 'Le voleur', at: [2, -3], who: { id: 'chatjongleur', ...THIEF('Le Chat Jongleur', '#6b7280', '#374151'), off: [0.45, -0.4] },
        clue: "Le mot dit : « Je suis à 2 carreaux de l'axe des ordonnées et à 3 carreaux de l'axe des abscisses. Mon abscisse est positive, mon ordonnée est négative. »",
        hint: "À 2 carreaux de l'axe des ordonnées : l'abscisse vaut 2 ou −2. À 3 carreaux de l'axe des abscisses : l'ordonnée vaut 3 ou −3. Choisis les bons signes.",
        found: "Le Chat Jongleur, au pied d'un mât ! « Miaou… Abscisse 2, ordonnée −3 : le point (2 ; −3). Bien joué. Voilà l'écrou doré. » Musique : le spectacle peut commencer !",
        proof: [['seg', [2, -3], [0, -3], 1], ['seg', [2, -3], [2, 0], 1], ['pt', [2, -3], '(2 ; −3)']] }
    ]
  }
};
