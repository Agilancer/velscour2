"""The bodies of the quick lands (tools/blend/quickbody.py, quickbeast.py) brought under the rules of the game's paint (docs/style/enemies.md): no neon, no two hundred pairs of the same black trousers, cloth that hangs in folds, mud at the hem.

    export PY=... TMPDIR=... ; $PY tools/forge/quiet.py <name>... [--jobs 6]       paints and writes; afterwards: relief.py --add <names>
    $PY tools/forge/quiet.py list                                                  who is made by those two and by nobody else
    $PY tools/forge/quiet.py try <name> out.jpg                                    before and after with the ruler, nothing is written

The old paint is always read from the commit in SRC, never from the file painted last: it may be run as often as one likes. A body that was built anew gets a line in FROM.
What it does, by place on the body: dyes above SAT are pulled in (their lightness stays; dark blood and what gives light are left alone) · dark legs get one of eight cloths, by the name, and boots of leather · rough cloth gets long folds, in the colour and in the relief · mud from the hem upwards, dust on what looks up. OWN: numbers of its own for whoever needs them."""
import glob, os, re, subprocess, sys, zlib
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import foepaint as FP
from foepaint import Foe, rgb, LUM, ROOT
from touch import step
SRC = '5e1dfcb7'; FROM = {n: '6db59cb6' for n in ('v_keel_wraith', 'v_snake_dancer', 'v_khep_courtier')}
HUES = [(0, .62, .135), (22, .58, .17), (45, .50, .235), (75, .42, .20), (120, .38, .165), (175, .36, .20), (215, .36, .165), (235, .33, .155), (255, .34, .150), (290, .36, .155), (330, .46, .145), (360, .62, .135)]      # at a hue: how colourful a dye may be, and how light a whole garment of it is: oxblood, rust, ochre, moss, bottle green, verdigris, slate, ink, plum, wine
OVER = .18                                                                                       # how much of what is above that stays
CLOTH = ['#7d6c57', '#6b5c4e', '#716e65', '#826750', '#62686a', '#74604f', '#7f7766', '#67626a']; BOOT = ['#6b4f38', '#5c4939', '#73553a', '#665747']
OWN = {'v_cure_ticklord': dict(light=.42, sat=.9)}                                                   # a belly as smooth as skin, and it is no skin


def who():
    """Made by a line of a book in tools/blend, and not one of those that got a body from the Studio since (tools/tripo/bodies.py)."""
    L = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'tools/blend/*.py'))): L += re.findall(r"(?:QB\.body|QT\.beast|\bbody|\bbeast)\('(v_\w+)'", open(f, encoding='utf-8').read())
    t = open(os.path.join(ROOT, 'tools/tripo/bodies.py'), encoding='utf-8').read(); foes = set(re.findall(r'"(v_\w+)"', open(os.path.join(ROOT, 'src/data/bestiary.js'), encoding='utf-8').read()))
    return [n for n in dict.fromkeys(L) if n in foes and not re.search(rf"['\"]?{n}['\"]?\s*[:=(,]", t) and os.path.exists(os.path.join(ROOT, 'assets/models', n + '.glb'))]


def paint(s):
    o = OWN.get(s.n, {}); h = zlib.crc32(s.n.encode()); pick = lambda L, i: L[(h >> i) % len(L)]; two = 'thighL' in s.at
    glow = s.soft(step(s.E.max(-1), .05, .2), 2); metal = step(s.O0[..., 2], .35, .6); rough = step(s.O0[..., 1], .62, .78) * (1 - metal) * (1 - glow); red = 1 - step(np.abs((s.hue0 + 180) % 360 - 180), 12, 20); blood = red * (1 - step(s.l0, .11, .17)) * step(s.sat0, .5, .65)
    # ---- dyes
    a, b = s.B.max(-1), s.B.min(-1); sat = (a - b) / np.maximum(a, 1e-3); H = np.array(HUES); lim = np.interp(s.hue0, H[:, 0], H[:, 1]) * o.get('sat', 1); warm = 1 - step(np.abs((s.hue0 + 180) % 360 - 180), 18, 34); skin = s.soft((1 - step(s.O0[..., 1], .72, .80)) * (1 - metal), 1.2); lim = lim * (1 - .55 * warm * (1 - skin) * step(s.wide(s.l0, 3 * s.cm), .26, .44)) + .10 * skin; deep = 1.36 * np.interp(s.hue0, H[:, 0], H[:, 2]) * (1 + .95 * skin) * o.get('light', 1)          # skin is smoother than cloth (.67 and .87): it is no dye and keeps its lightness
    hot = step(sat, .62, .74) * step(s.l0, .12, .22) * step(s.w('head', 'jaw', 'lid'), .4, .7); eyes = hot * (1 - step(s.wide(hot, 3 * s.cm), .30, .48)); keep = np.maximum.reduce([glow, blood * .75, s.soft(eyes, 1) * .85]); loud = step(sat, lim * .80, lim * 1.05) * (1 - keep) * s.m; l = s.B @ LUM
    w = s.soft(loud, 2.5 * s.cm); mid = s.wide(l * loud, 9 * s.cm) / (s.wide(loud, 9 * s.cm) + 1e-3); g = np.clip(deep / np.maximum(mid, 1e-3), .34, 1.15); w = step(w, .12, .45) * (1 - keep); g = 1 + (g - 1) * w; to = np.where(sat > lim, lim + (sat - lim) * OVER, sat); k = np.where(sat > 1e-3, to / np.maximum(sat, 1e-3), 1); k = k + (1 - k) * keep; s.B = np.clip((l[..., None] + (s.B - l[..., None]) * k[..., None]) * g[..., None], 0, 1)
    c = np.dstack([s.wide(s.B[..., i], .9 * s.cm) for i in range(3)]); s.B = s.B * (1 - .55 * w[..., None]) + c * .55 * w[..., None]                     # the weave stays, the glitter goes
    s.fine0 = s.fine.copy()
    if two:
        leg = s.soft(s.w('thigh', 'shin', 'foot') * (1 - step(s.w('sk'), .1, .3)), 1.5) * (1 - metal) * (1 - glow); dark = leg * (1 - step(s.wide(s.l0, 2 * s.cm), .085, .135)) * (1 - blood); foot = s.at['footL'][1] * 100 / s.k; knee = s.at['shinL'][1] * 100 / s.k; top = foot + (knee - foot) * (.35 + .35 * ((h >> 9) % 7) / 6)
        if o.get('legs', 1): boot = dark * (1 - step(s.y, top - .8, top + .8)); s.ground(dark * (1 - boot), pick(CLOTH, 3), .9, .1, .9, 0, .09, seed=h % 50); s.ground(boot, pick(BOOT, 6), .9, .1, .74, 0, .08, seed=h % 50); s.worn(boot, 1.5, .7); s.worn(dark * (1 - boot) * (1 - step(np.abs(s.y - knee), 5, 11)) * step(s.N[..., 2], .2, .6), 1.35); s.over(boot * (1 - step(np.abs(s.y - top), .5, 1.1)) * .55, (.05, .035, .028), .85, 0)
    # ---- folds: long ones that fall, each with a light edge and a dark valley; on what is rough, not on faces and hands
    bare = np.clip(s.w('head', 'neck', 'hand', 'fing', 'tip', 'foot') if two else s.w('head', 'jaw') , 0, 1); cloth = s.soft(rough * (1 - bare) * (1 - step(s.l0, .55, .70)), 1.2) * o.get('folds', 1)
    if two:
        f = s.noise(5.2, 210, 2, (1, .09, 1)) + .5 * s.noise(11, 211, 2, (1, .15, 1)); f = np.clip(f * 2.1, -1, 1); hang = .45 + .55 * (1 - step(s.y / 100, .95, 1.35)); s.B = np.clip(s.B * (1 + .60 * f * cloth * hang)[..., None], 0, 1); s.bump(cloth * hang, f * .9 * o.get('deep', 1)); s.bump_ = True
    else: f = s.noise(9, 212, 3); s.B = np.clip(s.B * (1 + .20 * f * rough)[..., None], 0, 1)
    # ---- where it has been
    hi = float(np.percentile(s.y[s.m], 99)); s.mud(hi * .16, '#4a3c2c', .75, h % 40, (1 - glow)); low = (1 - step(s.y / hi, .05, .48)) * .26 * (1 - glow) * rough; s.B *= (1 - low)[..., None]; s.dust(rough * (1 - bare) * step(s.y / hi, .55, .75), '#85796a', .30, h % 40); s.deepen(1 - glow, .38)
    o.get('more', lambda s: None)(s)


def load(n): FP.FROM[n] = FROM.get(n, SRC); return Foe(n)
def one(n):
    try: s = load(n); paint(s); s.finish(); return n, ''
    except Exception as e: return n, f'{type(e).__name__}: {e}'


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    if a[0] == 'list': print(' '.join(who()))
    elif a[0] == 'try':
        from PIL import Image
        s = load(a[1]); A = FP.sheet(s, None, [0, 180]); paint(s); B = FP.sheet(s, None, [0, 180]); im = Image.new('RGB', (max(A.width, B.width), A.height + B.height)); im.paste(A, (0, 0)); im.paste(B, (0, A.height)); im.save(a[2], quality=90)
    else:
        from multiprocessing import Pool
        jobs = 6
        if '--jobs' in a: i = a.index('--jobs'); jobs = int(a[i + 1]); del a[i:i + 2]
        with Pool(min(jobs, len(a))) as P: R = list(P.imap_unordered(one, a, 1))
        bad = [r for r in R if r[1]]; print(f'{len(R) - len(bad)} painted, {len(bad)} not'); [print('  ', *r) for r in bad]; sys.exit(bool(bad))
