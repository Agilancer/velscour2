// node tools/tests/roster.mjs
import assert from 'node:assert/strict';
import { Roster } from '../../src/ui/roster.js';

let disk = null;
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: () => disk,
  setItem(key, value) { assert.equal(key, 'velscour2.1'); disk = value; }
} });
const save = { cls: 'paladin', name: 'Iris', lvl: 12, gear: {}, bag: [], ranks: {}, slots: [] };
disk = JSON.stringify({ last: 'paladin', heroes: { paladin: save }, opts: { quality: 'low' } });
const first = new Roster(), stale = new Roster();
assert.deepEqual(first.list(), ['paladin']);
const id = first.free('paladin');
assert.notEqual(id, 'paladin');
first.record(id, { ...save, lvl: 1, name: 'Arthur' });
assert(first.write());
assert(!stale.write());
const fresh = new Roster();
assert.deepEqual(fresh.list(), [id, 'paladin']);
assert.deepEqual(fresh.data.heroes.paladin, save);
assert(fresh.valid(id));
fresh.record('paladin', { ...save, lvl: 13 });
assert(fresh.write());
assert.equal(new Roster().data.heroes[id].name, 'Arthur');
assert.equal(new Roster().data.opts.quality, 'low');
assert.equal(new Roster().list()[0], 'paladin');
disk = '{';
assert(!new Roster().write());
assert.equal(disk, '{');
console.log('ok: legacy saves, duplicate classes, latest slot, stale windows and unreadable data');
