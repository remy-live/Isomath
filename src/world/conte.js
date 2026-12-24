/* Les objets communs aux mondes de conte (forêt enchantée, île aux nuages, royaume des bonbons, cité sous les mers) :
   la machine à nombres, où l'on verse un nombre pour en voir sortir l'image, et le panneau où une fonction est tracée. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { gadgetU } from '../game/gadgets.js';
import { graphSvg } from '../game/graph.js';
import { makeBallPart, makeBlobPart, makeCylHorizY, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';

/* un nombre écrit à la française : virgule, vrai signe moins, une espace entre les classes de trois chiffres (4 500) */
export const nbFr = v => { const [ent, dec] = String(Math.abs(v)).split('.'); return (v < 0 ? '−' : '') + ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (dec ? ',' + dec : ''); };

/* La machine à nombres : un tonneau cerclé, un entonnoir, un tuyau de sortie, deux rouages qui tournent.
   o : x, y, name, icon, verb, intro (ce qu'elle fait, dit la première fois), f (la fonction), calc(x) (le calcul écrit, sans le résultat : « 2 × 3 + 1 »),
   undo (comment remonter la machine, dit quand on se trompe), who (celui qui lance les défis), voeux ([[le bon nombre, [les nombres proposés]], …]),
   cols : { corps, corps2, cercle, bec, bec2, tuyau, roue1, roue2, bille, lampe }. À chaque essai, un défi : faire sortir le nombre demandé. */
export function machineANombres(C, L, o) {
  const X = L.X, Y = L.Y, mx = o.x, my = o.y, c = o.cols, st = { k: -1, x: 0 }, V = o.voeux, f = o.f;
  C.parts.push(makeCylPart(X(mx), Y(my), 0, 0.42, 0.62, 12, c.corps, c.corps2, { smooth: true }), ...[0.12, 0.34, 0.54].map(z => makeCylPart(X(mx), Y(my), z, 0.435, 0.03, 12, c.cercle, c.cercle, { smooth: true })),
    makeCylPart(X(mx), Y(my), 0.62, 0.12, 0.12, 9, c.bec2, c.bec2, { smooth: true }), makeCylPart(X(mx), Y(my), 0.74, 0.22, 0.1, 10, c.bec, c.bec, { smooth: true, closeBottom: true }), makeCylPart(X(mx), Y(my), 0.84, 0.33, 0.16, 12, c.bec, c.bec, { smooth: true, closeBottom: true }), makeCylPart(X(mx), Y(my), 1.0, 0.25, 0.006, 12, '#3f2a14', '#3f2a14'),   /* l'entonnoir, en trois étages */
    makeRodPart([X(mx + 0.4), Y(my), 0.3], [X(mx + 0.72), Y(my), 0.3], 0.07, c.tuyau, { sides: 8, smooth: true }), makeRodPart([X(mx + 0.72), Y(my), 0.33], [X(mx + 0.72), Y(my), 0.14], 0.07, c.tuyau, { sides: 8, smooth: true }),   /* le tuyau de sortie */
    makeCylPart(X(mx + 0.72), Y(my), 0, 0.16, 0.1, 9, c.corps, c.corps2, { smooth: true }), makeBallPart(X(mx - 0.2), Y(my + 0.3), 0.82, 0.07, 7, 4, c.lampe));
  L.solidCirc(mx, my, 0.46); L.solidCirc(mx + 0.72, my, 0.17);
  const g = L.gadget({ id: o.id || 'machine', x: mx + 0.1, y: my - 1.0, at: [mx, my, 1.2], r: 0.55, name: o.name, verb: o.verb || 'Verser un nombre dans', icon: o.icon || '⚙️', dur: 2.4, text: o.intro,
    choose: { setup() { st.k = (st.k + 1) % V.length; }, text: () => `${o.who} : « Je veux qu'il sorte ${nbFr(f(V[st.k][0]))}. » Quel nombre verses-tu dans l'entonnoir ?`,
      opts: () => V[st.k][1].map(v => ({ label: nbFr(v), value: v, good: v === V[st.k][0] })), pick(v) { st.x = v; },
      free: 'Quel nombre verses-tu dans l\'entonnoir ? Écris celui que tu veux : la machine te montrera ce qu\'il devient.' },
    fire() { const x = st.x, but = f(V[st.k][0]), calc = `${o.calc(x)} = ${nbFr(f(x))}`;
      toast(f(x) === but ? `${o.icon || '⚙️'} ${nbFr(x)} entre… et il sort ${nbFr(but)} ! ${calc} : ${nbFr(x)} est l'antécédent de ${nbFr(but)}.` : `${o.icon || '⚙️'} ${nbFr(x)} entre… et il sort ${nbFr(f(x))}, pas ${nbFr(but)} : ${calc}. Pour remonter la machine : ${o.undo}.`, f(x) === but ? 'ok' : 'warn'); },
    sfx: [[220, 0.12, 'square', 0.04, 0], [330, 0.12, 'square', 0.04, 0.5], [660, 0.2, 'triangle', 0.06, 1.6]] });
  /* les rouages tournent sans arrêt, plus vite quand elle travaille ; la bille entre par l'entonnoir et ressort par le tuyau */
  const roue = (dx, dz, r, col, sens) => L.anim([makeCylHorizY(0, 0, 0, r, 0.06, 10, col, '#fef3c7'), ...Array.from({ length: 8 }, (_, k) => makeBallPart(Math.cos(k * TAU / 8) * r, 0, Math.sin(k * TAU / 8) * r, r * 0.22, 5, 3, col))], t => M4.mul(M4.T(X(mx + dx), Y(my - 0.45), dz), M4.RY(sens * (t * 0.8 + gadgetU(g) * 14))));
  roue(-0.12, 0.42, 0.16, c.roue1, 1); roue(0.16, 0.3, 0.11, c.roue2, -1.45);
  L.anim([makeBallPart(0, 0, 0, 0.07, 7, 4, c.bille)], () => { const u = gadgetU(g); return u <= 0 || u >= 1 ? M4.T(0, 0, -5) : u < 0.4 ? M4.T(X(mx), Y(my), 1.6 - u / 0.4 * 0.6) : u < 0.7 ? M4.T(0, 0, -5) : M4.T(X(mx + 0.72), Y(my), 0.16); });
  L.poi(o.name, mx, my, 1.5, o.poi);
  return g;
}

/* Le panneau du graphique : la courbe de f sur [0 ; 12] tracée sur une planche (axes de 0 à 12), et la même figure dans le dialogue.
   La planche regarde vers les abscisses décroissantes : vue depuis l'origine, la courbe se lit bien de gauche à droite.
   o : x, y, name, intro, f, fname, ask ([{ q, answer, hint }]), again, cols : { bois, bois2, planche, trait }. */
export function panneauGraphique(C, L, o) {
  const gx = o.x, gy = o.y, c = o.cols, f = o.f, gu = v => gy + 0.5 - v / 12, gz = v => 0.38 + v / 12 * 0.7, pts = [];
  for (const d of [-0.62, 0.62]) L.cyl(gx, gy + d, 0.04, 1.15, c.bois2, { n: 7 });
  L.box(gx, gy, 0.06, 1.36, 0.9, c.planche, { z: 0.28, top: c.bois, ghost: true }); L.box(gx, gy, 0.08, 1.44, 0.05, c.bois, { z: 1.18, ghost: true }); L.solidRect(gx, gy, 0.14, 1.36);
  for (let k = 0; k <= 12; k += 2) { L.box(gx - 0.036, gu(k), 0.006, 0.008, 0.7, '#cbd5e1', { z: 0.38, ghost: true }); L.box(gx - 0.036, gy, 0.006, 1.0, 0.008, '#cbd5e1', { z: gz(k), ghost: true }); }
  for (let x = 0; x <= 12; x++) if (f(x) >= 0 && f(x) <= 12) pts.push([gx - 0.048, gu(x), gz(f(x))]);
  for (let k = 1; k < pts.length; k++) L.rod(pts[k - 1], pts[k], 0.016, c.trait);
  L.rod([gx - 0.044, gu(0), gz(0)], [gx - 0.044, gu(12.6), gz(0)], 0.009, '#0f172a'); L.rod([gx - 0.044, gu(0), gz(0)], [gx - 0.044, gu(0), gz(12.6)], 0.009, '#0f172a');
  const html = graphSvg({ f, name: o.fname, col: c.trait });
  return L.gadget({ id: o.id || 'graphique', x: gx - 0.95, y: gy, at: [gx, gy, 1.3], r: 0.55, name: o.name, verb: 'Lire', icon: '📈', dur: 1.2, text: o.intro, ask: o.ask.map(a => ({ ...a, html })), figure: html, again: o.again });
}

/* La façade d'une maison ronde de rayon r, au point (px ; py) du monde : la porte regarde la caméra (en biais), une fenêtre ronde de chaque côté, tournée elle aussi vers la caméra. */
export function porteEtFenetres(px, py, r, porte, vitre) {
  const q = Math.SQRT1_2, at = (a, d) => [px + Math.cos(a) * d, py + Math.sin(a) * d], A = Math.PI * 1.25;   /* la caméra regarde depuis le coin de l'origine */
  return [makeBlobPart(px - (r - 0.07) * q, py - (r - 0.07) * q, 0.28, 0.14, 0.14, 0.28, 8, 4, porte), makeBallPart(px - (r + 0.06) * q + 0.05, py - (r + 0.06) * q - 0.05, 0.3, 0.022, 5, 3, '#facc15'),
    ...[-0.95, 0.95].map(da => { const [x, y] = at(A + da, r - 0.05); return makeBlobPart(x, y, 0.42, 0.11, 0.11, 0.12, 8, 4, vitre); })];
}
