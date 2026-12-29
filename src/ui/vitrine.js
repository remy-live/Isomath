/* La vitrine : un objet du jeu, seul, en 3D, dans une petite toile (trophées, meubles, animaux de la maison ; bolides du Grand Prix ; tout le reste dans la galerie de la zone de debug, debug/galerie.js ; l'objet gagné à la fin d'une enquête).
   C'est le vrai moteur qui le dessine, dans un coin de la scène, juste avant l'image suivante ; on recopie ce coin dans la toile, et la scène se redessine par-dessus.
   Une vignette est dessinée une fois, quelques-unes par image ; un plateau tournant l'est à chaque image tant qu'il est dans la page : on le fait tourner au doigt. */
import { M4 } from '../core/math3d.js';
import { petLook } from '../game/animals.js';
import { LOOKS } from '../game/characters.js';
import { furnitureOf } from '../game/furniture.js';
import { THEMES } from '../game/themes.js';
import { trophyParts } from '../game/trophies.js';
import { makeCylPart } from '../geom/primitives.js';
import { COULEURS, lookJoueur, pushBolide } from '../kart/bolides.js';
import { neufKart } from '../kart/conduite.js';
import { pushPerson, pushPet } from '../render/actors.js';
import { flattenParts, GLR, makeCamera } from '../render/gl.js';

/* Ce qu'on montre : '<sorte>:<id>', ou un modèle tout fait. parts : des morceaux ; insts(t) : des maillages animés (les animaux, les personnages) ; box : la place qu'il prend [rayon au sol, hauteur], à dire dès qu'il y a des insts. */
const rug = f => [makeCylPart(0, 0, 0, 0.74, 0.012, 36, f.rug[0], f.rug[0], { smooth: true }), makeCylPart(0, 0, 0.012, 0.5, 0.006, 32, f.rug[1], f.rug[1], { smooth: true }), makeCylPart(0, 0, 0.018, 0.24, 0.006, 24, f.rug[0], f.rug[0], { smooth: true })];
const SORTS = {
  trophee: id => ({ parts: trophyParts(id) }),
  meuble: id => { const f = furnitureOf(id); return { parts: f.rug ? rug(f) : f.make() }; },
  animal: id => ({ box: [0.17, 0.25], insts: t => { const I = []; pushPet(I, { ...petLook(id), x: 0, y: 0, z: 0, yaw: -0.5, phase: 0, mv: 0, seed: 1, sc: 1.4, sit: false }, t); return I; } }),
  gens: id => ({ box: [0.13, 0.46], insts: t => { const I = []; pushPerson(I, { look: LOOKS[id], x: 0, y: 0, z: 0, yaw: -0.5, phase: 0, mv: 0, seed: 1 }, t); return I; } }),   /* 'gens:marin' : une tenue de game/characters.js */
  bete: id => { const [kind, col] = id.split('/'), masque = kind === 'cat' || kind === 'dog'; return { box: [0.17, 0.25], insts: t => { const I = []; pushPet(I, { kind, col, col2: '#f1f5f9', mask: masque, x: 0, y: 0, z: 0, yaw: -0.5, phase: 0, mv: 0, seed: 1, sc: 1.4, sit: true }, t); return I; } }; },   /* 'bete:cat/#f97316' : un voleur masqué */
  bolide: id => { const [style, c] = id.split('/'), [col, col2] = COULEURS[c]; return bolideSeul({ style, col, col2, look: lookJoueur() }); }   /* 'bolide:requin/2' : une carrosserie et sa couleur */
};
/* un bolide et son pilote (kart/bolides.js) ; marche : il roule sur place */
export const bolideSeul = k => { const m = { marche: false, box: [0.42, 0.62], insts: t => { const I = []; pushBolide(I, { ...neufKart(0, k), yaw: -0.5, v: m.marche ? 3 : 0, roule: m.marche ? t * 3 : 0, volant: m.marche ? 0.6 * Math.sin(t * 1.4) : 0, glisse: 0 }, t); return I; } }; return m; };
export const modeleNomme = key => { const [k, id] = key.split(':'); return SORTS[k](id); };

function boxOf(parts) {
  let r = 0, h = 0;
  for (const p of flattenParts(parts)) for (const f of p.faces) for (const v of f.verts) { r = Math.max(r, Math.hypot(v[0], v[1])); h = Math.max(h, v[2]); }
  return [r, h];
}

const PITCH = 0.42, YAW = 0.55, FOND = [0.945, 0.961, 0.976], MAX_PX = 960;
/* prépare un objet : son maillage, et l'échelle qui le fait tenir dans sa toile sous tous les angles */
function ready(o) {
  const [r, h] = o.box || boxOf(o.parts); o.h = h; o.span = Math.max(2 * r, 2 * r * Math.sin(PITCH) + h * Math.cos(PITCH));
  if (o.parts) o.mesh = GLR.mesh(o.parts); return o;
}
function draw(cv, o, yaw, t) {
  const px = Math.min(cv.width, GLR.canvas.width, GLR.canvas.height), css = 100, cam = makeCamera(yaw, PITCH, 0, 0, o.h / 2, css * 0.88 / o.span, css / 2, css / 2, css, css);
  GLR.frame(cam, { T: { ...THEMES[0], bg: FOND, shadow: 0 }, mode: 0, time: 0, wind: 0, view: px }, [], [...(o.mesh ? [{ mesh: o.mesh, M: M4.I() }] : []), ...(o.insts ? o.insts(t) : [])], null);
  cv.getContext('2d').drawImage(GLR.canvas, 0, GLR.canvas.height - px, px, px, 0, 0, cv.width, cv.height);
}

const queue = [], live = new Set();   /* queue : les vignettes à dessiner, { cv, modele() } */
let clock = 0;
const sized = (cv, size) => { const k = Math.min(2, window.devicePixelRatio || 1); cv.width = cv.height = Math.min(MAX_PX, Math.round(size * k)); cv.style.width = cv.style.height = `${size}px`; cv.classList.add('v3d'); return cv; };

/* Remplit les toiles <canvas data-model="trophee:hameau" data-size="72"> d'un panneau qu'on vient d'écrire */
export function fillModels(root) { for (const cv of root.querySelectorAll('canvas[data-model]')) { sized(cv, Number(cv.dataset.size) || 72); queue.push({ cv, modele: () => modeleNomme(cv.dataset.model) }); } }

/* Une vignette isolée : une toile neuve, dessinée quand son tour vient ; modele() : ce qu'elle montre, calculé à ce moment-là (rien à montrer : la toile s'en va) */
export function vignette(size, modele) { const cv = sized(document.createElement('canvas'), size); return { cv, dessiner: () => queue.push({ cv, modele }) }; }

/* Un plateau tournant : une toile neuve où l'objet tourne ; what : '<sorte>:<id>', des morceaux, ou un modèle */
export function turntable(what, size) {
  const cv = sized(document.createElement('canvas'), size), o = { cv, model: typeof what === 'string' ? modeleNomme(what) : Array.isArray(what) ? { parts: what } : what, yaw: YAW, held: false };
  cv.classList.add('spin'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'L\'objet, en 3D');
  let x = 0;
  cv.addEventListener('pointerdown', e => { o.held = true; x = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (o.held) { o.yaw -= (e.clientX - x) * 0.02; x = e.clientX; } });
  for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => { o.held = false; });
  live.add(o); return cv;
}

/* À chaque image, avant la scène */
export function tickVitrine(dt) {
  clock += dt;
  for (const t0 = performance.now(); queue.length && performance.now() - t0 < 9;) { const q = queue.shift(); if (!q.cv.isConnected) continue; const o = q.modele(); if (!o) { q.cv.remove(); continue; } ready(o); draw(q.cv, o, YAW, 0); if (o.mesh) GLR.free(o.mesh); }   /* quelques-unes par image, sans faire attendre le jeu */
  for (const o of live) {
    if (!o.cv.isConnected) { if (o.model.mesh) GLR.free(o.model.mesh); live.delete(o); continue; }
    if (!o.model.span) ready(o.model);
    if (!o.held) o.yaw += dt * 0.7;
    draw(o.cv, o.model, o.yaw, clock);
  }
}
