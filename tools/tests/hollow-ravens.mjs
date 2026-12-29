// Move the actual town bodies, including the reduced update rate outside the camera.
// A beating wing alone is not a flight. Measure where the rendered root goes.
import assert from 'node:assert/strict';
import { imp } from '../review/bare.mjs';

const THREE = await import('three');
const { Town } = await imp('src/live/folk.js'), { layTown } = await imp('src/world/town.js');
const { Wardrobe, ASSETS } = await imp('src/game/body.js'), { newSave } = await imp('src/game/hero.js');
const A = layTown(3), hero = { ...A.start, save: newSave('paladin') };
const stage = { S: new THREE.Scene(), Q: { name: 'low', lod: 1 }, sight: { jobs: new Set() }, dist: 25, zoom: 1, screen(x, y, z, out) { out.off = false; } };
const wardrobe = new Wardrobe(stage);
ASSETS.tex = 0;

for (const fps of [60, 20]) {
  const town = new Town({ A, hero, stage, wardrobe, nav: A.nav, place: { id: 'herrington_hollow' } });
  if (fps === 20) town.t = 15; // the body may finish streaming long after arrival
  town.speak = town.place = town.smoke = town.roofs = () => {};
  const birds = town.all.filter(p => p.model === 'beast_raven');
  assert.equal(birds.length, 6);
  await Promise.all(birds.map(p => town.dress(p)));
  const track = birds.map(p => ({ home: new THREE.Vector3(p.x, p.y || 0, p.z), last: null, far: 0, up: 0, landed: 0, flying: false }));
  for (let i = 0; i < fps * 24; i++) {
    town.update(1 / fps, 1 / fps);
    for (const [j, p] of birds.entries()) {
      const q = track[j], { root, rig } = p.body, r = root.position;
      if (p.due) continue; // wait for the next scheduled skeleton update
      const d = Math.hypot(r.x - q.home.x, r.z - q.home.z);
      assert.ok(Number.isFinite(d + r.y + root.rotation.y), p.id);
      if (q.last) {
        const dt = town.t - q.time;
        assert.ok(q.last.distanceTo(r) <= 12 * dt, p.id + ' jumped');
        if (d > 2) {
          const dx = r.x - q.last.x, dz = r.z - q.last.z;
          assert.ok(dx * Math.sin(root.rotation.y) + dz * Math.cos(root.rotation.y) > dt, p.id + ' stalled or flew backwards');
        }
      } else assert.ok(d < .001, p.id + ' first appeared away from the roost');
      (q.last ||= new THREE.Vector3()).copy(r);
      q.time = town.t;
      if (d < .001 && Math.abs(r.y - q.home.y) < .001) {
        assert.ok(rig.air < .1, p.id + ' flaps on the perch');
        if (q.flying) q.landed++;
        q.flying = false;
      }
      if (d > 2) {
        assert.ok(rig.air > .9, p.id + ' moves with folded wings');
        assert.ok(Math.hypot(p.vx, p.vz) > 1, p.id + ' hovers');
        q.flying = true;
      }
      q.far = Math.max(q.far, d);
      q.up = Math.max(q.up, r.y - q.home.y);
    }
  }
  for (const [i, q] of track.entries()) {
    assert.ok(q.far > 5 && q.up > .7 && q.landed >= 2, birds[i].id + ' must leave, climb and return twice');
  }
  console.log(fps + ' fps, metres from home', track.map(q => q.far.toFixed(1)).join(' '), 'landings', track.map(q => q.landed).join(' '));
  town.clear();
  const pet = wardrobe.take('beast_raven', undefined, { lod: 1 });
  assert.equal(pet.st.flight, undefined, 'return the body without a town flight override');
  Object.assign(pet.st, { y: 1.5, vx: 0, vz: 0 });
  pet.update(1 / fps);
  assert.equal(pet.rig.air, 1, 'a reused companion can still fly');
  wardrobe.give(pet);
}
