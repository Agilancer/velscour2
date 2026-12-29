// Reproducible relay example for docs/online/TESTING.md. No real mail or game server.
import test from 'node:test';
import assert from 'node:assert/strict';
import {setTimeout as sleep} from 'node:timers/promises';
import {fixture} from './fixture.mjs';

async function until(check,label) {
  const end=performance.now()+18000;
  while (!check()) {
    if (performance.now()>end) assert.fail(label);
    await sleep(50);
  }
}

test('eight online seats over the local PHP relay, resume and host controls',async t=>{
  const site=await fixture();
  const fetchLocal=globalThis.fetch.bind(globalThis);
  t.mock.method(globalThis,'fetch',(_url,options)=>fetchLocal(site.url,{
    ...options,headers:{Origin:'https://agilancer.github.io'}
  }));
  const original=Object.getOwnPropertyDescriptor(globalThis,'matchMedia');
  globalThis.matchMedia=query=>({matches:query.includes('fine')});
  const links=[];
  t.after(async()=>{
    for (const link of links) link.close();
    if (original) Object.defineProperty(globalThis,'matchMedia',original);
    else delete globalThis.matchMedia;
    await sleep(150);
    site.close();
  });

  // These links share a test login. Account isolation is checked in account.test.mjs.
  const {api}=await import('../../src/lan/service.js');
  const {OnlineLink,rooms}=await import('../../src/lan/online.js');
  const email='relay@example.invalid';
  const {challenge}=await api('request',{email});
  await api('verify',{challenge,pin:site.pin(email)});
  const host=new OnlineLink(true),guests=Array.from({length:7},()=>new OnlineLink(false));
  links.push(host,...guests);
  const password=crypto.randomUUID();
  await host.find(null,{password,relayOnly:true});
  host.send({type:'hero',cls:'paladin',name:'Leader'});
  assert.equal((await rooms()).length,0);
  await assert.rejects(api('join',{code:host.code}),e=>e.status===403);
  await Promise.all(guests.map(async (guest,i)=>{
    await guest.find(host.code,{password,relayOnly:true});
    guest.send({type:'hero',cls:'wizard',name:'Guest'+i});
  }));
  await until(()=>links.every(l=>l.players.length===8 && l.players.every(p=>p.hero)),'missing seats');
  // Wait for the directory to acknowledge the latest size before checking admission.
  host.listed=true;
  await until(()=>!host.polling,'host poll still active');
  await host.sync();
  await assert.rejects(api('join',{code:host.code,password}),e=>e.status===409);

  host.send({type:'world',epoch:1,level:1,lvl:1,night:1,area:'ruined_temple',seed:53});
  await until(()=>guests.every(g=>g.world?.seed===53),'missing world');
  const commands=[],frames=new Set();
  host.receive=m=>{if (m.type==='input') commands.push(m);};
  for (const g of guests) {
    g.receive=m=>{if (m.type==='frame') frames.add(g.id);};
    const move={type:'input',seq:1,epoch:1,cast:0,auto:true,fire:false,x:1,z:1,target:0,aim:null,to:null};
    g.send(move);
    g.send(move);
    g.send({...move,seq:2,epoch:2});
  }
  await until(()=>commands.length>=7,'missing controls');
  host.send({type:'frame',epoch:1,players:[],events:[],shots:[],foes:[]});
  await until(()=>frames.size===7,'missing snapshots');
  assert.equal(commands.length,7);
  assert.equal(new Set(commands.map(m=>m.id)).size,7);
  assert.ok(commands.every(m=>m.id>0 && Math.hypot(m.x,m.z)<=1));

  const guest=guests[0],seat=guest.id,old=guest.channel;
  old.close();
  await until(()=>guest.lost===0 && guest.channel!==old && guest.channel.open,'failed to resume');
  assert.equal(guest.id,seat);
  host.kick(seat);
  await until(()=>guest.done,'guest still connected');
  assert.equal(host.locked,true);
  assert.equal(host.seats.size,7);
  host.close();
  await until(()=>guests.every(g=>g.done),'party failed to close');
});
