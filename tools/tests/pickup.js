// node tools/tests/pickup.js [390x844|844x390|1280x720]
// Use the canvas input handlers and the game clock. Keep unrelated fights out
// of the test and control the rolls so both empty and full jars are exercised.
const { open } = require('./lib');
const assert = require('node:assert/strict');
const [width, height] = (process.argv[2] || '390x844').split('x').map(Number);
const touch = width < 1000;

(async () => {
  const o = await open({ viewport: { width, height }, touch }), P = o.page;
  try {
    await P.goto(o.url + '?go&whole&class=paladin&seed=3&q=low&lvl=5');
    await P.waitForFunction(() => window.FAILED || (window.READY && APP.G.live), null, { timeout: 150000 });
    await P.evaluate(async () => {
      if (window.FAILED) throw Error(FAILED);
      APP.hold = true;
      const G = APP.G, h = G.hero, st = G.stage, V = G.vigil;
      const { RATE } = await import('/src/data/goods.js');
      G.packs.length = 0;
      for (const f of G.foes) f.dead = true;
      h.save.auto = h.save.autoGear = false;
      V.vermin.clear(); V.vermin.next = 999;
      V.asks.length = 0; V.now = null; G.hud.ask(null);
      const props = G.wreck.all;
      // Reuse the cleared path to the first broken prop. A random critter
      // crossing requires two extra free spots far outside the test area.
      let crossing;
      V.vermin.way = () => crossing;
      window.step = (n) => {
        for (let i = 0; i < n; i++) { APP.steer(); G.update(1 / 30); st.age(1 / 30); }
      };
      window.place = async (kind, reward) => {
        const critter = !kind.startsWith('t_');
        const list = critter ? [await V.vermin.call(kind)] : props.filter(p => p.m === kind && !p.gone && !p.on && !props.some(q => q.on === p));
        let target, start;
        for (const p of list) {
          if (!p) continue;
          if (critter) { p.y = 0; p.t = 1; }
          for (let a = 0; a < 6.28; a += .4) {
            const x = p.x + 6 * Math.cos(a), z = p.z + 6 * Math.sin(a);
            if (G.nav.ok(x, z) && G.nav.clear(x, z, p.x, p.z)) { start = { x, z }; break; }
          }
          if (start) { target = p; break; }
        }
        if (!target) throw Error('No clear approach to ' + kind);
        crossing ||= [{ x: target.x, z: target.z }, start];
        G.wreck.all = critter ? [] : [target];
        for (const k of Object.keys(RATE)) RATE[k] = reward.includes(k) ? 10 : 0;
        Object.assign(h, start, { vx: 0, vz: 0, busy: 0, tgt: null });
        G.input.to = { x: target.x, z: target.z, t: 0 }; // a previous floor command
        st.at.set(target.x, 0, target.z); st.aim.copy(st.at); st.shake = 0; st.look(0);
        const p = st.screen(target.x, critter ? target.b.height * target.size / 2 : .35, target.z);
        window.result = () => ({
          hit: !!(target.gone || target.hits), to: !!G.input.to || !!APP.finger,
          moved: Math.hypot(h.x - start.x, h.z - start.z), gold: h.save.gold,
          items: h.save.bag.length, busy: G.loot.collecting, loose: G.loot.all.length + G.wreck.purse.all.length
        });
        return { x: p.x, y: p.y, before: result() };
      };
    });
    for (const [kind, reward] of [['t_crate', ''], ['t_urn', 'gold gear'], ['fold', ''], ['tithe_rat', 'gold'], ['blown', 'gear']]) {
      const { x, y, before } = await P.evaluate(args => place(...args), [kind, reward]);
      if (touch) await P.touchscreen.tap(x, y);
      else await P.mouse.click(x, y);
      const early = await P.evaluate(() => { step(10); return result(); });
      assert.ok(early.hit && !early.to && !early.moved, kind + ' walked on tap ' + JSON.stringify(early));
      const after = await P.evaluate(() => {
        for (let i = 0; i < 300 && APP.G.loot.collecting; i++) step(1);
        step(15);
        const r = result(); APP.G.vigil.vermin.clear(); return r;
      });
      assert.equal(after.moved > 0, !!reward, kind + ' movement ' + JSON.stringify(after));
      assert.equal(after.gold > before.gold, reward.includes('gold'), kind + ' gold');
      assert.equal(after.items - before.items, +reward.includes('gear'), kind + ' gear');
      assert.ok(!after.busy && !after.loose, kind + ' did not finish');
      console.log(width, kind, reward || 'empty', 'walked', after.moved.toFixed(2));
    }
    const chest = await P.evaluate(() => {
      const G = APP.G, h = G.hero, s = h.save;
      const p = G.A.chests.find(c => !c.open && !c.gone);
      const spot = G.nav.free(p.x + .9, p.z + .9, 3);
      Object.assign(h, spot, { vx: 0, vz: 0, grip: 0 });
      s.auto = true;
      G.vigil.mood.ask = 0; // choose "Take it now" if this chest has a mouth
      G.A.props = [p]; G.fond = p;
      const gold = s.gold, items = s.bag.length, errand = G.errand.bind(G);
      let resumed;
      G.errand = (...args) => {
        if (!p.open) return errand(...args);
        resumed = { gold: s.gold - gold, items: s.bag.length - items, loose: G.loot.all.length };
        return null;
      };
      for (let i = 0; i < 450 && !resumed; i++) step(1);
      return resumed;
    });
    assert.ok(chest?.gold > 0 && chest.items >= 2 && !chest.loose, 'left chest early ' + JSON.stringify(chest));
    console.log(width, 'Auto resumed after', chest.gold, 'gold and', chest.items, 'items');
    assert.deepEqual(o.errors, []);
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
