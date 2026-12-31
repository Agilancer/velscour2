// durs.mjs <hero>: every deed of a hero and how long it is to be filmed, "name|seconds"
import { hero, imp } from '../../review/bare.mjs'; const c = process.argv[2], b = await hero(c), R = b.rig, { gestureOf } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js'), out = [];
for (const n of Object.keys(R.clips)) if (!/^(idle|dance|walk|run|hurtB|hurt3)/.test(n)) out.push([n, R.clips[n].dur + .1]);
for (const k of CLASS_SKILLS[c]) { const C = (gestureOf(c, k, null, R.clips.cast) || [])[0]; if (C && !Object.values(R.clips).includes(C)) out.push([k.name, C.dur + .1]); }
out.push(['signature', 1.35], ['great', 1.75]); console.log(out.map(([n, d]) => n + '|' + d.toFixed(2)).join('\n')); process.exit(0);
