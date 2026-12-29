// node tools/tests/afflictions.mjs — exercise the same packed instance buffer as combat.
import assert from 'node:assert/strict';
import { imp } from '../review/bare.mjs';
const { conditions, afflictions } = await imp('src/game/afflictions.js');
const { Particles } = await imp('src/render/fx.js');
const { Game } = await imp('src/game/game.js');
const { Unit } = await imp('src/game/unit.js');
const p = new Particles(null, 1);
const G = { t: .33, stage: { yaw: 0 }, live: true, hero: { o: { hold: 1 }, pow: { fire() {} } },
  allies: [], foes: [], sound() {}, fx: { p }, vfx: { p: { burst() {} } }, afflict: Game.prototype.afflict, dot: Game.prototype.dot };
function foe() {
  const f = new Unit(G, { x: 4, z: -2, F: {}, body: { root: { visible: true }, height: 2, st: {},
    u: { uIce: { value: 0 } }, update() {} } });
  G.foes = [f];
  return f;
}
p.attach = buf => afflictions(G, buf);
p.one({ x: 0, y: 1, z: 0, t: 0, life: 20 });
p.wind = 12;
const row = () => {
  p.update(.016);
  const a = p.q.buf.array, n = p.q.g.instanceCount;
  assert.ok(n <= a.length / 16);
  assert.ok(a.subarray(0, n * 16).every(Number.isFinite));
  assert.equal(p.n, 1);
  return Array.from({ length: n - 1 }, (_, i) => a[(i + 1) * 16 + 12]);
};
for (const [i, name] of 'fire poison blood freeze stun fear slow mark amp weaken doom charm confuse leech thorns chill haste'.split(' ').entries()) {
  const u = foe();
  if (i < 3) G.dot(u, null, name, 5, .1);
  else if (name === 'freeze') u.ice = .1;
  else if (name === 'haste') u.haste = .1;
  else if (name === 'chill') G.afflict(u, 'slow', 40, .1, { el: 'cold' });
  else G.afflict(u, name, 40, .1);
  assert.equal(conditions(u), 1 << i, name);
  const tiles = row();
  assert.ok(tiles.includes(i === 16 ? 57 : 40 + i), name);
  u.dead = true;
  assert.deepEqual(row(), []);
  u.dead = false;
  if (i === 16) u.haste = 0;
  else u.tick(.11);
  assert.deepEqual(row(), [], 'expired ' + name);
}
const u = foe();
G.afflict(u, 'mark', 10, 2);
G.afflict(u, 'stun', 1, 1);
assert.deepEqual(row(), [44]);
u.x += 7; u.y = 1; u.z -= 4; G.t += .1;
assert.deepEqual(row(), [44]);
assert.ok(Math.abs(p.q.buf.array[16] - u.x) < 1);
assert.equal(p.q.buf.array[18], u.z);
assert.ok(p.q.buf.array[17] > 2);
G.stage.at = { x: u.x - 2, z: u.z };
row(); assert.ok(p.q.buf.array[16] < u.x, 'near the right controls');
G.stage.at.x = u.x - .9;
row(); assert.ok(p.q.buf.array[16] < u.x, 'hysteresis');
G.stage.at.x = u.x;
row(); assert.ok(p.q.buf.array[16] > u.x, 'centre');
G.stage.orbit = Math.PI / 2;
row(); assert.ok(p.q.buf.array[18] < u.z, 'camera orbit');
G.stage.orbit = 0;
u.stun = 0;
assert.deepEqual(row(), [47]);
for (const field of ['dead', 'asleep', 'born']) {
  u[field] = 1; assert.deepEqual(row(), []); u[field] = 0;
}
G.stage.hushed = true; assert.deepEqual(row(), []); G.stage.hushed = false;
G.vigil = { brink: { u } }; assert.deepEqual(row(), []); G.vigil = null;
G.party = { guest: true };
u.netPose = []; u.netPose[16] = 1 << 5;
assert.deepEqual(row(), [45]);
u.netPose.length = 16; assert.deepEqual(row(), []);
u.hero = true;
u.netPose[18] = 1 << 8;
assert.deepEqual(row(), [48]);
G.party = null;
u.hexes = {}; u.stun = 2;
assert.deepEqual(row(), [], 'scripted hold');
G.afflict(u, 'stun', 1, 2);
assert.deepEqual(row(), [44], 'hero hit');
u.hero = false;
u.stun = u.ice = 2;
for (const el of ['fire', 'poison', 'blood']) G.dot(u, null, el, 4, 1);
const stacked = row();
const offset = tile => p.q.buf.array[(stacked.indexOf(tile) + 1) * 16] - u.x;
assert.ok(offset(41) < 0 && offset(40) > 0 && offset(42) > u.r, 'poison, fire and blood separation');
G.foes = Array(90).fill(u);
assert.equal(row().length, 192);
G.foes = [];
assert.deepEqual(row(), []);
console.log('17 conditions, priority, attachment, expiry, death, LAN, hidden units and saturation passed');
