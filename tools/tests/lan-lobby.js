// Playwright end-to-end check. Use the offline transport to keep character selection,
// early joins and simultaneous entry independent of any external signaling service.
const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
  const {launch}=await import('../lan/server.mjs');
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
      await p.goto('http://127.0.0.1:8787/?q=low&area=ruined_temple&seed=23');
      await p.waitForFunction(()=>window.READY||window.FAILED,null,{polling:160});
      assert.ok(!await p.evaluate(()=>window.FAILED));
      await p.click('[data-mode=lan]');
      assert.equal(await p.locator('dialog .host').count(),mobile?0:1);
      assert.equal(await p.locator('dialog code, dialog details').count(),0);
      return p;
    }
    const [host,phone]=await Promise.all([title(false),title(true)]);
    const gallery=p=>p.waitForFunction(()=>APP.inHall && !APP.pick && APP.gallery?.id && !APP.going,null,{polling:160});
    await host.getByText('Host a game',{exact:true}).click();
    await gallery(host);
    console.log('Desktop went straight to character selection');
    await phone.fill('dialog input','127.0.0.1');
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
    assert.deepEqual(errors,[]);
    console.log('Both players entered the same world with their own heroes');
  } finally {await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
