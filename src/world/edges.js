// The sides of a floor that the camera looks across: always a wall there, low enough to see over. What kind is the kit's own affair (kit.rail):
//   merlon    a parapet with teeth, some of them knocked out        coping    a parapet under a run of long capstones, with piers
//   baluster  a stone balustrade                                    rock      a ridge of living rock
//   turf      dry stone under a hill's own grass, which falls away outside (kit.railIn: the kind for what lies within the hill)
//   gum       a lip of gum with worn teeth in it, some of them gone; it runs down into the dark by itself
//   stakes    a palisade: sharpened trunks side by side, bound with a rail, one or the other snapped; within a ring they reach down to the lower yard. brick: a picture of wood whose grain runs upwards
//   hex       broken basalt columns                                 iron      railings on a plinth, round a burial ground (open country: no foundations)
// Never a gap: where a stretch has fallen, its stump and its rubble still stand. Below, the foundations go down into the dark. Cut into blocks of 24 m, so that
// what is out of sight is not drawn.
import * as THREE from 'three';
import { U } from './gen.js';
import { rng, noise2 as wave, clamp, lerp, sstep } from '../core/math.js';
import { carve } from './hull.js';

const noise2 = (x, y) => .5 + .5 * wave(x, y), N3 = (x, y, z) => noise2(x * .9 + y * .37 + 3, z * .9 - y * .61 + 11), BLOCK = 24, h = U / 2;
export const railOf = (kit) => (kit.open ? (kit.open.rail === 'iron' ? 'iron' : 'coping') : 0) || kit.rail || (kit.brick === 'ashlar' ? 'coping' : 'rock');

/** One lump of the mesh, with flat boxes and rounded sheets put into it. */
export class Clay {
  constructor() { this.P = []; this.N = []; this.I = []; this.U = []; }
  /** Whatever has been added since the last time stands on this ground: high(x, z). */
  raise(high) { for (let k = this.U.length / 3; k < this.P.length / 3; k++) this.U.push(high(this.P[k * 3], this.P[k * 3 + 2]), 0, 0); }
  quad(a, b, c, d, n) { const o = this.P.length / 3; this.P.push(...a, ...b, ...c, ...d); for (let k = 0; k < 4; k++) this.N.push(...n); this.I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  /** A block in the frame of an edge: u along it, v outwards, y up. `tip` draws its top in. */
  box(f, u0, u1, v0, v1, y0, y1, tip = 0, foot = false) {
    const p = (u, v, y) => [f.x + f.tx * u + f.nx * v, y, f.z + f.tz * u + f.nz * v], e = tip, up = e / Math.max(.02, y1 - y0), l = Math.hypot(1, up), n = [f.nx / l, up / l, f.nz / l], t = [f.tx / l, up / l, f.tz / l], neg = ([a, b, c]) => [-a, b, -c];
    this.quad(p(u0, v1, y0), p(u1, v1, y0), p(u1 - e, v1 - e, y1), p(u0 + e, v1 - e, y1), n); if (!foot) this.quad(p(u1, v0, y0), p(u0, v0, y0), p(u0 + e, v0 + e, y1), p(u1 - e, v0 + e, y1), neg(n)); this.quad(p(u1, v1, y0), p(u1, v0, y0), p(u1 - e, v0 + e, y1), p(u1 - e, v1 - e, y1), t); this.quad(p(u0, v0, y0), p(u0, v1, y0), p(u0 + e, v1 - e, y1), p(u0 + e, v0 + e, y1), neg(t)); if (!foot) this.quad(p(u0 + e, v1 - e, y1), p(u1 - e, v1 - e, y1), p(u1 - e, v0 + e, y1), p(u0 + e, v0 + e, y1), [0, 1, 0]);
  }
  /** A sheet of points, smooth over its whole face. at(i, j) gives the place of a point. */
  sheet(nu, nv, at) {
    const o = this.P.length / 3, Q = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) Q.push(at(i, j)); const q = (i, j) => Q[j * (nu + 1) + i];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = at(i - .5, j), b = at(i + .5, j), c = at(i, Math.max(0, j - .5)), d = at(i, Math.min(nv, j + .5)), x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n) || 1; this.P.push(...q(i, j)); this.N.push(n[0] / l, n[1] / l, n[2] / l); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = o + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; this.I.push(a, b, d, a, d, c); }
  }
  /** An upright prism of n sides, its top a little askew. */
  prism(x, z, rad, y0, y1, n, turn, ax = 0, az = 0, thin = 1, lid = true) { const R = []; for (let k = 0; k < n; k++) { const a = turn + k / n * 6.2832; R.push([Math.cos(a), Math.sin(a)]); } const top = (c, s) => y1 + (c * ax + s * az) * rad; for (let k = 0; k < n; k++) { const [c0, s0] = R[k], [c1, s1] = R[(k + 1) % n], m = Math.hypot(c0 + c1, s0 + s1), t = thin * rad; this.quad([x + c1 * rad, y0, z + s1 * rad], [x + c0 * rad, y0, z + s0 * rad], [x + c0 * t, top(c0, s0), z + s0 * t], [x + c1 * t, top(c1, s1), z + s1 * t], [(c0 + c1) / m, 0, (s0 + s1) / m]); } if (!lid) return; const o = this.P.length / 3; for (const [c, s] of R) { this.P.push(x + c * rad * thin, top(c, s), z + s * rad * thin); this.N.push(0, 1, 0); } for (let k = 1; k < n - 1; k++) this.I.push(o, o + k + 1, o + k); }
  geometry() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3)); g.setIndex(this.I); if (this.U.length === this.P.length) g.setAttribute('up', new THREE.Float32BufferAttribute(this.U, 3)); if (this.A) g.setAttribute('ao', new THREE.Float32BufferAttribute(this.A, 1)); g.computeBoundingSphere(); if (this.U.length) { let lo = 1e9, hi = -1e9; for (let k = 0; k < this.U.length; k += 3) { lo = Math.min(lo, this.U[k]); hi = Math.max(hi, this.U[k]); } g.boundingSphere.radius += hi - lo; } return g; }
}

/** How much of the parapet still stands here, 0 to 1: long whole stretches, short fallen ones, the same from both sides of a joint. */
const whole = (x, z) => sstep(.74, .66, noise2(x * .21 + 40, z * .21 + 9));

const RAILS = {
  coping(C, f, r, low) {
    const H = low ? .46 : .74; body(C, f, r, H, .5); let u = -h; while (u < h - .02) { const w = Math.min(h - u, r.range(.9, 1.45)), x = f.x + f.tx * (u + w / 2), z = f.z + f.tz * (u + w / 2); if (whole(x, z) > .55) { const y = H + r.range(-.012, .012), q = C.worn ? r() : 1; if (q > .30) C.box(f, u + .012, u + w - .012, -.40, .20, y, y + .13, .035); else if (q > .20) { const v = r.pick([-.09, .08]); C.box(f, u + .03, u + w - .05, -.40 + v, .20 + v, y, y + .13, .04); } else if (q > .07) { const k = u + w * r.range(.35, .65); C.box(f, u + .012, k - .02, -.40, .20, y, y + .13, .055); C.box(f, k + .03, u + w - .012, -.36, .17, y - .015, y + .10, .06); } } u += w; }          // kit.worn: here and there one has slipped, one has cracked across, one is gone
  },
  merlon(C, f, r, low) {
    if (low) return RAILS.coping(C, f, r, low); const H = .56; body(C, f, r, H, .5); for (let k = 0; k < 4; k++) { const u = -h + k + .16, w = .68, k2 = whole(f.x + f.tx * (u + .34), f.z + f.tz * (u + .34)); if (k2 < .4) continue; const t = r.chance(.16) ? r.range(.10, .22) : .40 + r.range(-.02, .02); C.box(f, u, u + w, -.30, .10, H - .01, H + t, .01); if (t > .3) C.box(f, u - .04, u + w + .04, -.35, .15, H + t, H + t + .09, .05); }
  },
  baluster(C, f, r, low) {
    const H = low ? .58 : .82; C.box(f, -h, h, -.32, .12, -.35, .22, .02); for (let k = 0; k < 10; k++) { const u = -h + .2 + k * .4, x = f.x + f.tx * u - f.nx * .1, z = f.z + f.tz * u - f.nz * .1, q = whole(x, z); if (q < .5 && r.chance(.6)) { C.prism(x, z, .085, .2, .28 + r() * .2, 5, r() * 6, .5, .3); continue; } C.prism(x, z, .062, .21, .34, 6, 0, 0, 0, 1.55); C.prism(x, z, .096, .34, H - .12, 6, 0, 0, 0, .58); C.prism(x, z, .056, H - .13, H, 6, 0, 0, 0, 1.5); }
    let u = -h; while (u < h - .02) { const w = Math.min(h - u, r.range(1.1, 1.6)), q = whole(f.x + f.tx * (u + w / 2), f.z + f.tz * (u + w / 2)); if (q > .5) { C.box(f, u + .01, u + w - .01, -.33, .13, H, H + .15, .035); C.box(f, u + .01, u + w - .01, -.24, .04, H + .15, H + .2, .02); } u += w; }
  },
  rock(C, f, r, low) {
    const P = [[-.62, -.10], [-.52, .24], [-.36, .72], [-.14, 1], [.12, .94], [.34, .55], [.44, -.3], [.40, -2.4], [.8, -6], [1.2, -14]], hi = low ? .42 : .92, line = (x, z) => .56 + .72 * noise2(x * .9 + 5, z * .9 + 2) + .22 * noise2(x * 2.7, z * 2.7 + 8);
    C.sheet(12, P.length - 1, (i, j) => { const u = h - i / 12 * U, a = Math.floor(j), b = Math.min(P.length - 1, a + 1), t = j - a, v = lerp(P[a][0], P[b][0], t), y = lerp(P[a][1], P[b][1], t), x = f.x + f.tx * u + f.nx * v, z = f.z + f.tz * u + f.nz * v, H = hi * line(f.x + f.tx * u, f.z + f.tz * u), k = (N3(x * 1.7, y * 1.7, z * 1.7) - .5) * .34 + (N3(x * 4.1, y * 4.1, z * 4.1) - .5) * .13, d = y < -.05 && v < 0 ? 0 : 1; return [x + f.nx * k * d, y > 0 ? y * H + k * .25 * d : y, z + f.nz * k * d]; });
  },
  turf(C, f, r, low) {
    const P = [[-.58, -.12], [-.54, .34], [-.46, .60], [-.22, .74], [.30, .70], [.95, .36], [1.6, -.5], [2.3, -2.2], [2.9, -5.5], [3.3, -14]], line = (x, z) => .86 + .34 * noise2(x * .7 + 5, z * .7 + 2) + .12 * noise2(x * 2.3, z * 2.3 + 8);
    C.sheet(12, P.length - 1, (i, j) => { const u = h - i / 12 * U, a = Math.floor(j), b = Math.min(P.length - 1, a + 1), t = j - a, v = lerp(P[a][0], P[b][0], t), y = lerp(P[a][1], P[b][1], t), x = f.x + f.tx * u + f.nx * v, z = f.z + f.tz * u + f.nz * v, k = (N3(x * 1.4, y * 1.4, z * 1.4) - .5) * .26 + (N3(x * 4.6, y * 4.6, z * 4.6) - .5) * (y > 0 && v < -.4 ? .16 : .07), d = v < -.3 ? .4 : 1; return [x + f.nx * k * d, y > 0 ? y * line(f.x + f.tx * u, f.z + f.tz * u) + k * .3 : y, z + f.nz * k * d]; });
  },
  gum(C, f, r, low) {
    const P = [[-.60, -.12], [-.55, .22], [-.44, .62], [-.24, .96], [.02, 1], [.26, .74], [.42, .1], [.52, -1.4], [.8, -6], [1.2, -14]], hi = low ? .40 : .62, n = 5, gap = U / n, out = (u) => whole(f.x + f.tx * u, f.z + f.tz * u) < .5;      // the lip stands higher between two teeth, and has sunk in where they are gone
    C.sheet(20, P.length - 1, (i, j) => { const u = h - i / 20 * U, a = Math.min(P.length - 1, Math.floor(j)), b = Math.min(P.length - 1, a + 1), t = j - a, v = lerp(P[a][0], P[b][0], t), y = lerp(P[a][1], P[b][1], t), x = f.x + f.tx * u, z = f.z + f.tz * u, H = hi * (.86 + .34 * noise2(x * .8 + 4, z * .8 + 1)) + .055 * Math.cos((u + h) / gap * 6.28318), k = (N3((x + f.nx * v) * 1.5, y * 1.5, (z + f.nz * v) * 1.5) - .5) * (y < .05 && v < 0 ? .06 : .20); return [x + f.nx * (v + k), y > 0 ? y * H + k * .15 : y, z + f.nz * (v + k)]; });
    for (let k = 0; k < n; k++) { const u = -h + (k + .5) * gap, x = f.x + f.tx * u - f.nx * .12, z = f.z + f.tz * u - f.nz * .12, H = hi * (.86 + .34 * noise2(x * .8 + 4, z * .8 + 1)); if (out(u)) { if (r.chance(.5)) C.prism(x, z, .13, .1, H + r.range(.02, .07), 5, r() * 6, r.range(-.5, .5), r.range(-.5, .5), .8); continue; } const R = r.range(.25, .30), T = H + (low ? .10 : r.range(.20, .32)), ax = r.range(-.16, .16), az = r.range(-.16, .16), Q = [[.80, .1], [1, .72], [.90, .96], [.56, 1], [0, .93]]; C.sheet(8, 4, (i, j) => { const a = -i / 8 * 6.28318, q = Math.min(4, Math.floor(j)), p = Q[q], w = Q[Math.min(4, q + 1)], t = j - q, m = lerp(p[0], w[0], t) * R * (1 + .14 * Math.cos(a * 4 + .8)), c = Math.cos(a), e = Math.sin(a); return [x + c * m, T * lerp(p[1], w[1], t) + (c * ax + e * az) * m, z + e * m]; }); }      // a molar, worn hollow
  },
  stakes(C, f, r, low) {
    const H = low ? .56 : 1.0, D = (f.down ?? 14) + .2, n = 11, w = U / n; C.box(f, -h, h, -.17, -.05, -D, H - .46, 0, true);          // what is between two of them is dark, and no hole
    for (let k = 0; k < n; k++) { const u = -h + (k + .5) * w, v = -.10 + r.range(-.025, .025), x = f.x + f.tx * u + f.nx * v, z = f.z + f.tz * u + f.nz * v, R = r.range(.172, .20), a = r() * 6, q = whole(x, z); if (q < .45 && r.chance(.45)) { C.prism(x, z, R, -D, r.range(.16, .40), 6, a, r.range(-.8, .8), r.range(-.8, .8)); continue; } const T = H + r.range(-.10, .15); C.prism(x, z, R, -D, T - .36, 6, a, 0, 0, 1, false); C.prism(x, z, R, T - .36, T, 6, a, 0, 0, .05, false); }
    for (const y of f.down > 2 ? [H * .40, -f.down * .5] : [H * .40]) C.box(f, -h, h, .04, .15, y, y + .12, .02);
  },
  iron(C, f, r, low, B) {
    C.box(f, -h, h, -.16, .16, -.2, .30, .03); const q = whole(f.x + 3, f.z + 3) > .4, lean = q ? 0 : r.range(-.16, .16); for (const y of [.46, 1.18]) B.box(f, -h, h, -.018 + lean * y, .018 + lean * y, y, y + .045);
    for (let k = 0; k < 20; k++) { const u = -h + .1 + k * .2, x = f.x + f.tx * u, z = f.z + f.tz * u, H = 1.36 + (k % 5 === 2 ? .16 : 0) + r.range(-.02, .02), t = q ? 0 : lean; if (!q && r.chance(.22)) continue; const w = .02, X = x + f.nx * t, Z = z + f.nz * t; B.prism(X, Z, w, .28, H, 3, .5, 0, 0, 1, false); B.prism(X, Z, w * 2.2, H - .02, H + .16, 3, .5, 0, 0, .05, false); }
  },
  hex(C, f, r, low) {
    for (let row = 0; row < 2; row++) for (let k = 0; k < 8; k++) { const u = -h + (k + (row ? .5 : 0) + .02) * .5, v = row ? .20 : -.22, x = f.x + f.tx * u + f.nx * v, z = f.z + f.tz * u + f.nz * v, n = noise2(x * .8 + 3, z * .8 + 6), H = (low ? .5 : 1) * clamp(.42 + n * 1.0 + r.range(-.18, .22) - row * .14, .34, 1.5); C.prism(x, z, .30 + r() * .02, row ? -14 : -.1, H, 6, f.nx ? 0 : .5236, r.range(-.22, .22), r.range(-.22, .22), .97); }
  },
};
/** The body of a parapet: courses of stone, whole or fallen to a stump that is never less than knee high. */
function body(C, f, r, H, step) {
  let u = -h; while (u < h - .02) { const w = Math.min(h - u, step * r.range(.8, 1.3)), q = whole(f.x + f.tx * (u + w / 2), f.z + f.tz * (u + w / 2)), y = q > .55 ? H : lerp(.26, H * .8, q) + r.range(-.05, .1); if (q > .55) { let e = u + w; while (e < h - .02) { const w2 = Math.min(h - e, step); if (whole(f.x + f.tx * (e + w2 / 2), f.z + f.tz * (e + w2 / 2)) <= .55) break; e += w2; } C.box(f, u, e, -.30, .10, -.35, H); u = e; } else { C.box(f, u + .008, u + w - .008, -.30 + r.range(-.02, .02), .10 + r.range(-.02, .02), -.35, y, .02); u += w; } }
}
/** Where a run turns or ends: something thicker that closes the corner. */
const ENDS = {
  trunk(C, f, r, low) { const x = f.x - f.nx * .1, z = f.z - f.nz * .1, H = low ? .86 : r.range(1.35, 1.6), a = r() * 6; C.prism(x, z, .30, -(f.down ?? 14), H - .30, 7, a, 0, 0, .96, false); C.prism(x, z, .29, H - .30, H, 7, a, 0, 0, .10, false); C.prism(x, z, .335, H * .42, H * .42 + .13, 7, a); },
  pier(C, f, r, low, top) { const H = low === true ? .72 : top; C.box(f, -.34, .34, -.44, .24, -.35, .18, .03); C.box(f, -.28, .28, -.38, .18, .18, H, .02); C.box(f, -.36, .36, -.46, .26, H, H + .13, .03); C.box(f, -.30, .30, -.40, .20, H + .13, H + .30, .22); if (low !== 'open') C.box(f, -.42, .42, -.3, .4, -14, -.3, .05, true); },
  boulder(C, f, r, low) { const R = low ? .5 : .72, H = low ? .55 : r.range(.85, 1.35); C.sheet(10, 6, (i, j) => { const a = -i / 10 * 6.28318, t = Math.min(1, j / 6), q = Math.cos(t * 1.57) ** .6, c = Math.cos(a), s = Math.sin(a), n = 1 + (N3(f.x + c * 1.4, t * 3, f.z + s * 1.4) - .5) * .7; return [f.x - f.nx * .1 + c * R * q * n, -.3 + (H + .3) * Math.sin(t * 1.57) * (.8 + .4 * noise2(f.x, f.z)), f.z - f.nz * .1 + s * R * q * n]; }); },
  stack(C, f, r, low) { for (let k = 0; k < 7; k++) { const a = k * 1.0472, q = k === 6 ? 0 : .5; C.prism(f.x + Math.cos(a) * q - f.nx * .05, f.z + Math.sin(a) * q - f.nz * .05, .30, -14, (low ? .5 : 1) * (k === 6 ? r.range(1.4, 1.9) : r.range(.6, 1.4)), 6, .5236, r.range(-.3, .3), r.range(-.3, .3), .96); } },
};
const END = { iron: ['pier', 1.42],  coping: ['pier', 1.02], merlon: ['pier', 1.16], baluster: ['pier', 1.06], rock: ['boulder'], turf: ['boulder'], gum: ['boulder'], stakes: ['trunk'], hex: ['stack'] };

/** Those that have no masonry: they go down into the dark in one piece and want no pier along a straight run. */
const SELF = new Set(['rock', 'hex', 'turf', 'gum', 'stakes']);

/** Every low wall of an area, as geometry in blocks. */
export function edges(A, seed) {
  const r = rng(seed + 5), blocks = new Map(), kind0 = railOf(A.kit), clay = (x, z, w = '') => { const k = w + Math.floor(x / BLOCK) + ',' + Math.floor(z / BLOCK); if (!blocks.has(k)) blocks.set(k, Object.assign(new Clay(), { worn: A.kit.worn })); return blocks.get(k); }, frame = (x, z, d) => { const f = { x, z, nx: d === 0 ? -1 : d === 2 ? 1 : 0, nz: d === 1 ? -1 : d === 3 ? 1 : 0 }; f.tx = f.nz; f.tz = -f.nx; return f; }, joints = new Map(), high = A.heights, on = (f, w = h - .05) => (x, z) => { if (!high) return 0; const u = clamp((x - f.x) * f.tx + (z - f.z) * f.tz, -w, w); return high.at(f.x + f.tx * u - f.nx * .35, f.z + f.tz * u - f.nz * .35); };      // a stretch of wall goes up with the stair it runs along: what stands outside the edge has the height of the edge
  for (const e of A.fronts) {
    const f = frame(e.x, e.z, e.d), C = clay(e.x, e.z), low = !!e.bridge, kind = e.kind || (e.inner ? A.kit.railIn : kind0); const bars = kind === 'iron' ? clay(e.x, e.z, 'iron') : null; RAILS[kind](C, f, r, low, bars); bars?.raise(on(f));
    if (e.d > 1 && !e.open && !SELF.has(kind)) { const p = (u, v, y) => [f.x + f.tx * u + f.nx * v, y, f.z + f.tz * u + f.nz * v]; C.quad(p(-h, .7, -14), p(h, .7, -14), p(h, .1, -.2), p(-h, .1, -.2), [f.nx * .99, .05, f.nz * .99]); for (const u of [-1, 1]) C.box(f, u - .34, u + .34, 0, .42, -14, r.range(-1.1, -.7), .1); for (let k = 0; k < 3; k++) { const u = r.range(-h, h - 1), y = -r.range(.8, 4); C.box(f, u, u + r.range(.5, 1), 0, r.range(.25, .4), y - .4, y); } }
    C.raise(on(f));
    for (const s of [-1, 1]) { const x = e.x + f.tx * h * s, z = e.z + f.tz * h * s, k = x + '|' + z, j = joints.get(k); if (j) j.n.push([e.d, low]); else joints.set(k, { x, z, n: [[e.d, low]] }); }
  }
  // the walls inside a hall where its floor goes up (heights.js): the same masonry, standing on the higher floor
  for (const e of A.ledges || []) { const f = frame(e.x, e.z, e.d), C = clay(e.x, e.z, 'ledge'), k0 = A.kit.heights?.ledge || A.kit.railIn || kind0, kind = { turf: 'rock', iron: 'coping' }[k0] || k0, was = C.P.length / 3; f.down = e.rise; RAILS[kind](C, f, r, !e.tall, null); if (!SELF.has(kind)) { for (let u = -h; u < h - .02;) { const w = Math.min(h - u, r.range(.7, 1.3)), v = r.range(-.02, .03); C.box(f, u + .006, u + w - .006, -.1, .12 + v, -e.rise * .52, -.30, .025); u += w; } for (let u = -h; u < h - .02;) { const w = Math.min(h - u, r.range(.8, 1.5)), v = r.range(-.02, .03); C.box(f, u + .006, u + w - .006, -.1, .17 + v, -e.rise - .1, -e.rise * .52 - .01, .025); u += w; } C.box(f, -h, h, -.1, .27, -e.rise - .1, -e.rise + .16, .05); } void was; C.raise(() => e.up); C.A ||= []; while (C.A.length < C.P.length / 3) C.A.push(1.35); }
  // a pier or a boulder at every end and corner, and now and then along a straight run
  const kind = A.kit.railIn || kind0, [what, top] = END[kind], posts = new Set(A.posts.map((p) => `${Math.round(p.x)}|${Math.round(p.z)}`)); let n = 0;
  for (const j of joints.values()) { const straight = j.n.length === 2 && j.n[0][0] === j.n[1][0], tall = posts.has(`${j.x}|${j.z}`); if (tall || (straight && (SELF.has(kind) || (j.x + j.z) / U % 2))) continue; const d = j.n[0][0]; n++; const C = clay(j.x, j.z), f = frame(j.x, j.z, d); ENDS[what](C, f, r, A.open ? 'open' : j.n.every((q) => q[1]), top); const up = high ? Math.max(...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [j.x + a * .3, j.z + b * .3]).filter(([x, z]) => A.at(Math.floor(x / U), Math.floor(z / U)) >= 0).map(([x, z]) => high.at(x, z)), -99) : 0; C.raise(() => (up < -90 ? high.at(j.x, j.z) : up)); }
  if (A.lay) carve(A, clay, r);
  return { list: [...blocks].filter(([, c]) => c.I.length).map(([k, c]) => { const g = c.geometry(); g.userData.iron = k.startsWith('iron'); g.userData.ledge = k.startsWith('ledge'); g.userData.rig = k.startsWith('rig'); g.userData.wood = k.startsWith('wood'); return g; }), kind: kind0, ends: n, joints };
}
