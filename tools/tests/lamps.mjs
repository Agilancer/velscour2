// No adapter needed. Exercise the two light-grid update paths, including a
// short-lived flash, moving the grid, cached frames and a replacement device.
import './three.mjs';
import { registerHooks } from 'node:module';
import assert from 'node:assert/strict';
const map = { 'three/webgpu': 'three.webgpu.js', 'three/tsl': 'three.tsl.js' };
registerHooks({resolve: (s,c,n) => map[s] ? { url: new URL('../../vendor/three/'+map[s],import.meta.url).href, shortCircuit:true } : n(s,c)});
const { Lights } = await import('../../src/render/lights.js');
const { Cluster } = await import('../../src/render/gpu/cluster.js');
const { WORLD } = await import('../../src/render/surface.js');

for (const tex of [1,2]) {
  const lights = new Lights(tex);
  const a = lights.add({ x:2, z:1, r:5, p: 5 });
  const b = lights.add({ x:4, z:4, r:4, p: 20 });
  lights.update(0,0,0);
  const grid = lights.tG.version, data = lights.tL.version;
  for (let i=0; i<120; i++) lights.update(1/60,0,0);
  assert.deepEqual([lights.tG.version,lights.tL.version],[grid,data]);
  a.p = 6; lights.update(0,0,0);
  assert.deepEqual([lights.tG.version,lights.tL.version],[grid,data+1]);
  a.p = 60; lights.update(0,0,0);
  assert.equal(lights.tG.version,grid+1);
  assert.equal(lights.near[0],a);
  // Rebuilding from scratch must yield the same grid and active lamp rows.
  const full = new Lights(tex);
  for (let i=0; i<100; i++) {
    if (i%10 === 0) lights.flash(i/8, 1, 2, [1,.5,0]);
    if (i===44) lights.remove(b);
    a.x += i % 3 ? .13 : 0; a.y += .02; a.soft = i%3; a.r = 4 + i%6;
    lights.update(.05,i*.1,-i*.1);
    full.all = new Set([...lights.all].map(l=>({...l})));
    full.count = undefined; full.bounds.fill(NaN); full.t = lights.t;
    full.update(0,i*.1,-i*.1);
    assert.deepEqual(lights.g,full.g);
    for(const offset of [0,lights.max*4]) {
      const end = offset + lights.near.length*4;
      assert.deepEqual(lights.d.slice(offset,end),full.d.slice(offset,end));
    }
  }
  lights.clear(); lights.update(0,0,0); assert.equal(lights.g.some(Boolean),false);
}

let writes=0, submits=0;
const device = { queue: { writeBuffer(){writes++;}, submit(){submits++;} },
  createCommandEncoder:()=>({beginComputePass:()=>({setPipeline(){},setBindGroup(){},dispatchWorkgroups(){},end(){}}),finish(){}}) };
const u = new ArrayBuffer(32), l = { x:0, y:1, z:0, r:5, soft:.2, now:4, c:[1,.5,0] };
const k = Object.assign(Object.create(Cluster.prototype), { u, dev:device, near:[l], fresh:true,
  grid:new Float32Array(u,0,4), length:new Int32Array(u,16,1), d:new Float32Array(24), previous:new Float32Array(24) });
function check(w,s) { writes=submits=0; k.run(); assert.deepEqual([writes,submits],[w,s]); }
check(2,1); check(0,0);
l.shade=.3; l.slot=1; check(1,0);
l.now=3; check(1,1);
WORLD.uGrid.value.x++; check(1,1);
k.near.length=0; check(1,1); check(0,0);
k.fresh=true; check(1,1);
k.near.push(l); check(2,1);
console.log('ok, static, flickering, moving and removed lamps on both renderers');

const { Cast } = await import('../../src/render/gpu/cast.js');
const T = await import('three');
const scene = new T.Scene(), wall = new T.Mesh(new T.BoxGeometry());
wall.castShadow = true; scene.add(wall);
const cast = Object.assign(Object.create(Cast.prototype), {st:{S:scene}, boned:0, bones:new Float32Array(16)});
const slot = { x:0, y:0, z:0, far:10, still:[wall], props:[] };
for(let i=0;i<5;i++) cast.look();
assert.ok(cast.things[0].stands);
assert.equal(cast.gone(slot),false);
wall.visible=false; assert.ok(cast.gone(slot)); cast.stand(slot);
assert.equal(slot.still.length,0);
assert.equal(cast.things[0].stands,false);
wall.visible=true; cast.look(); assert.ok(cast.changed);
cast.stand(slot); assert.deepEqual(slot.still,[wall]);
wall.visible=false; cast.look(); assert.equal(cast.things[0].stands,false);
wall.visible=true; cast.look(); assert.ok(cast.changed);
scene.remove(wall); cast.look(); assert.ok(cast.gone(slot));
let updates=0;
const rig = () => ({boneMatrices: new Float32Array(32).fill(1), update(){updates++;}});
const a=rig(), b=rig();
assert.deepEqual([cast.palette(a),cast.palette(a),cast.palette(b),cast.palette(b)], [0,0,2,2]);
assert.equal(updates,2); assert.equal(cast.bones[63],1);
console.log('ok, obsolete shadows and shared skeleton offsets');
