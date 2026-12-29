// Lightweight browser coverage for account setup, cookies and password forms.
// Use local PHP with synthetic mail. No requests go to the production service.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
  const {fixture}=await import('../online/fixture.mjs');
  const {register}=await import('../online/browser.mjs');
  const {launch}=await import('../lan/server.mjs');
  const site=await fixture(),server=await launch({port:0,discover:false,bind:'127.0.0.1'});
  const game='http://127.0.0.1:'+server.port;
  const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
  try {
    for(const [width,height] of [[390,844],[844,390],[1280,720]]) {
      const mobile=width<1000,errors=[],actions=[];
      const p=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
      const username='Player'+width,email=username+'@example.invalid',password=crypto.randomUUID();
      let block=false;
      p.setDefaultTimeout(40000);
      p.on('pageerror',e=>errors.push(e.message));
      await p.route('**/*',async route=>{
        const req=route.request();
        if(req.url().startsWith(game+'/')) return route.continue();
        if(req.url()!=='https://velscour.com/multiplayer/index.php') return route.abort();
        const body=req.postData();
        actions.push(JSON.parse(body).action);
        const r=await fetch(site.url,{method:'POST',body,headers:{
          Origin:'https://agilancer.github.io',Cookie:(await req.allHeaders()).cookie||''}});
        const cookie=r.headers.get('set-cookie');
        await route.fulfill({status:r.status,body:await r.text(),headers:{
          'Content-Type':'application/json','Access-Control-Allow-Origin':game,'Access-Control-Allow-Credentials':'true',
          ...(!block && cookie?{'Set-Cookie':cookie}:{})}});
      });
      await p.route('**/src/main.js',r=>r.fulfill({contentType:'text/javascript',body:`
        import {lobby,invitation} from './lan/menu.js';
        import {Roster} from './ui/roster.js';
        const boot=document.getElementById('boot');
        boot.hidden=true;
        lobby({roster:new Roster()},()=>{},false,invitation()?.code,true);
      `}));
      let visit=0;
      const open=()=>p.goto(game+'/?visit='+(++visit)+'#online=JKLM2345');
      const login=async(remember=false)=>{
        await p.fill('.username',username);
        await p.fill('.password',password);
        if(remember) await p.check('.remember');
        await p.press('.password','Enter');
        await p.waitForSelector('.solo');
      };
      const snapshot=async stage=>{
        if(process.env.LOGIN_SHOTS) await p.screenshot({path:process.env.LOGIN_SHOTS+'/'+width+'-'+stage+'.jpg'});
      };
      await open();
      await p.waitForSelector('.username');
      await snapshot('login');
      assert.equal(await p.getAttribute('.username','autocomplete'),'username');
      assert.equal(await p.getAttribute('.password','autocomplete'),'current-password');
      assert.equal(await p.isChecked('.remember'),false);
      assert.ok(await p.evaluate(()=>{const d=document.querySelector('dialog');return d.scrollWidth<=d.clientWidth;}));
      await register(p,site,email,password,true);
      assert.equal(await p.inputValue('.code'),'JKLM 2345');
      assert.equal(await p.locator('.host').count(),mobile?0:1);
      const storage=await p.evaluate(()=>JSON.stringify(localStorage));
      assert.ok(!storage.includes(password) && !storage.includes(email));
      assert.ok(storage.includes('velscour2.device'),'remember cookie unavailable');
      assert.equal((await p.context().cookies()).find(c=>c.name==='__Host-v2remember')?.httpOnly,true);
      await open();
      await p.waitForSelector('.solo');
      assert.equal(actions.filter(a=>a==='request').length,1);
      assert.equal(actions.filter(a=>a==='resume').length,2);
      await p.click('.logout');
      await p.waitForSelector('dialog',{state:'detached'});
      await open();
      await login();
      await open();
      await p.waitForSelector('.username');
      block=true;
      await login(true);
      assert.ok((await p.innerText('dialog [role=status]')).includes('couldn’t remember'));
      await open();
      await p.click('.recover');
      await p.fill('.email',email);
      await p.click('.submit');
      await p.waitForSelector('.otp');
      await p.fill('.otp',site.pin(email));
      await p.click('.submit');
      await p.waitForSelector('#v2-reset');
      assert.equal(await p.inputValue('.username'),username);
      assert.equal(await p.getAttribute('.password','autocomplete'),'new-password');
      assert.equal(await p.isEditable('.username'),false);
      await snapshot('recovery');
      const replacement=crypto.randomUUID();
      await p.fill('.password',replacement);
      await p.fill('.confirm','different');
      await p.click('.submit');
      await p.getByText('The passwords differ.',{exact:false}).waitFor();
      await p.fill('.confirm',replacement);
      await p.click('.submit');
      await p.waitForSelector('.solo');
      assert.equal(actions.filter(a=>a==='request').length,2);
      assert.deepEqual(errors,[]);
      console.log(width,height,'signup, remembered login, logout, password sign-in, blocked cookies and reset passed');
      await p.close();
    }
  } finally {await browser.close();server.close();site.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
