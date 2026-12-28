/* Conduire. Un kart avance dans la direction de son nez (yaw) ; le volant va de −1 (à gauche) à 1 (à droite). Hors de la chaussée, il ralentit ; contre la barrière, il glisse le long ; ses quatre roues suivent la route (asseoir), et il ne la quitte qu'au bout d'un tremplin.
   En virage serré il dérape : s'il a dérapé assez longtemps, il repart avec un petit turbo. Un turbo (tapis, bonne réponse) le pousse ; une mauvaise réponse le fait tourner sur lui-même.
   piloter() conduit les concurrents, et aide le joueur : il suit la piste en visant un écart (k.vise). */
import { angDiff, clamp } from '../core/util.js';
import { BORD, TREMPLIN } from './batir.js';
import { cadre, ecartS, reperer } from './piste.js';

const LARGE = 0.24, ESSIEU = 0.25, VOIE = 0.23;   /* la demi-largeur d'un kart ; ses roues, à l'avant et à l'arrière, à gauche et à droite */
export const PESANTEUR = 7.5;
export const TURBO = 1.42;   /* ce que gagne un kart poussé par un turbo */
/* au bout d'un tremplin, à la vitesse v : la vitesse vers le haut, et combien de temps on vole */
export const elan = v => Math.min(2.7, v * TREMPLIN.pente);
export const dureeVol = v => (elan(v) + Math.sqrt(elan(v) ** 2 + 2 * PESANTEUR * TREMPLIN.haut)) / PESANTEUR;

export function neufKart(id, o) {
  return { id, ...o, x: 0, y: 0, z: 0, sol: 0, yaw: 0, v: 0, vz: 0, air: false, vol: 0, volant: 0, glisse: 0, charge: 0, derape: false, turbo: 0, superT: false, tete: 0, tete0: 1, roule: 0, pente: 0, penteSol: 0, roulis: 0, bosse: 0, usure: 0,
    i: null, s: 0, d: 0, tour: 0, vise: 0, file: 1, fini: 0, place: id + 1, pieces: 0, hors: false, choc: 0, but: 0 };
}
export function placerKart(k, piste, s, d) {
  const c = cadre(piste.P, s), r = reperer(piste.P, c.x + c.nx * d, c.y + c.ny * d);
  Object.assign(k, { x: c.x + c.nx * d, y: c.y + c.ny * d, z: piste.surface(s, d), yaw: Math.atan2(c.ty, c.tx), i: r.i, s: r.s, d: r.d, vise: d }); k.sol = k.z; asseoir(k, piste, 1);
}
export const pousser = (k, dur, fort = false) => { k.turbo = Math.max(k.turbo, dur); k.superT = fort || (k.superT && k.turbo > 0); };
export const toupie = (k, dur = 0.95) => { if (k.tete > 0) return; k.tete = k.tete0 = dur; k.turbo = 0; k.superT = false; k.charge = 0; };

/* dir : le volant demandé ; vmax : la vitesse de pointe du kart. Rend ce qui vient de se passer (pour les sons et la poussière). */
export function avancerKart(k, dir, vmax, dt, piste) {
  const { P } = piste, ev = {}, tourne = k.tete > 0;
  k.turbo = Math.max(0, k.turbo - dt); if (!k.turbo) k.superT = false; k.tete = Math.max(0, k.tete - dt); k.choc = Math.max(0, k.choc - dt);
  k.volant += ((tourne ? 0 : clamp(dir, -1, 1)) - k.volant) * Math.min(1, dt * 9);
  /* la vitesse */
  const bout = vmax * (k.turbo > 0 ? (k.superT ? TURBO * 1.1 : TURBO) : 1) * (tourne ? 0.32 : k.hors && !(k.turbo > 0) ? 0.58 : 1) * (1 + Math.min(10, k.pieces) * 0.004);
  k.v += k.v < bout ? Math.min(bout - k.v, dt * vmax * (k.turbo > 0 ? 2.2 : 0.85) * (1.15 - 0.6 * k.v / bout)) : Math.max(bout - k.v, -dt * vmax * (tourne ? 2.6 : k.hors ? 1.5 : 0.7));
  /* le dérapage : le nez rentre dans le virage, des étincelles sortent des roues */
  const fort = Math.abs(k.volant) > 0.72 && k.v > vmax * 0.62 && !k.air; if (fort) { k.charge += dt; k.derape = k.charge > 0.28; } else { if (k.charge > 0.95 && !tourne) { pousser(k, 0.55); ev.mini = true; } k.charge = 0; k.derape = false; }
  k.glisse += ((k.derape ? -k.volant * 0.5 : 0) - k.glisse) * Math.min(1, dt * 6);
  k.yaw -= k.volant * (k.air ? 0.9 : 2.15) * Math.min(1, k.v / (vmax * 0.45)) * dt;   /* en l'air, on ne se dirige qu'un peu */
  k.x += Math.cos(k.yaw) * k.v * dt; k.y += Math.sin(k.yaw) * k.v * dt; k.roule += k.v * dt;
  let r = reperer(P, k.x, k.y, k.i); const max = P.w + BORD - LARGE;
  if (Math.abs(r.d) > max) {   /* la barrière : on glisse le long, et le nez revient dans l'axe */
    const c = cadre(P, r.s), e = r.d - Math.sign(r.d) * max; k.x -= c.nx * e; k.y -= c.ny * e;
    const a = angDiff(Math.atan2(c.ty, c.tx), k.yaw), dur = Math.abs(Math.sin(a)); if (dur > 0.22 && !k.choc) { ev.choc = dur; k.choc = 0.35; k.v *= 1 - 0.45 * dur; } k.yaw += a * Math.min(1, dt * 7); k.v -= k.v * dt * 0.25;
    r = reperer(P, k.x, k.y, r.i);
  }
  /* l'avancée, et les tours */
  const ds = ecartS(P, r.s, k.s); if (k.s + ds >= P.len) { k.tour++; ev.tour = true; } else if (k.s + ds < 0) k.tour--;
  ev.de = k.s; ev.ds = ds; Object.assign(k, r); k.hors = Math.abs(k.d) > P.w + 0.05 && !k.air;
  /* la hauteur : posé sur la piste ; au bout d'un tremplin, là où le sol se dérobe, en l'air */
  const avant = k.sol; k.sol = piste.surface(k.s, k.d);
  if (!k.air && avant - k.sol > 0.2) { Object.assign(k, { air: true, vol: 0, vz: elan(k.v), z: avant }); ev.saut = true; }
  if (k.air) { k.vol += dt; k.vz -= PESANTEUR * dt; k.z += k.vz * dt; if (k.z <= k.sol) { ev.pose = k.vol > 0.28; if (ev.pose) { pousser(k, 0.35); k.but = AMORTI; } k.air = false; k.vz = 0; } }
  asseoir(k, piste, dt);
  k.but = Math.max(0, k.but - dt); k.bosse = -0.045 * Math.sin(k.but / AMORTI * Math.PI) + (k.hors ? 0.01 * Math.sin(k.roule * 9) : 0);   /* la caisse s'écrase sur ses roues à l'atterrissage, et tremble sur le bas-côté */
  return ev;
}

const AMORTI = 0.26;
/* Poser les quatre roues : la hauteur du sol sous chacune donne celle du kart (z), sa pente et son dévers (roulis). Les roues sont dessinées dans ce plan (kart/bolides.js) : elles touchent la route partout, dans une côte, sur un vibreur, au pied d'un tremplin.
   Quand le devant dépasse le bout d'un tremplin, il reste dans le prolongement de la rampe. En l'air, le nez suit le saut, sans plonger. */
function asseoir(k, piste, dt) {
  const c = cadre(piste.P, k.s), a = k.yaw + k.glisse * 0.55 - Math.atan2(c.ty, c.tx), ca = Math.cos(a), sa = Math.sin(a), serre = Math.max(0.3, 1 - k.d * c.courbe);   /* serre : à l'intérieur d'un virage, la même distance fait plus de tranches */
  const h = (x, y) => piste.surface(k.s + (x * ca - y * sa) / serre + piste.P.len, k.d + x * sa + y * ca), [ag, ad, rg, rd] = [h(ESSIEU, VOIE), h(ESSIEU, -VOIE), h(-ESSIEU, VOIE), h(-ESSIEU, -VOIE)], ar = (rg + rd) / 2; let av = (ag + ad) / 2;
  if (k.air) { k.penteSol = clamp((av - ar) / (2 * ESSIEU), -0.3, 0.3); k.pente += (clamp(k.vz / Math.max(1, k.v), -0.2, 0.5) - k.pente) * Math.min(1, dt * 6); k.roulis += -k.roulis * Math.min(1, dt * 6); return; }
  if (av < k.sol - 0.12) av = 2 * k.sol - ar; k.z = (av + ar) / 2; k.penteSol = (av - ar) / (2 * ESSIEU);
  const vite = Math.min(1, dt * 40); k.pente += (k.penteSol - k.pente) * vite; k.roulis += ((ag + rg - ad - rd) / (4 * VOIE) - k.roulis) * vite;
}

/* le volant qu'il faut pour suivre la piste à l'écart « vise » : on regarde un peu plus loin devant, d'autant plus qu'on va vite */
export function piloter(k, piste, vise) {
  const loin = 0.9 + k.v * 0.24, c = cadre(piste.P, k.s + loin), but = Math.atan2(c.y + c.ny * vise - k.y, c.x + c.nx * vise - k.x);
  return clamp(-angDiff(but, k.yaw) * 2.6, -1, 1);
}

/* les karts se touchent : ils s'écartent, et le plus rapide pousse l'autre */
export function chocsKarts(karts) {
  let bruit = false;
  for (let a = 0; a < karts.length; a++) for (let b = a + 1; b < karts.length; b++) {
    const A = karts[a], C = karts[b], dx = C.x - A.x, dy = C.y - A.y, d = Math.hypot(dx, dy); if (d > 0.52 || d < 1e-4 || Math.abs(A.z - C.z) > 0.5) continue;
    const e = (0.52 - d) / 2, ux = dx / d, uy = dy / d; A.x -= ux * e; A.y -= uy * e; C.x += ux * e; C.y += uy * e;
    const cA = Math.cos(A.yaw) * ux + Math.sin(A.yaw) * uy, cC = Math.cos(C.yaw) * ux + Math.sin(C.yaw) * uy, va = A.v * cA - C.v * cC; if (va <= 0) continue;   /* va : la vitesse à laquelle ils se rapprochent ; celui de derrière ralentit, celui de devant est poussé */
    A.v = Math.max(0, A.v - va * 0.45 * cA); C.v = Math.max(0, C.v + va * 0.45 * cC); if (va > 0.5 && !A.choc && !C.choc) { A.choc = C.choc = 0.3; bruit = bruit || A.moi || C.moi; }
  }
  return bruit;
}
