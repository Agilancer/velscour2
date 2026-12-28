// The same moment of the game drawn by both renderers, WebGL2 and WebGPU, as two pictures to lay side by side: what the WebGPU twins of the shaders still owe.
//   node tools/review/twin.js class=paladin secs=8 (of real time; the two pictures are the same place, never quite the same moment) size=1280x720 q=mid area=forsaken_wilds lvl=12 seed=3 only=webgpu
//   do=<script, G and APP at hand> runs when the land is there, then=<script> after `secs`, the picture `after` seconds later (.4); tag=<word> goes into the file names; off=<names> leaves WebGPU's own effects out (gpu.js, GPU.has)
//   writes tools/tests/out/twin_<class>_<webgl|webgpu>.png and says what each renderer complained of, each complaint once with its count
const { open, OUT } = require('../tests/lib'), path = require('path');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)])), [w, h] = (a.size || '1280x720').split('x').map(Number);
// One at a time: several helpers ask for pictures at once, and the card gives up when four browsers want it together.
const fs = require('fs'), LOCK = path.join(require('os').tmpdir(), 'velscour_gpu.lock')      /* one for the whole machine: helpers work in several worktrees */, nap = (ms) => new Promise((r) => setTimeout(r, ms));
const turn = async () => { for (let i = 0; i < 600; i++) { try { fs.mkdirSync(LOCK); return; } catch { try { if (Date.now() - fs.statSync(LOCK).mtimeMs > 240000) fs.rmdirSync(LOCK); } catch {} await nap(1500); } } };
const done = () => { try { fs.rmdirSync(LOCK); } catch {} }; process.on('exit', done); process.on('SIGINT', () => process.exit(1));
(async () => {
  await turn();
  for (const gpu of a.only ? [a.only] : ['webgl', 'webgpu']) {
    const o = await open({ viewport: { width: w, height: h }, touch: h > w, quiet: true }), P = o.page, said = new Map(); P.removeAllListeners('console'); P.removeAllListeners('pageerror');
    const note = (s) => { s = s.replace(/localhost:\d+/g, '').slice(0, +(a.len || 700)); said.set(s, (said.get(s) || 0) + 1); }; P.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') note(m.text()); }); P.on('pageerror', (e) => note('PAGE ERROR ' + String(e.stack || e)));
    await P.goto(`${o.url}?go&whole&class=${a.class || 'paladin'}&seed=${a.seed || 3}&q=${a.q || 'mid'}&gpu=${gpu}${a.q2 ? "&" + a.q2 : ""}${a.off ? '&off=' + a.off : ''}${a.lvl ? '&lvl=' + a.lvl : ''}${a.area ? '&area=' + a.area : ''}`);
    for (let i = 0; i < 400; i++) { if (await P.evaluate(() => window.READY || window.FAILED)) break; await new Promise((r) => setTimeout(r, 250)); }
    const bad = await P.evaluate(() => window.FAILED); if (bad) note('FAILED ' + bad); else {
      await P.waitForFunction(() => APP.G.live, null, { timeout: 30000 }).catch(() => note('never live')); if (a.do) await P.evaluate((c) => new Function('G', 'APP', c)(APP.G, APP), a.do).catch((e) => note('do: ' + e)); await new Promise((r) => setTimeout(r, +(a.secs || 8) * 1000)); if (a.then) await P.evaluate((c) => new Function('G', 'APP', c)(APP.G, APP), a.then).catch((e) => note('then: ' + e)); if (a.then) await new Promise((r) => setTimeout(r, +(a.after || .4) * 1000));      // in real time, frame after frame: three's WebGPU moves skeletons on once for each frame of its own, and a clock that is stepped without them leaves the bodies behind
      const r = await P.evaluate(() => { APP.hold = true; const G = APP.G; return { gpu: !!G.stage.gpu, why: APP.gpu.why, fps: Math.round(1000 / APP.ms), calls: G.stage.R.info.render.drawCalls ?? G.stage.R.info.render.calls }; }).catch((e) => ({ threw: String(e).slice(0, 300) })); await new Promise((r) => setTimeout(r, 150));
      const file = path.join(OUT, `twin_${a.class || 'paladin'}${a.tag ? '_' + a.tag : ''}_${gpu}.png`); await P.screenshot({ path: file }); console.log(gpu, JSON.stringify(r), file);
    }
    for (const [s, n] of said) console.log(`  ${n} x ${s}`); await o.close();
  }
})();
