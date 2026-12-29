// Exercise 30 and 60 fps scheduling against common refresh rates, a dropped frame, a hidden page and a change of pace.
//   node tools/tests/clock.mjs
import assert from 'node:assert/strict';
import { FrameClock, FrameMeter } from '../../src/render/clock.js';
for (const hz of [24, 30, 48, 59.94, 60, 72, 90, 120, 144, 165]) for (const rate of [30, 60, 0]) {
  const clock = new FrameClock(0); let n = 0, elapsed = 0;
  for (let i = 1; i <= Math.round(10 * hz); i++) {
    const dt = clock.step(Math.round(i * 10000 / hz) / 10, rate);
    if (dt) { elapsed += dt; n++; }
  }
  const want = Math.round(10 * Math.min(rate || Infinity, hz));
  assert.ok(Math.abs(n - want) <= 1, `${hz} Hz at ${rate} gave ${n} frames, wanted ${want}`);
  assert.ok(Math.abs(10000 - elapsed) < 42);
}
const c = new FrameClock(0);
assert.equal(c.step(8, 60), 0); assert.equal(c.step(94, 60), 94); assert.equal(c.step(102, 60), 0);
c.reset(20000); assert.equal(c.step(20017, 60), 17); assert.equal(c.step(20033, 30), 0); assert.equal(c.step(20050, 30), 33);
const meter = Object.assign(Object.create(FrameMeter.prototype), { label: {}, times: [], stage: { post: { w: 527, h: 1139 }, gpu: true, Q: { name: 'mid' } } });
meter.reset(); for (let i = 0; i <= 300; i++) meter.tick(i * 1000 / 60);
assert.equal(meter.report.fps, 60); meter.tick(6200); meter.tick(10000); assert.equal(meter.report.longest, 3800);
console.log('ok, 30 refresh and pacing combinations, stalls, resume, rate change and frame meter');

// A 60 Hz display with 2 ms of jitter used to miss 164 callbacks in ten seconds.
for (const hz of [60, 90, 120, 144]) for (const rate of [60,30]) {
  const jitter = new FrameClock(0); let n = 0;
  for (let i=1; i<=10*hz; i++) if (jitter.step(i*1000/hz + 2*Math.sin(2*i), rate)) n++;
  assert.ok(Math.abs(n - 10*rate) <= 1, 'jitter at '+hz+' Hz, '+rate+' fps gave '+n);
}
console.log('ok, jittered displays');
