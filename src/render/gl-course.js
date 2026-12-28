/* Le rendu de la course (kart/scene.js). Il partage avec les villes (render/gl.js) le contexte, les maillages et les cartes d'ombre, mais il a ses propres programmes (render/shaders-course.js) :
   des surfaces lissées, une lumière du soleil et une lumière du ciel, des matières au sol, du vernis, un ciel peint point par point, une eau qui reflète, des lueurs autour des lampes.
   Réglé par le ciel et la piste de chaque circuit (kart/circuits.js) ; ce qu'ils ne disent pas est pris dans DEFAUT. */
import { M4 } from '../core/math3d.js';
import { hexToRgb } from '../core/util.js';
import { GLR, skyColors } from './gl.js';
import { FS_CIEL, FS_EAU, FS_FACES, FS_LUEUR, MATIERES, VS_CIEL, VS_EAU, VS_FACES, VS_LUEUR } from './shaders-course.js';

/* soleil : sa couleur et sa force ; cielL, solL : la lumière qui tombe du ciel, celle que renvoie le sol ; astre : [taille, hauteur dans le ciel], une taille négative est une lune ; nuages : [combien, échelle, vitesse] ; nuaC, nuaO : leur côté clair, leur côté sombre ; voile : une nébuleuse */
const JOUR = { soleil: [0.62, 0.56, 0.44], cielL: [0.66, 0.71, 0.81], solL: [0.6, 0.56, 0.53], astre: [0.05, 0.3], astreC: [1, 0.93, 0.74], nuages: [0.45, 0.2, 0.004], nuaC: [1, 1, 1], nuaO: [0.76, 0.82, 0.92], voile: null, caustique: 0 };
const NUIT = { ...JOUR, soleil: [0.34, 0.36, 0.52], cielL: [0.72, 0.72, 0.84], solL: [0.6, 0.54, 0.64], astre: [-0.075, 0.36], astreC: [1, 0.96, 0.84], nuages: [0.35, 0.18, 0.003], nuaC: [0.3, 0.27, 0.42], nuaO: [0.14, 0.12, 0.24] };
const TERRAIN = [0.3, 1.1, 0.5, 0];   /* sol : le grain, le relief, les strates des pentes raides, les paillettes (négatif : la lave luit) */
const rgb = h => hexToRgb(h).map(v => v / 255);

/* ---------- la texture de bruit, 256 × 256, sans couture ---------- */
const N = 256;
function bruit() {
  let s = 20261228; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, D = new Uint8Array(N * N * 4), doux = t => t * t * (3 - 2 * t);
  const nappe = p => { const g = Float32Array.from({ length: p * p }, r); return (x, y) => { const u = x / N * p, v = y / N * p, i = Math.floor(u), j = Math.floor(v), a = doux(u - i), b = doux(v - j), q = (m, n) => g[(n % p) * p + m % p]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
  const L = [[4, 0.42], [8, 0.27], [16, 0.16], [32, 0.09], [64, 0.06]].map(([p, k]) => [nappe(p), k]), G = [[64, 0.4], [128, 0.6]].map(([p, k]) => [nappe(p), k]), K = 12, P = Float32Array.from({ length: K * K * 2 }, r);
  for (let y = 0, o = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) {
    let a = 0, g = 0; for (const [f, k] of L) a += f(x, y) * k; for (const [f, k] of G) g += f(x, y) * k;
    const u = x / N * K, v = y / N * K, i = Math.floor(u), j = Math.floor(v); let d1 = 9, d2 = 9; for (let m = -1; m <= 1; m++) for (let n = -1; n <= 1; n++) { const c = ((j + n + K) % K * K + (i + m + K) % K) * 2, d = Math.hypot(i + m + P[c] - u, j + n + P[c + 1] - v); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    D[o] = 255 * Math.min(1, Math.max(0, (a - 0.5) * 1.5 + 0.5)); D[o + 1] = 255 * g; D[o + 2] = 255 * Math.min(1, d2 - d1); D[o + 3] = 255 * Math.min(1, d1);
  }
  return D;
}

let X = null;   /* le contexte, les programmes et leurs réglages, préparés à la première course */
function preparer() {
  const { gl, prog, uni, sway, SM_Z, SM_SIZE, SP_SIZE } = GLR.coulisses(), mk = (vs, fs, at, noms) => { const p = prog(vs, fs, at), u = {}; uni(p, u, noms); return { p, u }; };
  const faces = mk(VS_FACES(sway), FS_FACES(SM_Z, SM_SIZE, SP_SIZE), ['aPos', 'aNor', 'aCol', 'aKind', 'aUV'], ['uVP', 'uM', 'uInst', 'uSun', 'uWind', 'uSM', 'uSP', 'uBruit', 'uBox', 'uProche', 'uOeil', 'uTint', 'uCielL', 'uSolL', 'uBordC', 'uJoint', 'uRoute', 'uSol', 'uOmbres', 'uNuit', 'uT', 'uVernis', 'uPlat', 'uPres', 'uCaustique', 'uChaussee', 'uTop', 'uHor', 'uSoleil', 'uVersSoleil', 'uBrume']);
  const ciel = mk(VS_CIEL, FS_CIEL, ['aP'], ['uDroite', 'uHaut', 'uAvant', 'uBruit', 'uAstre', 'uAstreC', 'uNua', 'uNuaC', 'uNuaO', 'uVoile', 'uT', 'uEtoiles', 'uTop', 'uHor', 'uSoleil', 'uVersSoleil']);
  const eau = mk(VS_EAU, FS_EAU, ['aPos', 'aA'], ['uVP', 'uBruit', 'uT', 'uGlint', 'uFeu', 'uWA', 'uWB', 'uOeil', 'uTop', 'uHor', 'uSoleil', 'uVersSoleil', 'uBrume']);
  const lueur = mk(VS_LUEUR, FS_LUEUR, ['aPos', 'aCoin', 'aCol', 'aDur'], ['uVP', 'uDroite', 'uHaut', 'uAvant', 'uBrume']);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, bruit()); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic'); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));   /* la route se regarde de biais : sans cela son grain se brouille */
  const coins = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, coins); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  X = { gl, faces, ciel, eau, lueur, tex, coins, flot: gl.createBuffer() };
}

/* des carrés face à la caméra : L = [[x, y, z, rayon, r, v, b, a, dur], …] */
const COINS = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
function carres(L) {
  if (!L.length) return; const { gl } = X, T = new Float32Array(L.length * 66); let o = 0;
  for (const [x, y, z, r, cr, cg, cb, a, dur = 0] of L) for (const [u, v] of COINS) { T[o++] = x; T[o++] = y; T[o++] = z; T[o++] = u; T[o++] = v; T[o++] = r; T[o++] = cr; T[o++] = cg; T[o++] = cb; T[o++] = a; T[o++] = dur; }
  gl.bindBuffer(gl.ARRAY_BUFFER, X.flot); gl.bufferData(gl.ARRAY_BUFFER, T, gl.STREAM_DRAW); [[0, 3, 0], [1, 3, 12], [2, 4, 24], [3, 1, 40]].forEach(([i, n, d]) => gl.vertexAttribPointer(i, n, gl.FLOAT, false, 44, d)); gl.drawArrays(gl.TRIANGLES, 0, L.length * 6);
}

const IDENT = M4.I(), UN = [1, 1, 1, 1];
/* cam : makePerspCamera ; o : { T : le ciel du circuit, piste : ses couleurs et sa matière, w, files, sol, proche, size, time, brume } ; decor, route : les maillages fixes ; insts : ce qui bouge (vernis : 0 à 1) ; bouffees : fumée et poussière ; lueurs : lumières, ajoutées à l'image */
export function frameCourse(cam, o, decor, route, insts, bouffees, lueurs) {
  if (!X) preparer(); const { gl, faces, ciel, eau, lueur } = X, K = GLR.coulisses(), T = { ...(o.T.night ? NUIT : JOUR), ...o.T }, s = skyColors(T), ombres = !K.lite && K.sm.ok, statics = [{ mesh: decor }, { mesh: route }];
  const vers = (h => { const l = Math.hypot(...h); return h.map(v => v / l); })([-T.sun[0], -T.sun[1], 1]), proche = ombres && K.sp.ok && o.proche; if (ombres) K.shadowMap(statics, T.sun, o.size); if (proche) K.nearMap(insts, T.sun, proche);
  gl.viewport(0, 0, K.canvas.width, K.canvas.height); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
  const tex = (u, n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, n); }, voute = u => { gl.uniform3fv(u.uTop, s.top); gl.uniform3fv(u.uHor, s.hor); gl.uniform3fv(u.uSoleil, T.soleil); gl.uniform3fv(u.uVersSoleil, vers); };
  /* 1. les faces opaques : le décor, la route, puis ce qui bouge */
  const u = faces.u; gl.useProgram(faces.p); K.attribs(4); gl.disableVertexAttribArray(4); gl.vertexAttrib2f(4, 0, 0); voute(u); K.setM(u.uVP, cam.vp); gl.uniform2f(u.uSun, T.sun[0], T.sun[1]); gl.uniform2f(u.uWind, o.time, 1); gl.uniform3fv(u.uOeil, cam.eye);
  tex(u.uSM, 0, K.sm.tex); tex(u.uSP, 1, K.sp.tex); tex(u.uBruit, 2, X.tex); gl.uniform2f(u.uBox, o.size / 2, o.size / 2 + 5); gl.uniform3fv(u.uProche, proche || [0, 0, 0]); gl.uniform1f(u.uOmbres, ombres ? 1 : 0);
  gl.uniform3fv(u.uTint, T.tint); gl.uniform3fv(u.uCielL, T.cielL); gl.uniform3fv(u.uSolL, T.solL); gl.uniform1f(u.uNuit, T.night || T.glow || 0); gl.uniform1f(u.uT, o.time); gl.uniform1f(u.uBrume, o.brume); gl.uniform1f(u.uCaustique, T.caustique);
  const p = o.piste; gl.uniform4f(u.uRoute, Math.max(0, MATIERES.indexOf(p.matiere)), o.w, o.files, p.deborde ?? 0.75); gl.uniform3fv(u.uBordC, rgb(p.poudre || p.cote)); gl.uniform3fv(u.uJoint, rgb(p.joint || p.pont)); gl.uniform4fv(u.uSol, o.sol || TERRAIN);
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1); K.setM(u.uM, IDENT); gl.uniform4fv(u.uInst, UN); gl.uniform1f(u.uPlat, 0); gl.uniform1f(u.uVernis, 0); gl.uniform1f(u.uPres, 1.15); gl.uniform1f(u.uChaussee, 0);
  K.drawFill(decor.fill); gl.uniform1f(u.uChaussee, 1); if (route.uv) { gl.enableVertexAttribArray(4); gl.bindBuffer(gl.ARRAY_BUFFER, route.uv.b); gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 0, 0); } K.drawFill(route.fill); gl.disableVertexAttribArray(4); gl.uniform1f(u.uPres, 0); gl.uniform1f(u.uChaussee, 0);
  const poser = i => { K.setM(u.uM, i.M); gl.uniform4fv(u.uInst, i.tint || UN); gl.uniform1f(u.uPlat, i.flat ? 1 : 0); gl.uniform1f(u.uVernis, i.vernis || 0); };
  for (const i of insts) if (!i.alpha) { poser(i); K.drawFill(i.mesh.fill); }
  gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(false);
  /* 2. le ciel, là où rien n'est encore peint */
  const c = ciel.u, d = cam.rayon; gl.useProgram(ciel.p); K.attribs(1); voute(c); gl.uniform3fv(c.uAvant, d.avant); gl.uniform3fv(c.uDroite, d.droite); gl.uniform3fv(c.uHaut, d.haut); tex(c.uBruit, 2, X.tex); gl.uniform1f(c.uT, o.time); gl.uniform1f(c.uEtoiles, T.night || 0);
  { const [r, h] = T.astre, q = Math.hypot(vers[0], vers[1]) || 1, k = Math.sqrt(1 - h * h); gl.uniform4f(c.uAstre, vers[0] / q * k, vers[1] / q * k, h, r); } gl.uniform3fv(c.uAstreC, T.astreC); gl.uniform4f(c.uNua, ...T.nuages, T.voile ? 1 : 0); gl.uniform3fv(c.uNuaC, T.nuaC); gl.uniform3fv(c.uNuaO, T.nuaO); gl.uniform3fv(c.uVoile, T.voile || [0, 0, 0]);
  gl.bindBuffer(gl.ARRAY_BUFFER, X.coins); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.enable(gl.BLEND);
  /* 3. l'eau */
  if (decor.water.n) { const e = eau.u; gl.useProgram(eau.p); K.attribs(2); voute(e); K.setM(e.uVP, cam.vp); tex(e.uBruit, 2, X.tex); gl.uniform1f(e.uT, o.time); gl.uniform1f(e.uGlint, T.glint ?? 1); gl.uniform1f(e.uFeu, T.lave ? 1 : 0); gl.uniform3fv(e.uWA, T.waterA); gl.uniform3fv(e.uWB, T.waterB); gl.uniform3fv(e.uOeil, cam.eye); gl.uniform1f(e.uBrume, o.brume); K.drawWater(decor.water); }
  /* 4. ce qui est translucide */
  gl.useProgram(faces.p); K.attribs(4); tex(u.uSM, 0, K.sm.tex); tex(u.uSP, 1, K.sp.tex); tex(u.uBruit, 2, X.tex); K.setM(u.uM, IDENT); gl.uniform4fv(u.uInst, UN); gl.uniform1f(u.uPlat, 0); gl.uniform1f(u.uVernis, 0); K.drawFill(decor.alpha); K.drawFill(route.alpha);
  for (const i of insts) { if (i.alpha) { poser(i); K.drawFill(i.mesh.fill); K.drawFill(i.mesh.alpha); } else if (i.mesh.alpha.n) { poser(i); K.drawFill(i.mesh.alpha); } }
  /* 5. la fumée, puis les lumières, qui s'ajoutent à ce qui est derrière elles */
  if (bouffees.length || lueurs.length) { const l = lueur.u; gl.useProgram(lueur.p); K.attribs(4); K.setM(l.uVP, cam.vp); gl.uniform3fv(l.uAvant, d.avant); gl.uniform3fv(l.uDroite, d.axeX); gl.uniform3fv(l.uHaut, d.axeY); gl.uniform1f(l.uBrume, o.brume); carres(bouffees); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); carres(lueurs); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); }
  gl.activeTexture(gl.TEXTURE0); gl.depthMask(true); gl.disable(gl.BLEND);
}
