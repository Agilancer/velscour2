// Moving lights, as many as the scene likes. Each frame the ones that matter are sorted into a grid of 2 m cells round the hero, four (or
// eight) to a cell, and every pixel only looks at its own cell. Colours are linear and may be far above 1. Under WebGPU the card does the sorting, and none is left out (gpu/cluster.js).
import * as THREE from 'three';
import { GPU } from './gpu.js';
import { WORLD } from './surface.js';
import { wob } from '../core/math.js';

export class Lights {
  constructor(tex = 1, max = 96, n = 34, cell = 2) {
    this.n = n; this.cell = cell; this.tex = tex; this.max = max; this.cap = tex * 4; this.all = new Set(); this.near = [];
    this.g = new Uint8Array(n * n * tex * 4); this.tG = new THREE.DataTexture(this.g, n, n * tex, THREE.RGBAFormat, THREE.UnsignedByteType); this.d = new Float32Array(max * 2 * 4); this.tL = new THREE.DataTexture(this.d, max, 2, THREE.RGBAFormat, THREE.FloatType);
    this.bounds = new Float64Array(max * 3); this.fill = new Uint8Array(n * n); WORLD.tGrid.value = this.tG; WORLD.tLights.value = this.tL; WORLD.uGrid.value.set(0, 0, n, cell); this.t = 0; this.scale = 1;
    if (GPU.has('cluster')) { this.cluster = new GPU.Cluster(GPU.R, n, tex > 1 ? 24 : 16); this.max = this.cluster.max; }
  }
  /** {x, y, z, r: reach in metres, c: [r,g,b], p: power, flick: 0..1, life: seconds or none, ease} returns the light; change it freely, remove() it when done. */
  add(o) { const l = { x: 0, y: 1, z: 0, r: 6, c: [1, 1, 1], p: 10, flick: 0, soft: 1, seed: Math.random() * 99, life: 0, t: 0, ...o }; this.all.add(l); return l; }
  flash(x, y, z, c, p = 30, r = 7, life = .25) { return this.add({ x, y, z, c, p, r, life, halo: .22 }); }
  remove(l) { this.all.delete(l); }
  clear() { this.all.clear(); }
  update(dt, cx, cz) {
    this.t += dt; const { n, cell, near, max, d, g, fill, cap } = this, half = n * cell / 2, ox = Math.floor((cx - half) / cell) * cell, oz = Math.floor((cz - half) / cell) * cell; near.length = 0;
    for (const l of this.all) {
      if (l.life) { l.t += dt; if (l.t >= l.life) { this.all.delete(l); continue; } } const dx = l.x - cx, dz = l.z - cz, distance2 = dx * dx + dz * dz;
      if (distance2 > (half + l.r) ** 2) continue;
      const D = Math.sqrt(distance2);
      const f = l.flick ? 1 + l.flick * (wob(this.t * 7 + l.seed) * .55 + wob(this.t * 17 + l.seed * 2) * .3 - .15) : 1, k = l.life ? (1 - l.t / l.life) ** 1.6 : 1; l.now = l.p * f * k * this.scale; l.rank = l.now * l.r / (3 + Math.max(0, D - l.r * .6)); near.push(l);
    }
    near.sort((a, b) => b.rank - a.rank); if (near.length > max) near.length = max;
    WORLD.uGrid.value.set(ox, oz, n, cell);
    if (this.cluster) { this.cluster.near = near; return; }

    // WebGL cell membership depends on the ordered XZ footprints, not lamp
    // colour, flicker or height. Keep full precision at cell boundaries.
    let grid = ox !== this.ox || oz !== this.oz || this.count !== near.length;
    let data = this.count !== near.length;
    const bounds = this.bounds;
    for (let i = 0; i < near.length; i++) {
      const l = near[i], j = i * 3, o = i * 4, q = (max + i) * 4;
      const r = Math.fround(l.c[0] * l.now), green = Math.fround(l.c[1] * l.now), b = Math.fround(l.c[2] * l.now);
      if (bounds[j] !== l.x || bounds[j+1] !== l.z || bounds[j+2] !== l.r) {
        grid = data = true;
        bounds[j] = l.x; bounds[j+1] = l.z; bounds[j+2] = l.r;
        d[o] = l.x; d[o+2] = l.z; d[o+3] = 1 / l.r;
      }
      const y = Math.fround(l.y), soft = Math.fround(l.soft);
      if (d[o+1] !== y || d[q] !== r || d[q+1] !== green || d[q+2] !== b || d[q+3] !== soft) {
        data = true;
        d[o+1] = y; d[q] = r; d[q+1] = green; d[q+2] = b; d[q+3] = soft;
      }
    }
    this.count = near.length; this.ox = ox; this.oz = oz;
    if (data) this.tL.needsUpdate = true;
    if (!grid) return;
    g.fill(0); fill.fill(0);
    for (let i = 0; i < near.length; i++) {
      const l = near[i];
      const x0 = Math.max(0, Math.floor((l.x - l.r - ox) / cell)), x1 = Math.min(n - 1, Math.floor((l.x + l.r - ox) / cell)), z0 = Math.max(0, Math.floor((l.z - l.r - oz) / cell)), z1 = Math.min(n - 1, Math.floor((l.z + l.r - oz) / cell));
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
        const px = Math.max(0, Math.abs(ox + (x + .5) * cell - l.x) - cell / 2), pz = Math.max(0, Math.abs(oz + (z + .5) * cell - l.z) - cell / 2); if (px * px + pz * pz > l.r * l.r) continue;
        const c = z * n + x, k = fill[c]; if (k >= cap) continue; fill[c]++; g[((k >> 2) * n * n + c) * 4 + (k & 3)] = i + 1;
      }
    }
    this.tG.needsUpdate = true;
  }
}
