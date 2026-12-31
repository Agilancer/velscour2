import test from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {BrowserLink} from '../../src/lan/browser.js';
import {canHost,hostSeats} from '../../src/lan/device.js';
import {newCode,formatCode,readCode,roomName} from '../../src/lan/discovery.js';

test('eight seats on a desktop, four on an iPhone or iPad, joining only elsewhere',()=>{
  let coarse=false;
  globalThis.matchMedia=q=>({matches:q.includes(coarse?'coarse':'fine')});
  const device=(platform,userAgent,maxTouchPoints=0)=>{
    Object.defineProperty(globalThis,'navigator',{configurable:true,value:{platform,userAgent,maxTouchPoints}});
    assert.equal(canHost(),hostSeats()>0);
    return hostSeats();
  };
  assert.equal(device('Win32','Windows NT 10.0'),8);
  assert.equal(device('MacIntel','Macintosh'),8);
  assert.equal(device('Linux x86_64','X11; Linux x86_64'),8);
  assert.equal(device('MacIntel','Macintosh',5),4,'an iPad with a mouse that calls itself a Mac');
  coarse=true;
  assert.equal(device('iPhone','Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) Mobile/15E148 Safari/604.1',5),4);
  assert.equal(device('iPhone','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',5),4,'an iPhone that asks for desktop sites');
  assert.equal(device('iPad','Mozilla/5.0 (iPad; CPU OS 16_6 like Mac OS X) CriOS/126.0 Mobile/15E148',5),4);
  assert.equal(device('MacIntel','Macintosh',5),4);
  assert.equal(device('Linux armv81','Mozilla/5.0 (Linux; Android 15) Mobile',5),0);
  assert.equal(device('Linux armv81','X11; Linux x86_64',5),0,'an Android tablet that asks for desktop sites');
  assert.equal(device('Win32','Mozilla/5.0 (Windows Phone 10.0; Android 6.0) like iPhone',5),0);
  assert.equal(device('Win32','Windows NT',10),0);
  assert.equal(device('Linux armv81','Macintosh; Intel Mac OS X 10_15_7',5),0,'an Android browser that calls itself a Mac');
  assert.equal(device('iPod','iPod touch; CPU iPhone OS 15_8 like Mac OS X',5),0);
});
test('party codes stay legible and accept typing with or without spaces',()=>{
  for(let i=0;i<100;i++) {
    const code=newCode();
    assert.equal(readCode(formatCode(code).toLowerCase()),code);
    assert.equal(readCode(code),code);
    assert.ok(!/[0O1I]/.test(code));
  }
  for(const text of ['192.168.0.12','1234 5678','abcd','https://example.org']) assert.equal(readCode(text),null);
});

// Paired data channels isolate the application protocol from the public signaling service.
function pair() {
  const a=new EventEmitter(),b=new EventEmitter();
  for(const [local,remote] of [[a,b],[b,a]]) {
    local.serialization='raw'; local.open=true;
    local.send=raw=>queueMicrotask(()=>remote.emit('data',raw));
    local.close=()=>{
      if (!local.open) return;
      local.open=remote.open=false;
      local.emit('close'); remote.emit('close');
    };
  }
  return [a,b];
}
test('browser host plays, guests wait, game starts, controls are checked, seat resumes',async t=>{
  const host=new BrowserLink(true),links=[];
  host.id=0; host.code=newCode(); host.seats.set(0,{id:0,hero:null});
  const guest=async()=>{
    const g=new BrowserLink(false); links.push(g);
    g.target=roomName(host.code);
    g.main={connect(name){
      assert.equal(name,roomName(host.code));
      const [a,b]=pair(); host.accept(a); queueMicrotask(()=>b.emit('open')); return b;
    }};
    await g.dial(); return g;
  };
  t.after(()=>{host.close(); for(const g of links)g.close()});
  for(let i=1;i<=7;i++) {
    const g=await guest();
    assert.equal(g.id,i);
    g.send({type:'hero',name:'Guest '+i,cls:'wizard',gear:{},hp:999});
  }
  await assert.rejects(guest(),/full/);
  assert.equal(host.players.length,8);
  assert.equal(host.players[1].hero.hp,undefined);
  assert.equal(links[0].world,undefined);
  host.send({type:'hero',cls:'paladin',name:'Leader'});
  host.send({type:'world',area:'ruined_temple',seed:23,epoch:1});
  await new Promise(ok=>setImmediate(ok));
  assert.equal(links[0].players[0].hero.name,'Leader');
  assert.equal(links[6].world.seed,23);
  const controls=[];
  host.receive=m=>{if(m.type==='input')controls.push(m)};
  const g=links[0], packet={type:'input',seq:1,epoch:1,id:2,auto:false,fire:true,x:1,z:1,target:0,aim:null,to:null,cast:-1};
  g.send(packet);g.send(packet);g.send({...packet,seq:2,epoch:2});
  g.send({type:'world',seed:456,epoch:2});
  await new Promise(ok=>setImmediate(ok));
  assert.equal(controls.length,1);assert.equal(controls[0].id,1);
  assert.equal(host.world.seed,23);
  g.retry=()=>{};g.channel.close();
  assert.equal(host.players[1].online,false);
  await g.dial();
  assert.equal(g.id,1);assert.equal(host.players[1].online,true);
  host.close();await new Promise(ok=>setImmediate(ok));
  assert.ok(links.slice(0,7).every(p=>p.done));
});

test('a phone seats three guests, says so, and keeps a seat for whoever drops out',async t=>{
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{platform:'iPhone',userAgent:'iPhone',maxTouchPoints:5}});
  const host=new BrowserLink(true),links=[];
  host.id=0; host.code=newCode(); host.seats.set(0,{id:0,hero:null});
  const guest=async()=>{
    const g=new BrowserLink(false); links.push(g); g.target=roomName(host.code);
    g.main={connect(){ const [a,b]=pair(); host.accept(a); queueMicrotask(()=>b.emit('open')); return b; }};
    await g.dial(); return g;
  };
  t.after(()=>{host.close(); for(const g of links)g.close()});
  assert.equal(host.cap,4);
  for (let i=1;i<=3;i++) { const g=await guest(); assert.equal(g.id,i); assert.equal(g.cap,4); }
  await assert.rejects(guest(),/full/);
  links[1].retry=()=>{}; links[1].channel.close();
  await assert.rejects(guest(),/full/);
  await links[1].dial(); assert.equal(links[1].id,2);
  links[2].send({type:'leave'}); await new Promise(ok=>setImmediate(ok));
  assert.equal((await guest()).id,3);
  assert.equal(host.players.length,4);
});

test('automatic matching works with a hidden private address and is optional',async()=>{
  const {nearby}=await import('../../src/lan/discovery.js');
  let gateway='192.0.2.3',closed=0;
  globalThis.RTCPeerConnection=class {
    createDataChannel(){}
    createOffer(){return {}}
    setLocalDescription(){
      this.onicecandidate({candidate:{type:'host',address:'private.local'}});
      if (gateway) this.onicecandidate({candidate:{type:'srflx',address:gateway}});
      this.onicecandidate({candidate:null});
    }
    close(){closed++}
  };
  const a=await nearby();
  assert.equal(a.local,undefined);assert.equal((await nearby()).alias,a.alias);
  assert.ok(!a.alias.includes(gateway));
  gateway='192.0.2.4';assert.notEqual((await nearby()).alias,a.alias);
  gateway=null;assert.equal(await nearby(),null);assert.equal(closed,4);
  delete globalThis.RTCPeerConnection;
});
