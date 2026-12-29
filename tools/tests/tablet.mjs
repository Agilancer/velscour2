// Run with node tools/tests/tablet.mjs. Real Stage sizing, no WebGL context required.
import './three.mjs';
import assert from 'node:assert/strict';
const { Stage, QUALITY, PHONE, mobile } = await import('../../src/render/stage.js');
const s = Object.assign(Object.create(Stage.prototype), {
  phone: true, R: { domElement: { style: {} }, setSize(width, height) { Object.assign(this.domElement, { width, height }); } },
  post: { size(w, h) { Object.assign(this, { w, h }); } }, C: { updateProjectionMatrix() {} },
});
globalThis.matchMedia = () => ({ matches: false });
Object.defineProperty(globalThis, 'navigator', { value: { userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 5 } });
assert.equal(mobile(), true);
for (const [w, h, dpr] of [[1180,820,2], [820,1180,2], [1366,1024,2], [390,844,3], [844,390,3], [390,844,1]]) {
  globalThis.devicePixelRatio = dpr;
  for (const name of ['low', 'mid', 'high']) {
    const q = s.Q = { ...QUALITY[name], ...PHONE[name] }, cap = q.pixels;
    assert.equal(q.msaa, 0, 'a phone draws one sample a pixel');
    const start = Math.min(q.max, dpr) * q.px;
    const base = Math.min(start, Math.sqrt(cap / (w * h)));
    let last = Infinity;
    for (const scale of [1, .9, .8, .7, .6]) {
      s.scale = scale; s.size(w, h);
      assert.equal(s.C.aspect, w / h);
      assert.equal(s.R.domElement.style.width, w + 'px');
      assert.equal(s.post.w, Math.round(w * Math.min(q.max, base * scale)));
      assert.equal(s.post.h, Math.round(h * Math.min(q.max, base * scale)));
      assert.ok(s.post.w * s.post.h < last);
      last = s.post.w * s.post.h;
    }
    s.size(0,0); assert.equal(s.post.w * s.post.h, last);
  }
}
s.phone = false; s.Q = QUALITY.mid; s.scale = 1.2; s.size(1280,720);
assert.deepEqual([s.post.w, s.post.h], [1536,864]);
console.log('ok, tablet and phone backing sizes, rotation, CSS size, desktop supersampling');

const { MobileResolution } = await import('../../src/render/clock.js');
const auto = new MobileResolution();
globalThis.innerWidth = 1180; globalThis.innerHeight = 820; s.phone = true; s.scale = 1; globalThis.devicePixelRatio = 2; s.size(1180,820);
let hints = 0;
function play(count, ms, rate=60) {
  for (let i=0; i<count; i++) if (auto.sample(s, ms, rate)) hints++;
}
play(10, 16.67); play(1, 100); play(45, 16.67);
assert.equal(s.scale, 1, 'one stall must not reduce resolution');
auto.reset(); play(30, 33.34);
assert.equal(s.scale, .9); assert.equal(s.post.w, Math.round(1180 * Math.min(Math.min(2, s.Q.max) * s.Q.px, Math.sqrt(s.Q.pixels / (1180 * 820))) * .9));
play(120, 33.34, 30); assert.equal(s.scale, .9, 'battery pace');
play(59, 16.67); play(1,16.67); play(360, 16.67);
assert.equal(s.scale, .9); play(60, 16.67); assert.equal(s.scale, 1);
play(28, 33.34); globalThis.innerWidth = 820; globalThis.innerHeight = 1180; s.size(); play(4, 33.34); assert.equal(s.scale, 1);
auto.reset(); play(20, 50); assert.equal(s.scale, .8);
play(20, 50); assert.equal(s.scale, .6);
play(200, 50); auto.reset(); play(300, 50); assert.equal(hints, 0);
play(200, 50); assert.equal(hints, 1); assert.equal(s.scale, .6);
console.log('ok, sustained pressure and recovery, rotation, restarts, pace changes and isolated stalls');
