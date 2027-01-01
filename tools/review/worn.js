// The real game: a hero puts on six pieces of six suits, one after another, the way a player does it (hero.wear), and is photographed in the land and in his bag.
//   node tools/review/worn.js <outdir> <class,class...> [mix=2] [size=390x844] [area=forsaken_wilds]        -> <class>_mix2_390x844.png (the land beside the bag). Says too how many meshes of which suits are drawn, so that one sees that a piece is swapped and not laid on top
const { open } = require('../tests/lib'), fs = require('fs'), path = require('path'); const [,, out, who = 'paladin', ...R] = process.argv, K = Object.fromEntries(R.map((s) => s.split('='))), [w, h] = (K.size || '390x844').split('x').map(Number), N = +(K.mix || 2);
(async () => {
  fs.mkdirSync(out, { recursive: true }); const o = await open({ viewport: { width: w, height: h }, dpr: 1, touch: w < 1000 }), P = o.page;
  for (const c of who.split(',')) {
    await P.goto(`${o.url}?go&whole&class=${c}&seed=3&q=mid&lvl=12${K.area ? '&area=' + K.area : ''}`); await P.waitForFunction(() => window.APP && APP.G && APP.G.live, null, { timeout: 120000 });
    const said = await P.evaluate(async ([c, N]) => {
      APP.hold = true; const { SUITS, makeItem } = await import('./src/data/items.js'), G = APP.G, H = G.hero, L = SUITS[c].slice(1), step = (n) => { for (let i = 0; i < n; i++) { APP.steer(); G.update(1 / 30); G.stage.age(1 / 30); } }; H.save.auto = false; const log = [];
      const drawn = () => [...H.body.outfit.meshes].filter(([, k]) => k.visible).map(([m, k]) => `${m.name || Object.keys(m).length}:${k.geometry.lod ? k.geometry.lod[1] / 3 : 0}`);
      log.push('before ' + drawn().length); for (const [j, slot] of ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'].entries()) { const it = makeItem(G.rnd, { lvl: 12, slot, cls: c }); it.cls = c; it.suit = L[(N + j * 3) % L.length]; H.wear(it); for (let i = 0; i < 400; i++) { await new Promise((r) => setTimeout(r, 25)); const m = G.wardrobe.ready[`${c}_${it.suit}`]; if (m && H.body.outfit.worn[slot] === m) break; } log.push(`${slot} ${it.suit}: ${drawn().length}`); }
      step(20); const q = H.body.outfit, own = [...q.meshes].find(([m]) => m === q.own)[1]; log.push('of his own suit only the body under it: ' + !!own.userData.under); for (let i = 0; i < 40; i++) APP.camera(.1); return log;
    }, [c, N]);
    const shot = async (n) => { await P.evaluate(() => { APP.hold = false; }); await P.waitForTimeout(700); const f = path.join(out, `~${n}.png`); await P.screenshot({ path: f }); return f; }, a = await shot('a'); await P.evaluate(() => APP.G.hud.open('bag')); const b = await shot('b');
    const f = path.join(out, `${c}_mix${N}_${w}x${h}.png`), two = await P.evaluate(async (L) => { const I = await Promise.all(L.map((d) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + d; }))), k = document.createElement('canvas'); k.width = I[0].width * 2 + 6; k.height = I[0].height; const x = k.getContext('2d'); x.drawImage(I[0], 0, 0); x.drawImage(I[1], I[0].width + 6, 0); return k.toDataURL('image/png').split(',')[1]; }, [a, b].map((p) => fs.readFileSync(p).toString('base64'))); fs.writeFileSync(f, Buffer.from(two, 'base64')); fs.unlinkSync(a); fs.unlinkSync(b); console.log(c, said.join(' | '), 'errors', o.errors.length);
  }
  await o.close();
})();
