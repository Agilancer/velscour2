// node tools/motion/deedlist.mjs <hero…>   every animation a hero has (about 70: clips, skills, both signs), its length and its moments: the list to tick off when all of them are redone
const U = new URL('../../', import.meta.url).href; process.chdir(decodeURIComponent(new URL(U).pathname).replace(/^\/(?=[A-Za-z]:)/, ""));
const { hero, imp } = await import(U+'tools/review/bare.mjs'), { signGesture, gestureOf } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js');
for (const c of process.argv.slice(2)) { const b=await hero(c), R=b.rig, { default: book } = await imp(`src/skills/${c}.js`), L=[]; const say=(w,g)=>L.push(`${w} | ${(g.dur||g.T||0).toFixed(2)}${g.loop?' loop':''} | ${(g.ev||[]).map(e=>e[1]+' '+(+e[0]).toFixed(2)).join(', ')}`);
 for (const w in R.clips) say('clip '+w,R.clips[w]); for (const k of CLASS_SKILLS[c]) (gestureOf(c,k,book[k.name],R.def.clips.cast)||[]).forEach((g,i)=>say(`skill ${k.name}${i?' '+'abcdefgh'[i]:''}`,g)); for (const w of ['signature','great']) { const g=signGesture(c,w); if(g) say('sign '+w,g); }
 console.log(c, L.length); console.log(L.join('\n')); }
process.exit(0);
