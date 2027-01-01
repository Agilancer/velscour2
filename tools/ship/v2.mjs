// Sends the game to velscour.com/v2/ over SFTP: only what changed, the pages last. How it is set up and used: docs/online/HOSTING.md
//   node tools/ship/v2.mjs plan               what the public game consists of and weighs; with the login set, also what would be sent. Changes nothing
//   node tools/ship/v2.mjs publish            sends it. Meant for the workflow "Publish to velscour.com/v2", not for a desk
//   node tools/ship/v2.mjs check <address>    does the server hand the files out as it should
// Login, from the environment: V2_HOST V2_USER V2_DIR (ends in /v2), V2_KNOWN_HOSTS (a file), V2_KEY (a file) or SSHPASS, and V2_PORT if it is not 22.
// What was sent is written in .published.json on the server, path by path with Git's own fingerprint. Only files named there are ever replaced or removed.
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join, posix } from 'node:path'; import { pathToFileURL } from 'node:url';

const LIST = '.published.json', STAGE = '.incoming', RULES = 'tools/ship/v2.htaccess';
const PUBLIC = /^(?:(?:assets|css|src|vendor)\/.+|[\w-]+\.html|[\w-]+\.webmanifest|sw\.js)$/, PAGE = /^[^/]+\.html$/;
const RANK = ['.htaccess', 'assets/', 'vendor/', 'css/', 'src/'], rank = (p) => { const i = RANK.findIndex((r) => p.startsWith(r)); return i < 0 ? RANK.length : i; };
const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });
const mb = (n) => (n / 1e6).toFixed(1) + ' MB', q = (s) => `"${s}"`;

/** Every public file of the commit: where it goes, where it lies, its fingerprint, its weight. */
export function wares(root) {
  const out = [];
  for (const row of git(root, 'ls-tree', '-r', '-l', '-z', 'HEAD').split('\0')) {
    const m = /^(\d+) blob (\w+) +(\d+)\t(.+)$/.exec(row); if (!m) continue;
    const [, mode, id, size, from] = m, path = from === RULES ? '.htaccess' : from;
    if (from !== RULES && !PUBLIC.test(from)) continue;
    if (mode === '120000' || !/^[\w./-]+$/.test(path) || path.split('/').includes('..')) throw Error('Not a name that can be published: ' + from);
    out.push({ path, from, id, size: +size });
  }
  if (!out.some((w) => w.path === 'index.html') || !out.some((w) => w.path === '.htaccess')) throw Error('index.html or the server rules are missing from this commit.');
  return out.sort((a, b) => rank(a.path) - rank(b.path) || (a.path === 'index.html') - (b.path === 'index.html') || (a.path < b.path ? -1 : 1));
}

/** What has to be done to get from the list on the server to these wares. */
export function compare(list, have) {
  const now = new Set(list.map((w) => w.path)), diff = list.filter((w) => have[w.path] !== w.id), gone = Object.keys(have).filter((p) => !now.has(p));
  const moved = diff.length > 0 || gone.length > 0;
  return { moved, gone, fresh: diff.filter((w) => !PAGE.test(w.path) && !have[w.path]), changed: diff.filter((w) => !PAGE.test(w.path) && have[w.path]),
    // sw.js knows a new release by the date of the page, so every page goes again whenever anything went
    pages: moved ? list.filter((w) => PAGE.test(w.path)) : [] };
}

export function login(env = process.env) {
  const { V2_HOST: host, V2_USER: user, V2_DIR: dir, V2_KEY: key, V2_KNOWN_HOSTS: known, SSHPASS: word, V2_PORT: port = '22' } = env;
  if (!host && !user && !dir) return null;
  if (!host || !user || !dir || !known || !(key || word)) throw Error('The login is incomplete: see docs/online/HOSTING.md.');
  if (!/^[\w.-]+$/.test(host) || host.startsWith('-') || !/^[\w.@-]+$/.test(user) || user.startsWith('-') || !/^\d+$/.test(port)) throw Error('V2_HOST, V2_USER or V2_PORT has a character that does not belong there.');
  const o = ['-P', port, '-oStrictHostKeyChecking=yes', '-oUserKnownHostsFile=' + known, '-oConnectTimeout=20', '-oServerAliveInterval=15', '-oServerAliveCountMax=4'];
  return { dir, cmd: key ? ['sftp', ...o, '-oIdentitiesOnly=yes', '-i', key, '-b', '-', `${user}@${host}`]
    : ['sshpass', '-e', 'sftp', ...o, '-oBatchMode=no', '-oPubkeyAuthentication=no', '-oNumberOfPasswordPrompts=1', '-b', '-', `${user}@${host}`] };
}

/** One conversation with the server. sftp stops at the first line that fails, unless the line begins with "-". */
function talk({ cmd, root }, lines) {
  return new Promise((ok, no) => {
    const c = spawn(cmd[0], cmd.slice(1), { cwd: root, stdio: ['pipe', 'pipe', 'pipe'] }); let out = '', err = '';
    c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { err = (err + d).slice(-4000); }); c.stdin.on('error', () => {});
    c.on('error', no); c.on('close', (code) => (code ? no(Error(`sftp ended with ${code}: ${err.trim().split('\n').slice(-3).join(' | ')}`)) : ok(out)));
    c.stdin.end(lines.join('\n') + '\n');
  });
}
async function again(what, tries = 3, rest = 5000) { for (let i = 1; ; i++) try { return await what(); } catch (e) { if (i >= tries) throw e; console.log(`  once more (${e.message})`); await new Promise((r) => setTimeout(r, rest * i)); } }
const names = (out) => out.split(/\r?\n/).filter((l) => l && !l.startsWith('sftp>')).map((l) => posix.basename(l.trim())).filter((n) => n !== '.' && n !== '..');
const slices = (L, n) => { const o = []; for (let i = 0; i < L.length; i += n) o.push(L.slice(i, i + n)); return o; };

export async function publish({ root, dir, cmd, dry = false, lanes = 3, slice = 150, allowRemoval = false, rest = 5000, log = console.log }) {
  dir = dir.replace(/\/+$/, '');
  // the folder beside it is the rest of velscour.com: nothing but a folder called v2 is ever touched
  if (!/^[\w./-]*\/v2$/.test(dir) || dir.split('/').includes('..')) throw Error('V2_DIR must be the path of the folder v2 itself, such as /public/v2.');
  const S = { cmd, root }, at = (p) => q(dir + '/' + p), list = wares(root), commit = git(root, 'rev-parse', 'HEAD').trim();
  const tmp = mkdtempSync(join(tmpdir(), 'v2ship-')), here = (n) => join(tmp, n).replace(/\\/g, '/');
  try {
    const parent = posix.dirname(dir), there = names(await again(() => talk(S, [`ls -1a ${q(parent)}`]), 3, rest)).includes('v2');
    const inside = there ? names(await again(() => talk(S, [`ls -1a ${q(dir)}`]), 3, rest)) : [];
    let have = {};
    if (inside.includes(LIST)) { await again(() => talk(S, [`get ${at(LIST)} ${q(here('have'))}`]), 3, rest); have = JSON.parse(readFileSync(here('have'), 'utf8')).files; }
    else if (inside.some((n) => n !== STAGE)) throw Error(`${dir} holds files this tool did not put there. Nothing was touched. Look at them first.`);
    for (const p of Object.keys(have)) if (!/^[\w./-]+$/.test(p) || p.startsWith('/') || p.split('/').includes('..')) throw Error('The list on the server names a path it should not: ' + p);
    const { moved, fresh, changed, pages, gone } = compare(list, have), sent = [...fresh, ...changed, ...pages];
    log(`${commit.slice(0, 8)}: ${fresh.length} new, ${changed.length} changed, ${pages.length} pages, ${gone.length} to remove; ${mb(sent.reduce((n, w) => n + w.size, 0))} to send`);
    if (gone.length > 50 && gone.length > Object.keys(have).length / 5 && !allowRemoval) throw Error(`${gone.length} files would be removed, more than a fifth. Nothing was touched. If that is meant, set V2_ALLOW_REMOVAL=yes.`);
    if (dry || !moved) { if (!moved) log('The server has this already.'); return { fresh, changed, pages, gone }; }

    // may this server put one file over another in a single step? Found out on two files of our own, before anything that players see
    writeFileSync(here('probe'), 'probe');
    await again(() => talk(S, [`-mkdir ${q(dir)}`, `-mkdir ${at(STAGE)}`, `put ${q(here('probe'))} ${at(STAGE + '/a')}`, `put ${q(here('probe'))} ${at(STAGE + '/b')}`]), 3, rest);
    try { await talk(S, [`rename ${at(STAGE + '/a')} ${at(STAGE + '/b')}`, `rm ${at(STAGE + '/b')}`]); }
    catch (e) { throw Error('This server cannot replace a file in one step (or the line broke). Nothing public was touched. ' + e.message); }

    const known = { ...have }, dirs = new Set(), forget = (p) => { delete known[p]; };
    for (const w of sent) for (let d = posix.dirname(w.path); d !== '.'; d = posix.dirname(d)) dirs.add(d);
    const write = async () => { writeFileSync(here('list'), JSON.stringify({ commit, at: new Date().toISOString(), files: known }));
      await again(() => talk(S, [`put ${q(here('list'))} ${at(STAGE + '/list')}`, `rename ${at(STAGE + '/list')} ${at(LIST)}`]), 3, rest); };
    if (dirs.size) await again(() => talk(S, [...dirs].sort().map((d) => `-mkdir ${at(d)}`)), 3, rest);

    // 1. New files: nobody asks for them yet, so they go straight to their place, and a broken line goes on where it stopped
    let n = 0; const stage = (w) => `${STAGE}/${w.path.replace(/\//g, '~')}`;
    for (const round of slices(fresh, slice * lanes)) {
      await Promise.all(slices(round, slice).map((L) => again(() => talk(S, L.flatMap((w) => [`put ${q(w.from)} ${at(stage(w))}`, `rename ${at(stage(w))} ${at(w.path)}`])), 3, rest)));
      for (const w of round) known[w.path] = w.id; await write(); n += round.length; log(`  new: ${n} of ${fresh.length}`);
    }
    // 2. Changed files: all of them beside the game first, then all into place at once
    const swap = async (L) => {
      if (!L.length) return;
      for (const part of slices(L, slice * lanes)) await Promise.all(slices(part, slice).map((l) => again(() => talk(S, l.map((w) => `put ${q(w.from)} ${at(stage(w))}`)), 3, rest)));
      await again(async () => { const left = names(await talk(S, [...L.map((w) => `-rename ${at(stage(w))} ${at(w.path)}`), `ls -1a ${at(STAGE)}`])), mine = new Set(L.map((w) => posix.basename(stage(w))));
        const stuck = left.filter((f) => mine.has(f)); if (stuck.length) throw Error(`${stuck.length} files did not reach their place, ${stuck[0]} first`); }, 3, rest);
      for (const w of L) known[w.path] = w.id;
    };
    await swap(changed); log(`  changed: ${changed.length}`);
    // 3. The pages, when everything they ask for is there: their date is the date of the release
    await swap(pages); log(`  pages: ${pages.length}`);
    // 4. What the game no longer has
    if (gone.length) { await again(() => talk(S, gone.map((p) => `-rm ${at(p)}`)), 3, rest); gone.forEach(forget); }
    await write(); log('Published.');
    return { fresh, changed, pages, gone };
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

/** Does the server hand it out as the game needs it? */
export async function check(base, root) {
  base = base.replace(/\/*$/, '/'); const bad = [], list = wares(root), one = (re) => list.find((w) => re.test(w.path))?.path;
  const ask = (p, o = {}) => fetch(base + p, { redirect: 'manual', signal: AbortSignal.timeout(20000), ...o });
  const kinds = [['index.html', /text\/html/], ['src/main.js', /javascript/], ['manifest.webmanifest', /manifest\+json/], [one(/\.css$/), /text\/css/], [one(/\.glb$/), /gltf-binary/], [one(/\.mp3$/), /audio\/mpeg/], [one(/\.webp$/), /image\/webp/], [one(/\.woff2$/), /font\/woff2/], [one(/\.bin$/), /octet-stream/]];
  for (const [p, kind] of kinds) { if (!p) continue;
    const r = await ask(p), size = (await r.arrayBuffer()).byteLength, type = r.headers.get('content-type') || 'nothing', cc = r.headers.get('cache-control') || '', w = list.find((x) => x.path === p);
    if (r.status !== 200) bad.push(`${p}: ${r.status}`); else {
      if (!kind.test(type)) bad.push(`${p}: is called ${type}`); if (size !== w.size) bad.push(`${p}: ${size} bytes, ${w.size} in the repository`);
      if (!r.headers.get('last-modified')) bad.push(`${p}: no date`);
      if (p.startsWith('assets/') ? !/max-age=600\b/.test(cc) : !/no-cache/.test(cc)) bad.push(`${p}: cache-control is "${cc}"`); } }
  const js = await ask('src/main.js', { headers: { 'accept-encoding': 'gzip' } }); await js.arrayBuffer(); if (js.headers.get('content-encoding') !== 'gzip') bad.push('src/main.js: not packed');
  const same = await ask('src/main.js', { headers: { 'accept-encoding': 'gzip', 'if-modified-since': js.headers.get('last-modified') || '' } }); await same.arrayBuffer(); if (same.status !== 304) bad.push(`src/main.js, asked again: ${same.status}, not 304`);
  for (const p of [LIST, STAGE + '/', '.htaccess']) { const r = await ask(p); await r.arrayBuffer(); if (![403, 404].includes(r.status)) bad.push(`${p}: ${r.status}, nobody should see it`); }
  return bad;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [what, base] = process.argv.slice(2), root = process.cwd();
  try {
    if (what === 'check' && base) { const bad = await check(base, root); console.log(bad.length ? bad.join('\n') : 'The server hands everything out as it should.'); process.exitCode = bad.length ? 1 : 0; }
    else if (what === 'plan' || what === 'publish') {
      const L = wares(root), by = {}; for (const w of L) { const k = w.path.includes('/') ? w.path.split('/').slice(0, w.path.startsWith('assets/') ? 2 : 1).join('/') : 'top'; (by[k] ||= [0, 0])[0]++; by[k][1] += w.size; }
      for (const [k, [n, s]] of Object.entries(by)) console.log(`${k.padEnd(16)}${String(n).padStart(6)}  ${mb(s)}`); console.log(`${'all'.padEnd(16)}${String(L.length).padStart(6)}  ${mb(L.reduce((n, w) => n + w.size, 0))}`);
      const l = login();
      if (l) await publish({ root, ...l, dry: what === 'plan', allowRemoval: process.env.V2_ALLOW_REMOVAL === 'yes' });
      else if (what === 'plan') console.log('No login is set, so the server was not asked.'); else throw Error('No login is set: see docs/online/HOSTING.md. Nothing was sent.');
    } else { console.log('plan, publish, or check <address>'); process.exitCode = 1; }
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
