"""The critics' sheets for motion: every hero from eight sides and from above, After under Before, large enough to judge, never more than ten rows a picture.
   python tools/review/nine.py <outdir> [rev=1b6c5ed] [jobs=3] [only=eight,deeds,skills,falls,hands] <hero...>
   -> <outdir>/<hero>/eight_1.jpg ...   stand, walk, run and the hit of every blow; each row twice: BEFORE (rev) above, AFTER below
      <outdir>/<hero>/deeds_1.jpg ...   every blow and every other deed in ten moments          skills_1.jpg ...  the 35 skills and the two signs in ten moments
      <outdir>/<hero>/falls_1.jpg       hurt from all sides, guard, death                        hands_1.jpg       both hands from near by
   Needs Pillow; the browser comes from bench.mjs. A hero takes about a minute and a half with three jobs."""
import io, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a); W = [a for a in A if '=' not in a]; OUT, WHO = W[0], W[1:]
REV, JOBS, ONLY = K.get('rev', '1b6c5ed'), int(K.get('jobs', 3)), K.get('only', 'eight,deeds,skills,falls,hands').split(',')
DEEDS, FALLS = 'cast,throw,push,raise,slam,roar,drink,pray,wake,dash,leap,whirl,channel,charge,stow,fetch', 'hurt,hurt2,hurt3,hurt4,hurtB,hurtL,hurtR,guard,guard2,guard3,die,die2'
def swings(h, rev=None):
    f = f'src/anim/own/{h}.js'; t = subprocess.run(['git', 'show', f'{rev}:{f}'], capture_output=True).stdout.decode('utf8', 'replace') if rev else open(f, encoding='utf8').read()
    return sorted(set(re.findall(r'^\s{2,6}(swing\d)\b', t, re.M))) or ['swing1', 'swing2', 'swing3']
def bench(tag, h, *a):
    d = os.path.join(OUT, '_raw', tag); os.makedirs(d, exist_ok=True); p = os.path.join(d, h + '.jpg')
    for go in range(2):          # a browser that did not come up is asked once more
        r = subprocess.run(['node', 'tools/review/bench.mjs', d, h, *a], capture_output=True, timeout=170)
        if r.returncode == 0 and os.path.exists(p): return p
    print('no picture:', tag, h, r.stdout.decode('utf8', 'replace')[-200:], r.stderr.decode('utf8', 'replace')[-200:]); return None
def rows(p):
    """A sheet is rows of equal width with three black lines between; where they are is read from the picture itself."""
    im = Image.open(p).convert('RGB'); g = im.resize((40, im.height), Image.BOX).convert('L'); px = g.load(); dark = [max(px[x, y] for x in range(40)) < 14 for y in range(im.height)]; R, a = [], 0
    for y in range(im.height):
        if dark[y] and not dark[y - 1] and y - a > 60: R.append((a, y))
        if not dark[y] and y and dark[y - 1]: a = y
    if not dark[-1] and im.height - a > 60: R.append((a, im.height))
    return [im.crop((0, a, im.width, b)) for a, b in R]
def sheets(R, h, name, n=10):
    os.makedirs(os.path.join(OUT, h), exist_ok=True)
    for k in range(0, len(R), n):
        q = R[k:k + n]; O = Image.new('RGB', (q[0].width, sum(i.height + 3 for i in q))); y = 0
        for i in q: O.paste(i, (0, y)); y += i.height + 3
        O.save(os.path.join(OUT, h, f'{name}_{k // n + 1}.jpg'), quality=88)
def note(im, text, col):
    im = im.copy(); d = ImageDraw.Draw(im); d.rectangle((im.width - 74, 0, im.width, 16), fill=col); d.text((im.width - 68, 3), text, fill='white'); return im
def hero(h):
    if 'eight' in ONLY:
        now, was = swings(h), swings(h, REV); both = [s for s in now if s in was]; new = [s for s in now if s not in was]
        a = bench('after', h, 'rows=eight', 'clips=' + ','.join(both + new)); b = bench('before', h, 'rows=eight', 'clips=' + ','.join(both), 'rev=' + REV)
        if a and b:
            RA, RB, R = rows(a), rows(b), []; pick = [0, 1, 2, 3, 4] + [6 + 3 * i for i in range(len(both + new))]          # stands, walks and runs (one step and the other: a limp shows only between the two), and of every blow the moment it lands
            for i in pick:
                if i < len(RB) and i < 5 + 3 * len(both): R.append(note(RB[i], 'BEFORE', '#7a2020'))
                if i < len(RA): R.append(note(RA[i], 'AFTER', '#1f6b2c'))
            sheets(R, h, 'eight')
    for tag, a in (('deeds', ('clips=' + ','.join(swings(h)) + ',' + DEEDS,)), ('falls', ('clips=' + FALLS,))):
        if tag in ONLY and (p := bench(tag, h, 'rows=deeds', *a, 'n=10', 'a=35')): sheets(rows(p), h, tag)
    if 'skills' in ONLY:
        R = []
        for i, s in enumerate(('0-11', '12-23', '24-35', 'signature,great_stroke')):
            if p := bench(f'skills{i}', h, 'rows=deeds', 'skills=' + s, 'n=10', 'a=35'): R += rows(p)
        sheets(R, h, 'skills')
    if 'hands' in ONLY and (p := bench('hands', h, 'rows=hands')): sheets(rows(p), h, 'hands', 8)
    print(h, sorted(os.listdir(os.path.join(OUT, h))))
with ThreadPoolExecutor(JOBS) as ex: list(ex.map(hero, WHO))
