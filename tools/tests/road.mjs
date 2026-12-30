// The road and what a hero wears on it, on paper: one land after the other and never a leap in level, no place locked for good to anybody (heroes from before the road was put in order
// among them), every place on every Night near the level of the hero who enters it, and on Auto what is better is put on where it was found.
//   node tools/tests/road.mjs
import './three.mjs';
const { PLACES, WAY, HOME, open, baseOf, fallen, onward, UNDER, OVER } = await import('../../src/data/places.js'), { AREAS } = await import('../../src/data/world.js'), { night, TOP } = await import('../../src/data/scale.js'), { rng } = await import('../../src/core/math.js');
const { Hero, newSave } = await import('../../src/game/hero.js'), { SLOTS, makeItem } = await import('../../src/data/items.js'), { move, chest, fits } = await import('../../src/data/containers.js'), { ORDER } = await import('../../src/data/classes.js');
const bad = [], no = (ok, say) => { if (!ok) bad.push(say); };

// ---- the order: what is new in a land never lies more than six levels over what came before it there, and nothing lies under it
const at = Object.fromEntries(WAY.map((id, i) => [id, i])); let last = null, seen = new Set();
for (const id of WAY) {
  const A = AREAS[id]; if (last && last.act === A.act) { no(A.level >= last.level, `${id} (${A.level}) comes after ${last.id} (${last.level})`); no(A.level - last.level <= 6, `${id}: a leap from ${last.level} to ${A.level}`); }
  if (last && last.act !== A.act) no(!seen.has(A.act), `the road comes back to the land of ${id}`); seen.add(A.act); if (at[A.from] !== undefined) no(at[A.from] < at[id], `${id} is reached from ${A.from}, which comes later`); last = A;
}

// ---- nobody is locked out: whatever has been cleared, in whatever order, some place that has not been is open, and the road leads through all of them
const r = rng(11);
for (let n = 0; n < 400; n++) {
  const s = { lvl: r.int(1, 100), done: {} }; for (const id of WAY) if (r.chance(n / 400)) s.done[id] = 1; let k = 0;
  while (WAY.some((id) => !s.done[id]) && k++ <= WAY.length) { const next = WAY.find((id) => !s.done[id]); if (!open(s, next)) { no(false, `locked out before ${next}`); break; } s.done[next] = 1; }
}

// ---- every place, every level, every Night up to the hundredth level: people near the hero's own
let far = 0; for (const id of WAY) if (!PLACES[id].town) for (let l = 1; l <= TOP; l++) for (const f of [0, 1, 2, 5, 10, 20, 32]) { const s = { lvl: l, done: { [id]: f } }, N = night(baseOf(s, id), f + 1), want = Math.min(TOP, 1 + 3 * f); if (N.lvl > Math.max(l + OVER, want) || N.lvl < Math.min(TOP, l - UNDER)) { far++; if (far < 4) no(false, `${id} on Night ${f + 1}: level ${N.lvl} for a hero of ${l}`); } }
{ const s = { lvl: TOP, done: { ruined_temple: 40, sky_lanes: 40 } }; no(night(baseOf(s, 'ruined_temple'), 41).over > 0 && night(baseOf(s, 'sky_lanes'), 41).over > 0, 'the Nights no longer grow past the top'); }

// ---- what is worn: the hero of the game, without a body
const make = (cls, o = {}) => { const h = Object.create(Hero.prototype), s = newSave(cls); s.personal = chest(); Object.assign(s, o); h.save = s; h.G = { sound() {}, vigil: { note() {} } }; h.better = (it) => (it.lvl - (s.gear[it.slot]?.lvl || 0)) / 10; h.wear = function (it) { const D = { recalc() {}, pow: { read() {} }, G: { wardrobe: { dress() {} }, hud: null } }; return Hero.prototype.wear.call(Object.assign(Object.create(Hero.prototype), D, { save: s }), it); }; return h; };
for (const cls of ORDER) {
  const R = rng(7), it = (slot, lvl) => makeItem(R, { cls, lvl, slot, rarity: 2 }); let h = make(cls), s = h.save; const a = it('helm', 5), b = it('helm', 9), c = it('helm', 3);
  no(h.take(a) > 0 && s.gear.helm === a && !s.bag.length, `${cls}: does not put on a first helm`); no(h.take(b) > 0 && s.gear.helm === b && s.bag.includes(a), `${cls}: the better helm, and the old one in the bag`); no(h.take(c) === false && s.gear.helm === b && s.bag.includes(c), `${cls}: a worse one belongs in the bag`);
  b.held = true; const d = it('helm', 20); no(h.take(d) === false && s.gear.helm === b, `${cls}: takes off what is held`); no(!h.wearBest().length, `${cls}: takes off in town what is held`); h.wear(d); no(!b.held, `${cls}: what was taken off by hand is still held`);
  h = make(cls, { auto: false }); s = h.save; no(h.take(it('helm', 9)) === false && !s.gear.helm && s.bag.length === 1, `${cls}: puts something on by itself while the player plays`);
  { h = make(cls); s = h.save; h.take(it('chest', 30)); const lock = it('chest', 1); lock.kept = true; s.bag.push(lock); while (fits(s, 'bag')) s.bag.push(it('chest', 2)); s.personal = { bag: Array.from({ length: 24 }, () => it('chest', 2)), goods: {} }; const n = s.bag.length; no(h.makeRoom() && fits(s, 'bag') && s.bag.includes(lock) && s.bag.length < n, `${cls}: a full bag and no room made, or what is locked was broken`); while (fits(s, 'bag')) s.bag.push(it('chest', 2)); s.autoJunk = 'keep'; no(!h.makeRoom(), `${cls}: breaks what should be kept`); }
  h = make(cls); s = h.save; h.take(it('chest', 30)); let n = 0; while (fits(s, 'bag')) { h.take(it('chest', 2)); n++; } const spilt = it('chest', 2), mine = it('chest', 1); h.take(spilt); no(s.personal.bag.includes(spilt), `${cls}: a full bag, and the thing is not in the chest`); s.bag.push(mine); move(s, s.personal, 'personal', mine);
  no(h.unload() === 1 && s.bag.includes(spilt) && s.personal.bag.includes(mine), `${cls}: what spilt over comes back in a town, what was laid there stays`); no(n + 1 === s.bag.length, `${cls}: something was lost on the way: ${n + 1} and ${s.bag.length}`);
}
console.log(WAY.filter((id) => !PLACES[id].town).length, 'places in', seen.size, 'lands,', ORDER.length, 'heroes'); for (const b of bad.slice(0, 20)) console.log('  ' + b); console.log(bad.length ? `FAILED: ${bad.length}` : 'ok'); process.exit(bad.length ? 1 : 0);
