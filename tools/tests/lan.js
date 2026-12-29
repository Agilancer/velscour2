// Run after npm ci in tools/lan. Use the game's normal Playwright install.
// The desktop opens the real title and hall, then seven independent connections take the other seats.
const { chromium } = require('playwright'), assert = require('node:assert/strict');
(async()=>{
  const { launch }=await import('../lan/server.mjs');
  const server=await launch({bind:'127.0.0.1',discover:false});
  const b=await chromium.launch({executablePath:process.env.CHROME || undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const errors=[];
  try {
    const p=await b.newPage({viewport:{width:640,height:360}});
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
    p.on('console',m=>{ if (['error','warning'].includes(m.type())) console.log(m.text().slice(0,200)); });
    p.setDefaultTimeout(240000);
    // Run a controlled clock, independent of how long a software-rendered frame takes.
    await p.addInitScript(()=>{
      const raf=window.requestAnimationFrame;
      window.requestAnimationFrame=f=>['tick','turn'].includes(f.name)?0:raf(f);
    });
    await p.goto('http://127.0.0.1:8787/?q=low&seed=31&area=ruined_temple');
    const wait=async f=>p.waitForFunction(f,null,{polling:120});
    await wait(()=>window.READY || window.FAILED);
    await p.evaluate(()=>{
      if (window.FAILED) throw Error(window.FAILED);
      document.querySelector('[data-mode=lan]').click();
      document.querySelector('dialog .host').click();
    });
    await wait(()=>!document.querySelector('.connected').hidden);
    await p.click('dialog .v2choose');
    await wait(()=>APP.inHall && !APP.pick && APP.gallery?.id && !APP.going);
    await p.evaluate(()=>APP.begin('Warden'));
    await wait(()=>APP.played && APP.G.live);
    console.log('Host is playing');
    await p.evaluate(async()=>{
      APP.G.hero.save.auto=false;
      const {Link}=await import('./src/lan/link.js');
      window.seats=[];
      for (const cls of ['wizard','ranger','monk','barbarian','necromancer','dragoon','bard']) {
        const peer=new Link(false); await peer.find('127.0.0.1'); seats.push(peer);
        peer.send({type:'hero',name:cls,cls});
      }
    });
    await wait(()=>APP.party.others().length===7);
    console.log('All seven heroes loaded');
    const result=await p.evaluate(async()=>{
      const {G,party}=APP, leader=G.hero;
      for (let step=0;step<30;step++) {
        if (step===0) {
          const kind=G.folk.find(k=>G.wardrobe.has(k) && k!==G.place.guardian);
          for (let i=0;i<6;i++) G.spawn(kind,leader.x+i*.35,leader.z+2,1,{asleep:false});
        }
        for (const peer of seats) peer.send({type:'input',seq:step+1,epoch:party.epoch,x:0,z:0,fire:false,auto:true,aim:null,to:null,target:0,cast:step===1?0:-1});
        await new Promise(ok=>setTimeout(ok,30));
        for (let i=0;i<3;i++) { G.update(1/30); party.frame(1/30); APP.stage.age(1/30); }
      }
      APP.hud.frame(.03);
      const poses=party.others().map(h=>[h.x,h.z,h.hp,h.mp]);
      const kills=leader.save.kills;
      party.down(party.others()[0]); const down=party.others()[0].dead;
      for (let i=0;i<100;i++) G.work(.05);
      return {poses,kills,down,revived:!party.others()[0].dead,count:party.others().length, errors:window.FAILED};
    });
    console.log(result);
    assert.equal(result.count,7);
    assert.ok(result.poses.flat().every(Number.isFinite));
    assert.ok(result.kills>0 && result.down && result.revived && !result.errors);
    assert.deepEqual(errors,[]);
    console.log('Eight-player combat passed');
    const names=await p.evaluate(async()=>{
      const {seal,unseal}=await import('./src/ui/vault.js');
      APP.keep();
      const saves=Object.values(APP.roster.data.heroes);
      const key='test passphrase';
      const bytes=await seal(saves,key);
      return (await unseal(bytes,key)).map(h=>h.name);
    });
    assert.ok(names.includes('Warden'));
    console.log('Live character backup passed');
  } finally { await b.close(); server.close(); }
})().catch(e=>{console.error(e);process.exit(1)});
