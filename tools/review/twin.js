// The same moment of the game drawn by both renderers, WebGL2 and WebGPU, as two pictures to lay side by side: what the WebGPU twins of the shaders still owe.
//   node tools/review/twin.js class=paladin secs=8 size=1280x720 q=mid area=forsaken_wilds lvl=12 seed=3 only=webgpu
//   writes tools/tests/out/twin_<class>_<webgl|webgpu>.png and says what each renderer complained of, each complaint once with its count
const { open, OUT } = require('../tests/lib'), path = require('path');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)])), [w, h] = (a.size || '1280x720').split('x').map(Number);
(async () => {
  for (const gpu of a.only ? [a.only] : ['webgl', 'webgpu']) {
    const o = await open({ viewport: { width: w, height: h }, touch: h > w, quiet: true }), P = o.page, said = new Map(); P.removeAllListeners('console'); P.removeAllListeners('pageerror');
    const note = (s) => { s = s.replace(/localhost:\d+/g, '').slice(0, +(a.len || 700)); said.set(s, (said.get(s) || 0) + 1); }; P.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') note(m.text()); }); P.on('pageerror', (e) => note('PAGE ERROR ' + String(e.stack || e)));
    await P.goto(`${o.url}?go&whole&class=${a.class || 'paladin'}&seed=${a.seed || 3}&q=${a.q || 'mid'}&gpu=${gpu}${a.q2 ? "&" + a.q2 : ""}${a.lvl ? '&lvl=' + a.lvl : ''}${a.area ? '&area=' + a.area : ''}`);
    for (let i = 0; i < 400; i++) { if (await P.evaluate(() => window.READY || window.FAILED)) break; await new Promise((r) => setTimeout(r, 250)); }
    const bad = await P.evaluate(() => window.FAILED); if (bad) note('FAILED ' + bad); else {
      await P.waitForFunction(() => APP.G.live, null, { timeout: 30000 }).catch(() => note('never live')); await P.evaluate(() => { APP.hold = true; });
      const r = await P.evaluate(([n]) => { const G = APP.G; for (let i = 0; i < n; i++) { APP.steer(); G.update(1 / 30); if (!G.build) break; G.stage.age(1 / 30); } G.stage.render(0); return { gpu: !!G.stage.gpu, why: APP.gpu.why, calls: G.stage.R.info.render.calls ?? G.stage.R.info.render.drawCalls }; }, [Math.round(+(a.secs || 8) * 30)]).catch((e) => ({ threw: String(e).slice(0, 300) }));
      await P.evaluate(() => { APP.hold = false; }); await new Promise((r) => setTimeout(r, +(a.wait || 500))); await P.evaluate(() => { APP.hold = true; }); await new Promise((r) => setTimeout(r, 150));      // a few real frames: three's WebGPU moves skeletons on once for each frame of its own, not for each picture asked of it
      const file = path.join(OUT, `twin_${a.class || 'paladin'}${a.tag ? '_' + a.tag : ''}_${gpu}.png`); await P.screenshot({ path: file }); console.log(gpu, JSON.stringify(r), file);
    }
    for (const [s, n] of said) console.log(`  ${n} x ${s}`); await o.close();
  }
})();
