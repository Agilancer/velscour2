"""The Hanging Ossuary: those who live in it and do not walk. The hanged one on his rope, the coffin that goes on the arms of who is in it, the shroud that sails. Each has a skeleton of its own (T.at, T.kin, T.tips, T.rig); how they move is in src/lands/hanging_ossuary/swinging.js."""
from hanging import *
from crowfield import wheel
from flesh import *
from wear import *
import os, intake_names as IN
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
def split(T, i, bone, w=.5):
    """Cuts what hangs on one bone (more than w of it) out of a skin that lies on all of them, and gives it that bone's name: so nothing beside it can pull at it."""
    p = T.P[i]; k = p['W'][:, [list(IN.TREE).index(b) for b in bone]].sum(1); F = p['F']; m = k[F].mean(1) > w
    def part(f): u, j = np.unique(f, return_inverse=True); return p['V'][u], j.reshape(-1, 3)
    a, b = part(F[~m]), part(F[m]); q = dict(p); p['V'], p['F'], p['W'], p['U'] = a[0], a[1], None, None; q['V'], q['F'], q['W'], q['U'] = b[0], b[1], None, None; return q


def lift(T, y):
    """Everything of it so much higher: bodies are built standing on the floor, and these do not stand."""
    d = V3(0, y, 0); seen = set()
    for p in T.P:
        p['V'] = p['V'] + d
        for k in ('fine', 'full'):
            if p.get(k) is not None: p[k] = (p[k][0] + d, p[k][1])
    T.spots = [[s[0], s[1] + y, s[2], s[3], s[4] + y, *s[5:]] for s in T.spots]; T.at = {b: p + d for b, p in T.at.items()}; T.tips = {b: p + d for b, p in T.tips.items()}; return T


# ------------------------------------------------------------------------------------------------ the hanged one
@make
def hanged_one():
    """They let him down by the neck because they had run out of boxes. The rope held, and so, in the end, did he."""
    T = Thing('hanged_one', 301, body=1, sat=.70, light=1.0, blood=.55, height=2.30, scale=1.9); g = T.g; at = joints(1.84, .94, 1.04, 1.0, .62, .02, neck=1.75, ahead=.02); at['head'] = at['head'] + [-.035, -.02, .03]; T.at = at; N = at['neck']; K = N + V3(.052, .115, -.030)                      # where the knot sits: under the left ear
    at['noose'] = N + V3(0, .02, -.02); at['slack'] = K; at['slack2'] = K + UP * .34; at['slack3'] = K + UP * .68; at['rope'] = V3(K[0], 3.0, K[2]); T.tips = {'rope': V3(K[0], 14, K[2]), 'head': at['head'] + [0, .2, .02], 'handL': at['handL'] + unit(at['handL'] - at['foreL']) * .17, 'handR': at['handR'] + unit(at['handR'] - at['foreR']) * .17, 'footL': at['footL'] + [.02, -.13, .12], 'footR': at['footR'] + [-.02, -.13, .12]}
    kin = {'noose': None, 'slack': 'noose', 'slack2': 'slack', 'slack3': 'slack2', 'rope': 'slack3', 'neck': 'noose', 'head': 'neck', 'chest': 'neck', 'spine': 'chest', 'hips': 'spine'}
    for q in 'LR': kin.update({'clav' + q: 'chest', 'arm' + q: 'clav' + q, 'fore' + q: 'arm' + q, 'hand' + q: 'fore' + q, 'thigh' + q: 'hips', 'shin' + q: 'thigh' + q, 'foot' + q: 'shin' + q})
    T.at = at = {b: at[b] for b in kin}; T.kin, T.rig = kin, 'hung'; R = turn((26, 14, 34)).T
    q = man(T, at, .94, 1.0, gaunt=.8, bulk=.92, belly=.35, tris=5600, stuff='hung', head=dict(mouth=1.15, nose=1., eyes=1., gaunt=.55, R=R, up=.085, ahead=.03, long=1.04), hands=dict(L=dict(curl=.45, splay=.16), R=dict(curl=.95, splay=.05)), feet=dict(out_=.10), neck=.80, claws=.007, seed=3)
    p = q.p; i0 = next(i for i, x in enumerate(T.P) if x.get('full') is not None); T.P.append(split(T, i0, ['head'], .42)); T.P[-1]['bone'] = 'neck>head'; teeth(T, p, 1.0, 1.15, gone_=.25)
    # the tongue, as black as a boot, and what the eyes have done
    T.add(tube(spline([p(0, -.070, .060), p(.004, -.082, .100), p(.010, -.105, .118), p(.014, -.135, .112), p(.015, -.158, .100)], 3), [.014, .017, .019, .019, .018, .018, .017, .016, .016, .015, .013, .010, .004], 8, flat=.55), 'tongue', bone='head'); [T.add(lump(.0165, g, p(s * .030, .001, .073), 0, 2), 'eyeball', bone='head') for s in (-1, 1)]; [T.add(lump((.006, .006, .003), g, p(s * .030 + .004, -.001, .0895), 0, 1), 'black', bone='head') for s in (-1, 1)]
    for k in range(64): a = g.uniform(-2.5, 2.5) + math.pi; e = g.uniform(.2, 1.3); r = V3(math.sin(a) * math.cos(e) * .074, .022 + math.sin(e) * .076, math.cos(a) * math.cos(e) * .090 - .012); b = p(*r); d = unit(b - p(0, .02, -.01)); l = g.uniform(.12, .24); T.add(tube([b - d * .004, b + d * .020 - UP * .02, b + d * .030 - UP * l * .5, b + d * .024 - UP * l], [.0050, .0046, .0036, .001], 3, flat=.4), 'black', bone='head')
    # the noose: twice round, let into the neck, thirteen turns, and the end of it over his shoulder
    n = N + V3(-.010, .062, .006); T.add(tube([n + V3(math.cos(a) * .066, .040 * math.cos(a) + .010 * a / TAU, math.sin(a) * .064) for a in np.linspace(0, TAU * 2, 33)], .0155, 6, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9)), 'hemp', bone='noose'); T.coil(K + [.004, .085, 0], UP, (.030, .028), 8, .0125, bone='slack', stuff='hemp'); [T.rope([K + UP * a, K + UP * (a + b) / 2, K + UP * b], .0165, bone=w, stuff='hemp', k=3, n=6) for a, b, w in ((-.02, .34, 'slack>slack2'), (.33, .69, 'slack2>slack3'), (.68, 3.02 - K[1], 'slack3'))]; T.rope([(K[0], y, K[2]) for y in np.linspace(2.98, 3.1 if os.environ.get('SHORT') else 14, 12)], .0165, bone='rope', stuff='hemp', k=1, n=5); T.rope([K + [.01, .17, 0], K + [.075, .20, -.02], K + [.095, .06, -.03], K + [.10, -.10, -.01]], .012, bone='slack', stuff='hemp', k=2, n=5)
    for k in range(5): a = k / 5 * TAU; T.add(tube([(K[0], 2.94, K[2]), (K[0] + math.cos(a) * .02, 3.0, K[2] + math.sin(a) * .02), (K[0] + math.cos(a) * .05, 3.03 + g.uniform(0, .04), K[2] + math.sin(a) * .05)], [.006, .005, .001], 3), 'hemp', bone='slack3')
    # what they left him: a shirt torn down the front, trousers, one shoe
    v, f = garb(T, at, 'shirting', trunk=(.036, .030, .026), arms=(.070, .054, .050), sides='LR', rest=(.38, 1.), folds=.006, tris=2300, seed=4, extra=lambda C, Q: C.cap(np.array(at['neck']) + [.0, -.04, .16], np.array(at['spine']) + [.02, -.06, .17], .085, .125, .02, -1)); vt, ft = garb(T, at, 'broad', trunk=None, legs=(.098, .078, .074), rest=(1., .62), folds=.006, tris=2000, seed=6, extra=lambda C, Q: C.egg(Q(0, .985, .000), np.array((.158, .125, .124)) * Q.k, None, .05 * Q.k, 1, 'hips')); T.girdle([(vt, ft), (q.V, q.F)], at['hips'] + [0, .075, 0], UP, 1.7, .013, bone='hips', stuff='hemp', tail=.26, start=.3)
    shoe(T, at, 'L', 'shoeleather', tall=.10, r=.050, seed=3); T.spot(at['footR'] + [0, -.05, .06], .11, (.10, .055, .085), .8, .6)
    for s, Q in ((1, 'L'), (-1, 'R')):                                           # he got his hands free, and it did not help
        h, e = at['hand' + Q], at['fore' + Q]; d = unit(h - e); T.coil(h - d * .035, d, (.034, .030), 3, .0095, bone='fore' + Q, stuff='hemp'); o = h - d * .03 + [0, -.03, .02]; T.add(tube(spline([o, o + [s * .02, -.10, .02], o + [s * .01, -.24, .01], o + [s * .02, -.34, .03]], 2), [.0090] * 6 + [.0085], 4), 'hemp', bone='fore' + Q); T.spot(h - d * .035, .06, (.20, .030, .022), .8, .4)
    h, e = at['handR'], at['foreR']; d = unit(h - e); grip = h + d * .085 + V3(0, -.012, .026); shears(T, grip, V3(-.10, -.25, 1), V3(-.2, -1, -.2), 'handR')
    livid(T, at, col=(.13, .065, .105), much=.85); T.spot(p(0, .03, .02), .15, (.150, .105, .125), .88, .5, p(0, -.08, .03)); T.spot(p(0, .10, -.02), .09, (.20, .16, .145), .6, .5); [T.spot(p(s * .03, .0, .070), .036, (.080, .030, .050), .85, .4) for s in (-1, 1)]; [T.spot(p(s * .031, .001, .082), .0165, (.36, .30, .21), 1, .16) for s in (-1, 1)]; [T.spot(p(s * .030 + .004, -.001, .0905), .0055, (.01, .01, .01), 1, .2) for s in (-1, 1)]; T.spot(p(.015, -.13, .11), .05, (.075, .030, .050), .8, .3, p(.005, -.09, .10)); T.spot(at['spine'] + [0, -.03, .12], .16, (.125, .115, .075), .7, .5, at['hips'] + [0, .04, .12]); T.spot(at['chest'] + [0, .16, 0], .24, (.115, .095, .075), .55, .9, at['armL'] + [.05, 0, 0]); T.spot(at['chest'] + [0, .16, 0], .24, (.115, .095, .075), .55, .9, at['armR'] - [.05, 0, 0]); [T.spot(at['clav' + q] + [0, .05, .02], .09, (.14, .095, .105), .8, .5, at['neck'] + [0, .02, 0]) for q in 'LR']; T.spot(at['foreL'], .14, (.10, .085, .07), .7, .9, at['handL']); T.spot(at['foreR'], .14, (.10, .085, .07), .7, .9, at['handR']); T.spot(n + [0, -.02, .05], .06, (.19, .035, .035), .9, .4); T.spot(n + [0, .05, 0], .10, (.17, .075, .125), .55, .6); T.spot(p(0, -.10, .08), .05, (.13, .02, .02), .85, .35, at['chest'] + [0, .02, .12]); T.spot(at['chest'] + [.02, -.12, .12], .10, (.16, .022, .016), .8, .4, at['spine'] + [.03, -.10, .13]); T.spot(at['hips'] + [0, -.02, .05], .16, (.10, .075, .045), .75, .7, at['shinL'] + [0, .05, .05]); T.spot(grip + V3(-.10, -.25, 1) * .28, .12, (.20, .025, .018), .85, .3); return lift(T, .30)
def shears(T, h, d, up, bone):
    """Sheep shears: one bent piece of iron, two blades, honed on the inside."""
    d = unit(d); up = unit(np.asarray(up, float) - d * np.dot(up, d)); n = np.cross(d, up); a = np.asarray(h, float)
    T.add(tube(spline([a + d * .10 + up * .045, a - d * .02 + up * .040, a - d * .11 + up * .040, a - d * .155, a - d * .11 - up * .040, a - d * .02 - up * .040, a + d * .10 - up * .045], 3), .0095, 6, flat=.6), 'nightiron', bone=bone)
    for s in (-1, 1):
        V = []
        for t in np.linspace(0, 1, 7): c = a + d * (.09 + .34 * t) + up * s * (.050 - .050 * t + .012); w = .040 * (1 - t ** 2.4) + .002; V += [c + n * .0035 * s + up * s * w * .45, c - n * .0035 * s + up * s * w * .45, c - up * s * w * .55]
        F = [f for i in range(6) for j in range(3) for f in ((i * 3 + j, i * 3 + (j + 1) % 3, i * 3 + j + 3), (i * 3 + (j + 1) % 3, i * 3 + (j + 1) % 3 + 3, i * 3 + j + 3))]; V = np.array(V); F = np.array(F); T.add((V, fix(V, F), None), 'honed', bone=bone)
