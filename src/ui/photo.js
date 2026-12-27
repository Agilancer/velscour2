// Photographs a thing from its own model. The small pictures on the sheets were taken by it (tools/review/icons.js); where a thing is shown large it takes one more, when the thing is chosen: a small picture blown up is mush beside sharp iron.
// One lamp leads, warm, from the upper left, as on the frames; what comes from the right is cold and weak, and there are embers below.
import * as THREE from 'three';
import { loadGLB } from '../core/glb.js';
import { subset } from '../core/outfit.js';
import { cutGeo } from '../game/body.js';
import { JEWELS, SLOTS } from '../data/items.js';

const V = new THREE.Vector3(), B = new THREE.Box3(), YAW = { helm: -.5, shoulders: -.25, chest: -.4, gloves: -.3, legs: -.35, boots: -.6 }, SMALL = new Set([...JEWELS.ring, ...JEWELS.amulet, 'life_flask', 'gold_pile', 'mana_flask', 'scroll', 'ring', 'amulet']);
export class Studio {
  constructor(n, canvas = document.createElement('canvas')) {
    this.n = n; const R = this.R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(n * 2, n * 2, false); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.3; R.setClearColor(0, 0);
    const S = this.S = new THREE.Scene(); this.C = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 50); const L = (c, k, x, y, z) => { const l = new THREE.DirectionalLight(c, k); l.position.set(x, y, z); S.add(l); }; L('#ffe6c4', 4.4, -2.6, 3.6, 3.6); L('#a4b0c4', 1.0, 4, 1.6, -1); L('#ff8450', .45, 1.5, -3, 1.2); S.add(new THREE.HemisphereLight('#94949c', '#35241a', 1.5));
    const env = new THREE.PMREMGenerator(R), E = new THREE.Scene(); E.add(new THREE.Mesh(new THREE.SphereGeometry(10, 16, 12), new THREE.MeshBasicMaterial({ color: '#2c2b2d', side: THREE.BackSide }))); for (const [c, x, y, z, s] of [['#fff0d8', -4.5, 5, 5, 3], ['#aab6c8', 6, 2, 0, 1.5], ['#ff9a60', 3, -5, 2, 1]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(5) })); m.position.set(x, y, z); E.add(m); } E.traverse((e) => { e.frustumCulled = false; }); S.environment = env.fromScene(E, .03).texture; S.environmentIntensity = 1; env.dispose();
  }
  shot(geo, tex, x, at, { yaw = -.42, pitch = .28, roll = 0, fill = .92, half = false } = {}) {
    const { n: N, S, C, R } = this; if (half) { const p = geo.attributes.position, q = geo.index.array, [a, n] = geo.lod || [0, q.length], o = []; for (let i = a; i < a + n; i += 3) if (p.getX(q[i]) > .02) o.push(q[i], q[i + 1], q[i + 2]); geo = geo.clone(); geo.setIndex(o); geo.lod = [0, o.length]; geo.setDrawRange(0, o.length); }
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex.base, normalMap: tex.normal, roughnessMap: tex.orm, metalnessMap: tex.orm, aoMap: tex.orm, emissiveMap: tex.emissive || null, emissive: tex.emissive ? '#fff' : '#000', emissiveIntensity: 1.6, metalness: 1, roughness: 1, side: THREE.DoubleSide })), g = new THREE.Group(); m.frustumCulled = false; /* the stairs of the land outside have no say in here (render/lift.js) */ g.add(m); g.rotation.set(pitch, yaw, roll, 'ZXY'); g.updateMatrixWorld(true); S.add(g);
    const P = geo.attributes.position, I = geo.index.array, [a, n] = geo.lod || [0, Math.min(I.length, geo.drawRange.count === Infinity ? I.length : geo.drawRange.count)], st = geo.lod ? geo.lod[0] : geo.drawRange.start; const X = [], Y = [], Z = []; for (let i = st; i < st + n; i += 5) { V.fromBufferAttribute(P, I[i]).applyMatrix4(m.matrixWorld); X.push(V.x); Y.push(V.y); Z.push(V.z); } const cut = half ? .012 : .004; for (const l of [X, Y, Z]) l.sort((q, r) => q - r); const at0 = (l, k) => l[Math.min(l.length - 1, Math.floor(l.length * k))]; B.min.set(at0(X, cut), at0(Y, cut), at0(Z, 0)); B.max.set(at0(X, 1 - cut), at0(Y, 1 - cut), at0(Z, 1)); const c = B.getCenter(new THREE.Vector3()), s = B.getSize(new THREE.Vector3()), h = Math.max(s.x, s.y) / 2 / fill; C.left = -h; C.right = h; C.top = h; C.bottom = -h; C.position.set(c.x, c.y, c.z + 10); C.updateProjectionMatrix(); R.render(S, C); x.drawImage(R.domElement, at[0], at[1], N, N); g.removeFromParent(); m.material.dispose(); if (half) geo.dispose();
  }
  /** One piece of a suit; false where the model has none. */
  piece(model, slot, x, at) { const i = SLOTS.indexOf(slot), g = subset(model, [slot], false); if (!g || (g.lod && !g.lod[1])) return false; this.shot(g, model.tex, x, at, { yaw: YAW[slot], half: i === 1 || i === 3, roll: i === 3 ? -.5 : 0 }); return true; }
  /** A weapon, a jewel, a flask. */
  thing(model, name, x, at) { const g = cutGeo(model, 255, 0), s = model.geo.boundingBox.getSize(new THREE.Vector3()); this.shot(g, model.tex, x, at, s.y > Math.max(s.x, s.z) * 2.1 ? { roll: -.785, yaw: -.35, pitch: .1, fill: .97 } : { yaw: -.4, pitch: SMALL.has(name) ? .5 : .18 }); }
  end() { this.S.environment?.dispose(); this.R.dispose(); this.R.forceContextLoss(); }
}
export const file = (it) => (it.suit ? `${it.cls}_${it.suit}` : `${SMALL.has(it.model) ? 'l_' : 'w_'}${it.model}`), free = (m) => { for (const t of Object.values(m.tex)) { t?.dispose?.(); t?.image?.close?.(); } for (const g of [...Object.values(m.geos || {}), ...Object.values(m.cuts || {})]) g.dispose(); m.geo.dispose(); };
/** Scraps that were cut off with a neighbouring piece: islands much smaller than the thing itself, and under a skirt the feet. */
function tidy(x, N, legs) {
  const D = x.getImageData(0, 0, N, N), d = D.data, L = new Int32Array(N * N), A = [0], C = [0], Q = new Int32Array(N * N); for (let s = 0; s < N * N; s++) { if (L[s] || d[s * 4 + 3] < 40) continue; const id = A.length; let h = 0, t = 0, y = 0; L[s] = id; Q[t++] = s; while (h < t) { const i = Q[h++], X = i % N; y += (i / N) | 0; for (const j of [X ? i - 1 : -1, X < N - 1 ? i + 1 : -1, i - N, i + N]) if (j >= 0 && j < N * N && !L[j] && d[j * 4 + 3] >= 40) { L[j] = id; Q[t++] = j; } } A.push(t); C.push(y / t); }
  if (A.length < 3) return; const b = A.indexOf(Math.max(...A)); for (let i = 0; i < N * N; i++) { const l = L[i]; if (l && l !== b && (A[l] < A[b] * .07 || legs && C[l] > C[b] + N * .19 && A[l] < A[b] * .22)) d[i * 4 + 3] = 0; } x.putImageData(D, 0, 0);
}
let studio = null, idle = 0, line = Promise.resolve(); const seen = new Map(), kept = new Map(), BIG = 320;
/** A picture of this thing, 320 px wide, as an address for a background; the same thing is photographed once. One after another, and the studio is struck when nothing has been asked for in a while. */
export function photo(it, base = '') {
  const id = it.suit ? `${file(it)}.${it.slot}` : file(it); if (seen.has(id)) {
    const hit = kept.get(id); if (hit) { kept.delete(id); kept.set(id, hit); }
    return seen.get(id);
  }
  const p = line.then(async () => {
    clearTimeout(idle);
    const m = await loadGLB(`${base}assets/models/${file(it)}.glb`, { maxTex: 1024, own: true });
    const c = Object.assign(document.createElement('canvas'), { width: BIG, height: BIG });
    try {
      const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
      studio ||= new Studio(BIG);
      if (it.suit) { if (!studio.piece(m, it.slot, x, [0, 0])) return null; tidy(x, BIG, it.slot === 'legs'); }
      else studio.thing(m, it.model, x, [0, 0]);
    } finally { free(m); }
    const u = URL.createObjectURL(await new Promise((ok) => c.toBlob(ok, 'image/webp', .9))), im = new Image();
    im.src = u;
    try { await im.decode(); } catch (e) { URL.revokeObjectURL(u); throw e; }
    kept.set(id, im);
    if (kept.size > 24) {
      const [key, old] = kept.entries().next().value;
      kept.delete(key); seen.delete(key); URL.revokeObjectURL(old.src);
    }
    return u;
  }).catch(() => { seen.delete(id); return null; }).finally(() => {
    clearTimeout(idle); idle = setTimeout(() => { studio?.end(); studio = null; }, 20000);
  });
  line = p; seen.set(id, p); return p;
}
