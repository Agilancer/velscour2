// Count graphics commands during a repeatable burst. This is a workload comparison. Queue waits and scripted updates make it unsuitable for timing.
//   node tools/tests/renderwork.js [gpu=webgpu|webgl2] [off=compact] [wide|tablet] [shot=temple] [frames=5]
//   wide selects the Wizard in the Forsaken Wilds at high quality, landscape. Otherwise use the Paladin in the Ruined Temple on mid.
const { open, OUT } = require('./lib'), path = require('node:path'), assert = require('node:assert/strict');
const args = process.argv.slice(2), a = Object.fromEntries(args.map((x) => x.split('='))), wide = args.includes('wide');
const tablet = args.includes('tablet'), gpu = a.gpu || 'webgpu';
const viewport = tablet ? { width: 1180, height: 820 } : wide ? { width: 844, height: 390 } : { width: 390, height: 844 };
(async () => {
  const o = await open({ viewport, touch: true, dpr: tablet ? 2 : 1 }), p = o.page;
  try {
    await p.addInitScript(() => {
      let seed = 42, ready;
      Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      Object.defineProperty(window, 'READY', { get: () => ready, set: (v) => { ready = v; if (v && window.APP) APP.hold = true; } });
      window.stats = {};
      const trace = (type, name) => {
        const fn = type.prototype[name];
        type.prototype[name] = function (...args) { stats[name] = (stats[name] || 0) + 1; return fn.apply(this, args); };
      };
      if (window.GPUQueue) {
        trace(GPUQueue, 'submit'); trace(GPUQueue, 'writeBuffer'); trace(GPUCommandEncoder, 'beginRenderPass');
        trace(GPURenderPassEncoder, 'drawIndexedIndirect'); trace(GPUComputePassEncoder, 'dispatchWorkgroups');
        trace(GPURenderPassEncoder, 'executeBundles');
      }
      trace(WebGL2RenderingContext, 'clear'); trace(WebGL2RenderingContext, 'texSubImage2D');
    });
    const scene = wide ? 'class=wizard&q=high&area=forsaken_wilds' : 'class=paladin&q=mid&area=ruined_temple';
    await p.goto(o.url + `?go&whole&noquests&noway&seed=3&lvl=12&${scene}&gpu=${gpu}&off=${a.off || ''}`);
    await p.waitForFunction(() => window.FAILED || window.READY, null, { timeout: 420000 });
    const data = await p.evaluate(async ({ wide, gpu, frames }) => {
      if (window.FAILED || APP.stage.gpu !== (gpu === 'webgpu')) throw Error(window.FAILED || APP.gpu.why || 'wrong renderer');
      const G = APP.G, S = APP.stage, R = S.R, D = S.gpu && R.backend.device, sw = S.fx.p.swarm;
      APP.hold = true; G.userZoom = wide ? .55 : 1;
      const step = (dt) => { APP.camera(dt); APP.steer(); G.update(dt); };
      for (let i = 0; i < 120; i++) { step(1 / 30); S.age(1 / 30); }
      S.at.copy(S.aim);
      sw?.emit({ kind: 1, n: 384, x: G.hero.x, y: 1, z: G.hero.z, v: [1, 3], s: [.04, .10], life: [1, 1.5], c: [4, 1, .2] });
      const work = [];
      for (let i = 0; i < frames; i++) {
        window.stats = {}; step(1 / 60); S.render(1 / 60); APP.hud.frame(1 / 60);
        if (D) await D.queue.onSubmittedWorkDone();
        work.push({ ...window.stats, halos: S.post.mFog.uniforms.uN.value, draws: R.info.render.drawCalls ?? R.info.render.calls }); await new Promise(requestAnimationFrame);
      }
      const instances = sw?.indices ? new Uint32Array(await R.getArrayBufferAsync(sw.mesh.geometry.indirect))[1] : sw?.mesh.geometry.instanceCount;
      return { area: G.place.id, enemies: G.foes.length, x: G.hero.x, z: G.hero.z, width: S.post.w, height: S.post.h, work, instances, capacity: sw?.cap };
    }, { wide, gpu, frames: +(a.frames || 5) });
    console.log(JSON.stringify(data));
    if (a.shot) await p.screenshot({ path: path.join(OUT, path.basename(a.shot) + '.png'), timeout: 360000 });
    assert.equal(o.errors.length, 0);
  } finally { await o.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
