/* Conversion monde ↔ repère mathématique de la ville (C.math). */
import { fmtCoord } from '../core/util.js';
import { W } from './world.js';

export const toMath = (x, y) => [x - W.C.math.ox, y - W.C.math.oy];

export const toWorld = m => [m[0] + W.C.math.ox, m[1] + W.C.math.oy];

export const fmtPt = (x, y) => { const m = toMath(x, y); return `(${fmtCoord(m[0])} ; ${fmtCoord(m[1])})`; };
