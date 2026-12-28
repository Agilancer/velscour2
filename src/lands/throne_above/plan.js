// Where everything on the roof lies, for whoever needs it: the floor (ground.js), what stands on it (kit.js), what happens there (only.js).
// Measured from the middle of the roof in the picture's own directions: u to the right, v away from the eye.
import { U } from '../../world/gen.js';
export const N = 17, M = N * U / 2, R = 24, WALK = 22.9, CHAIR = 16.6, DOOR = 22.3, Q = Math.SQRT1_2, FACE = Math.PI / 4, TAU = Math.PI * 2, HINGE = -2.6;
/** From the picture to the plan and back. */
export const at = (u, v) => ({ x: M + (u - v) * Q, z: M + (-u - v) * Q }), back = (x, z) => ({ u: (x - M - (z - M)) * Q, v: -(x - M + z - M) * Q });
/** The twelve lands in the order their chains lie round the roof, from the left of the door to the right of it, and the light one sees at the far end of each. */
export const LANDS = [['castle', 'The Castle', '#ff6f8c'], ['vale', 'The Vale', '#9fd8a0'], ['forest', 'The Forest', '#6fc47a'], ['fen', 'The Fen', '#b7c65a'], ['sand', 'The Sand', '#ffc46a'], ['seas', 'The Seas', '#5fb4d8'], ['deep', 'The Deep', '#ff8a4a'], ['peaks', 'The Peaks', '#cfe6ff'], ['marches', 'The Marches', '#d8b088'], ['phobos', 'Phobos', '#c08aff'], ['sky', 'The Sky', '#ffe6b0'], ['hell', 'Hell', '#ff4a30']];
/** Of each chain: where it leaves the chair, where it goes over the edge, and which way (u, v). */
export const CHAINS = LANDS.map(([id, name, c], i) => { const t = (i - 5.5) / 5.5 * 1.95, w = (i < 6 ? -(40 + i * 25.45) : 40 + (11 - i) * 25.45) / 180 * Math.PI, a = { u: 3.9 * Math.sin(t), v: CHAIR - 3.15 * Math.cos(t) }, b = { u: R * Math.sin(w), v: R * Math.cos(w) }; return { i, id, name, c, w, a, b, l: Math.hypot(b.u - a.u, b.v - a.v), ...{ A: at(a.u, a.v), B: at(b.u, b.v) } }; });
/** His room: how far to both sides, from where to where. */
export const DEN = { u: 5, v0: -33.4, v1: -26.4, door: 1.05 };
export const inDen = (u, v, d = 0) => Math.abs(u) < DEN.u - d && v > DEN.v0 + d && v < DEN.v1 - d, inWay = (u, v, d = 0) => Math.abs(u) < 1.35 - d && v >= DEN.v1 - .6 && v < -WALK + 1;
export const TABLE = { u: 6.3, v: 11.4 }, SEAT2 = { u: 6.3, v: 10.0 };
