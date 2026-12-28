// node tools/tests/style.mjs          does what is written keep to docs/style? Colours, faces and sizes of the interface, forbidden words, dead links between the papers, files too large for a phone.
// Faults make it fail; "known" are old sins with a place in this list: take one out when it is mended, never add one to get through.
import { fileURLToPath } from 'node:url'; import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
const ROOT = fileURLToPath(new URL('../../', import.meta.url)), bad = [], known = [], say = (f, t) => bad.push(`${f}: ${t}`), read = (f) => readFileSync(join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const walk = (d, ok, out = []) => { for (const e of readdirSync(join(ROOT, d), { withFileTypes: true })) { const p = d ? d + '/' + e.name : e.name; if (/node_modules|\/lib\/|^\.claude\/worktrees|^\.git$|vendor|\/out$/.test(p)) continue; if (e.isDirectory()) walk(p, ok, out); else if (ok.test(p)) out.push(p); } return out; };

// ---- interface: faces, small type, loud colours
const css = read('css/game.css'), FACES = /Grenze Gotisch|Cinzel|Alegreya Sans|Alegreya|inherit|serif|sans-serif|var\(/;
// a word that says only how something stands right now (.go, .on, .cool ...) belongs to many things at once: a rule for it alone in one screen's sheet reaches all the others. The hall's `.go` once threw the skill buttons on top of each other at every cast
for (const f of walk('css', /\.css$/)) if (f !== 'css/game.css') for (const m of read(f).replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[{},])\s*\.(go|on|cool|dry|rdy|full|low|new|up|out|in|busy|gone|ready|open|shut|drag|empty|broken|done|taken|better)(?=[\s:{,>+~])(?=[^{}]*\{)/g)) say(f, `a rule for .${m[1]} alone: say whose (#hall .${m[1]})`);
for (const m of css.matchAll(/font-family:\s*([^;}]+)/g)) if (!FACES.test(m[1])) say('css/game.css', 'a face that is not one of the three: ' + m[1]);
const SMALL = 8;                                                                  // badges, map names, the row numbers of the skill page: may be 11 to 12.5 px
const small = [...css.matchAll(/(?:font|font-size):[^;}]*?\b(\d+(?:\.\d+)?)px/g)].map((m) => +m[1]).filter((s) => s < 13); if (small.length > SMALL + 1) say('css/game.css', `${small.length} sizes under 13 px, ${SMALL + 1} are known: ${small.join(' ')}`); if (small.some((s) => s < 11)) say('css/game.css', 'type under 11 px');
const hue = (h) => { h = h.length === 4 ? h.replace(/[0-9a-f]/gi, '$&$&') : h; const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), d = M - Math.min(r, g, b); return { M, s: M ? d / M : 0, cold: b === M && d > 0, green: g === M && d > 0 }; };
for (const m of css.matchAll(/#[0-9a-f]{3}(?:[0-9a-f]{3})?\b/gi)) { const c = hue(m[0]); if (c.M > .75 && c.s > .8 && (c.cold || c.green)) say('css/game.css', 'neon: ' + m[0]); }

// ---- words
const texts = walk('', /\.(md|js|mjs|html|css|json|webmanifest)$/).filter((f) => !/ledger\.json|models\.json|package-lock/.test(f));
for (const f of texts) if (f !== 'tools/tests/style.mjs') {
  const s = read(f), shown = f.startsWith('src/data') || f.startsWith('src/live') || f.startsWith('src/ui');
  for (const m of s.matchAll(/velscour\s*ii\b/gi)) { const l = s.slice(Math.max(0, m.index - 90), m.index + 60); if (!/never|not |generator|forbidden|\\s/i.test(l)) say(f, 'the forbidden numeral: ' + l.replace(/\s+/g, ' ').slice(60, 130)); }
  if (shown) for (const w of ['Oops', 'Please wait', 'Lorem', 'TODO', 'epic loot', 'click here']) if (s.includes(w)) say(f, `"${w}" can be read by a player`);
  if (/\b(sk-[A-Za-z0-9]{20,}|msy_[A-Za-z0-9]{16,}|gh[pousr]_[A-Za-z0-9]{20,})/.test(s) || /X-Amz-Signature=|[?&]Signature=[A-Za-z0-9%]{20,}/.test(s)) say(f, 'looks like a key or a signed link');
}

// ---- the six-pointed star: not in this game, however it is drawn (n points, st apart: 6 and 2 are two crossed triangles; 9 and 3, 12 and 4 hold the same figure)
for (const f of walk('src', /\.js$/)) { const s = read(f), line = (i) => s.slice(0, i).split('\n').length;
  for (const m of s.matchAll(/\bn: ?(\d+), ?st: ?(\d+)/g)) { const n = +m[1], st = +m[2]; if (n > 3 && (3 * st) % n === 0 && st % n) say(`${f}:${line(m.index)}`, `n: ${n}, st: ${st} draws the six-pointed star`); }
  for (const m of s.matchAll(/poly\(\s*-?\w+\s*,\s*3\./g)) if (/poly\(\s*-/.test(s.slice(m.index, m.index + 160))) say(`${f}:${line(m.index)}`, 'two triangles laid across each other draw the six-pointed star'); }

// ---- a shader without a twin is a black hole on WebGPU: whoever writes a ShaderMaterial writes `GPU.on ? GPU.shade(...) : new THREE.ShaderMaterial(...)` (src/render/gpu/shade.js). The title screen has a WebGL2 of its own
for (const f of walk('src', /\.js$/)) if (!/^src\/(ui|render\/gpu)\//.test(f)) { const s = read(f); for (const m of s.matchAll(/new THREE\.(?:Raw)?ShaderMaterial\(/g)) if (!/:\s*$/.test(s.slice(0, m.index))) say(`${f}:${s.slice(0, m.index).split('\n').length}`, 'a ShaderMaterial without its twin for WebGPU (GPU.shade)'); }

// ---- papers: every link leads somewhere, every tool that is named exists
for (const f of texts.filter((f) => f.endsWith('.md') && !/^docs\/(critics|research)\//.test(f))) {
  const s = read(f).replace(/`[^`\n]*`/g, (q) => (q.includes('](') ? '' : q));
  for (const m of s.replace(/^```[\s\S]*?^```/gm, '').matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)(?:#[^)]*)?\)/g)) if (!existsSync(join(ROOT, normalize(join(dirname(f), m[1]))))) say(f, 'a link to nowhere: ' + m[1]);
  for (const m of s.matchAll(/(?:node|bash|python3|\$PY|\/opt\/bl\/venv\/bin\/python)\s+(tools\/[\w/.-]+\.(?:js|mjs|py|sh))/g)) if (!existsSync(join(ROOT, m[1]))) say(f, 'a tool that is not there: ' + m[1]);
}
for (const f of walk('.claude', /\.md$/)) { const s = read(f), h = s.match(/^---\n([\s\S]*?)\n---/); if (!h || !/^name: /m.test(h[1]) || !/^description: /m.test(h[1])) say(f, 'needs a head with name and description'); for (const m of s.matchAll(/`((?:docs|tools|src)\/[\w/.-]+\.\w+)`/g)) if (!existsSync(join(ROOT, m[1]))) say(f, 'names a file that is not there: ' + m[1]); }

// ---- weight
const LIMIT = { glb: 3.2, webp: 1.6, jpg: 1.2, png: 1.2, mp3: 6, bin: 4 };        // megabytes for one file
for (const f of walk('assets', /\.(glb|webp|jpg|png|mp3|bin)$/)) { const mb = statSync(join(ROOT, f)).size / 1048576, l = LIMIT[f.split('.').pop()]; if (mb > l) known.push(`${f} ${mb.toFixed(1)} MB (${l})`); }
for (const f of walk('docs', /\.(jpg|png|webp)$/)) if (statSync(join(ROOT, f)).size > 1.3 * 1048576) say(f, 'a picture in the papers over 1.3 MB');

// ---- the cloth cuts (webs.mjs snip=1) name corners by number: a model that was built anew has others, and the loader leaves its line aside without a word
for (const [m, L] of Object.entries(JSON.parse(read('assets/models/snips.json')))) { const f = `assets/models/${m}.glb`; if (!existsSync(join(ROOT, f)) || statSync(join(ROOT, f)).size !== L[0]) say('assets/models/snips.json', `${m} was built anew, its cut no longer counts: node tools/tests/webs.mjs only=${m} snip=1, or take the line out`); }

if (known.length) console.log(`large files, to be made smaller some day (${known.length}):\n  ` + known.slice(0, 12).join('\n  '));
if (bad.length) console.log('FAULTS\n  ' + bad.slice(0, 60).join('\n  '));
console.log(bad.length ? `${bad.length} faults in ${texts.length} files` : `ok: colours, faces, words, links, weight (${texts.length} files)`); process.exit(bad.length ? 1 : 0);
