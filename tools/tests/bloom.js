// Compare all levels to Three on a real WebGPU device. Odd sizes, bright
// asymmetric input and device replacement catch stale views, flips and clamping.
const { open, modules } = require('./lib'), assert = require('node:assert/strict');
(async () => {
  const o = await open({ viewport: { width: 127, height: 81 } });
  try {
    await modules(o);
    const data = await o.page.evaluate(async () => {
      const T = await import('three'), { pick } = await import('/src/render/gpu.js');
      const gpu = await pick(document.createElement('canvas'), 'webgpu', 'cluster,cast,swarm,flow,shafts,ao');
      if (!gpu.on) throw Error(gpu.why);
      const { Stage } = await import('/src/render/stage.js');
      const stage = new Stage(gpu.R.domElement, 'mid'), p = stage.post, R = stage.R;
      const scene = new T.Scene(), camera = new T.OrthographicCamera(-1,1,1,-1,0,5);
      scene.background = new T.Color(.1,.15,.35);
      const hot = new T.Mesh(new T.PlaneGeometry(.45,.6), new T.MeshBasicMaterial({ color: new T.Color(8,2,1) }));
      hot.position.set(-.23,.41,-2); scene.add(hot);
      const results = [];
      for (const [w,h,replace] of [[127,81],[80,128],[127,81],[127,81,true]]) {
        if (replace) {
          const old = R.backend.device;
          await old.queue.onSubmittedWorkDone();
          R.onDeviceLost = () => {};
          stage.lostContext(); await gpu.revive(R); stage.restoreContext();
          if (R.backend.device === old || p.bloom.device !== R.backend.device) throw Error('stale device');
        }
        stage.size(w,h);
        R.updateFrame(); R.setRenderTarget(p.main); R.render(scene,camera);
        await p.bloom.ready;
        if (!p.bloom.pipelines) throw Error('batch failed to compile');
        const levels = [...p.chain,...p.up];
        const read = async () => {
          const all = [];
          for (const t of levels) {
            const a = await R.readRenderTargetPixelsAsync(t,0,0,t.width,t.height);
            all.push(...Array.from(a, T.DataUtils.fromHalfFloat));
          }
          return all;
        };
        p.filterBloom(); const original = await read();
        if (!p.bloom.draw(p)) throw Error('not batched');
        const batch = await read(), diff = batch.map((x,i) => Math.abs(x-original[i]));
        const first = p.bloom.passes;
        p.bloom.draw(p);
        if (p.bloom.passes !== first) throw Error('rebuilt stable views');
        results.push({ w,h, replace:!!replace, levels: levels.length, max: Math.max(...diff), mean: diff.reduce((a,b)=>a+b,0)/diff.length, peak: Math.max(...original) });
      }
      return results;
    });
    console.log(data);
    assert.equal(o.errors.length,0);
    for (const t of data) assert.ok(t.peak > 1 && t.mean < .001 && t.max < .02);
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode=1; });
