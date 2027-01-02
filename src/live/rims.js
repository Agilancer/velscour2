// What a finger can break has a line round it (render/outline.js, kind `breaks`), so that nobody has to try. The things themselves are drawn many at a time and cannot carry one: for each that is near and in the picture a bare
// copy of the model stands in the same place, is drawn into the mask of the lines and nowhere else.
import * as THREE from 'three';
import { BRITTLE } from '../data/brittle.js';

/** How many at once, and how far from the hero, in metres. */
const MOST = { low: 26, mid: 40, high: 60 }, FAR = 24;

export class Rims {
  constructor(wreck) { this.w = wreck; this.G = wreck.G; this.pool = []; this.shapes = new Map(); this.L = []; this.t = -1e9; }
  clear() { for (const g of this.shapes.values()) g.dispose(); this.shapes.clear(); this.L.length = 0; this.t = -1e9; for (const r of this.pool) r.children[0].geometry = null; }
  /** The model with no more triangles than a line needs. */
  shape(n) { const G = this.G; if (n === 'keg') return G.train?.rails.kegs?.geometry; let g = this.shapes.get(n); if (g) return g; const m = G.build?.models[n]; if (!m?.geo) return null; g = new THREE.BufferGeometry(); for (const k of ['position', 'uv']) if (m.geo.attributes[k]) g.setAttribute(k, m.geo.attributes[k]); g.setIndex(m.geo.index); if (G.stage.Q.name === 'low') { const lod = m.extras.lods?.[1]; if (lod) g.setDrawRange(lod[0], lod[1]); } /* never the coarsest: where that has holes the line runs about inside the thing */ g.boundingSphere = m.geo.boundingSphere; this.shapes.set(n, g); return g; }
  copy(i) { let r = this.pool[i]; if (r) return r; r = this.pool[i] = new THREE.Group(); const u = new THREE.Mesh(undefined, new THREE.MeshBasicMaterial()); u.material.userData.u = {}; u.frustumCulled = false; u.matrixAutoUpdate = false; r.add(u); return r; }
  /** The nearest of them, chosen four times a second. */
  choose() { const G = this.G, h = G.hero, L = this.L, B = G.build, eye = G.stage.sight; L.length = 0; for (const p of this.w.all) { if (p.gone || (p.keg ? !G.train?.rails.kegs : !BRITTLE[p.m] || !p.mat || !B?.models[p.m]) || Math.abs(p.x - h.x) > FAR || Math.abs(p.z - h.z) > FAR) continue; if (!eye.sees(p.x, (p.y || 0) + .5 + (p.up ?? G.hero.up ?? 0) /* planes of the eye know the height of the ground */, p.z, 1.6)) continue; p.far9 = Math.hypot(p.x - h.x, p.z - h.z); L.push(p); } const n = MOST[G.stage.Q.name] || MOST.mid; if (L.length > n) { L.sort((a, b) => a.far9 - b.far9); L.length = n; } }
  outlines(o) {
    const w = this.w, G = this.G; if (!w.live || !G.live || !G.build || G.party?.guest) return; const now = performance.now(); if (!(now - this.t < 250)) { this.t = now; this.choose(); } /* by the clock on the wall: while a question stands the game waits and the picture still moves */ let i = 0;
    for (const p of this.L) { if (p.gone) continue; const g = this.shape(p.m); if (!g) continue; const r = this.copy(i++), u = r.children[0]; u.geometry = g; if (p.keg) u.matrixWorld.makeTranslation(p.x, 0, p.z); /* the powder of the trains (world/rails.js) */ else u.matrixWorld.fromArray(p.mat); u.modelViewMatrix.identity(); o.add('breaks', r); }
  }
}
