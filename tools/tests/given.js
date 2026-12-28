// WebGPU: things that go before they were ever drawn must not take with them what every shader shares. Two lands, fights, the bag opened and shut; any refusal by the card is a fault. About 45 seconds.
//   node tools/tests/given.js [areas=forsaken_wilds,infernal_forge]
const { open } = require('./lib'), a = Object.fromEntries(process.argv.slice(2).map((s) => s.split('=')));
(async () => {
  let bad = 0; await Promise.all((a.areas || 'forsaken_wilds,infernal_forge').split(',').map(async (area, n) => {
    const o = await open({ viewport: { width: 1280, height: 720 } }), P = o.page; await P.goto(`${o.url}?go&class=paladin&area=${area}&seed=${3 - n}&q=low&lvl=12`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 90000 });
    await P.evaluate(() => { const B = APP.stage.R._bindings, was = B?.deleteForRender; window.GONE = [0, 0]; if (was) B.deleteForRender = function (ro) { GONE[0]++; if (this.get(ro).initialized !== true) GONE[1]++; return was.call(this, ro); }; APP.G.hero.save.auto = true; APP.G.hero.hpMax = APP.G.hero.hp = 1e6; });
    for (let i = 0; i < 16; i++) { if (i % 4 === 3) await P.evaluate((i) => { const G = APP.G, r = G.route[Math.min(G.route.length - 1, (i + 1) / 4)], p = r && G.nav.free(r.cx, r.cz, 6); if (p) { G.hero.x = p.x; G.hero.z = p.z; } }, i); await P.evaluate(() => APP.hud.open('bag')); await P.waitForTimeout(500); await P.evaluate(() => APP.hud.close()); await P.waitForTimeout(1300); }
    const [all, never] = await P.evaluate(() => GONE), on = await P.evaluate(() => !!APP.gpu?.on); bad += o.errors.length; console.log(`${area}: ${on ? `${all} things went, ${never} of them never drawn` : 'WebGL2 draws, nothing to see here'}, errors ${o.errors.length}`); if (on && !never) console.log('  nothing went undrawn this time: the case was not met'); await o.close();
  })); console.log(bad ? `${bad} faults` : 'ok'); process.exit(bad ? 1 : 0);
})();
