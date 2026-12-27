// The new smith (npc_smith, live/smithy.js) in the town, many pictures out of one visit: him close by at every station, the yard at the game's distance, the shop with him. It turns the switch on for its own visit (?smith=1).
//
//   node tools/review/smithy.js <out folder> [size=1280x720] [q=mid] [dpr=1] [only=anvil,fire,...] [jobs=<file>]
//
// Writes one picture for each job of JOBS below and prints what the tool states were. A minute to load on an idle machine and about five seconds a picture; on a busy one three times that.
// A job: n its name; do: code run once in the page (G the area, S the driver, at('anvil') puts him there, day(function*(S){...}) gives him something to do in place of his day);
// secs: how long to let it run; cam: [x, y, z, distance, which way the camera stands (degrees, 45 is the game's), how high it looks from] or none for the game's own camera; hero: where the hero stands; nohero, alone: without the hero, without the others; ui: with the interface; eval: what to print.
const fs = require('fs'), path = require('path'), { open } = require('../tests/lib.js'), out = process.argv[2]; if (!out || out.includes('=')) { console.log('node tools/review/smithy.js <out folder> [size=WxH] [q=] [only=] [jobs=]'); process.exit(1); } fs.mkdirSync(out, { recursive: true });
const a = Object.fromEntries(process.argv.slice(3).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)])), [w, h] = (a.size || '1280x720').split('x').map(Number), C = { nohero: 1, alone: 1 };
const JOBS = [
  { n: 'yard', secs: 3, ui: 1 }, { n: 'yard_far', hero: [51, 44], secs: 2, ui: 1 },
  { n: 'anvil', ...C, do: "at('anvil'); day(function*(S){ S.k.tongs = true; S.heat = .95; yield* S.blows(); })", secs: 3.6, cam: [52.0, 1.0, 40.85, 6.5, 20, 18], eval: 'S.k' }, { n: 'anvil_side', ...C, secs: .27, cam: [52.0, 1.0, 40.85, 6.5, 60, 25] },
  { n: 'fire', ...C, do: "at('fire'); day(function*(S){ yield* S.smelt(); })", secs: 2.4, cam: [50.2, 1.1, 40.85, 7.5, 30, 20], eval: '[S.k, S.fire, S.heat]' }, { n: 'fire_back', ...C, secs: 2, cam: [50.2, 1.1, 40.85, 7.5, 150, 25] },
  { n: 'tub', ...C, do: "at('tub'); day(function*(S){ S.k.tongs = true; S.heat = .9; yield* S.quench(); })", secs: 1.6, cam: [51.9, 1.0, 41.5, 6.5, 70, 22], eval: '[S.k, S.heat, S.steam]' },
  { n: 'bench', ...C, do: "at('bench'); day(function*(S){ yield* S.take('file_take', 'file'); yield* S.round('file', 9); })", secs: 3.2, cam: [54.0, 1.0, 40.4, 6.5, 35, 28], eval: 'S.k' },
  { n: 'wheel', ...C, do: "at('wheel'); day(function*(S){ S.k.tool = 'blade'; S.k.grind = true; yield* S.round('grind', 9); })", secs: 3.2, cam: [56.0, .9, 39.9, 6.5, 30, 22], eval: '[S.k, S.spin]' },
  { n: 'axe', ...C, hero: [49, 42.5], do: "at('axe'); day(function*(S){ yield* S.axe(true); })", secs: 9.5, cam: [47.0, 1.2, 40.2, 7.5, 60, 20], eval: '[S.k, S.glow]' },
  { n: 'front', ...C, hero: [54.6, 42.8], do: "at('front'); S.p.shopping = 2; S.drop()", secs: 1.5, cam: [53.5, 1.0, 41.75, 5, 46, 10] }, { n: 'front_side', ...C, secs: .2, cam: [53.5, 1.0, 41.75, 5, 136, 10] },
  { n: 'day', hero: [54.6, 42.8], do: 'S.p.shopping = 0; S.day = S.life(); S.first = false', secs: 40, eval: '[S.k, S.p.x, S.p.z]', ui: 1 }, { n: 'shop', ui: 1, do: "G.town.open(G.town.by.npc_upgrade)", shop: 1, secs: 1 },
];
const J = (a.jobs ? eval(fs.readFileSync(a.jobs, 'utf8')) : JOBS).filter((j) => !a.only || a.only.split(',').includes(j.n));
(async () => {
  const o = await open({ viewport: { width: w, height: h }, dpr: +(a.dpr || 1), touch: h > w || !!a.touch }), P = o.page, t0 = Date.now(), T = () => ((Date.now() - t0) / 1000).toFixed(0);
  await P.goto(`${o.url}?go&class=${a.class || 'paladin'}&seed=3&q=${a.q || 'mid'}&area=herrington_hollow&smith=1${a.zoom ? '&zoom=' + a.zoom : ''}`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 250000 }); const bad = await P.evaluate(() => window.FAILED); if (bad) { console.log('FAILED', bad); await o.close(); process.exit(1); }
  await P.waitForFunction(() => APP.G.live && APP.G.town.by.npc_upgrade.smith?.kit, null, { timeout: 120000 }); console.log('live', T());
  await P.evaluate(async () => {
    APP.hold = true; const G = APP.G, h = G.hero, AT = (await import('/src/data/smithy.js')).STATIONS; h.save.auto = false; window.POS = [54.6, 42.8]; window.S = G.town.by.npc_upgrade.smith; window.HOLDAT = () => { h.x = POS[0]; h.z = POS[1]; h.vx = h.vz = 0; h.manual = 1e9; }; HOLDAT();
    window.at = (n) => { const s = AT[n]; Object.assign(S.p, { x: s.x, z: s.z, yaw: s.yaw, vx: 0, vz: 0 }); }; window.day = (f) => { S.R.reset(); S.k = S.nothing(); S.go = null; S.near = false; S.face = null; S.ready = false; S.day = (function* () { yield* f(S); for (;;) yield; })(); };
  });
  for (const j of J) {
    await P.evaluate((j) => { if (j.hero) POS = j.hero; HOLDAT(); if (j.do) new Function('G', 'APP', j.do)(APP.G, APP); window.SHOP = !!j.shop; }, j);
    for (let n = Math.round((j.secs ?? 1) * 30); n > 0; n -= 45) await P.evaluate((n) => { const G = APP.G; for (let i = 0; i < n; i++) { HOLDAT(); if (SHOP) G.town.pose(1 / 30); else { APP.steer(); HOLDAT(); G.update(1 / 30); } G.stage.age(1 / 30); } }, Math.min(n, 45));
    await P.evaluate((j) => {
      const G = APP.G, st = G.stage, ui = document.querySelector('#ui'); ui.style.visibility = j.ui ? '' : 'hidden'; st.was ||= [st.yaw, st.pitch, st.zoom]; if (!j.cam) [st.yaw, st.pitch, st.zoom] = st.was;
      for (let i = 0; i < (j.shop ? 40 : 3); i++) { HOLDAT(); if (j.shop) G.town.pose(1 / 30); else G.update(1 / 30); if (j.cam) { const [x, y, z, d, yw, pt] = j.cam; st.aim.set(x, y - .9, z); st.at.copy(st.aim); st.yaw = yw * Math.PI / 180; st.pitch = pt * Math.PI / 180; st.zoom = d / st.dist; } else { APP.camera(1 / 30); if (!j.shop) st.at.copy(st.aim); } if (j.nohero) G.hero.body.root.visible = false; if (j.alone) for (const p of G.town.all) if (p.body && p.id !== 'npc_upgrade') p.body.root.visible = false; st.render(1 / 30); APP.hud.frame(1 / 30); }
    }, j);
    await P.screenshot({ path: path.join(out, j.n + '.png'), timeout: 200000 }); console.log(j.n, T(), JSON.stringify(await P.evaluate((c) => (c ? new Function('G', 'return (' + c + ')')(APP.G) : { calls: APP.stage.R.info.render.calls, tris: APP.stage.R.info.render.triangles }), j.eval)));
  }
  console.log('errors', o.errors.length, o.errors.slice(0, 3), 'secs', T()); await o.close();
})();
