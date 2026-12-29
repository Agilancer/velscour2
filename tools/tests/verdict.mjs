// What a phone shows while it plays decides what it gets next time: node tools/tests/verdict.mjs
// The half-minute count (clock.js, Verdict) and the ladder (gpu.js, RUNGS, climb, rung): up after a minute at sixty with the whole picture, down when a new rung does not hold or when it is too slow at its smallest.
import assert from 'node:assert/strict';
const mem = new Map(); globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)) }; globalThis.location = { search: '' };
const { Verdict } = await import('../../src/render/clock.js'), { RUNGS, climb, rung, pace, keepPace } = await import('../../src/render/gpu.js');
const v = new Verdict(); let got = 0, n = 0; while (!(got = v.sample(1000 / 60))) n++; assert.ok(Math.abs(got - 60) < .01 && Math.abs(n - 1800) < 3); for (let i = 0; i < 100; i++) assert.equal(v.sample(20), 0); let slow = 0; while (!(slow = v.sample(25))) { /* 40 a second */ } assert.ok(slow > 40 && slow < 41.5);
console.log('ok, half a minute of play gives pictures a second, and begins anew');
const play = (...f) => { for (const [fps, scale = 1] of f) keepPace(climb(pace(), fps, scale, true)); }, visit = () => RUNGS[rung()];
assert.deepEqual(visit(), { q: 'mid', gpu: false }, 'a phone begins with WebGL2 at mid');
play([60]); assert.equal(pace().next, undefined, 'half a minute is not enough'); play([52]); play([60]); assert.equal(pace().next, undefined, 'the two must follow each other'); play([60]); assert.equal(pace().next, 2); play([20, .6]); assert.equal(pace().next, 2, 'what is decided stays for this visit');
assert.deepEqual(visit(), { q: 'high', gpu: false }); assert.equal(pace().trying, 2); play([60], [60]); assert.equal(pace().trying, null); play([60, .9], [60], [60]); assert.equal(pace().next, 3, 'sixty with a smaller picture does not count');
assert.deepEqual(visit(), { q: 'high', gpu: true }, 'the top: WebGPU'); play([60], [60], [60], [60]); assert.equal(pace().next, null, 'nothing above it'); assert.equal(rung(), 3);
play([40, .6]); assert.equal(pace().next, 2, 'too slow at the smallest picture: down'); assert.deepEqual(visit(), { q: 'high', gpu: false }); play([60], [60], [60]); assert.equal(pace().next, null, 'what failed is not tried again within the week');
keepPace({ ...pace(), toppedAt: Date.now() - 8 * 864e5 }); play([60], [60]); assert.equal(pace().next, 3, 'after a week it is');
visit(); play([60, .8], [58, .9]); assert.equal(pace().next, 2, 'a new rung that needs a smaller picture is given back'); visit();
mem.clear(); play([30, .8], [30, .7]); assert.equal(pace().next, undefined, 'slow, but the picture can still shrink'); play([30, .6]); assert.equal(pace().next, 0); assert.deepEqual(visit(), { q: 'low', gpu: false }); play([20, .6]); assert.equal(pace().next, null); assert.equal(rung(), 0);
mem.clear(); keepPace(climb(pace(), 30, 1, false)); assert.equal(pace().next, 0, 'where Auto cannot shrink the picture, slow is slow');
console.log('ok, the ladder: up after a minute at sixty with the whole picture, down when a new rung does not hold or the smallest picture is too slow, and a failed rung rests for a week');
