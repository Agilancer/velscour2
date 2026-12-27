"""Looking at foes on the painter's table: ruler pictures and measurements for the recipes in foebook.py. Nothing here writes a model.

    . tools/meshy/env.sh
    $PY tools/forge/foelook.py map out.jpg <name>[:height of the head[:half the picture]] ...    the old paint with the ruler: front, side, back, head from in front and from 50 degrees. Read places off it
    $PY tools/forge/foelook.py try out.jpg <name>[:height[:half]] ...                            the same, painted by its recipe; prints how light it is in the middle, in its darks and in its lights
    $PY tools/forge/foelook.py head out.jpg <name>[:height[:half]] ...                           the head alone from four sides, large, old paint
    $PY tools/forge/foelook.py at <name> <yaw>:<x>:<y> ...                                       what lies at these places of the ruler: place in space, colour, metal, roughness, part of the body
    $PY tools/forge/foelook.py parts out.jpg <name> ...                                          the parts of the body in colours, the weight of the skirt bones, metal and roughness: what a mask can be cut from
About 10 to 20 seconds a foe on a free machine. Heights and halves in centimetres of the ruler (a neck stands at 150)."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import foepaint as FP, foebook


def beside(I):
    o = Image.new('RGB', (sum(i.width for i in I), max(i.height for i in I))); x = 0
    for i in I: o.paste(i, (x, 0)); x += i.width
    return o
def under(R, out):
    o = Image.new('RGB', (max(r.width for r in R), sum(r.height + 4 for r in R))); y = 0
    for r in R: o.paste(r, (0, y)); y += r.height + 4
    o.save(out, quality=88); print(out, o.size)
def ask(a, half=20): n, *q = a.split(':'); return n, float(q[0]) if q and q[0] else None, float(q[1]) if len(q) > 1 else half


def heads(s, yaws, cy, h, px, grid):
    V = s.X[s.part['head'] > .6]; cy = V[:, 1].mean() if cy is None else cy; c = V.mean(0); I = []
    for y in yaws: x = (c @ FP.view(y).T)[0]; I.append(FP.sheet(s, None, [y], (x - h, x + h, cy - h, cy + h), px, grid))
    return I


def table(a, H=560, painted=False):
    n, cy, h = ask(a); s = FP.Foe(n); painted and foebook.BOOK[n](s); y = s.X[..., 1][s.m]; g = 999 if painted else 10; I = [FP.sheet(s, None, [0, 90, 180], None, H / (y.max() + 5 - min(0, y.min())), g)] + heads(s, (-20, 50) if painted else (0, 50), cy, h, H / 2 / h, 999 if painted else 5); l = (s.B @ FP.LUM)[s.m]
    print(n, 'dots to a centimetre %.1f, light %.2f, darks %.2f, lights %.2f' % (s.cm, np.median(l), np.quantile(l, .1), np.quantile(l, .95))); return beside(I)


def parts(n, H=250):
    C = np.array([[.8, .7, .6], [1, 1, .2], [.2, .8, .2], [.2, .5, .9], [.9, .3, .9], [.9, .5, .1], [1, 0, 0], [0, 1, 1]]); s = FP.Foe(n); X = np.abs(s.V) * 100 / s.k; b = (-X[:, [0, 2]].max() - 3, X[:, [0, 2]].max() + 3, -2, s.V[:, 1].max() * 100 / s.k + 3); I = []
    for B, y in ((np.clip(sum(s.part[k][..., None] * C[i] for i, k in enumerate(s.part)), 0, 1), [0, 180]), (np.repeat(s.w('sk')[..., None], 3, -1), [0, 180]), (np.dstack([s.O0[..., 2], s.O0[..., 1], s.O0[..., 0]]), [0])): s.B = B; I.append(FP.sheet(s, None, y, b, H / b[3], 999))
    o = beside(I); ImageDraw.Draw(o).text((2, 2), n, fill=(255, 255, 0)); return o


if __name__ == '__main__':
    what, *a = sys.argv[1:] or ['']
    if what in ('map', 'try'): under([table(q, painted=what == 'try') for q in a[1:]], a[0])
    elif what == 'head': under([beside(heads(FP.Foe(ask(q)[0]), (0, -40, 90, 180), ask(q)[1], ask(q)[2], 440 / 2 / ask(q)[2], 5)) for q in a[1:]], a[0])
    elif what == 'parts': under([parts(q) for q in a[1:]], a[0])
    elif what == 'at':
        s = FP.Foe(a[0])
        for q in a[1:]: c = s.spotted(*[float(v) for v in q.split(':')]); m = s.m & (np.linalg.norm(s.X - c, axis=-1) < 3); print(q, 'place', c.round(0), 'colour', s.B0[m].mean(0).round(2), 'light %.2f sat %.2f hue %.0f metal %.2f rough %.2f skirt %.1f' % (s.l0[m].mean(), s.sat0[m].mean(), (np.median(s.hue0[m]) + 180) % 360 - 180, s.O0[m][:, 2].mean(), s.O0[m][:, 1].mean(), s.w('sk')[m].mean()), max(s.part, key=lambda k: s.part[k][m].mean()))
    else: sys.exit(__doc__)
