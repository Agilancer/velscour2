// Mobile WebGL and memory regressions. node tools/tests/mobile.js [low|mid|high] [area]
// "route" in place of an area measures the same five full loads without the context tests.
const { open, OUT } = require('./lib'), assert = require('node:assert/strict'), path = require('node:path');
const [q = 'low', area = 'ruined_temple'] = process.argv.slice(2), route = area === 'route';
const timeout = 180000;

async function run() {
  const o = await open({ viewport: { width: 390, height: 844 }, dpr: 3, touch: true }), p = o.page;
  try {
    p.on('crash', () => o.errors.push('page crashed'));
    await p.addInitScript(() => {
      // Count bitmap pixels created and explicitly closed, without holding references to the bitmaps.
      const make = createImageBitmap, close = ImageBitmap.prototype.close;
      let bytes = 0, peak = 0, active = 0, pending = 0;
      window.createImageBitmap = async (...args) => {
        pending = Math.max(pending, ++active);
        try { const b = await make(...args); bytes += b.width * b.height * 4; peak = Math.max(peak, bytes); return b; }
        finally { active--; }
      };
      ImageBitmap.prototype.close = function () { bytes -= this.width * this.height * 4; return close.call(this); };
      window.bitmaps = () => ({ liveMiB: Math.round(bytes / 1048576), peakMiB: Math.round(peak / 1048576), pending });
      // Let the test advance the clock, with no dependence on the host's drawing speed.
      const raf = requestAnimationFrame;
      window.requestAnimationFrame = (f) => raf((t) => { if (window.APP?.G?.live && !window.resume) APP.hold = true; f(t); });
    });
    await p.goto(o.url + `?go&whole&gpu=webgl2&class=paladin&q=${q}&seed=3&area=${route ? 'ruined_temple' : area}`, { timeout });
    await p.waitForFunction(() => window.FAILED || window.APP?.G?.live, null, { timeout });
    assert.equal(await p.evaluate(() => window.FAILED), undefined);
    const load = (place) => p.evaluate(async (place) => {
      const G = APP.G, st = G.stage; APP.hold = true;
      if (place) await G.load(G.hero.save, { area: place, seed: 3 });
      if (!G.wardrobe.has('t_angel_statue') || !G.wardrobe.ready.t_angel_statue.tex.base.image.width) throw Error('Lost painted skill model');
      G.live = true; APP.hud.bind(G);
      for (let i = 0; i < 5; i++) { APP.steer(); G.update(1 / 30); st.age(1 / 30); }
      st.at.copy(st.aim); APP.camera(1 / 30); st.render(1 / 30);
      // Every picture that was loaded goes to the card and is then let go by the page (core/glb.js, PICTURES).
      const P = (await import('/src/core/glb.js')).PICTURES; while (st.feed(16)) ;
      return { place: G.place.id, ...bitmaps(), ...st.R.info.memory, ready: Object.keys(G.wardrobe.ready).length, held: P.gone.size, late: P.late.length,
        gl: st.R.getContext().getError(), draws: st.R.info.render.calls };
    }, place);
    const first = await load(null);
    console.log(first); assert.equal(first.gl, 0);
    assert.ok(first.held > 50 && first.late === 0 && first.liveMiB < 40, 'unpacked pictures are kept beside the ones on the card');
    if (route) {
      for (const id of ['gallows_road', 'crowfield', 'ruined_temple', 'ruined_temple']) {
        const r = await load(id); console.log(r);
        assert.equal(r.gl, 0); assert.equal(r.place, id); assert.ok(r.draws > 10); assert.ok(r.pending < 40);
        if (id === first.place) {
          assert.ok(r.liveMiB <= first.liveMiB + 12 && r.ready <= first.ready + 5, 'previous land retained');
          assert.ok(r.held <= first.held + 30, 'pictures of a land that was left are still remembered');
          assert.ok(r.geometries <= first.geometries + 16 && r.textures <= first.textures + 30, 'GPU resources grew on repeat');
        }
      }
      assert.ok(first.pending < 40, 'unbounded image decode');
    } else {
      for (const [width, height, bag] of [[844, 390, false], [390, 844, true]]) {
        await p.evaluate(async (bag) => {
          const st = APP.stage;
          if (bag) { await APP.room.build(); APP.hud.open('bag'); }
          APP.frame(1 / 30);
          window.before = { hero: APP.G.hero, t: APP.G.t, room: APP.alone, land: st.envRT };
          window.ext = st.R.getContext().getExtension('WEBGL_lose_context');
          ext.loseContext();
        }, bag);
        await p.waitForFunction(() => APP.recovering, null, { timeout });
        await p.setViewportSize({ width, height });
        await p.evaluate(() => {
          APP.frame(1 / 30);
          if (APP.G.t !== before.t) throw Error('clock advanced without graphics');
          ext.restoreContext();
        });
        await p.waitForFunction(() => window.FAILED || !APP.recovering, null, { timeout });
        // What the new card was given: every picture that had been let go, read again from its file.
        await p.evaluate(async () => { const P = (await import('/src/core/glb.js')).PICTURES, st = APP.stage; st.render(1 / 30); while (st.feed(16)) ; let bad = 0, n = 0; for (const t of P.gone) { n++; if (!st.R.properties.get(t).__webglTexture) bad++; } window.lit = { held: n, unlit: bad }; });
        const r = await p.evaluate(() => {
          const st = APP.stage;
          st.size(0, 0); APP.frame(1 / 30);
          return { failed: window.FAILED, hero: APP.G.hero === before.hero, room: !!APP.alone,
            sky: st.envRT !== before.land && !!st.S.environment, advanced: APP.G.t > before.t, aspect: st.C.aspect,
            gl: st.R.getContext().getError(), draws: st.R.info.render.calls, ...bitmaps(), ...window.lit };
        });
        console.log('restored', width, height, r);
        assert.ok(!r.failed && r.hero && r.sky && r.advanced && r.draws > 10); assert.equal(r.room, bag);
        assert.ok(r.held > 50 && r.unlit === 0 && r.liveMiB < 40, 'pictures did not come back after the context was lost, or stayed unpacked');
        assert.equal(r.aspect, width / height); assert.equal(r.gl, 0);
        await p.screenshot({ path: path.join(OUT, 'restored_' + width + '.png'), scale: 'css', timeout });
        if (bag) await p.evaluate(() => APP.hud.close());
      }
      const travelled = await p.evaluate(async () => {
        const trip = APP.travel('gallows_road');
        APP.hud.open('bag');
        await APP.hall();
        if (APP.alone || APP.hud.what || APP.inHall) throw Error('Panel or hall opened in transit');
        await trip;
        APP.frame(1 / 30);
        return [APP.G.place.id, APP.G.live, !!APP.failed, APP.stage.R.getContext().getError()];
      });
      assert.deepEqual(travelled, ['gallows_road', true, false, 0]);
      await p.evaluate(() => { window.resume = true; APP.hold = false; window.at = APP.G.t; });
      await p.waitForFunction(() => APP.G.t > at + .06, null, { timeout });
    }
    assert.deepEqual(o.errors, []); console.log('ok');
  } finally { await o.close(); }
}
run().catch((e) => { console.error(e); process.exitCode = 1; });
