/* Les programmes graphiques de la course (render/gl-course.js) : les faces (matières de la route et du terrain, lumière, ombres, vernis, brume), le ciel, l'eau, les lueurs.
   Tout ce qui est « grain » vient d'une seule petite texture de bruit, qui se répète sans couture (uBruit) : r, des nuages doux ; g, un grain fin ; b, la distance au bord d'une cellule (fissures, pavés irréguliers) ; a, la distance à son centre (cailloux, reflets au fond de l'eau). */
const PRECIS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
`;
/* le ciel vu dans la direction d (sans l'astre ni les nuages) : sert au ciel, aux reflets et à la brume */
const CIEL = `uniform vec3 uTop, uHor, uSoleil, uVersSoleil;
  vec3 voute(vec3 d){ float e = clamp(d.z, 0.0, 1.0); vec3 c = mix(uHor, uTop, smoothstep(0.0, 0.62, e)); return c + uSoleil * 0.22 * pow(max(dot(normalize(vec3(d.xy, d.z * 0.6)), uVersSoleil), 0.0), 5.0); }
`;
const BRUME = `uniform float uBrume; float clair(float d){ float q = d * uBrume; return exp(-q * q); }
`;
export const MATIERES = ['bitume', 'neige', 'terre', 'paves', 'chocolat', 'lave', 'sable', 'mouille', 'verre', 'atelier'];   /* la matière de la chaussée (piste.matiere, kart/circuits.js) ; l'ordre est celui des numéros du programme */

export const VS_FACES = (sway) => `attribute vec3 aPos; attribute vec3 aNor; attribute vec4 aCol; attribute float aKind; attribute vec2 aUV;
  uniform mat4 uVP, uM; uniform vec4 uInst; uniform vec2 uSun;
  varying vec3 vN, vP, vS; varying vec4 vC; varying float vK, vD; varying vec2 vUV;
  ${sway}
  void main(){ vec4 w = uM * vec4(aPos, 1.0); w.xyz = sway(w.xyz, step(0.1, fract(aKind))); vP = w.xyz; vN = mat3(uM) * aNor; vC = aCol * uInst; vK = floor(aKind + 0.05); vUV = aUV;
    vS = vec3(w.xy + uSun * w.z, w.z); gl_Position = uVP * w; vD = gl_Position.w; }`;

export const FS_FACES = (SM_Z, SM_SIZE, SP_SIZE) => `${PRECIS}
  uniform sampler2D uSM, uSP, uBruit; uniform vec2 uBox; uniform vec3 uProche;
  uniform vec3 uOeil, uTint, uCielL, uSolL, uBordC, uJoint; uniform vec4 uRoute, uSol; uniform float uOmbres, uNuit, uT, uVernis, uPlat, uPres, uCaustique, uChaussee;
  ${CIEL}${BRUME}
  varying vec3 vN, vP, vS; varying vec4 vC; varying float vK, vD; varying vec2 vUV;
  float eclaire(sampler2D carte, vec2 uv, float n, float bias){   /* la même moyenne de seize cases que dans les villes (render/gl.js) */
    vec2 p = uv * n - 0.5, f = fract(p), b0 = (floor(p) + 0.5) / n; float e = 1.0 / n, l = 0.0, z = max(vS.z, 0.0) + bias;
    for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) {
      float wx = i == -1 ? 1.0 - f.x : (i == 2 ? f.x : 1.0), wy = j == -1 ? 1.0 - f.y : (j == 2 ? f.y : 1.0); vec4 t = texture2D(carte, b0 + vec2(float(i), float(j)) * e);
      l += wx * wy * step((t.r + t.g / 255.0) * ${SM_Z}, z); }
    return l / 9.0;
  }
  /* un appareil de pierres de a sur b, une rangée sur deux décalée : x, la distance au joint ; y, un nombre propre à chaque pierre */
  vec2 pierres(vec2 p, vec2 t, float decale){ float r = floor(p.y / t.y); p.x += r * t.x * decale; vec2 c = floor(p / t), q = (p / t - c) * t; float e = min(min(q.x, t.x - q.x), min(q.y, t.y - q.y)); return vec2(e, fract(sin(dot(c, vec2(12.9898, 78.233))) * 43.5453)); }
  void route(inout vec3 b, inout vec3 n, inout float gloss, inout vec3 lueur){
    vec2 u = vUV; float m = uRoute.x, w = uRoute.y, pres = clamp(1.0 - vD / 26.0, 0.0, 1.0);
    vec4 A = texture2D(uBruit, u * vec2(0.35, 0.5)), B = texture2D(uBruit, u * vec2(0.045, 0.09)), G = texture2D(uBruit, u * 1.6);
    float grain = (G.g - 0.5) * pres, tache = B.r - 0.5, blanc = smoothstep(0.75, 0.95, min(b.r, min(b.g, b.b)));   /* blanc : la peinture ; elle s'use, mais ne prend pas le motif */
    float roues = 0.0; { float f = 2.0 * w / uRoute.z, q = abs(fract((u.y + w) / f) - 0.5) * f; roues = (1.0 - smoothstep(0.05, 0.16, abs(q - 0.2))) * (0.6 + 0.8 * B.r); }   /* là où passent les roues, au milieu de chaque file */
    if (m < 1.5) {   /* bitume ; neige */
      float fente = (1.0 - smoothstep(0.0, 0.05, texture2D(uBruit, u * 0.16 + 0.3).b)) * smoothstep(0.5, 0.62, texture2D(uBruit, u * 0.05).r);
      b *= 1.0 + 0.3 * grain + 0.26 * tache - 0.1 * roues - 0.24 * fente; gloss = 0.1 + 0.12 * roues;
      if (m > 0.5) { float g = smoothstep(0.56, 0.72, B.r + 0.24 * A.r + 0.1 * grain - 0.16 * roues); b = mix(b, uBordC, 0.55 * g * (1.0 - blanc)); }
    } else if (m < 2.5) {   /* terre battue : des ornières, des cailloux */
      float c = 1.0 - smoothstep(0.10, 0.2, texture2D(uBruit, u * 0.62).a); b *= 1.0 + 0.4 * grain + 0.5 * tache - 0.2 * roues; b = mix(b, b * (1.12 + 0.4 * (A.r - 0.5)), c); n.xy += (A.rg - 0.5) * 0.35;
      float f = smoothstep(0.62, 0.74, B.r); b *= 1.0 - 0.28 * f; gloss = 0.5 * f;
    } else if (m < 3.5) {   /* dalles de pierre */
      vec2 p = pierres(u, vec2(0.92, 0.5), 0.5); b *= 0.88 + 0.24 * p.y + 0.3 * grain + 0.2 * tache; float j = smoothstep(0.012, 0.045, p.x); b = mix(mix(b, uJoint, 0.75), b, max(j, blanc)); b *= 1.0 - 0.14 * (1.0 - smoothstep(0.04, 0.14, p.x)) * j; gloss = 0.06;
    } else if (m < 4.5) {   /* une tablette de chocolat */
      vec2 p = pierres(u, vec2(0.5), 0.0); float k = smoothstep(0.02, 0.1, p.x); b *= (0.74 + 0.3 * k + 0.05 * p.y) * (1.0 + 0.1 * tache); b = mix(b, b * 1.18, (1.0 - smoothstep(0.1, 0.13, p.x)) * k * (1.0 - blanc)); gloss = 0.5;
    } else if (m < 5.5) {   /* basalte fendu, la braise dessous */
      float e = texture2D(uBruit, u * 0.17).b, f = 1.0 - smoothstep(0.0, 0.05, e), chaud = smoothstep(0.42, 0.66, texture2D(uBruit, u * 0.045 + vec2(uT * 0.004, 0.0)).r) * (0.75 + 0.25 * sin(uT * 1.6 + u.x * 0.7));
      b *= 0.92 + 0.4 * grain + 0.36 * tache - 0.45 * f * (1.0 - blanc); lueur += vec3(1.0, 0.33, 0.06) * f * chaud * 0.95 * (1.0 - blanc); lueur += vec3(0.5, 0.1, 0.02) * chaud * (1.0 - smoothstep(0.0, 0.16, e)) * 0.4; gloss = 0.12;
    } else if (m < 6.5) {   /* sable damé : des rides */
      float r = sin(u.x * 7.0 + 3.0 * A.r + u.y * 0.8); b *= 1.0 + 0.36 * grain + 0.24 * tache + 0.045 * r * pres - 0.09 * roues; n.x += 0.05 * r * pres;
    } else if (m < 7.5) {   /* bitume mouillé : des flaques, où la ville se reflète */
      float f = smoothstep(0.5, 0.66, B.r + 0.12 * A.r); b *= 1.0 + 0.34 * grain * (1.0 - f) + 0.2 * tache - 0.3 * f; gloss = 0.45 + 0.95 * f; n.xy *= 1.0 - f;
      float x = vP.x * 0.13 + vP.y * 0.09; vec3 e = mix(vec3(0.95, 0.2, 0.62), vec3(0.1, 0.75, 0.95), 0.5 + 0.5 * sin(x * 3.1)); lueur += e * (0.05 + 0.3 * f) * (0.35 + 0.65 * smoothstep(0.35, 0.8, texture2D(uBruit, vec2(x * 1.7, vD * 0.012)).r)) * (1.0 - blanc);
    } else if (m < 8.5) {   /* du verre, des étincelles dedans, une onde qui court */
      float e = smoothstep(0.78, 0.93, texture2D(uBruit, u * 0.7 + vec2(uT * 0.01, 0.0)).g) * (0.5 + 0.5 * sin(uT * 4.0 + G.r * 40.0)); b *= 1.0 + 0.16 * tache; lueur += (vec3(0.55) + b * 0.6) * e * pres + b * 0.4 * pow(0.5 + 0.5 * sin(u.x * 0.55 - uT * 3.4), 10.0); gloss = 0.95;
    } else {   /* le sol peint d'un atelier : de grands carreaux, des traces, un reflet */
      vec2 p = pierres(u, vec2(1.0), 0.0); b *= 1.0 + 0.16 * tache + 0.12 * grain - 0.12 * roues; b *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.02, p.x)) * (1.0 - blanc); b *= 1.0 - 0.25 * smoothstep(0.66, 0.78, texture2D(uBruit, u * 0.11 + 0.6).r); gloss = 0.55;
    }
    b *= 1.0 - blanc * 0.22 * smoothstep(0.45, 0.75, A.r + 0.4 * grain);
    float bord = smoothstep(w - 0.62, w, abs(u.y)); b = mix(b, uBordC, uRoute.w * smoothstep(0.55, 0.95, bord + 0.75 * (B.r - 0.5) + 0.7 * (A.r - 0.5) + 0.3 * grain));   /* le bas-côté déborde sur la route : sable, neige, mousse, sucre… */
  }
  void main(){
    if (uPres > 0.0 && length(vP.xy - uOeil.xy) < uPres && abs(vN.z) < 0.6) discard;   /* un poteau que la caméra frôle ne barre pas l'écran */
    vec3 V = normalize(uOeil - vP), n = normalize(vN), b = vC.rgb, lueur = vec3(0.0); if (dot(n, V) < -0.2) n = -n;
    if (vK > 4.5 && vK < 5.5) { gl_FragColor = vC; return; }   /* une lumière au loin : ni ombre ni brume */
    float gloss = uVernis, pres = clamp(1.0 - vD / 30.0, 0.0, 1.0);
    if (uChaussee > 0.5 && vK > 0.5 && (vK < 1.5 || vK > 3.5 && vK < 4.5)) route(b, n, gloss, lueur);
    else if (vK > 5.5 && vK < 6.5) {   /* le terrain */
      vec4 A = texture2D(uBruit, vP.xy * 0.045), B = texture2D(uBruit, vP.xy * 0.31), G = texture2D(uBruit, vP.xy * 1.15); float raide = smoothstep(0.12, 0.45, 1.0 - abs(n.z));
      float s = texture2D(uBruit, vec2((vP.x - vP.y) * 0.07 + 0.1 * A.r, vP.z * 0.34 + 0.12 * B.r)).r;
      b *= 1.0 + uSol.x * (0.55 * (A.r - 0.5) + 0.45 * (B.r - 0.5) + 0.9 * (B.g - 0.5) * (0.35 + 0.65 * pres) + 0.8 * (G.g - 0.5) * pres) + raide * uSol.z * (s - 0.5);
      n = normalize(n + vec3(B.g - texture2D(uBruit, vP.xy * 0.31 + vec2(0.012, 0.0)).g, B.g - texture2D(uBruit, vP.xy * 0.31 + vec2(0.0, 0.012)).g, 0.0) * uSol.y + raide * vec3(A.r - 0.5, B.r - 0.5, s - 0.5) * 0.7);
      if (uSol.w < 0.0) { float k = smoothstep(0.3, 0.62, b.r - b.b); lueur += b * k * (0.5 + 0.5 * smoothstep(0.02, 0.2, texture2D(uBruit, vP.xy * 0.16 - vec2(uT * 0.004)).b)) * 0.9; }   /* une coulée de lave éclaire toute seule */
      else lueur += uSoleil * uSol.w * smoothstep(0.80, 0.9, texture2D(uBruit, vP.xy * 2.3 + V.xy * 0.4).g) * pres;
    } else if (vK > 6.5) gloss = 0.9;   /* ce qui brille : glace, verre, métal poli */
    vec3 c;
    if (uPlat > 0.5) c = b * uTint;
    else {
      float f = dot(n, uVersSoleil), l = 1.0;
      if (uOmbres > 0.5) {
        float d = dot(n, normalize(vec3(uVersSoleil.xy, uVersSoleil.z))), bias = 0.03 + 0.09 * (1.0 - abs(n.z)) + 0.35 * pow(1.0 - clamp(d, 0.0, 1.0), 3.0);
        l = eclaire(uSM, (vS.xy - uBox.x) / (2.0 * uBox.y) + 0.5, ${SM_SIZE}.0, bias);
        if (uProche.z > 0.0 && max(abs(vS.x - uProche.x), abs(vS.y - uProche.y)) < uProche.z * 0.98) l = min(l, eclaire(uSP, (vS.xy - uProche.xy) / (2.0 * uProche.z) + 0.5, ${SP_SIZE}.0, bias - 0.018));
      }
      vec3 lum = mix(uSolL, uCielL, 0.5 + 0.5 * n.z) + uSoleil * clamp(f, 0.0, 1.0) * l; c = b * uTint * lum;
      if (uNuit > 0.0) { if (vK > 3.5 && vK < 4.5 && uChaussee < 1.5) c = mix(c, b * (0.55 + 0.5 * l), uNuit); else if (vK > 2.5 && vK < 3.5) c = mix(c, vec3(1.0, 0.84, 0.46), uNuit); }
      if (uCaustique > 0.0) { float k = min(texture2D(uBruit, vP.xy * 0.085 + uT * 0.008).b, texture2D(uBruit, vP.yx * 0.075 - uT * 0.007).b); c += uSoleil * uCaustique * (1.0 - smoothstep(0.0, 0.13, k)) * clamp(n.z, 0.0, 1.0) * (0.4 + 0.6 * l); }
      if (gloss > 0.0) { vec3 R = reflect(-V, n), H = normalize(V + uVersSoleil); float g = 0.05 + 0.6 * pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 4.0); c = mix(c, voute(vec3(R.xy, abs(R.z))), clamp(g * gloss, 0.0, 0.8)); c += uSoleil * gloss * l * (0.9 * pow(max(dot(n, H), 0.0), 70.0) + 0.12 * pow(max(dot(n, H), 0.0), 12.0)); }
      c += lueur;
    }
    c = min(c, 1.0); c = mix(c, c * c * (3.0 - 2.0 * c), 0.3); c = mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 1.07);   /* un peu de contraste, un peu de couleur */
    c = mix(voute(vec3(-V.xy, max(-V.z, 0.0) * 0.5)), c, clair(vD));
    gl_FragColor = vec4(c, vC.a);
  }`;

export const VS_CIEL = `attribute vec2 aP; uniform vec3 uDroite, uHaut, uAvant; varying vec3 vR; void main(){ vR = uAvant + aP.x * uDroite + aP.y * uHaut; gl_Position = vec4(aP, 0.99999, 1.0); }`;
/* uAstre : sa direction, sa taille (négative : une lune) ; uNua : combien de nuages (0 à 1), leur échelle, leur vitesse, un voile coloré (nébuleuse, aurore) */
export const FS_CIEL = `${PRECIS}
  uniform sampler2D uBruit; uniform vec4 uAstre, uNua; uniform vec3 uNuaC, uNuaO, uVoile, uAstreC; uniform float uT, uEtoiles;
  ${CIEL}
  varying vec3 vR;
  void main(){
    vec3 d = normalize(vR), c = voute(d); float e = d.z;
    if (uNua.w > 0.0 && e > 0.0) { vec2 p = d.xy / (e + 0.5) * 0.3; float a = texture2D(uBruit, p * vec2(1.0, 1.2) + vec2(uT * 0.0012, 0.0)).r, b = texture2D(uBruit, p * 2.6 + a * 0.3).r; c += (uVoile * smoothstep(0.42, 0.8, a) + uVoile.brg * 0.8 * smoothstep(0.5, 0.85, b)) * uNua.w * smoothstep(0.02, 0.3, e); }
    if (uEtoiles > 0.0 && e > 0.0) { vec2 p = d.xy / (e + 0.45); float a = texture2D(uBruit, p * 1.55).g, b = texture2D(uBruit, p * 0.83 + 0.37).g; c += vec3(1.0, 0.97, 0.9) * uEtoiles * smoothstep(0.02, 0.2, e) * (smoothstep(0.82, 0.93, a) * (0.7 + 0.3 * sin(uT * 2.0 + p.x * 60.0)) + 0.9 * smoothstep(0.86, 0.93, b)); }
    float s = dot(d, uAstre.xyz), r = abs(uAstre.w);
    if (uAstre.w > 0.0) { float k = max(s, 0.0); c += uAstreC * (0.5 * pow(k, 28.0) + 0.6 * pow(k, 260.0)); c = mix(c, vec3(1.0, 0.985, 0.92), smoothstep(cos(r), cos(r * 0.86), s)); }
    else if (uAstre.w < 0.0) { float k = max(s, 0.0); c += uAstreC * (0.22 * pow(k, 14.0) + 0.3 * pow(k, 90.0)); vec3 x = normalize(cross(uAstre.xyz, vec3(0.0, 0.0, 1.0))), y = cross(x, uAstre.xyz); vec2 q = vec2(dot(d, x), dot(d, y)) / r; float t = texture2D(uBruit, q * 0.1 + 0.2).r, u = smoothstep(0.24, 0.1, texture2D(uBruit, q * 0.17).a); c = mix(c, uAstreC * (1.06 - 0.3 * smoothstep(0.42, 0.62, t) - 0.12 * u - 0.12 * dot(q, q)), smoothstep(cos(r), cos(r * 0.965), s)); }
    if (uNua.x > 0.0 && e > 0.005) {
      vec2 p = d.xy / (e + 0.16) * uNua.y, v = vec2(uT * uNua.z, uT * uNua.z * 0.4), vers = uVersSoleil.xy * 0.02;
      float a = texture2D(uBruit, p + v).r * 0.68 + texture2D(uBruit, p * 2.7 - v * 0.6).r * 0.32, h = texture2D(uBruit, p + v + vers).r * 0.68 + texture2D(uBruit, p * 2.7 - v * 0.6 + vers).r * 0.32, seuil = 0.72 - 0.34 * uNua.x;
      float q = smoothstep(seuil, seuil + 0.13, a) * smoothstep(0.01, 0.13, e); vec3 lit = mix(uNuaC, uNuaO, clamp(0.5 + (h - a) * -1.0 + (a - seuil) * 2.2, 0.0, 1.0)); lit += uAstreC * 0.35 * pow(max(s, 0.0), 8.0) * (1.0 - q * 0.5);
      c = mix(c, lit, q * 0.94);
    }
    gl_FragColor = vec4(c, 1.0);
  }`;

export const VS_EAU = `attribute vec3 aPos; attribute float aA; uniform mat4 uVP; varying vec3 vP; varying float vA, vD; void main(){ vP = aPos; vA = aA; gl_Position = uVP * vec4(aPos, 1.0); vD = gl_Position.w; }`;
export const FS_EAU = `${PRECIS}
  uniform sampler2D uBruit; uniform float uT, uGlint, uFeu; uniform vec3 uWA, uWB, uOeil;
  ${CIEL}${BRUME}
  varying vec3 vP; varying float vA, vD;
  void main(){
    vec2 p = vP.xy; float loin = clamp(vD / 40.0, 0.0, 1.0);
    vec2 g = vec2(cos(p.x * 1.1 + uT * 0.9 + 1.7 * sin(p.y * 0.35)), cos(p.y * 1.3 - uT * 0.8 + 1.4 * sin(p.x * 0.4))) * 0.05;
    vec4 A = texture2D(uBruit, p * 0.06 + vec2(uT * 0.012, uT * 0.006)), B = texture2D(uBruit, p * 0.19 - vec2(uT * 0.014, -uT * 0.02)); g += (vec2(A.r, B.r) - 0.5) * 0.42 + (vec2(B.g, A.g) - 0.5) * 0.16 * (1.0 - loin);
    vec3 V = normalize(uOeil - vP), n = normalize(vec3(g * (1.0 - 0.6 * loin), 1.0)), R = reflect(-V, n);
    float f = 0.03 + 0.9 * pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 4.0); vec3 c = mix(uWA, uWB, clamp(0.35 + 1.1 * (A.r - 0.4) + 2.4 * g.x, 0.0, 1.0));
    c += uWB * 0.3 * (1.0 - smoothstep(0.0, 0.09, texture2D(uBruit, p * 0.13 + uT * 0.006).b)) * (1.0 - loin);   /* des mailles de lumière sous la surface */
    if (uFeu > 0.5) {   /* de la lave : une croûte sombre qui dérive, le feu dans ses fentes */
      float e = min(texture2D(uBruit, p * 0.045 + uT * 0.0016).b, texture2D(uBruit, p * 0.08 - uT * 0.0012).b + 0.05), k = smoothstep(0.02, 0.2, e) * smoothstep(0.38, 0.6, A.r); c = mix(mix(uWB, uWA, smoothstep(0.0, 0.12, e)), uWA * 0.24, k);
      gl_FragColor = vec4(mix(voute(vec3(-V.xy, 0.0)), c, clair(vD)), vA); return; }
    c = mix(c, voute(vec3(R.xy, abs(R.z))), clamp(f, 0.0, 0.85)); float s = max(dot(R, uVersSoleil), 0.0); c += uSoleil * uGlint * (1.5 * pow(s, 180.0) + 0.3 * pow(s, 20.0));
    gl_FragColor = vec4(mix(voute(vec3(-V.xy, 0.0)), c, clair(vD)), vA);
  }`;

/* les lueurs et les bouffées : des carrés toujours face à la caméra, qui s'effacent vers le bord ; aCoin : le coin (x, y), le rayon ; aDur : 0, un nuage doux, 1, une pastille */
export const VS_LUEUR = `attribute vec3 aPos; attribute vec3 aCoin; attribute vec4 aCol; attribute float aDur; uniform mat4 uVP; uniform vec3 uDroite, uHaut, uAvant; varying vec2 vQ; varying vec4 vC; varying float vD, vH;
  void main(){ vec3 p = aPos + (uDroite * aCoin.x + uHaut * aCoin.y) * aCoin.z - uAvant * aCoin.z * 0.35; vQ = aCoin.xy; vC = aCol; vH = aDur; gl_Position = uVP * vec4(p, 1.0); vD = gl_Position.w; }`;
export const FS_LUEUR = `${PRECIS}
  ${BRUME}
  varying vec2 vQ; varying vec4 vC; varying float vD, vH;
  void main(){ float r = length(vQ), a = mix(pow(max(1.0 - r, 0.0), 2.2), smoothstep(1.0, 0.7, r), vH); gl_FragColor = vec4(vC.rgb, vC.a * a * clair(vD * 0.7) * smoothstep(0.15, 0.9, vD)); }`;
