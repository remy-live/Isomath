/* Place de l'Étoile — plan radial : obélisque O (9 ; 9), anneaux de rayons 3 et 6, six avenues à 60°.
   Thèmes : angles, rotations, symétrie centrale, triangle équilatéral, périmètre du cercle. */
import { angDiff, fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBoxPart, makeCylPart, makeGroupPart, makePyramid } from '../geom/primitives.js';
import { colCirc, G, newCity, PAL, placeHouse, placeShop, PROP } from '../world/kit.js';
import { circlePts, makePath } from '../world/paths.js';

export default {
  id: 'radial',
  label: "Place de l'Étoile", icon: '◎', meta: 'Anneaux : 300 m et 600 m • 6 avenues', yaw: 0.0, pitch: 0.8, showGrid: false, showAxes: false,
  build() {
    const C = newCity('radial');
    const O = 9, R = 8.95, pal = PAL, D2R = Math.PI / 180;
    const pol = (r, a, t = 0) => [O + Math.cos(a) * r - Math.sin(a) * t, O + Math.sin(a) * r + Math.cos(a) * t];
    C.inside = (x, y) => Math.hypot(x - O, y - O) < R - 0.06;
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * TAU, b = (i + 1) / 48 * TAU, p = pol(R, a), q = pol(R, b);
      G.quad(C, [p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], -0.88], [p[0], p[1], -0.88], i % 2 ? pal.skirtB : pal.skirtA);
    }
    G.ring(C, O, O, 0, R, 0, pal.base, 72);
    G.ring(C, O, O, 3.5, 5.5, 0.002, pal.lot, 72);
    G.ring(C, O, O, 2.5, 3.5, 0.003, pal.road, 72); G.ring(C, O, O, 5.5, 6.5, 0.003, pal.road, 72);
    for (const r of [3.5, 5.24, 6.5]) G.ring(C, O, O, r, r + 0.26, 0.0045, pal.pave, 72);
    for (let k = 0; k < 6; k++) {
      const a = k * 60 * D2R;
      for (const [r0, r1] of [[3.5, 5.5], [6.5, R - 0.03]]) {
        G.poly(C, [pol(r0, a, -0.5), pol(r1, a, -0.5), pol(r1, a, 0.5), pol(r0, a, 0.5)], 0.0035, pal.road);
        for (const s of [-1, 1]) G.poly(C, [pol(r0, a, s * 0.5), pol(r1, a, s * 0.5), pol(r1, a, s * 0.76), pol(r0, a, s * 0.76)], 0.0045, pal.pave);
        const p = pol(r0 + 0.3, a), q = pol(r1 - 0.3, a);
        G.dash(C, p[0], p[1], q[0], q[1], 0.008, pal.mark, 0.035, 0.26, 0.26);
      }
      for (const r of [3.63, 5.37, 6.63]) { const p = pol(r, a); G.zebra(C, p[0], p[1], 0.5, 0.13, a + Math.PI / 2); }
      const th = (k * 60 + 30) * D2R, zc = pol(k % 2 ? 6 : 3, th); G.zebra(C, zc[0], zc[1], 0.5, 0.15, th);
      const lb = pol(8.5, a, 0.0); C.labels.push({ name: (k * 60) + '°', x: lb[0], y: lb[1], z: 0.05, small: true, axis: true });
    }
    /* place centrale surélevée, fontaine et obélisque */
    G.ring(C, O, O, 0, 2.5, 0.06, '#e7e2d5', 48);
    for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, b = (i + 1) / 48 * TAU, p = pol(2.5, a), q = pol(2.5, b); G.quad(C, [p[0], p[1], 0.06], [q[0], q[1], 0.06], [q[0], q[1], 0], [p[0], p[1], 0], '#cfc7b8'); }
    C.parts.push(makeGroupPart([makeCylPart(O, O, 0.06, 1.38, 0.22, 16, '#e7e5e4', '#d6d3d1'), makeCylPart(O, O, 0.24, 1.18, 0.06, 16, '#38bdf8', '#7dd3fc'),
      makeBoxPart(O - 0.48, O - 0.48, 0.26, 0.96, 0.96, 0.34, '#e5dcc9', '#d6cbb7'), makeBoxPart(O - 0.32, O - 0.32, 0.6, 0.64, 0.64, 1.55, '#faf3e4', '#e5dcc9'), makePyramid(O, O, 2.15, 0.32, 0.32, 0.7, '#d4af37')]));
    colCirc(C, O, O, 1.4);
    C.pois.push({ name: "Obélisque O", x: O, y: O, z: 2.9, ax: 9, ay: 9 });
    const inner = ['cafe', 'florist', 'bookshop', 'bakery', 'pharmacy', 'boutique'], outer = ['grocery', 'bakery', 'cafe', 'boutique', 'bookshop', 'florist'];
    for (let k = 0; k < 6; k++) {
      const th = (k * 60 + 30) * D2R, a = k * 60 * D2R;
      const lp = pol(2.2, th); PROP.lamp(C, lp[0], lp[1], 0.06);
      const s = pol(4.73, th); placeShop(C, s[0], s[1], 1.44, 1.02, th + Math.PI / 2, inner[k], { roof: k % 2 ? 'gable' : 'mansard' });
      for (const t of [-1.14, 1.14]) { const p = pol(4.8, th, t); PROP.tree(C, p[0], p[1], 'round'); }
      [-13.5, 13.5].forEach((da, j) => {
        const oa = th + da * D2R;
        if ((k + j) % 3 === 2) { const p = pol(7.63, oa); placeHouse(C, p[0], p[1], 1.4, 1.18, oa + Math.PI / 2, k + j); }
        else { const p = pol(7.73, oa); placeShop(C, p[0], p[1], 1.44, 1.02, oa + Math.PI / 2, outer[(k + j) % 6], { roof: j ? 'gable' : 'mansard' }); }
      });
      const m = pol(7.55, th);
      if (k === 0) PROP.news(C, m[0], m[1], th); else if (k === 1) PROP.terrace(C, m[0], m[1], th, '#1f6feb'); else if (k === 2) PROP.fountain(C, m[0], m[1], 0.34);
      else if (k === 3) PROP.stall(C, m[0], m[1], th + Math.PI / 2, '#16a34a', '#fefce8', 'flowers'); else if (k === 4) PROP.statue(C, m[0], m[1]); else PROP.terrace(C, m[0], m[1], th, '#d13448');
      for (const sg of [-1, 1]) { const p = pol(8.0, a, sg * 1.12); PROP.tree(C, p[0], p[1], k % 2 ? 'pine' : 'round'); const q = pol(7.0, a, sg * 0.9); PROP.lamp(C, q[0], q[1]); }
      const rim = pol(8.55, th); PROP.tree(C, rim[0], rim[1], 'round');
      for (const r of [3.63, 5.37, 6.63]) for (const sg of [-1, 1]) { const p = pol(r, a, sg * 0.63); C.wander.push({ x: p[0], y: p[1] }); }
      const w = pol(2.05, th); C.wander.push({ x: w[0], y: w[1] });
    }
    C.zAt = (x, y) => Math.hypot(x - O, y - O) < 2.5 ? 0.06 : 0;
    C.blocked = (x, y) => Math.hypot(x - O, y - O) > R - 0.1;
    const inZ = (x, y) => C.crosswalks.some(k => { const dx = x - k.cx, dy = y - k.cy; return Math.abs(dx * k.c + dy * k.s) <= k.ha && Math.abs(-dx * k.s + dy * k.c) <= k.hb + 0.02; });
    C.roadAt = (x, y) => { const r = Math.hypot(x - O, y - O); return ((r > 2.5 && r < 3.5) || (r > 5.5 && r < 6.5)) ? (inZ(x, y) ? 2 : 1) : 0; };
    C.softAt = (x, y) => {
      const r = Math.hypot(x - O, y - O); if (r < 3.5) return 1;
      const a = Math.atan2(y - O, x - O), d = Math.abs(Math.sin(angDiff(a, Math.round(a / (60 * D2R)) * 60 * D2R))) * r;
      return d < 0.5 ? (inZ(x, y) ? 1 : 2.6) : 1;
    };
    const ring = (r, ccw) => makePath(circlePts(O, O, r, 96, ccw), true);
    C.traffic = [
      { type: 'bus', path: ring(3, true), s: 1, v: 1.0, col: '#1f6feb' }, { type: 'taxi', path: ring(3, false), s: 6, v: 1.25, col: '#facc15' },
      { type: 'car', path: ring(3, true), s: 11, v: 1.2, col: '#d13448' }, { type: 'sport', path: ring(6, true), s: 4, v: 1.7, col: '#ea580c' },
      { type: 'van', path: ring(6, false), s: 12, v: 1.15, col: '#f8fafc' }, { type: 'scooter', path: ring(6, true), s: 20, v: 1.5, col: '#6d28d9' },
      { type: 'bike', path: ring(6, false), s: 28, v: 0.9, col: '#16a34a' }, { type: 'car', path: ring(6, true), s: 30, v: 1.3, col: '#0f766e' }
    ];
    C.spots = [
      { x: 10.6, y: 9.9, z: 0.2, icon: '☕', title: 'Terrasse animée', desc: 'Le serveur compte : 6 avenues, 6 angles de 60°… et 6 cafés à servir !' },
      { x: 9, y: 7.3, z: 0.2, icon: '🧭', title: 'Rose des vents', desc: 'Gravée au sol : un tour complet mesure 360°.' },
      { x: 4.1, y: 11.8, z: 0.2, icon: '🌸', title: 'Kiosque aux fleurs', desc: 'Les tulipes sont plantées en cercle, à égale distance du centre.' },
      { x: 14.6, y: 12.2, z: 0.2, icon: '🎡', title: 'Souvenir de manège', desc: 'Un demi-tour = 180° : on se retrouve juste en face !' }
    ];
    C.spawn = { x: 9, y: 6.9, yaw: 1.57 };
    return C;
  },
  quest: {
    title: 'La Ronde du Renard', piece: 'la branche droite',
    intro: "Le Renard Radian tourne en rond sur la Place de l'Étoile. Ici tout est affaire d'angles : six avenues régulières partent de l'Obélisque O (9 ; 9), et deux anneaux l'entourent (rayons 300 m et 600 m).",
    steps: [
      { lvl: '6e', title: 'Au centre de tout', at: [9, 9], r: 2.4, who: { id: 'serveur', name: 'Le serveur du café', look: 'serveur', off: [0, -1.9] },
        clue: "Rends-toi au centre de symétrie de la place : le pied de l'Obélisque, là où se rejoindraient les six avenues.",
        hint: "C'est la place ronde surélevée, au milieu de la carte : le point O (9 ; 9).",
        found: "« Je l'ai vu ! Il est entré sur le PETIT anneau par le carrefour Est, au point (12 ; 9), puis il est ressorti au point symétrique par rapport à l'Obélisque. »" },
      { lvl: '5e', title: "Juste en face", at: [6, 9], who: { id: 'fleuriste', name: 'La fleuriste', look: 'fleuriste', off: [-0.63, 0.63] },
        clue: "Trouve le symétrique du point (12 ; 9) par rapport au centre O (9 ; 9).",
        hint: "O doit être le milieu. De (12 ; 9) à O, l'abscisse diminue de 3 : diminue-la encore de 3.",
        found: "« Il a traversé toute la place en ligne droite ! » (12 ; 9) et (6 ; 9) sont diamétralement opposés : un demi-tour, soit 180°.",
        proof: [['seg', [12, 9], [6, 9]], ['pt', [12, 9], '(12 ; 9)'], ['pt', [9, 9], 'O'], ['pt', [6, 9], '(6 ; 9)']] },
      { lvl: '5e', title: 'Cent vingt degrés', at: [12, 14.2], who: { id: 'kiosquier', name: 'Le kiosquier', look: 'kiosquier', off: [0.75, -0.5] },
        clue: "La fleuriste : « Il a rejoint le GRAND anneau au point (3 ; 9). Puis il a tourné de 120° autour de l'Obélisque, dans le sens des aiguilles d'une montre, sans quitter le grand anneau. »",
        hint: "Un tour complet = 360°, partagé en 6 par les avenues. 120°, c'est donc deux avenues plus loin. Pars de (3 ; 9) et tourne dans le sens des aiguilles d'une montre : l'ordonnée commence par augmenter.",
        found: "« Deux avenues plus loin, c'est bien ici : l'avenue repérée 60° ! »",
        quiz: { q: 'Les 6 avenues sont régulièrement espacées. Quel angle y a-t-il entre deux avenues voisines ?', opts: ['30°', '45°', '60°', '90°'], ok: 2, why: '360° ÷ 6 = 60°.' },
        proof: [['arc', [9, 9], 6, 60, 180], ['seg', [9, 9], [3, 9]], ['seg', [9, 9], [12, 14.2]], ['pt', [3, 9], 'départ'], ['pt', [12, 14.2], '120° plus loin']] },
      { lvl: '5e', title: 'Triangle équilatéral', at: [12, 3.8],
        clue: "Le kiosquier : « Il parlait d'un triangle équilatéral. Ses sommets : l'Obélisque O, le carrefour Est du grand anneau E (15 ; 9)… et sa prochaine étape, dont l'ordonnée est inférieure à 9. »",
        hint: "OE = 600 m. Dans un triangle équilatéral, les trois côtés sont égaux et les angles mesurent 60° : cherche sur le grand anneau, une avenue plus loin que E, du côté où l'ordonnée est inférieure à 9.",
        found: "Une empreinte de patte ! O, E et ce point forment bien un triangle équilatéral de côté 600 m.",
        proof: [['poly', [[9, 9], [15, 9], [12, 3.8]]], ['pt', [9, 9], 'O'], ['pt', [15, 9], 'E'], ['pt', [12, 3.8], '']] },
      { lvl: '6e', title: 'Le chien du kiosquier', at: [3, 12], who: { id: 'livr', name: 'Le kiosquier', look: 'kiosquier', off: [0.5, 0] },
        deliver: { item: { name: 'le chien du kiosquier', kind: 'dog', col: '#b45309', col2: '#78350f' }, spots: [[7, 6], [4, 2], [6, 2]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien se cachait au milieu du segment qui relie (4 ; 4) et (10 ; 8). »` },
        clue: "Le chien du kiosquier a fugué ! Trois chiens se ressemblent sur la place : le sien est au milieu du segment qui relie (4 ; 4) et (10 ; 8). Prends-le (touche Espace) et ramène-le au kiosquier, en (3 ; 12).",
        hint: "Le milieu a pour abscisse (4 + 10) ÷ 2 et pour ordonnée (4 + 8) ÷ 2.",
        found: "« Médor ! Il était en (7 ; 6), au milieu de (4 ; 4) et (10 ; 8). Merci ! Il aboyait après un drôle de passant qui tournait autour de la place. »",
        proof: [['pt', [7, 6], 'le bon'], ['pt', [3, 12], '']] },
      { lvl: '6e', title: 'Un quart de tour', at: [9, 12], who: { id: 'renard', ...THIEF('Le Renard Radian', '#ea580c', '#f8fafc', false), off: [0, 0.66] },
        clue: "Près de l'empreinte, un message : « Rendez-vous sur le PETIT anneau (rayon 300 m). Pars du carrefour Est (12 ; 9) et fais un quart de tour dans le sens inverse des aiguilles d'une montre. »",
        hint: "Un quart de tour = 90°. En partant de l'Est dans le sens inverse des aiguilles d'une montre, on arrive sur l'avenue verticale, 3 carreaux au-dessus du centre (même abscisse que O, ordonnée + 3).",
        found: "Le Renard Radian ! « Bien joué, détective… je tournais en rond de toute façon. Voici mon morceau. »",
        quiz: { q: 'Quelle longueur de petit anneau a-t-il parcourue ? (périmètre d\'un cercle = 2 × π × rayon)', opts: ['≈ 236 m', '≈ 471 m', '≈ 942 m', '≈ 1 885 m'], ok: 1, why: 'Périmètre ≈ 2 × 3,14 × 300 ≈ 1 885 m. Un quart de tour : 1 885 ÷ 4 ≈ 471 m.' },
        proof: [['arc', [9, 9], 3, 0, 90], ['pt', [12, 9], 'départ'], ['pt', [9, 12], 'arrivée']] }
    ]
  
  }
};
