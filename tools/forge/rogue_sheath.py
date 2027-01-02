"""The Rogue's sheath, out of numbers like the Ninja's (ninja_arms.py does the building): dark leather, iron mouth and tip, a seam, two straps.
    py tools/forge/rogue_sheath.py [out=...]       -> assets/models/w_rogue_sheath.glb
One for all her daggers, in their own frame: grip at 0,0,0, blade along +Y. The mouth is at y = .098, under every guard; 6.4 cm wide inside, for the widest of them."""
import os, sys
import numpy as np
import ninja as J, ninja_arms as W, ninja_paint as C
from ninja_shapes import sst, cham, smax, noise
sq = W.sq
TOP, END = .098, .402
def half(y): t = np.clip((y - TOP) / (END - TOP), 0, 1); return .0365 - .0135 * t - .017 * np.clip((t - .72) / .28, 0, 1) ** 1.7, .0135 - .0035 * t - .003 * np.clip((t - .8) / .2, 0, 1)
def skin(p, more=0.): a, b = half(p[:, 1]); return sq(p[:, 0], p[:, 2], a + more, b + more, 2.3)
def body(p): y = p[:, 1]; return smax(skin(p) - .0008 * np.exp(-(p[:, 0] / .010) ** 2) * (p[:, 2] < 0), np.maximum(TOP + .004 - y, y - END + .006), .002)
def mouth(p): x, y, z = p.T; d = skin(p); g = .0020 * np.exp(-((y - TOP - .029) / .0016) ** 2); o = np.maximum(TOP - y, y - TOP - .036 - .016 * np.clip(1 - np.abs(x) / .020, 0, 1)); hole = np.maximum(sq(x, z, .0315, .0080, 2.2), y - TOP - .026); return np.maximum(np.maximum(cham(d - .0020 + g, o, .003), -(d + .009) * (y > TOP + .028)), -hole)
def end(p): x, y, z = p.T; d = skin(p); return np.maximum(cham(d - .0020, np.maximum(END - .062 + .55 * np.abs(x) - y, y - END), .003), -(d + .006) * (y < END - .03)) * .9
def bands(p): x, y, z = p.T; d = skin(p); return np.minimum(*[np.maximum(cham(d - .0040, np.abs(y - c + .10 * x) - .0095, .0025), -(d + .001)) for c in (.172, .262)])
def cord(p):
    """The seam down the front: one thong, in and out."""
    x, y, z = p.T; z = -z; a, b = half(y); u = (y / .0125) % 1 - .5; return np.maximum(np.hypot(np.hypot(np.abs(x) - .0035 - .0035 * np.abs(u) * 2, z - b - .0012) - .0005, 0) - .0019, np.maximum(np.maximum(.142 - y, y - .338), .0006 - .0125 * (.5 - np.abs(u))) )
def rings(p):
    """Two rivets on each strap. What shows is -Z: she hangs them with their backs to her."""
    x, y, z = p.T; z = -z; d = np.full(len(p), 9., np.float32)
    for c in (.172, .262):
        for s in (-1, 1): X = s * .0175; d = np.minimum(d, np.sqrt((x - X) ** 2 + (y - c + .10 * X) ** 2 + ((z - half(y)[1] - .0025) * 1.5) ** 2) - .0042)
    return d
W.SETS['sheath'] = {'body': (body, 560, 1.), 'mouth': (mouth, 420, 1.3), 'end': (end, 260, 1.2), 'bands': (bands, 320, 1.), 'cord': (cord, 700, 1.2), 'rings': (rings, 260, .8)}
HIDE, IRON, WORN = C.c_(.165, .108, .074), C.c_(.40, .385, .37), C.c_(.38, .26, .17)
def paint(n, p, g, bend, o):
    n1, n2, n3 = noise(p, 14, 1, 3), noise(p, 60, 2, 3), noise(p, 220, 3, 2); Z = len(p); L = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[:, None]; tone = lambda c, a: np.tile(c, (Z, 1)) * (1 + a)[:, None]
    hollow = sst(-.02, -.14, bend); edge = np.clip(sst(.03, .15, bend + .04 * n2 + .03 * n3) * (.7 + .5 * n2), 0, 1); deep = sst(.75, .3, o); m = np.zeros(Z)
    if n in ('mouth', 'end', 'rings'): B = tone(IRON, .14 * n1 + .16 * n2); r = .46 + .10 * n2 + .2 * hollow - .08 * edge; m = np.full(Z, .85); B = L(B, C.SOOT, .75 * hollow + .5 * deep); B = L(B, C.EDGE, edge * .7)
    else: c = HIDE * (1. if n == 'body' else 1.35 if n == 'bands' else 2.1); B = tone(c, .20 * n1 + .22 * n2 + .08 * n3); r = .66 + .10 * n2; B = L(B, C.SOOT * .7, .65 * hollow + .45 * deep); B = L(B, WORN, edge * .6)
    return np.clip(B, .012, 1), np.clip(r, .12, .95), np.clip(m, 0, 1), None, np.zeros((Z, 3))
W.paint, W.grain = paint, lambda n, p: (.00016 * noise(p, 160, 12, 2) + (.00022 * noise(p, 420, 4, 2) if n in ('body', 'bands') else 0)).astype(np.float32)
if __name__ == '__main__': W.main('sheath', next((a[4:] for a in sys.argv if a.startswith('out=')), os.path.join(J.ROOT, 'assets', 'models', 'w_rogue_sheath.glb')))
