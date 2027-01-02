// Exercise the real mixer and both HTTP behaviours on a phone-sized viewport.
const { open, modules, ROOT } = require('./lib');
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
(async () => {
  const o = await open({ touch: true, viewport: { width: 390, height: 844 } });
  try {
    await modules(o);
    const P = o.page;
    let ranges = 0;
    await P.route('**/assets/audio/field/*.bin', async route => {
      const req = route.request(), header = req.headers().range;
      const [, a, b] = /^bytes=(\d+)-(\d+)$/.exec(header);
      const bank = fs.readFileSync(path.join(ROOT, new URL(req.url()).pathname));
      if (!ranges++) return route.fulfill({ status: 200, body: bank });
      await route.fulfill({ status: 206, headers: { 'Content-Range': 'bytes ' + a + '-' + b + '/' + bank.length }, body: bank.subarray(+a, +b + 1) });
    });
    const result = await P.evaluate(async () => {
      const { Audio } = await import('/src/audio/audio.js');
      const { valid } = await import('/src/lan/packets.js');
      const { ShopHud } = await import('/src/ui/shop.js');
      const { voicebook } = await import('/src/ui/voicebook.js');
      const { FOES } = await import('/src/data/foes.js');
      await (await import('/src/lands/bring.js')).all();
      const check = (ok, label) => { if (!ok) throw Error(label); };
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const until = async fn => { for (let i = 0; i < 150 && !fn(); i++) await wait(30); check(fn(), 'timeout ' + fn); };
      const A = new Audio(), F = A.field;
      A.light = true; A.start(); await A.ac.resume();
      const G = { hero: { x: 0, z: 0, save: {} }, t: 0, foes: [], audio: A, live: true };
      A.land({ id: 'herrington_hollow' });
      await Promise.all(['lines', 'world', 'cast'].map(k => F.load(k)));
      await until(() => F.bed);
      check(F.full.size === 1 && F.bed.s.loop, 'whole-bank fallback');
      F.tick(G, .1);
      const { lines, world, cast } = F;
      check(Object.keys(cast).length === 571 && Object.values(cast).filter(v => v[2]).length === 4, 'cast');
      for (const [id, takes] of Object.entries(lines)) {
        check(id in cast && takes.length === 30 && takes.every(row => row[2].length === 3), id + ' recordings');
      }
      for (const [way, ids] of Object.entries(world.aliases.waysides)) for (const [id, actor] of Object.entries(ids)) {
        check(lines[actor] && F.actor(id, way) === actor, way + '/' + id);
      }
      for (const [town, ids] of Object.entries(world.aliases.towns)) {
        A.place.id = town;
        for (const [id, actor] of Object.entries(ids)) check((lines[actor] || world.animals[actor]) && F.actor(id) === actor, town + '/' + id);
      }
      const shop = { G, trade: () => ({ say: ['fallback'] }), draw() {} };
      for (const [town, actor] of [['bellmourn', 'ketil_rowe'], ['herrington_hollow', 'npc_upgrade']]) {
        A.place.id = town;
        ShopHud.shopP.call(shop, null, 'upgrade');
        const text = shop.sh.quip, ref = F.line('npc_upgrade', text);
        check(ref && lines[actor].some(row => row[2] === ref), town + ' merchant');
        check(!F.line('npc_upgrade', text + ' and more'), 'no invented dialogue');
        await A.speak(shop, 'npc_upgrade', null, text);
        check(A.spoken?.sources.size === 1 && F.bed.quiet, 'one recorded line');
        A.hushLine({}); check(A.spoken, 'unrelated skip');
        A.hushLine(shop); check(!A.spoken, 'skip');
      }
      const cold = A.speak(shop, 'npc_upgrade', null, lines.npc_upgrade[25][0]);
      A.hushLine(shop); await cold;
      check(!A.spoken && F.ranges, 'skip during range decode');
      F.muted = true;
      check(!F.remark('npc_upgrade') && !F.line('npc_upgrade', lines.npc_upgrade[0][0]), 'murmurs setting');
      const choice = {};
      const section = document.body.appendChild(document.createElement('section'));
      const close = voicebook(section, A, choice), details = section.querySelector('details');
      details.open = true;
      const [who, line] = section.querySelectorAll('select');
      await until(() => who.length === 571);
      who.value = 'folk_pip'; who.onchange();
      check(line.length === 30, 'preview all takes');
      line.selectedIndex = 29; line.onchange();
      await section.querySelector('button').onclick();
      check(A.spoken?.sources.size === 1 && section.querySelector('p').textContent === lines.folk_pip[29][0], 'exact preview');
      close(); check(!A.spoken && F.muted, 'close preview');
      section.replaceChildren();
      voicebook(section, A, choice);
      await until(() => section.querySelector('select')?.length === 571);
      check(section.querySelector('details').open && section.querySelector('select').value === 'folk_pip' &&
        section.querySelectorAll('select')[1].selectedIndex === 29, 'rotation keeps the chosen speaker and line');
      F.muted = false;
      let moves = 0;
      for (const [kind, row] of Object.entries(world.foes)) {
        if (kind.startsWith('great:')) { check(Object.keys(row.scripts).length, kind); continue; }
        const f = FOES[kind === 'uc_inner' ? 'uc_marshal' : kind];
        check(f?.do.length === row.moves.length, kind + ' move count ' + f?.do.length + ' vs ' + row.moves.length);
        moves += row.moves.length;
      }
      const [kind, row] = Object.entries(world.foes).find(([, r]) => r.moves.some(m => m.hold));
      const i = row.moves.findIndex(m => m.hold), m = row.moves[i];
      await Promise.all([m.tell, m.run, m.hold, m.hit].map(r => F.ready(r)));
      const u = { kind, x: 1, z: 1, G, F: {} }, cue = F.begin(u, i);
      F.beat(cue, 'run'); F.beat(cue, 'run');
      check([...F.playing].filter(q => q.hold).length === 1, 'one sustained spell');
      u.stun = 1; F.tick(G, .1);
      check(![...F.playing].some(q => q.hold), 'stun cuts off spell');
      F.beat(cue, 'hit', G.hero); check(cue.hit, 'delayed impact');
      const event = ['field', kind, 'run', 1, 1, [i, 1]];
      const packet = { type: 'frame', players: [], foes: [], shots: [], epoch: 1, events: [event, ['field', kind, 'unknown', 1, 1, [i, 1]], ['field', kind, 'hit', NaN, 1, [i, 1]]] };
      check(valid(packet) && packet.events.length === 1, 'guest event validation');
      const heard = []; F.play = ref => { heard.push(ref); return true; };
      F.remote(kind, 'run', 1, 1, i); F.remote(kind, 'run', 1, 1, 'constructor');
      check(heard.length === 2 && heard.includes(m.hold) && heard.includes(m.run), 'guest phase');
      G.foes = [u]; u.stun = 0; F.tick(G, .2); u.x += 1.1; F.tick(G, .2); u.x += 1; F.tick(G, .2);
      check(heard.some(ref => row.steps.includes(ref)), 'movement');
      F.nextSpot = 0; F.tick(G, .2);
      check(heard.some(ref => F.here.spots.some(s => s[0] === ref)), 'local ambience');
      const timers = [], boss = { G: { after: (t, fn) => timers.push([t, fn]) }, kind: 'lair_button', x: 1, z: 1 };
      F.script(boss, 'jumps'); F.warning(boss, 1.3);
      timers[0][1](); check(!boss.cue.run, 'wait for warning');
      timers[1][1](); check(boss.cue.run && timers[1][0] > 1.2, 'release at end of warning');
      F.clear();
      check(!F.playing.size && !F.bed && !F.beat(cue, 'run'), 'area change');
      return { speakers: who.length, moves, foes: Object.keys(world.foes).length };
    });
    console.log(result, ranges, 'bank requests');
    assert.ok(ranges > 1); assert.deepEqual(o.errors, []);
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
