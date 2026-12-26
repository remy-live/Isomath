/* Isoler ce qu'on veut voir seul en 3D : un personnage, une bête, un véhicule, ou un objet pris dans le décor du monde chargé. Chaque fonction rend un modèle pour la vitrine (ui/vitrine.js) : { parts, insts, box }. */
import { M4 } from '../core/math3d.js';
import { W } from '../game/world.js';
import { pushPerson, pushPet, pushVehicle } from '../render/actors.js';
import { flattenParts } from '../render/gl.js';

const FACE = -0.5, GENS = -1.25;   /* de trois quarts : une bête ou un véhicule montre son flanc, une personne son visage */

/* p : { look, sc, role } ; marche : il marche sur place */
export const modeleGens = p => { const m = { marche: false, box: [0.13, (p.look.acc === 'umbrella' ? 0.62 : 0.46) * (p.sc || 1)], insts: t => { const I = []; pushPerson(I, { look: p.look, sc: p.sc || 1, role: p.role, run: p.run, x: 0, y: 0, z: 0, yaw: GENS, seed: 2, mv: m.marche ? 1 : 0, phase: m.marche ? t * (p.run ? 11 : 7) : 0 }, t); return I; } }; return m; };
export const modeleBete = p => { const m = { marche: false, box: [0.17, 0.27], insts: t => { const I = []; pushPet(I, { ...p, x: 0, y: 0, z: 0, yaw: FACE, seed: 2, sc: 1.3, nap: false, M: null, mv: m.marche ? 1 : 0, phase: m.marche ? t * 8 : 0, sit: false }, t); return I; } }; return m; };
const PLAT = { zAt: () => 0 };
export const modeleVehicule = v => { const m = { marche: false, box: [v.spec.half * (v.spec.k || 1) * 1.05, 0.62], insts: t => { const I = []; pushVehicle(I, { spec: v.spec, x: 0, y: 0, z: 0, yaw: FACE, wAng: m.marche ? t * 9 : 0, cur: m.marche ? 1 : 0, braking: false }, PLAT); return I; } }; return m; };
export const modeleBateau = b => ({ box: [b.spec.len * 0.52, 0.5], insts: t => [{ mesh: b.spec.mesh, M: M4.mul(M4.T(0, 0, 0.02), M4.RZ(FACE), M4.RX(Math.sin(t * 1.7) * 0.035)) }] });

/* ---------- un objet du décor ---------- */
/* Le décor est une suite de morceaux (un arbre, un banc : un seul morceau ; une machine : plusieurs), sans dire à quel objet ils appartiennent. On part de ceux qui sont au point donné et, s'il le faut, on ajoute de proche en proche ceux qui les touchent. */
const VIDE = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], unir = (a, b) => a.map((v, i) => (i < 3 ? Math.min(v, b[i]) : Math.max(v, b[i])));
const boiteDe = (parts, M) => { let b = VIDE; for (const p of parts) for (const f of p.faces || []) for (const v of f.verts || []) { const q = M ? [0, 1, 2].map(i => M[i] * v[0] + M[4 + i] * v[1] + M[8 + i] * v[2] + M[12 + i]) : v; b = unir(b, [...q, ...q]); } return b; };
/* tout ce qui est posé dans un monde, avec sa boîte ; un morceau animé (a : son rang) : la boîte de tout son mouvement */
const BOITES = new WeakMap(), INSTANTS = [0, 0.7, 1.9, 3.3, 5.2, 8.1, 12.4];
const morceaux = C => { if (!BOITES.has(C)) BOITES.set(C, [...C.parts.filter(Boolean).map(g => { const p = flattenParts([g]); return { p, b: boiteDe(p) }; }), ...C.anim.map((q, a) => { const p = flattenParts(q.parts); return { a, b: INSTANTS.map(t => boiteDe(p, q.fn(W.time + t))).reduce(unir) }; })].filter(m => m.b[0] < 1e9)); return BOITES.get(C); };
const loin = (b, x, y) => Math.hypot(Math.max(b[0] - x, 0, x - b[3]), Math.max(b[1] - y, 0, y - b[4])), aCentre = (b, x, y) => Math.hypot((b[0] + b[3]) / 2 - x, (b[1] + b[4]) / 2 - y);
const touche = (a, b, e = 0.025) => a[0] < b[3] + e && b[0] < a[3] + e && a[1] < b[4] + e && b[1] < a[4] + e && a[2] < b[5] + e && b[2] < a[5] + e;
/* des morceaux ramenés au milieu de la vitrine, posés sur son sol */
const milieu = B => [(B[0] + B[3]) / 2, (B[1] + B[4]) / 2, B[2]], deplacer = (parts, [cx, cy, z0]) => parts.map(p => ({ ...p, faces: p.faces.map(f => ({ ...f, verts: f.verts.map(v => [v[0] - cx, v[1] - cy, v[2] - z0]) })) }));
export const modeleParts = parts => { const L = flattenParts(parts).filter(p => p.faces); return { parts: deplacer(L, milieu(boiteDe(L))) }; };

/* x, y : où il est (monde) ; sorte : 'seul', un objet d'un seul morceau (un arbre, un banc) ; 'machine', plusieurs morceaux qui se touchent ; 'batiment', de même en plus grand. Rien au bon endroit : null */
export const modeleObjet = (x, y, sorte = 'machine') => isoler(x, y, sorte) || (sorte === 'machine' ? isoler(x, y, 'batiment') : null);   /* une machine peut être aussi grande qu'un bâtiment (un train) */
function isoler(x, y, sorte) {
  const C = W.C, max = sorte === 'batiment' ? 6 : 4.4, cote = b => Math.max(b[3] - b[0], b[4] - b[1]), rayon = max / 2, dalle = b => b[5] - b[2] < 0.05 && (b[3] - b[0]) * (b[4] - b[1]) > 0.8;
  const voisins = [...C.looks.filter(l => l.k !== 'poi' && l.k !== 'parasite'), ...(sorte === 'batiment' ? [] : C.pois), ...C.gadgets.map(g => ({ x: g.mark[0], y: g.mark[1] }))].filter(p => Math.hypot(p.x - x, p.y - y) > 0.12);
  const aAutrui = b => voisins.some(p => loin(b, p.x, p.y) < 0.05 && aCentre(b, p.x, p.y) < aCentre(b, x, y) - 0.05);   /* un morceau qui porte le point d'un autre objet est à lui */
  const tous = morceaux(C).filter(({ b }) => cote(b) < max && !dalle(b) && loin(b, x, y) < rayon && !aAutrui(b)); if (!tous.length) return null;
  const pres = Math.min(...tous.map(m => loin(m.b, x, y))); if (pres > 0.9) return null;
  let ici = tous.filter(m => loin(m.b, x, y) <= pres + 0.06); if (sorte !== 'batiment') { const d = Math.min(...ici.map(m => aCentre(m.b, x, y))); ici = ici.filter(m => aCentre(m.b, x, y) < d + 0.06); }
  const pris = new Set(ici); let B = ici.reduce((b, m) => unir(b, m.b), VIDE);
  if (sorte !== 'seul') for (const file = [...ici]; file.length;) { const m = file.pop(); for (const n of tous) { const U = unir(B, n.b); if (!pris.has(n) && touche(m.b, n.b) && cote(U) < max && cote(n.b) < Math.max(1.1, cote(B) * 2.2)) { pris.add(n); file.push(n); B = U; } } }
  const c = milieu(B), T = M4.T(-c[0], -c[1], -c[2]), parts = deplacer([...pris].flatMap(m => m.p || []).filter(p => p.faces), c), anims = [...pris].filter(m => m.a !== undefined);
  return { parts: parts.length ? parts : null, box: [Math.max(0.12, Math.hypot(B[3] - B[0], B[4] - B[1]) / 2), Math.max(0.1, B[5] - B[2])], insts: anims.length ? t => (W.C === C ? anims.map(({ a }) => ({ mesh: W.anim[a].mesh, M: M4.mul(T, W.anim[a].fn(t)) })) : []) : null };   /* on vient de changer de monde : ses maillages ne sont plus là */
}
