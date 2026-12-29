const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const {launch}=await import('../lan/server.mjs');
const server=await launch({port:8787,discover:false,bind:'127.0.0.1'});
const b=await chromium.launch({executablePath:process.env.CHROME || undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--ignore-gpu-blocklist','--disable-background-timer-throttling']});
const errors=[];
try{
async function load(host){
 const name=host?'paladin':'wizard',p=await b.newPage({viewport:{width:host?640:390,height:host?360:664},isMobile:!host,hasTouch:!host});
 p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});p.on('pageerror',e=>{errors.push(e.message); console.log(name,e.stack.slice(0,700))});p.on('console',msg=>{if(msg.type()==='error')console.log(name,msg.text().slice(0,400))});
 p.setDefaultTimeout(300000);
 await p.addInitScript(()=>{ let app; Object.defineProperty(window,'APP',{set(v){app=v;v.hold=true},get(){return app}}); });
 let count=0;p.on('request',r=>{if(++count%150===0)console.log(name,count,r.url().slice(-45))});
 await p.goto('http://127.0.0.1:8787/?go&seed=736&q=low&area=ruined_temple&class='+name);
 await p.waitForFunction(()=>window.READY||window.FAILED,null,{polling:500});
 const failed=await p.evaluate(()=>window.FAILED); if(failed)throw Error(failed);
 console.log(name,'loaded');
 await p.evaluate(()=>{APP.G.hero.save.auto=false;APP.G.hero.save.name=APP.G.hero.cls;APP.keep()});
 return p;
}
const [a,c]=await Promise.all([load(true),load(false)]);
for(const [p,host] of [[a,true],[c,false]]){
 await p.evaluate(async host=>{
 const {Party}=await import('./src/lan/party.js'),{Link}=await import('./src/lan/link.js');
 const l=new Link(host); await l.find(); const party=APP.party=new Party(APP,l);
 await party.select(APP.G.hero.save); party.arrived(); APP.keep();
 },host);
 console.log('Party',host);
}
for(const p of [a,c]) await p.waitForFunction(()=>APP.party.others().length===1,null,{polling:500});
console.log('both dressed');
const run=(p,n=3)=>p.evaluate(n=>{const {G,party,stage}=APP;for(let i=0;i<n;i++){G.update(1/30);party.frame(1/30);stage.age(1/30)}return [G.hero.x,G.hero.z,party.others()[0]?.x,G.foes.length,party.mirror?.current?.players.length]},n);
console.log('host',await run(a));console.log('mobile',await run(c));
await c.evaluate(()=>{ APP.G.input.mx=1; APP.G.input.fire=true });
for(let i=0;i<5;i++){await run(c);console.log('moving',await run(a))}
await c.evaluate(()=>{APP.G.input.mx=0; APP.G.input.fire=false; APP.G.hero.save.auto=true});
await a.evaluate(()=>{const G=APP.G,h=APP.party.others()[0],f=G.spawn(G.folk.find(k=>G.wardrobe.has(k)&&k!==G.place.guardian),h.x+1,h.z,1,{asleep:false});f.hp=1; window.target=f;});
for(let i=0;i<40;i++) {await run(c);await run(a); if(await a.evaluate(()=>target.dead)) break;}
console.log('combat',await a.evaluate(()=>[target.dead,APP.party.others()[0].hp,APP.party.totals.get(1)]));
await run(a); await run(c);
console.log('guest',await c.evaluate(()=>[APP.party.local.xp,APP.party.local.gold,APP.G.hero.x,APP.party.mirror.current?.players.length]));
assert(await a.evaluate(()=>target.dead));assert(await c.evaluate(()=>APP.party.local.gold>0));
await a.evaluate(()=>APP.travel('gallows_road'));
await c.waitForFunction(()=>APP.party.epoch===2 && !APP.going);
console.log('travel',await c.evaluate(()=>[APP.G.place.id,APP.G.seed,APP.party.local.at]));
assert.equal(await c.evaluate(()=>APP.G.seed),await a.evaluate(()=>APP.G.seed));
assert.deepEqual(errors,[]);
console.log('PASS');
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
