"""A blind line-up: new models shuffled among our own, numbered, for critics who are not told which is which.

    $PY tools/review/blind.py <outdir> <seed> <dir of new GLBs>[,<dir>...] [--only name,name] [--ours N]      writes sheet_*.png and key.json (keep the key away from the critics)"""
import glob, json, os, random, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1:]; only = None; share = .6
if '--only' in a: i = a.index('--only'); only = set(a[i + 1].split(',')); del a[i:i + 2]
if '--ours' in a: i = a.index('--ours'); share = float(a[i + 1]); del a[i:i + 2]
out, seed, dirs = a[0], int(a[1]), a[2].split(','); os.makedirs(out, exist_ok=True); R = random.Random(seed)
G = dict(heavy='axe mace', shield='shield buckler', blade='sword blade katana rapier executioner', pole='spear lance', staff='staff crook wand totem sceptre', small='dagger kama chain chucks nunchaku bow rang', other='lute orb lantern idol chalice skull jar horn bell pistol tome drum')
def group(n):
    w = n.replace('w_', '').split('_')[-1]; return next((g for g, k in G.items() if w in k.split()), 'other')
new = {os.path.basename(f)[:-4]: f[:-4] for d in dirs for f in glob.glob(d + '/w_*.glb')}; new = {n: f for n, f in new.items() if not only or n in only}; ours = {os.path.basename(f)[:-4]: f[:-4] for f in glob.glob('assets/models/w_*.glb')}; ours = {n: f for n, f in ours.items() if n not in new}; key, jobs, k, s = {}, [], 0, 0
for g in G:
    N = [n for n in new if group(n) == g]; O = [n for n in ours if group(n) == g]; R.shuffle(O); L = N + O[:max(3, round(len(N) * share))] if N else []; R.shuffle(L)
    for i in range(0, len(L), 12):
        P = L[i:i + 12]; q = {}
        for n in P: k += 1; key[k] = dict(name=n, new=n in new, sheet=s); q[k] = n
        jobs.append((s, q)); s += 1
def shoot(j):
    s, q = j; m = ','.join('../../' + (new.get(n) or ours[n]) for n in q.values()); f = f'{out}/sheet_{s:02d}.png'; return subprocess.Popen(['node', 'tools/review/lineup.js', f, f'm={m}&cols=6&cell=320x500&yaw=-20'], stdout=subprocess.DEVNULL), f, q
for i in range(0, len(jobs), 4):
    for p, f, q in [shoot(j) for j in jobs[i:i + 4]]:
        p.wait(); im = Image.open(f).convert('RGB'); d = ImageDraw.Draw(im); ft = ImageFont.load_default(26)
        for c, n in enumerate(q): d.text((c % 6 * 320 + 8, c // 6 * 500 + 6), str(n), (255, 220, 120), ft)
        far = im.resize((im.width * 3 // 10, im.height * 3 // 10), Image.LANCZOS); o = Image.new('RGB', (im.width, im.height + far.height + 8), (20, 20, 24)); o.paste(im, (0, 0)); o.paste(far, (0, im.height + 8)); o.save(f)
json.dump(key, open(f'{out}/key.json', 'w'), indent=0); print(len(key), 'models,', sum(v['new'] for v in key.values()), 'new,', s, 'sheets')
