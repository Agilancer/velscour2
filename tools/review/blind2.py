"""The second kind of blind line-up: one level of detail at a time (rack.js), larger pictures, and the key kept out of the critics' folder.

    $PY tools/review/blind2.py <folder for the critics> <file for the key> <seed> <dir of GLBs>[,<dir>...] [--new name,name] [--only name,name] [--rows N]

Models in a later folder stand in for the ones of the same name before it; assets/models is always the first. --new: the names that came from elsewhere (for the key); --only: just these."""
import glob, json, os, random, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1:]; opt = {}
while any(x.startswith('--') for x in a): i = next(i for i, x in enumerate(a) if x.startswith('--')); opt[a[i][2:]] = a[i + 1]; del a[i:i + 2]
out, keyfile, seed, dirs = a[0], a[1], int(a[2]), a[3].split(','); os.makedirs(out, exist_ok=True); R = random.Random(seed); new = set(opt.get('new', '').split(',')); W, H, C, rows = 420, 560, 6, int(opt.get('rows', 2))
assert not os.path.abspath(keyfile).startswith(os.path.abspath(out)), 'the key must not lie where the critics look'
at = {os.path.basename(f)[:-4]: f[:-4] for d in ['assets/models'] + dirs for f in sorted(glob.glob(d + '/w_*.glb'))}
if 'only' in opt: q = set(opt['only'].split(',')); at = {n: f for n, f in at.items() if n in q}
G = dict(heavy='axe mace hammer', shield='shield buckler', blade='sword blade katana rapier executioner', pole='spear lance', staff='staff crook totem', wand='wand sceptre', small='dagger chain nunchaku rang', bow='bow quiver lute pistol'); group = lambda n: next((g for g, k in G.items() if n.split('_')[-1] in k.split()), 'other')
L = []
for g in [*G, 'other']: q = sorted(n for n in at if group(n) == g); R.shuffle(q); L += q
for f in glob.glob(out + '/sheet_*.png'): os.remove(f)
num = {n: i + 1 for i, n in enumerate(L)}; S = [L[i:i + C * rows] for i in range(0, len(L), C * rows)]
json.dump({num[n]: dict(name=n, new=n in new, sheet=s + 1, group=group(n)) for s, P in enumerate(S) for n in P}, open(keyfile, 'w'), indent=0)
def shoot(s): f = f'{out}/sheet_{s + 1:02d}.png'; return subprocess.Popen(['node', 'tools/review/rack.js', f, f"m={','.join('../../' + at[n] for n in S[s])}&cols={C}&cell={W}x{H}&yaw=-20"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL), f, S[s]
ft = ImageFont.load_default(34)
for i in range(0, len(S), 2):
    for p, f, P in [shoot(s) for s in range(i, min(i + 2, len(S)))]:
        assert p.wait() == 0, f
        im = Image.open(f).convert('RGB'); far = im.resize((im.width * 3 // 10, im.height * 3 // 10), Image.LANCZOS); d = ImageDraw.Draw(im)
        for c, n in enumerate(P): d.text((c % C * W + 8, c // C * H + 4), str(num[n]), (255, 220, 120), ft)
        o = Image.new('RGB', (im.width, im.height + far.height + 8), (20, 20, 24)); o.paste(im, (0, 0)); o.paste(far, (0, im.height + 8)); o.save(f); print(f, len(P), flush=True)
print(len(L), 'models on', len(S), 'sheets')
