// A real game in a touch viewport with the PHP service and captured test mail.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
  const {fixture}=await import('../online/fixture.mjs');
  const {launch}=await import('../lan/server.mjs');
  const site=await fixture(), server=await launch({bind:'127.0.0.1',port:0,discover:false});
  const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try {
    const p=await browser.newPage({viewport:{width:390,height:740},hasTouch:true,isMobile:true});
    p.setDefaultTimeout(180000);
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,220));});
    await p.addInitScript(()=>{
      const raf=requestAnimationFrame;
      window.requestAnimationFrame=f=>['tick','turn'].includes(f.name)?0:raf(f);
    });
    await p.route('https://velscour.com/multiplayer/index.php',async route=>{
      const r=route.request();
      const reply=await site.request(r.postData());
      if(reply.status>=400) console.log(JSON.parse(r.postData()).action,reply.status);
      await route.fulfill({status:reply.status,body:await reply.text(),headers:{
        'Content-Type':'application/json','Access-Control-Allow-Origin':'http://127.0.0.1:'+server.port}});
    });
    await p.goto('http://127.0.0.1:'+server.port+'/?q=low');
    const until=f=>p.waitForFunction(f,null,{polling:150});
    await until(()=>window.READY);
    await p.evaluate(async()=>{
      const {plain}=await import('./src/game/outfitting.js');
      APP.roster.record('wizard',{...plain('wizard'),name:'Offline',at:'herrington_hollow'});
      APP.roster.write();
    });
    const email='solo@example.invalid';
    await p.tap('[data-mode=online]');
    await p.fill('dialog .email',email);await p.tap('dialog .submit');
    await p.waitForSelector('dialog .otp');
    await p.fill('dialog .otp',site.pin(email));await p.tap('dialog .submit');
    await p.tap('dialog .backups');
    const pass='test backup only';
    await p.fill('dialog input[aria-label="Backup passphrase"]',pass);
    await p.fill('dialog input[aria-label="Repeat passphrase"]',pass);
    await p.tap('dialog button.save');
    await p.getByText('Backup stored on your account.').waitFor();
    await p.fill('dialog input[aria-label="Backup passphrase"]',pass);
    await p.tap('dialog button.restore');
    await p.getByText(/Restored 1 offline/).waitFor();
    await p.tap('dialog[aria-label="Offline backup"] .cancel');
    assert.equal(await p.evaluate(()=>APP.roster.list().length),2);
    console.log('Encrypted offline backup restored into offline roster only');
    await p.tap('.solo');
    const ready=()=>until(()=>APP.inHall && !APP.pick && APP.gallery?.id && !APP.going);
    await ready();
    assert.equal(await p.evaluate(()=>APP.roster.list().length),0);
    await p.evaluate(()=>APP.begin('Online'));
    await until(()=>APP.played && APP.G.live && !APP.entering);
    console.log('Solo entered');
    await p.evaluate(async()=>{
      APP.G.hero.save.gold=73;APP.keep();await APP.roster.flush();
      await APP.hall('load');
    });
    await ready();
    await p.evaluate(()=>APP.backToTitle());
    await p.waitForSelector('#boot.ready');
    assert.deepEqual(await p.evaluate(()=>APP.roster.list().map(id=>APP.roster.data.heroes[id].name)),['Offline','Offline']);
    await p.tap('[data-mode=online]');await p.tap('dialog .solo');await ready();
    assert.deepEqual(await p.evaluate(()=>APP.roster.list().map(id=>[APP.roster.data.heroes[id].name,APP.roster.data.heroes[id].gold])),[['Online',73]]);
    console.log('Solo reload retained progress and kept local heroes separate');
    assert.deepEqual(errors,[]);
  } finally {await browser.close();site.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});
