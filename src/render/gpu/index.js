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
import { Bloom } from './bloom.js';
import { surface, lifted } from './surface.js';
import { shade } from './shade.js';
import { Flow } from './flow.js';
import { Swarm } from './swarm.js';
import { outline } from './outline.js';
import { Cluster } from './cluster.js';
import { Cast } from './cast.js';
import { Shafts } from './shafts.js';
import { Deep } from './deep.js';
import { squeeze, again } from './squeeze.js';
import { smooth, ahead } from './smooth.js';
import { Cull } from './cull.js';

const device = async (selected) => {
  const WANT = ['core-features-and-limits', 'timestamp-query', 'float32-filterable', 'rg11b10ufloat-renderable', 'depth-clip-control', 'clip-distances', 'indirect-first-instance', 'texture-compression-bc', 'texture-compression-etc2', 'texture-compression-astc'];      // not everything the card offers: some of it (16 bit floats in shaders) wants a compiler of its own that is not always there, and then no device is given at all
  const adapter = selected || await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); if (!adapter) throw new Error('no adapter'); return adapter.requestDevice({ requiredFeatures: WANT.filter((f) => adapter.features.has(f)), requiredLimits: { maxVertexBuffers: adapter.limits.maxVertexBuffers, maxVertexAttributes: adapter.limits.maxVertexAttributes } });      // a herd of many has seven buffers for each point; eight are promised
};
export async function renderer(canvas, adapter) {
  const D = await device(adapter);
  const R = new T.WebGPURenderer({ canvas, device: D, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); R._getFallback = null;      // three would quietly go on with a WebGL2 of its own; ours is the better one, and the reason is worth knowing
  try { await R.init(); R.clear(); /* the canvas is only taken at the first picture: if that fails, then here */ return smooth(R); } catch (e) { D.destroy(); e.taken = true; throw e; }      // taken: this canvas can no longer serve WebGL2 (gpu.js)
}

/** The card is gone (a driver that fell over, a laptop that changed cards): the same renderer on the same canvas gets a new one. All it had on the old card is forgotten, and made anew from what the game still holds as soon as it is
 *  drawn again; what was only on the card (rendered pictures, blood, drops) begins empty: stage.lostContext and restoreContext see to that. It stays the same object, so whoever holds it need not hear of it. */
async function revive(R) {
  // Shadow nodes and skeletons survive the device. Three caches their last frame by camera or skeleton.
  // Reusing frame 1 on consecutive resets can leave an entire moon shadow pass out of the restored picture.
  const { frameId, time } = R._nodes.nodeFrame;
  const old = R.backend, D = await device(), quietly = (f) => { try { f(); } catch { /* it lies on a card that is gone */ } }; for (const k of ['_animation', '_objects', '_geometries', '_attributes', '_pipelines', '_nodes', '_bindings', '_renderLists', '_bundles', '_renderContexts', '_textures']) quietly(() => R[k].dispose()); quietly(() => R.lighting.dispose()); quietly(() => old.device.destroy());
  R.backend = new old.constructor({ ...old.parameters, device: D }); R.lighting = new R.lighting.constructor(); R._quadCache.clear(); R._frameBufferTargets.clear(); R._cacheShadowNodes = new WeakMap(); R._compilingComputeNodes = new WeakMap(); R._pmremGenerator = R._currentRenderContext = R._currentRenderBundle = R._currentSourceMaterial = R._compilationPromises = R._precompilationState = R._renderTarget = null; R._callDepth = -1;
  R._initPromise = null; R._initialized = R._isDeviceLost = false; await R.init();
  Object.assign(R._nodes.nodeFrame, { frameId, time }); return smooth(R);
}

/** What metal mirrors is taken from a ball of sky: the twin of the one in stage.js. */
const sky = (M) => { const m = new T.NodeMaterial(); m.side = T.BackSide; const a = new T.Color(M.sky), b = new T.Color(M.ground); m.fragmentNode = tsl.vec4(tsl.mix(tsl.vec3(b.r, b.g, b.b).mul(.5), tsl.vec3(a.r, a.g, a.b).mul(1.5), tsl.smoothstep(-.15, .6, tsl.positionLocal.normalize().y)), 1); return m; };

export const KIT = { T, tsl, node, pass: post, sky, surface, shade, outline, lifted, ahead, revive, Cluster, Cast, Shafts, Deep, Bloom, squeeze, again, Flow, Swarm, Cull };
