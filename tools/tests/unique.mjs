// No two skills may look alike. Today's picture of a skill is decided by its kind, element, look and a few numbers: count the collisions.
import { SKILLS, CLASS_SKILLS } from '../../src/data/skills.js';
const by = {}, looks = {}, names = {}; for (const k of Object.values(SKILLS)) { (by[`${k.kind}|${k.el}|${k.fx}`] ||= []).push(k); (looks[`${k.kind}|${k.fx}`] ||= []).push(k); (names[k.name] ||= []).push(k); }
const n = Object.keys(SKILLS).length, dup = Object.entries(by).filter(([, v]) => v.length > 1), dl = Object.entries(looks).filter(([, v]) => v.length > 1);
console.log('skills', n, 'classes', Object.keys(CLASS_SKILLS).length); console.log('same kind+element+look:', dup.length, 'groups,', dup.reduce((a, [, v]) => a + v.length, 0), 'skills; same kind+look:', dl.reduce((a, [, v]) => a + v.length, 0));
console.log('same name:', Object.entries(names).filter(([, v]) => v.length > 1).map(([a, v]) => a + ' ' + v.map((k) => k.cls)).join('; '));
console.log(dup.sort((a, b) => b[1].length - a[1].length).slice(0, 12).map(([a, v]) => `${v.length} ${a}: ${v.slice(0, 6).map((k) => k.cls + '/' + k.name).join(', ')}`).join('\n'));
const kinds = {}; for (const k of Object.values(SKILLS)) kinds[k.kind] = (kinds[k.kind] || 0) + 1; console.log(kinds);
