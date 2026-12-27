// A quick place from its book to its pictures (docs/briefs/quick_land.md): one command, and it says what is wrong.
//   node tools/quick.mjs <land> [build] [check] [walk] [show] [names=a,b | all] [out=dir] [look=people,deeds]        without a step: all four, one after the other
//     build   in Blender and with the painter whatever in tools/blend/<land>.py has changed since last time (names=: just these; all: everything), then the creases (relief.py)
//     check   syntax, style, world, unique, wreck, walls, area, heights, acts, relief, skins and weight, side by side; only what fails is printed
//     walk    two heroes from the gate to the guardian on auto-play at the level of the place
//     show    rooms.jpg, people.jpg, phone.jpg, deeds.jpg, boss.jpg and what a picture costs
// BLENDER, PY and SISTERS as in tools/blend/make.sh. JOBS: how many at once (4).
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { spawn } from 'child_process'; import { pathToFileURL, fileURLToPath } from 'url';
import './tests/three.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(ROOT); const [land, ...R] = process.argv.slice(2), opt = Object.fromEntries(R.filter((s) => s.includes('=')).map((s) => s.split('='))), STEPS = ['build', 'check', 'walk', 'show'], steps = STEPS.filter((s) => R.includes(s)); if (!steps.length) steps.push(...STEPS);
const PY = process.env.PY || 'python3', JOBS = +(process.env.JOBS || 4), OUT = path.resolve(opt.out || path.join(process.env.S || 'tools/tests/out', 'quick', land)); fs.mkdirSync(OUT, { recursive: true }); let bad = 0; const t0 = Date.now(), secs = () => Math.round((Date.now() - t0) / 1000);
const fail = (s) => { bad++; console.log('  WRONG ' + s); };
/** Runs a program and gives back its end and everything it said. */
const run = (cmd, args, env = {}) => new Promise((ok) => { const p = spawn(cmd, args, { env: { ...process.env, ...env } }); let s = ''; p.stdout.on('data', (d) => (s += d)); p.stderr.on('data', (d) => (s += d)); p.on('error', (e) => ok([1, String(e)])); p.on('close', (c) => ok([c, s])); });
const node = (...a) => run(process.execPath, a), tail = (s, n = 3) => s.trim().split('\n').slice(-n).join('\n        ').slice(0, 700);
// ---- the book: which of its things have changed. A thing is one function under @make; whatever else in the book it speaks of belongs to it.
const book = `tools/blend/${land}.py`, stamp = path.join(OUT, 'built.json'), sha = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 12);
function things() {
  const L = fs.readFileSync(book, 'utf8').replace(/\r/g, '').split('\n'), B = []; let made = false; for (const l of L) { if (/^@make/.test(l)) { made = true; continue; } const m = /^(?:def|class) (\w+)|^([A-Za-z_]\w*)(?:\s*,\s*\w+)*\s*=/.exec(l); if (m || /^(import|from|for|\[|if) ?/.test(l)) { B.push({ name: m ? m[1] || m[2] : '', made, text: l }); made = false; } else if (B.length) B.at(-1).text += '\n' + l; }
  for (const m of fs.readFileSync(book, 'utf8').matchAll(/^BOOK\['(\w+)'\]|^(?:body|beast|wall|post|lamp|small)\('(\w+)'/gm)) if (!B.some((b) => b.made && b.name === (m[1] || m[2]))) B.push({ name: m[1] || m[2], made: true, text: B.find((b) => b.text.startsWith(m[0]))?.text || m[0] });
  const own = new Map(B.filter((b) => b.name && !b.made).map((b) => [b.name, b])), out = {}; for (const b of B.filter((b) => b.made)) { const seen = new Set(), go = (x) => { for (const w of new Set(x.text.match(/\b[A-Za-z_]\w*\b/g))) if (own.has(w) && !seen.has(w)) { seen.add(w); go(own.get(w)); } }; go(b); out[b.name] = sha(b.text + [...seen].sort().map((w) => own.get(w).text).join('')); } return out;
}
const names = fs.existsSync(book) ? things() : {}, models = Object.keys(names).filter((n) => fs.existsSync(`assets/models/${n}.glb`) || steps.includes('build'));
async function build() {
  const was = fs.existsSync(stamp) ? JSON.parse(fs.readFileSync(stamp)) : {}, L = opt.names ? opt.names.split(',') : Object.keys(names).filter((n) => R.includes('all') || was[n] !== names[n] || !fs.existsSync(`assets/models/${n}.glb`)); if (!L.length) return console.log('build   nothing has changed');
  const raw = path.join(OUT, 'raw'), old = Object.fromEntries(L.map((n) => [n, fs.existsSync(`assets/models/${n}.glb`) ? fs.statSync(`assets/models/${n}.glb`).mtimeMs : 0])); fs.mkdirSync(raw, { recursive: true }); const [, s] = await run('bash', ['tools/blend/make.sh', 'build', land, ...L], { OUT: raw, JOBS: String(JOBS) }); for (const l of s.split('\n')) if (/LOOSE|Error|line \d|WOUND|Traceback/.test(l)) console.log('        ' + l.trim().slice(0, 220));
  const done = L.filter((n) => fs.existsSync(`assets/models/${n}.glb`) && fs.statSync(`assets/models/${n}.glb`).mtimeMs > old[n]); for (const n of L) if (!done.includes(n)) fail(`${n} was not built`); if (done.length) { const [c, r] = await run(PY, ['tools/forge/relief.py', '--add', ...done]); if (c) fail('relief: ' + tail(r)); }
  for (const n of done) was[n] = names[n]; fs.writeFileSync(stamp, JSON.stringify(was)); console.log(`build   ${done.length} of ${L.length} in ${secs()} s: ${done.join(' ')}`);
}
const size = (f) => (fs.existsSync(f) ? fs.statSync(f).size / 1024 : 0), here = async () => { const { LATER } = await import(pathToFileURL(path.resolve('src/lands/bring.js')).href); return LATER[land] ? (await LATER[land]()).land : null; };
/** Quick places share one gigabyte with two hundred others: what each thing may weigh, in KB. */
async function weight() {
  const L = await here(); if (!L) return fail(`${land} is not in LATER (src/lands/bring.js)`); const F = L.foes, kit = typeof L.kit === 'function' ? L.kit({}) : L.kit, tex = [...new Set([...(kit.floors || []), kit.brick])].filter(Boolean).flatMap((t) => fs.readdirSync('assets/tex').filter((f) => f.startsWith(t + '_'))); let all = 0;
  for (const n of Object.keys(names)) { const k = size(`assets/models/${n}.glb`), most = F[n] ? (F[n].boss ? 600 : 360) : 360; all += k; if (!k) fail(`${n} has no model`); else if (k > most) fail(`${n} weighs ${Math.round(k)} KB, ${most} allowed`); }
  for (const f of tex) all += size('assets/tex/' + f); if (all > 3600) fail(`the place weighs ${(all / 1024).toFixed(1)} MB, 3.5 allowed`); const K = Object.keys(F); if (K.filter((k) => !F[k].boss).length < 5) fail(`only ${K.filter((k) => !F[k].boss).length} foes`); if (!K.some((k) => F[k].boss)) fail('no guardian'); return `${(all / 1024).toFixed(2)} MB, ${K.length} people`;
}
async function check() {
  const KIT = new RegExp(`\\b${land}: \\{ kit: '(\\w+)'`).exec(fs.readFileSync('src/data/places.js', 'utf8'))?.[1] || land;
  const t = Date.now(), T = [['syntax'], ['style'], ['world'], ['unique', '--all'], ['wreck'], ['walls', '3'], ['area', '12'], ['heights', `kit=${KIT}`], ['acts', land]].map(([n, ...a]) => node(`tools/tests/${n}.mjs`, ...a).then(([c, s]) => { if (c) fail(`${n}: ${tail(s, 4)}`); })); T.push(run(PY, ['tools/forge/relief.py', '--check']).then(([c, s]) => { if (c) fail('relief: ' + tail(s)); })); if (models.length) T.push(run(PY, ['tools/tests/skins.py', ...models]).then(([c, s]) => { if (c) fail('skins: ' + tail(s, 6)); })); let w = ''; T.push(weight().then((x) => (w = x)).catch((e) => fail('weight: ' + String(e.message).slice(0, 300)))); await Promise.all(T); console.log(`check   ${Math.round((Date.now() - t) / 1000)} s, ${w || ''}`);
}
async function walk() {
  const t = Date.now(), { AREAS } = await import(pathToFileURL(path.resolve('src/data/world.js')).href).catch(() => ({})), A = Array.isArray(AREAS) ? AREAS.find((x) => x.id === land) : AREAS?.[land], lvl = opt.lvl || Math.max(6, A?.lvl?.[0] ?? A?.lvl ?? 12); const L = (opt.heroes || 'paladin:3,wizard:6').split(',').map((q) => q.split(':'));
  await Promise.all(L.map(async ([c, seed]) => { const [e, s] = await node('tools/tests/walk.js', `area=${land}`, `class=${c}`, `seed=${seed}`, `lvl=${lvl}`), l = s.split('\n').find((x) => x.startsWith(c + ' seed')) || '', j = /\{.*\}/.exec(l); if (e || !j) return fail(`${c}: ${tail(s)}`); const r = JSON.parse(j[0]), err = +(/errors (\d+)/.exec(l)?.[1] || 0); console.log('walk    ' + l.slice(0, 420)); if (err) fail(`${c}: ${err} errors`); if (!r.over && !/"over":true|"end"/.test(l)) fail(`${c} did not finish`); if (r.died > 2) fail(`${c} died ${r.died} times`); if (r.boss && (r.boss < 45 || r.boss > 120)) fail(`${c}: the guardian stood ${Math.round(r.boss)} s (45 to 120)`); if (r.most > 25) fail(`${c} stood still for ${Math.round(r.most)} s`); })); console.log(`walk    ${Math.round((Date.now() - t) / 1000)} s`);
}
async function show() {
  const t = Date.now(), W = (opt.look || 'rooms,people,phone,deeds,boss,perf').split(','); await Promise.all(W.map(async (w) => { const [c, s] = w === 'rooms' ? await node('tools/review/rooms.js', path.join(OUT, 'rooms.jpg'), land, 'seeds=3,5,8') : w === 'perf' ? await node('tools/tests/perf.js', `area=${land}`, 'q=mid', 'budget=1') : await node('tools/review/land.js', OUT, land, `what=${w}`); if (c || /errors [1-9]/.test(s)) fail(`${w}: ${tail(s, 5)}`); else if (w === 'perf') console.log('show    ' + s.split('\n').filter((l) => /draws|triangles|fetched|textures \d/.test(l)).map((l) => l.trim().slice(0, 200)).join('\n        ')); })); console.log(`show    ${Math.round((Date.now() - t) / 1000)} s: ${W.filter((w) => w !== 'perf').map((w) => path.join(OUT, w + '.jpg')).join('  ')}`);
}
const DO = { build, check, walk, show }; for (const s of steps) await DO[s](); console.log(bad ? `${bad} things are wrong` : 'nothing is wrong'); process.exit(bad ? 1 : 0);
