// Exercise the real title springs without a renderer. node tools/tests/recoil.mjs
import './three.mjs';
import assert from 'node:assert/strict';
const { Title } = await import('../../src/ui/title.js');
const rig = () => Object.create(Title.prototype);
const title = rig();
title.surge(1, 0);
assert(title.impact.spin < 0);
const first = { ...title.impact };
const state = fps => {
  const r = rig();
  r.impact = { ...first };
  for (let i = 0; i < fps / 2; i++) r.recoil(1 / fps);
  return r.impact;
};
for (const k of ['fall', 'tilt', 'lag']) {
  assert(Math.abs(state(30)[k] - state(60)[k]) < 1e-6);
  assert(Math.abs(state(30)[k] - state(120)[k]) < 1e-6);
}
const left = rig();
left.surge(-1, 0);
assert(left.impact.spin > 0);
for (let i = 0; i < 1000; i++) {
  title.surge(Math.sin(i), Math.cos(i));
  title.recoil(i % 2 ? .05 : 1 / 120);
  for (const k of ['fall', 'tilt', 'lag']) assert(Math.abs(title.impact[k]) < 1);
}
for (let i = 0; i < 90; i++) title.recoil(1 / 30);
for (const k of ['fall', 'tilt', 'lag']) assert(Math.abs(title.impact[k]) < .001);
console.log('ok: left and right torque, 30/60/120 Hz, 1,000 rapid taps and settling');
