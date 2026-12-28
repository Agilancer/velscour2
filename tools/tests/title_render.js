// node tools/tests/title_render.js [width height [low]]
// Fixed steps, same animation and seed at every size. Count all draws (including
// the waves, shadows and mirror) between updates. A readback blocks until the
// frame finishes, so elapsed time is a diagnostic, not a device FPS estimate.
const assert = require('node:assert/strict');
const { open } = require('./lib.js');

(async () => {
  const [width = 390, height = 844, mode] = process.argv.slice(2).map((s, i) => i < 2 ? +s : s);
  const low = mode ? mode === 'low' : width < 1000;
  const o = await open({ viewport: { width, height }, dpr: low ? 3 : 1 });
  const p = o.page;
  try {
    await p.goto(o.url + 'tools/review/title.html?real&t=2&seed=3' + (low ? '&low' : ''));
    await p.waitForFunction(() => window.READY);
    const stats = await p.evaluate(() => {
      const { R, M, A } = T, gl = R.getContext(), pixel = new Uint8Array(4);
      const sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      for (const mesh of [M, A]) {
        const g = mesh.geometry;
        if (g.index.array.some((i) => i >= g.attributes.position.count)) throw Error('Invalid title mesh');
      }
      sync();
      R.info.autoReset = false;
      const samples = [];
      let triangles = 0, calls = 0, mirrors = 0;
      for (let i = -3; i < 15; i++) {
        R.info.reset();
        const start = performance.now(), last = T.nextMirror;
        T.update(1 / 30);
        T.render();
        sync();
        if (i < 0) continue;
        samples.push(performance.now() - start);
        triangles += R.info.render.triangles;
        calls += R.info.render.calls;
        mirrors += Number(last !== T.nextMirror);
      }
      return {
        width: gl.drawingBufferWidth, height: gl.drawingBufferHeight,
        triangles: Math.round(triangles / samples.length), calls: calls / samples.length,
        mirrors, medianMs: samples.sort((a, b) => a - b)[7], error: gl.getError(),
      };
    });
    console.log(JSON.stringify(stats));
    assert.equal(stats.error, 0);
    assert.ok(stats.width * stats.height <= (low ? 700000 : 2500000));
    assert.ok(stats.mirrors > 0 && stats.mirrors < 15);
    // A rotation invalidates the cached reflection. A tap releases a fresh
    // wave, even when it happens within that same reflection interval.
    await p.setViewportSize({ width: height, height: width });
    await p.evaluate(() => { T.size(); T.update(1 / 30); T.render(); });
    await p.waitForFunction((tall) => {
      const im = T.U.tSky.value?.image;
      return im && (im.width < im.height) === tall;
    }, width > height);
    const result = await p.evaluate(() => {
      const last = T.nextMirror;
      T.surge();
      T.update(1 / 60);
      T.render();
      const refreshed = T.nextMirror !== last;
      const error = T.R.getContext().getError();
      T.dispose();
      return { refreshed, error, maps: T.maps.size };
    });
    assert.deepEqual(result, { refreshed: true, error: 0, maps: 0 });
    assert.deepEqual(o.errors, []);
  } finally {
    await o.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
