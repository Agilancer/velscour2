import test from 'node:test';
import assert from 'node:assert/strict';
import { Channel, unpack } from '../../src/lan/channel.js';
import '../tests/three.mjs';
const {valid}=await import('../../src/lan/packets.js');

const sid='abcdef0123456789abcdef01';
const make=host=>new Channel({host,relayOnly:true},'ticket',sid);
const packet=c=>unpack(c.packet(),180000);
const frame=(epoch,events=[],scenery)=>({type:'frame',epoch,events,scenery,players:[],foes:[],shots:[]});

test('skipped frames retain effects per guest without modifying the broadcast',()=>{
  const a=make(true),b=make(true);
  const send=f=>{const raw=JSON.stringify(f); a.send(raw,f); b.send(raw,f);};
  const scene={opened:[2],broken:[]};
  send(frame(1,[['cast',0,'',0,0,0]],scene));
  packet(a);
  const latest=frame(1,[['cast',1,'',1,1,0]]);
  send(latest);
  const fast=JSON.parse(packet(a).fast),slow=JSON.parse(packet(b).fast);
  assert.equal(fast.events.length,1);
  assert.equal(slow.events.length,2);
  assert.deepEqual(slow.scenery,scene);
  assert.equal(latest.events.length,1);
  send(frame(1,[],scene));send(frame(2));
  assert.equal(JSON.parse(packet(b).fast).scenery,undefined);
});

test('control updates coalesce and a repeated one-shot arrives exactly once',()=>{
  const a=make(false),b=make(true),got=[];
  b.on('data',raw=>got.push(JSON.parse(raw).seq));
  const move=(seq,cast=-1)=>a.send(JSON.stringify({type:'input',seq,cast}));
  move(1); move(2,1); move(3);
  const late=packet(a);
  move(4);
  const current=packet(a);
  b.receive(current,false); b.receive(late); b.receive(current);
  assert.deepEqual(got,[2,4]);
  assert.equal(a.rows.length,1);
  a.receive(packet(b));
  assert.equal(a.rows.length,0);
  assert.equal(unpack('bad json',100),undefined);
  assert.equal(unpack(a.packet(),8),undefined);
  b.receive({...packet(a),sid:'0123456789abcdef01234567'});
  assert.equal(b.last,current.n);
  b.receive({...packet(a),rows:[[3,'{}']]});
  assert.equal(b.open,false);
});

test('remote snapshot validation bounds the world and discards unknown visuals',()=>{
  const m=frame(1,[['cast',1,'',1,2,0],['warn',{}],null]);
  m.shots=[[1,2,3,'fire'],[],['bad',0,1,'ice']];
  assert.equal(valid(m),true);
  assert.equal(m.events.length,1);
  assert.equal(m.shots.length,1);
  assert.equal(valid({...m,events:Array(97).fill(null)}),false);
  assert.equal(valid({...m,players:[{}]}),false);
  assert.equal(valid({...m,scenery:{opened:[],broken:[-1]}}),false);
  assert.equal(valid({type:'list',players:[0,0].map(id=>({id,online:true,hero:null}))}),false);
  assert.equal(valid({type:'world',epoch:1,area:'constructor',seed:1,level:1,lvl:1,night:1}),false);
});

test('a pause is the last word: no waiting picture arrives behind it',()=>{
  const a=make(true),b=make(false),got=[];
  b.on('data',raw=>got.push(JSON.parse(raw)));
  const f=frame(1); a.send(JSON.stringify(f),f);
  a.send(JSON.stringify({type:'pause',on:true}));
  b.receive(packet(a));
  assert.deepEqual(got.map(m=>m.type),['pause']);
});
