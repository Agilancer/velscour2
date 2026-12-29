// The way out waits for an answer: a hero who stands in the open portal must not be taken while "Three doors" is asked, and goes once it is answered.   node tools/tests/portal.js   (half a minute)
const { open } = require('./lib');
(async () => { const o = await open({ viewport: { width: 390, height: 844 }, dpr: 1, touch: true }), P = o.page; await P.goto(`${o.url}?go&whole&class=paladin&seed=3&q=low&lvl=30`); await P.waitForFunction(() => window.READY || window.FAILED, null, { timeout: 90000 });
  const r = await P.evaluate(() => { APP.hold = true; const G = APP.G, V = G.vigil, out = {}; let went = 0; G.onPortal = () => { went++; out.to = G.chosen; }; G.over = true; for (const f of G.foes) f.dead = true; G.openPortal(G.hero.x, G.hero.z); const step = (s) => { for (let i = 0; i < s * 30; i++) { G.hero.x = G.portal.x; G.hero.z = G.portal.z; G.update(1 / 30); } };
    step(6); out.asked = V.now?.id; out.early = went;
    if (V.now) {
      const card = document.querySelector('.vask'), left = V.now.left;
      card.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 91 }));
      step(1); out.paused = V.held && V.now?.left === left;
      // A switch to another app can swallow the pointerup event.
      window.dispatchEvent(new Event('blur'));
      step(1); out.resumed = !V.held && V.now?.left < left;
      V.answer(1);
    }
    step(1); out.after = went; return out; });
  const ok = r.asked === 'doors' && !r.early && r.paused && r.resumed && r.after === 1 && !o.errors.length; console.log(JSON.stringify(r)); console.log(ok ? 'ok: the portal waits for the doors' : 'FAULT: the portal does not wait, or nobody asked'); await o.close(); process.exit(ok ? 0 : 1); })().catch((e) => { console.log(e.message); process.exit(1); });
