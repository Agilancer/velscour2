// Which renderer draws the game. WebGPU where it was asked for (`?gpu=webgpu`) and the machine has it; today's WebGL2 renderer everywhere else, and whenever
// anything about WebGPU fails: no adapter, no device, a module that does not load. Nothing of three's WebGPU build is fetched unless it is going to be used.
// The WebGL2 path is the game as it always was. The WebGPU path has every shader a second time, in WGSL (src/render/gpu/): each place that makes a
// material asks `GPU.on` and takes its twin from `GPU`. Both read the same `{ value }` holders, so whoever sets a uniform never needs to know who draws.
export const GPU = { on: false, why: 'not asked for' };

/** Decide once, before the stage is built. Resolves to GPU; `GPU.on` says who draws, `GPU.why` why not. */
export async function pick(canvas, want) {
  if (want !== 'webgpu') return GPU;
  try {
    if (!navigator.gpu) throw new Error('this browser has no WebGPU');
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); if (!adapter) throw new Error('no adapter');
    const kit = await import('./gpu/index.js'); Object.assign(GPU, kit.KIT); GPU.R = await kit.renderer(canvas);          // only now is the canvas touched: a canvas that has given a webgpu context never gives a webgl2 one
    GPU.on = true; GPU.why = '';
  } catch (e) { GPU.on = false; GPU.R = null; GPU.why = String(e.message || e); console.warn('WebGPU is not used: ' + GPU.why); }
  return GPU;
}
