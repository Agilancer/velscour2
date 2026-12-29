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

const { LampBatch } = await import('../../src/render/stage.js');
const batch = new LampBatch(), trace = [];
const fakeDevice = id => ({
  createCommandEncoder() {
    trace.push('start'+id);
    return { finish() { trace.push('end'); return id; } };
  },
  queue: { submit([id]) { trace.push('submit'+id); } },
});
const lightGrid = { dev:fakeDevice(1), run(b) { b.commands(); trace.push('lights'); } };
const shadow = { slots:[{fresh:false},{fresh:false}], run(dt,b) { assert.equal(dt, .1); b.commands(); trace.push('shadows'); } };
batch.run(shadow,lightGrid,.1);
assert.deepEqual(trace.splice(0), ['start1','shadows','lights','end','submit1']);
const idle = { dev:lightGrid.dev, run() {} };
batch.run(null,idle,.1); assert.deepEqual(trace,[]);
batch.run(shadow,idle,.1); assert.deepEqual(trace.splice(0),['start1','shadows','end','submit1']);
const interrupted = { ...idle, run(){ throw Error('interrupted'); } };
assert.throws(() => batch.run(shadow,interrupted,.1),/interrupted/);
assert.ok(interrupted.fresh && shadow.slots.every(s=>s.fresh));
assert.deepEqual(trace.splice(0),['start1','shadows']);
// The same lamp inputs must re-submit the grid if the previous encode failed.
const start = device.createCommandEncoder;
k.fresh = true;
device.createCommandEncoder = () => ({beginComputePass(){ throw Error('interrupted'); }});
assert.throws(() => batch.run(null,k,.1),/interrupted/);
assert.equal(k.fresh,true);
device.createCommandEncoder = start;
writes=submits=0;
batch.run(null,k,.1);
assert.deepEqual([writes,submits,k.fresh],[2,1,false]);
batch.run(null,k,.1);
assert.equal(submits,1);
lightGrid.dev = fakeDevice(2);
batch.run(null,lightGrid,.1); assert.deepEqual(trace,['start2','lights','end','submit2']);
console.log('ok, shared light and shadow submissions, idle, interrupted and replacement devices');

const { Sight } = await import('../../src/render/sight.js');
const { Post } = await import('../../src/render/post.js');
const camera = new T.PerspectiveCamera(60,390/844,.1,100);
const sight = new Sight(), stage = { C:camera, sight };
const rows = () => Array.from({length:14}, () => new T.Vector4());
const fog = Object.assign(Object.create(Post.prototype), { stage, L:rows(), C:rows(), mFog:{uniforms:{uN:{}}} });
const lamp = (x,z,slot) => ({ x, y:0, z, slot, c:[1,.5,.1], now:5, r:2 });
const off = Array.from({ length:14 }, (_,i) => lamp(9+i,-10,0));
const edge = lamp(3,-10,1), visible = lamp(0,-10,2);
const near = [...off, { ...visible, halo:0 }, lamp(0,10,0), edge, visible];
sight.look(camera,new T.Vector3(0,1,0));
assert.deepEqual(fog.halos(camera,near,0),[edge,visible]); // The centre of edge lies outside the portrait frustum.
assert.equal(fog.mFog.uniforms.uN.value,2); assert.equal(fog.L[0].x,3);
camera.aspect=844/390; camera.updateProjectionMatrix(); sight.look(camera,new T.Vector3(0,1,0));
assert.equal(fog.halos(camera,near,0)[0],off[0]);
fog.deep = {S:{steps:10}};
assert.deepEqual(fog.halos(camera,near,0),off);
assert.equal(fog.halos(camera,[],0).length,0);
console.log('ok, portrait light budget, grazing halos, rotation and offscreen reflections');
