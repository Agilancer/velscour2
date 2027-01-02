// Decode each unique slice using the browser's MP3 decoder, one bank at a time.
const { open, modules } = require('./lib');
const assert = require('node:assert/strict');
(async () => {
  const browser = await open();
  try {
    await modules(browser);
    const report = await browser.page.evaluate(async () => {
      const load = key => fetch('/assets/audio/field/' + key).then(r => r.json());
      const world = await load('world.json'), lines = await load('lines.json');
      const sets = world.banks.map(() => new Map());
      function walk(o) {
        if (!o || typeof o !== 'object') return;
        if (Array.isArray(o) && o.length === 3 && o.every(Number.isInteger)) {
          sets[o[0]].set(o[1], o[2]); return;
        }
        Object.values(o).forEach(walk);
      }
      walk(world); walk(lines);
      const ac = new AudioContext();
      let decoded = 0, seconds = 0, bytes = 0;
      for (const [i, bank] of world.banks.entries()) {
        const data = await (await fetch('/assets/audio/field/' + bank)).arrayBuffer();
        let cursor = 0;
        const list = [...sets[i]].sort((a, b) => a[0] - b[0]);
        for (const [offset, length] of list) {
          if (offset !== cursor) throw Error(bank + ' has a gap or overlap at ' + cursor);
          cursor += length;
        }
        if (cursor !== data.byteLength) throw Error(bank + ' wrong length');
        bytes += cursor;
        while (list.length) {
          await Promise.all(list.splice(0, 8).map(async ([offset, length]) => {
            const buffer = await ac.decodeAudioData(data.slice(offset, offset + length));
            if (!(buffer.duration > 0 && buffer.numberOfChannels > 0)) throw Error(bank + ' at ' + offset);
            decoded++; seconds += buffer.duration;
          }));
        }
      }
      await ac.close();
      return { decoded, seconds: Math.round(seconds), bytes, banks: sets.length };
    });
    console.log(report);
    assert.equal(report.decoded, 30744);
    assert.deepEqual(browser.errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
