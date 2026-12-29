// node tools/tests/painted.js webgl2|webgpu — draw every attachment and a wisp
// through the game shaders on pale and dark ground, without a campaign.
const { open, modules, OUT } = require('./lib.js');
const assert = require('node:assert/strict');
const path = require('node:path');
const want = process.argv[2] || 'webgl2';
assert.ok(['webgl2', 'webgpu'].includes(want));
(async () => {
  const o = await open({ viewport: { width: 720, height: 340 } });
  try {
    await modules(o);
    const counts = await o.page.evaluate(async mode => {
      const { pick } = await import('./src/render/gpu.js');
      const { texture } = await import('./src/render/stage.js');
      const { Lights } = await import('./src/render/lights.js');
      const { Particles } = await import('./src/render/fx.js');
      const { Souls } = await import('./src/live/fight.js');
      const { afflictions } = await import('./src/game/afflictions.js');
      const canvas = document.body.appendChild(document.createElement('canvas'));
      document.body.style.margin = '0';
      const gpu = await pick(canvas, mode, 'all');
      if (mode === 'webgpu' && !gpu.on) throw Error(gpu.why);
      const T = gpu.on ? gpu.T : await import('three');
      const R = gpu.on ? gpu.R : new T.WebGLRenderer({ canvas });
      const D = gpu.on && R.backend.device;
      if (D) D.pushErrorScope('validation');
      R.setSize(720, 340);
      const C = new T.OrthographicCamera(-7.2, 7.2, 3.4, -3.4, .01, 15), S = new T.Scene();
      C.position.z = 6;
      new Lights(1);
      const p = new Particles(await texture('assets/tex/fx.webp', { repeat: false }), 1);
      S.add(p.mesh);
      const G = { t: .28, live: true, fx: { p }, stage: { S, yaw: 0 }, party: { guest: true },
        hero: { x: 0, z: 0 }, foes: [], allies: [] };
      const add = (x, y, mask) => {
        const netPose = [];
        netPose[16] = mask;
        G.foes.push({ x, y, z: 0, netPose, body: { height: 1.7 }, scale: 1, r: .42 });
      };
      // Mask bits are in LAN order. Leave room for the shoulder offset.
      for (let i = 0; i < 17; i++) {
        const x = i % 6 * 2.35 - 5.95, y = 1.46 - Math.floor(i / 6) * 2.25;
        add(x - (i === 16 ? -.36 : .26), y, 1 << i);
      }
      add(5.8, -3, 7);
      p.attach = buf => afflictions(G, buf);
      p.update(.01);
      const souls = new Souls({ G });
      souls.kill({ F: {}, x: 0, z: 0, champion: true });
      souls.all.length = 1;
      Object.assign(souls.all[0], { el: 'cold', x: 5.85, y: -1.16, z: 0, t: .7 });
      souls.update(0, 0);
      window.backdrop = colour => { S.background = new T.Color(colour); R.render(S, C); };
      window.backdrop(0x292125);
      if (D) {
        await D.queue.onSubmittedWorkDone();
        const err = await D.popErrorScope();
        if (err) throw Error(err.message);
      }
      return [p.q.g.instanceCount, souls.g.instanceCount];
    }, want);
    assert.deepEqual(counts, [22, 1]);
    for (const [key, colour] of [['dark', 0x292125], ['stone', 0xb9aba0]]) {
      await o.page.evaluate(v => window.backdrop(v), colour);
      await o.page.screenshot({ path: path.join(OUT, 'painted-' + want + '-' + key + '.png') });
    }
    assert.deepEqual(o.errors, []);
    console.log(want, '17 conditions, stacked wounds and soul rendered');
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
