// The dodge (src/game/hero.js, dodge): two in hand, each back after 4 s, safe for its first .22 s. Shift on the keyboard, a button over the strike on glass, the left stick pressed on a controller (tools/tests/hands.js); Auto uses it too.
//   node tools/tests/dodge.js [of=monk,wizard] [size=390x844] [part=keys|all]
const { open } = require('./lib'); const a = Object.fromEntries(process.argv.slice(2).map((s) => s.split('='))), want = (p) => !a.part || a.part === p;
let bad = 0; const ok = (v, s) => { if (!v) { bad++; console.log('  WRONG', s); } };
(async () => {
  const [w, h] = (a.size || '390x844').split('x').map(Number), o = await open({ viewport: { width: w, height: h }, hasTouch: w < 1000 }), P = o.page;
  const go = async (c) => { await P.goto(`${o.url}?go&whole&class=${c}&seed=3&q=low&lvl=12`); await P.waitForFunction('window.READY || window.FAILED', null, { timeout: 90000 }); await P.waitForFunction(() => APP.G.live, null, { timeout: 60000 }); };
  if (want('keys')) {
    await go('monk'); const calm = () => P.evaluate(() => { const G = APP.G, h = G.hero; for (const f of G.foes) { f.stun = 1e9; f.x += 200; } h.save.auto = false; h.busy = 0; h.safe = 0; h.dart = false; h.darts = 2; h.hp = h.hpMax; G.input.cast = null; }); await calm();
    await P.keyboard.press('Shift'); await P.waitForTimeout(700); ok(await P.evaluate(() => APP.G.hero.darts < 1.5), 'Shift does nothing');
    await calm(); const b = await P.evaluate(() => { const e = document.querySelector('.dart'), r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; return { x, y, w: r.width, top: e.contains(document.elementFromPoint(x, y)), op: +getComputedStyle(e).opacity }; }); ok(b.top && b.w >= 40 && b.op > .9, `the button cannot be reached: ${JSON.stringify(b)}`);
    await P.mouse.click(b.x, b.y); await P.waitForTimeout(700); ok(await P.evaluate(() => APP.G.hero.darts < 1.5), 'the button does nothing'); console.log('keys and button done');
  }
  if (want('all')) {
    await go('monk'); const names = a.of ? a.of.split(',') : ['wizard', 'barbarian', 'slime_lord'];          // the same code for all twenty; their movements: judge.js, human.mjs, bounds of the deed `dodge`
    for (const c of names) { await go(c); const r = await P.evaluate(() => {
      const G = APP.G, h = G.hero, st = G.stage; APP.hold = true; for (const f of G.foes) f.x += 300; h.save.auto = false; h.hpMax = h.hp = 1e9; let D = null; for (const r of G.route) { const p = G.nav.free(r.cx, r.cz); if (!p) continue; for (let k = 0; k < 16 && !D; k++) { const q = k / 16 * 6.283; if (G.nav.clear(p.x, p.z, p.x + Math.sin(q) * 6, p.z + Math.cos(q) * 6)) D = { ...p, dx: Math.sin(q), dz: Math.cos(q) }; } if (D) break; }
      const set = () => { h.x = D.x; h.z = D.z; h.busy = 0; h.safe = 0; h.push = null; h.stun = 0; }, run = (s) => { for (let i = 0; i < Math.round(s * 60); i++) { G.stop = 0; G.update(1 / 60); } }, out = {}; set(); run(.3); set(); h.darts = 2;
      out.first = h.dodge(D.dx, D.dz); out.clip = h.body.rig.layers.at(-1)?.name; run(.1); out.safe = h.safe > 0; out.twice = h.dodge(D.dx, D.dz); run(.15); out.over = h.safe <= 0; run(.25); out.far = (h.x - D.x) * D.dx + (h.z - D.z) * D.dz; set(); out.second = h.dodge(D.dx, D.dz); run(.5); set(); out.third = h.dodge(D.dx, D.dz); run(4.1); set(); out.back = h.darts; out.again = h.dodge(D.dx, D.dz); run(.6); out.free = !h.dart && h.busy <= 0; return out; });
      ok(r.first && !r.twice && r.second && !r.third && r.again, `${c}: not two in hand, or not back after 4 s ${JSON.stringify(r)}`); ok(r.safe && r.over, `${c}: not safe for .22 s`); ok(r.far > 3.2 && r.far < 4.8, `${c}: goes ${r.far.toFixed(1)} m`); ok(r.clip === 'dodge', `${c}: no movement (${r.clip})`); ok(r.free, `${c}: does not get free again`); console.log(c.padEnd(18), `${r.far.toFixed(2)} m, ${r.clip}`); }
  }
  ok(!o.errors.length, `${o.errors.length} errors: ${o.errors[0]}`); console.log(bad ? `FAILED: ${bad}` : 'ok'); await o.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
