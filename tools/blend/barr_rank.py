"""The rank and file of the Abandoned Barracks: who still falls in when the drum beats (barr_wear.py has what they are issued with, flesh.py who is in it)."""
from barr_wear import *
import flesh as M
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
def palm(at, q, k=1.):
    """The middle of a closed hand, and which way the thing in it lies: across the knuckles, forwards."""
    e, h = at['fore' + q], at['hand' + q]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; return h + (d * .066 - u * .026) * k, f, d, u


@make
def rank_and_file():
    """He froze at attention, and he was told that nobody falls out until the roll has been called. His hands have grown on to the musket."""
    T = Thing('rank_and_file', 201, body=1, sat=.86, light=1.0, blood=.20, height=1.86, S=1024, out=1024, land=('hoar', .16), fingers=0); g = T.g; at = T.at = joints(1.86, .94, 1.04, 1.03, .50, -.02, neck=.96); k = at['neck'][1] / 1.56
    q = man(T, at, wide=.94, deep=.92, gaunt=.72, bulk=.92, tris=5200, stuff=SKIN, head=dict(mouth=.42, nose=.60, eyes=.75, gaunt=.95, ears=(1, 0), brow=1.15, jaw=1.05, long=1.06), hands=dict(L=dict(curl=.62, splay=.06), R=dict(curl=1.0, splay=.02)), feet=None, claws=.002, seed=5)
    p, hk, m = q.head; teeth(T, p, hk, m, n=8, gone_=.35); livid(T, at, k, (.13, .13, .17), .55, (.075, .068, .066))
    bare(T, shows(at, k)); V, F = jacket(T, at, wide=.94, deep=.94, folds=.007, tris=2500, seed=11, rest=(.97, 1.)); L = garb(T, at, 'barr_drill', trunk=(-.07, -.012, .020), legs=(.096, .070, .050), wide=.94, folds=.010, tris=1900, seed=12, rest=(1., .72)); H = at['hips'][1]
    tails(T, at, [(V, F), L], seed=13, long=.50, torn=.36); collar(T, at, k=k); cuffs(T, at, .052, k=k); boards(T, at, k, fringe=False); belts(T, at, V, F, .050); buttons(T, V, F, [at['neck'][1] - .06 * k - i * .052 * k for i in range(7)], (-.052 * k, .052 * k), k)
    spats(T, at, .30, .074, k, seed=14); pack(T, at, V, F, '17', k); shako(T, p, hk, no='17', tilt=(-3, 0, 4), h=.165, broken=(.9, .5))
    c, f, d, u = palm(at, 'R', k); musket(T, c - f * .50 * k, c + f * .92 * k, u, 'handR', k); T.coil(c, f, .032 * k, 2, .006 * k, bone='handR', stuff='barr_linen')
    # what killed him, long before the frost: a ball through the coat, and he kept his place
    s, n = body_front(V, F, at['chest'][1] - .06 * k, .085 * k); T.spot(s, .020 * k, (.012, .008, .008), 1, .9); bleed(T, s + n * .004, (0, -1, .1), .040 * k, .34 * k, 4); bleed(T, at['handR'] + d * .02, d, .03 * k, .10 * k, 3)
    return T
