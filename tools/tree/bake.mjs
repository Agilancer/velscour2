// Draws the Flayed God once and writes down where everything is: node tools/tree/bake.mjs   (check: node tools/tree/bake.mjs --check)
import fs from 'node:fs';
import { N, EDGES } from '../../src/data/tree_grow.js';
const KINDS = ['nerve', 'small', 'great', 'stigma', 'brand', 'wound'], PARTLIST = [...new Set(N.map((m) => m.part))], TEXTS = ['', ...new Set(N.map((m) => m.text).filter(Boolean))], at = new Map(TEXTS.map((t, i) => [t, i]));
const rows = N.map((m) => { const r = [m.id, KINDS.indexOf(m.kind), PARTLIST.indexOf(m.part), Math.round(m.x), Math.round(m.y), at.get(m.text || '')]; if (m.name || m.own) r.push(m.name || 0); if (m.own) r.push(m.own, m.school ?? 0); return JSON.stringify(r); });
const out = `// Baked by tools/tree/bake.mjs from src/data/god.js. Do not edit by hand.\nexport const KINDS = ${JSON.stringify(KINDS)}, PARTLIST = ${JSON.stringify(PARTLIST)};\nexport const TEXTS = ${JSON.stringify(TEXTS)};\nexport const ROWS = [\n${rows.join(',\n')}];\nexport const LINKS = [${EDGES.flat().join(',')}];\n`, file = new URL('../../src/data/tree_at.js', import.meta.url);
if (process.argv.includes('--check')) { const same = fs.existsSync(file) && fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === out; console.log(same ? 'the god hangs as it was drawn' : 'FAILED: god.js has changed, run node tools/tree/bake.mjs'); process.exit(same ? 0 : 1); }
fs.writeFileSync(file, out); console.log(`${N.length} points, ${EDGES.length} nerves, ${(out.length / 1024).toFixed(0)} KB`);
