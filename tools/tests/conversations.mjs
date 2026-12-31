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

// Use the same projection as the playable scene. Check both eye positions,
// including the nearer shoulder and the crown of a tall helmet.
const { Stage } = await import('../../src/render/stage.js');
const { PerspectiveCamera, Vector3 } = await import('three');
const camera = new PerspectiveCamera(27, 1, 3, 90);
function project(st, v, actor, extra = 0) {
  const { w, h } = st;
  const aim = new Vector3(v.aimX ?? actor.x, v.lift, v.aimZ ?? actor.z);
  Object.assign(st, { C: camera, t: 0, shake: 0, punch: 0, aim, at: aim.clone(), was: aim.clone(),
    zoom: v.zoom, pitch: v.pitch, orbit: v.angle, rise: 0, sight: { look: noop, fit: noop } });
  camera.zoom = v.lens;
  camera.aspect = w / h;
  camera.setViewOffset(w, h, -v.x * w, v.y * h, w, h);
  Stage.prototype.look.call(st, .05);
  const q = new Vector3(actor.x, actor.body.height * .87 + extra, actor.z).project(camera);
  return { x: .5 + q.x * .5, y: .5 - q.y * .5, z: q.z };
}
const sizes = [[320,568],[568,320],[375,667],[667,375],[390,844],[844,390],[820,1180],[1180,820],[768,768],[1280,720],[2560,1080]];
let count = 0;
for (const [w,h] of sizes) {
  for (const d of [1.1,1.6,2.5,4.5]) for (const [npc,hero] of [[1.7,1.95],[2.1,1.65]]) {
    const { G, Q } = visit(PLACES[HOME]);
    const st = G.stage = { w,h,dist:22,yaw:Math.PI/4 };
    G.live = true;
    const p = Q.person('npc_captain');
    p.body.height = npc; p.x = G.hero.x + d; p.z = G.hero.z;
    G.hero.body = {height:hero};
    const hud = {root:{classList:{toggle:noop}},speechTop:.64};
    const app = {G,hud,audio:{hushLine:noop}};
    Q.say([['npc_captain','Hello.'],['hero','Hello.']], {hold:true});
    for (const actor of [p,G.hero]) {
      for (let i = 0; i < 50; i++) conversation(app,null,.1);
      const v = conversation(app,null,.1);
      for (const a of actor === p ? [p,G.hero] : [actor]) {
        const eye = project(st,v,a);
        const crown = project(st,v,a,.29);
        assert.ok(eye.x > .04 && eye.x < .96 && eye.y < hud.speechTop - .04 && crown.y > .008 && Math.abs(eye.z) < 1,
          JSON.stringify({ w,h,d,npc,hero,eye,crown,reply:actor!==p }));
        count++;
      }
      Q.next();
    }
    hud.panel = {offsetTop:h*.24, offsetLeft:w*.38};
    const v = conversation(app,{tagged:p},.1);
    const head = project(st,v,p);
    assert.ok(project(st,v,p,.29).y > .006 && head.y < (w <= h ? .23 : .8) && head.x < (w <= h ? .8 : .38));
    count++;
  }
}
console.log(count, 'head and helmet projections across', sizes.length, 'viewports');

// Authored beats keep ownership of the camera, including their timing.
// Leaving a scene must remove its lights and restore projection and input.
{
  const { G, Q } = visit(PLACES[HOME]);
  G.live = true;
  const lamps = new Set();
  const st = G.stage = { yaw: .7, w: 1024, h: 768, dist: 22,
    lights: { add(l) { lamps.add(l); return l; }, remove(l) { lamps.delete(l); } } };
  const a = Q.person('folk_cael'), b = Q.person('folk_maeve');
  a.x = 7; b.x = 8.4;
  const app = {G,hud:{root:{classList:{toggle:noop}}},audio:{hushLine:noop}};
  const frame = () => conversation(app,null,.1);
  Q.tell([ {who:a.id,say:'Outside.'}, {who:b.id,say:'Inside.'} ], {hold:true,eaves:{a,b}});
  assert.equal(frame().kind,'listen');
  assert.equal(frame().partner,null);
  assert.equal(Q.talk.speaker,a); assert.ok(!a.shopping && !b.shopping);
  assert.equal(lamps.size,2);
  Q.next(); assert.equal(Q.talk.speaker,b); assert.equal(frame().kind,'listen');
  Q.next(); assert.equal(frame(),null); assert.equal(lamps.size,0);
  Q.view = {feast:{at:{x:2,z:4,L:3,ux:1,uz:0}}};
  Q.say([['folk_cael','Bread?'],['gribb','Thanks.']], {hold:true});
  const start = frame();
  assert.equal(start.kind,'feast');
  for (let i=0; i<75; i++) frame();
  const table = frame();
  Q.next(); const end = frame();
  assert.ok(table.aimX > start.aimX && end.aimX < start.aimX && end.pitch < table.pitch);
  Q.next();
  const { Feast } = await import('../../src/quest/feast.js');
  const feast = Object.assign(Object.create(Feast.prototype), { G, Q, on: true, mine: {x:1,z:2}, yaw:0 });
  G.hero.manual = 1; feast.update();
  assert.ok(Q.view, 'arrival input has already ended');
  G.input.mx = 1; feast.update();
  assert.equal(Q.view, null, 'fresh input leaves the table');
  G.input.mx = 0;
  const w = {held:'seat',foes:[]};
  G.wayside = {cur:w,calm:true}; G.hero.yaw = 0;
  assert.equal(frame().kind,'action');
  w.foes.push({team:1}); assert.equal(frame(),null);
  w.foes.length=0; w.held='stoop'; assert.equal(frame(),null);
  G.wayside = null;
  for (const k of ['ship','siege','throne']) {
    G[k] = {scene:true,eyeOn:{sec:7,t:3,sweep:.15}};
    for (let i=0; i<16; i++) assert.equal(frame(),null);
    assert.ok(st.orbit > .07 && st.orbit <= .15);
    G[k].eyeOn.t=7;
    for (let i=0; i<16; i++) frame();
    assert.equal(st.orbit,0);
    G[k]=null;
  }
}
console.log('Overheard speech, supper, held actions, skyship, siege and throne transitions');

// Two-shot, answer, interruptions and the player's own lens.
for (const [w,h] of [[390,844],[844,390],[1280,720]]) {
  const { G, Q } = visit(PLACES[HOME]);
  G.stage = { yaw: Math.PI / 4, w, h, dist: w < h ? 32 : 22 };
  G.live = true; G.userZoom = 1.3;
  const p = Q.person('npc_captain');
  const greetings = [];
  const a = { G, hud: {root:{classList:{toggle:noop}}}, audio: {speak: (...args) => greetings.push(args), hushLine: noop} };
  Q.say([['npc_captain','Hello.'],['hero','Hello.']], {hold:true});
  const shot = () => conversation(a, null, .1);
  const v = shot();
  assert.ok(v.zoom < .6 && v.pitch < .5 && a.speakingTo === p);
  Q.next();
  assert.equal(shot().angle, v.angle, 'hold the angle through quick taps');
  let cuts = 0;
  for (let i = 0; i < 22; i++) {
    const change = shot();
    if (change.cut) { cuts++; assert.equal(G.stage.orbit, change.angle); }
  }
  assert.equal(cuts, 1, 'one matched edit for a reverse');
  const reply = shot();
  assert.notEqual(reply.angle, v.angle);
  assert.ok(reply.aimX < v.aimX && a.speakingTo === p);
  G.vigil.now = {}; assert.equal(shot(), null);
  G.vigil.now = null; Q.calm = false; assert.equal(shot(), null);
  Q.calm = true; assert.ok(shot());
  G.input.to = {x: 4, z: 5};
  assert.equal(shot(), null);
  G.input.to = null;
  assert.equal(shot(), null); assert.equal(Q.eye, 1);
  Q.next();
  for (let i=0;i<20;i++) assert.equal(shot(), null);
  assert.equal(G.stage.orbit, 0); assert.equal(G.userZoom, 1.3);
  Q.say([['npc_captain','Over here.']], {hold:true,eaves:true});
  assert.equal(shot(), null); Q.next();
  Q.person('npc_upgrade');
  let stopped;
  a.audio.hushLine = owner => stopped = owner;
  Q.say([['npc_captain','Over here.'],['npc_upgrade','Ready.']], {hold:true});
  shot(); Q.next(); shot();
  assert.equal(stopped, undefined, 'a cut within one scene preserves the new speaker');
  const owner = Q.talk;
  Q.next(); shot(); assert.equal(stopped,owner);
  G.town.stop = {here:true,p,t:1};
  assert.ok(shot()); G.town.stop = null; assert.equal(shot(), null);
  a.view = 'shop'; a.paused = true;
  a.hud.panel = { offsetLeft: .4 * w };
  p.body.o = { byName: {} };
  const counter = conversation(a, { tagged: p }, .1);
  conversation(a, { tagged: p }, .1); assert.equal(greetings.length, 1);
  assert.ok(counter.zoom < v.zoom && counter.pitch < .4);
  assert.ok(w < h ? counter.x === 0 && counter.y > 0 : counter.x < 0 && counter.y > 0);
  a.view = null; a.paused = false;
  assert.equal(shot(), null);
}
console.log('Conversation framing, speaker turns, merchant stops, interruptions and exit');

{
  const { BANK, cast, phrase } = await import('../../src/audio/dialogue.js');
  const { them } = await import('../../src/data/names.js');
  const { CLASSES } = await import('../../src/data/classes.js');
  const voices = new Set();
  for (const cls of Object.keys(CLASSES)) {
    const v = cast('hero', {}, cls);
    assert.equal(['matron','scout','mystic'].includes(v[0]), them(cls) === 'her', cls);
    voices.add(v.join());
    const notes = phrase(v, 'Will you be here when I get back?', 3);
    assert.ok(notes.length && notes.every(n => n.t + n.duration / n.rate <= 2.65));
  }
  assert.equal(voices.size, Object.keys(CLASSES).length);
  assert.equal(cast('npc_upgrade', {smith:true})[0], 'forge');
  for (const id of ['tolly_holm','marrins_husband','admiral_brask']) assert.ok(['guard','sage'].includes(cast(id, BOOK.PEOPLE[id])[0]));
  for (const id of ['flora_yardley','goody_purslow']) assert.equal(cast(id, BOOK.PEOPLE[id])[0], 'matron');
  assert.equal(cast('it'), null);
  assert.equal(cast('beast_cow'), null);
  const a = new Audio(), sources = [];
  a.ac = {currentTime:1,state:'running',
    createGain:()=>({gain:{setTargetAtTime:noop},connect:bus=>assert.equal(bus,a.sfx),disconnect:noop}),
    createBiquadFilter:()=>({frequency:{},Q:{},connect:noop,disconnect:noop}),
    createBufferSource:()=>({playbackRate:{},connect:noop,disconnect:noop,
      start(t,offset) { this.offset = offset; sources.push(this); }, stop() { this.stopped = true; }})};
  let release;
  a.need = f => new Promise(resolve => { release = () => { a.buf[f] = {}; resolve(); }; });
  const pending = a.speak(1,'npc_upgrade',{},'Just a moment.');
  a.hushLine(); release(); await pending;
  assert.equal(sources.length,0);
  await a.speak(1,'npc_upgrade',{},'Hold still. Let me bless your weapon.');
  assert.equal(sources.length,2);
  await a.speak(2,'hero',{},'How much?', 'ranger');
  a.hushLine(1);
  assert.ok(sources[0].stopped && sources[1].stopped && !sources[2].stopped);
  assert.ok(sources[0].offset < 4.28 && sources[2].offset >= 8.3);
  await a.speak(2,'it',null,'The sun sets.');
  assert.ok(sources.every(s=>s.stopped));
  a.still = () => false;
  await a.speak(1,'npc_upgrade',{},'Hold still.');
  assert.equal(sources.length,3);
  assert.ok(a.buf[BANK]);
}
console.log('Class casting, voice ownership, pending decode, rapid advance, silence');

const { Town } = await import('../../src/live/folk.js');
const { errands } = await import('../../src/game/trade.js');
for (const mode of ['full', 'skip', 'no actor', 'swap', 'leave']) {
  const { G, Q, s } = visit(PLACES[HOME]);
  const H = s.hollow, weapon = { up:0 }, lines = [], receipts = [];
  H.visits = 1; s.lvl = 1; s.gear = {weapon}; s.gold = 0; G.live = Q.ready = true;
  G.audio = {speak:(_,who)=>lines.push(who)};
  Q.save = noop;
  const p = Q.person('npc_upgrade');
  if (mode === 'no actor') p.body = null;
  const town = Object.assign(G.town,{G,S:H,say:(_,msg)=>receipts.push(msg)});
  const stop = town.stop = errands(s,H)[0];
  Town.prototype.bless.call(town,G.hero,p,stop);
  if (mode === 'full') {
    const L = Q.talk.L, last = L.length - 1;          // the smith begins and ends, the hero has a say, every line fits a phone, and only the last line gives the blessing
    for (let i=0;i<last;i++) Q.next();
    assert.equal(weapon.up,0);
    assert.ok(L[last].bless && !L.slice(0,last).some(l=>l.bless));
    assert.ok(lines[0] === 'npc_upgrade' && lines[last] === 'npc_upgrade' && lines.length === last + 1);
    assert.ok(lines.filter(w=>w==='hero').length >= 4 && L.every(l=>l.say.length <= 84));
    stop.grant(false);
    assert.equal(weapon.up,1);
  }
  if (mode === 'swap') s.gear.weapon = {up:0};
  if (mode === 'leave') town.gone = true;
  Q.tapped(true);
  stop.grant(false);
  const expected = mode === 'swap' || mode === 'leave' ? 0 : 1;
  assert.equal(weapon.up,expected);
  assert.equal(s.gear.weapon.up,expected);
  assert.equal(receipts.length,expected);
  assert.equal(s.gold,0);
  if (expected) {
    s.gear.weapon = {up:0};
    assert.ok(!errands(s,H).some(e=>e.blessing));
  }
}
console.log('First blessing, skip, missing actor, changed weapon, travel and repeat visit');
