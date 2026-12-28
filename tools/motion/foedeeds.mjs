// node tools/motion/foedeeds.mjs <foe…>   every animation a foe, guardian or townsperson has, with its length
const U = new URL('../../', import.meta.url).href; process.chdir(decodeURIComponent(new URL(U).pathname).replace(/^\/(?=[A-Za-z]:)/, ""));
const { imp } = await import(U+'tools/review/bare.mjs'), THREE=await import(U+'vendor/three/three.module.js'), { Wardrobe } = await imp('src/game/body.js'), { CREATURES } = await imp('src/anim/creatures.js');
const W=new Wardrobe({ S:new THREE.Scene(), Q:{lod:1}, sight:{jobs:new Set()} }); let N=0;
for (const n of process.argv.slice(2)) { try { await W.fetch([n]); const b=W.take(n,CREATURES[n],{lod:1}), C=b.rig.clips, L=Object.keys(C); N+=L.length; console.log(n+' ('+L.length+'): '+L.map(w=>`${w} ${(C[w].dur||0).toFixed(2)}`).join(', ')); } catch(e) { console.log(n,'!',e.message.slice(0,100)); } }
console.log(N,'animations'); process.exit(0);
