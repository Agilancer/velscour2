// What a man carries on his back does not die with him. A coffin, a gravestone, a basket hangs on a bone of its own (`load`, the child of the chest: tools/borrow/monsters.py, 'load:chest'); while he lives it goes with him.
// When he goes down the ropes give: it comes away, tips over its edge, falls flat with its own weight and slides off whoever lies in its way. Without this it was reckoned a part of his ribs, and the dead stood it up again.
import { qMul, qInvMul, qRot, clamp } from '../core/math.js';
const T = new Float64Array(12), N = 3, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], turn = (q, v) => { qRot(T, 0, q, 0, v[0], v[1], v[2]); return [T[0], T[1], T[2]]; };
const BODY = [['hips', .17], ['spine', .16], ['chest', .19], ['neck', .10], ['head', .15], ['thighL', .11], ['thighR', .11], ['shinL', .08], ['shinR', .08], ['armL', .08], ['armR', .08], ['foreL', .07], ['foreR', .07], ['handL', .07], ['handR', .07]];
/** Its corners about its own middle, and which way it is thin. Once a model. */
function shape(model, i, rw) {
  if (model.load) return model.load; const P = model.geo.attributes.position, J = model.geo.attributes.skinIndex, L = []; for (let v = 0; v < P.count; v++) if (J.getX(v) === i) L.push([P.getX(v) - rw[i * 3], P.getY(v) - rw[i * 3 + 1], P.getZ(v) - rw[i * 3 + 2]]);
  let best = null; for (let a = 0; a < 24; a++) for (let b = 0; b <= 6; b++) { const y = b / 6, h = Math.sqrt(1 - y * y), d = [h * Math.cos(a * Math.PI / 12), y, h * Math.sin(a * Math.PI / 12)]; let lo = 9, hi = -9; for (let k = 0; k < L.length; k += 3) { const p = L[k][0] * d[0] + L[k][1] * d[1] + L[k][2] * d[2]; if (p < lo) lo = p; if (p > hi) hi = p; } if (!best || hi - lo < best.w) best = { w: hi - lo, d }; }          // fifteen degrees are near enough: the corners do the rest
  const far = new Map(); for (let a = 0; a < 26; a++) for (let b = -4; b <= 4; b++) { const y = b / 4, h = Math.sqrt(1 - y * y), d = [h * Math.cos(a * Math.PI / 13), y, h * Math.sin(a * Math.PI / 13)]; let k = 0, m = -9; L.forEach((p, n) => { const v = p[0] * d[0] + p[1] * d[1] + p[2] * d[2]; if (v > m) { m = v; k = n; } }); far.set(k, L[k]); }
  return (model.load = { thin: best.d, p: [...far.values()] });
}
/** After the pose is written. The bone is set where the thing really is; nothing else of him feels it. */
export function unload(rig, dt) {
  const i = rig.id.load; if (i === undefined) return; const { wp, wq } = rig, B = rig.o.bones[i], c = rig.id.chest, top = rig.layers[rig.layers.length - 1], dying = top && top.hold && top.out === null && top.name?.startsWith('die'), at = [wp[i * N], wp[i * N + 1], wp[i * N + 2]], rest = (rig.loadRest ||= [B.position.x, B.position.y, B.position.z]);
  if (!dying || !(dt > 0)) { if (rig.off && !dying) { rig.off = null; B.position.set(...rest); } rig.loadAt = at; if (!rig.off) return; }
  let o = rig.off; const sz = (rig.tall || 1.8) / 1.8;
  if (!o) {
    const y = wp[c * N + 1], up = rig.loadHigh ||= y; if (y > up * .70 && !(rig.fell > .3)) { rig.loadHigh = Math.max(up, y); rig.loadAt = at; return; }
    const S = shape(rig.whole3, i, rig.rw), q = Array.from(wq.subarray ? wq.subarray(i * 4, i * 4 + 4) : wq.slice(i * 4, i * 4 + 4)), a = turn(q, S.thin), s = a[1] < 0 ? -1 : 1, th = Math.acos(clamp(a[1] * s, -1, 1)); let n = [-a[2] * s, 0, a[0] * s], l = Math.hypot(n[0], n[2]); n = l > 1e-3 ? n.map((v) => v / l) : [1, 0, 0];
    const v = sub(at, rig.loadAt || at).map((x) => clamp(x / dt, -2.4, 2.4)); o = rig.off = { S, q0: q, q: [...q], n, th0: th, th, w: 0, p: at, v: [v[0] * .6, Math.min(0, v[1]), v[2] * .6] };
  }
  const low = () => { let m = 9; for (const p of o.S.p) { const y = turn(o.q, p)[1]; if (y < m) m = y; } return m; };
  if (dt > 0) for (let left = Math.min(dt, .1); left > 1e-6;) { const h = Math.min(left, 1 / 60); left -= h;
    if (o.th > 0 || o.w) { o.w += Math.max(.12, Math.sin(o.th)) * 17 * h; o.th -= o.w * h; if (o.th <= 0) { o.th = 0; o.w = o.w > 1.1 ? -o.w * .20 : 0; } const g = (o.th0 - o.th) / 2, sn = Math.sin(g); T.set([o.n[0] * sn, 0, o.n[2] * sn, Math.cos(g), ...o.q0], 4); qMul(T, 0, T, 4, T, 8); o.q = [T[0], T[1], T[2], T[3]]; }
    o.v[1] -= 9.8 * h; for (let k = 0; k < 3; k++) o.p[k] += o.v[k] * h; const m = low(); if (o.p[1] + m < .012) { o.p[1] = .012 - m; if (o.v[1] < 0) o.v[1] = o.v[1] < -1.2 ? -o.v[1] * .14 : 0; const f = Math.exp(-9 * h); o.v[0] *= f; o.v[2] *= f; }
    // off whoever lies there: along the shorter way out, at the pace of something heavy
    const box = (o.box ||= [0, 1, 2].map((d) => [Math.min(...o.S.p.map((p) => p[d])), Math.max(...o.S.p.map((p) => p[d]))])), flat = [0, 1, 2].map((d) => turn(o.q, [d === 0 ? 1 : 0, d === 1 ? 1 : 0, d === 2 ? 1 : 0])), inv = [-o.q[0], -o.q[1], -o.q[2], o.q[3]]; let under = 0;
    for (const [b, r] of BODY) {
      const n = rig.id[b]; if (n === undefined) continue; const k = turn(inv, [wp[n * N] - o.p[0], 0, wp[n * N + 2] - o.p[2]]); let out = null, inside = true;
      for (let d = 0; d < 3; d++) { if (Math.abs(flat[d][1]) > .8) continue; const a = box[d][1] + r * sz - k[d], z = k[d] - box[d][0] + r * sz; if (a <= 0 || z <= 0) { inside = false; break; } const x = Math.min(a, z), s = a < z ? -1 : 1; if (!out || x < out[0]) out = [x, flat[d][0] * s, flat[d][2] * s]; }
      if (!inside || !out) continue; under = Math.max(under, out[0]); if (!o.way) { const l = Math.hypot(out[1], out[2]) || 1; o.way = [out[1] / l, out[2] / l]; }
    }
    if (under) { const g = Math.min(under, 2.3 * sz * h); o.p[0] += o.way[0] * g; o.p[2] += o.way[1] * g; }
  }
  T[8] = 0; const d = sub(o.p, [wp[c * N], wp[c * N + 1], wp[c * N + 2]]), k = wq.slice(c * 4, c * 4 + 4), v = turn([-k[0], -k[1], -k[2], k[3]], d); T.set(o.q, 4); T.set(k, 8); qInvMul(T, 0, T, 8, T, 4); B.position.set(v[0], v[1], v[2]); B.quaternion.set(T[0], T[1], T[2], T[3]);
}
