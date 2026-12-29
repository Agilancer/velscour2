// node tools/tests/watchers.js    Hold the title art and the game independently.
// Check the gaze on a phone and desktop, first render, fades, cleanup and bypass.
const { open } = require('./lib.js');
const assert = require('node:assert/strict');

(async () => {
  const o = await open({ viewport: { width: 390, height: 844 }, touch: true });
  const p = o.page;
  p.setDefaultTimeout(120000);
  try {
    // Step only the watchers by hand. Keep real browser animation timing for
    // the handoff. Do not download a campaign to test the startup contract.
    await p.addInitScript(() => {
      const request = window.requestAnimationFrame, cancel = window.cancelAnimationFrame;
      window.requestAnimationFrame = cb => {
        if (cb.name !== 'draw') return request(cb);
        window.drawEyes = cb;
        window.tickAt ??= performance.now();
        return -1;
      };
      window.cancelAnimationFrame = id => {
        if (id === -1) window.drawEyes = null;
        else cancel(id);
      };
    });
    await p.route('**/src/main.js', r => r.fulfill({ contentType: 'text/javascript', body: `
      import { front } from './ui/front.js';
      const canvas = document.querySelector('#logo');
      const boot = document.querySelector('#boot');
      window.first = canvas.watchers?.renderer;
      if (window.first) {
        const render = first.render.bind(first);
        first.render = (scene,camera) => {
          if (!scene.children[0]?.geometry?.attributes?.gaze) return render(scene,camera);
          window.pose = scene.children[0].geometry.attributes.gaze;
          if (window.paint) render(scene,camera);
        };
        window.step = (count, paintLast = false) => {
          for (let i=0; i<count; ++i) {
            window.paint = paintLast && i === count-1;
            drawEyes(tickAt += 50);
          }
          return Array.from(pose.array);
        };
        const app = window.app = {opts:{}, audio:{}, roster:{list:()=>[]}};
        const enter = front(app,boot,true,false);
        window.enter = () => {
          enter(() => {
            window.reveal = canvas.getAnimations().map(a => a.effect.getKeyframes().map(k => Number(k.opacity)));
            window.opened = true;
          });
        };
      }
    ` }));
    await p.route('**/src/ui/title.js', r => r.fulfill({ contentType: 'text/javascript', body: `
      export class Title {
        constructor(canvas, {renderer}) { this.R = renderer; }
        load() { return new Promise((ok,fail) => {
          window.logoLoaded = () => { this.ready = true; ok(); };
          window.logoFailed = fail;
        }); }
        size() {}
        update() {}
        render() { window.rendered = true; }
        watch() {}
        dispose() { this.R.dispose(); }
      }
    ` }));
    await p.goto(o.url);
    assert(await p.evaluate(() => first && first === app.title.R && !window.rendered));
    const opening = await p.evaluate(() => step(2));
    assert(opening[2] > 0 && opening[2] < 1 && opening[6] === 0);
    await p.touchscreen.tap(15,25);
    const up = await p.evaluate(() => step(30, true));
    assert(up[0] < -.1 && up[1] > .1 && up[2] === 1);
    assert.deepEqual(await p.evaluate(() => [first.info.render.calls, first.getContext().getError()]), [2,0]);
    await p.setViewportSize({ width: 844, height: 390 });
    await p.mouse.move(817,375);
    const down = await p.evaluate(() => step(8, true));
    assert(down[0] > .15 && down[1] < -.07);
    await p.evaluate(() => enter());
    assert(await p.evaluate(() => !window.opened && !window.rendered && document.querySelector('nav').hidden));
    await p.evaluate(() => { window.late = drawEyes; logoLoaded(); });
    await p.waitForFunction(() => window.opened);
    assert(await p.evaluate(() => !drawEyes && !document.querySelector('#logo').watchers && rendered &&
      !document.querySelector('nav').hidden && first.info.memory.geometries === 0 && first.info.memory.textures === 0));
    assert.deepEqual(await p.evaluate(() => window.reveal), [[0,1]]);
    // A callback that was already queued cannot resurrect the loading scene.
    assert(await p.evaluate(() => { late(tickAt+100); return !drawEyes; }));
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.reload();
    await p.evaluate(() => logoLoaded());
    assert(await p.evaluate(() => !window.opened && !window.rendered && document.querySelector('nav').hidden));
    await p.evaluate(() => enter());
    await p.waitForFunction(() => window.opened);
    assert(await p.evaluate(() => !drawEyes && rendered && !document.querySelector('#boot').getAnimations({subtree:true}).length));
    await p.reload();
    await p.evaluate(() => { enter(); logoFailed(); });
    await p.waitForFunction(() => window.opened);
    assert(await p.evaluate(() => !drawEyes && document.querySelector('#boot').classList.contains('flat')));
    await p.goto(o.url + '?go');
    assert(await p.evaluate(() => !window.first && !window.drawEyes));
    assert.deepEqual(o.errors, []);
    console.log('Watchers passed. Touch, mouse, rotation, both load orders, cleanup, reduced motion, fallback and direct entry.');
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
