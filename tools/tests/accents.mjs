// Exercise the extra release and contact paths through the real CPU buffers.
// Run with node tools/tests/accents.mjs. This does not measure GPU time.
import assert from 'node:assert/strict';
import { imp } from '../review/bare.mjs';
const THREE = await import('three');
const { CLASS_SKILLS } = await imp('src/data/skills.js');
const { Show } = await imp('src/skills/kit.js');
const { drawPower, release, contact } = await imp('src/skills/accents.js');
const { discharge } = await imp('src/skills/discharge.js');
const { Strands, Forms, Arcs, MAT, ARC } = await imp('src/render/forms.js');
const { SHAPES } = await imp('src/render/shapes.js');
const { Particles, Beams } = await imp('src/render/fx.js');

const fx = { r: new Strands(), f: new Forms(new THREE.Scene()), a: new Arcs(), b: new Beams(), p: new Particles(null, 900) };
const c = { x: 0, y: 0, z: 0, yaw: .45, hero: true, body: {
  at: (name, v) => v.set(name === 'handR' ? .4 : -.4, 1.2, .4),
  blade: (_, a, b) => { b.set(.34, 1.61, 1.13); return true; },
} };
const G = { t: 0, fx, during: (sec, f) => f(sec, sec) };
const counts = () => [fx.p.n, fx.r.all.length, fx.f.all.length, fx.a.all.length, fx.b.all.length];
const finite = (buf, n) => {
  for (let i = 0; i < n; i++) if (!Number.isFinite(buf[i])) assert.fail('non-finite vertex data');
};
function tick(dt) {
  for (const sys of Object.values(fx)) sys.update(dt);
  for (const { n, q } of fx.f.sets.values()) if (n) finite(q.buf.array, q.n * n);
  for (const sys of [fx.a, fx.b, fx.p]) finite(sys.q.buf.array, sys.q.n * sys.q.g.instanceCount);
  for (const attr of [fx.r.P, fx.r.T, fx.r.C]) finite(attr.array, fx.r.all.length * 36 * attr.itemSize);
}

let count = 0, signs = 0, high = 0;
for (const [cls, skills] of Object.entries(CLASS_SKILLS)) {
  c.cls = cls;
  const { default: book, signature, ultimate } = await imp('src/skills/' + cls + '.js');
  const run = (k, look) => {
    assert.ok(look);
    const s = new Show(G, c, k, look);
    if (k) drawPower(s, .19);
    release(s, !k);
    assert.ok(fx.p.n > 0, cls + ' has no release');
    if (k) {
      contact(s, 1, .8, .4, .4, .92);
      const first = counts();
      contact(s, 2, .8, .4, .4, .92);
      assert.deepEqual(counts(), first);
    }
    for (const f of fx.f.all) { assert.ok(f.shape in SHAPES, f.shape); assert.ok(f.mat in MAT, f.mat); }
    for (const a of fx.a.all) assert.ok(a.mat in ARC, a.mat);
    high = Math.max(high, fx.p.n);
    tick(.04); tick(.105); tick(.17); tick(1.8);
    assert.deepEqual(counts(), [0, 0, 0, 0, 0], k?.id || cls);
  };
  for (const k of skills) { run(k, book[k.name]); count++; }
  for (const look of [signature, ultimate]) { run(null, look); signs++; }
}

// The trunk and every fork have a common knot even as the target moves.
const s = new Show(G, c, null, null), a = [1, 1, 1], b = [4, 2, 3];
discharge(s, a, b, { life: 0, forks: 4, essential: true });
assert.equal(fx.r.all.length, 6);
for (const t of [.016, .032, .10, .24]) {
  b[0] += .175;
  const [main, , ...arms] = fx.r.all, path = Array.from({ length: 18 }, (_, i) => main.at(i / 17, t));
  assert.deepEqual(path[0], a);
  assert.deepEqual(path.at(-1), b);
  for (const arm of arms) assert.ok(path.some(p => p.every((x, i) => x === arm.at(0, t)[i])));
}
s.end(.1); tick(.15);
for (const slots of [37, 43, 44]) {
  for (let i = 0; i < slots; i++) fx.r.add({ at: () => a, life: .4 });
  const first = fx.r.all[0];
  discharge(s, a, b, { life: .2 });
  assert.equal(fx.r.all.length, slots);
  const cast = new Show(G, c, null, null);
  discharge(cast, a, b, { life: 0, essential: true });
  assert.equal(fx.r.all[0], first);
  assert.equal(fx.r.all.length + fx.b.all.length, slots + 1);
  tick(.032); cast.end(.1); tick(.52);
  assert.deepEqual(counts(), [0, 0, 0, 0, 0]);
}
console.log(count + ' skills and ' + signs + ' signs, max ' + high + ' additional particles in this test. Contact throttling, finite buffers, cleanup and full pool fallback passed.');

// The cast still fires when no combat title is allowed. Exercise the HUD
// paths with both early and late signature charges, then the ultimate.
const { Hero } = await imp('src/game/hero.js');
const { Game } = await imp('src/game/game.js');
assert.equal(SHAPES.kite, undefined);
let used = 0, pending = 0;
const unexpected = () => assert.fail('spell name appeared during cast');
const arena = {
  signs: 3, hud: { ult: unexpected, call: unexpected, banner: unexpected }, float: unexpected, toughest: () => null,
  vigil: { emit() {} }, after: (t, f) => f(), slowmo() {}, stage: { lights: { add: () => ({}) } },
  sound() {}, fx: { m: { add: () => { used++; } } }, during() {},
};
const hero = { G: arena, cls: 'wizard', S: { name: 'BANNER', any: true, need: 1, go: () => { used++; } },
  sig: { n: 0 }, pow: { fire() {} }, o: { sig: 1 }, x: 0, z: 0 };
for (let j = 0; j < 5; j++) Hero.prototype.charge.call(hero, 1);
assert.equal(used, 5);
arena.after = () => { pending++; };
Game.prototype.ultimate.call(arena, hero, { name: 'BANNER', el: 'fire', r: 3, go() {} }, hero);
assert.equal(used, 6);
assert.equal(pending, 1);
console.log('Five signatures fired and one ultimate scheduled without a title call. Kite absent.');
