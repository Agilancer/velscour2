"""Brings the owner's pack of effects into the game: assets/audio/pack/<shelf>/<name>.mp3, and the list of them, src/data/sounds.js.

    python tools/sounds.py <Velscour_2_Game_Audio.zip>

Checked before anything is written: that every clip the manifest names is in the zip and is an MP3, that no clip is left over, that takes are numbered from 1 without a gap.
How loud each one is played stands in the list as well. A new clip gets what the pack proposes; afterwards `node tools/tests/loud.js write` sets every one to the loudness of the
sound it takes over from, so that the mix stays what it was. Gains that stand in the list already are kept. The showcase, the listening page and the WAV masters stay with the owner.
"""
import collections, csv, io, json, os, re, shutil, sys, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'assets', 'audio', 'pack'); LIST = os.path.join(ROOT, 'src', 'data', 'sounds.js')
CRIES = ['wake', 'attack', 'hurt', 'die', 'roar', 'wail']

def shelf(group):
    a = [q.lower().replace(' ', '_') for q in group.split('/')]
    if a[0] == 'enemy_moves': a[0] = 'moves'
    if not all(re.fullmatch(r'[a-z0-9_]+', q) for q in a): sys.exit(f'strange group {group!r}')
    return '/'.join(a)

def bring(src):
    Z = zipfile.ZipFile(src); names = set(Z.namelist()); M = json.loads(Z.read('manifest.json').decode('utf-8-sig')); files = {}; rows = []; takes = collections.defaultdict(list)
    for c in M:
        b = Z.read(c['mp3']) if c['mp3'] in names else sys.exit(f"{c['mp3']} is in the list and not in the zip")
        if not (b[:3] == b'ID3' or (b[0] == 255 and b[1] >= 224)): sys.exit(f"{c['mp3']} is no MP3")
        d = shelf(c['group']); f = os.path.basename(c['mp3'])
        if not re.fullmatch(r'[a-z0-9_.]+\.mp3', f): sys.exit(f'strange name {f!r}')
        if f'{d}/{f}' in files: sys.exit(f'{d}/{f} is there twice')
        files[f'{d}/{f}'] = b; takes[d, c['key']].append((c['take'], f)); rows.append({'shelf': d, 'key': c['key'], 'gain': c['gain']})
    for (d, k), L in takes.items():
        for i, (t, f) in enumerate(sorted(L), 1):
            if t != i or f != (f'{k}_{i:02}.mp3' if len(L) > 1 else f'{k}.mp3'): sys.exit(f'{d}/{k}: take {t} is called {f}')
    left = {n for n in names if n.startswith('MP3/') and n.endswith('.mp3')} - {c['mp3'] for c in M}
    if left: sys.exit(f'{len(left)} clips belong to nobody, the first is {sorted(left)[0]}')
    lend = {r['id']: os.path.basename(r['loop'])[:-4] for r in csv.DictReader(io.StringIO(Z.read('Areas.csv').decode('utf-8-sig'))) if r['status'] != 'current' and r['loop']}
    shutil.rmtree(OUT, ignore_errors=True)
    for n, b in files.items():
        p = os.path.join(OUT, *n.split('/')); os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, 'wb') as f: f.write(b)
    print(f'{len(files)} clips, {sum(map(len, files.values())) / 1048576:.1f} MB'); return rows, lend

def had():
    """The gains that stand in the list: they have been measured, or somebody with ears has set them."""
    if not os.path.exists(LIST): return {}
    s = open(LIST, encoding='utf-8').read(); return {n: json.loads(re.search(rf'export const {n} = (.*?);\n', s, re.S)[1]) for n in ('SHELVES', 'CRIES', 'DEEDS', 'AIRS')}

def write(rows, lend):
    O = had(); S = {}; V = {}; D = {}; A = {}
    for r in rows:
        d, k, g = r['shelf'], r['key'], r['gain']
        if d.startswith('creatures/'): v = d[10:]; V.setdefault(v, [0] * 6)[CRIES.index(k[len(v) + 1:])] = g
        elif d.startswith('skills/'): D[k] = g
        elif d == 'places': A[k] = g
        else: q = S.setdefault(d, {}).setdefault(k, [0, g]); q[0] += 1
    for d in S:
        for k in S[d]:
            if (o := O.get('SHELVES', {}).get(d, {}).get(k)): S[d][k][1] = o[1]
    for n, T in (('CRIES', V), ('DEEDS', D), ('AIRS', A)):
        for k in T: T[k] = O.get(n, {}).get(k, T[k])
    j = lambda o: json.dumps(o, separators=(',', ':')); lay = lambda T: '{\n' + ',\n'.join(f'{j(k)}:{j(v)}' for k, v in T.items()) + '\n}'
    with open(LIST, 'w', encoding='utf-8', newline='\n') as f:
        f.write(f"""// The recordings of the owner's pack (assets/audio/pack), written by tools/sounds.py: names, how many takes, how loud. The numbers are set by `node tools/tests/loud.js write` and may be changed by hand;
// neither tool overwrites what stands here without being asked. Who plays them: src/audio/library.js.
/** shelf: {{ name: [takes, gain] }} */
export const SHELVES = {lay(S)};
/** voice: [{', '.join(CRIES)}] */
export const CRIES = {lay(V)};
/** skill or sign: gain */
export const DEEDS = {lay(D)};
/** place: gain of its air */
export const AIRS = {lay(A)};
/** A place that is newer than the pack: whose air it has. */
export const LENT = {lay(lend)};
""")
    print(f'{sum(map(len, S.values()))} names, {len(V)} voices, {len(D)} deeds, {len(A)} airs')

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) != 1: sys.exit(__doc__)
    write(*bring(a[0]))
