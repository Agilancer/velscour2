// GPU readback for the ordered particle draw. Crosses 32-bit words, partial groups, the end of the ring and a gap between pictures.
//   node tools/tests/swarm.js
const { open, modules } = require('./lib');
(async () => {
  const o = await open({ viewport: { width: 128, height: 128 } }), P = o.page;
  try {
    await modules(o);
    const counts = await P.evaluate(async () => {
      const { pick } = await import('./src/render/gpu.js'), gpu = await pick(document.createElement('canvas'), 'webgpu');
      if (!gpu.on) throw Error(gpu.why);
      const { Stage } = await import('./src/render/stage.js'), S = new Stage(gpu.R.domElement, 'high'), R = S.R;
      const sw = new gpu.Swarm(R, 'high', null, S.post.main.depthTexture), G = sw.mesh.geometry, result = [];
      const scene = new gpu.T.Scene(); scene.add(sw.mesh); S.lights.update(0, 0, 0); S.lights.cluster.run();
      R.setRenderTarget(S.post.main); R.clear(); R.setRenderTarget(null);
      const check = async (n, life, expected) => {
        R.updateFrame();
        if (n) sw.emit({ kind: 1, n, x: 0, y: 1, z: 0, v: [1, 2], s: [.02, .1], c: [1, .5, .2], life: [life, life] });
        sw.update(.02); R.render(scene, S.C);
        const read = async (a) => new Uint32Array(await R.getArrayBufferAsync(a));
        const args = await read(G.indirect), I = await read(sw.indices), p = new Float32Array(await R.getArrayBufferAsync(sw.P.value));
        let j = 0;
        for (let i = 0; i < sw.used; i++) if (p[i * 12 + 3] < p[i * 12 + 7]) {
          if (I[j++] !== i) throw Error('changed particle order at ' + i);
        }
        if (args.join() !== [6, j, 0, 0, 0].join() || j !== expected) throw Error('draw ' + args.join() + ', live ' + j + ', expected ' + expected);
        result.push(j);
      };
      await check(1, .05, 1); await check(31, 1, 32); await check(999, .03, 1030); await check(1, 1, 32);
      await check(sw.cap - 1032, 1, sw.cap - 1000); await check(55, .01, sw.cap - 1031);
      gpu.rush = true; sw.update(2); gpu.rush = false; await check(12, .05, 12); await check(0, 0, 12); await check(0, 0, 0);
      await check(65, 1, 65); sw.update(2); if (sw.used || sw.mesh.visible) throw Error('idle ring still active');
      await check(3, .05, 3); if (sw.used !== 3) throw Error('idle ring still simulates the old fight');
      sw.update(2);
      await check(1023, 1, 1023);
      await check(1, .01, 1023); // Empty last slot at the exact one-group boundary.
      await check(1, 1, 1024);   // First slot of a second group, with a hole before it.
      sw.update(2); await check(991, .01, 0); // Do not reuse the previous scan offsets.
      // Devices without the storage slots for compaction share the birth batch.
      gpu.off.add('compact');
      const direct = new gpu.Swarm(R, 'low', null, S.post.main.depthTexture);
      scene.remove(sw.mesh); scene.add(direct.mesh);
      direct.emit({kind:1,n:65,x:0,y:1,z:0,v:[1,2],s:[.02,.1],c:[1,.5,.2],life:[1,1]});
      for (let frame=1; frame<=2; frame++) {
        R.updateFrame(); direct.update(.02); R.render(scene,S.C);
        const p = new Float32Array(await R.getArrayBufferAsync(direct.P.value));
        if (direct.indices || direct.mesh.geometry.instanceCount !== 65) throw Error('direct draw count');
        for (let i=0; i<65; i++) if (!(Math.abs(p[i*12+3] - frame*.02) < .0001))
          throw Error('direct particle not simulated in order at '+i);
      }
      return result;
    });
    if (o.errors.length) throw Error(o.errors[0]);
    console.log('ok, live slots in order', counts.join(', '));
  } finally { await o.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
