// WebGPU liquid before the ground maps arrive, at tile boundaries, and with two consecutive spills.
//   node tools/tests/flow.js
const { open, modules } = require('./lib'), assert = require('node:assert/strict');
(async () => {
  const o = await open({ viewport: { width: 128, height: 128 } });
  try {
    await modules(o);
    const result = await o.page.evaluate(async () => {
      const { pick } = await import('./src/render/gpu.js'), gpu = await pick(document.createElement('canvas'), 'webgpu');
      if (!gpu.on) throw Error(gpu.why);
      const { Stage } = await import('./src/render/stage.js'), S = new Stage(gpu.R.domElement, 'mid'), R = S.R;
      await S.load();
      const g = S.gore, f = g.flow, compute = R.compute, tiles = [];
      R.compute = function (k, d) { if (k === f.enter) tiles.push(d[2]); return compute.apply(this, arguments); };
      const step = (x, z) => { R.updateFrame(); g.run(1 / 60, x, z); };
      g.floor(null); step(0, 0); step(0, 0); step(16, 0); step(32, 16);
      const spill = async (x) => {
        g.splat(x, 16, 3, 3, 0); step(32, 16);
        const n = g.rt.width;
        return R.readRenderTargetPixelsAsync(g.rt, 0, 0, n, n);
      };
      const a = await spill(29); f.foot(29, 16, .4, 1); const b = await spill(35);
      let first = 0, second = 0, stale = 0;
      for (let i = 0; i < a.length; i++) { if (a[i]) first++; if (b[i]) second++; if (a[i] && b[i]) stale++; }
      return { tiles, first, second, stale, treads: f.treads };
    });
    assert.deepEqual(result.tiles, [16, 4, 7]); assert.ok(result.first && result.second);
    assert.equal(result.stale, 0); assert.equal(result.treads, 0);
    if (o.errors.length) throw Error(o.errors[0]);
    console.log('ok', result);
  } finally { await o.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
