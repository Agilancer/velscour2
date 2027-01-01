// Fast checks for combat buffer writes, burst caps, stale loads and storage failures.
//   node tools/tests/engine.mjs
import './three.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const { Trails } = await import('../../src/render/fx.js');
const { Strands } = await import('../../src/render/forms.js');
const { Gibs } = await import('../../src/game/gibs.js');
const { Wardrobe } = await import('../../src/game/body.js');

// A decoder that ignores resize options must not bypass the phone's texture limit.
const { bitmap } = await import('../../src/core/glb.js');
for (const reject of [true, false]) {
  let canvas, closed = 0;
  globalThis.document = { createElement() { return canvas = { getContext: () => ({ drawImage() {} }) }; } };
  globalThis.createImageBitmap = async (source, opts) => {
    if (opts.resizeWidth && reject) throw Error('No decoder resize');
    return { width: source.width, height: source.height, close() { closed++; } };
  };
  const pic = await bitmap({ width: 1024, height: 512 }, 256);
  assert.deepEqual([pic.width, pic.height, canvas.width, canvas.height, closed], [256, 128, 0, 0, reject ? 1 : 2]);
  delete globalThis.document; delete globalThis.createImageBitmap;
}

const trail = new Trails(), strand = new Strands(), blade = trail.start([1, .5, .2]);
strand.add({ at: (u) => [u, 1, 0] });
const attributes = [...Object.values(trail.g.attributes), ...Object.values(strand.g.attributes)];
let bytes = 0;
for (let i = 0; i < 30; i++) {
  const x = i / 30;
  trail.push(blade, { x, y: 1, z: 0 }, { x, y: 2, z: 0 });
  const versions = attributes.map((a) => a.version);
  trail.update(1 / 60); strand.update(1 / 60);
  attributes.forEach((a, j) => {
    if (versions[j] === a.version) return;
    const n = a.updateRanges.length ? a.updateRanges.reduce((s, r) => s + r.count, 0) : a.array.length;
    bytes += n * a.array.BYTES_PER_ELEMENT; a.clearUpdateRanges();
  });
}
console.log('Blade and strand, 30 steps, requested buffer updates in bytes', bytes);
assert.ok(bytes > 0 && bytes < 150000);
assert.ok(trail.g.drawRange.count > 0 && strand.g.drawRange.count > 0);
blade.open = false; trail.update(2); strand.update(2);
assert.equal(trail.mesh.visible, false); assert.equal(strand.mesh.visible, false);

const gibs = new Gibs({}, 4);
gibs.add = (p, o) => gibs.parts.push({ ...o, t: 0 });
const body = { sever: () => [{ c: { x: 0, y: 1, z: 0 } }, { c: { x: 1, y: 0, z: 0 } }], at: (_, v) => v };
for (let i = 0; i < 6; i++) gibs.burst(body, 1, 1, 1);
assert.equal(gibs.parts.filter((p) => !p.end).length, 4);
assert.ok(gibs.parts.slice(-4).every((p) => !p.end));

const W = new Wardrobe({ sight: { jobs: new Set() } });
let finish;
W.ready.delay = new Promise((done) => { finish = done; });
const pending = W.fetch(['delay']);
W.clear(); finish({}); await pending;
assert.equal(W.has('delay'), false);

const sw = readFileSync(new URL('../../sw.js', import.meta.url), 'utf8');
for (const mode of ['disabled', 'quota', 'slow']) {
  const listeners = {}, waits = [], origin = 'https://game.test';
  let unlock;
  const blocked = new Promise((done) => { unlock = done; });
  const shelf = { match: async () => null, keys: async () => [], put: async () => {
    if (mode === 'quota') throw new DOMException('', 'QuotaExceededError');
    return blocked;
  } };
  runInNewContext(sw, { self: { addEventListener: (k, f) => { listeners[k] = f; } },
    caches: { open: async () => { if (mode === 'disabled') throw Error('storage unavailable'); return shelf; } },
    location: { origin }, URL, Headers, Response, fetch: async () => new Response('ok') });
  for (const path of ['/', '/assets/models/prop.glb']) {
    let response;
    listeners.fetch({ request: new Request(origin + path), waitUntil: (p) => waits.push(p), respondWith: (p) => { response = p; } });
    // If the network response waited on cache.put, the following task would win.
    assert.equal(await Promise.race([response.then((r) => r.text()), new Promise((done) => setImmediate(() => done('blocked')))]), 'ok');
  }
  unlock(); await Promise.all(waits);
}
// Many simultaneous texture decodes can finish before a slow GPU has released its staging allocations.
{
  const { UploadWindow } = await import('../../src/render/gpu/uploads.js');
  const resolve = [], submitted = [], uploads = new UploadWindow({ onSubmittedWorkDone: () => new Promise((ok) => resolve.push(ok)) });
  const images = Array.from({ length: 10 }, (_, i) => uploads.submit(1024 * 1024, () => { submitted.push(i); return i; }));
  assert.equal(submitted.length, 4);
  for (let n = 0; n < 5; n++) {
    resolve.shift()(); await new Promise((ok) => setImmediate(ok));
    assert.equal(submitted.length, Math.min(10, 6 + n * 2)); assert.ok(uploads.pending.length <= 2);
  }
  assert.deepEqual(await Promise.all(images), submitted); assert.equal(uploads.pending.length, 0);
  await assert.rejects(uploads.submit(1, () => { throw Error('interrupted'); }), /interrupted/);
}
console.log('ok');

// Feed the same projectile in real seconds on a hot phone or a fast monitor.
// The first sample is the launch; the rest cover the same fraction of a second.
for (const hz of [15, 24, 30, 60, 90, 120, 144]) {
  const ribbons = new Strands(), src = { x: 0, y: 1, z: 0 }, feed = [];
  const strand = ribbons.add({ feed, src, max: 14, at: u => feed[Math.min(feed.length - 1, Math.round(13 * u))], life: 0, out: .25 });
  ribbons.update(0);
  for (let frame = 1; frame <= hz; frame++) {
    src.x = 12 * frame / hz; ribbons.update(1 / hz);
    assert.equal(feed[0][0], src.x);
  }
  assert.equal(feed.length, 14);
  for (let i = 0; i < 14; i++) assert.ok(Math.abs(feed[i][0] - (12 - .2 * i)) < 1e-5, hz + ' Hz, sample ' + i);
  const points = new Set(feed);
  src.x += 1; ribbons.update(.5);
  assert.ok(feed.every(p => points.has(p)), 'reuse the previous samples');
  src.gone = true; ribbons.update(.1);
  assert.equal(feed.length, 8);
  assert.ok(strand.gone);
  ribbons.update(.16);
  assert.equal(ribbons.all.length, 0);
}
console.log('Flight, sample reuse and tail expiry agree at seven frame rates.');

// Compaction keeps the original array and layer order. Waiting is a property
// of arcs and sigils only. A mark can belong to a live field indefinitely.
{
  const { ageEffects } = await import('../../src/render/fx.js');
  for (const kind of ['arc', 'mark', 'beam', 'sigil']) {
    const delayed = kind === 'arc' || kind === 'sigil';
    const first = { t: 0, life: .6, wait: .2 }, last = { t: 0, life: 1.5 };
    const list = [{ t: .6, life: .7 }, first, { t: .25, life: .4 }, last];
    ageEffects(list, .15, kind);
    assert.deepEqual(list, [first, last]);
    ageEffects(list, .5, kind);
    assert.equal(first.wait, delayed ? 0 : .2);
    assert.deepEqual(list, delayed ? [first, last] : [last]);
    ageEffects(list, 1, kind);
    assert.equal(list.length, 0);
    const owned = [{ t: 0, life: 0 }, { t: 0, life: 0, gone: true }];
    ageEffects(owned, 1, kind);
    assert.equal(owned.length, kind === 'arc' ? 0 : kind === 'mark' ? 1 : 2);
  }
}
console.log('Stable effect order, waits, unowned and expired entries passed.');
