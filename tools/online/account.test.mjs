import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from './fixture.mjs';
import '../tests/three.mjs';
const {plain}=await import('../../src/game/outfitting.js');
const {ORDER}=await import('../../src/data/classes.js');

test('account verification, leases, online starter kits and isolated offline backups',async t=>{
  const site=await fixture();t.after(site.close);
  const api=async(action,data={},status=200)=>{
    const response=await site.request(JSON.stringify({action,...data})), out=await response.json();
    assert.equal(response.status,status,action+' '+out.error);return out;
  };
  const login=async email=>{
    const {challenge}=await api('request',{email});
    const pin=site.pin(email);
    await api('verify',{challenge,pin:pin==='10000000'?'10000001':'10000000'},403);
    const {session}=await api('verify',{challenge,pin});
    await api('verify',{challenge,pin},403);
    return session;
  };
  await api('create',{code:'ABCD2345'},401);
  const session=await login('player@example.invalid'),other=await login('guest@example.invalid');
  let revision=0;
  let slot,hero;
  for (const cls of ORDER) {
    ({slot,revision}=await api('start',{session,cls,name:'Marta',revision,hero:{lvl:99}}));
    const roster=await api('roster',{session});
    hero=roster.heroes[slot];
    const expected=plain(cls);
    assert.deepEqual(hero,{...expected,name:'Marta',savedAt:hero.savedAt,at:'herrington_hollow'});
  }
  assert.deepEqual((await api('roster',{session:other})).heroes,{});
  await api('start',{session:other,revision:0,slot},404);
  const second=await login('player@example.invalid');
  await api('start',{session:second,revision,slot},409);
  await api('release',{session:second});
  await api('start',{session:second,revision,slot},409);
  const save={session,slot,revision,hero};
  await api('save',{...save,hero:{...hero,lvl:99}},422);
  await api('save',{...save,hero:{...hero,cls:'wizard'}},422);
  const next=await api('save',save);assert.equal(next.revision,revision+1);
  assert.deepEqual(await api('save',save),next);
  await api('save',{...save,hero:{...hero,gold:10}},409);
  const file=Buffer.concat([Buffer.from('V2B1'),Buffer.alloc(64)]).toString('base64');
  await api('backup',{session,file,backed:0});
  await api('backup',{session,file,backed:0},409);
  await api('download',{session:other},404);
  assert.equal((await api('download',{session})).file,file);
  assert.equal((await api('roster',{session})).revision,next.revision);
  const code='QRSW2345';
  const {owner}=await api('create',{session,code,listed:true,password:'party'});
  assert.equal((await api('list')).rooms[0].secured,1);
  await api('join',{session:other,code,password:'invalid'},403);
  const guest=await api('join',{session:other,code,password:'party'});
  await api('pipe',{...guest,code,proof:'invalid',data:'up'},403);
  await api('pipe',{...guest,code,data:'up'});
  const sync={code,owner,size:2,pipes:[{id:guest.id,data:'down'}]};
  assert.equal((await api('sync',sync)).pipes[0].data,'up');
  assert.equal((await api('pipe',{...guest,code,data:'up'})).data,'down');
  await api('close',{owner,code});
  await api('pipe',{...guest,code,data:'up'},404);
  await api('release',{session});
  await api('start',{session:second,revision,slot},409);
  await api('start',{session:second,revision:next.revision,slot});
  await api('save',{...save,revision:next.revision},409);
  await api('logout',{session});
  await api('roster',{session},401);
});
