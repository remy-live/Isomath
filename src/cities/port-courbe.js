/* Port-Courbe — une baie, une plage, une corniche courbe et la jetée x = 12.
   Thèmes : Pythagore, échelle, médiatrice. */
import { BED_Z, clamp, fmtCoord, GRID, lerp, TAU, WATER_Z } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBoxPart, makeCylPart } from '../geom/primitives.js';
import { colRect, G, newCity, PAL, placeShop, PROP } from '../world/kit.js';
import { placeLM } from '../world/landmarks.js';
import { makePath } from '../world/paths.js';

export default {
  id: 'coastal',
  label: 'Port-Courbe', icon: '≈', meta: '1 carreau = 100 m • Jetée : x = 12', yaw: 0.35, pitch: 0.74, showGrid: true, showAxes: true,
  build() {
    const C = newCity('coastal'); const pal = PAL;
    const coast = x => 6.45 + Math.sin((x - 1.1) * 0.44) * 1.45 - Math.cos(x * 0.25) * 0.55;
    const slope = x => Math.cos((x - 1.1) * 0.44) * 1.45 * 0.44 + Math.sin(x * 0.25) * 0.55 * 0.25;
    const cY = x => coast(x) + 2.45;
    const xs = []; for (let x = 0; x <= GRID + 1e-6; x += 0.25) xs.push(Math.min(GRID, x));
    const curve = off => xs.map(x => [x, coast(x) + off]);
    const side = (ax, ay, bx, by, col, zt = 0) => G.quad(C, [ax, ay, zt], [bx, by, zt], [bx, by, -0.88], [ax, ay, -0.88], col);
    side(0, 0, GRID, 0, '#3b82c4', WATER_Z); side(GRID, GRID, 0, GRID, pal.skirtA);
    for (const x of [0, GRID]) { side(x, 0, x, coast(x), '#3b82c4', WATER_Z); side(x, coast(x), x, coast(x) + 1.5, '#d9c27a', -0.14); side(x, coast(x) + 1.5, x, GRID, pal.skirtB); }
    G.strip(C, xs.map(x => [x, 0]), curve(0), WATER_Z, '#38bdf8');
    G.strip(C, curve(-0.16), curve(-0.05), WATER_Z + 0.008, '#e0f2fe');
    G.strip(C, curve(-0.02), curve(1.5), -0.14, pal.sand);
    for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1]; G.quad(C, [a, coast(a) + 1.5, 0], [b, coast(b) + 1.5, 0], [b, coast(b) + 1.5, -0.14], [a, coast(a) + 1.5, -0.14], '#e3d5a5');
      G.quad(C, [a, coast(a) - 0.02, -0.14], [b, coast(b) - 0.02, -0.14], [b, coast(b) - 0.02, -0.7], [a, coast(a) - 0.02, -0.7], '#d9c27a'); }
    G.strip(C, curve(1.5), xs.map(x => [x, GRID]), 0, '#d9ead3');
    G.strip(C, curve(1.5), curve(1.89), 0.004, pal.prom); G.strip(C, curve(1.89), curve(3.01), 0.003, pal.road); G.strip(C, curve(3.01), curve(3.3), 0.004, pal.pave);
    for (let i = 0; i < xs.length - 1; i += 2) G.line(C, xs[i], cY(xs[i]), xs[i + 1], cY(xs[i + 1]), 0.008, pal.mark, 0.035);
    for (const x of [3.5, 7.6, 12, 16.4]) G.zebra(C, x, cY(x), 0.56, 0.15, Math.atan(slope(x)) + Math.PI / 2);
    /* jetée x = 12 et phare */
    const JX = 12, jEnd = coast(JX) + 1.56;
    for (let y = 1.0; y < jEnd; y += 0.45) {
      C.parts.push(makeBoxPart(JX - 0.52, y, -0.04, 1.04, Math.min(0.42, jEnd - y), 0.08, '#92400e', '#b08968', { includeBottom: true }));
      if (Math.round(y / 0.45) % 2 === 0 && y < coast(JX)) for (const s of [-0.44, 0.44]) C.parts.push(makeCylPart(JX + s, y + 0.1, BED_Z, 0.06, -BED_Z + 0.16, 6, '#78350f', '#57534e'));
    }
    placeLM(C, 'phare', JX, 1.42, 0, 'Phare du Cap', { z: 0.04, ax: 12, ay: 2 });
    C.parts.push(makeBoxPart(JX + 0.18, 3.6, 0.04, 0.26, 0.26, 0.22, '#b45309', '#d97706'), makeBoxPart(JX + 0.2, 4.0, 0.04, 0.22, 0.22, 0.18, '#92400e', '#b45309'));
    colRect(C, JX + 0.31, 3.82, 0.3, 0.66);
    /* commerces le long de la corniche (façade vers la mer) */
    const along = (x, d) => { const sl = slope(x), h = Math.hypot(1, sl); return [x - sl / h * d, cY(x) + d / h]; };
    [[2.3, 'cafe', 'flat', 2], [6, 'icecream', 'gable', 2, 'Glacier des Vagues', 6, 10], [9.2, 'bakery', 'flat', 2], [13.4, 'bookshop', 'gable', 2], [15.9, 'surf', 'flat', 1, 'Surf Shop', 16, 9]].forEach(([x, th, roof, fl, name, ax, ay]) => {
      const p = along(x, 1.81); placeShop(C, p[0], p[1], 1.44, 1.02, Math.atan(slope(x)) + Math.PI, th, { roof, floors: fl });
      if (name) C.pois.push({ name, x: p[0], y: p[1], z: fl === 1 ? 1.3 : 1.9, ax, ay });
    });
    placeLM(C, 'villa', 7, 13.9, Math.PI, 'Villa Mimosa', { args: ['#fffbeb', '#eab308'], ax: 7, ay: 13 });
    placeLM(C, 'villa', 13, 13.9, Math.PI, 'Villa Azur', { args: ['#f0f9ff', '#38bdf8'], ax: 13, ay: 13 });
    placeLM(C, 'villa', 3.1, 15.0, Math.PI + 0.12, null, { args: ['#fff1f2', '#b86852'] });
    placeLM(C, 'villa', 10, 16.3, Math.PI, null, { args: ['#fefce8', '#5a8f85'] });
    placeLM(C, 'villa', 16.2, 15.2, Math.PI - 0.1, null, { args: ['#f8fafc', '#c8614a'] });
    for (let x = 1.2; x <= 17; x += 2.25) { if (Math.abs(x - JX) > 0.9) PROP.palm(C, x, coast(x) + 1.28, -0.14); const l = along(x + 1.0, -0.66); if (Math.abs(x + 1 - JX) > 0.8) PROP.lamp(C, l[0], l[1]); }
    [[2.2, '#ef4444'], [4.5, '#0284c7'], [6.9, '#facc15'], [9.3, '#ec4899'], [14.3, '#10b981'], [16.6, '#f97316']].forEach(([x, col]) => PROP.beach(C, x, coast(x) + 0.62, -0.14, Math.atan(slope(x)), col));
    for (const x of [4.2, 11.3]) { const p = along(x, 1.35); PROP.terrace(C, p[0], p[1], 0.1, '#0284c7'); }
    { const p = along(7.7, 1.35); PROP.stall(C, p[0], p[1], Math.atan(slope(7.7)) + Math.PI, '#0284c7', '#fff', 'fruits'); }
    [[1.2, 12.6], [4.9, 13.4], [8.6, 12.4], [11.2, 12.2], [15.2, 12.6], [17.2, 13.2], [1.0, 16.6], [5.4, 16.4], [12.6, 16.6], [14.4, 16.9], [17.3, 16.9], [8.2, 15.6]].forEach(([x, y], i) => PROP.tree(C, x, y, i % 3 === 0 ? 'pine' : 'round'));
    PROP.buoy(C, 8, 5, '#dc2626'); PROP.buoy(C, 15, 4, '#16a34a');
    C.labels.push({ name: 'Bouée rouge', x: 8, y: 5, z: 0.1, small: true }, { name: 'Jetée', x: 12, y: 4.6, z: 0.3, small: true });
    const onJetty = (x, y) => Math.abs(x - JX) <= 0.5 && y >= 1.96 && y <= jEnd;
    C.zAt = (x, y) => {
      if (Math.abs(x - JX) <= 0.54 && y >= 0.95 && y <= jEnd) return 0.04;
      const c = coast(x); if (y < c) return WATER_Z;
      return lerp(-0.14, 0, clamp((y - c - 1.34) / 0.16, 0, 1));
    };
    C.blocked = (x, y) => x < 0.06 || y < 0.06 || x > GRID - 0.06 || y > GRID - 0.06 || (y < coast(x) + 0.1 && !onJetty(x, y));
    const inZ = (x, y) => C.crosswalks.some(k => { const dx = x - k.cx, dy = y - k.cy; return Math.abs(dx * k.c + dy * k.s) <= k.ha && Math.abs(-dx * k.s + dy * k.c) <= k.hb + 0.02; });
    C.roadAt = (x, y) => Math.abs(y - cY(x)) / Math.hypot(1, slope(x)) < 0.56 ? (inZ(x, y) ? 2 : 1) : 0;
    C.softAt = (x, y) => y < coast(x) + 1.45 && !onJetty(x, y) ? 1.5 : 1;
    for (let x = 1; x <= 17; x += 2) { C.wander.push({ x, y: coast(x) + 1.69 }, { x: x + 0.7, y: coast(x + 0.7) + 0.95 }); const p = along(x + 0.3, 0.72); C.wander.push({ x: p[0], y: p[1] }); }
    C.wander.push({ x: 12, y: 3.0 }, { x: 12, y: 5.2 }, { x: 7, y: 12.9 }, { x: 13, y: 12.9 });
    const cor = []; for (let x = -1.2; x <= GRID + 1.2; x += 0.3) cor.push([x, cY(x)]);
    C.traffic = [
      { type: 'icecream', path: makePath(cor), s: 3, v: 0.95, col: '#f472b6' }, { type: 'van', path: makePath(cor), s: 9, v: 1.05, col: '#f8fafc' }, { type: 'scooter', path: makePath(cor), s: 15, v: 1.45, col: '#ef4444' },
      { type: 'sport', path: makePath(cor.slice().reverse()), s: 5, v: 1.6, col: '#06b6d4' }, { type: 'taxi', path: makePath(cor.slice().reverse()), s: 11, v: 1.25, col: '#facc15' }, { type: 'bike', path: makePath(cor.slice().reverse()), s: 17, v: 0.85, col: '#16a34a' }
    ];
    const ell = (cx, cy, rx, ry, n = 40) => { const o = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; };
    C.boats = [{ type: 'mouche', path: makePath(ell(6.2, 2.4, 4.6, 1.3), true), s: 0, v: 0.75 }, { type: 'barque', path: makePath(ell(15.4, 2.7, 1.7, 1.0), true), s: 2, v: 0.4 }, { type: 'vedette', path: makePath(ell(5.5, 2.9, 3.2, 0.7).reverse(), true), s: 6, v: 1.0 }];
    C.gulls = []; for (let i = 0; i < 6; i++) C.gulls.push({ r: 2.2 + i * 0.55, a: i * 1.1, spd: 0.45 + (i % 3) * 0.12, cx: 8 + (i % 2) * 3.5, cy: 3.1, z: 2.5 + (i % 3) * 0.45 });
    C.spots = [
      { x: 12.5, y: 2.6, z: 0.3, icon: '🚨', title: 'Phare du Cap', desc: 'Sa lumière porte à 1 km : tous les points éclairés forment un disque.' },
      { x: 4.6, y: coast(4.6) + 0.5, z: 0, icon: '🏄', title: 'École de surf', desc: 'Les vagues dessinent des courbes… comme le bord de la baie.' },
      { x: 9.3, y: coast(9.3) + 0.4, z: 0, icon: '🐚', title: 'Coquillage spirale', desc: 'Une spirale parfaite ! Les maths se cachent même dans le sable.' },
      { x: 17, y: cY(17) - 0.75, z: 0.1, icon: '🔭', title: 'Longue-vue', desc: 'À l’échelle 1 carreau = 100 m, la baie mesure 1,8 km de large.' }
    ];
    C.seagulls = 4;
    C.spawn = { x: 11.3, y: cY(11.3) + 0.72, yaw: -1.4 };
    return C;
  },
  quest: {
    title: 'Le Secret de la Baie', piece: 'la vis centrale',
    intro: "Une barque suspecte a accosté cette nuit à Port-Courbe. Ici les rues sont courbes, mais le quadrillage reste ton meilleur allié… avec le théorème de Pythagore et l'outil Règle.",
    steps: [
      { lvl: '6e', title: 'Au bout de la jetée', at: [12, 2], r: 0.7, who: { id: 'marin', name: 'Le gardien du phare', look: 'marin', off: [-0.3, 0.5] },
        clue: "La jetée est le segment d'extrémités (12 ; 7) et (12 ; 2). Va jusqu'à son extrémité qui a la plus petite ordonnée, au pied du phare.",
        hint: "Compare les ordonnées des deux extrémités : 7 et 2. La plus petite est 2.",
        found: "« Une barque a déposé quelqu'un ici, puis elle est repartie vers la bouée rouge, là-bas, au point (8 ; 5). »",
        quiz: { q: 'À vol d\'oiseau, quelle distance sépare le phare (12 ; 2) de la bouée rouge (8 ; 5) ?', opts: ['350 m', '500 m', '700 m', '900 m'], ok: 1, why: 'Écarts : 4 et 3. Pythagore : 4² + 3² = 16 + 9 = 25 = 5². Donc 5 carreaux = 500 m.' },
        proof: [['seg', [12, 2], [8, 5]], ['seg', [12, 2], [8, 2], 1], ['seg', [8, 2], [8, 5], 1], ['pt', [8, 5], 'bouée']] },
      { lvl: '4e', title: 'Un kilomètre tout rond', at: [4, 8],
        clue: "Le gardien du phare : « Il a caché son sac sur la plage, à exactement 1 km du phare (12 ; 2), à l'endroit où l'abscisse vaut 4. »",
        hint: "1 km = 10 carreaux. Écart d'abscisse : 12 − 4 = 8. Cherche l'écart d'ordonnée d tel que 8² + d² = 10².",
        trace: 'sac', found: "Le sac est là, sous un parasol ! 8² + 6² = 64 + 36 = 100 = 10² : le point (4 ; 8) est bien à 1 km du phare.",
        proof: [['seg', [12, 2], [4, 8]], ['seg', [12, 2], [4, 2], 1], ['seg', [4, 2], [4, 8], 1], ['pt', [12, 2], 'phare'], ['pt', [4, 8], '1 km']] },
      { lvl: '6e', title: 'Le ticket du glacier', at: [6, 10], r: 0.7, who: { id: 'glacier', name: 'Le glacier', look: 'glacier', off: [0.2, 0.75] },
        clue: "Dans le sac, un ticket du Glacier des Vagues. Sa boutique donne sur la corniche, tout près du point (6 ; 10). Va l'interroger.",
        hint: "Abscisse 6, ordonnée 10 : c'est sur la route de la corniche, devant l'auvent rose.",
        found: "« Un drôle de client pressé ! Il voulait savoir combien mesure la corniche… »",
        quiz: { q: 'Sur le plan, la corniche mesure environ 20 carreaux (1 carreau = 100 m). Quelle est sa longueur réelle ?', opts: ['200 m', '2 km', '20 km', '200 km'], ok: 1, why: '20 × 100 m = 2 000 m = 2 km.' } },
      { lvl: '5e', title: 'Le chat du marin', at: [14, 15], who: { id: 'livr', name: 'Le marin', look: 'marin', off: [0.5, 0] },
        deliver: { item: { name: 'le chat du marin', kind: 'cat', col: '#1f2937', col2: '#f8fafc' }, spots: [[8, 12], [6, 8], [9, 8]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien dormait au milieu du segment qui relie (5 ; 10) et (11 ; 14). »` },
        clue: "Le chat du marin a quitté le bateau ! Trois chats noir et blanc se ressemblent sur le port : le sien dort au milieu du segment qui relie (5 ; 10) et (11 ; 14). Prends-le (touche Espace) et rapporte-le au marin, en (14 ; 15).",
        hint: "Abscisse du milieu : (5 + 11) ÷ 2. Ordonnée : (10 + 14) ÷ 2.",
        found: "« Moussaillon ! (5 + 11) ÷ 2 = 8 et (10 + 14) ÷ 2 = 12 : il était bien en (8 ; 12). Merci ! Il a des traces de peinture dorée sur les moustaches… »",
        proof: [['pt', [8, 12], 'le bon'], ['pt', [14, 15], '']] },
      { lvl: '6e', title: 'À égale distance', at: [10, 8.3], r: 0.75, who: { id: 'loutre', ...THIEF('La Loutre Hypoténuse', '#92400e', '#fde68a', false), off: [0.1, -0.72] },
        clue: "Le glacier : « Il a rendez-vous tout près du point de la corniche situé à égale distance de la Villa Mimosa (7 ; 13) et de la Villa Azur (13 ; 13). »",
        hint: "Les points à égale distance de deux points forment la médiatrice du segment. Ici, c'est la droite x = 10 : cherche où elle coupe la corniche.",
        found: "La Loutre Hypoténuse ! « Flûte, la médiatrice m'a trahie… Tiens, voilà la vis du Compas. »",
        quiz: { q: 'La médiatrice du segment [Mimosa – Azur] le coupe en son milieu. Quel angle forme-t-elle avec ce segment ?', opts: ['45°', '60°', '90°', '180°'], ok: 2, why: 'La médiatrice est perpendiculaire au segment : 90°.' },
        proof: [['axis', [10, 6.2], [10, 14]], ['seg', [7, 13], [13, 13]], ['seg', [7, 13], [10, 8.3], 1], ['seg', [13, 13], [10, 8.3], 1], ['pt', [7, 13], 'Mimosa'], ['pt', [13, 13], 'Azur']] }
    ]
  
  }
};
