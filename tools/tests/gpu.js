// How long the graphics card works on a picture under WebGPU, with and without one of its own effects, in milliseconds (the middle of many pictures, and the slow end).
//   node tools/tests/gpu.js class=paladin area=forsaken_wilds lvl=12 q=mid size=1280x720 secs=8 off=flow        both runs one after the other: everything on, then without `off`
//   do=<script, G and APP at hand> runs when the land is there. Waits its turn for the card like twin.js, so nothing else draws meanwhile. Under a minute.
const { open } = require('./lib'), fs = require('fs'), path = require('path'), os = require('os');
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)])), [w, h] = (a.size || '1280x720').split('x').map(Number);
const LOCK = path.join(os.tmpdir(), 'velscour_gpu.lock'), nap = (ms) => new Promise((r) => setTimeout(r, ms)); let mine = false;
const turn = async () => { for (let i = 0; i < 600; i++) { try { fs.mkdirSync(LOCK); mine = true; return; } catch { try { if (Date.now() - fs.statSync(LOCK).mtimeMs > 240000) fs.rmdirSync(LOCK); } catch {} await nap(1000); } } };
process.on('exit', () => { if (mine) try { fs.rmdirSync(LOCK); } catch {} }); process.on('SIGINT', () => process.exit(1));
(async () => {
  await turn(); let bad = 0; const got = [];
  for (const off of a.off ? ['', a.off] : ['']) {
    const o = await open({ viewport: { width: w, height: h }, touch: h > w }), P = o.page, said = new Set(); P.removeAllListeners('console'); P.on('console', (m) => { if (m.type() === 'error') said.add(m.text().slice(0, 500)); });
    await P.goto(`${o.url}?go&whole&gpu=webgpu&class=${a.class || 'paladin'}&seed=${a.seed || 3}&q=${a.q || 'mid'}${off ? '&off=' + off : ''}${a.lvl ? '&lvl=' + a.lvl : ''}${a.area ? '&area=' + a.area : ''}`);
    await P.waitForFunction(() => window.FAILED || (window.READY && APP.G.live), null, { timeout: 60000 }); if (await P.evaluate(() => window.FAILED || !APP.gpu.on)) { console.log('no WebGPU here', await P.evaluate(() => window.FAILED || APP.gpu.why)); process.exit(1); }
    if (a.do) await P.evaluate((c) => new Function('G', 'APP', c)(APP.G, APP), a.do); await nap(2000);
    const r = await P.evaluate(async (ms) => { const T = APP.gpu.T, S = APP.G.stage, clock = new T.GPUTimer(S.R), was = S.render, wait = [], cpu = []; S.render = function (dt) { const t = performance.now(); clock.begin(); was.call(this, dt); wait.push(clock.end()); cpu.push(performance.now() - t); }; const t0 = performance.now(), n0 = S.R.info.frame; await new Promise((r) => setTimeout(r, ms)); S.render = was; const fps = (S.R.info.frame - n0) / (performance.now() - t0) * 1000;
      const g = (await Promise.all(wait)).map((q) => q?.delta).filter((v) => v > 0).sort((x, y) => x - y); cpu.sort((x, y) => x - y); const at = (L, k) => +(L[Math.floor(L.length * k)] || 0).toFixed(2); return { gpu: at(g, .5), gpu95: at(g, .95), cpu: at(cpu, .5), cpu95: at(cpu, .95), fps: Math.round(fps), pictures: g.length, draws: S.R.info.render.drawCalls, tris: S.R.info.render.triangles }; }, +(a.secs || 8) * 1000);
    got.push(r); console.log((off ? 'without ' + off : 'everything').padEnd(22), JSON.stringify(r)); for (const s of said) { bad = 1; console.log('  said:', s); } await o.close();
  }
  if (got[1]) console.log('costs'.padEnd(22), `gpu ${(got[0].gpu - got[1].gpu).toFixed(2)} ms, script ${(got[0].cpu - got[1].cpu).toFixed(2)} ms`); process.exit(bad);
})().catch((e) => { console.log(String(e).slice(0, 900)); process.exit(1); });
