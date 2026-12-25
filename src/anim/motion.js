// Recorded motion: what real bodies did, read once from FBX (tools/motion) and freed of the skeleton they were recorded on, so that any of ours can do it.
// A move is named set/name; ~set/name is the same seen in a mirror. A pose (77 numbers): fifteen turns away from the rest pose, where hips and ankles are
// (in leg lengths, from the ground between the feet), the travel that was taken out, and which way the knees point.
//   turns: hips spine chest neck head clavL clavR  armL armR foreL foreR handL handR (the limb's own frame: y along it, z to the thumb)  footL footR

export const N = 15, P = 60, TR = 69, KN = 71, SIZE = 77, FPS = 30, BONE = { hips: 0, spine: 1, chest: 2, neck: 3, head: 4, clavL: 5, clavR: 6, armL: 7, armR: 8, foreL: 9, foreR: 10, handL: 11, handR: 12, footL: 13, footR: 14 };
export const LOW = [0, 13, 14], UP = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], W = 62;
const sets = {}, wait = {}, moves = {}, HOME = new URL('../../assets/motion/', import.meta.url).href;
export let REST = null;

/** Take in one file of moves. */
export function open(name, buf) {
  const v = new DataView(buf); if (v.getUint32(0, false) !== 0x564d4f31) throw new Error('not motion: ' + name); const n = v.getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), at = 8 + n; REST ||= Float64Array.from(H.rest); sets[name] = H.clips;
  for (const k in H.clips) { const c = H.clips[k]; moves[name + '/' + k] = { ...c, name: name + '/' + k, f: new Uint16Array(buf, at + c.at, c.k), d: new Int16Array(buf, at + c.at + c.k * 2, c.k * W), mir: false }; }
}
/** Load sets of moves; a set that cannot be had is done without. */
export const need = (names) => Promise.all([...new Set(names)].map((n) => (wait[n] ||= (globalThis.fetch ? fetch(HOME + n + '.bin').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status)))).then((b) => open(n, b)) : Promise.reject(new Error('no fetch'))).catch((e) => { console.warn('motion', n, e.message); delete wait[n]; }))));
/** 'set/name', or '~set/name' mirrored; null while its set is not there. */
export function move(ref) { const m = moves[ref]; if (m || ref[0] !== '~') return m || null; const a = moves[ref.slice(1)]; return a ? (moves[ref] = { ...a, name: ref, mir: true, go: a.go && [-a.go[0], a.go[1]] }) : null; }
export const names = (s) => Object.keys(sets[s] || {});
/** Every set a creature's motion comes from. */
export function setsOf(def) { const S = new Set(), eat = (v) => { if (typeof v === 'string') { const m = /^~?([a-z]+)\//.exec(v); if (m) S.add(m[1]); } else if (v && typeof v === 'object') Object.values(v).forEach(eat); }; if (def?.moves) { const { idle, walk, run } = def.moves; eat(idle); eat(walk); eat(run); } for (const k in def?.clips || {}) for (const p of def.clips[k].parts || []) eat(p.mo); return [...S]; }

const PAIR = [0, 1, 2, 3, 4, 6, 5, 8, 7, 10, 9, 12, 11, 14, 13];
/** The pose of a move at a moment (seconds), into o. */
export function sample(m, t, o) {
  const f = Math.max(0, Math.min(m.f[m.k - 1], t * FPS)); let a = 0, b = m.k - 1; while (b - a > 1) { const c = (a + b) >> 1; if (m.f[c] <= f) a = c; else b = c; }
  const u = m.k > 1 ? Math.min(1, (f - m.f[a]) / (m.f[b] - m.f[a])) : 0, D = m.d, i0 = a * W, i1 = b * W, S = 1 / 32767, mi = m.mir, g = mi ? -1 : 1;
  for (let k = 0; k < N; k++) {
    const p = i0 + k * 3, q = i1 + k * 3, o4 = (mi ? PAIR[k] : k) * 4, ax = D[p] * S, ay = D[p + 1] * S, az = D[p + 2] * S, aw = Math.sqrt(Math.max(0, 1 - ax * ax - ay * ay - az * az)); let bx = D[q] * S, by = D[q + 1] * S, bz = D[q + 2] * S, bw = Math.sqrt(Math.max(0, 1 - bx * bx - by * by - bz * bz));
    const s = ax * bx + ay * by + az * bz + aw * bw < 0 ? -u : u, v = 1 - u, x = ax * v + bx * s, y = (ay * v + by * s) * g, z = (az * v + bz * s) * g, w = aw * v + bw * s, l = 1 / Math.sqrt(x * x + y * y + z * z + w * w); o[o4] = x * l; o[o4 + 1] = y * l; o[o4 + 2] = z * l; o[o4 + 3] = w * l;
  }
  const L = (j, s) => (D[i0 + j] * (1 - u) + D[i1 + j] * u) * s; for (let k = 0; k < 11; k++) o[P + k] = L(45 + k, 1 / 4096); for (let k = 0; k < 6; k++) o[KN + k] = L(56 + k, 1 / 16384);
  if (mi) { o[P] *= -1; o[TR] *= -1; for (let k = 0; k < 3; k++) { const s = k ? 1 : -1, x = o[P + 3 + k], y = o[KN + k]; o[P + 3 + k] = o[P + 6 + k] * s; o[P + 6 + k] = x * s; o[KN + k] = o[KN + 3 + k] * s; o[KN + 3 + k] = y * s; } } return o;
}
/** A clip made of cuts, at a moment, into o (x: room to work in). False when the recording is not there. */
export function perform(C, t, o, x, m) {
  const L = C.parts; let i = 0; while (i < L.length - 1 && t >= L[i].t1) i++; if (m && m.i !== i) { m.i = i; m.on.fill(0); } const p = L[i]; if (!(p.m ||= move(p.mo))) return false; const at = (q, u) => Math.min(q.m.dur, q.from + Math.max(0, u - q.t0) * q.rate); sample(p.m, at(p, t), o);
  if (p.mix && t < p.t0 + p.mix && i) { const q = L[i - 1]; if (q.m ||= move(q.mo)) { const w = 1 - (t - p.t0) / p.mix; const e = w * w * (3 - 2 * w); blend(o, sample(q.m, at(q, t), x), e, e, m); } }
  if (C.flat) { const l = Math.max(0, Math.min(o[P + 4] - REST[4], o[P + 7] - REST[7])); o[P + 1] -= l; o[P + 4] -= l; o[P + 7] -= l; } return true;
}
/** What a blend must remember: which way round each limb is on its way. Two poses that pass the half-turn against one another would whip round otherwise. */
export const memory = (n = N) => ({ q: new Float64Array(n * 4), on: new Uint8Array(n) });
/** Turn a (at i) towards b (at j) by w, at an even pace, the way it was already going (k: whose turn, in m). */
export function turn(a, i, b, j, w, m, k) {
  const ax = a[i], ay = a[i + 1], az = a[i + 2], aw = a[i + 3], bx = b[j], by = b[j + 1], bz = b[j + 2], bw = b[j + 3]; let x = aw * bx - ax * bw - ay * bz + az * by, y = aw * by + ax * bz - ay * bw - az * bx, z = aw * bz - ax * by + ay * bx - az * bw, c = aw * bw + ax * bx + ay * by + az * bz;
  let neg = c < 0; if (m) { const q = m.q, o = k * 4; if (m.on[k] && w > .002 && w < .998) { neg = q[o] * x + q[o + 1] * y + q[o + 2] * z + q[o + 3] * c < 0; if ((neg ? -c : c) < -.75) neg = !neg; } m.on[k] = 1; const g = neg ? -1 : 1; q[o] = x * g; q[o + 1] = y * g; q[o + 2] = z * g; q[o + 3] = c * g; }
  if (neg) { x = -x; y = -y; z = -z; c = -c; } const s = Math.sqrt(x * x + y * y + z * z); if (s < 1e-6) return; const h = Math.atan2(s, c) * w, f = Math.sin(h) / s, cw = Math.cos(h); x *= f; y *= f; z *= f;
  const ox = aw * x + ax * cw + ay * z - az * y, oy = aw * y - ax * z + ay * cw + az * x, oz = aw * z + ax * y - ay * x + az * cw, ow = aw * cw - ax * x - ay * y - az * z, l = 1 / Math.sqrt(ox * ox + oy * oy + oz * oz + ow * ow); a[i] = ox * l; a[i + 1] = oy * l; a[i + 2] = oz * l; a[i + 3] = ow * l;
}
/** Bring pose a towards b: the upper body by w, hips and legs by lw. m: what this blend remembers. */
export function blend(a, b, w, lw = w, m = null) { if (w > 0) for (const k of UP) turn(a, k * 4, b, k * 4, w, m, k); if (lw > 0) { for (const k of LOW) turn(a, k * 4, b, k * 4, lw, m, k); for (let k = P; k < SIZE; k++) a[k] += (b[k] - a[k]) * lw; } return a; }
