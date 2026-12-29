/* Moteur WebGL : maillages, passes de rendu (opaque, ombres, eau, contours, translucide) et caméra orthographique. */
import { ecranH, ecranL } from '../core/dom.js';
import { earclip, M4 } from '../core/math3d.js';
import { clamp, hexToRgb } from '../core/util.js';
import { boundsOf, faceCenter, faceNormal } from '../geom/primitives.js';

export function flattenParts(parts, out = []) {
  for (const p of parts) { if (!p) continue; if (p.isGroup) flattenParts(p.subParts, out); else out.push(p); }
  return out;
}

/* Applique une transformation de points à des pièces (rotation, translation, miroir…) */
export function transformParts(parts, fn) {
  return flattenParts(parts).map(p => {
    const faces = p.faces.map(f => {
      const verts = f.verts.map(fn);
      return { ...f, verts, n: faceNormal(verts), c: faceCenter(verts) };
    });
    return { ...p, faces, ...boundsOf(faces) };
  });
}

export const placeParts = (parts, dx, dy, ang = 0, s = 1, dz = 0) => {
  const c = Math.cos(ang), sn = Math.sin(ang);
  return transformParts(parts, v => [dx + (v[0] * c - v[1] * sn) * s, dy + (v[0] * sn + v[1] * c) * s, dz + v[2] * s]);
};

/* « Nature » d'une face, déduite de sa couleur : 1 chaussée, 2 trottoir/pavés, 3 vitre ou lumière (s'allume la nuit). Et 4, à donner soi-même (face.kind) : un néon, qui garde sa couleur dans la nuit */
export const KIND_BY_COLOR = {
  '#d5dce3': 1, '#e9dcc0': 1, '#eadfc8': 1, '#ffffff': 1, '#e2ddd4': 1,
  '#efeadf': 2, '#dfd6c5': 2, '#e7e2d5': 2, '#cfc7b8': 2, '#e3e4de': 2,
  '#93c5fd': 3, '#bae6fd': 3, '#fef08a': 3, '#e0f2fe': 3, '#fde68a': 3
};

/* Lisser une pièce : à chaque sommet, la moyenne des orientations des faces qui s'y rejoignent, tant qu'elles se suivent en douceur (moins de 60° entre elles) ; un cube garde ses arêtes, une boule n'a plus de facettes.
   Rend, pour chaque face, une orientation par sommet. */
const DOUX = 0.5;
function lisser(faces) {
  const N = faces.map(f => f.n || faceNormal(f.verts)); if (faces.length < 7) return faces.map((f, i) => f.verts.map(() => N[i]));
  const cle = v => Math.round(v[0] * 400) * 73856093 ^ Math.round(v[1] * 400) * 19349663 ^ Math.round(v[2] * 400) * 83492791, au = new Map(); faces.forEach((f, i) => { for (const v of f.verts) { const k = cle(v), L = au.get(k); if (!L) au.set(k, [i]); else if (L[L.length - 1] !== i) L.push(i); } });
  return faces.map((f, i) => { const n = N[i]; return f.verts.map(v => { let x = 0, y = 0, z = 0; for (const j of au.get(cle(v))) { const m = N[j]; if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] > DOUX) { x += m[0]; y += m[1]; z += m[2]; } } const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }); });
}

/* o (la course, kart/batir.js) : lisse, lisser les surfaces courbes ; ombre(x, y, z), ce qui assombrit un sommet près du sol ; uv, garder la place de chaque sommet sur la route (f.uv). Une face peut avoir une couleur par sommet (f.cols), ou une transparence par sommet (f.alphas : une nappe de lumière, une ombre douce). */
export function buildMeshData(parts, o = {}) {
  const fill = [], alpha = [], line = [], water = [], uv = [];
  for (const p of flattenParts(parts)) {
    const lisse = o.lisse && !p.facettes ? lisser(p.faces) : null;
    for (let k = 0; k < p.faces.length; k++) {
      const f = p.faces[k];
      const v = f.verts; if (!v || v.length < 3) continue;
      const a = (f.alpha ?? 1) * (p.alpha ?? 1);
      if (f.water) {
        const id = f.concave && v.length > 4 ? earclip(v) : null;
        const put = q => water.push(q[0], q[1], q[2], a);
        if (id) for (const i of id) put(v[i]); else for (let i = 1; i < v.length - 1; i++) { put(v[0]); put(v[i]); put(v[i + 1]); }
        continue;
      }
      const col = hexToRgb(f.color), n = f.n || faceNormal(v);
      /* sway (feuillages) : le sommet bouge avec le vent. Marqué par 0,25 ajouté au genre de la face, et par un côté ±2 sur ses contours. */
      const sway = f.sway || p.sway, kind = (f.kind ?? (KIND_BY_COLOR[(f.color || '').toLowerCase()] || 0)) + (sway ? 0.25 : 0), e = sway ? 2 : 1;
      const dst = a < 0.99 || f.alphas ? alpha : fill;
      const r = col[0] / 255, g = col[1] / 255, b = col[2] / 255;
      const cols = f.cols && f.cols.map(c => hexToRgb(c).map(q => q / 255)), put = i => { const q = v[i], m = lisse ? lisse[k][i] : n, c = cols ? cols[i] : [r, g, b], s = o.ombre && kind !== 6 && kind < 2.5 ? o.ombre(q[0], q[1], q[2]) : 1; dst.push(q[0], q[1], q[2], m[0], m[1], m[2], c[0] * s, c[1] * s, c[2] * s, f.alphas ? f.alphas[i] : a, kind); if (o.uv) uv.push(f.uv ? f.uv[i][0] : 0, f.uv ? f.uv[i][1] : 0); };
      if (f.concave && v.length > 4) { const id = earclip(v); for (const i of id) put(i); }
      else for (let i = 1; i < v.length - 1; i++) { put(0); put(i); put(i + 1); }
      if (o.sansTrait) continue;
      if ((f.smooth && !f.rib) || f.noEdge || p.noEdge) continue;
      for (let i = 0; i < v.length; i++) {
        const A = v[i], B = v[(i + 1) % v.length];
        line.push(A[0], A[1], A[2], B[0], B[1], B[2], e, A[0], A[1], A[2], B[0], B[1], B[2], -e, B[0], B[1], B[2], A[0], A[1], A[2], -e,
                  A[0], A[1], A[2], B[0], B[1], B[2], -e, B[0], B[1], B[2], A[0], A[1], A[2], e, B[0], B[1], B[2], A[0], A[1], A[2], -e);
      }
    }
  }
  return { fill, alpha, line, water, uv };
}

export const GLR = (() => {
  let lite = false, finesse = 1;   /* affichage léger : résolution normale (pas de rétina) et sans ombres portées ; finesse : la course la baisse quand l'appareil peine (kart/scene.js) */
  let gl = null, pf = null, pl = null, pw = null, ps = null, pk = null, pd = null, skyBuf = null, canvas = null, W = 1, H = 1, dpr = 1;
  const U = {}, UL = {}, UW = {}, US = {}, UK = {}, UD = {}, sm = { tex: null, fbo: null, ok: false, key: null }, sp = { tex: null, fbo: null, ok: false };   /* sm : la carte d'ombre du décor ; sp : celle de ce qui bouge, tout près (o.proche) */
  /* vent : un sommet de feuillage oscille, d'autant plus qu'il est haut ; la même fonction sert aux faces et à leurs contours */
  const SWAY = `uniform vec2 uWind;
    vec3 sway(vec3 p, float k){ float h = clamp(p.z - 0.3, 0.0, 1.0) * k * uWind.y; p.x += h * 0.03 * sin(uWind.x * 1.7 + p.x * 0.9 + p.y * 1.3); p.y += h * 0.018 * cos(uWind.x * 1.3 + p.y * 1.1); return p; }`;
  /* Ombres portées : SM_Z = plus grande hauteur ; la carte d'ombre est une « carte des hauteurs vue du soleil ».
     Un point (x, y, z) s'y lit en (x + sun.x·z, y + sun.y·z) : s'il y a là quelque chose de plus haut que lui, il est à l'ombre. */
  const SM_Z = '10.0', SM_SIZE = 2048, SP_SIZE = 1024;
  const VS_F = `attribute vec3 aPos; attribute vec3 aNor; attribute vec4 aCol; attribute float aKind;
    uniform mat4 uVP, uM; uniform vec4 uInst; uniform vec2 uSun;
    varying vec3 vN; varying vec4 vC; varying vec2 vW; varying float vK; varying vec3 vS; varying vec3 vSunDir;
    ${SWAY}
    void main(){ vec4 w = uM * vec4(aPos, 1.0); w.xyz = sway(w.xyz, step(0.1, fract(aKind))); vW = w.xy; vN = mat3(uM) * aNor; vC = aCol * uInst; vK = aKind;
      vS = vec3(w.x + uSun.x * w.z, w.y + uSun.y * w.z, w.z); vSunDir = normalize(vec3(-uSun.x, -uSun.y, 1.0)); gl_Position = uVP * w; }`;
  const VS_D = `attribute vec3 aPos; uniform mat4 uM; uniform vec2 uSun; uniform vec3 uBox; varying float vZ;   /* uBox : le milieu de la carte, son demi-côté */
    void main(){ vec3 w = (uM * vec4(aPos, 1.0)).xyz; vZ = w.z; gl_Position = vec4((w.xy + uSun * w.z - uBox.xy) / uBox.z, 1.0 - clamp(w.z / ${SM_Z}, 0.0, 1.0) * 2.0, 1.0); }`;
  const FS_D = `precision highp float; varying float vZ;
    void main(){ float h = clamp(vZ / ${SM_Z}, 0.0, 1.0) * 255.0; gl_FragColor = vec4(floor(h) / 255.0, fract(h), 0.0, 1.0); }`;
  const FS_F = `#ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    uniform vec3 uL; uniform int uMode; uniform vec4 uClip; uniform float uFlat, uHatch;
    uniform vec3 uTint; uniform float uSat, uSnow, uAutumn, uNight, uSepia, uSpring;
    uniform sampler2D uSM; uniform vec4 uSh; uniform vec2 uBox;
    varying vec3 vN; varying vec4 vC; varying vec2 vW; varying float vK; varying vec3 vS; varying vec3 vSunDir;
    /* la part de lumière en uv, dans une carte de n cases de côté ; la carte part du sol (0) : plus bas (plage, quais), une case vide n'est pas une ombre */
    float eclaire(sampler2D carte, vec2 uv, float n, float bias){
      vec2 p = uv * n - 0.5, f = fract(p), b0 = (floor(p) + 0.5) / n; float e = 1.0 / n, l = 0.0, z = max(vS.z, 0.0) + bias;
      for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) {
        float wx = i == -1 ? 1.0 - f.x : (i == 2 ? f.x : 1.0), wy = j == -1 ? 1.0 - f.y : (j == 2 ? f.y : 1.0); vec4 t = texture2D(carte, b0 + vec2(float(i), float(j)) * e);
        l += wx * wy * step((t.r + t.g / 255.0) * ${SM_Z}, z);
      }
      return l / 9.0;
    }
    void main(){
      if (vW.x < uClip.x || vW.y < uClip.y || vW.x > uClip.z || vW.y > uClip.w) discard;
      vec3 n = normalize(vN);
      float d = abs(dot(n, uL));
      vec3 c;
      if (uMode == 2) {
        /* encre : papier légèrement teinté de la couleur d'origine, trois tons selon l'éclairage,
           hachures seulement sur les faces non horizontales tournées vers l'ombre (croisées dans l'ombre profonde) */
        float sh = clamp(0.5 + 0.5 * dot(n, uL), 0.0, 1.0);
        c = mix(vec3(0.985, 0.982, 0.972), vC.rgb, 0.18) * (sh > 0.62 ? 1.0 : (sh > 0.38 ? 0.94 : 0.88));
        if (uHatch > 0.5 && abs(n.z) < 0.9) {   /* bâtiments et décor seulement : les personnages restent nets */
          vec2 p = gl_FragCoord.xy;
          if (sh <= 0.38) { if (mod(p.x + p.y, 8.0) < 1.2) c *= 0.7; if (sh < 0.12 && mod(p.x - p.y, 8.0) < 1.2) c *= 0.75; }
          else if (sh <= 0.62 && mod(p.x + p.y, 14.0) < 1.0) c *= 0.84;
        }
      } else {
        vec3 b = uMode == 1 ? mix(vC.rgb, vec3(0.957, 0.937, 0.902), 0.36) : vC.rgb;
        float lum = dot(b, vec3(0.3, 0.59, 0.11));
        if (uAutumn > 0.0) {
          float veg = clamp((b.g - max(b.r, b.b)) * 7.0, 0.0, 1.0);
          /* les feuillages roussissent ; les pelouses (faces à plat) jaunissent seulement un peu */
          b = mix(b, vec3(lum * 1.8, lum * 1.0, lum * 0.32), veg * uAutumn * (abs(n.z) > 0.95 ? 0.3 : 1.0));
        }
        if (uSpring > 0.0) {   /* printemps : l'herbe et les feuillages sont plus vifs */
          float veg = clamp((b.g - max(b.r, b.b)) * 7.0, 0.0, 1.0);
          b = mix(b, vec3(b.r * 0.86, b.g * 1.1, b.b * 0.8), veg * uSpring);
        }
        if (uSnow > 0.0) {
          float up = smoothstep(0.55, 0.92, abs(n.z));
          float k = vK < 0.5 ? 0.94 : (vK < 1.5 ? 0.22 : (vK < 2.5 ? 0.6 : 0.0));
          if (vK > 1.01 && vK < 1.07) k = 0.0;   /* les marques du repère (axes et nombres : sorte 1,02 ; quadrillage : 1,05) ne s'enneigent pas */
          b = mix(b, vec3(0.965, 0.975, 1.0), up * k * uSnow);
        }
        c = b * mix(0.68 + 0.42 * clamp(d, 0.0, 1.0), 1.0, uFlat) * uTint;
        float l2 = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(l2), c, uSat);
        c = mix(c, vec3(l2 * 1.12, l2 * 0.96, l2 * 0.74), uSepia);
        if (uSh.a > 0.0) {
          /* ombre portée : les seize cases voisines de la carte, pondérées selon la position : c'est la moyenne d'un carré de trois cases
             qui glisse sans à-coup. Le bord de l'ombre est un dégradé large de trois cases (ni escalier, ni pointillé sous un objet fin).
             La marge (bias) évite qu'une surface se fasse de l'ombre à elle-même ; elle est plus grande sur les murs,
             où une case de la carte couvre plusieurs centimètres de hauteur. */
          /* face presque parallèle aux rayons : la marge grandit (sinon elle se zèbre de sa propre ombre, comme un feuillage rond au soleil couchant) ;
             face tournée à l'opposé du soleil : elle est à l'ombre, d'un seul ton */
          float facing = dot(n, vSunDir);
          float bias = 0.03 + 0.09 * (1.0 - abs(n.z)) + 0.35 * pow(1.0 - clamp(facing, 0.0, 1.0), 3.0);
          float l = eclaire(uSM, (vS.xy - uBox.x) / (2.0 * uBox.y) + 0.5, ${SM_SIZE}.0, bias);
          l *= smoothstep(-0.02, 0.14, facing);
          c = mix(c, uSh.rgb, uSh.a * (1.0 - l));
        }
        if (uNight > 0.0 && vK > 2.5) c = mix(c, vK > 3.5 ? vC.rgb : vec3(1.0, 0.86, 0.48), uNight);
      }
      gl_FragColor = vec4(c, vC.a * (abs(vK - 1.05) < 0.01 ? 1.0 + 1.3 * uSnow : 1.0));   /* sur la neige, le quadrillage (sorte 1,05) est tracé plus fort */
    }`;
  /* Contours épaissis à l'écran ; fonctionne en projection orthographique et en perspective */
  const VS_L = `attribute vec3 aPos; attribute vec3 aOther; attribute float aSide;
    uniform mat4 uVP, uM; uniform vec2 uView; uniform float uW;
    varying vec2 vW;
    ${SWAY}
    void main(){
      float sw = step(1.5, abs(aSide)), side = sign(aSide);
      vec4 wa = uM * vec4(aPos, 1.0); wa.xyz = sway(wa.xyz, sw); vW = wa.xy;
      vec4 wb = uM * vec4(aOther, 1.0); wb.xyz = sway(wb.xyz, sw);
      vec4 a = uVP * wa; vec4 b = uVP * wb;
      if (b.w < 0.01) b = a + (b - a) * ((a.w - 0.01) / max(a.w - b.w, 1e-6));
      vec2 pa = a.xy / a.w, pb = b.xy / b.w;
      vec2 d = (pb - pa) * uView; float l = length(d);
      d = l > 1e-5 ? d / l : vec2(1.0, 0.0);
      vec2 nrm = vec2(-d.y, d.x) * side * uW;
      gl_Position = vec4((pa + nrm / uView) * a.w, a.z - 0.0005 * a.w, a.w);
    }`;
  const FS_L = `#ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    uniform vec4 uCol; uniform vec4 uClip; varying vec2 vW;
    void main(){ if (vW.x < uClip.x || vW.y < uClip.y || vW.x > uClip.z || vW.y > uClip.w) discard;
      gl_FragColor = uCol; }`;
  const VS_W = `attribute vec3 aPos; attribute float aA; uniform mat4 uVP; varying vec2 vW; varying float vA;
    void main(){ vW = aPos.xy; vA = aA; gl_Position = uVP * vec4(aPos, 1.0); }`;
  /* L'eau se calcule en haute précision : ses vagues sont des sinus de (position × fréquence + temps). En précision moyenne (16 bits sur beaucoup
     de tablettes et de téléphones), ces grands nombres n'ont plus assez de chiffres : les vagues deviennent des pavés, surtout loin de l'origine, vers les bords. */
  const FS_W = `#ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    uniform float uT, uGlint; uniform vec3 uWA, uWB, uGl; uniform int uMode; uniform vec4 uClip;
    varying vec2 vW; varying float vA;
    void main(){
      if (vW.x < uClip.x || vW.y < uClip.y || vW.x > uClip.z || vW.y > uClip.w) discard;
      float w = sin(vW.x * 2.6 + uT * 1.2) * 0.5 + sin(vW.y * 3.4 - uT * 0.9 + vW.x * 0.8) * 0.5 + sin((vW.x - vW.y) * 6.1 + uT * 1.9) * 0.25;
      vec3 c = mix(uWA, uWB, clamp(0.5 + 0.32 * w, 0.0, 1.0));
      float g = sin(vW.x * 9.0 + uT * 2.2 + sin(vW.y * 5.0 + uT)) * sin(vW.y * 11.0 - uT * 1.7 + sin(vW.x * 4.0));
      c += uGl * smoothstep(0.86, 0.99, g) * 0.55 * uGlint;
      /* larges bandes claires qui glissent lentement : le reflet du ciel */
      c = mix(c, uWB * 1.1, 0.16 * smoothstep(0.25, 0.95, sin(vW.y * 1.4 + uT * 0.22 + sin(vW.x * 0.6 + uT * 0.1) * 1.3)));
      float rip = sin((vW.x + vW.y * 0.35) * 14.0 + w * 3.0 - uT * 2.6);
      c += uGl * 0.06 * smoothstep(0.9, 1.0, rip) * uGlint;
      if (uMode == 2) {
        c = vec3(0.86, 0.88, 0.91);
        float h = mod(gl_FragCoord.y + floor((w + 1.5) * 2.0) * 3.0, 7.0);
        if (h < 1.1) c *= 0.78;
      }
      gl_FragColor = vec4(c, vA);
    }`;
  /* Ciel en dégradé, dessiné derrière tout en vue perspective */
  const VS_K = `attribute vec2 aP; varying float vY; void main(){ vY = aP.y; gl_Position = vec4(aP, 0.999, 1.0); }`;
  const FS_K = `precision mediump float; uniform vec3 uTop, uHor, uLow; uniform float uHz; varying float vY;
    void main(){ float t = vY - uHz; vec3 c = t > 0.0 ? mix(uHor, uTop, smoothstep(0.0, 0.9, t)) : mix(uHor, uLow, smoothstep(0.0, 0.35, -t)); gl_FragColor = vec4(c, 1.0); }`;
  const VS_S = `attribute vec3 aPos; uniform mat4 uVP; varying vec2 vW; void main(){ vW = aPos.xy; gl_Position = uVP * vec4(aPos, 1.0); }`;
  const FS_S = `precision mediump float; uniform vec4 uCol; uniform vec4 uClip; varying vec2 vW;
    void main(){ if (vW.x < uClip.x || vW.y < uClip.y || vW.x > uClip.z || vW.y > uClip.w) discard; gl_FragColor = uCol; }`;

  function prog(vs, fs, attribs) {
    const mk = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    attribs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }
  const uni = (p, store, names) => { for (const k of names) store[k] = gl.getUniformLocation(p, k); };
  function creerCarte(c, taille) {
    c.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, c.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, taille, taille, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const depth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depth); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, taille, taille);
    c.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, c.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c.tex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
    c.ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function init(cv) {
    canvas = cv;
    gl = cv.getContext('webgl', { antialias: true, alpha: false }) || cv.getContext('experimental-webgl');
    if (!gl) return false;
    pf = prog(VS_F, FS_F, ['aPos', 'aNor', 'aCol', 'aKind']);
    pl = prog(VS_L, FS_L, ['aPos', 'aOther', 'aSide']);
    pw = prog(VS_W, FS_W, ['aPos', 'aA']);
    ps = prog(VS_S, FS_S, ['aPos']);
    uni(pf, U, ['uVP', 'uM', 'uInst', 'uL', 'uMode', 'uClip', 'uFlat', 'uHatch', 'uTint', 'uSat', 'uSnow', 'uAutumn', 'uNight', 'uSepia', 'uSpring', 'uSun', 'uSM', 'uSh', 'uWind', 'uBox']);
    uni(pl, UL, ['uVP', 'uM', 'uView', 'uW', 'uCol', 'uClip', 'uWind']);
    /* carte d'ombre : une texture où l'on dessine les hauteurs vues du soleil (refaite quand la ville ou le soleil change) */
    pd = prog(VS_D, FS_D, ['aPos']); uni(pd, UD, ['uSun', 'uBox', 'uM']);
    creerCarte(sm, SM_SIZE); creerCarte(sp, SP_SIZE);
    uni(pw, UW, ['uVP', 'uT', 'uGlint', 'uWA', 'uWB', 'uGl', 'uMode', 'uClip']);
    uni(ps, US, ['uVP', 'uCol', 'uClip']);
    pk = prog(VS_K, FS_K, ['aP']);
    uni(pk, UK, ['uTop', 'uHor', 'uLow', 'uHz']);
    skyBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }
  function buf(arr, stride) {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
    return { b, n: arr.length / stride };
  }
  function mesh(parts, o) {
    const d = buildMeshData(parts, o);
    return { fill: buf(d.fill, 11), alpha: buf(d.alpha, 11), line: buf(d.line, 7), water: buf(d.water, 4), uv: d.uv.length ? buf(d.uv, 2) : null, tris: (d.fill.length + d.alpha.length) / 33 };
  }
  /* polygones d'ombre : liste de tableaux de sommets [x,y,z] (convexes) */
  function shadowMesh(polys) {
    const arr = [];
    for (const v of polys) for (let i = 1; i < v.length - 1; i++) arr.push(...v[0], ...v[i], ...v[i + 1]);
    return buf(arr, 3);
  }
  function free(m) { if (!m) return; if (m.b) { gl.deleteBuffer(m.b); return; } for (const k of ['fill', 'alpha', 'line', 'water', 'uv']) if (m[k]) gl.deleteBuffer(m[k].b); }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 2) * finesse;
    W = ecranL(); H = ecranH();
    const w = Math.floor(W * dpr), h = Math.floor(H * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    return { W, H, dpr };
  }
  const mat = new Float32Array(16);
  const setM = (loc, m) => { mat.set(m); gl.uniformMatrix4fv(loc, false, mat); };
  const attribs = n => { for (let i = 0; i < 4; i++) { if (i < n) gl.enableVertexAttribArray(i); else gl.disableVertexAttribArray(i); } };
  function drawFill(b) {
    if (!b.n) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, b.b);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 24);
    gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 44, 40);
    gl.drawArrays(gl.TRIANGLES, 0, b.n);
  }
  function drawLine(b) {
    if (!b.n) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, b.b);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
    gl.drawArrays(gl.TRIANGLES, 0, b.n);
  }
  function drawWater(b) {
    if (!b.n) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, b.b);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12);
    gl.drawArrays(gl.TRIANGLES, 0, b.n);
  }
  const IDENT = M4.I(), ONE = [1, 1, 1, 1], NOCLIP = [-1e4, -1e4, 1e4, 1e4];
  /* statics : [{mesh}] ; insts : [{mesh, M, tint, flat?, noLine?, alpha?, air?}] (air : vole, donc pas découpé au bord de la ville comme une voiture qui en sort) ; o.T = ambiance */
  /* dessine les hauteurs des bâtiments et du décor vues du soleil ; seulement si la ville ou le soleil a changé */
  const box = size => [size / 2, size / 2 + 5];   /* le carré que couvre la carte d'ombre : son milieu, son demi-côté (le monde, et cinq carreaux autour pour les ombres longues) */
  function shadowMap(statics, sun, size) {
    const key = statics.length && statics[0].mesh.fill.b;
    if (sm.key === key && sm.sx === sun[0] && sm.sy === sun[1]) return;
    sm.key = key; sm.sx = sun[0]; sm.sy = sun[1];
    gl.bindFramebuffer(gl.FRAMEBUFFER, sm.fbo); gl.viewport(0, 0, SM_SIZE, SM_SIZE);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pd); attribs(1); gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform2f(UD.uSun, sun[0], sun[1]); { const [c, d] = box(size); gl.uniform3f(UD.uBox, c, c, d); } setM(UD.uM, IDENT);
    for (const s of statics) { const b = s.mesh.fill; if (!b.n) continue; gl.bindBuffer(gl.ARRAY_BUFFER, b.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.drawArrays(gl.TRIANGLES, 0, b.n); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  /* pareil, à chaque image, pour ce qui bouge dans le carré [x, y, demi-côté] : la course (render/gl-course.js) */
  function nearMap(insts, sun, [x, y, r]) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, sp.fbo); gl.viewport(0, 0, SP_SIZE, SP_SIZE); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pd); attribs(1); gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform2f(UD.uSun, sun[0], sun[1]); gl.uniform3f(UD.uBox, x, y, r);
    for (const it of insts) { const b = it.mesh.fill; if (it.alpha || it.flat || !b.n || Math.abs(it.M[12] - x) > r + 2 || Math.abs(it.M[13] - y) > r + 2) continue; setM(UD.uM, it.M); gl.bindBuffer(gl.ARRAY_BUFFER, b.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.drawArrays(gl.TRIANGLES, 0, b.n); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function frame(cam, o, statics, insts, shadow) {
    const VW = o.view || canvas.width, VH = o.view || canvas.height;   /* view : un carré de view pixels dans le coin (ui/vitrine.js) */
    const T = o.T, ink = o.mode === 2, shaded = !lite && sm.ok && !ink && T.shadow > 0;
    if (shaded) shadowMap(statics, T.sun, o.size);
    gl.viewport(0, 0, VW, VH);
    gl.clearColor(T.bg[0], T.bg[1], T.bg[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const sky = cam.persp && skyColors(T);
    if (sky) {
      gl.useProgram(pk); attribs(1); gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
      gl.uniform3fv(UK.uTop, sky.top); gl.uniform3fv(UK.uHor, sky.hor); gl.uniform3fv(UK.uLow, sky.low); gl.uniform1f(UK.uHz, cam.horizonNdc);
      gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
    }
    /* 1. faces opaques */
    gl.useProgram(pf); attribs(4);
    setM(U.uVP, cam.vp); gl.uniform3fv(U.uL, T.light); gl.uniform1i(U.uMode, o.mode);
    gl.uniform3fv(U.uTint, T.tint); gl.uniform1f(U.uSat, T.sat ?? 1); gl.uniform1f(U.uSnow, T.snow || 0);
    gl.uniform1f(U.uAutumn, T.autumn || 0); gl.uniform1f(U.uNight, T.night || T.glow || 0); gl.uniform1f(U.uSepia, T.sepia || 0); gl.uniform1f(U.uSpring, T.spring || 0);
    gl.uniform2f(U.uSun, T.sun[0], T.sun[1]); gl.uniform2f(U.uBox, ...box(o.size || 18)); gl.uniform2f(U.uWind, o.time, o.wind ?? 1);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sm.tex); gl.uniform1i(U.uSM, 0);
    gl.uniform4f(U.uSh, T.shadowCol[0], T.shadowCol[1], T.shadowCol[2], shaded ? Math.min(0.5, T.shadow * 2.2) : 0);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
    gl.disable(gl.BLEND); gl.depthMask(true);
    setM(U.uM, IDENT); gl.uniform4fv(U.uInst, ONE); gl.uniform4fv(U.uClip, NOCLIP); gl.uniform1f(U.uFlat, 0);
    gl.uniform1f(U.uHatch, 1);
    for (const s of statics) drawFill(s.mesh.fill);
    gl.uniform1f(U.uHatch, 0);
    for (const it of insts) {
      if (it.alpha) continue;
      gl.uniform4fv(U.uClip, it.air ? NOCLIP : o.clip || NOCLIP);
      setM(U.uM, it.M); gl.uniform4fv(U.uInst, it.tint || ONE); gl.uniform1f(U.uFlat, it.flat ? 1 : 0);
      drawFill(it.mesh.fill);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.enable(gl.BLEND);
    /* 2. ombres portées (une seule couche, même là où elles se chevauchent) */
    if (!lite && !shaded && shadow && shadow.n && T.shadow > 0) {   /* ancienne ombre plaquée au sol : seulement quand la carte d'ombre ne sert pas (rendu encre) */
      gl.useProgram(ps); attribs(1);
      setM(US.uVP, cam.vp); gl.uniform4fv(US.uCol, [T.shadowCol[0], T.shadowCol[1], T.shadowCol[2], ink ? 0.1 : T.shadow]); gl.uniform4fv(US.uClip, NOCLIP);
      gl.depthFunc(gl.LESS); gl.depthMask(true);
      gl.bindBuffer(gl.ARRAY_BUFFER, shadow.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0); gl.drawArrays(gl.TRIANGLES, 0, shadow.n);
      gl.depthFunc(gl.LEQUAL);
    }
    /* 3. eau animée */
    gl.depthMask(false);
    gl.useProgram(pw); attribs(2);
    setM(UW.uVP, cam.vp); gl.uniform1f(UW.uT, o.time); gl.uniform1f(UW.uGlint, T.glint ?? 1); gl.uniform1i(UW.uMode, o.mode);
    gl.uniform3fv(UW.uWA, T.waterA); gl.uniform3fv(UW.uWB, T.waterB); gl.uniform3fv(UW.uGl, T.glintCol); gl.uniform4fv(UW.uClip, o.clip || NOCLIP);
    for (const s of statics) if (s.mesh.water) drawWater(s.mesh.water);
    /* 4. contours */
    gl.useProgram(pl); attribs(3);
    setM(UL.uVP, cam.vp); gl.uniform2f(UL.uView, VW, VH); gl.uniform2f(UL.uWind, o.time, o.wind ?? 1);
    gl.uniform1f(UL.uW, (ink ? 1.25 : 0.8) * dpr);
    gl.uniform4fv(UL.uCol, ink ? [0.11, 0.13, 0.15, 0.95] : T.lineCol);
    if (!o.noLines) {
      setM(UL.uM, IDENT); gl.uniform4fv(UL.uClip, NOCLIP);
      for (const s of statics) drawLine(s.mesh.line);
      for (const it of insts) { if (it.noLine || it.alpha) continue; gl.uniform4fv(UL.uClip, it.air ? NOCLIP : o.clip || NOCLIP); setM(UL.uM, it.M); drawLine(it.mesh.line); }
    }
    /* 5. faces translucides */
    gl.useProgram(pf); attribs(4);
    setM(U.uM, IDENT); gl.uniform4fv(U.uInst, ONE); gl.uniform4fv(U.uClip, NOCLIP); gl.uniform1f(U.uFlat, 0);
    for (const s of statics) drawFill(s.mesh.alpha);
    for (const it of insts) {
      gl.uniform4fv(U.uClip, it.air ? NOCLIP : o.clip || NOCLIP);
      if (!it.alpha) { if (it.mesh.alpha.n) { setM(U.uM, it.M); gl.uniform4fv(U.uInst, it.tint || ONE); gl.uniform1f(U.uFlat, 0); drawFill(it.mesh.alpha); } continue; }
      setM(U.uM, it.M); gl.uniform4fv(U.uInst, it.tint || ONE); gl.uniform1f(U.uFlat, it.flat ? 1 : 0);
      drawFill(it.mesh.fill); drawFill(it.mesh.alpha);
    }
    gl.depthMask(true); gl.disable(gl.BLEND);
  }
  const setLite = v => { lite = !!v; }, setFinesse = v => { finesse = v; };
  /* ce que le rendu de la course (render/gl-course.js) partage avec celui-ci */
  const coulisses = () => ({ gl, canvas, lite, sm, sp, prog, uni, setM, attribs, drawFill, drawWater, shadowMap, nearMap, sway: SWAY, SM_Z, SM_SIZE, SP_SIZE });
  return { init, mesh, shadowMesh, free, resize, frame, setLite, setFinesse, coulisses, get size() { return { W, H, dpr }; }, get canvas() { return canvas; } };
})();

/* Caméra orthographique : mêmes conventions que l'original (+X à droite, +Y vers le haut en vue 2D) */
/* Couleurs du ciel d'une ambiance : T.sky = [haut, horizon] si fourni, sinon déduites du fond */
export function skyColors(T) {
  const bg = T.bg, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const top = T.sky ? T.sky[0] : (T.night ? mix(bg, [0.02, 0.03, 0.1], 0.5) : mix(bg, [0.36, 0.58, 0.9], 0.55));
  const hor = T.sky ? T.sky[1] : (T.night ? mix(bg, [0.2, 0.25, 0.42], 0.6) : mix(bg, [1, 1, 1], 0.4));
  return { top, hor, low: mix(bg, [0, 0, 0], 0.12) };
}

export function makeCamera(yaw, pitch, cx, cy, cz, scale, ox, oy, W, H) {
  const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const right = [cyw, -syw, 0], up = [syw * sp, cyw * sp, cp], eye = [-syw * cp, -cyw * cp, sp];
  const sx = scale * 2 / W, sy = scale * 2 / H, D = 60;
  const dr = cx * right[0] + cy * right[1] + cz * right[2];
  const du = cx * up[0] + cy * up[1] + cz * up[2];
  const de = cx * eye[0] + cy * eye[1] + cz * eye[2];
  const vp = [right[0] * sx, up[0] * sy, -eye[0] / D, 0, right[1] * sx, up[1] * sy, -eye[1] / D, 0,
              right[2] * sx, up[2] * sy, -eye[2] / D, 0, (ox * 2 / W - 1) - dr * sx, (1 - oy * 2 / H) - du * sy, de / D, 1];
  return {
    yaw, pitch, cx, cy, cz, scale, ox, oy, right, up, eye, vp,
    scaleAt: () => scale,   /* vue de dessus : la même échelle partout */
    proj(wx, wy, wz) {
      const dx = wx - cx, dy = wy - cy, dz = wz - cz;
      return { x: ox + (dx * right[0] + dy * right[1]) * scale, y: oy - (dx * up[0] + dy * up[1] + dz * up[2]) * scale };
    },
    /* segment projeté (en orthographique, rien n'est jamais derrière la caméra) */
    projSeg(a, b) { return [this.proj(a[0], a[1], a[2]), this.proj(b[0], b[1], b[2])]; },
    unproj(sx2, sy2, zT = 0) {
      const rx = (sx2 - ox) / scale, uy = -(sy2 - oy) / scale;
      const t = (uy - (zT - cz) * cp) / Math.max(0.18, sp);
      return { x: cx + rx * cyw + t * syw, y: cy - rx * syw + t * cyw };
    }
  };
}

/* Caméra en perspective (vue « derrière le détective »).
   eye : position de l'œil, look : point visé, fovy : angle de vue vertical (radians), W × H : taille de l'écran en pixels.
   Mêmes services que makeCamera : vp (matrice), proj, projSeg, unproj, scale (pixels par unité au point visé), pitch. */
export function makePerspCamera(eye, look, fovy, W, H) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const f = norm(sub(look, eye)), r = norm(cross(f, [0, 0, 1])), u = cross(r, f);
  const near = 0.05, far = 90, t = 1 / Math.tan(fovy / 2), asp = W / H, NEAR_CLIP = 0.08;
  const V = [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1];
  const P = [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
  const vp = M4.mul2(P, V);
  const depth = p => dot(sub(p, eye), f);
  const toScreen = p => {
    const x = vp[0] * p[0] + vp[4] * p[1] + vp[8] * p[2] + vp[12], y = vp[1] * p[0] + vp[5] * p[1] + vp[9] * p[2] + vp[13];
    const w = vp[3] * p[0] + vp[7] * p[1] + vp[11] * p[2] + vp[15];
    return { x: (x / w + 1) / 2 * W, y: (1 - y / w) / 2 * H };
  };
  const h = norm([f[0], f[1], 0]), hz = toScreen([eye[0] + h[0] * 1000, eye[1] + h[1] * 1000, eye[2]]);
  return {
    persp: true, vp, eye, depth, rayon: { avant: f, droite: r.map(v => v * asp / t), haut: u.map(v => v / t), axeX: r, axeY: u },   /* ce que regarde un point de l'écran : avant + x · droite + y · haut */
    pitch: Math.asin(clamp(-f[2], -1, 1)),
    scale: H / (2 * Math.tan(fovy / 2) * Math.hypot(...sub(look, eye))),
    horizonNdc: clamp(1 - 2 * hz.y / H, -1.5, 1.5),
    /* un point derrière la caméra est renvoyé très loin hors de l'écran (behind = true) */
    scaleAt: (x, y, z) => H / (2 * Math.tan(fovy / 2) * Math.max(depth([x, y, z]), NEAR_CLIP)),   /* pixels par unité à cet endroit : tout rapetisse avec la distance */
    proj(x, y, z) { const p = [x, y, z]; if (depth(p) < NEAR_CLIP) return { x: -1e5, y: -1e5, behind: true }; return toScreen(p); },
    projSeg(a, b) {
      const da = depth(a), db = depth(b);
      if (da < NEAR_CLIP && db < NEAR_CLIP) return null;
      if (da < NEAR_CLIP) { const k = (NEAR_CLIP - da) / (db - da); a = a.map((v, i) => v + (b[i] - v) * k); }
      else if (db < NEAR_CLIP) { const k = (NEAR_CLIP - db) / (da - db); b = b.map((v, i) => v + (a[i] - v) * k); }
      return [toScreen(a), toScreen(b)];
    },
    unproj(sx, sy, zT = 0) {
      const nx = sx / W * 2 - 1, ny = 1 - sy / H * 2, k = 1 / t;
      const d = [f[0] + (r[0] * nx * asp + u[0] * ny) * k, f[1] + (r[1] * nx * asp + u[1] * ny) * k, f[2] + (r[2] * nx * asp + u[2] * ny) * k];
      if (d[2] > -1e-4) return { x: eye[0] + h[0] * 40, y: eye[1] + h[1] * 40 };
      const s2 = (zT - eye[2]) / d[2];
      return { x: eye[0] + d[0] * s2, y: eye[1] + d[1] * s2 };
    }
  };
}
