// The lamps of WebGPU: as many as there are. The card itself sorts them into the same grid of 2 m cells that lights.js fills on the processor for WebGL2, but looks at
// every lamp for every cell and keeps those that matter most just there (16 of up to 255, on high 24), where the texture had room for 4 of 96 (8 on high), first come, first served.
// What a lamp does to a wall is not decided here: surface.js (Grid) and shade.js (`lamp`) have the same falloff and the same knee as ever, there are only none missing.
//   lamps   three vec4f each: place, 1 / reach | colour times strength, soft | which shadow is its own (cast.js: number + 1, 0 none), how much of it, -, -
//   cells   for each cell how many, then their numbers
import * as T from 'three/webgpu';
import { storage } from 'three/tsl';
import { WORLD } from '../surface.js';

export const ROW = 3, LAMPS = { on: false, cap: 0, cells: null, lamps: null };

const FILL = (cap) => `struct U { grid: vec4f, n: i32 } @group(0) @binding(0) var<uniform> u: U; @group(0) @binding(1) var<storage, read_write> cells: array<u32>; @group(0) @binding(2) var<storage, read> lamps: array<vec4f>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u) { let id = g.x; let uGrid = u.grid; let uN = u.n;
  let n = u32(uGrid.z); if (id >= n * n) { return; } let at = uGrid.xy + (vec2f(f32(id % n), f32(id / n)) + .5) * uGrid.w; var ids: array<u32, ${cap}>; var ks: array<f32, ${cap}>; var m = 0u;
  for (var i = 0; i < uN; i++) { let a = lamps[i * ${ROW}]; let q = max(vec2f(0.), abs(at - a.xz) - uGrid.w * .5); let h2 = dot(q, q); if (h2 * a.w * a.w >= 1.) { continue; }
    let b = lamps[i * ${ROW} + 1]; let y = max(0., abs(a.y - 1.5) - 1.5); let r2 = h2 + y * y; let w = max(.02, 1. - r2 * a.w * a.w); let k = max(b.r, max(b.g, b.b)) * w * w / (1. + r2 * b.w);
    if (m == ${cap}u && k <= ks[${cap - 1}]) { continue; } var j = min(m, ${cap - 1}u); while (j > 0u && ks[j - 1u] < k) { ks[j] = ks[j - 1u]; ids[j] = ids[j - 1u]; j--; } ks[j] = k; ids[j] = u32(i); m = min(m + 1u, ${cap}u); }
  let o = id * ${cap + 1}u; cells[o] = m; for (var j = 0u; j < m; j++) { cells[o + 1u + j] = ids[j]; } }`;

export class Cluster {
  constructor(R, n, cap, max = 255) {
    this.R = R; this.n = n; this.cap = cap; this.max = max; this.d = new Float32Array(max * ROW * 4); this.u = new ArrayBuffer(32); const L = this.L = new T.StorageBufferAttribute(this.d, 4), C = this.C = new T.StorageBufferAttribute(new Uint32Array(n * n * (cap + 1)), 1);
    this.grid = new Float32Array(this.u, 0, 4); this.length = new Int32Array(this.u, 16, 1);
    this.previous = new Float32Array(this.d.length);
    LAMPS.on = true; LAMPS.cap = cap; LAMPS.cells = storage(C, 'uint', C.count).toReadOnly(); LAMPS.lamps = storage(L, 'vec4', L.count).toReadOnly(); this.near = null; this.lay();
  }
  /** What lies on the card; once more when there is another card (App.mind). */
  lay() {
    this.fresh = true;
    const { R, L, C, n, cap } = this, B = R.backend, D = this.dev = B.device; B.createStorageAttribute(L); B.createStorageAttribute(C); this.lamps = B.get(L).buffer; this.uni = D.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }); this.pipe = D.createComputePipeline({ layout: 'auto', compute: { module: D.createShaderModule({ code: FILL(cap), label: 'lamps to cells' }), entryPoint: 'main' } });      // three can do this too, but takes a quarter of a millisecond of the script for it, more than the sorting saves
    this.bind = D.createBindGroup({ layout: this.pipe.getBindGroupLayout(0), entries: [this.uni, B.get(C).buffer, this.lamps].map((buffer, binding) => ({ binding, resource: { buffer } })) }); this.groups = Math.ceil(n * n / 64);
  }
  /** Before a picture is drawn. What the processor still does is write down the lamps that are near; the card sorts them. */
  run(batch) {
    const { d, near, dev: D } = this; if (!near) return; for (let i = 0, o = 0; i < near.length; i++, o += ROW * 4) { const l = near[i], c = l.c, k = l.now; d[o] = l.x; d[o + 1] = l.y; d[o + 2] = l.z; d[o + 3] = 1 / l.r; d[o + 4] = c[0] * k; d[o + 5] = c[1] * k; d[o + 6] = c[2] * k; d[o + 7] = l.soft; d[o + 8] = l.slot || 0; d[o + 9] = l.shade || 0; }
    const g = WORLD.uGrid.value, a = this.grid, count = near.length * ROW * 4;
    const grew = this.length[0] < near.length;
    const moved = this.fresh || a[0] !== g.x || a[1] !== g.y || a[2] !== g.z || a[3] !== g.w || this.length[0] !== near.length;
    if (moved) {
      a[0] = g.x; a[1] = g.y; a[2] = g.z; a[3] = g.w; this.length[0] = near.length;
      D.queue.writeBuffer(this.uni, 0, this.u);
    }
    // Ranking uses positions and light intensities. The third vec4 only
    // controls shadow sampling, so a fading shadow needs no cell dispatch.
    let sort = moved, upload = this.fresh || grew;
    for (let i = 0; i < count; i++) {
      if (this.previous[i] === d[i]) continue;
      this.previous[i] = d[i]; upload = true;
      if (i % (ROW * 4) < 8) sort = true;
    }
    if (upload && count) D.queue.writeBuffer(this.lamps, 0, d, 0, count);
    this.fresh = false;
    if (!sort) return;
    const E = batch ? batch.commands() : D.createCommandEncoder(), P = E.beginComputePass({ label: 'lamps to cells' }); P.setPipeline(this.pipe); P.setBindGroup(0, this.bind); P.dispatchWorkgroups(this.groups); P.end(); if (!batch) D.queue.submit([E.finish()]);
  }
}
