import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import WebSocket from 'ws';
import { launch } from './server.mjs';
import { input, address } from '../../src/lan/protocol.js';
import { seal, unseal } from '../../src/ui/vault.js';
import { Roster, restore } from '../../src/ui/roster.js';
const plain=cls=>({cls,lvl:1,xp:0,gold:0,gear:{weapon:{id:1}},ranks:{},bag:[],slots:Array(6).fill(null)});

const packet={type:'input',seq:1,epoch:11,x:1,z:1,auto:true,fire:false,aim:null,to:null,target:0,cast:1};
test('Accept only finite controls and local hosts',()=>{
  for (const host of ['8.8.8.8','172.33.4.5','192.168.1.444','192.168.1.1/example','http://user@localhost']) assert.throws(()=>address(host));
  assert.equal(address('http://192.168.7.2:8787/'),'192.168.7.2');
  for (const bad of [{x:Infinity},{z:-2},{cast:9},{target:1.2},{aim:[0,'0']},{to:[0,NaN]}]) assert.equal(input({...packet,...bad}),null);
  assert.equal(input({...packet,id:3,hp:123}).hp,undefined);
});
function socket(port) {
  const ws=new WebSocket('ws://127.0.0.1:'+port+'/party',{origin:'http://127.0.0.1:'+port});
  const messages=[];
  ws.on('message',data=>{const m=JSON.parse(data);messages.push(m);ws.emit('got',m)});
  ws.put=m=>ws.send(JSON.stringify(m));
  ws.take=async type=>{
    while (!messages.some(m=>m.type===type)) await once(ws,'got',{signal:AbortSignal.timeout(3000)});
    return messages.splice(messages.findIndex(m=>m.type===type),1)[0];
  };
  ws.seen=messages;
  return ws;
}
test('Eight seats, one authority, reconnect and end party',async t=>{
  const server=await launch({port:0,bind:'127.0.0.1',discover:false});t.after(()=>server.close());
  const dial=async(host=false,resume)=>{
    const ws=socket(server.port); await once(ws,'open'); ws.put({type:'hello',host,resume,version:1});return ws;
  };
  const host=await dial(true);assert.equal((await host.take('seat')).id,0);
  host.put({type:'world',epoch:11,area:'ruined_temple',seed:9});
  const guests=[];
  for(let i=1;i<8;i++) {
    const g=await dial();guests.push(g);
    const seat=await g.take('seat');assert.equal(seat.id,i);g.token=seat.token;
    assert.equal((await g.take('world')).seed,9);
    g.put({type:'hero',cls:'wizard',name:'Anya',lvl:999,gear:{},gold:999});
    g.put({...packet,id:0,hp:999});
    const cmd=await host.take('input');
    assert.equal(cmd.id,i);assert.equal(cmd.hp,undefined);assert.ok(Math.hypot(cmd.x,cmd.z)<=1);
  }
  const ninth=await dial();assert.equal((await once(ninth,'close'))[0],4002);
  guests[0].put({type:'frame',epoch:11}); guests[0].put(packet);
  guests[0].put({...packet,seq:2,epoch:10});
  guests[0].put({...packet,seq:3});
  assert.equal((await host.take('input')).seq,3);
  assert.equal(host.seen.some(m=>m.type==='frame'),false);
  const start=performance.now();
  for(let i=0;i<30;i++) {
    host.put({type:'frame',epoch:11,tick:i,rows:Array(16).fill([1,100,300,9,10,2,500,500,1,20])});
    for (const guest of guests) assert.equal((await guest.take('frame')).tick,i);
  }
  t.diagnostic('30 frames to 7 guests in '+Math.round(performance.now()-start)+' ms on loopback');
  const g=guests[0];g.terminate();await once(g,'close');
  const reconnect=await dial(false,g.token);
  assert.equal((await reconnect.take('seat')).id,1);
  assert.equal((await reconnect.take('world')).epoch,11);
  const wrong=await dial(false,'invalid');assert.equal((await once(wrong,'close'))[0],4001);
  const done=once(reconnect,'close');host.put({type:'leave'});assert.equal((await done)[0],4001);
});
test('Portable encrypted roster survives site deletion, rejects tampering and never overwrites an existing hero',async()=>{
  const data=new Map();
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}});
  const r=new Roster(),pw='a long test passphrase';
  r.record('wizard',{...plain('wizard'),name:'Tessa'});r.record('paladin',plain('paladin'));r.write();
  const heroes=Object.values(r.data.heroes);
  const file=await seal(heroes,pw);
  assert.ok(!(await file.text()).includes('Tessa'));
  data.clear();
  await assert.rejects(unseal(file,'wrong password'));
  const bytes=new Uint8Array(await file.arrayBuffer());bytes[50]^=1;
  await assert.rejects(unseal(new Blob([bytes]),pw));
  assert.equal(data.size,0);
  const next=new Roster();restore(next,await unseal(file,pw));
  assert.equal(new Roster().data.heroes.wizard.name,'Tessa');
  const stale=new Roster();restore(next,heroes);
  assert.equal(next.list().length,4);assert.throws(()=>restore(stale,heroes));
  assert.equal(new Roster().list().length,4);
});
