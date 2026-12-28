// The WebGPU side of the engine: its renderer, and the twins of every shader the WebGL2 side writes in GLSL. Fetched only when WebGPU draws (src/render/gpu.js).
// A twin is hand-written WGSL (`wgslFn`) with the same names and the same arithmetic as its GLSL, line for line, and a little glue that hands it the uniforms.
// What differs between the two worlds, once, here:
//   - a rendered picture has its first row at the top: read it with `rt()` (it turns v over); pictures from files and from numbers are read as they are
//   - depth runs 0..1 where it ran -1..1: unproject with z, not z * 2 - 1. What is stored in a depth picture means the same in both
//   - a pixel's place (`screenCoordinate`) counts from the top
//   - smoothstep with its edges the wrong way round is not promised: `ss()` is
import * as T from 'three/webgpu';
import * as tsl from 'three/tsl';
import { node } from './lib.js';
import { post } from './post.js';
import { surface, lifted } from './surface.js';
import { shade } from './shade.js';
import { Flow } from './flow.js';
import { Swarm } from './swarm.js';
import { outline } from './outline.js';
import { Cluster } from './cluster.js';
import { Cast } from './cast.js';
import { Shafts } from './shafts.js';
import { Cull } from './cull.js';

export async function renderer(canvas) {
  const WANT = ['core-features-and-limits', 'timestamp-query', 'float32-filterable', 'rg11b10ufloat-renderable', 'depth-clip-control', 'clip-distances', 'indirect-first-instance', 'texture-compression-bc', 'texture-compression-etc2', 'texture-compression-astc'];      // not everything the card offers: some of it (16 bit floats in shaders) wants a compiler of its own that is not always there, and then no device is given at all
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }), device = await adapter.requestDevice({ requiredFeatures: WANT.filter((f) => adapter.features.has(f)), requiredLimits: { maxVertexBuffers: adapter.limits.maxVertexBuffers, maxVertexAttributes: adapter.limits.maxVertexAttributes } });      // a herd of many has eleven buffers for each point; eight are promised, most cards give more
  const R = new T.WebGPURenderer({ canvas, device, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); R._getFallback = null;      // three would quietly go on with a WebGL2 of its own; ours is the better one, and the reason is worth knowing
  await R.init(); return R;
}

/** What metal mirrors is taken from a ball of sky: the twin of the one in stage.js. */
const sky = (M) => { const m = new T.NodeMaterial(); m.side = T.BackSide; const a = new T.Color(M.sky), b = new T.Color(M.ground); m.fragmentNode = tsl.vec4(tsl.mix(tsl.vec3(b.r, b.g, b.b).mul(.5), tsl.vec3(a.r, a.g, a.b).mul(1.5), tsl.smoothstep(-.15, .6, tsl.positionLocal.normalize().y)), 1); return m; };

export const KIT = { T, tsl, node, pass: post, sky, surface, shade, outline, lifted, Cluster, Cast, Shafts, Flow, Swarm, Cull };
