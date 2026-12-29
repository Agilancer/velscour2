// The graphics card is taken away in the middle of a fight, on WebGPU: does the game come back by itself, twice in a row, with everything in the picture, and can one still travel afterwards? mobile.js asks the same of WebGL2.
//   node tools/tests/lost.js class=paladin area=forsaken_wilds q=mid to=gallows_road [times=2]        pictures: tools/tests/out/lost_0.png (before) lost_1.png ... lost_away.png. Use slow=1 for software graphics.
//   fixed=1 size=390x844 area=ruined_temple steps the same fight around each loss, without entering a dialogue or advancing during screenshots.
const { open, OUT } = require('./lib'), path = require('path'), nap = (ms) => new Promise((r) => setTimeout(r, ms));
const a = Object.fromEntries(process.argv.slice(2).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)]));
(async () => {
  const [width, height] = (a.size || '1280x720').split('x').map(Number);
  const o = await open({ viewport: { width, height }, touch: width < 1000 }), P = o.page, bad = []; let loads = 0; P.on('load', () => loads++); const need = (ok, what) => { if (!ok) { bad.push(what); console.log('  WRONG: ' + what); } };
  const slow = a.fixed || a.slow; if (slow) P.setDefaultTimeout(300000);
  if (a.fixed) {
    await P.addInitScript(() => {
      let ready;
      Object.defineProperty(window, 'READY', { get: () => ready, set: (v) => { ready = v; if (v && window.APP) APP.hold = true; } });
    });
  }
  await P.goto(`${o.url}?go${a.fixed ? '&whole&noquests&noway' : ''}&gpu=webgpu&class=${a.class || 'paladin'}&seed=3&lvl=20&q=${a.q || 'mid'}&area=${a.area || 'forsaken_wilds'}`); await P.waitForFunction(() => window.FAILED || (window.READY && APP.G.live), null, { timeout: slow ? 300000 : 60000 }); if (await P.evaluate(() => window.FAILED || !APP.gpu.on)) { console.log('no WebGPU here'); process.exit(1); }
  const look = async (ms) => {
    if (!a.fixed) await nap(ms);
    return P.evaluate(async (fixed) => {
      const c = document.querySelector('#c'), S = APP.stage, first = S.R.info.frame;
      for (let i = 0; i < 12; i++) {
        await new Promise((r) => requestAnimationFrame(r));
        if (fixed || (S.R.info.frame > first && (!S.Q.lazy || S.tick))) break;
      }
      // A WebGPU canvas expires at presentation. Capture it in the callback that draws this step.
      // Compare the same phase of the alternating moon-shadow pass on low and mid.
      if (fixed) { APP.hold = true; APP.stage.tick = false; APP.frame(1 / 60); }
      const b = await createImageBitmap(c), k = new OffscreenCanvas(64, 36), x = k.getContext('2d'); x.drawImage(b, 0, 0, 64, 36); const d = x.getImageData(0, 0, 64, 36).data; let m = 0; for (let i = 0; i < d.length; i += 4) m += d[i] + d[i + 1] + d[i + 2]; const R = APP.stage.R; return { frame: R.info.frame, shadow: !!APP.stage.moon.shadow.map && !APP.stage.moon.shadow.needsUpdate, light: +(m / 6912).toFixed(1), t: +APP.G.t.toFixed(2), place: APP.G.place.id, kills: APP.G.hero.save.kills, draws: R.info.render.drawCalls, tris: R.info.render.triangles, note: !!document.querySelector('#reconnect'), heap: Math.round(performance.memory.usedJSHeapSize / 1048576) };
    }, !!a.fixed);
  };
  let was = await look(9000); need(was.light > 5, 'initial picture is dark'); await P.screenshot({ path: path.join(OUT, 'lost_0.png') }); console.log('before', JSON.stringify(was)); loads = 0;
  for (let i = 1; i <= +(a.times || 2); i++) {
    const back = await P.evaluate(async (limit) => { window.HERO = APP.G.hero; const D = APP.stage.R.backend.device, t = performance.now(); D.destroy(); while (APP.stage.R.backend.device === D || APP.recovering) { if (performance.now() - t > limit) return -1; await new Promise((r) => setTimeout(r, 20)); } return Math.round(performance.now() - t); }, slow ? 240000 : 25000);
    need(back >= 0, 'it did not come back'); const s = await look(3500); await P.screenshot({ path: path.join(OUT, `lost_${i}.png`) }); console.log(`lost ${i}: back after ${back} ms`, JSON.stringify(s));
    need(s.t > was.t, 'the clock stands'); need(await P.evaluate(() => HERO === APP.G.hero), 'another hero'); need(s.light > was.light * .4, 'the picture is dark'); need(s.draws > 40, 'little is drawn');
    if (a.fixed) {
      need(s.frame > was.frame, 'render frame reused after reset');
      need(s.shadow, 'moon shadow missing after reset');
      need(s.draws >= was.draws * .85, 'missing draws in fixed scene');
    }
    need(!s.note, 'the notice stays'); need(await P.evaluate(() => { const S = APP.stage, D = S.R.backend.device; return [S.cast, S.lights.cluster, APP.G.build?.cull].every((k) => !k || (k.dev || k.d) === D) && (!S.cast || S.cast.slots.every((q) => !q.l || !q.miss)); }), 'lamps, their shadows or the props still lie on the lost card'); was = s;
  }
  await P.evaluate((to) => APP.travel(to), a.to || 'gallows_road'); await P.waitForFunction(() => window.FAILED || APP.G.live, null, { timeout: slow ? 300000 : 40000 }); const s = await look(4000); await P.screenshot({ path: path.join(OUT, 'lost_away.png') }); console.log('away  ', JSON.stringify(s)); need(s.place === (a.to || 'gallows_road') && s.light > 5 && s.draws > 40, 'travelling failed');
  need(!loads, 'the page was loaded anew'); const E = o.errors.filter((e) => !/AudioContext/.test(e)); need(!E.length, E.length + ' errors: ' + (E[0] || '').slice(0, 300)); console.log(bad.length ? 'FAILED' : 'ok'); await o.close(); process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.log('FAILED ' + String(e).slice(0, 600)); process.exit(1); });
