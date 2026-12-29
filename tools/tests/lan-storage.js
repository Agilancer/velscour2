// Mobile file picker round trip on the actual helper origin. No renderer is needed for these dialogs.
const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const {launch}=await import('../lan/server.mjs');
  const server=await launch({bind:'127.0.0.1',port:0,discover:false});
  const browser=await chromium.launch({executablePath:process.env.CHROME || undefined});
  try {
    const p=await browser.newPage({viewport:{width:390,height:710},hasTouch:true,isMobile:true,acceptDownloads:true});
    p.setDefaultTimeout(45000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('**/src/main.js',r=>r.fulfill({contentType:'text/javascript',body:`
      import {front} from './ui/front.js';
      import {Roster} from './ui/roster.js';
      const app=window.APP={opts:{},audio:{start(){},music(){},play(){}},roster:new Roster()};
      front(app,document.querySelector('#boot'),true,false)();
    `}));
    await p.route('**/src/ui/title.js',r=>r.fulfill({contentType:'text/javascript',body:'export class Title {constructor(){throw Error()}}'}));
    const url='http://127.0.0.1:'+server.port+'/';
    await p.goto(url);
    const storage='[data-mode=vault]', pass='example backup for test';
    await p.tap(storage);
    await p.tap('dialog .allow');
    await p.waitForSelector('dialog',{state:'detached'});
    assert.equal(await p.evaluate(async()=>!!(await navigator.serviceWorker.ready)),true);
    await p.evaluate(async()=>{
      const {newSave}=await import('./src/game/hero.js');
      const s=newSave('wizard'); s.name='Mira';
      APP.roster.record(s.cls,s); APP.roster.write();
    });
    await p.tap(storage);
    await p.tap('dialog .deny');
    await p.waitForFunction(()=>document.querySelector('dialog [role=status]').textContent.includes('is off'));
    assert.equal(await p.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration())),false);
    await p.fill('[aria-label="Backup passphrase"]',pass);
    await p.fill('[aria-label="Repeat passphrase"]',pass);
    const download=p.waitForEvent('download');
    await p.tap('dialog .save');
    const file=await download;
    assert.match(file.suggestedFilename(),/\.v2save$/);
    await p.evaluate(()=>localStorage.clear());
    await p.reload();
    await p.tap(storage);
    await p.getByText('Character backups',{exact:true}).tap();
    assert.equal(await p.evaluate(()=>APP.roster.list().length),0);
    await p.fill('[aria-label="Backup passphrase"]',pass);
    await p.setInputFiles('[type=file]',await file.path());
    await p.tap('dialog .restore');
    await p.waitForFunction(()=>APP.roster.list().length===1);
    assert.equal(await p.evaluate(()=>APP.roster.data.heroes.wizard.name),'Mira');
    assert.deepEqual(errors,[]);
    console.log('Storage consent, opt-out, encrypted download, site reset and mobile restore passed');
  } finally { await browser.close(); server.close(); }
})().catch(e=>{console.error(e);process.exit(1)});
