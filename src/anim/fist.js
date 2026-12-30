// How a hand closes round a haft. Every hand here is a mitten of three bones (hand, fing, tip) and each model's is of another size, so nobody writes down "74 degrees": the fist is fitted. The hand is cut across
// the haft at three heights; of all bends of the fingers and all places of the haft the one is kept in which there is hand to be seen round the haft on every side, the fingers lie close and the palm is not run through.
//   fit(model, side, palm, up, rad) -> { at: the middle of the haft in the hand bone's frame, fing, tip: degrees }        node tools/tests/hafts.mjs measures it, bench.mjs rows=fists shows it
import * as THREE from 'three';

const V = THREE.Vector3, FITS = new WeakMap(), D = Math.PI / 180, BIN = 24;

function flesh(model, s) {
  const W = [], id = {}; model.bones.forEach((b, i) => { W[i] = new V(...b.pos); if (b.parent >= 0) W[i].add(W[b.parent]); id[b.name] = i; }); const h = id['hand' + s], f = id['fing' + s], t = id['tip' + s] ?? -1, G = model.geo, P = G.attributes.position, J = G.attributes.skinIndex, S = G.attributes.skinWeight, I = G.index, ax = ['X', 'Y', 'Z', 'W'], at = new Map(), pts = [], tri = [];
  const pt = (i) => { let k = at.get(i); if (k !== undefined) return k; let a = 0, b = 0, c = 0; for (const x of ax) { const j = J['get' + x](i), w = S['get' + x](i); if (j === h) a += w; else if (j === f) b += w; else if (j === t) c += w; } k = a + b + c < .5 ? -1 : pts.length; if (k >= 0) { const n = a + b + c; pts.push([P.getX(i) - W[h].x, P.getY(i) - W[h].y, P.getZ(i) - W[h].z, a / n, b / n, c / n]); } at.set(i, k); return k; };
  const n = G.lod?.[0]?.count ?? I.count; for (let i = 0; i < n; i += 3) { const a = pt(I.getX(i)), b = pt(I.getX(i + 1)), c = pt(I.getX(i + 2)); if (a >= 0 && b >= 0 && c >= 0) tri.push(a, b, c); }
  return { pts, tri, F: W[f].clone().sub(W[h]), T: t >= 0 ? W[t].clone().sub(W[f]) : null };
}

/** All points of the hand with the fingers bent by a and b degrees, laid out as [out of the palm, along the fingers, along the haft]. */
function bent(M, s, a, b, e1, e2, u, out) {
  const g = s === 'L' ? -1 : 1, c1 = Math.cos(a * D * g), s1 = Math.sin(a * D * g), c2 = Math.cos((a + b) * D * g), s2 = Math.sin((a + b) * D * g), { F, T } = M; let k = 0; const kx = T ? F.x + T.x * c1 - T.y * s1 : 0, ky = T ? F.y + T.x * s1 + T.y * c1 : 0, kz = T ? F.z + T.z : 0;
  for (const [x, y, z, wh, wf, wt] of M.pts) { let X = x * wh, Y = y * wh, Z = z * wh; if (wf) { const p = x - F.x, q = y - F.y; X += wf * (F.x + p * c1 - q * s1); Y += wf * (F.y + p * s1 + q * c1); Z += wf * z; } if (wt) { const p = x - F.x - T.x, q = y - F.y - T.y; X += wt * (kx + p * c2 - q * s2); Y += wt * (ky + p * s2 + q * c2); Z += wt * (z - F.z - T.z + kz); }
    out[k++] = X * e1.x + Y * e1.y + Z * e1.z; out[k++] = X * e2.x + Y * e2.y + Z * e2.z; out[k++] = X * u.x + Y * u.y + Z * u.z; }
}

export function fit(model, s, pm, up, rad) {
  let c = FITS.get(model); if (!c) FITS.set(model, c = {}); const u = up.clone().normalize(), key = `${s} ${rad.toFixed(3)} ${u.x.toFixed(2)} ${u.y.toFixed(2)} ${u.z.toFixed(2)}`; if (c[key]) return c[key];
  const M = c[s] ||= flesh(model, s), e1 = pm.n.clone().addScaledVector(u, -pm.n.dot(u)).normalize(), e2 = pm.r.clone().addScaledVector(u, -pm.r.dot(u)); e2.addScaledVector(e1, -e2.dot(e1)).normalize(); const mid = pm.r.clone().multiplyScalar(pm.L).addScaledVector(pm.k, pm.side), hu = mid.dot(u), Kx = mid.dot(e1), Ky = mid.dot(e2), Q = new Float32Array(M.pts.length * 3), far = new Float32Array(BIN), near = new Float32Array(BIN); let best = null, top = -1e9;
  const cut = (h, L) => { for (let i = 0; i < M.tri.length; i += 3) { let n = 0, x0 = 0, y0 = 0; for (let k = 0; k < 3; k++) { const a = M.tri[i + k] * 3, b = M.tri[i + (k + 1) % 3] * 3, p = Q[a + 2] - h, q = Q[b + 2] - h; if ((p < 0) === (q < 0)) continue; const t = p / (p - q), x = Q[a] + (Q[b] - Q[a]) * t, y = Q[a + 1] + (Q[b + 1] - Q[a + 1]) * t; if (!n++) { x0 = x; y0 = y; continue; } const m = Math.max(1, Math.ceil(Math.hypot(x - x0, y - y0) / .007)); for (let j = 0; j <= m; j++) L.push(x0 + (x - x0) * j / m, y0 + (y - y0) * j / m); } } return L; };
  const ring = new Uint8Array(BIN), rate = (S, x, y) => { let v = 0; ring.fill(0); for (let q = 0; q < 3; q++) { const L = S[q]; far.fill(0); near.fill(9); for (let i = 0; i < L.length; i += 2) { const dx = L[i] - x, dy = L[i + 1] - y, d = Math.sqrt(dx * dx + dy * dy); if (d > .11) continue; const b = Math.min(BIN - 1, ((Math.atan2(dy, dx) / Math.PI + 1) * BIN / 2) | 0); if (d > far[b]) far[b] = d; if (d > rad * .8 && d < near[b]) near[b] = d; }
      const w = q === 1 ? 1 : .6; for (let b = 0; b < BIN; b++) { const front = Math.cos((b + .5) / BIN * 2 * Math.PI - Math.PI) > .2; if (far[b] > rad + .002) { ring[b] = 1; v += w * (front ? 1.35 : 1); if (near[b] < 9) v -= w * Math.min(1, Math.max(0, near[b] - rad - .006) * (front ? 22 : 8)); } } } let gap = 0, run = 0; for (let b = 0; b < BIN * 2; b++) { run = ring[b % BIN] ? 0 : run + 1; if (run > gap) gap = run; } return v - Math.max(0, Math.min(BIN, gap) - 3) * 2.2; };          // what is open on one side falls out of the hand
  for (const a of [35, 45, 55, 65, 75, 85, 95]) for (const b of [35, 50, 65, 80, 95, 110, 120]) { if (a + b < 110 || a + b > 208) continue; bent(M, s, a, b, e1, e2, u, Q); const S = [-.024, 0, .024].map((d) => cut(hu + d, [])); let px = 0, py = 0, pt = -1e9;
    const skin = pm.skin, look = (x, y) => { const deep = Math.max(0, skin + rad * .4 - x), v = rate(S, Kx + x, Ky + y) - deep * 60 - Math.abs(a - 65) * .012 - Math.abs(b - 70) * .008; if (v > pt) { pt = v; px = x; py = y; } }; for (let x = Math.max(.008, skin - rad * 1.2); x <= skin + rad * 1.3; x += .006) for (let y = -rad * 1.6 - .012; y <= rad * .8; y += .006) look(x, y); const cx = px, cy = py; for (const i of [-.003, 0, .003]) for (const j of [-.003, 0, .003]) look(cx + i, cy + j);
    if (pt > top) { top = pt; best = { x: px, y: py, fing: a, tip: b }; } }
  return (c[key] = { at: new V().addScaledVector(e1, Kx + best.x).addScaledVector(e2, Ky + best.y).addScaledVector(u, hu), fing: best.fing, tip: best.tip, rate: top });
}
