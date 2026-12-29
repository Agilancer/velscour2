// node tools/tests/chest.mjs
// Run the real scheduler, walking, reward rolls and pickup code without a renderer.
import './three.mjs';
import assert from 'node:assert/strict';
const { Game } = await import('../../src/game/game.js');
const { Hero } = await import('../../src/game/hero.js');
const { Unit } = await import('../../src/game/unit.js');
const { Loot } = await import('../../src/game/loot.js');
const { Nav } = await import('../../src/world/gen.js');
const { Maw } = await import('../../src/live/rites.js');
const { rng } = await import('../../src/core/math.js');

const noop = () => {}, fx = { add: noop, remove: noop, one: noop, burst: noop };
function scene() {
  const G = Object.assign(Object.create(Game.prototype), {
    live: true, t: 0, lvl: 5, rnd: rng(3), jobs: [], input: { mx: 0, mz: 0 }, nav: new Nav(64, 64),
    vigil: { emit: noop, asks: [], hint: noop, ask(q) { this.now = q; } },
    fx: { p: fx, m: fx, b: fx }, stage: { lights: fx, post: { wave: noop }, quake: noop },
    vfx: { light: noop, pillar: noop, gore: noop }, gibs: { meat: noop },
    sound: noop, float: noop, banner: noop, danger: noop, around: () => [],
    errand() { this.resumed = true; return { x: -1, z: 0 }; }
  });
  G.nav.g.fill(1);
  G.vigil.G = G;
  G.vigil.maw = new Maw(G.vigil);
  G.loot = new Loot(G);
  G.loot.figure = async () => null;
  const h = G.hero = Object.setPrototypeOf(new Unit(G, {
    x: 10, z: 10, vx: 4, speed: 5, hp: 100, hpMax: 100, mp: 50, mpMax: 50, regen: 0, mregen: 0,
    cls: 'paladin', save: { cls: 'paladin', bag: [], gold: 0, auto: true },
    body: { u: { uBlood: {} } }, pow: { tick: noop, fire: noop }, S: {}, cds: {}, idle: 0
  }), Hero.prototype);
  function frame(dt = 1 / 30) { G.t += dt; G.work(dt); h.think(dt); G.loot.update(dt); }
  return { G, h, frame };
}

for (const outcome of ['normal', 'take', 'chew', 'bite']) {
  for (const fps of [20, 30, 60]) {
    const { G, h, frame } = scene(), s = h.save;
    const random = Math.random;
    try {
      Math.random = () => outcome === 'normal' ? .9 : .1;
      const chest = { x: 11.8, z: 10 };
      G.open(chest); G.open(chest);
      G.portal = { x: 10, z: 10, t: 5 };
      G.door(.05); assert.ok(!G.portal.used, 'left through the portal while opening');
      if (outcome !== 'normal') {
        const choose = i => { const q = G.vigil.now; G.vigil.now = null; q.options[i].go(); };
        for (let i = 0; i < 3 * fps; i++) frame(1 / fps);
        assert.equal(h.x, 10); assert.ok(!G.resumed);
        if (outcome !== 'take') {
          Math.random = () => .9; choose(1); // a successful chew
          for (let i = 0; i < fps; i++) frame(1 / fps);
          assert.ok(!G.resumed, 'left between choices');
        }
        Math.random = () => .1;
        choose(outcome === 'bite' ? 1 : 0);
      }
      // Send the last item beyond pickup range, away from the normal route.
      Math.random = () => .99;
      const count = { normal: 2, take: 3, chew: 3, bite: 1 }[outcome];
      for (let i = 0; i < 8 * fps && !G.resumed; i++) {
        const complete = s.gold > 0 && s.bag.length === count;
        frame(1 / fps);
        if ((i + 1) / fps < (outcome === 'bite' ? .55 : 1.18)) assert.equal(h.x, 10, 'moved before the final landing');
        if (G.resumed) assert.ok(complete, 'left before the final pickup');
      }
      assert.ok(G.resumed && h.x > 11 && !G.loot.collecting);
      assert.equal(G.loot.all.length, 0);
      assert.equal(s.bag.length, count);
    } finally { Math.random = random; }
  }
  console.log('ok:', outcome, 'at 20, 30 and 60 steps/s');
}

{
  const { G, h, frame } = scene();
  h.save.auto = false; h.vx = 0;
  const tap = G.loot.tap();
  tap.drop(20, 10, { gold: 5 });
  G.after(.2, () => tap.drop(21, 10, { gold: 6 }));
  G.input.mx = -1; frame(); G.input.mx = 0;
  for (let i = 0; i < 90; i++) frame();
  assert.ok(!G.loot.collecting && h.x < 10 && G.loot.all.length === 2, 'a late drop stole control');
  G.nav.g.fill(0);
  G.nav.g[G.nav.i(h.x, h.z)] = 1;
  G.loot.tap().drop(24, 10, { gold: 7 });
  for (let i = 0; i < 120; i++) frame();
  assert.equal(h.save.gold, 7, 'stranded reward or unrelated pickup');
  assert.ok(!G.loot.collecting);
  G.loot.tap().drop(25, 10, { gold: 8 });
  G.loot.clear();
  assert.ok(!G.loot.collecting && !G.loot.all.length);
  console.log('ok: manual takeover, delayed loot, blocked path, unrelated loot, area change');
}
