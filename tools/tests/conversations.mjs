// node tools/tests/conversations.mjs
import './three.mjs';
import assert from 'node:assert/strict';
const { BOOK, fetchBooks } = await import('../../src/quest/books.js');
const { PLACES, HOME } = await import('../../src/data/places.js');
const { tales, take, offers, atOf, MOST, playable, meets, finish } = await import('../../src/quest/ledger.js');
const { Quests } = await import('../../src/quest/quests.js');
const { conversation } = await import('../../src/render/conversation.js');
const { Audio } = await import('../../src/audio/audio.js');
await fetchBooks();

const noop = () => {};
const towns = Object.values(PLACES).filter(p => p.town);
function visit(place, auto = true) {
  const s = { cls: 'paladin', lvl: 50, auto, kills: 0, hollow: { visits: 2 }, done: {} };
  const G = { place, hero: { x: 1, z: 2, save: s }, nav: { clear: () => true, free: (x,z) => ({ x,z }) }, town: { by: {}, hurry: noop, say: noop },
    input: {}, t: 100, live: false, foes: [], vigil: {}, sound: noop, hud: { collected: L => G.new = L } };
  const Q = G.quests = new Quests(G);
  // Only the appearance of actors and step implementations are substitutes.
  Q.spot = () => ({ x: 4, z: 4 });
  Q.halt = noop;
  Q.person = id => G.town.by[id] ||= { id, x: 3, z: 3, body: {}, wait: 0 };
  Q.thing = () => ({ x: 4, z: 4, touch: noop });
  Q.started = new Set();
  Q.open = id => Q.started.add(id);
  return { G, Q, s, t: tales(s) };
}
for (const p of towns) {
  for (const auto of [true, false]) {
    const { G, Q, s, t } = visit(p, auto);
    const other = Object.values(BOOK.Q).filter(q => !q.long && atOf(q) !== p.id && playable(q)).slice(0, MOST);
    for (const q of other) take(s, q);
    const expected = Object.values(BOOK.Q).filter(q => atOf(q) === p.id && playable(q) && meets(s, q.need));
    assert.ok(expected.length);
    const previous = Object.keys(t.open);
    Q.host(); Q.update(.1, .1);
    assert.deepEqual(Object.keys(t.open), previous, 'no acceptance in the hall');
    G.live = true;
    Q.update(.1, .1);
    assert.equal(G.new.length, expected.length, p.id);
    assert.equal(offers(s, p.id).length, 0);
    assert.equal(Q.asks.length, expected.length);
    Q.t = 300;
    if (auto) assert.equal(Q.pending, true);
    for (const q of expected) {
      assert.ok(t.open[q.id]);
      if (!auto) assert.ok(Q.started.has(q.id));
      const a = Q.asks.find(a => a.q === q);
      Q.hear(a); Q.tapped(true);
      assert.ok(Q.started.has(q.id));
      assert.equal(Q.talk, null);
    }
    const first = expected[0];
    t.open[first.id].n = 7;
    const state = JSON.stringify(t.open);
    Q.collectHub();
    assert.equal(JSON.stringify(t.open), state);
    assert.equal(Q.asks.length, expected.length);
    clearTimeout(Q.saveT);
  }
}
{
  const { G, Q, s, t } = visit(PLACES[HOME]);
  s.hollow.visits = 1; Q.host();
  assert.ok(Q.asks.find(a => a.long && !a.taken));
  assert.equal(Q.hubDue, undefined);
  assert.equal(Object.keys(t.open).length, 0);
  s.hollow.visits = 2;
  G.onlyQuest = 'h_pot';
  Q.reset();
  assert.deepEqual(Q.asks.map(a => a.q.id), ['h_pot']);
  assert.equal(Q.returning, false);
}
{
  const { G, Q, s, t } = visit(PLACES[HOME]);
  s.done.ruined_temple = 1;
  G.live = true;
  Q.host(); Q.update(.1, .1);
  const pot = Q.asks.find(a => a.q.id === 'h_pot');
  assert.ok(pot.taken && t.open.h_wake && !t.open.h_shroud);
  s.auto = false;
  Q.update(.1, .1);
  assert.ok(Q.started.has('h_wake'), 'manual play can start a local step immediately');
  Q.abandon('h_pot');
  assert.ok(pot.off && !t.open.h_pot);
  finish(s, 'h_wake');
  Q.more(); Q.update(.1, .1);
  assert.ok(t.open.h_shroud && !t.open.h_wake && !t.open.h_pot);
  Q.reset(); Q.update(.1, .1);
  assert.ok(t.open.h_pot && t.open.h_shroud && !t.open.h_wake);
  assert.deepEqual(Q.asks.map(a => a.q.id), ['h_pot']);
  clearTimeout(Q.saveT);
}
console.log('Hub returns, manual and Auto, full journals, opening visit and isolated quest previews:', towns.length, 'towns');

// Two-shot, answer, interruptions and the player's own lens.
for (const [w,h] of [[390,844],[844,390],[1280,720]]) {
  const { G, Q } = visit(PLACES[HOME]);
  G.stage = { yaw: Math.PI / 4, w, h, dist: w < h ? 32 : 22 };
  G.live = true; G.userZoom = 1.3;
  const p = Q.person('npc_captain');
  let level;
  const a = { G, hud: {root:{classList:{toggle:noop}}}, audio: {conversation: n => level = n} };
  Q.say([['npc_captain','Hello.'],['hero','Hello.']], {hold:true});
  const shot = () => conversation(a, null, .1);
  const v = shot();
  assert.ok(v.zoom < .6 && v.pitch < .5 && level > 0 && a.speakingTo === p);
  Q.next(); const reply = shot();
  assert.ok(reply.aimX < v.aimX && a.speakingTo === p);
  G.vigil.now = {}; assert.equal(shot(), null); assert.equal(level, 0);
  G.vigil.now = null; Q.calm = false; assert.equal(shot(), null);
  Q.calm = true; assert.ok(shot());
  G.input.to = {x: 4, z: 5};
  assert.equal(shot(), null); assert.equal(level, 0);
  G.input.to = null;
  assert.equal(shot(), null); assert.equal(Q.eye, 1);
  Q.next();
  for (let i=0;i<20;i++) assert.equal(shot(), null);
  assert.equal(G.stage.orbit, 0); assert.equal(G.userZoom, 1.3);
  Q.say([['npc_captain','Over here.']], {hold:true,eaves:true});
  assert.equal(shot(), null); Q.next();
  G.town.stop = {here:true,p,t:1};
  assert.ok(shot()); G.town.stop = null; assert.equal(shot(), null);
  a.view = 'shop'; a.paused = true;
  a.hud.panel = { offsetLeft: .4 * w };
  p.body.o = { byName: {} };
  const counter = conversation(a, { tagged: p }, .1);
  assert.ok(counter.zoom < v.zoom && counter.pitch < v.pitch && level > 0);
  assert.ok(w < h ? counter.x === 0 && counter.y > 0 : counter.x < 0 && counter.y === 0);
  a.view = null; a.paused = false;
  assert.equal(shot(), null); assert.equal(level, 0);
}
console.log('Conversation framing, speaker turns, merchant stops, interruptions and exit');

{
  const a = new Audio(), sources = [];
  let fetches = 0;
  a.need = f => { fetches++; a.buf[f] = null; };
  a.ac = {currentTime:1,createGain:()=>({gain:{setTargetAtTime:noop},connect:bus=>assert.equal(bus,a.sfx),disconnect:noop}),
    createBufferSource:()=>({ connect:noop,disconnect:noop,start(){sources.push(this);},stop(){this.stopped=true;} })};
  a.sfx = {};
  a.conversation(.5); a.conversation(.5); a.conversation(0);
  a.buf['amb/market'] = { duration:25 }; a.conversation(0);
  assert.equal(fetches, 1); assert.equal(sources.length,0);
  a.conversation(.5); a.conversation(.5); a.conversation(.25);
  assert.equal(sources.length,1); assert.ok(sources[0].loop);
  a.still = () => false; a.conversation(.5);
  assert.ok(sources[0].stopped); assert.equal(a.crowd,null);
}
console.log('One effects loop, cancellation during loading and silence on exit');
