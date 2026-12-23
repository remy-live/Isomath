/* Vieux-Bourg — rivière sinueuse, deux ponts (x = 5 et x = 12), remparts et moulins.
   Thèmes : médiatrice, Pythagore, symétrie centrale, proportionnalité. */
import { M4 } from '../core/math3d.js';
import { clamp, fmtCoord, GRID, TAU, WATER_Z } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { finalizePart, makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeGroupPart, makePyramid, makeRodPart, makeRotZBox, makeThickGableRoof } from '../geom/primitives.js';
import { makeTreeStd } from '../geom/props.js';
import { placeParts } from '../render/gl.js';
import { colCirc, colRect, G, newCity, PAL, placeShop, PROP } from '../world/kit.js';
import { placeLM } from '../world/landmarks.js';
import { makePath } from '../world/paths.js';

export default {
  id: 'medieval',
  label: 'Vieux-Bourg', icon: '♜', meta: '1 carreau = 100 m • Deux ponts : x = 5 et x = 12', yaw: 0.6, pitch: 0.76, showGrid: true, showAxes: true,
  build() {
    const C = newCity('medieval'); const pal = PAL, HWR = 1.25;
    const rv = x => 9.0 + Math.sin((x - 0.5) * 0.36) * 1.85 + Math.cos(x * 0.65) * 0.35;
    const BRS = [{ x: 5, hl: 2.35, hw: 0.56, zp: 0.62, name: 'Pont des Marchands' }, { x: 12, hl: 2.35, hw: 0.56, zp: 0.58, name: 'Pont du Moulin' }];
    const xs = []; for (let x = 0; x <= GRID + 1e-6; x += 0.25) xs.push(Math.min(GRID, x));
    const cur = off => xs.map(x => [x, rv(x) + off]);
    const grass = '#d8e6cc', side = (ax, ay, bx, by, col, zt = 0) => G.quad(C, [ax, ay, zt], [bx, by, zt], [bx, by, -0.88], [ax, ay, -0.88], col);
    side(0, 0, GRID, 0, pal.skirtA); side(GRID, GRID, 0, GRID, pal.skirtA);
    for (const x of [0, GRID]) { side(x, 0, x, rv(x) - HWR, pal.skirtB); side(x, rv(x) + HWR, x, GRID, pal.skirtB); side(x, rv(x) - HWR, x, rv(x) + HWR, '#3b82c4', WATER_Z); }
    G.strip(C, xs.map(x => [x, 0]), cur(-HWR), 0, grass); G.strip(C, cur(HWR), xs.map(x => [x, GRID]), 0, grass);
    G.strip(C, cur(-HWR), cur(HWR), WATER_Z, '#60a5fa');
    for (let i = 0; i < xs.length - 1; i++) for (const s of [-1, 1]) { const a = xs[i], b = xs[i + 1];
      G.quad(C, [a, rv(a) + s * HWR, 0], [b, rv(b) + s * HWR, 0], [b, rv(b) + s * HWR, -0.7], [a, rv(a) + s * HWR, -0.7], '#b7c9a0'); }
    /* pavés : place du marché et chemins */
    const cob = pal.cobble, paths = [];
    const road = (ax, ay, bx, by, w = 0.9) => { const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2;
      G.poly(C, [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], 0.004, cob); paths.push([ax, ay, bx, by, w / 2]); };
    G.poly(C, [[6.9, 3.9], [11.2, 3.9], [11.9, 6.9], [9, 7.3], [5.6, 6.9]], 0.005, cob, { edge: true });
    road(9, 0.2, 9, 4.0); road(5.6, 6.9, 5, 8.3); road(5, 12.7, 5, 14.2); road(5, 14.2, 3.4, 14.2); road(5, 14.2, 9, 12.3, 0.8); road(11.9, 6.2, 12, 5.2); road(12, 9.7, 12, 11.4); road(12, 11.4, 9.6, 12.3, 0.8); road(12, 11.4, 14.6, 10.2, 0.8);
    BRS.forEach(bd => {
      const ry = rv(bd.x), segs = 14, y0 = ry - bd.hl, step = bd.hl * 2 / segs;
      const zt = y => bd.zp * 0.5 * (1 + Math.cos(Math.PI * Math.min(1, Math.abs(y - ry) / bd.hl))) + 0.006;
      const zb = y => { const u = Math.abs(y - ry) / bd.hl; return Math.min(zt(y) - 0.16, u < 0.55 ? 0.36 * Math.sqrt(Math.max(0, 1 - (u / 0.55) ** 2)) : -0.05); };
      for (let i = 0; i < segs; i++) {
        const ya = y0 + i * step, yb = ya + step, x0 = bd.x - bd.hw, x1 = bd.x + bd.hw;
        C.parts.push(finalizePart([
          { verts: [[x0, ya, zt(ya)], [x1, ya, zt(ya)], [x1, yb, zt(yb)], [x0, yb, zt(yb)]], color: '#d9d2c4' },
          { verts: [[x0, yb, zb(yb)], [x1, yb, zb(yb)], [x1, ya, zb(ya)], [x0, ya, zb(ya)]], color: '#a89f91' },
          { verts: [[x0, ya, zb(ya)], [x0, yb, zb(yb)], [x0, yb, zt(yb)], [x0, ya, zt(ya)]], color: i % 2 ? '#d6cfc2' : '#c9c0b0' },
          { verts: [[x1, yb, zb(yb)], [x1, ya, zb(ya)], [x1, ya, zt(ya)], [x1, yb, zt(yb)]], color: i % 2 ? '#d6cfc2' : '#c9c0b0' }], { keepWinding: true }));
        if (Math.abs((ya + yb) / 2 - ry) < 1.95) for (const s of [-1, 1]) {
          const xi = bd.x + s * (bd.hw - 0.05), xo = bd.x + s * bd.hw, h = 0.16;
          C.parts.push(finalizePart([{ verts: [[xi, ya, zt(ya)], [xi, yb, zt(yb)], [xi, yb, zt(yb) + h], [xi, ya, zt(ya) + h]], color: '#9c8f7a' }, { verts: [[xo, ya, zt(ya)], [xo, yb, zt(yb)], [xo, yb, zt(yb) + h], [xo, ya, zt(ya) + h]], color: '#9c8f7a' },
            { verts: [[xi, ya, zt(ya) + h], [xi, yb, zt(yb) + h], [xo, yb, zt(yb) + h], [xo, ya, zt(ya) + h]], color: '#d6cfc2' }], { keepWinding: true }));
        }
      }
      colRect(C, bd.x - bd.hw - 0.03, ry, 0.1, 4.0); colRect(C, bd.x + bd.hw + 0.03, ry, 0.1, 4.0);
      C.labels.push({ name: bd.name, x: bd.x, y: ry, z: 1.0, small: true });
    });
    /* remparts */
    const T = [[3, 2], [15, 2], [2, 7], [16, 5]];
    T.forEach(([tx, ty], i) => {
      C.parts.push(makeGroupPart([makeCylPart(tx, ty, 0, 0.56, 1.48, 12, '#d6d3d1', '#cbd5e1', { smooth: true }), makeCylPart(tx, ty, 1.48, 0.62, 0.18, 12, '#a8a29e', '#d6d3d1', { closeBottom: true }), makeConePart(tx, ty, 1.66, 0.68, 0.72, 12, '#475569', { closeBottom: true })]));
      colCirc(C, tx, ty, 0.6); C.pois.push({ name: 'Tour T' + (i + 1), x: tx, y: ty, z: 2.4, ax: tx, ay: ty });
    });
    const wall = (a, b) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      C.parts.push(makeRotZBox(mx, my, 0, len, 0.34, 0.92, ang, '#d6d3d1', '#a8a29e')); colRect(C, mx, my, len, 0.36, ang); };
    wall(T[0], T[2]); wall(T[1], T[3]); wall([3.5, 2], [8.3, 2]); wall([9.7, 2], [14.5, 2]);
    for (const gx of [8.3, 9.7]) { C.parts.push(makeBoxPart(gx - 0.2, 1.78, 0, 0.4, 0.44, 1.25, '#cbd5e1', '#a8a29e'), makePyramid(gx, 2, 1.25, 0.22, 0.24, 0.3, '#475569')); colRect(C, gx, 2, 0.4, 0.44); }
    /* place du marché */
    PROP.fountain(C, 9, 5, 0.56); C.pois.push({ name: 'Fontaine', x: 9, y: 5, z: 1.25, ax: 9, ay: 5 });
    placeShop(C, 6.35, 5.1, 1.44, 1.02, -Math.PI / 2, 'tavern'); placeShop(C, 10.95, 5.0, 1.44, 1.02, Math.PI / 2, 'bakery');
    placeShop(C, 7.75, 3.0, 1.3, 0.9, 0, 'pharmacy', { floors: 1 }); placeShop(C, 10.25, 3.0, 1.3, 0.9, 0, 'grocery', { floors: 1 });
    PROP.stall(C, 7.9, 6.35, 0, '#991b1b', '#fef3c7', 'cheese'); PROP.stall(C, 10.2, 6.5, 0, '#15803d', '#fefce8', 'fruits');
    PROP.lamp(C, 8.25, 4.25); PROP.lamp(C, 9.75, 4.25); PROP.bench(C, 9, 6.05, Math.PI);
    /* rive nord */
    placeLM(C, { w: 2.9, d: 1.5, h: 3.4, parts: [makeBoxPart(-0.8, -0.7, 0, 2.2, 1.4, 1.15, '#f1ebe0', '#d6cfc2'), ...makeThickGableRoof(-0.8, -0.7, 1.15, 2.2, 1.4, 0.65, 0.08, 0.05, '#3d5166', '#f1ebe0').parts,
      makeBoxPart(-1.42, -0.45, 0, 0.9, 0.9, 2.38, '#f5f0e6', '#d6cfc2'), makePyramid(-0.97, 0, 2.38, 0.46, 0.46, 1.1, '#334155'), makeBoxPart(-0.14, -0.72, 0, 0.28, 0.03, 0.5, '#451a03', '#78350f')] }, 9.2, 13.4, 0, 'Chapelle', { ax: 9, ay: 12 });
    C.parts.push(makeGroupPart([makeCylPart(3, 14.6, 0, 0.64, 0.72, 12, '#e7e0d2', '#d6cfc2', { smooth: true }), makeCylPart(3, 14.6, 0.72, 0.54, 0.85, 12, '#f4efe6', '#d6cfc2', { smooth: true }), makeDomePart(3, 14.6, 1.57, 0.56, 0.56, 0.36, 12, 5, '#78350f', { closeBottom: true }),
      makeRodPart([3, 14.1, 1.64], [3, 13.9, 1.64], 0.05, '#451a03')]));
    colCirc(C, 3, 14.6, 0.66); C.pois.push({ name: 'Moulin à Vent', x: 3, y: 14.6, z: 2.25, ax: 3, ay: 14 });
    const blades = []; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), Q = (r, w) => [ca * r - sa * w, 0, sa * r + ca * w];
      blades.push(finalizePart([{ verts: [Q(0.06, -0.04), Q(1.1, -0.04), Q(1.1, 0.04), Q(0.06, 0.04)], color: '#78350f' }, { verts: [Q(0.28, 0.04), Q(1.07, 0.04), Q(1.07, 0.24), Q(0.28, 0.24)], color: '#fefce8' }], { keepWinding: true })); }
    C.anim.push({ parts: blades, fn: t => M4.mul(M4.T(3, 13.9, 1.64), M4.RY(t * 1.4)) });
    placeLM(C, { w: 1.45, d: 1.25, h: 1.5, parts: [makeBoxPart(-0.72, -0.62, 0, 1.45, 1.25, 0.95, '#e8dfce', '#9a3412'), ...makeThickGableRoof(-0.72, -0.62, 0.95, 1.45, 1.25, 0.45, 0.08, 0.05, '#9a3412', '#e8dfce').parts] }, 15.1, 8.97, 0, 'Moulin à Eau', { ax: 15, ay: 9 });
    const wheel = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; wheel.push(makeBoxPart(Math.cos(a) * 0.5 - 0.05, -0.08, Math.sin(a) * 0.5 - 0.05, 0.1, 0.16, 0.1, '#78350f', '#b45309', { includeBottom: true }), makeRodPart([0, 0, 0], [Math.cos(a) * 0.48, 0, Math.sin(a) * 0.48], 0.02, '#451a03')); }
    C.anim.push({ parts: wheel, fn: t => M4.mul(M4.T(15.1, 8.22, 0.0), M4.RY(t * 1.6)) });
    C.parts.push(makeGroupPart(placeParts([makeTreeStd(0, 0, 0, 'round', '#4d8b55')], 9, 7.95, 0, 1.7))); colCirc(C, 9, 7.95, 0.12);
    C.pois.push({ name: 'Vieux Chêne C', x: 9, y: 7.95, z: 1.15, ax: 9, ay: 8 });
    placeLM(C, 'chaumiere', 12.1, 13.9, 0.3 + Math.PI); placeLM(C, 'chaumiere', 15.4, 13.5, Math.PI - 0.35); placeLM(C, 'chaumiere', 6.2, 15.9, Math.PI + 0.15); placeLM(C, 'chaumiere', 13.2, 3.6, 2.2);
    [[1.4, 11.9], [1.2, 16.4], [4.6, 16.6], [16.6, 11.4], [17, 14.6], [1.2, 4.4], [16.9, 3.2], [10.4, 16.2], [7.2, 11.6], [14.2, 12.0], [1.6, 1.0], [16.6, 0.9], [4.6, 4.2], [14.4, 6.2], [16.9, 16.8], [8, 16.9]].forEach(([x, y], i) =>
      PROP.tree(C, x, y, i % 3 === 0 ? 'pine' : 'round', i % 3 === 0 ? '#3d7351' : (i % 2 ? '#5b9a68' : '#c48f45')));
    const onBr = (x, y, m) => BRS.some(b => Math.abs(x - b.x) <= b.hw + m && Math.abs(y - rv(b.x)) <= b.hl);
    C.zAt = (x, y) => {
      for (const b of BRS) { const ry = rv(b.x), dy = Math.abs(y - ry); if (Math.abs(x - b.x) <= b.hw + 0.05 && dy <= b.hl) return b.zp * 0.5 * (1 + Math.cos(Math.PI * dy / b.hl)) + 0.006; }
      return Math.abs(y - rv(x)) < HWR ? WATER_Z : 0;
    };
    C.blocked = (x, y) => x < 0.06 || y < 0.06 || x > GRID - 0.06 || y > GRID - 0.06 || (Math.abs(y - rv(x)) < HWR + 0.06 && !onBr(x, y, -0.07));
    C.roadAt = () => 0;
    C.softAt = (x, y) => {
      if (onBr(x, y, 0)) return 1;
      for (const [ax, ay, bx, by, hw] of paths) { const dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1); if (Math.hypot(x - ax - dx * t, y - ay - dy * t) < hw) return 1; }
      return (x > 5.8 && x < 12 && y > 3.9 && y < 7) ? 1 : 1.7;
    };
    C.wander = [[9, 1.2], [8.2, 5.6], [9.9, 4.4], [7.6, 6.8], [10.6, 6.9], [5, 8], [5, 13], [3.6, 14.1], [9, 12.2], [12, 5.3], [12, 10], [14.4, 10.3], [9, 3.4], [6.2, 14.6]].map(([x, y]) => ({ x, y }));
    const rp = []; for (let x = -1.2; x <= GRID + 1.2; x += 0.3) rp.push([x, rv(x)]);
    C.boats = [{ type: 'barque', path: makePath(rp), s: 4, v: 0.45 }, { type: 'barque', path: makePath(rp.map(p => [p[0], p[1] + 0.5]).reverse()), s: 12, v: 0.35 }];
    C.nWalkers = 11;
    C.spots = [
      { x: 9.7, y: 5.7, z: 0.2, icon: '🧀', title: 'Jour de marché', desc: 'Fromages, pommes et pain chaud autour de la fontaine.' },
      { x: 3.9, y: 13.6, z: 1.2, icon: '🌾', title: 'Moulin de la Butte', desc: 'Ses 4 ailes sont séparées par des angles droits.' },
      { x: 14.4, y: 8.3, z: 0.4, icon: '💧', title: 'Roue du moulin', desc: 'Elle tourne sans cesse : 8 pales, un tour complet = 360°.' },
      { x: 9, y: 1.4, z: 0.6, icon: '🚪', title: 'Porte du rempart', desc: 'Les deux tours T1 et T2 sont à la même distance de la porte.' }
    ];
    C.spawn = { x: 9, y: 1.0, yaw: 1.57 };
    return C;
  },
  quest: {
    title: "L'Ombre des Remparts", piece: 'la pointe sèche',
    intro: "Une ombre furtive a franchi la porte du Vieux-Bourg. Les vieilles pierres gardent des secrets… que seuls Pythagore et les symétries peuvent percer.",
    steps: [
      { lvl: '6e', title: 'Entre les deux tours', at: [9, 5], r: 1.0, who: { id: 'fromagere', name: 'La fromagère', look: 'fromagere', off: [-0.75, 0.45] },
        clue: "Le veilleur a vu l'ombre s'arrêter à égale distance de la tour T1 (3 ; 2) et de la tour T2 (15 ; 2), sur la ligne d'ordonnée 5.",
        hint: "À égale distance de T1 et de T2 : sur la médiatrice de [T1T2], c'est-à-dire la droite x = 9.",
        found: "« À la fontaine, oui ! Puis elle a marché 400 m en faisant diminuer son abscisse, et ensuite 300 m en faisant augmenter son ordonnée. »",
        proof: [['axis', [9, 0.5], [9, 7]], ['seg', [3, 2], [9, 5], 1], ['seg', [15, 2], [9, 5], 1], ['pt', [3, 2], 'T1'], ['pt', [15, 2], 'T2']] },
      { lvl: '4e', title: 'Le raccourci de Pythagore', at: [5, 8],
        clue: "Depuis la fontaine (9 ; 5) : 400 m en faisant diminuer l'abscisse, puis 300 m en faisant augmenter l'ordonnée. Où arrive-t-on ?",
        hint: "400 m = 4 carreaux : l'abscisse diminue de 4. 300 m = 3 carreaux : l'ordonnée augmente de 3.",
        trace: 'inscription', found: "Au pied du Pont des Marchands ! Une inscription est gravée dans la pierre…",
        quiz: { q: 'À vol d\'oiseau, quelle distance sépare la fontaine (9 ; 5) du point (5 ; 8) ?', opts: ['500 m', '600 m', '700 m', '1 200 m'], ok: 0, why: '4² + 3² = 25 = 5² : 500 m à vol d\'oiseau (et non 700 m en suivant les deux côtés).' },
        proof: [['seg', [9, 5], [5, 5], 1], ['seg', [5, 5], [5, 8], 1], ['seg', [9, 5], [5, 8]], ['pt', [9, 5], 'fontaine'], ['pt', [5, 8], '']] },
      { lvl: '5e', title: 'Symétrie du Vieux Chêne', at: [3, 14], r: 0.8, who: { id: 'meunier', name: 'Le meunier', look: 'meunier', off: [0.75, -0.25] },
        clue: "L'inscription : « Je me cache tout près du symétrique de la tour T2 (15 ; 2) par rapport au Vieux Chêne C (9 ; 8). »",
        hint: "De T2 à C : −6 en abscisse, +6 en ordonnée. Refais exactement le même déplacement à partir de C.",
        found: "« Une ombre ? Elle a filé vers la Chapelle. » T2 (15 ; 2) → C (9 ; 8) → (3 ; 14) : C est bien le milieu.",
        quiz: { q: '« Les ailes de mon moulin font 12 tours par minute. » Combien de tours en 2 min 30 s ?', opts: ['24', '27', '30', '36'], ok: 2, why: '2 min 30 s = 2,5 min, et 2,5 × 12 = 30 tours (proportionnalité).' },
        proof: [['seg', [15, 2], [3, 14]], ['pt', [15, 2], 'T2'], ['pt', [9, 8], 'C'], ['pt', [3, 14], 'symétrique']] },
      { lvl: '5e', title: 'Le chat de la fromagère', at: [4, 14], who: { id: 'livr', name: 'La fromagère', look: 'fromagere', off: [0.5, 0] },
        deliver: { item: { name: 'le chat de la fromagère', kind: 'cat', col: '#f59e0b', col2: '#fde68a' }, spots: [[11, 16], [11, 11], [8, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien dormait au milieu du segment qui relie (9 ; 15) et (13 ; 17). »` },
        clue: "Le chat de la fromagère a disparu ! Trois chats roux se ressemblent dans le bourg : le sien dort au milieu du segment qui relie (9 ; 15) et (13 ; 17). Prends-le (touche Espace) et rapporte-le à la fromagère, en (4 ; 14).",
        hint: "Abscisse du milieu : (9 + 13) ÷ 2. Ordonnée : (15 + 17) ÷ 2.",
        found: "« Camembert ! Il était en (11 ; 16) : (9 + 13) ÷ 2 = 11 et (15 + 17) ÷ 2 = 16. Merci, détective ! Il a griffé un voleur qui passait par les remparts. »",
        proof: [['pt', [11, 16], 'le bon'], ['pt', [4, 14], '']] },
      { lvl: '4e', title: 'Cinq cents mètres de la Chapelle', at: [13, 15], who: { id: 'fouine', ...THIEF('La Fouine Médiatrice', '#78716c', '#f5f5f4'), off: [0.5, 0.4] },
        clue: "Le meunier : « Elle se cache de ce côté-ci de la rivière, à exactement 500 m de la porte de la Chapelle (9 ; 12), sur la droite x = 13, avec une ordonnée supérieure à 12. »",
        hint: "Écart d'abscisse : 13 − 9 = 4. Il faut un écart d'ordonnée d tel que 4² + d² = 5². Deux points possibles : garde celui dont l'ordonnée dépasse 12.",
        found: "La Fouine Médiatrice ! « Quatre, trois, cinq… encore ce triangle ! Prends la pointe du Compas, détective. »",
        proof: [['circ', [9, 12], 5], ['axis', [13, 6], [13, 17.5]], ['seg', [9, 12], [13, 15]], ['pt', [9, 12], 'Chapelle'], ['pt', [13, 15], ''], ['pt', [13, 9], '']] }
    ]
  
  }
};
