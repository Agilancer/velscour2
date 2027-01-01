// node tools/tests/v2ship.mjs      does the upload to velscour.com/v2/ do what it should, and never more? Against a real sftp-server on a throwaway folder: no network, no login, half a minute.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, statSync, readdirSync, rmSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
import { publish, wares, login } from '../ship/v2.mjs';

const find = (L) => L.find(existsSync), GIT = 'C:/Program Files/Git/usr';
const sftp = find([GIT + '/bin/sftp.exe', '/usr/bin/sftp']), server = find([GIT + '/lib/ssh/sftp-server.exe', '/usr/lib/openssh/sftp-server', '/usr/libexec/openssh/sftp-server', '/usr/libexec/sftp-server']);
if (!sftp || !server) { console.log('SKIPPED: no sftp or sftp-server on this machine'); process.exit(1); }
const T = mkdtempSync(join(tmpdir(), 'v2test-')), repo = join(T, 'repo'), site = join(T, 'public'), v2 = join(site, 'v2');
const far = (p) => (process.platform === 'win32' ? p.replace(/\\/g, '/').replace(/^([A-Za-z]):/, (_, d) => '/' + d.toLowerCase()) : p);
const cmd = [sftp, '-D', server.startsWith(GIT) ? '/usr/lib/ssh/sftp-server' : server, '-b', '-'], log = [], bad = []; let n = 0;
const ok = (t, what) => { n++; console.log((t ? 'ok   ' : 'FAIL ') + what); if (!t) bad.push(what); };
const put = (p, s) => { mkdirSync(dirname(join(repo, p)), { recursive: true }); writeFileSync(join(repo, p), s); };
const g = (...a) => execFileSync('git', ['-c', 'core.autocrlf=false', '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', ...a], { cwd: repo, stdio: 'pipe' });
const commit = () => { g('add', '-A'); g('commit', '-qm', 'x'); };
const go = (o = {}) => publish({ root: repo, dir: far(v2), cmd, rest: 1, slice: 5, lanes: 2, log: (s) => log.push(s), ...o });
const fails = async (f, re) => { try { await f(); return false; } catch (e) { return re.test(e.message) || (console.log('     said: ' + e.message), false); } };
const same = () => wares(repo).every((w) => existsSync(join(v2, w.path)) && readFileSync(join(v2, w.path)).equals(readFileSync(join(repo, w.from))));
const seen = () => readdirSync(v2, { recursive: true }).map((p) => p + ':' + statSync(join(v2, p)).mtimeMs).sort().join();

try {
  mkdirSync(repo); mkdirSync(site); writeFileSync(join(site, 'index.html'), 'the site above'); g('init', '-q');
  put('index.html', 'one'); put('map.html', 'map'); put('sw.js', '1'); put('manifest.webmanifest', '{}'); put('src/main.js', 'main 1'); put('css/game.css', 'a{}'); put('vendor/x/LICENSE', 'x');
  for (let i = 0; i < 23; i++) put(`assets/models/m${i}.glb`, 'model ' + i);
  put('docs/secret.md', 'no'); put('tools/x.mjs', 'no'); put('CLAUDE.md', 'no'); mkdirSync(join(repo, 'tools/ship'), { recursive: true }); copyFileSync(fileURLToPath(new URL('../ship/v2.htaccess', import.meta.url)), join(repo, 'tools/ship/v2.htaccess')); commit();

  await go({ dry: true }); ok(!existsSync(v2), 'a rehearsal changes nothing');
  // the line breaks in the middle of the first upload: the fourth talk after the first round of new files dies
  const count = join(T, 'count'), wrap = join(T, 'wrap.mjs');
  writeFileSync(wrap, `import {spawnSync} from 'node:child_process';import {readFileSync,writeFileSync} from 'node:fs';let n=0;try{n=+readFileSync(${JSON.stringify(count)},'utf8')}catch{}writeFileSync(${JSON.stringify(count)},String(n+1));if(n>=+process.argv[2])process.exit(255);process.exit(spawnSync(${JSON.stringify(cmd[0])},${JSON.stringify(cmd.slice(1))},{stdio:'inherit'}).status??1);`);
  ok(await fails(() => go({ lanes: 1, cmd: [process.execPath, wrap, '8'] }), /sftp ended with 255/), 'a broken line is reported');
  ok(!existsSync(join(v2, 'index.html')), 'and the start page is not there yet');
  log.length = 0; const second = await go(); ok(second.fresh.length > 0 && second.fresh.length < 28, `the next try goes on where it stopped (${second.fresh.length} of 28 left)`);
  ok(same(), 'every public file is there, byte for byte'); ok(!['docs', 'tools', 'CLAUDE.md'].some((p) => existsSync(join(v2, p))), 'papers and tools are not');
  ok(readdirSync(join(v2, '.incoming')).length === 0, 'nothing is left half way');

  const before = seen(); await go(); ok(seen() === before, 'the same commit again: nothing is touched');

  writeFileSync(join(v2, 'mine.txt'), 'by hand'); await new Promise((r) => setTimeout(r, 1100));
  put('src/main.js', 'main 2'); put('assets/models/m3.glb', 'model three'); put('assets/models/new.glb', 'new'); rmSync(join(repo, 'assets/models/m4.glb')); commit();
  const r = await go(), age = (p) => statSync(join(v2, p)).mtimeMs;
  ok(r.fresh.length === 1 && r.changed.length === 2 && r.gone.length === 1, 'a release sends only what changed'); ok(same(), 'and it is all there'); ok(!existsSync(join(v2, 'assets/models/m4.glb')), 'what the game no longer has is gone');
  ok(['src/main.js', 'assets/models/m3.glb', 'assets/models/new.glb'].every((p) => age(p) <= age('index.html')) && age('index.html') > age('css/game.css'), 'the pages went last, though they had not changed');
  ok(readFileSync(join(v2, 'mine.txt'), 'utf8') === 'by hand', 'a file somebody else put there is left alone');

  for (let i = 0; i < 120; i++) put(`assets/tex/t${i}.webp`, 't' + i); commit(); await go(); rmSync(join(repo, 'assets/tex'), { recursive: true }); commit();
  ok(await fails(() => go(), /more than a fifth/) && existsSync(join(v2, 'assets/tex/t1.webp')), 'a release that would empty the shelves is refused'); await go({ allowRemoval: true }); ok(!existsSync(join(v2, 'assets/tex/t1.webp')), 'unless it is meant');

  ok(await fails(() => go({ dir: far(site) }), /must be the path/) && await fails(() => go({ dir: far(v2) + '/../v2' }), /must be the path/), 'no folder but v2');
  const other = join(T, 'other', 'v2'); mkdirSync(other, { recursive: true }); writeFileSync(join(other, 'index.html'), 'somebody'); ok(await fails(() => go({ dir: far(other) }), /did not put there/) && readFileSync(join(other, 'index.html'), 'utf8') === 'somebody', 'a v2 that belongs to somebody else is left alone');
  ok(readFileSync(join(site, 'index.html'), 'utf8') === 'the site above' && readdirSync(site).length === 2, 'the site above is as it was');
  ok(login({}) === null && await fails(async () => login({ V2_HOST: 'h', V2_USER: 'u', V2_DIR: '/v2', SSHPASS: 'x' }), /incomplete/), 'a server whose key is not known is not spoken to');
} finally { rmSync(T, { recursive: true, force: true }); }
console.log(bad.length ? `${bad.length} of ${n} FAILED` : `all ${n} hold`); process.exitCode = bad.length ? 1 : 0;
