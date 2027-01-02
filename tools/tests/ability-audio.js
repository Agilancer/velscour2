// node tools/tests/ability-audio.js — exercise every hero recording through Show, including cold and repeated cues.
const { open, modules } = require('./lib');
const assert = require('node:assert/strict');

(async () => {
  const o = await open({ touch: true });
  try {
    await modules(o);
    const report = await o.page.evaluate(async () => {
      const { Audio } = await import('/src/audio/audio.js');
      const { DEEDS } = await import('/src/data/sounds.js');
      const { CLASS_SKILLS } = await import('/src/data/skills.js');
      const { openBook, lookOf, signOf, greatOf } = await import('/src/skills/books.js');
      const { Show } = await import('/src/skills/kit.js');
      const { SIG } = await import('/src/game/signatures.js');
      const A = new Audio(), L = A.lib, hero = { hero: true, x: 0, z: 0 };
      const fail = (msg) => { throw Error(msg); };
      const G = { t: 0, deed: A.deed.bind(A), phrase: () => fail('Legacy phrase') };
      const file = (id) => 'pack/skills/' + id.split('.')[0] + '/' + id;
      const equip = (id) => L.equip({ cls: id.split('.')[0], slots: [id] });
      const ready = async () => Promise.all([...L.has.values()].map((e) => e.come));
      const seen = new Set(), samples = [];
      A.light = true;
      equip('wizard.0.5'); // before the first gesture unlocks audio
      A.ac = new AudioContext();
      await A.ac.resume();
      L.prime();
      L.want(['whoosh', 'hit', 'fire_cast', 'fire_hit'], true);
      await ready();
      const meteor = file('wizard.0.5');
      if (!L.has.get(meteor)?.b) fail('Missed the initial bar');
      // Log the exact buffers and offsets. Do not send hundreds of simultaneous casts to the speakers.
      A.let = (gain, x, z) => ({ gain, x, z });
      A.sample = (b, dest, rate, start = 0, end = b.duration) => {
        if (!(dest.gain > 0 && end <= b.duration && start >= 0 && end > start && rate > 0)) fail('Invalid segment');
        samples.push({ b, start, end, rate, ...dest });
      };
      A.phrase = A.tone = A.hiss = A.need = () => fail('Legacy audio');
      let segments = 0;
      for (const [cls, skills] of Object.entries(CLASS_SKILLS)) {
        await openBook(cls);
        const rows = skills.map((k) => [k.id, k, lookOf(k)]);
        rows.push([cls + '.signature', null, signOf(cls)], [cls + '.ultimate', null, greatOf(cls)]);
        for (let i = 0; i < rows.length; i += 6) {
          const group = rows.slice(i, i + 6);
          L.equip({ cls, slots: group.map(([id]) => id) });
          await ready();
          for (const [id, k, look] of group) {
            const b = L.has.get(file(id))?.b;
            if (!b || !DEEDS[id] || !look?.snd || seen.has(id)) fail('Missing or duplicate ' + id);
            const s = new Show(G, hero, k, look), snd = look.snd;
            samples.length = 0;
            for (const w of ['wind', 'cast', 'cast', 'land', 'hit', 'hit']) if (snd[w]) s.say(snd[w], w === 'land' ? 4 : 0, 0);
            if (!samples.length || samples.some((q) => q.b !== b)) fail('Wrong recording ' + id);
            let next = 0;
            for (const q of samples) {
              if (q.start !== next || q.rate !== samples[0].rate) fail('Gap or duplicate ' + id);
              next = q.end;
            }
            if (next !== b.duration) fail('No impact ' + id);
            if (id === 'wizard.0.5' && (samples.length !== 2 || samples[0].end !== look.lead ||
              samples[1].x !== 4 || samples[0].rate !== 1 || b.duration < 2)) fail('Meteor timing');
            segments += samples.length;
            seen.add(id);
            // Late hit, repeated swing, or an inline phrase written by a skill's animation.
            const later = snd.again || snd.hit || snd.land;
            samples.length = 0;
            if (later?.length) {
              s.once.landed = -2;
              s.say(later);
              if (samples.length !== 1 || samples[0].b === b) fail('Expected a recorded accent ' + id);
            }
            samples.length = 0;
            new Show(G, hero, k, look).say([['~tone', .1, 800, 200], ['~hiss', .2, 80, 400]]);
            if (samples.length !== 1 || samples[0].b === b) fail('Inline cue ' + id);
          }
        }
        if (L.sec > L.most + .01) fail('Audio cache over budget');
      }
      // These signatures used to announce the landing without ever playing the release.
      // Give the cast a hand position and real effect buffers so audio and visuals run together.
      const { Arcs, Strands, Forms } = await import('/src/render/forms.js');
      const { Particles } = await import('/src/render/fx.js');
      const fx = { f: new Forms(), a: new Arcs(), r: new Strands(), p: new Particles(null, 256) };
      const body = { at: (_, point) => point.set(.35, 1.2, .7) };
      for (const cls of ['vampire', 'rogue', 'boomerang_knight']) {
        const id = cls + '.signature';
        equip(id);
        await ready();
        samples.length = 0;
        SIG[cls].go({ ...hero, cls, sig: {}, body, yaw: 0 }, {
          ...G, fx, audio: A, caster: { fall() {} }, after() {}, around: () => [],
        }, { x: 2, z: 1 });
        if (samples.length !== 1 || samples[0].b !== L.has.get(file(id)).b ||
            samples[0].start !== 0 || samples[0].end !== .36) fail('Missing signature opening ' + id);
      }
      equip('wizard.0.5');
      await ready();
      L.trim();
      if (!L.has.get(meteor)?.b || L.equipped.size !== 3) fail('Slot change or eviction');
      const k = CLASS_SKILLS.wizard.find((k) => k.id === 'wizard.0.5'), look = lookOf(k);
      const cast = () => new Show(G, hero, k, look).say(look.snd.cast);
      samples.length = 0;
      A.still = () => false;
      cast();
      A.still = null;
      new Show(G, hero, k, look).say(look.snd.cast, 40, 0);
      if (samples.length) fail('Muted or out-of-range cast');
      const entry = L.has.get(meteor), b = entry.b;
      entry.b = null; // pending download or failed decode
      cast();
      if (samples.length !== 1 || ![...L.has].some(([f, e]) => f.startsWith('pack/') && e.b === samples[0].b)) fail('Cold cast');
      entry.b = b;
      cast();
      if (samples.length !== 2 || samples[1].b !== b) fail('Warm cast');
      // Helpers outside Show (e.g. combat hits) must also stay on recordings at extreme pitch.
      A.play('fire_hit', .4, 0, 0, .1);
      if (samples.length !== 3 || samples[2].rate < .42) fail('Pitch fallback');
      A.play('trap_snap'); // unloaded, must never play an instrument
      const roar = L.has.get('pack/creatures/growl/growl_roar'), recording = roar.b;
      samples.length = 0;
      roar.b = null;
      A.voice('growl', 'roar', 0, 0, 1, true);
      if (samples.length) fail('Legacy transformation roar');
      roar.b = recording;
      A.voice('growl', 'roar', 0, 0, 1, true);
      if (samples[0]?.b !== recording) fail('Missing transformation roar');
      await A.ac.close();
      return { classes: Object.keys(CLASS_SKILLS).length, abilities: seen.size, recordings: Object.keys(DEEDS).length, segments };
    });
    assert.equal(report.abilities, report.recordings);
    assert.deepEqual(o.errors, []);
    console.log('ok', report);
  } finally { await o.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
