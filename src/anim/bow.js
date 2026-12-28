// A bow that is drawn. The models have a string of their own, straight from tip to tip: it is taken off and strung anew, so that it runs to the fingers that pull it,
// the limbs give, and an arrow lies on it from the moment she reaches for the string until it flies.
import * as THREE from 'three';
import { HELD, surface } from '../render/surface.js';

const V = THREE.Vector3, UP = new V(0, 1, 0), a = new V(), b = new V(), STR = new WeakMap();
/** What is wood and what is string: a string is all long thin triangles; wood never is. */
function part(g) {
  let c = STR.get(g); if (c) return c; const P = g.geo.attributes.position, I = g.geo.index.array, H = g.geo.boundingBox.max.y - g.geo.boundingBox.min.y, is = (i) => { const y = [P.getY(I[i]), P.getY(I[i + 1]), P.getY(I[i + 2])]; return Math.max(...y) - Math.min(...y) > H * .22; }, S = new Set();
  for (let i = 0; i < I.length; i += 3) if (is(i)) for (let k = 0; k < 3; k++) S.add(I[i + k]); const end = (s) => { let m = -9; for (const i of S) m = Math.max(m, P.getY(i) * s); const v = new V(); let n = 0; for (const i of S) if (P.getY(i) * s > m - .03) { v.add(a.fromBufferAttribute(P, i)); n++; } return v.multiplyScalar(1 / n); };
  c = { is, ok: S.size > 5 }; if (c.ok) { c.up = end(1); c.dn = end(-1); c.half = (c.up.y - c.dn.y) / 2; } const line = (i) => { const y = P.getY(i), u = (y - c.dn.y) / (c.up.y - c.dn.y || 1); return Math.abs(y) < c.half * .88 && Math.hypot(P.getX(i) - c.dn.x - (c.up.x - c.dn.x) * u, P.getZ(i) - c.dn.z - (c.up.z - c.dn.z) * u) < .016; }, long = is; if (c.ok) c.is = (i) => long(i) || (line(I[i]) && line(I[i + 1]) && line(I[i + 2]));      // and the windings on it
  STR.set(g, c); return c;
}
let cordG, shaftG; const cord = () => (cordG ||= new THREE.CylinderGeometry(1, 1, 1, 5, 1, true).translate(0, .5, 0));
/** An arrow from its nock, along +Y: shaft, a broad iron head, three goose feathers. */
function shaft() {
  if (shaftG) return shaftG; const G = [[new THREE.CylinderGeometry(.0065, .0065, .74, 6).translate(0, .37, 0), [.34, .23, .13]], [new THREE.ConeGeometry(.019, .075, 4).scale(1, 1, .35).translate(0, .775, 0), [.30, .30, .33]], ...[0, 1, 2].map((k) => { const f = new THREE.BoxGeometry(.030, .13, .003); f.attributes.position.setX(0, f.attributes.position.getX(0)); return [f.translate(.019, .085, 0).rotateY(k * Math.PI * 2 / 3), [.62, .57, .46]]; })], p = [], n = [], c = [], ix = [];
  for (const [g, k] of G) { const o = p.length / 3; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(...k); ix.push(...Array.from(g.index.array, (i) => i + o)); }
  shaftG = new THREE.BufferGeometry(); for (const [k, v] of [['position', p], ['normal', n], ['color', c]]) shaftG.setAttribute(k, new THREE.Float32BufferAttribute(v, 3)); shaftG.setIndex(ix); return shaftG;
}
/** Strings the bow in a mesh made of model g. pull(N, k): the string to the point N (in the bow's own frame), k of the way; arrow: whether one lies on it. */
export function strung(mesh, g) {
  const c = part(g); if (!c.ok) return null; const G = mesh.geometry, I = G.index.array, [f, n] = G.lod || [0, G.index.count], keep = []; for (let i = f; i < f + n; i += 3) if (!c.is(i)) keep.push(I[i], I[i + 1], I[i + 2]);
  const own = new THREE.BufferGeometry(); for (const k in G.attributes) own.setAttribute(k, k === 'position' ? G.attributes[k].clone() : G.attributes[k]); own.setIndex(keep); own.lod = own.low = [0, keep.length]; own.boundingBox = G.boundingBox; own.boundingSphere = G.boundingSphere.clone(); own.boundingSphere.radius *= 1.5; mesh.geometry = own;
  const P = own.attributes.position, was = Float32Array.from(P.array), foot = mesh.material.userData.u?.uFoot, its = foot && { ...HELD, uniforms: { uFoot: foot } }, M = surface(new THREE.MeshStandardMaterial({ color: '#8d7f63', roughness: .8 }), its), W = surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .1 }), its), str = [0, 1].map(() => { const m = new THREE.Mesh(cord(), M); m.castShadow = true; mesh.add(m); return m; }), arrow = new THREE.Mesh(shaft(), W); arrow.castShadow = true; arrow.visible = false; mesh.add(arrow);
  const T = [c.up.clone(), c.dn.clone()], mid = c.up.clone().add(c.dn).multiplyScalar(.5), N = mid.clone(); let bent = -1;
  const lay = (d) => {                                                      // the limbs give where they are thinnest: at the tips most of all, and come nearer to one another
    if (Math.abs(d - bent) > .004) { bent = d; const B = P.array; for (let i = 0; i < B.length; i += 3) { const u = Math.min(1.1, Math.abs(was[i + 1]) / c.half), e = u * u * d; B[i] = was[i] + e * .30; B[i + 1] = was[i + 1] * (1 - e * .16); } P.needsUpdate = true; }
    [c.up, c.dn].forEach((p, i) => T[i].set(p.x + d * .30, p.y * (1 - d * .16), p.z)); str.forEach((m, i) => { a.copy(T[i]).sub(N); const l = a.length(); m.position.copy(N); m.quaternion.setFromUnitVectors(UP, a.divideScalar(l)); m.scale.set(.0042 / mesh.scale.x, l, .0042 / mesh.scale.z); });
  }; lay(0);
  return { mid, pull(at, k, nocked, rest) { N.copy(mid).lerp(at, k); lay(Math.max(0, Math.min(.75, N.x - mid.x))); arrow.visible = nocked; if (nocked) { arrow.position.copy(N); arrow.quaternion.setFromUnitVectors(UP, b.copy(rest).sub(N).normalize()); arrow.scale.set(1 / mesh.scale.x, 1 / mesh.scale.y, 1 / mesh.scale.z); } } };
}
