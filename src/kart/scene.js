/* Dessiner la course : la caméra derrière le kart, les karts, les réponses des portes, les pièces, la poussière, le podium, puis ce qui s'écrit par-dessus (les noms, les traits de vitesse).
   C'est le moteur des villes (render/gl.js), avec une brume qui fond le lointain dans la couleur du ciel. */
import { M4 } from '../core/math3d.js';
import { clamp, lerp, TAU, tintOf } from '../core/util.js';
import { makeCylPart, makeRingPart } from '../geom/primitives.js';
import { centreFile, FILES } from './batir.js';
import { pushBolide } from './bolides.js';
import { KART } from './grand-prix.js';
import { cadre, ecartS } from './piste.js';
import { pushPoussieres } from './poussieres.js';
import { MESH, pushBox, pushPerson, pushPet } from '../render/actors.js';
import { GLR, makePerspCamera } from '../render/gl.js';
import { plateWidth, pushPlate } from '../render/plates.js';

/* ---------- la caméra ---------- */
function camera(W, H) {
  const k = KART.moi, C = KART.cam, droit = W < H, fov = f => 2 * Math.atan(Math.tan(f / 2) / Math.min(1, W / H * 1.25));   /* sur un téléphone droit, on élargit le champ : il faut voir les trois files */
  const V = (o, l, f) => makePerspCamera(o, l, clamp(f, 0.4, 1.95), W, H);
  if (KART.phase === 'menu' || !k) { const a = C.tour * 0.07 - 1.2, r = 45; return V([32 + Math.cos(a) * r, 32 + Math.sin(a) * r, 25], [32, 32, droit ? 6 : -1], fov(0.95)); }
  if (KART.phase === 'podium') { const p = KART.scenePodium, a = p.yaw + 0.5 * Math.sin(C.tour * 0.3), d = droit ? 8.5 : 6, bas = !droit && H < 480, l = bas ? 2 : 0; return V([p.x + Math.cos(a) * d - Math.sin(a) * l, p.y + Math.sin(a) * d + Math.cos(a) * l, p.z + 1.9], [p.x - Math.sin(a) * l, p.y + Math.cos(a) * l, p.z + (droit ? -1.9 : bas ? 0.8 : -0.75)], fov(0.85)); }   /* le bilan couvre le bas de l'écran, ou sa droite sur un téléphone couché : le podium se met où l'on voit encore */
  /* compte : la caméra fait le tour du kart et se pose derrière lui ; arrivée : elle tourne autour */
  const u = KART.phase === 'compte' ? clamp((KART.compte - 0.7) / 3, 0, 1) : 0, fin = KART.phase === 'arrivee' ? clamp((KART.t - k.fini) / 2.5, 0, 1) : 0, s = u * u * (3 - 2 * u);
  const h = C.yaw + s * 3.6 + fin * 2.4, vite = clamp(k.v / 7, 0, 1.4), d = lerp((droit ? 1.75 : 1.6) + 0.22 * vite, 2.4, Math.max(s, fin)), haut = (droit ? 1.02 : 0.8) + 0.3 * s, x = Math.cos(h), y = Math.sin(h), q = C.secousse * 0.09;
  const j = () => (q ? (Math.random() - 0.5) * q : 0), devant = 1.7 * (1 - Math.max(s, fin));
  return V([k.x - x * d + j(), k.y - y * d + j(), Math.max(C.z + haut + j(), KART.piste.surface(k.s - d + KART.piste.P.len) + 0.35)], [k.x + x * devant, k.y + y * devant, C.z + 0.3 + (droit ? 0.02 : 0.1)], fov(1.08 + (k.turbo > 0 ? 0.16 : 0.07 * vite)));
}

/* ---------- les portes ---------- */
/* chaque passage a son rideau de lumière et sa réponse, tournée vers les karts ; le rideau qu'on vient de traverser éclate */
function pushPortes(I, oeil) {
  const { P, portes } = KART.piste, l = 2 * P.w / 3;
  for (const q of portes) {
    if (!q.q) continue; const c = cadre(P, q.s), yaw = Math.atan2(c.ty, c.tx), e = KART.moi ? ecartS(P, q.s, KART.moi.s) : 0, neuf = clamp((KART.t - q.vu) / 0.8, 0, 1), cible = q === KART.porte, voile = clamp((c.tx * (c.x - oeil[0]) + c.ty * (c.y - oeil[1]) - 0.2) / 1.3, 0, 1);   /* voile : le rideau s'efface quand la caméra le traverse */
    for (let f = 0; f < 3; f++) {
      const d = centreFile(P, f), x = c.x + c.nx * d, y = c.y + c.ny * d, r = tintOf(FILES[f]), vient = q.vu > -5 && neuf < 1 && f === q.file, a = (vient ? 0.75 * (1 - neuf) : 0.2 + (cible ? 0.12 + 0.06 * Math.sin(KART.t * 5) : 0)) * (KART.moi && Math.abs(e) < 6 ? voile : 1), col = vient ? (q.bon ? [0.3, 1, 0.5] : [1, 0.25, 0.2]) : r.map(v => 0.35 + 0.65 * v);
      I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, c.z + 0.75 + (vient ? neuf * 0.3 : 0)), M4.RZ(yaw), M4.S(0.03, l - 0.12, 1.48 * (vient ? 1 + neuf * 0.6 : 1))), tint: [col[0], col[1], col[2], a], alpha: true, flat: true, noLine: true, air: true });
      if (KART.phase !== 'menu' && e > -0.2 && neuf >= 1) { const txt = q.q.choix[f], k = Math.min(1.95, l * 0.97 / plateWidth(txt)); pushPlate(I, txt, FILES[f], [c.ty * k, -c.tx * k, 0, 0, 0, 0, k, 0, -c.tx, -c.ty, 0, 0, x - c.tx * 0.06, y - c.ty * 0.06, c.z + 0.86, 1], { flat: true }); }
    }
  }
}

/* ---------- les pièces d'or ---------- */
let or = null;
function pushPieces(I, t) {
  or ||= GLR.mesh([makeRingPart(0, 0, 0.1, 0.135, -0.018, 0.036, ['#f59e0b'], '#fde047', 18), makeCylPart(0, 0, -0.012, 0.1, 0.024, 18, '#fbbf24', '#fde047', { closeBottom: true, smooth: true })].map(p => ({ ...p, faces: p.faces.map(f => ({ ...f, kind: 4 })) })));   /* sorte 4 : elles brillent la nuit */
  const { P, pieces } = KART.piste; for (const p of pieces) { if (p.t > KART.t) continue; const c = cadre(P, p.s); I.push({ mesh: or, M: M4.mul(M4.T(c.x + c.nx * p.d, c.y + c.ny * p.d, c.z + 0.24 + 0.03 * Math.sin(t * 3 + p.s)), M4.RZ(t * 2.6 + p.s), M4.RX(Math.PI / 2)), air: true }); }
}

/* ---------- le podium ---------- */
function pushPodium(I, t) {
  const p = KART.scenePodium, gx = -Math.sin(p.yaw), gy = Math.cos(p.yaw), H = [0.95, 0.68, 0.46], ou = [0, -1.12, 1.12], or3 = ['#fbbf24', '#cbd5e1', '#d97706'], M0 = M4.mul(M4.T(p.x, p.y, p.z), M4.RZ(p.yaw));
  KART.podiumL.forEach((k, i) => {
    const x = p.x + gx * ou[i], y = p.y + gy * ou[i], z = p.z + H[i]; pushBox(I, M0, 0.95, 1.08, H[i], '#f8fafc', 0, ou[i], H[i] / 2); pushBox(I, M0, 0.98, 1.1, 0.07, or3[i], 0, ou[i], H[i] - 0.03); pushPlate(I, String(i + 1), ['#b45309', '#475569', '#9a3412'][i], M4.mul(M0, M4.T(0.482, ou[i], H[i] / 2 - 0.03), [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1], M4.S(0.85)));
    const saut = 0.1 * Math.abs(Math.sin(t * 5 + i)); if (k.animal) pushPet(I, { ...k.animal, x, y, z: z + saut, yaw: p.yaw, sc: 3, sit: true, mv: 0, seed: 2 }, t); else pushPerson(I, { look: k.look, x, y, z: z + saut, yaw: p.yaw, sc: 2.5, anim: 'cheer', mv: 0, seed: i + 1 }, t);
  });
}

/* ---------- par-dessus : les noms des concurrents tout proches, les traits de vitesse ---------- */
function dessus(cam, W, H, dpr) {
  const cv = document.getElementById('ov'); if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = `${W}px`; cv.style.height = `${H}px`; }
  const c = cv.getContext('2d'), k = KART.moi; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); if (!k || KART.phase === 'menu' || KART.phase === 'podium') return;
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 13px Inter, sans-serif';
  const { P } = KART.piste, porte = KART.porte ? (KART.porte.s - k.s + P.len) % P.len : 99;   /* devant une porte, les noms laissent la place aux réponses */
  for (const o of KART.karts) { if (o.moi || (porte < 11 && ecartS(P, o.s, k.s) > 0.6)) continue; const d = cam.depth([o.x, o.y, o.z]); if (d < 1.2 || d > 9) continue; const q = cam.proj(o.x, o.y, o.z + 0.72), w = c.measureText(o.nom).width + 16; if (q.behind) continue; c.globalAlpha = clamp((9 - d) / 3, 0, 1) * 0.92; c.fillStyle = 'rgba(15,23,42,0.78)'; c.beginPath(); c.roundRect(q.x - w / 2, q.y - 11, w, 22, 11); c.fill(); c.fillStyle = '#fff'; c.fillText(o.nom, q.x, q.y + 0.5); } c.globalAlpha = 1;
  if (k.turbo > 0 && KART.phase === 'course') { const cx = W / 2, cy = H * 0.45, R = Math.hypot(W, H) / 2; c.lineCap = 'round'; for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + Math.sin(i * 7.7) * 0.2, u = (KART.t * 2.8 + i * 0.618) % 1, r0 = R * (0.52 + 0.4 * u), r1 = r0 + R * 0.16 * (0.4 + u); c.strokeStyle = k.superT ? `hsla(${(i * 40 + KART.t * 300) % 360},95%,75%,${0.55 * u})` : `rgba(255,255,255,${0.5 * u * Math.min(1, k.turbo * 3)})`; c.lineWidth = 1 + 2.4 * u; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke(); } }
}

export function renderGrandPrix(dt) {
  GLR.resize(); const { W, H, dpr } = GLR.size, I = [], t = KART.pause ? KART.tFige : (KART.tFige = (KART.tFige || 0) + dt), { C, piste } = KART, cam = camera(W, H), menu = KART.phase === 'menu';
  if (KART.phase === 'podium') pushPodium(I, t); else for (const k of KART.karts) pushBolide(I, k, t, C.ciel.night > 0);
  pushPortes(I, cam.eye); pushPieces(I, t); for (const f of piste.anims) f(I, t, cam.eye); pushPoussieres(I, KART.pause ? 0 : dt, cam.eye);
  const q = KART.phase === 'podium' ? KART.scenePodium : KART.moi, a = KART.cam.yaw, proche = menu || !q ? null : [q.x + Math.cos(a) * 3.5, q.y + Math.sin(a) * 3.5, 6.5];   /* les ombres de ce qui roule : autour du joueur, plutôt devant lui */
  GLR.frame(cam, { T: C.ciel, proche, mode: 0, size: piste.taille, time: t, wind: 1, brume: menu ? C.brume * 0.42 : C.brume }, [{ mesh: piste.mesh }], I, null);
  dessus(cam, W, H, dpr);
}
