// Twist bones. An arm rolls between shoulder and wrist, but the figures have one bone for the upper arm and one for the forearm: all the roll of the shoulder was taken in one ring of skin and all that of the elbow in another, and a sleeve there was wrung like a rag
// (measured on 30 December 2026: a ring under 70 % of its girth in half of all the moments of the Rogue). Four small bones an arm spread it: three along the upper arm, one at the head of the forearm. They lie in the bones they belong to and only roll about them.
// Nothing of a model file changes and nothing that hangs on a bone notices: the points of a suit are shared out anew when it is worn (Outfit), and the rig rolls the bones when everything else of the arm is settled (rig.js: twine).
import * as THREE from 'three';

const SIDES = ['L', 'R'], V = THREE.Vector3;
/** How far each of them is rolled against its own bone: r: what the shoulder rolled its arm, t: what the elbow turned the forearm (sinew). At the shoulder most of the roll stays with the chest, at the elbow both sides meet half way. */
export const share = (r, t, k = .75) => [-r * k, -r * k * .435 + t * .125, t * .5, -t * .5];

/** Eight bones more on a hero: o.twist = { L: [three of the upper arm, one of the forearm], R: [...] }, in the order in which they follow the others in every skeleton he wears. */
export function twistOn(o) {
  if (o.twist !== undefined) return o.twist; o.twist = null; if (SIDES.some((s) => ['arm', 'fore', 'hand'].some((n) => !o.byName[n + s]))) return null; const T = {};
  for (const s of SIDES) T[s] = ['arm', 'arm', 'arm', 'fore'].map((n, i) => { const b = new THREE.Bone(); b.name = `tw${i}${s}`; b.axis = o.byName[(n === 'arm' ? 'fore' : 'hand') + s].position.clone().normalize(); o.byName[n + s].add(b); return b; });
  return (o.twist = T);
}
export const roll = (T, s, r, t, k) => { const d = share(r, t, k); T[s].forEach((b, i) => b.quaternion.setFromAxisAngle(b.axis, d[i])); };

/** A skeleton with them at its end: bones and bind matrices as they were, and for each of the eight that of the bone it lies in. */
export function skeleton(bones, inverses, T, model) {
  if (!T) return new THREE.Skeleton(bones, inverses); const at = (n) => model.bones.findIndex((b) => b.name === n), B = [...bones], I = [...inverses];
  for (const s of SIDES) T[s].forEach((b, i) => { const k = at((i < 3 ? 'arm' : 'fore') + s); B.push(b); I.push(inverses[k] || new THREE.Matrix4()); }); return new THREE.Skeleton(B, I);
}

/** The same triangles with the points of both arms shared out over the twist bones. The model keeps its own shares: whoever asks a model which bone holds what is told as before. */
export function twisted(model, g) {
  if (g.twist) return g.twist; const S = (model.twist ||= split(model)); if (!S) return (g.twist = g); const v = new THREE.BufferGeometry(); for (const a in g.attributes) v.setAttribute(a, S[a] || g.attributes[a]);
  v.setIndex(g.index); v.boundingBox = g.boundingBox; v.boundingSphere = g.boundingSphere; v.lod = g.lod; v.low = g.low; v.setDrawRange(g.drawRange.start, g.drawRange.count); return (g.twist = v);
}
function split(model) {
  const { position: P, skinIndex: J, skinWeight: K } = model.geo.attributes, B = model.bones, n = B.length, id = Object.fromEntries(B.map((b, i) => [b.name, i])), W = []; B.forEach((b, i) => { W[i] = new V(...b.pos); if (b.parent >= 0) W[i].add(W[b.parent]); }); const L = new Map();
  for (const [q, s] of SIDES.entries()) { if (['arm', 'fore', 'hand'].some((x) => id[x + s] === undefined)) return null; for (const [a, b, first] of [['arm', 'fore', n + q * 4], ['fore', 'hand', n + q * 4 + 3]]) { const A = W[id[a + s]], d = W[id[b + s]].clone().sub(A); L.set(id[a + s], { A, d, l: d.lengthSq(), first, fore: a === 'fore' }); } }
  const j = new Uint8Array(P.count * 4), k = new Uint8Array(P.count * 4), p = new V(), sum = new Map();
  for (let i = 0; i < P.count; i++) {
    sum.clear(); const add = (b, w) => { if (w > 0) sum.set(b, (sum.get(b) || 0) + w); };
    for (let c = 0; c < 4; c++) { const w = K.getComponent(i, c), b = J.getComponent(i, c), l = L.get(b); if (!(w > 0)) continue; if (!l) { add(b, w); continue; } const h = Math.max(0, Math.min(1, p.fromBufferAttribute(P, i).sub(l.A).dot(l.d) / l.l)); if (l.fore) { add(l.first, w * (1 - h)); add(b, w * h); } else { const u = h * 2, e = Math.min(1, Math.floor(u)), f = u - e; add(l.first + e, w * (1 - f)); add(l.first + e + 1, w * f); } }
    const R = [...sum].sort((x, y) => y[1] - x[1]).slice(0, 4), all = R.reduce((a, x) => a + x[1], 0) || 1; let left = 255; R.forEach(([b, w], c) => { j[i * 4 + c] = b; k[i * 4 + c] = Math.round(w / all * 255); left -= k[i * 4 + c]; }); if (R.length) k[i * 4] += left;
  }
  return { skinIndex: new THREE.BufferAttribute(j, 4), skinWeight: new THREE.BufferAttribute(k, 4, true) };
}
