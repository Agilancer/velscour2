// Playwright end-to-end check. Use the offline transport to keep character selection,
// early joins and simultaneous entry independent of any external signaling service.
const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
  const {launch}=await import('../lan/server.mjs');
  const online=process.argv.includes('--online');
  const site=online && await (await import('../online/fixture.mjs')).fixture();
  const server=await launch({bind:'127.0.0.1',discover:false});
  const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const errors=[];
  try {
    async function title(mobile) {
      const p=await browser.newPage({viewport:mobile?{width:390,height:700}:{width:920,height:540},isMobile:mobile,hasTouch:mobile});
      p.setDefaultTimeout(240000);
      p.on('pageerror',e=>{errors.push(e.message); console.log(e.stack?.slice(0,340));});
      await p.addInitScript(()=>{
        const raf=window.requestAnimationFrame;
        window.requestAnimationFrame=f=>['tick','turn'].includes(f.name)?0:raf(f);
      });
      if (online) await p.route('https://velscour.com/multiplayer/index.php',async route=>{
        const r=route.request();
        const reply=await site.request(r.postData());
        if (reply.status>=400) console.log('API',JSON.parse(r.postData()).action,reply.status,(await reply.clone().json()).error);
        await route.fulfill({status:reply.status,body:await reply.text(),headers:{
          'Content-Type':'application/json','Access-Control-Allow-Origin':'http://127.0.0.1:8787'
        }});
      });
      await p.goto('http://127.0.0.1:8787/?q=low&area=ruined_temple&seed=23');
      await p.waitForFunction(()=>window.READY||window.FAILED,null,{polling:160});
      assert.ok(!await p.evaluate(()=>window.FAILED));
      await p.click(online?'[data-mode=online]':'[data-mode=lan]');
      if (online) {
        const email=(mobile?'guest':'host')+'@example.invalid';
        await p.fill('dialog .email',email);
        await p.click('dialog .submit');
        await p.waitForSelector('dialog .otp');
        await p.fill('dialog .otp',site.pin(email));
        await p.click('dialog .submit');
        await p.waitForSelector('dialog .solo');
        console.log(mobile?'Guest signed in':'Host signed in');
      }
      assert.equal(await p.locator('dialog .host').count(),mobile?0:1);
      assert.equal(await p.locator('dialog code, dialog details').count(),0);
      return p;
    }
    const [host,phone]=await Promise.all([title(false),title(true)]);
    const gallery=p=>p.waitForFunction(()=>APP.inHall && !APP.pick && APP.gallery?.id && !APP.going,null,{polling:160});
    if (online) {
      await host.check('dialog .relay');
      await host.fill('dialog .pin','test party');
      await host.check('dialog .listed');
    }
    await host.getByText('Host a game',{exact:true}).click();
    await gallery(host);
    console.log('Desktop went straight to character selection');
    if (online) {
      await phone.tap('dialog .v2refresh');
      await phone.tap('dialog .rooms button');
      assert.equal((await phone.inputValue('dialog .code')).replace(' ',''),await host.evaluate(()=>APP.party.link.code));
      await phone.fill('dialog .pin','bad guess');
      await phone.tap('dialog .join');
      await phone.getByText('Incorrect party password.').waitFor();
      await phone.fill('dialog .pin','test party');
    } else await phone.fill('dialog input','127.0.0.1');
    await phone.tap('dialog .join');
    await gallery(phone);
    await phone.evaluate(()=>APP.begin('Guest'));
    await phone.waitForSelector('dialog[aria-label="Waiting for the host"]');
    assert.equal(await phone.evaluate(()=>!!APP.played),false);
    await host.waitForFunction(()=>APP.party.link.players[1]?.hero?.name==='Guest');
    console.log('Guest queued while host chooses a character');
    await host.evaluate(()=>APP.begin('Leader'));
    for (const page of [host,phone]) {
      await page.waitForFunction(()=>APP.played && APP.G.live && APP.party.others().length===1,null,{polling:160});
      assert.equal(await page.locator('dialog[open]').count(),0);
    }
    assert.deepEqual(await host.evaluate(()=>[APP.G.hero.save.name,APP.party.others()[0].save.name]),['Leader','Guest']);
    assert.deepEqual(await phone.evaluate(()=>[APP.G.hero.save.name,APP.party.others()[0].save.name]),['Guest','Leader']);
    assert.equal(await host.evaluate(()=>APP.G.seed),await phone.evaluate(()=>APP.G.seed));
    if (online) {
      for (const page of [host,phone]) {
        await page.evaluate(()=>APP.roster.flush());
        const names=await page.evaluate(async()=>{
          const {api}=await import('./src/lan/service.js');
          const r=await api('roster');
          const local=JSON.parse(localStorage.getItem('velscour2.1')||'{}');
          return [Object.values(r.heroes).map(h=>h.name),Object.keys(local.heroes||{}).length];
        });
        assert.deepEqual(names,[[page===host?'Leader':'Guest'],0]);
      }
      console.log('Online saves confirmed. Both local rosters remain empty.');
      await host.evaluate(()=>{APP.G.update(.05); APP.party.frame(.05);});
      await phone.waitForFunction(()=>APP.party.mirror.frame?.players.length===2,null,{timeout:10000});
      await phone.evaluate(()=>{APP.G.input.mx=1; APP.party.mirror.controls();});
      await host.waitForFunction(()=>APP.party.peers.get(1)?.h?.controls.mx===1,null,{timeout:10000});
      await host.click('.partyBadge');
      await host.click('.v2kick');
      await phone.waitForFunction(()=>APP.party.link.done,null,{timeout:10000});
      assert.equal(await host.evaluate(()=>APP.party.link.locked),true);
      console.log('Online frames, guest controls and host removal passed');
    }
    if (online) await host.evaluate(()=>APP.roster.finish());
    assert.deepEqual(errors,[]);
    console.log('Both players entered the same world with their own heroes');
  } finally {await browser.close();server.close();if (online) site.close()}
})().catch(e=>{console.error(e);process.exit(1)});
