// node tools/tests/forge.mjs
import './three.mjs';
import assert from 'node:assert/strict';
const { rng } = await import('../../src/core/math.js');
const { capacity, used, fits, chest, move, expansion, expand } = await import('../../src/data/containers.js');
const { has, gain, GOOD_IDS, gather } = await import('../../src/data/goods.js');
const { harvest } = await import('../../src/data/reagents.js');
const { plain, mend } = await import('../../src/game/outfitting.js');
const { Hero } = await import('../../src/game/hero.js');
const { breakDown, recipe, craft, engraving, designs, tiers, pairs, enchantments } = await import('../../src/game/forge.js');
const { Roster, restore } = await import('../../src/ui/roster.js');
const { seal, unseal } = await import('../../src/ui/vault.js');
const { SLOTS, makeItem, worth } = await import('../../src/data/items.js');
const { junk, sell, sign, owed, collect, hollow, errands, arrived } = await import('../../src/game/trade.js');
const { compile, sheet, sources } = await import('../../src/game/sheet.js');
const { CLASSES } = await import('../../src/data/classes.js');
const { Powers } = await import('../../src/game/powers.js');
const { Loot } = await import('../../src/game/loot.js');
const { parse, say } = await import('../../src/data/power.js');
const r = rng(944);
const fresh = () => mend(plain('paladin'));
const gear = (q = 3, lvl = 2) => makeItem(r, { cls: 'paladin', rarity: q, lvl, slot: 'weapon' });
const fill = (box, n) => { while (box.bag.length < n) box.bag.push(gear()); };
const fund = s => { s.goods = Object.fromEntries(GOOD_IDS.map(id => [id, 99999])); };

{
  const s = plain('paladin');
  s.autoGear = true;
  fill(s, 40);
  s.goods = { wax: 1, nails: 9, hair: 100, dust: 3, resin: 6, glass: 4 };
  mend(s);
  assert.equal(capacity(s), 48);
  assert.equal(used(s), 46);
  assert(!s.autoGear);
  const old = s.gear.weapon, h = new Hero({ worth, wardrobe: { dress() {} }, sound() {} }, s, {});
  s.auto = false;          // by hand what is found goes into the bag; on Auto it would be worn at once
  const best = gear(6, 100);
  assert.equal(h.take(best), false);
  assert.equal(s.gear.weapon, old);
  assert(s.bag.includes(best));
  assert.equal(gain(s, 'iron', 15000), 15000);
  assert.equal(used(s), 48);
  assert.equal(gather(s, 'iron', 20), 'bag');
  assert.equal(gather(s, 'echo', 1), 'personal');
  assert.equal(used(s.personal), 1);
  const it = s.bag[0];
  it.kept = true;
  assert(!junk(s, () => 0).includes(it));
  assert(!junk(s, () => 0).includes(best));
  assert.equal(sell(s, [it]), 0);
  assert(!breakDown(s, [it]));
  assert(!breakDown(s, [best, best]));
  assert(!breakDown(s, [old]));
  assert(!move(s.personal, s, 'bag', 'echo'));
  assert(move(s, s.personal, 'personal', 'iron', 20));
  assert.equal(used(s), 48);
  assert(move(s.personal, s, 'bag', 'iron'));
  assert.equal(has(s, 'iron'), 15020);
  assert(!move(s, s.personal, 'personal', 'iron', -1));
  assert(move(s, s.personal, 'personal', it));
  assert(!move(s, s.personal, 'personal', it));
  assert(move(s.personal, s, 'bag', it));
  assert(s.bag.at(-1).kept);
  fill(s.personal, 23);
  assert(!fits(s.personal, 'personal'));
  assert(!gather(s, 'crown', 1));
  const G = { hero: h, vigil: { note() {} } }, loot = new Loot(G);
  const o = { it: gear(), x: 0, z: 0, down: true };
  loot.taps = { drops: new Set([o]) };
  loot.take(o);
  assert(o.blocked && !o.gone && !loot.collecting);
  const gift = gear(5);
  h.take(gift);
  assert.equal(s.awaiting[0], gift);
  assert.deepEqual(mend(JSON.parse(JSON.stringify(s))).awaiting[0], JSON.parse(JSON.stringify(gift)));
  assert.equal(used(s), 48);
  const d = { id: 'ruined_temple', n: 0, item: 2, pay: 110 };
  s.done = {};
  hollow(s).deed = d;
  s.done.ruined_temple = 1;
  assert(!collect(s));
  assert(!sign(s, {}));
  assert.equal(owed(s), d);
  s.bag.pop();
  assert(loot.room(o.it));
  assert(collect(s));
  assert(!owed(s));
}
{
  const s = fresh();
  fill(s, 40);
  const [first, second] = s.bag, before = JSON.stringify(s);
  assert(!breakDown(s, [first]));
  assert.equal(JSON.stringify(s), before);
  assert(breakDown(s, [first, second]));
  assert.equal(used(s), 40);
  assert(!breakDown(s, [first]));
  const sample = fresh();
  sample.goods = { iron: 11 };
  fill(sample, 39);
  assert(!craft(sample, 'weapon', 'pyre', 1, r));
  assert.equal(sample.goods.iron, 11);
  sample.goods.iron = 10;
  assert(craft(sample, 'weapon', 'pyre', 1, r));
  assert.equal(used(sample), 40);
  assert.equal(has(sample, 'iron'), 0);
}
for (const mode of ['sell', 'keep', 'salvage']) {
  const s = fresh(), spare = gear(), locked = gear(), better = gear();
  locked.kept = true;
  s.autoJunk = mode === 'sell' ? undefined : mode;
  s.lvl = 50;
  s.bag.push(spare, locked, better);
  arrived(s);
  const run = errands(s, hollow(s), { better: it => it === better ? 1 : 0 });
  run.find(q => q.sells)?.go();
  assert(s.bag.includes(locked) && s.bag.includes(better));
  assert.equal(s.bag.includes(spare), mode === 'keep');
  assert.equal(s.gold > 0, mode === 'sell');
  assert.equal(has(s, 'iron') > 0, mode === 'salvage');
}
for (const [a, b, name] of pairs) {
  const s = fresh();
  const piece = (pattern, rank) => ({ forge: { pattern, rank } });
  for (const rank of [5, 6, 9, 10]) {
    const entries = enchantments({ helm: piece(a, 10), chest: piece(b, rank), ring: piece(a, 10) });
    const active = entries.filter(([n]) => n === name);
    assert.equal(active.length, rank < 6 ? 0 : 1);
    const { rules } = compile(active);
    assert.equal(rules.length, rank < 6 ? 0 : rank < 10 ? 1 : 2);
    for (const rule of rules) for (const [action] of rule.do) assert.equal(typeof Powers.prototype[action], 'function');
  }
}
{
  const s = fresh();
  s.gear.weapon.forge = { pattern: 'clock', rank: 10 };
  const h = new Hero({ t: 20 }, s, {});
  h.mp = 0;
  for (let i = 0; i < 5; i++) h.pow.fire('cast');
  assert.equal(h.mp, h.mpMax * .08);
  h.cds.test = 8;
  h.pow.fire('kill');
  assert.equal(h.cds.test, 7);
  h.pow.fire('kill');
  assert.equal(h.cds.test, 7);
}
for (const kind of ['bag', 'personal', 'shared']) {
  const s = fresh(), box = kind === 'bag' ? s : chest();
  assert(!expand(s, box, kind));
  s.gold = 1e9;
  let last = 0;
  while (expansion(box, kind)) {
    const { add, cost } = expansion(box, kind), old = capacity(box, kind), balance = s.gold;
    assert(cost > last && expand(s, box, kind));
    last = cost;
    assert.equal(capacity(box, kind), old + add);
    assert.equal(s.gold, balance - cost);
  }
  assert(!expand(s, box, kind));
}
for (const [place, kind, id] of [
  ['ruined_temple', 'lintel_god', 'stone'], ['bellfounders_yard', 'toll_keeper', 'bell'],
  ['infernal_forge', 'hammer_itself', 'heart'], ['frozen_ossuary', 'ice_bride', 'frost'],
  ['throne_above', 'velscour_omega', 'crown'],
]) {
  const u = { kind, F: { boss: true }, lvl: 90 };
  assert.equal(harvest(u, place).id, id);
  assert(harvest(u, place, 10).n > harvest(u, place).n);
  assert(!harvest(u, 'herrington_hollow'));
  assert(!harvest({ ...u, kind: 'velscour_lord' }, place));
  assert(!harvest({ ...u, F: {} }, place));
}
for (const mark of ['burning', 'swift', 'frozen', 'colossal', 'haunted', 'storm', 'plagued', 'vampiric']) {
  const u = { F: {}, mark, lvl: 35 };
  assert(!harvest(u));
  assert(harvest({ ...u, champion: true }).id);
}
for (const pattern of Object.keys(designs)) {
  const s = fresh(), it = gear();
  s.bag.push(it);
  fund(s);
  let prior;
  for (let i = 0; i < tiers.length; i++) {
    const [lvl] = tiers[i];
    if (i) { s.lvl = lvl - 1; assert(!craft(s, it, pattern)); }
    s.lvl = lvl;
    const plan = recipe(s, it, pattern);
    const before = { ...s.goods };
    assert.equal(craft(s, it, pattern), it);
    for (const [id, n] of Object.entries(plan.cost)) assert.equal(s.goods[id], before[id] - n);
    const rune = engraving(it);
    assert.equal(rune.rank, i + 1);
    assert.notEqual(rune.text, prior);
    prior = rune.text;
    const p = parse(rune.text);
    assert(say(rune.text).length);
    assert(!breakDown(s, [it]));
    for (const rule of p.rules) for (const [action] of rule.do) assert.equal(typeof Powers.prototype[action], 'function');
    const equipped = { ...s, gear: { weapon: it } }, P = compile(sources(equipped));
    assert.equal(P.rules.length, p.rules.length);
    assert(Number.isFinite(sheet(equipped, CLASSES.paladin, P).life));
    equipped.gear.ring = { ...it, slot: 'ring' };
    assert.equal(compile(sources(equipped)).rules.length, p.rules.length);
  }
  assert(!craft(s, it, pattern));
  assert.equal(engraving(it).rank, 10);
  const swap = pattern === 'pyre' ? 'winter' : 'pyre';
  assert(craft(s, it, swap));
  assert.equal(it.forge.pattern, swap);
  assert.equal(it.forge.rank, 10);
}
for (const slot of SLOTS) for (const pattern in designs) for (let q = 1; q <= 6; q++) {
  const s = fresh();
  s.lvl = 100;
  fund(s);
  const pieces = s.gear, before = s.goods.iron;
  const it = craft(s, slot, pattern, q, r);
  assert(it.kept && it.slot === slot && it.q === q && it !== pieces[slot]);
  it.kept = false;
  assert(breakDown(s, [it]));
  assert(s.goods.iron < before);
}
{
  let disk = null;
  globalThis.localStorage = { getItem: () => disk, setItem: (_, v) => { disk = v; } };
  const a = new Roster(), x = fresh(), y = fresh();
  a.record('paladin', x); a.record('paladin.2', y);
  const box = a.data.shared = chest();
  x.personal = chest();
  x.bag.push(gear()); x.gold = 5000;
  assert(expand(x, box, 'shared'));
  assert(move(x, box, 'shared', x.bag[0]));
  gain(x, 'crown', 50);
  move(x, x.personal, 'personal', 'crown', 12);
  move(x, box, 'shared', 'crown');
  assert(a.write());
  const saved = new Roster().data;
  assert.equal(saved.shared.expansions, 1);
  assert.equal(saved.heroes.paladin.personal.goods.crown, 12);
  assert(!saved.heroes['paladin.2'].personal);
  assert(move(saved.shared, saved.heroes['paladin.2'], 'bag', 'crown'));
  assert.equal(saved.heroes['paladin.2'].goods.crown, 38);
  const pass = 'test character round trip';
  const copy = await unseal(await seal([x, y], pass, box), pass);
  assert.deepEqual(copy.shared, box);
  assert(!((await unseal(await seal([x], pass), pass)).shared));
  disk = null;
  const b = new Roster();
  restore(b, copy);
  assert.deepEqual(new Roster().data.shared, box);
  assert(restore(b, copy).keepShared);
  assert.equal(b.data.shared.bag.length, 1);
}
console.log('ok: equipment, overflow, stacks, salvage, 480 forge combinations, 80 ranks, sources, chests and backups');
