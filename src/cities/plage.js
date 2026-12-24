/* Sable-d'Or — une vraie plage, sans rues : du sable, la mer au fond, un ponton et son plongeoir, des pédalos, la paillote, le poste de secours, le phare.
   Repère : origine dans le coin de la plage, 1 carreau = 10 m, coordonnées de 0 à 16 ; la mer commence vers l'ordonnée 11,5.
   Dix manipulations : plongeoir, pédalo, phare, château de sable, beach-volley, cerf-volant, marchand de glaces, douche, drapeau de baignade, coquillages.
   Thèmes (6e-5e) : décimaux, durées, vitesses, périmètres et aires. Et aussi : course d'orientation du club de plage, poursuite de Pince-mi. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxShow, fxSpray } from '../world/lieu-fx.js';
import { arcPts, makeLieu, polyAt } from '../world/lieu.js';

const SABLE = '#f3e3b3', MOUILLE = '#e0cf9c', RIVE = 11.6;   /* RIVE : l'ordonnée où commence la mer */
const PEDALO = [[4, 12.1], [2.2, 13.4], [3.4, 15.1], [5.8, 15.0], [6.6, 13.3], [4, 12.1]];   /* la boucle des pédalos, à l'écart du ponton */

export default {
  id: 'plage',
  label: "Sable-d'Or", icon: '🏖️', meta: '1 carreau = 10 m • la mer au-delà de l\'ordonnée 11,5', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('plage', { half: 8, origin: 'coin', ground: SABLE, seed: 419, walkers: 10, dust: '#f6ecc9', crowd: ['vacancier', 'kid', 'surfeuse', 'kid', 'nageur', 'tourist', 'elder', 'vacancier', 'kid', 'pecheur'] });
    const X = L.X, Y = L.Y;
    /* ---------- le sable mouillé, la mer, le ponton ---------- */
    L.rect(0, RIVE - 1.1, 16, RIVE + 0.2, MOUILLE);
    L.river([[-0.5, RIVE + 2.6], [16.5, RIVE + 2.6]], 5.2);
    L.bridge(8, 13.1, 3.4, 0.9, Math.PI / 2); L.poi('Le ponton', 8, 13, 0.5, 'Le ponton : 34 m de planches au-dessus de l\'eau, et un plongeoir au bout.');
    L.rect(0.3, 0.3, 15.7, 2.2, '#e7d7a8');   /* la promenade de planches, côté dune */
    /* ---------- le plongeoir, au bout du ponton ---------- */
    L.box(8, 14.55, 0.3, 0.7, 0.05, '#38bdf8', { z: 0.32, ghost: true }); for (const dx of [-0.12, 0.12]) L.cyl(8 + dx, 14.3, 0.02, 0.32, '#94a3b8', { ghost: true });
    const plongeon = L.gadget({ id: 'plongeoir', x: 8, y: 14.0, at: [8, 14.5, 1.0], r: 0.5, name: 'Le plongeoir', verb: 'Plonger du', icon: '🏊', dur: 6,
      text: "Le plongeoir du ponton. La planche est à 3 m au-dessus de l'eau, et un bon plongeur descend encore à 150 cm sous la surface.",
      ask: { q: 'Du plongeoir au point le plus bas, combien de centimètres descend-il ?', answer: 450, hint: '3 m = 300 cm au-dessus de l\'eau, plus 150 cm sous la surface.' },
      ride: { dur: 6, ease: false, pose: 'fly', pts: [[8, 14.0, 0.05], [8, 14.3, 0.37], [8, 14.85, 0.37], ...arcPts([8, 14.85, 0.37], [8, 15.6, -0.12], 0.5, 8), [8.6, 15.4, -0.1], [8.75, 14.3, -0.1], [8.6, 13.6, -0.1], [8.2, 13.5, 0.05]] },
      sfx: [[300, 0.15, 'sine', 0.06, 0], [140, 0.5, 'sine', 0.08, 0.9]], landed: 'Plouf ! 4,50 m de descente, et un retour à la nage jusqu\'à l\'échelle du ponton.' });
    fxSpray(L, plongeon, 8, 15.6, 0.02, 12, ['#bfe3f7', '#e0f2fe', '#7dd3fc'], 0.5, 0.6, { rate: 1.5 });
    /* ---------- les pédalos : on embarque au bord de l'eau, on fait la boucle ---------- */
    const pedaloAt = u => { const q = polyAt(PEDALO, u < 0.1 ? 0 : u > 0.9 ? 1 : (u - 0.1) / 0.8); return [q[0], q[1], q[2]]; };
    const pedalo = L.gadget({ id: 'pedalo', x: 4, y: 11.2, at: [4, 12.1, 0.7], r: 0.6, name: 'Le pédalo', verb: 'Embarquer sur', icon: '🚤', dur: 12,
      text: "Un pédalo jaune attend au bord de l'eau. Location : 4 € le quart d'heure.",
      ask: { q: 'Combien coûte une heure de pédalo, en euros ?', answer: 16, hint: 'Une heure, c\'est 4 quarts d\'heure.' },
      ride: { dur: 12, ease: false, at: u => { const q = pedaloAt(u), on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(q[0]), Y(q[1] - 0.9 * (1 - on)), 0.06 * on, u < 0.1 ? 1.57 : u > 0.9 ? -1.57 : q[2]]; } },
      landed: 'Un tour de pédalo : un quart d\'heure, 4 €… et les mollets qui chauffent.' });
    L.anim([makeBoxPart(-0.3, -0.2, 0, 0.6, 0.4, 0.08, '#facc15', '#fde047', { includeBottom: true }), makeBoxPart(-0.3, -0.26, 0, 0.6, 0.07, 0.06, '#f8fafc', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.3, 0.19, 0, 0.6, 0.07, 0.06, '#f8fafc', '#f8fafc', { includeBottom: true }),
      makeBoxPart(-0.26, -0.14, 0.08, 0.1, 0.28, 0.12, '#f59e0b', '#fbbf24', { includeBottom: true })], t => {
      const q = pedaloAt(GAD.ride === pedalo ? pedalo.t / pedalo.ride.dur : 0); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0.012 + 0.008 * Math.sin(t * 2)), M4.RZ(q[2]));
    });
    /* ---------- la paillote, les parasols, les cabines de la promenade ---------- */
    L.lm('paillote', 3, 4.2, 0, 'La paillote', { s: 1.25, at: [3, 4], text: 'La paillote : jus de fruits, beignets, et de l\'ombre.' });
    L.lm('parasols', 5.2, 8.2, 0, 'Les parasols', { s: 1.2, at: [5, 8], text: 'Trois parasols, trois serviettes : vu de dessus, chaque parasol est un disque.' });
    L.lm('parasols', 12.4, 6.2, Math.PI / 2, '', { s: 1.1 });
    ['#ef4444', '#f8fafc', '#3b82f6', '#f8fafc', '#facc15'].forEach((col, k) => { L.box(1.4 + k * 0.9, 1.2, 0.7, 0.7, 0.6, '#f8fafc', { top: col }); L.box(1.4 + k * 0.9, 1.57, 0.26, 0.04, 0.4, col, { ghost: true }); });
    L.poi('Les cabines de plage', 3.2, 1.2, 0.8, 'Cinq cabines de plage alignées, à toits de couleur : rouge, blanc, bleu, blanc, jaune.');
    /* ---------- le poste de secours et son drapeau de baignade ---------- */
    L.lm('secours', 11, 9.6, 0, 'Le poste de secours', { s: 1.2, at: [11, 10], text: 'Le poste de secours, sur ses pilotis : de là-haut, on surveille toute la baignade.' });
    L.cyl(12.1, 9.6, 0.03, 1.3, '#e5e7eb', { ghost: true });
    const drapeau = L.gadget({ id: 'drapeau', x: 12.1, y: 9.0, at: [12.1, 9.6, 1.6], r: 0.5, name: 'Le drapeau de baignade', verb: 'Hisser', icon: '🚩', toggle: true, dur: 1.2,
      text: "Le mât du drapeau vert : baignade surveillée. Aujourd'hui, les sauveteurs surveillent de 10 h à 18 h 30, avec une demi-heure de pause.",
      ask: { q: 'Combien d\'heures de surveillance cela fait-il ?', answer: 8, hint: 'De 10 h à 18 h 30, il y a 8 h 30 min. Retire la demi-heure de pause.' }, again: 'Le drapeau vert monte ou redescend le long du mât.' });
    fxMove(L, drapeau, [makeBoxPart(0.03, -0.01, 0, 0.34, 0.02, 0.22, '#16a34a', '#16a34a', { includeBottom: true })], 12.1, 9.6, 0.15, (u, t) => M4.mul(M4.T(0, 0, 0.9 * u), M4.RZ(0.2 * Math.sin(t * 3))));
    /* ---------- le phare : on l'allume, son éclat tourne ---------- */
    L.disc(14.4, 9.8, 1.0, '#cfc6a8'); L.lm('phare', 14.4, 9.8, 0, 'Le phare', { s: 1.15, at: [14, 10], text: 'Le phare de Sable-d\'Or : 22 m de haut, rayé de rouge et de blanc.' });
    const phare = L.gadget({ id: 'phare', x: 14.4, y: 8.75, at: [14.4, 9.8, 2.9], r: 0.55, name: 'Le phare', verb: 'Allumer', icon: '💡', toggle: true, dur: 0.8,
      text: "Le tableau électrique du phare. Allumé, il lance un éclat toutes les 5 secondes : c'est sa signature, les marins le reconnaissent ainsi.",
      ask: { q: 'Combien d\'éclats lance-t-il en 1 minute ?', answer: 12, hint: 'Une minute, c\'est 60 secondes : combien de fois 5 secondes ?' }, again: 'Le phare s\'allume ou s\'éteint.' });
    L.glow(14.4, 9.8, 2.35, 1.3, '255,240,170', () => gadgetU(phare));
    L.anim([makeConePart(0, 0, 0, 0.5, 1, 10, '#fef08a', { alpha: 0.16, closeBottom: false, smooth: true })], t => (gadgetU(phare) <= 0 ? M4.S(0) : M4.mul(M4.T(X(14.4), Y(9.8), 2.35), M4.RZ(t * TAU / 5), M4.T(3.2, 0, 0), M4.RY(-Math.PI / 2), M4.S(1.2, 1.2, 3.2))));   /* la pointe du cône sur la lanterne, la base à 32 m */
    /* ---------- le château de sable ---------- */
    L.disc(9.6, 6.2, 0.75, MOUILLE);
    const chateau = L.gadget({ id: 'chateausable', x: 9.6, y: 5.2, at: [9.6, 6.2, 0.9], r: 0.55, name: 'Le château de sable', verb: 'Bâtir ou raser', icon: '🏰', toggle: true, dur: 4,
      text: "Un seau, une pelle, du sable mouillé : de quoi bâtir un château. Il faut 3 seaux pour chacune des 4 tours, et 8 seaux pour les murs.",
      ask: { q: 'Combien de seaux de sable faut-il en tout ?', answer: 20, hint: '4 × 3 seaux pour les tours, plus 8 pour les murs.' }, again: 'Quatre tours, quatre murs : un château tout neuf… ou un coup de pied dedans.' });
    for (const [k, [dx, dy]] of [[-0.3, -0.3], [0.3, -0.3], [0.3, 0.3], [-0.3, 0.3]].entries()) fxShow(L, chateau, [makeCylPart(0, 0, 0, 0.11, 0.3, 8, '#e3cf8f', '#d6c07a'), makeConePart(0, 0, 0.3, 0.12, 0.14, 8, '#d6c07a')], 9.6 + dx, 6.2 + dy, 0.004, u => M4.S(1, 1, Math.min(1, Math.max(0.01, u * 5 - k))));
    fxShow(L, chateau, [makeBoxPart(-0.3, -0.3, 0, 0.6, 0.6, 0.16, '#e3cf8f', '#d6c07a')], 9.6, 6.2, 0.004, u => M4.S(1, 1, Math.min(1, Math.max(0.01, u * 5 - 3.5))));
    L.put([makeCylPart(0, 0, 0, 0.07, 0.12, 8, '#ef4444', '#b91c1c'), makeRodPart([0.16, 0, 0.01], [0.34, 0.1, 0.01], 0.012, '#2563eb')], 10.5, 5.6);
    /* ---------- le terrain de beach-volley ---------- */
    L.rect(5.1, 4.8, 8.1, 7.2, '#f8eecb'); for (const x of [5.2, 8.0]) L.line(x, 4.9, x, 7.1, '#f8fafc', 0.04); for (const y of [4.9, 7.1]) L.line(5.2, y, 8.0, y, '#f8fafc', 0.04);   /* les lignes sont en retrait du bord : elles passent au niveau du dessus */
    for (const y of [4.8, 7.2]) L.cyl(6.6, y, 0.03, 0.62, '#475569'); L.box(6.6, 6.0, 0.03, 2.4, 0.22, '#f8fafc', { z: 0.38, alpha: 0.6, ghost: true }); L.solidRect(6.6, 6.0, 0.08, 2.4);
    L.poi('Le terrain de beach-volley', 6.6, 6.0, 0.8, 'Le terrain de beach-volley : un rectangle de 28 m sur 22 m… pour les grands matchs.');
    const volley = L.gadget({ id: 'volley', x: 5.6, y: 6.0, at: [6.6, 6.0, 1.1], r: 0.55, name: 'Le filet de beach-volley', verb: 'Servir par-dessus', icon: '🏐', dur: 2.2,
      text: "Un ballon traîne près du filet. Ici, un set se gagne en 21 points. Le score est de 17 à 15.",
      ask: { q: 'Combien de points manque-t-il à l\'équipe qui mène pour gagner le set ?', answer: 4, hint: 'Elle a 17 points et doit en avoir 21.' }, again: 'Service ! Le ballon passe le filet.' });
    fxShow(L, volley, [makeBallPart(0, 0, 0, 0.08, 8, 6, '#fef08a', { band: '#2563eb' })], 5.75, 6.0, 0.35, u => M4.T(1.9 * u, 0, 1.5 * u * (1 - u) * 2));
    /* ---------- le cerf-volant ---------- */
    L.cyl(12.6, 3.0, 0.03, 0.18, '#78350f', { ghost: true });
    const volant = L.gadget({ id: 'cerfvolant', x: 12.0, y: 3.0, at: [12.6, 3.0, 0.8], r: 0.5, name: 'Le cerf-volant', verb: 'Lâcher', icon: '🎏', toggle: true, dur: 1.5,
      text: "Un cerf-volant en losange, attaché à un piquet. Son fil mesure 30 m ; pour bien voler, il faut en dérouler les deux tiers.",
      ask: { q: 'Combien de mètres de fil faut-il dérouler ?', answer: 20, hint: 'Un tiers de 30 m, c\'est 10 m. Deux tiers, c\'est le double.' }, again: 'Le cerf-volant monte ou revient au piquet.' });
    L.anim([makeBoxPart(-0.16, -0.012, -0.2, 0.32, 0.024, 0.4, '#ec4899', '#f9a8d4', { includeBottom: true }), makeBoxPart(-0.03, -0.014, -0.42, 0.06, 0.028, 0.22, '#facc15', '#facc15', { includeBottom: true })], t => {
      const u = gadgetU(volant); return M4.mul(M4.T(X(12.6 + u * (0.9 + 0.35 * Math.sin(t * 0.9))), Y(3.0 + u * 0.4 * Math.cos(t * 1.3)), 0.4 + u * (1.7 + 0.15 * Math.sin(t * 2.1))), M4.RZ(0.5 * Math.sin(t)), M4.RY(0.3 * u));
    });
    /* ---------- le marchand de glaces et sa douche voisine ---------- */
    L.box(9.6, 2.9, 0.8, 0.5, 0.42, '#f8fafc', { top: '#f9a8d4' }); L.cyl(9.6, 2.9, 0.02, 0.9, '#64748b', { ghost: true }); L.dome(9.6, 2.9, 0.55, 0.16, '#fb7185', { z: 0.9, ghost: true });
    const glaces = L.gadget({ id: 'glaces', x: 9.6, y: 3.6, at: [9.6, 2.9, 1.3], r: 0.5, name: 'Le chariot de glaces', verb: 'Commander au', icon: '🍦', dur: 2,
      text: "Le chariot du marchand de glaces. Une boule : 2 €. Deux boules : 3,50 €.",
      ask: { q: 'Combien coûtent 4 cornets de deux boules, en euros ?', answer: 14, hint: '4 × 3,50 € : calcule 4 × 3 €, puis 4 × 0,50 €.' }, again: 'Vanille-fraise, comme d\'habitude ?' });
    fxShow(L, glaces, [makeBoxPart(-0.02, -0.02, -0.09, 0.04, 0.04, 0.1, '#d6a85a', '#d6a85a', { includeBottom: true }), makeBallPart(0, 0, 0.03, 0.045, 6, 4, '#fda4af'), makeBallPart(0, 0, 0.09, 0.04, 6, 4, '#fef9c3')], 9.6, 3.25, 0.55, u => M4.T(0, 0, 0.1 * Math.sin(u * Math.PI)));
    L.cyl(14.6, 4.4, 0.035, 0.85, '#94a3b8'); L.box(14.6, 4.25, 0.06, 0.3, 0.04, '#94a3b8', { z: 0.82, ghost: true }); L.disc(14.6, 4.0, 0.4, '#cbd5e1');
    const douche = L.gadget({ id: 'douche', x: 14.6, y: 3.5, at: [14.6, 4.4, 1.3], r: 0.5, name: 'La douche de plage', verb: 'Se rincer sous', icon: '🚿', dur: 3,
      text: "La douche de plage, pour rincer le sel et le sable. Elle débite 9 litres d'eau par minute.",
      ask: { q: 'Combien de litres coulent en 20 secondes ?', answer: 3, hint: '20 secondes, c\'est le tiers d\'une minute : le tiers de 9 litres.' }, again: 'Brr ! Elle est fraîche.' });
    fxSpray(L, douche, 14.6, 4.12, 0.8, 10, ['#7dd3fc', '#bae6fd'], 0.25, 0.05, { rate: 2 });
    /* ---------- cinq coquillages au bord de l'eau ---------- */
    [[1.6, 10.9], [6.2, 11.1], [10.4, 10.8], [13.0, 11.2], [15.2, 7.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'coquillage' + i, group: 'coquillages', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les coquillages' : 'Un coquillage', verb: 'Ramasser', icon: '🐚',
        done: 'Cinq coquillages ! En spirale, en éventail, en cône : la géométrie de la mer.' });
      fxItem(L, q, [makeDomePart(0, 0, 0, 0.07, 0.05, 0.05, 6, 3, ['#fda4af', '#fef3c7', '#e9d5ff', '#fed7aa', '#f8fafc'][i], { closeBottom: true })]);
    });
    /* ---------- palmiers de la promenade, transats, gens de la plage ---------- */
    for (const x of [0.9, 6.6, 11.4, 15.2]) L.prop('palm', x, 1.1);
    for (const [x, y, a, c] of [[2.2, 7.4, 0.3, '#ef4444'], [15.0, 5.6, -0.4, '#3b82f6'], [8.6, 9.2, 0.1, '#22c55e']]) L.prop('beach', x, y, 0, a, c);
    L.cast(4.3, 3.6, 'Un client de la paillote', 'vacancier', "« Un jus d'orange à 2,80 € et un beignet à 1,70 € : 4,50 € tout rond. Enfin… tout rond, façon de parler. »");
    L.cast(7.7, 12.2, 'Un pêcheur', 'pecheur', "« Le ponton mesure 34 m. J'ai mis 40 secondes à le parcourir en marchant : pas loin d'un mètre par seconde. »");
    L.cast(10.2, 8.4, 'Une sauveteuse', 'nageur', "« Drapeau vert : baignade surveillée. Jaune : surveillée, mais dangereuse. Rouge : interdite. Aujourd'hui, la mer est à 21,5 °C. »");
    L.cast(6.0, 3.0, 'Une joueuse de volley', 'surfeuse', "« Notre terrain fait 28 m sur 22 m. Son aire ? 28 × 22 = 616 m². Ça en fait, du sable à ratisser ! »");
    L.cast(15.3, 8.7, 'Le gardien du phare', 'capitaine', "« Mon phare mesure 22 m. Chaque étage fait 2,75 m de haut : 22 ÷ 2,75 = 8 étages à monter, matin et soir. »");
    L.spot(8, 11.3, 0.6, '🌊', 'La laisse de mer', "La mer commence vers l'ordonnée 11,5. À marée haute, elle monte de plus d'un carreau : 10 m de plage en moins !");
    L.course(7.0, 1.6, 'La monitrice du club de plage', 'surfeuse');
    L.chase(2, 9, 'Pince-mi le chapardeur', { col: '#fb923c', col2: '#7c2d12', boast: 'J\'ai chipé un beignet à la paillote.' });
    L.spawn(8, 0.9);
    L.dress({ mix: [['chateau', 3], ['rocher', 2, '#bfae88', '#a8997a'], ['tronc', 1]], n: 8 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['coquillage', 3, ['#fda4af', '#fde68a', '#f8fafc']], ['caillou', 2, ['#d6c7a1', '#bfae88']], ['herbier', 1, ['#a3b86c']], [null, 5, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: "Marée haute à Sable-d'Or", piece: 'la vis',
    intro: "Bienvenue à Sable-d'Or ! Ici, pas de rues : du sable, la mer, un ponton, un phare. L'origine du repère est dans le coin de la plage, 1 carreau = 10 m, et la mer commence vers l'ordonnée 11,5. La vis du Compas d'Or a disparu pendant la marée haute… Interroge les gens de la plage, et essaie tout : plongeoir, pédalo, cerf-volant !",
    steps: [
      { lvl: '6e', title: 'Le maître-nageur', at: [8, 3], who: { id: 'nageur', name: 'Le maître-nageur', look: 'nageur', off: [0.6, 0.2] },
        clue: "Le maître-nageur t'attend sur le sable, en face de l'entrée : au point (8 ; 3).",
        hint: "Abscisse 8, ordonnée 3 : avance tout droit depuis la promenade.",
        found: "« À marée haute, quelqu'un a filé avec une vis dorée ! Le patron de la paillote l'a vu. Son abscisse : 1,5 × 2. Son ordonnée : 2,5 × 2. »" },
      { lvl: '6e', title: 'Le patron de la paillote', at: [3, 5], who: { id: 'vacancier', name: 'Le patron de la paillote', look: 'vacancier', off: [0.6, 0.35] },
        clue: "Le patron de la paillote : son abscisse est 1,5 × 2, son ordonnée est 2,5 × 2.",
        hint: "1,5 × 2 = 3 et 2,5 × 2 = 5 : le point (3 ; 5), juste derrière la paillote.",
        found: "« Une ombre à pinces, oui ! Elle a renversé le chariot de glaces. La marchande est furieuse. Son abscisse : le prix, en euros, de 8 sorbets à 1,50 €. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour 3 glaces à 2 €. »",
        proof: [['pt', [3, 5], '(3 ; 5)']] },
      { lvl: '6e', title: 'La marchande de glaces', at: [12, 4], who: { id: 'glacier', name: 'La marchande de glaces', look: 'confiseuse', off: [-0.55, 0.3] },
        clue: "La marchande de glaces. Son abscisse : le prix, en euros, de 8 sorbets à 1,50 €. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour 3 glaces à 2 €.",
        hint: "8 × 1,50 € = 12 €. Et 3 × 2 € = 6 € : sur 10 €, on rend 4 €.",
        found: "« 12 € et 4 € : tu sais compter, toi ! Mon voleur a couru vers le phare, et le chien du pêcheur l'a poursuivi. Le pêcheur est au point (13 ; 9). »",
        quiz: { q: 'Trois beignets à 1,80 € pièce. Combien paie-t-on ?', opts: ['5,40 €', '4,80 €', '3,80 €', '54 €'], ok: 0, why: '3 × 1,80 = 3 × 1 + 3 × 0,80 = 3 + 2,40 = 5,40 €.' },
        proof: [['pt', [12, 4], '(12 ; 4)']] },
      { lvl: '6e', title: 'Le chien du pêcheur', at: [13, 9], who: { id: 'livr', name: 'Le pêcheur', look: 'pecheur', off: [0.3, -0.6] },
        deliver: { item: { name: 'le chien du pêcheur', kind: 'dog', col: '#1f2937', col2: '#f5f5f4' }, spots: [[4, 9], [9, 4], [4, 7]],
          wrong: p => `« Ce n'est pas Sardine ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même ordonnée que moi, 9, et son abscisse vaut la mienne moins 9. »` },
        clue: "Le pêcheur est au point (13 ; 9). Son chien Sardine a poursuivi le voleur, puis il s'est arrêté : il a la même ordonnée que le pêcheur, et son abscisse vaut celle du pêcheur moins 9. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Même ordonnée : 9. Abscisse : 13 − 9 = 4. Le point (4 ; 9).",
        found: "« Sardine ! » Il était en (4 ; 9), du côté des parasols. « Il regarde la mer… La monitrice de voile a tout vu depuis l'eau. Son abscisse : la vitesse, en mètres par seconde, d'un voilier qui fait 300 m en 50 s. Son ordonnée : 2,5 × 4. »",
        proof: [['seg', [13, 9], [4, 9], 1], ['pt', [13, 9], ''], ['pt', [4, 9], 'le bon']] },
      { lvl: '5e', title: 'La monitrice de voile', at: [6, 10], who: { id: 'surfeuse', name: 'La monitrice de voile', look: 'surfeuse', off: [0.55, 0.3] },
        clue: "La monitrice de voile. Son abscisse : la vitesse, en mètres par seconde, d'un voilier qui parcourt 300 m en 50 s. Son ordonnée : 2,5 × 4.",
        hint: "Vitesse = distance ÷ durée : 300 ÷ 50 = 6 m/s. Et 2,5 × 4 = 10.",
        found: "« 6 mètres par seconde, un bon vent ! J'ai vu un crabe géant filer vers le bout de la plage. Et depuis, la lanterne du ponton, au point (8 ; 11), clignote bizarrement… »",
        quiz: { q: 'Un voilier avance à 6 m/s. Quelle distance parcourt-il en 1 minute ?', opts: ['360 m', '60 m', '10 m', '66 m'], ok: 0, why: '1 minute = 60 secondes, et 60 × 6 = 360 m.' },
        proof: [['pt', [6, 10], '(6 ; 10)']] },
      { lvl: '5e', title: 'La lanterne du ponton', at: [11, 5],
        code: { kind: 'morse', msg: [['Abscisse : ', 11], ['Ordonnée : ', 5]], sign: { at: [8, 11], name: 'la lanterne du ponton' }, paper: { at: [14, 1] } },
        clue: "La lanterne du ponton, au point (8 ; 11), clignote un message en morse : des éclats courts et des éclats longs. La fiche du gardien de phare donne le code des chiffres : elle s'est envolée jusqu'au point (14 ; 1). Ramasse-la, observe la lanterne, puis va au point que donne le message.",
        hint: "Ouvre ta sacoche : chaque chiffre s'écrit avec cinq signaux. L'abscisse a deux groupes de cinq signaux : c'est un nombre à deux chiffres.",
        trace: 'pinces+galet', found: "Court, long, long, long, long : 1. Deux fois de suite : 11. Puis cinq courts : 5. Le point (11 ; 5) ! Des traces de pinces dans le sable, et un mot coincé sous un galet : « Mon abscisse : l'aire, en m², d'un rectangle de 7 m sur 2 m. Mon ordonnée : le périmètre, en mètres, d'un carré de 1,75 m de côté. »",
        quiz: { q: 'En morse, quel chiffre s\'écrit « long, long, court, court, court » ?', opts: ['7', '2', '3', '8'], ok: 0, why: 'Les chiffres de 6 à 9 commencent par des longs : un long pour 6, deux longs pour 7.' },
        proof: [['pt', [11, 5], '(11 ; 5)']] },
      { lvl: '5e', title: 'Le voleur', at: [14, 7], who: { id: 'crabedelta', ...THIEF('Le Crabe Delta', '#b91c1c', '#fecaca'), off: [0.5, 0.4] },
        clue: "Le voleur. Son abscisse : l'aire, en m², d'un rectangle de 7 m sur 2 m. Son ordonnée : le périmètre, en mètres, d'un carré de 1,75 m de côté.",
        hint: "Aire du rectangle : 7 × 2 = 14 m². Périmètre du carré : 4 × 1,75 = 7 m.",
        found: "Le Crabe Delta, caché derrière un transat ! « Clac, clac… 7 × 2 = 14 et 4 × 1,75 = 7 : le point (14 ; 7). Je la trouvais jolie, cette vis. Tiens. »",
        proof: [['pt', [14, 7], '(14 ; 7)']] }
    ]
  }
};
