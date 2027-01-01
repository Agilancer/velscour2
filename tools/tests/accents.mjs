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

// The epic beats use the real class palettes and geometry. No timeouts,
// borrowed lamp slots or marks left on the next map, even under pressure.
const { VOICES, impact } = await imp('src/skills/aftershock.js');
const { Lights } = await imp('src/render/lights.js');
const { YARN } = await imp('src/render/forms.js');
const lamps = new Lights();
G.stage = { lights: lamps };
const paths = new Set(), fields = new Set();
for (const [cls, v] of Object.entries(VOICES)) {
  c.cls = cls;
  paths.add(v.sign); fields.add(v.end);
  const { default: book, signature, ultimate } = await imp('src/skills/' + cls + '.js');
  const k = CLASS_SKILLS[cls].find(k => k.name === v.skill);
  assert.ok(k && book[k.name], cls);
  for (const [kind, look] of [['signature', signature], ['ultimate', ultimate], ['regular', book[k.name]]]) {
    for (const rank of [1, 20]) {
      const cast = new Show(G, c, kind === 'regular' ? k : null, { ...look, key: cls + '.' + kind }, rank);
      G.t++;
      release(cast, !cast.k);
      if (kind === 'regular' && cls === 'ranger') {
        // Multishot now puts the five strokes on the actual arrows.
        const first = fx.r.all.length;
        for (let i = 0; i < k.m.n; i++) {
          const q = { x: 0, y: 1, z: 0, vx: 8, vz: 0, n: k.m.n, i };
          look.shot(cast, q);
          q.x = 2;
          q.tick(.11);
          tick(.01);
          q.gone = true;
        }
        const tips = fx.r.all.slice(first).filter(a => a.mat === 'vine');
        assert.equal(tips.length, 5);
        assert.equal(new Set(tips.map(a => a.at(.5)[2])).size, 5);
      }
      if (kind === 'regular' && cls === 'boomerang_knight') {
        // The two cuts belong to separate footfalls, not to cast release.
        const first = fx.r.all.length;
        for (let i = 0; i < 2; i++) look.blow(cast, { i, yaw: c.yaw, x: 0, z: 0 });
        const edges = fx.r.all.slice(first).filter(a => a.mat === 'light');
        assert.equal(edges.length, 2);
        assert.deepEqual([...edges[0].at(.5)], [...edges[1].at(.5)]);
        assert.ok(Math.abs(edges[0].at(1)[0] - edges[1].at(1)[0]) > 2);
      }
      if (kind !== 'signature') {
        impact(cast, 1, 2, rank === 1 ? 3 : 4.8);
        const before = counts();
        impact(cast, 2, 2, 3);
        assert.deepEqual(counts(), before);
      }
      assert.ok(fx.r.all.length > 0, cls);
      for (const a of fx.r.all) assert.ok(a.mat in YARN, a.mat);
      for (const a of fx.f.all) assert.ok(a.shape in SHAPES && a.mat in MAT, a.shape);
      assert.ok(lamps.all.size <= 1);
      for (let j = 0; j < 60; j++) { tick(1 / 30); lamps.update(1 / 30, 0, 0); }
      assert.equal(lamps.all.size, 0);
      assert.deepEqual(counts(), [0, 0, 0, 0, 0], cls + ' ' + kind);
    }
  }
}
assert.equal(paths.size, 20); assert.equal(fields.size, 20);
console.log('Twenty release paths and twenty landings, 60 looks at two ranks. All pieces and lights retired.');

// The camera moves underneath the running spell. A point on the shoulder
// should be dark even after the view or the player moves.
{
  const { clearSight } = await imp('src/skills/aftershock.js');
  const view = new THREE.Matrix4(), h = { x: 0, y: 0, z: 0 };
  const cover = clearSight({ c: h, G: { stage: { C: { matrixWorldInverse: view } } } });
  assert.equal(cover(0, 1, -2), 0);
  assert.equal(cover(2, 1, 0), 1);
  view.makeRotationY(Math.PI / 2);
  assert.equal(cover(2, 1, 0), 0);
  assert.equal(cover(0, 1, -2), 1);
  h.z = -2;
  assert.equal(cover(0, 1, -2), 0);
  const ribbons = new Strands();
  ribbons.add({ at: u => [0, 1, u * 6 - 2], draw: 0, cover });
  ribbons.update(1 / 60);
  assert.equal(ribbons.C.array[3], 0);
  assert.equal(ribbons.C.array[35 * 4 + 3], 1);
  for (const shape of ['votiveFist', 'chapelBay']) {
    const geo = SHAPES[shape]();
    assert.ok(geo.attributes.position.count < 9500, shape + ' triangle cost');
    for (const k of ['position', 'normal']) finite(geo.attributes[k].array, geo.attributes[k].array.length);
  }
}
console.log('Hand and chapel geometry, camera turn and travelling sight gap passed.');
