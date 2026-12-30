// node tools/tests/autoplay.mjs
// Route every playable book in mixed logs. Simulate the fights and interactions
// only after reaching their area. active.js also runs the real game loop.
// Then whole lives from the first morning on: every offer taken as it appears, side quests
// in the order they were taken, the main story only when none is left, and nothing jams.
import './three.mjs';
import assert from 'node:assert/strict';
const { PLACES, WAY, HOME, open, fallen } = await import('../../src/data/places.js');
const { fetchBooks, BOOK } = await import('../../src/quest/books.js');
const { take, passed, all, playable, advance, finish, tales, count, now, offers, held, resting, meets, MOST, TRIES } = await import('../../src/quest/ledger.js');
const { bound, came, Mind } = await import('../../src/game/auto.js');
const { passing, arrived, homeward } = await import('../../src/game/trade.js');
const { Town } = await import('../../src/live/folk.js');
const { Vigil } = await import('../../src/live/vigil.js');
const { Game } = await import('../../src/game/game.js');
const { Quests } = await import('../../src/quest/quests.js');
const { DO } = await import('../../src/quest/steps.js');
const { Nav } = await import('../../src/world/gen.js');
await fetchBooks();

function save(...ids) {
  const s = { cls: 'paladin', lvl: 14, at: HOME, auto: true, kills: 20, bag: [], gold: 0, flasks: 5, done: {}, hollow: { visits: 1, runs: 0 } };
  for (const id of ids) take(s, BOOK.Q[id]);
  // Only the log given is being tried here: nobody else has anything to offer.
  tales(s).sought = Object.fromEntries(Object.keys(BOOK.Q).filter((id) => !ids.includes(id)).map((id) => [id, { went: TRIES, tried: 0 }]));
  return s;
}
function choose(s) {
  const G = { place: PLACES[s.at], hero: { save: s } };
  if (G.place.town) Town.prototype.leave.call({ G });
  else Vigil.prototype.doors.call({ G, ask: (q) => q.options[q.usual].go() });
  assert.ok(open(s, G.chosen.id), 'closed door to ' + G.chosen.id);
  return G.chosen.id;
}
function arrive(s, id) {
  s.at = id;
  const p = PLACES[id];
  passing(s, p, fallen(s)[id] || 0); came(s, p);
  if (p.town) { arrived(s, id); s.gold = 0; }
}

const books = Object.values(BOOK.Q).filter(playable);
const answers = new Set();
let maxChoices = 0;
function collect(steps) {
  for (const e of steps) if (e.do === 'choose') {
    maxChoices = Math.max(maxChoices, e.opts.length);
    for (const option of e.opts) {
      answers.add(option);
      if (option.steps) collect(option.steps);
    }
  }
}
for (const q of books) collect(q.steps);
const total = answers.size;
let stops = 0, steps = 0;
for (const pick of [undefined, ...Array(maxChoices).keys()]) {
  for (let i = 0; i < books.length; i += MOST) {
    const ids = books.slice(i, i + MOST).map((q) => q.id);
    const s = save(...ids);
    // A returning hero has already seen many Nights. A new one must unlock the road.
    if (pick != null) { s.hollow.astray = 100; for (const id of WAY) s.done[id] = 1; }
    const done = (id) => {
      const w = now(s, id);
      const opts = w.e.do === 'choose' ? w.e.opts : null;
      const choice = opts && pick != null ? Math.min(pick, opts.length - 1) : undefined;
      if (opts) answers.delete(opts[choice ?? Math.max(0, opts.findIndex((o) => o.usual))]);
      if (advance(s, id, choice).end) finish(s, id);
      steps++;
    };
    let back, to = HOME;
    for (let k = 0; k < WAY.length * 3 && all(s).length; k++) {
      arrive(s, to); stops++;
      const p = PLACES[to];
      if (!p.town) {
        s.done[to] = (s.done[to] || 0) + 1;
        for (const id of passed(s)) done(id);
      }
      if (p.lair) {
        for (const w of all(s)) if (w.e.do === 'lair' && w.e.lair === to) done(w.q.id);
        to = back; continue;
      }
      for (let w; (w = all(s).find((w) => w.at === s.at && w.e.do !== 'lair'));) done(w.q.id);
      const arch = all(s).find((w) => w.at === s.at && w.e.do === 'lair');
      if (arch) { back = to; to = arch.e.lair; }
      else to = choose(s);
    }
    assert.deepEqual(ids.filter((id) => !tales(s).done[id]), [], 'unresolved on route ' + ids);
  }
}
assert.equal(answers.size, 0, 'unvisited quest answers');
console.log(books.length, 'playable quests,', total, 'answers,', steps, 'steps,', stops, 'stops');

// Repeated failure must neither starve other quests nor erase this one.
{
  const s = save('h_pot', 'h_boots');
  s.done.ruined_temple = 1; s.hollow.astray = 100;
  arrive(s, HOME); assert.equal(choose(s), 'ruined_temple');
  arrive(s, 'ruined_temple'); passed(s);
  assert.equal(choose(s), 'gallows_road');
  arrive(s, 'gallows_road'); s.done.gallows_road = 1; passed(s);
  assert.equal(choose(s), 'ruined_temple');
  arrive(s, 'ruined_temple'); count(s, 'h_pot');
  assert.equal(now(s, 'h_pot').o.tried, undefined);
  assert.equal(bound(s).to.id, 'ruined_temple');
  s.flasks = 0; assert.equal(choose(s), HOME);
}

// The exit can open underneath the hero while a follow-up task is still
// pending. Build its choices once, with the updated destination.
{
  const s = save('h_boots'), G = { hero: { save: s, x: 0, z: 0 }, fx: { p: { one() {} } }, t: 10, over: true, sound() {} };
  s.done.ruined_temple = s.done.gallows_road = 1; s.at = 'gallows_road';
  G.place = PLACES[s.at]; G.portal = { t: 3, x: 0, z: 0, ask: true };
  const Q = G.quests = new Quests(G); Q.ready = true;
  const g = { x: 10, z: 10 };
  Q.live.push({ w: now(s, 'h_boots'), goal: () => g });
  let asked = 0, used = 0;
  G.vigil = { doors() { asked++; assert.equal(choose(s), HOME); } };
  G.onPortal = () => used++;
  const tick = () => Game.prototype.door.call(G, .1);
  tick(); assert.equal(asked + used, 0);
  advance(s, 'h_boots'); Q.live.length = 0;
  Q.live.push({ w: { e: { do: 'rota' } }, stay: true, on: true, goals: () => [] });
  tick(); assert.equal(asked + used, 0);
  Q.live.length = 0;
  // Whoever asks here is heard before the doors open; once they stand open, nobody calls the hero back.
  const ask = { q: BOOK.Q.h_well, t: g };
  Q.asks.push(ask);
  assert.ok(Q.destination(G.hero)?.a);
  tick(); assert.equal(asked + used, 0, 'left without hearing an offer');
  ask.off = true; tick();
  Q.asks.push({ q: BOOK.Q.h_well, t: g });
  tick(); assert.equal(Q.destination(G.hero), null); assert.equal(asked, 1); assert.equal(used, 1);
}

// An inaccessible goal must yield to the next one. A timed vigil must not.
{
  const s = save('h_well'), nav = new Nav(60, 60);
  for (let z = 1; z < nav.h - 1; z++) nav.g.fill(1, z * nav.w + 1, (z + 1) * nav.w - 1);
  for (let z = 0; z < nav.h; z++) nav.g[z * nav.w + 20] = 0;
  const h = { save: s, x: 9, z: 5, face() {} };
  const G = { place: PLACES[HOME], hero: h, nav, t: 1, live: true, over: true, foes: [], vigil: {}, leg: 0, portal: {} };
  const Q = G.quests = new Quests(G); Q.ready = true;
  const bad = { x: 11, z: 5 }, good = { x: 4, z: 5 }, w = now(s, 'h_well');
  Q.live.push({ w, goal: () => bad }, { w, goal: () => good });
  Q.errand(h, .1); assert.ok(Q.blocked(bad)); assert.equal(Q.destination(h).g, good);
  // A thin wall still separates a quest object well inside the usual touch radius.
  const near = { x: 10.55, z: 5 };
  h.x = 9.9;
  Q.live = [{ w, goal: () => near, reach: () => assert.fail('touched through a wall') }];
  Q.errand(h, .1); assert.ok(Q.blocked(near));
  const hold = { w, stay: true, on: true, t: 0, goal: () => good };
  Q.live = [hold]; Q.aimed = good;
  const mind = new Mind(G);
  for (let i = 0; i < 180; i++) { G.t += .5; hold.t += .5; mind.update(.5); }
  assert.equal(Q.blocked(good), false); assert.equal(mind.moves, 0);
  h.manual = 1; assert.equal(Q.pending, false);
  h.manual = 0; s.auto = false; assert.equal(Q.pending, false);
}
console.log('ok: retries, resupply, late doors, blocked paths, timed objectives, manual control');

// Walking away for over 14s and spending over 75s on a detour must trip
// neither the pathfinder's timeout nor the independent idle watchdog.
{
  const nav = new Nav(52, 320), s = save('h_well');
  for (let z = 1; z < nav.h - 1; z++) {
    nav.g.fill(1, z * nav.w + 1, (z + 1) * nav.w - 1);
    if (z < 300) nav.g[z * nav.w + 20] = 0;
  }
  const h = { save: s, x: 9, z: 3, face() {} }, g = { x: 11, z: 3 };
  const G = { hero: h, place: PLACES[HOME], nav, over: true, t: 0, live: true, foes: [], vigil: {}, portal: {}, leg: 0 };
  const Q = G.quests = new Quests(G), mind = new Mind(G); Q.ready = true;
  let reached = false, far = 0;
  Q.live.push({ w: now(s, 'h_well'), goal: () => g, reach: () => { reached = true; } });
  for (let i = 0; i < 2400 && !reached; i++) {
    G.t += .05;
    const step = Q.errand(h, .05);
    if (step) nav.move(h, step.x * .15, step.z * .15);
    mind.update(.05);
    far = Math.max(far, h.z);
    assert.equal(Q.blocked(g), false, 'abandoned a reachable turn-in');
  }
  assert.ok(G.t > 75 && far >= 150 && reached && nav.clear(h.x, h.z, g.x, g.z));

  // Repeating the same stretch without ever getting closer still needs intervention.
  const stuck = { x: 16, z: 24 };
  Q.live = [{ w: now(s, 'h_well'), goal: () => stuck }];
  mind.begin();
  const pace = () => {
    for (let i = 0; i < 40 && !Q.blocked(stuck); i++) {
      h.z = i % 2 ? 8 : 5; G.t += .5;
      Q.errand(h, .5); mind.update(.5);
    }
    assert.ok(Q.blocked(stuck));
  };
  pace();
  G.t += 41;
  G.portal.ask = false; assert.equal(Q.pending, false, 'turned back after choosing a door');
  G.portal.ask = true; assert.equal(Q.pending, true, 'did not retry');
  pace();
  G.t += 300;
  assert.equal(Q.pending, false, 'kept retrying on the same visit');
  const next = new Quests(G); next.ready = true; next.live = Q.live;
  assert.equal(next.pending, true, 'failed target blocked on a new visit');
}
console.log('ok: long detour around a wall, stalled movement');

// A drop may arrive just after a kill. An unfinished quota by itself is
// not a reason to stay behind after every enemy has gone.
{
  const calls = [], G = { place: PLACES.ruined_temple, hero: { save: save() }, t: 300,
    over: true, after: (sec, f) => calls.push(f), float() {}, sound() {} };
  const Q = new Quests(G); Q.ready = true;
  const H = DO.take(Q, { e: { do: 'take', what: 'a token', rate: 1 } });
  Q.live.push(H);
  let tally = 0;
  Q.count = () => ++tally === 3;
  assert.equal(Q.pending, false);
  for (let i = 0; i < 2; i++) H.kill({ F: {} });
  assert.equal(Q.pending, true);
  calls.shift()(); assert.equal(Q.pending, true);
  calls.shift()(); assert.equal(Q.pending, false);
  assert.equal(tally, 2);
  // Even after a long stay in town an accepted quest may need a conversation.
  G.town = {}; Q.live.length = 0; Q.t = 300;
  Q.visits.push({ p: { front: { x: 9, z: 9, px: 9, pz: 9 }, x: 9, z: 9 } });
  assert.equal(Q.pending, true);
  assert.equal(Q.destination(G.hero).v, Q.visits[0]);
}
console.log('ok: delayed drops, incomplete quotas, late visits');

// An arch produces one prompt, even when the hero stands on it while reading.
// A hostile that never comes closer cannot freeze Auto's default answer.
{
  const s = save('f_boot'), h = { save: s, x: 0, z: 0 }, trips = [];
  const G = { hero: h, place: PLACES.witchlight_hollow, t: 0, live: true, foes: [], boss: {}, input: {}, vigil: {}, hud: { app: { travel: (id) => trips.push(id) } } };
  const Q = new Quests(G); Q.ready = true; Q.guest = s;
  const w = now(s, 'f_boot'), arch = DO.lair(Q, w);
  for (let i = 0; i < 30; i++) arch.reach();
  assert.equal(Q.words.length, 0);
  const play = (n) => { for (let i = 0; i < n * 10; i++) { G.t += .1; Q.update(.1, .1); } };
  G.vigil.held = true; play(50);
  assert.equal(Q.talk.asked, true); assert.equal(trips.length, 0);
  G.vigil.held = false; play(12);
  assert.deepEqual(trips, [w.e.lair]); assert.equal(Q.talk, null);
}
console.log('ok: one lair prompt, held input, automatic answer');

// A short level may end before the guardian arrives. A failed fetch gets a
// retry, and a slow fetch does not trigger repeated moves around an empty room.
{
  const s = save(), place = PLACES.gallows_road, noop = () => {};
  const h = { x: 10, z: 10, save: s, toward: (o) => o };
  let fetched = 0, finishLoad, ready = false;
  const G = Object.assign(Object.create(Game.prototype), {
    place, hero: h, live: true, t: 0, leg: 0, foes: [], needs: () => [],
    A: { boss: { cx: 10, cz: 10 }, props: [], kit: {} },
    nav: { free: (x, z) => ({ x, z }) }, loot: { want: noop }, wreck: { urge: noop, lesson: { way() { return null; } } },
    vigil: { asks: [], hushed: noop, emit: noop, curse: {} }, after: noop, slowmo: noop, stage: { quake: noop },
    wardrobe: { has: () => ready, fetch: async () => {
      if (++fetched === 1) throw Error('interrupted download');
      await new Promise((resolve) => { finishLoad = resolve; });
      ready = true;
    } },
    spawn: (kind, x, z) => ({ kind, x, z, body: { rig: { clips: {}, play: noop } } }),
  });
  const mind = new Mind(G);
  G.bossUp(); await Promise.resolve();
  G.t = 1; G.bossUp(); assert.equal(fetched, 1);
  for (let i = 0; i < 180; i++) {
    G.t += .5; G.bossUp(); assert.equal(G.errand(h, .5), null); mind.update(.5);
  }
  assert.equal(fetched, 2); assert.equal(mind.was, 0); assert.equal(mind.moves, 0);
  finishLoad(); await Promise.resolve(); G.bossUp();
  assert.equal(G.boss.kind, place.guardian); assert.equal(G.waitingGuardian, false);
  G.boss.x += 20;
  assert.equal(G.errand(h, .1), G.boss);
}
console.log('ok: slow and failed guardian loads, displaced guardian');

// A hero can retain a path field from a smaller land across portal travel.
{
  const { Hero } = await import('../../src/game/hero.js');
  const nav = new Nav(60, 60), h = { G: { nav, t: 3 }, x: 8, z: 22, ff: { f: new Float32Array(100) } };
  for (let z = 1; z < 59; z++) {
    nav.g.fill(1, z * 60 + 1, (z + 1) * 60 - 1);
    if (z > 30) nav.g[z * 60 + 20] = 0;
  }
  const step = Hero.prototype.toward.call(h, { x: 14, z: 22 }, 1e9);
  assert.ok(step.z < 0, 'path was truncated to the previous map');
}
console.log('ok: portal travel from a smaller map');

// In one place: the promise taken first, then the next, then whoever still asks, and the main
// story not at all while a side quest is open anywhere.
{
  const s = save('h_well', 'h_boots', 'l_buckles'), h = { save: s, x: 0, z: 0 };
  const G = { place: PLACES[HOME], town: { all: [] }, hero: h, t: 0, live: true, foes: [], vigil: {} };
  const Q = new Quests(G); Q.ready = true;
  const H = (id, x) => ({ id, w: now(s, id), goal: () => H.at[id] ||= { x, z: 0 } }); H.at = {};
  const story = H('l_buckles', 1), second = H('h_boots', 2), first = H('h_well', 9), ask = { q: BOOK.Q.h_pot, t: { x: .5, z: 0 } };
  Q.live = [story, second, first]; Q.asks = [ask];
  const next = () => { const c = Q.destination(h); return c?.H?.id || (c?.a && 'offer') || null; };
  assert.equal(next(), 'h_well', 'not the promise that was taken first');
  first.off = true; delete tales(s).open.h_well; assert.equal(next(), 'h_boots');
  second.off = true; assert.equal(next(), 'offer');
  ask.off = true; assert.equal(next(), null, 'the main story ran ahead of a side quest');
  tales(s).open.h_boots.went = TRIES; assert.equal(next(), 'l_buckles', 'a hopeless side quest holds up the story');
  delete tales(s).open.h_boots.went; delete tales(s).open.h_boots; assert.equal(next(), 'l_buckles');
}
console.log('ok: in one place, side quests in the order they were taken, then offers, then the story');

// Whole lives. fail: how often a visit comes to nothing. never: side quests nobody can ever do.
function life({ fail = 0, never = [], seed = 1 } = {}) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const s = { cls: 'paladin', lvl: 1, at: HOME, auto: true, kills: 1, bag: [], gold: 0, flasks: 7, done: {}, hollow: { visits: 1, runs: 0 } };
  // What can begin at all: some quests wait for lands that nobody has built.
  const able = new Set(); for (let n = -1; n !== able.size;) { n = able.size; for (const q of books) if ([q.need?.done || []].flat().every((k) => able.has(k)) && [q.need?.felled || []].flat().every((k) => PLACES[k])) able.add(q.id); }
  let to = HOME, back, clears = 0, last = 0, done0 = 0;
  while (clears < 400) {
    s.at = to; const p = PLACES[to]; passing(s, p, fallen(s)[to] || 0); came(s, p); if (p.town) arrived(s, to); s.gold = 0; s.flasks = 7;
    const grab = () => { for (let L; (L = offers(s, to)).length;) for (const q of L) take(s, q); };
    const step = (w) => {
      if (w.q.long) assert.ok(!held(s), `${w.q.id} ran ahead of a side quest`);
      if (advance(s, w.q.id).end) finish(s, w.q.id);
    };
    if (p.lair) { for (const w of all(s)) if (w.e.do === 'lair' && w.e.lair === to) step(w); to = back; continue; }
    grab();
    const miss = new Set(all(s).filter((w) => never.includes(w.q.id) || rnd() < fail).map((w) => w.q.id));
    const can = (lair) => all(s).filter((w) => w.at === to && (w.e.do === 'lair') === lair && !miss.has(w.q.id) && !(w.q.long && held(s))).sort((a, b) => !!a.q.long - !!b.q.long)[0];
    const work = () => { for (let w; (w = can(false));) { step(w); grab(); } };
    work();
    if (!p.town) { s.done[to] = (s.done[to] || 0) + 1; clears++; s.lvl = Math.min(100, Math.max(s.lvl, Math.round(p.lvl || 1)) + clears % 2); for (const id of passed(s)) if (advance(s, id).end) finish(s, id); grab(); work(); }
    const arch = can(true); if (arch) { back = to; to = arch.e.lair; continue; }
    assert.deepEqual(offers(s, to).map((q) => q.id), [], 'left somebody standing in ' + to);
    // Of the side quests that can be got on with elsewhere, the first in the book is the next, unless the hero has to go home first (pay to fetch, a full bag).
    const first = all(s).find((w) => !w.q.long && w.at && w.at !== (p.town ? to : '') && !PLACES[w.at].lair && open(s, w.at) && !resting(s, w.o));
    const home = !p.town && homeward(s); to = choose(s); if (first && !home) assert.equal(to, first.at, `${first.q.id} was taken first`);
    const n = Object.keys(tales(s).done).length; if (n > done0) { done0 = n; last = clears; }
    if (books.every((q) => tales(s).done[q.id] || never.includes(q.id) || (!tales(s).open[q.id] && !meets({ ...s, lvl: 100 }, q.need)))) break;
  }
  const D = tales(s).done, lost = [...able].filter((id) => !D[id] && !never.includes(id) && (tales(s).open[id] || meets({ ...s, lvl: 100 }, BOOK.Q[id].need)));
  assert.deepEqual(lost, [], 'never done');
  return `${Object.keys(D).length} of ${books.length} quests after ${last} areas, ${books.filter((q) => q.long && D[q.id]).length} of them the story`;
}
console.log('ok: a life:', life());
console.log('ok: one visit in four comes to nothing:', life({ fail: .25, seed: 5 }));
console.log('ok: three side quests that nobody can do:', life({ never: ['h_pot', 'v_list', 's_parasol'] }));
