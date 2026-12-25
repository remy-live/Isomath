/* Conversion monde ↔ repère mathématique de la ville (C.math). */
import { fmtCoord } from '../core/util.js';
import { W } from './world.js';

export const toMath = (x, y) => [x - W.C.math.ox, y - W.C.math.oy];

export const toWorld = m => [m[0] + W.C.math.ox, m[1] + W.C.math.oy];

/* un point, une étape : à l'étage où l'on est ? (un lieu sans étages : toujours) */
export const onFloor = o => !W.floors || (o.floor ?? 0) === W.floor;

/* où se passe une étape : « (3 ; 5) », « étage −1, (3 ; 5) » */
export const placeOf = (at, floor) => `${floor === undefined ? '' : `étage ${fmtCoord(floor)}, `}(${fmtCoord(at[0])} ; ${fmtCoord(at[1])})`;

export const fmtPt = (x, y) => { const m = toMath(x, y); return `(${fmtCoord(m[0])} ; ${fmtCoord(m[1])})`; };
