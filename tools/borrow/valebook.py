"""What the things of the Vale are made of (tools/borrow/vale.py builds them). One function to a thing; BOOK names them."""
import math
import numpy as np
from vale import soiled, grain, Heap, B, spline, field, block, turn, TAU
from tools.forge.sdf import noise_points
BOOK = {}
def thing(f): BOOK[f.__name__] = f; return f
def nz(x, y, z=0., s=1., seed=1.): return float(noise_points(np.array([[x, y, z]], float), 0, float(s), float(seed), 3)[0])
M = 'bm/assets/monsters/tripo/'
# attitudes of those who can no longer change theirs
DEAD = dict(
    nod=dict(chest=(12, 0, 4), neck=(22, 0, 6), head=(22, 8, 10), armL=('to', .35, -.92, .25), foreL=('to', .05, -.55, .85), armR=('to', -.42, -.90, .1), foreR=('to', -.25, -.95, .2), thighL=('to', .12, -.98, .12), thighR=('to', -.10, -.99, .02)),
    walk=dict(chest=(8, -8, 0), neck=(14, 0, 0), head=(10, 0, -14), armL=('to', .30, -.80, .55), foreL=('to', -.10, -.20, 1.0), armR=('to', -.30, -.90, -.25), foreR=('to', -.12, -.98, .1), thighL=('to', .05, -.93, .36), shinL=('to', .03, -.98, -.10), thighR=('to', -.05, -.94, -.30), shinR=('to', -.03, -.90, -.44)),
    reach=dict(chest=(16, 0, 0), neck=(-12, 0, 0), head=(-14, 0, 8), armL=('to', .25, .15, .95), foreL=('to', .05, .30, .95), armR=('to', -.30, -.05, .95), foreR=('to', -.05, .18, .98), thighL=('to', .10, -.97, .20), thighR=('to', -.08, -.96, -.22), shinR=('to', -.03, -.95, -.30)),
    hang=dict(chest=(-8, 0, 6), neck=(18, 0, 24), head=(16, 0, 26), armL=('to', .92, .28, .05), foreL=('to', .60, .10, .75), armR=('to', -.75, .62, -.05), foreR=('to', -.35, .90, .25), thighL=('to', .10, -.96, .22), shinL=('to', .02, -.93, -.35), thighR=('to', -.04, -.99, .06), shinR=('to', -.02, -.95, -.28)),
    sit=dict(chest=(6, 0, -5), neck=(20, 0, -6), head=(18, -12, -14), armL=('to', .28, -.78, .52), foreL=('to', -.22, -.12, .96), armR=('to', -.30, -.82, .45), foreR=('to', .10, -.10, .98), thighL=('to', .22, -.12, .96), shinL=('to', .05, -.99, .02), thighR=('to', -.20, -.10, .97), shinR=('to', -.04, -.99, .08)),
    slump=dict(spine=(18, 0, 6), chest=(26, 0, 8), neck=(30, 0, 14), head=(26, 20, 20), armL=('to', .35, -.55, .75), foreL=('to', -.55, -.12, .82), armR=('to', -.25, -.96, .1), foreR=('to', -.10, -.99, .08), thighL=('to', .24, -.10, .96), shinL=('to', .08, -.99, .06), thighR=('to', -.16, -.14, .97), shinR=('to', -.06, -.99, -.06)),
    back=dict(spine=(-10, 0, -4), chest=(-14, 0, -4), neck=(-22, 0, -8), head=(-26, 0, -14), armL=('to', .55, -.82, -.1), foreL=('to', .25, -.95, .15), armR=('to', -.50, -.40, .75), foreR=('to', .10, .35, .92), thighL=('to', .26, -.10, .96), shinL=('to', .04, -.99, .10), thighR=('to', -.24, -.12, .96), shinR=('to', -.03, -.99, .02)),
    bow_=dict(chest=(10, 20, 0), neck=(10, 0, 22), head=(6, 0, 20), armL=('to', .75, -.30, .58), foreL=('to', .05, .50, .86), armR=('to', -.70, -.35, .62), foreR=('to', .72, .10, .68), thighL=('to', .14, -.97, .18), thighR=('to', -.12, -.98, -.06)),
)
MOSS = dict(land=('moss', .26), sat=.75, blood=.12)

# ------------------------------------------------------------------------------------------------ Thornwood Barrow: the hill
def slabs(q, seed, w=5.0, gaps=(), carved=None, roots=2, turf=1, low=3.1):
    """The side of a passage: great slabs on end, small stones packed between them, courses that lean inwards above, and the hill on top."""
    g = q.g; x = -w / 2; k = 0
    q.add(*field(lambda u, v: ((u - .5) * w, v * 4.9, -.34 + .10 * nz(u * 5, v * 5, seed, 1.4)), 14, 12), 'course')
    while x < w / 2 - .2:
        b = min(w / 2 - x, g.uniform(1.25, 1.65)); b = w / 2 - x if w / 2 - x - b < .7 else b; h = low * g.uniform(.88, 1.06)
        if k not in gaps: q.stone(seed * 10 + k, b * .93, h, .62, tris=420, taper=.07, rough=.05, cuts=10, round_=9., at=(x + b / 2, -.05, -.06 + g.uniform(-.05, .05)), rot=(g.uniform(-2, 2), g.uniform(-5, 5), g.uniform(-2.5, 2.5)))
        if carved == k: q.carve((x + b / 2, h * .60, .2), (1, 0, 0), (0, 1, 0), b * .40, reach=.5)
        x += b; k += 1
    y = low * 1.02
    for r in range(3):
        x = -w / 2
        while x < w / 2 - .1: b = min(w / 2 - x, g.uniform(.8, 1.7)); b = w / 2 - x if w / 2 - x - b < .4 else b; q.stone(seed * 100 + r * 10 + int(x * 7 + 40), b * .98, .52, .72 + r * .10, tris=140, taper=.05, rough=.04, cuts=4, at=(x + b / 2, y, .0 + r * .07), rot=(0, g.uniform(-3, 3), g.uniform(-1.5, 1.5)), stuff='granite'); x += b
        y += .48
    if turf:
        q.add(*field(lambda u, v: ((u - .5) * w, y + .02 + .30 * math.sin(v * 1.6) + .10 * nz(u * 6, v * 3, seed + 3., 1.6), .52 - v * 1.1 + .06 * nz(u * 9, 1, seed, 1.)), 16, 4)[0:2], 'turf'); q.fringe(lambda t: (((t - .5) * w * .98, y + .05, .50), (0, -.4, 1)), 70, .34, up=-1)
    for i in range(roots): a = g.uniform(-w * .42, w * .42); q.cane([(a, y + .1, .1), (a + g.normal() * .25, y - .6, .45), (a + g.normal() * .4, y - 1.5, .42), (a + g.normal() * .6, y - 2.5, .34), (a + g.normal() * .8, .4, .52), (a + g.normal() * .9, -.1, .75)], g.uniform(.05, .085), .035, thorns=7)
    return y

@thing
def v_wall_slab(): q = Heap(3); slabs(q, 3, roots=1); return q.bake('v_wall_slab', dict(MOSS, light=.98), kind='t_wall')
@thing
def v_wall_spiral(): q = Heap(5); slabs(q, 5, carved=1, roots=2); return q.bake('v_wall_spiral', dict(MOSS, light=1.02), kind='t_wall')
@thing
def v_wall_briar():
    """Where the thorns came through: they carry the stones now."""
    q = Heap(8); slabs(q, 8, gaps=(1,), roots=1); g = q.g
    for i in range(7): a = -.55 + i * .22; q.cane([(a * .8, 1.2 + g.uniform(-.8, 1), -.42), (a * 1.1, 1.4 + g.uniform(-.7, .9), .15), (a * 1.6 + g.normal() * .3, 1.2 + g.uniform(-.6, 1.4), .55), (a * 2.4 + g.normal() * .4, 1. + g.uniform(-.8, 1.6), .62), (a * 3.0 + g.normal() * .4, .9 + g.uniform(-.9, 1.8), .5)], g.uniform(.06, .11), .03, thorns=8, hips=1)
    return q.bake('v_wall_briar', dict(MOSS, light=.98), kind='t_wall')
@thing
def v_wall_grave():
    """A hole for one, and the one is still in it: the thorns stood him up."""
    q = Heap(12); g = q.g; slabs(q, 12, gaps=(1,), roots=0); q.add(*field(lambda u, v: ((u - .5) * 1.7, .1 + v * 2.9, -.30 - .28 * math.sin(u * 3.14) * math.sin(min(1, v * 1.4) * 1.57)), 8, 8), 'dirt'); q.stone(77, 1.9, .34, .8, tris=160, at=(0, 2.85, .05), taper=.02, cuts=4)
    q.take(M + 'dawn_boneking', 2.0, (-.03, .05, .16), (0, 4, 0), 2600, pose=DEAD['nod'], look=lambda c: c * [.86, .84, .70])
    for i in range(6): s = 1 if i % 2 else -1; y0 = .3 + i * .36; q.cane([(s * .78, y0 - .3, -.2), (s * .45, y0 + .05, .32), (0, y0 + .16, .40 - .02 * i), (-s * .42, y0 + .30, .22), (-s * .74, y0 + .46, -.18)], .055 + .012 * g.random(), .04, thorns=9)
    return q.bake('v_wall_grave', dict(MOSS, light=1.0, blood=.25), kind='t_wall')
@thing
def v_post_slab():
    q = Heap(21); g = q.g; q.stone(211, 1.0, 3.5, .92, tris=420, taper=.12, at=(0, -.05, 0)); y = 3.35
    for i in range(4): q.stone(220 + i, 1.12 + .03 * i, .56, 1.06, tris=140, taper=.04, cuts=5, at=(g.normal() * .03, y, 0), rot=(0, g.uniform(0, 90), 0)); y += .52
    return q.bake('v_post_slab', dict(MOSS, light=.98), kind='t_column', out=512)
@thing
def v_post_briar():
    q = Heap(24); g = q.g; q.stone(240, .92, 3.3, .86, tris=360, taper=.16, at=(0, -.05, 0), rot=(2, 20, -3)); y = 3.1
    for i in range(4): q.stone(250 + i, 1.05, .56, 1.0, tris=120, taper=.04, cuts=5, at=(g.normal() * .04, y, 0), rot=(0, g.uniform(0, 90), 0)); y += .52
    for j in range(3): p = j * TAU / 3; q.cane([(math.cos(p + i * .62) * (.62 + .1 * (i == 0)), -.05 + i * .62, math.sin(p + i * .62) * (.60 + .1 * (i == 0))) for i in range(9)], .075, .04, thorns=8, hips=.8)
    return q.bake('v_post_briar', dict(MOSS, light=.98), kind='t_column', out=512)

# ------------------------------------------------------------------------------------------------ the stones outside
@thing
def v_menhir_a(): q = Heap(31); q.stone(311, 1.15, 3.5, .72, tris=900, taper=.30, rough=.05, cuts=9, at=(0, -.15, 0), rot=(3, 0, -4)); q.carve((-.02, 1.9, .2), (1, 0, 0), (0, 1, 0), .44, reach=.6); q.carve((.05, .95, .2), (1, 0, 0), (0, 1, 0), .32, reach=.6); q.fringe(lambda t: ((math.cos(t * TAU) * .62, 0, math.sin(t * TAU) * .42), (math.cos(t * TAU), 0, math.sin(t * TAU))), 60, .34); return q.bake('v_menhir_a', dict(MOSS, land=('moss', .34)), out=512)
@thing
def v_menhir_b(): q = Heap(34); q.stone(341, 1.5, 2.5, .62, tris=700, taper=.42, rough=.06, cuts=10, at=(0, -.12, 0), rot=(-5, 0, 6)); q.carve((0, 1.35, .2), (1, 0, 0), (0, 1, 0), .46, 'rings', reach=.6); q.fringe(lambda t: ((math.cos(t * TAU) * .8, 0, math.sin(t * TAU) * .40), (math.cos(t * TAU), 0, math.sin(t * TAU))), 50, .32); return q.bake('v_menhir_b', dict(MOSS, land=('moss', .36)), out=512)
@thing
def v_stonelamp():
    """A hollowed stone with fat in it: what they had for light, and it still burns."""
    q = Heap(37); g = q.g; q.stone(371, .62, 1.05, .58, tris=300, taper=.10, cuts=8, at=(0, -.05, 0)); q.mesh(B.lathe([(1e-3, .0), (.24, .02), (.40, .16), (.42, .24), (.34, .24), (.26, .15), (1e-3, .12)], 14), 'granite', (0, .96, 0)); q.mesh(B.lathe([(1e-3, .02), (.30, .02), (.31, .0)], 12), 'wax', (0, 1.16, 0))
    for i in range(5): a = i * 1.3; q.candle((math.cos(a) * .17 * (i > 0), 1.16, math.sin(a) * .17 * (i > 0)), .035, .17)
    for i in range(7): a = i * .9; q.mesh(B.tube([(math.cos(a) * .40, 1.18, math.sin(a) * .40), (math.cos(a) * .43, 1.08 - g.uniform(0, .12), math.sin(a) * .43), (math.cos(a) * .37, .9 - g.uniform(0, .3), math.sin(a) * .37)], [.03, .035, .012], 5), 'wax')
    q.carve((0, .55, .2), (1, 0, 0), (0, 1, 0), .22, reach=.4); return q.bake('v_stonelamp', dict(MOSS, land=('moss', .18)), out=512)

@thing
def v_kingstone():
    """The tallest stone in the wood, and the best man on it: the briars carried him up there."""
    q = Heap(41); g = q.g; q.stone(411, 2.3, 9.2, 1.5, tris=1500, taper=.34, rough=.05, cuts=12, at=(0, -.4, 0), rot=(4, 0, -5)); [q.carve((-.05 + .16 * i, 6.9 - i * 1.55, .3), (1, 0, 0), (0, 1, 0), .74 - i * .06, ('spiral', 'rings', 'spiral', 'zigzag')[i], reach=1.0, deep=.7) for i in range(4)]
    for j in range(5): p = j * TAU / 5; n = 13; q.cane([(math.cos(p + i * .46) * (1.42 - i * .05 + .35 * (i == 0)) + i * .055, -.1 + i * .58, math.sin(p + i * .46) * (1.08 - i * .035 + .35 * (i == 0)) + i * .03) for i in range(n - j)], .13 - .01 * j, .05, thorns=6, long=.17, hips=.5)
    for i in range(12): a = i * TAU / 12; q.cane([(math.cos(a) * 1.3, -.1, math.sin(a) * 1.0), (math.cos(a) * 2.0, .6 + g.random() * .5, math.sin(a) * 1.7), (math.cos(a + .3) * 2.7, .5 + g.random() * .4, math.sin(a + .3) * 2.3), (math.cos(a + .4) * 3.1, -.1, math.sin(a + .4) * 2.7)], .075, .03, thorns=7)
    q.take(M + 'possessed_man_1', 1.95, (.22, 4.3, .98), (4, 6, -4), 3000, pose=DEAD['hang'], big=True, look=lambda c: c * [.80, .82, .62])
    for i in range(5): y = 4.5 + i * .33; s = 1 if i % 2 else -1; q.cane([(s * 1.05, y - .35, .35), (s * .62 + .2, y, 1.22), (.2, y + .12, 1.42), (-s * .5 + .2, y + .28, 1.2), (-s * .95, y + .5, .3)], .07, .05, thorns=8)
    return q.bake('v_kingstone', dict(MOSS, land=('moss', .30), blood=.35), tris=1, out=1024)
@thing
def v_mouth():
    """The door of the hill: two stones, one across, and the hill leaning on it. Whoever goes in goes under."""
    q = Heap(44); g = q.g; w = 2.75
    for s in (-1, 1): q.stone(441 + s, 1.25, 3.7, 1.15, tris=560, taper=.10, cuts=8, at=(s * w, -.1, .0), rot=(2, s * 6, s * 2)); q.carve((s * w, 2.35, .3), (1, 0, 0), (0, 1, 0), .45, reach=.8, deep=.7); q.carve((s * w, 1.25, .3), (1, 0, 0), (0, 1, 0), .34, reach=.8, deep=.7)
    q.stone(446, 7.6, 1.15, 1.5, tris=640, taper=.04, rough=.05, cuts=9, at=(.1, 3.38, .02), rot=(0, 0, 1.6)); q.carve((0, 3.98, .5), (1, 0, 0), (0, 1, 0), .5, 'spiral', reach=1.0, deep=.7); [q.carve((s * 1.25, 3.98, .5), (1, 0, 0), (0, 1, 0), .42, 'rings', reach=1.0, deep=.7) for s in (-1, 1)]
    q.add(*field(lambda u, v: ((u - .5) * 9.6, max(-.1, (4.35 + .95 * math.sin(u * 3.14) - (abs(u - .5) * 2) ** 3 * 2.6) * 1. + .16 * nz(u * 7, v * 5, 4.) - .30 * (1 - v) ** 2 - .9 * v ** 2), .85 - v * 2.3 + .12 * nz(u * 9, v * 4, 9.)), 26, 8), 'turf')
    q.fringe(lambda t: (((t - .5) * 8.8, 4.12 + .95 * math.sin(t * 3.14) - (abs(t - .5) * 2) ** 3 * 2.6, .84), (0, -.3, 1)), 150, .42, up=-1)
    for s in (-1, 1): q.add(*field(lambda u, v: (s * (w + .55 + u * 1.7), (3.6 - u * 1.6 - (u > .7) * (u - .7) * 5) * (1 - v) * 1.02 + .1 * nz(u * 5, v * 5, 3.), .42 - .5 * u + .22 * math.sin(v * 3) + .14 * nz(u * 6, v * 6, 7.)), 8, 9), 'course' )
    for i in range(9): x = -3.4 + i * .85; q.cane([(x, 4.6, -.2), (x + g.normal() * .3, 4.7, .75), (x + g.normal() * .5, 4.0 + g.random() * .5, 1.05), (x + g.normal() * .6, 3.4 + g.random() * .6, .98)], .075, .03, thorns=8, hips=1)
    for s in (-1, 1):
        for i in range(3): q.cane([(s * (3.9 - i * .3), -.1, .9), (s * (3.3 - .2 * i), 1.0, .92), (s * (2.9 + .3 * i), 2.1, .85), (s * (3.0 - .3 * i), 3.2, .95), (s * (2.3 - .5 * i), 3.8, 1.05)], .10, .05, thorns=7)
    return q.bake('v_mouth', dict(MOSS, land=('moss', .24)), out=1024)

# ------------------------------------------------------------------------------------------------ thorns
@thing
def v_thornbank():
    """What the wood has instead of a fence: canes as thick as an arm, plaited by nobody."""
    q = Heap(51); g = q.g; w = 4.3; q.add(*field(lambda u, v: ((u - .5) * w, .52 * math.sin(v * 3.14) * (.8 + .5 * nz(u * 4, 1, 3.)) - .06, (v - .5) * 1.5), 16, 7), 'dirt')
    for i in range(17):
        x = g.uniform(-w / 2, w / 2); d = 1 if g.random() < .5 else -1; l = g.uniform(1.3, 2.6); h = g.uniform(.7, 1.35); z = g.uniform(-.35, .35); q.cane([(x, 0, z), (x + d * l * .22, h * .75, z + g.normal() * .22), (x + d * l * .55, h, z + g.normal() * .3), (x + d * l * .85, h * .6, z + g.normal() * .35), (x + d * l, -.05, z + g.normal() * .35)], g.uniform(.045, .095), .03, thorns=8, k=3, n=5, hips=.7, leaves=2.2)
    q.fringe(lambda t: (((t - .5) * w, .02, (.62 if g.random() < .5 else -.62)), (0, .2, 1)), 46, .36); return q.bake('v_thornbank', dict(MOSS, land=('moss', .20)), out=512)
@thing
def v_thorntree(name='v_thorntree', seed=54, h=6.6, stems=5, lean=.6):
    """Three or four briars that decided to be a tree."""
    q = Heap(seed); g = q.g; crown = []
    for j in range(stems):
        p = j * TAU / stems; r = .34; P = [(math.cos(p) * .75, -.15, math.sin(p) * .75)]
        for i in range(1, 7): t = i / 6; a = p + t * 4.2; P.append((math.cos(a) * r * (1 - t * .35) + lean * t * t * 1.4, t * h * .62, math.sin(a) * r * (1 - t * .35) + lean * t * .5))
        a = p + 4.6 + g.normal() * .3; e = P[-1]; out = g.uniform(1.4, 2.4); P += [(e[0] + math.cos(a) * out * .45, e[1] + h * .20, e[2] + math.sin(a) * out * .45), (e[0] + math.cos(a) * out, e[1] + h * .26 * g.uniform(.7, 1.2), e[2] + math.sin(a) * out), (e[0] + math.cos(a) * out * 1.45, e[1] + h * .10, e[2] + math.sin(a) * out * 1.45)]; crown.append(q.cane(P, g.uniform(.15, .21), .045, thorns=3.4, long=.19, k=3))
    for P in crown:
        for _ in range(4): b = P[g.integers(len(P) * 5 // 9, len(P) - 1)]; a = g.uniform(0, TAU); l = g.uniform(.9, 1.9); q.cane([b, b + np.array([math.cos(a) * l * .4, l * .35, math.sin(a) * l * .4]), b + np.array([math.cos(a) * l * .85, l * .25, math.sin(a) * l * .85]), b + np.array([math.cos(a) * l * 1.1, -l * .25, math.sin(a) * l * 1.1])], .05, .014, thorns=6, k=3, n=4, leaves=5, hips=1)
    return q.bake(name, dict(MOSS, land=('moss', .22)), out=512)
@thing
def v_thorntree_b(): return v_thorntree('v_thorntree_b', 57, 5.2, 4, -.8)
@thing
def v_thornspear():
    """One of those that come up out of the floor when the wood shuts a door."""
    q = Heap(58); g = q.g
    for j in range(5): p = j * TAU / 5 + .3; o = .12 + .3 * (j > 0); q.cane([(math.cos(p) * o * .5, -.5, math.sin(p) * o * .5), (math.cos(p) * o, .5, math.sin(p) * o), (math.cos(p + .7) * o * 1.3, 1.3, math.sin(p + .7) * o * 1.3), (math.cos(p + 1.3) * o * 1.1, 2.1 + .4 * (j == 0), math.sin(p + 1.3) * o * 1.1), (math.cos(p + 1.6) * o * 2.2, 2.5 + .7 * (j == 0) + g.normal() * .15, math.sin(p + 1.6) * o * 2.2)], .115 if j == 0 else .085, .012, thorns=9, long=.17, k=3)
    return q.bake('v_thornspear', dict(blood=.35, sat=.8), out=512)

# ------------------------------------------------------------------------------------------------ the wedding party
DRY = lambda c: c * [.78, .80, .62]
def bound(q, h=1.8, n=4, r=.42, z=0., thick=.055, seed=0):
    """Briars that hold somebody up: they come out of the ground, go round, and leave over a shoulder."""
    g = q.g
    for j in range(n): p = j * TAU / n + g.uniform(-.3, .3); d = 1 if j % 2 else -1; q.cane([(math.cos(p) * r * 1.9, -.08, math.sin(p) * r * 1.9 + z)] + [(math.cos(p + d * i * .95) * r * (1.05 - .07 * i), .22 + i * h * .185, math.sin(p + d * i * .95) * r * (.95 - .07 * i) + z) for i in range(5)] + [(math.cos(p + d * 5.4) * r * 1.6, h * 1.06 + g.uniform(-.1, .2), math.sin(p + d * 5.4) * r * 1.4 + z)], thick * g.uniform(.8, 1.25), .02, thorns=9, k=3, n=5, hips=.8)
def guest(name, seed, f, pose, h=1.8, sit=0, look=DRY, extra=None, **k):
    q = Heap(seed); q.take(M + f, h, (0, .0, 0), (0, 0, 0), 3400, pose=DEAD[pose], big=True, look=look)
    if sit: q.stone(seed * 7, .62, .46, .52, tris=160, cuts=6, at=(0, -.03, -.10)); bound(q, h * .92, 3, .46, .12)
    else: bound(q, h, 4)
    if extra: extra(q)
    return q.bake(name, dict(land=('moss', .24), sat=.6, blood=.35, light=1.05), out=512, share=.5, **k)
@thing
def v_guest_a(): return guest('v_guest_a', 61, 'possessed_man_1', 'walk', 1.84)
@thing
def v_guest_b(): return guest('v_guest_b', 62, 'possessed_woman_1', 'walk', 1.72)
@thing
def v_guest_c(): return guest('v_guest_c', 63, 'possessed_woman_2', 'reach', 1.70)
@thing
def v_guest_d(): return guest('v_guest_d', 64, 'possessed_man_2', 'nod', 1.86)
@thing
def v_sitter_a(): return guest('v_sitter_a', 65, 'possessed_man_1', 'slump', 1.24, 1)
@thing
def v_sitter_b(): return guest('v_sitter_b', 66, 'possessed_woman_1', 'sit', 1.32, 1)
@thing
def v_sitter_c(): return guest('v_sitter_c', 67, 'possessed_man_2', 'back', 1.30, 1)
@thing
def v_fiddler():
    """He was told to play until the bride came. Nobody told him to stop."""
    return guest('v_fiddler', 68, 'possessed_man_2', 'bow_', 1.84, 0, extra=lambda q: q.take('w_road_lute', .82, (.26, 1.36, .36), (18, 30, -64), 900))
@thing
def v_feast():
    """The table, laid for a wedding: a slab on stones, a cloth, and what is left of what was served."""
    q = Heap(71); g = q.g; L = 4.4; q.stone(711, L, .24, 1.35, tris=420, taper=.02, cuts=8, rough=.02, round_=9., at=(0, .72, 0)); [q.stone(712 + i, .7, .78, .95, tris=160, cuts=6, at=(x, -.05, 0)) for i, x in enumerate((-1.5, 0, 1.5))]
    f = lambda u, v: ((u - .5) * 3.9, .985 + .012 * nz(u * 9, v * 5, 1.) if abs(v - .5) < .33 else .98 - (abs(v - .5) - .33) * 3.6 - .06 * abs(nz(u * 6, 1, 2.)), ((v - .5) * 2.05 if abs(v - .5) < .34 else math.copysign(.71 + .05 * nz(u * 12, v, 5.), v - .5))); q.add(*field(f, 26, 16), 'cloth'); v, t, _ = None, None, None
    for i in range(7): x = -1.75 + i * .58 + g.normal() * .05; z = .42 if i % 2 else -.42; q.mesh(B.lathe([(1e-3, 0), (.13, .0), (.18, .035), (.17, .045), (.11, .02), (1e-3, .016)], 12), 'iron' if i % 3 else 'gold', (x, 1.0, z))
    for i in range(6): x = -1.5 + i * .6; z = -.36 if i % 2 else .36; q.mesh(B.lathe([(1e-3, 0), (.055, 0), (.05, .015), (.012, .03), (.012, .10), (.05, .14), (.056, .21), (.048, .21), (1e-3, .15)], 9), 'gold', (x, 1.0, z), (g.uniform(-4, 4) if i != 2 else 88, 0, 0))
    q.take('g_gib_ribs', .26, (-.55, 1.0, .0), (0, 40, 0), 500); q.take('g_gib_skull', .22, (.62, 1.0, .05), (0, 20, 0), 500); q.take('p_cake', .52, (1.35, 1.0, -.02), (0, 0, 0), 1200)
    for x in (-1.25, .1, .95): [q.candle((x + g.normal() * .10, 1.0, g.normal() * .10), .035, .30) for _ in range(3)]
    for i in range(5): x = -2.0 + i; q.cane([(x, -.05, .95), (x + .2, .7, .86), (x + .5, 1.05, .5), (x + .9, 1.06, -.1), (x + 1.1, 1.04, -.6), (x + 1.2, .5, -.86), (x + 1.3, -.05, -1.0)], .055, .035, thorns=8, k=3, n=5, hips=1)
    return q.bake('v_feast', dict(land=('moss', .12), sat=.7, blood=.55), out=1024)
def rags(q, at, n, l=(.05, .16), stuff='linen', w=.007):
    """Threads and strips that hang from a torn edge: at(t) gives a place and the way it goes on."""
    g = q.g; V, F = [], []
    for _ in range(n): p, d = map(np.array, at(g.random())); d = d / np.linalg.norm(d); k = g.uniform(*l); s = np.cross(d, [0, 1, 0]); s = s / (np.linalg.norm(s) + 1e-9) * w * g.uniform(.6, 2); e = p + d * k + g.normal(size=3) * k * .16; e[1] = max(e[1], .012); o = len(V); V += [p - s, p + s, e]; F += [(o, o + 1, o + 2), (o + 1, o, o + 2)]
    q.add(np.array(V, float), F, stuff)
def torn(V, T, keep):
    """The sheet without the bits that time took: keep(middle of a triangle) -> bool."""
    return T[np.array([keep(c) for c in V[T].mean(1)])]
@thing
def v_gown():
    """Her gown, on the thorns at the edge of the wood. She is not in it. She got out. One sheet of cloth from the waist to the end of the train: folds that start at the gathers and run out on the ground."""
    q = Heap(74); g = q.g; W, S0 = 1.50, 1.34
    def way(u): w = 2 * u - 1; return math.pi / 2 + math.pi * math.copysign(abs(w) ** 1.55, w)                             # more cloth, and more of the mesh, in front
    def end(a): d = (a - math.pi / 2) / .62; return S0 + .10 + 2.45 * math.exp(-d * d) + .14 * nz(a * 6, 1.7, 3.) + .07 * nz(a * 21, 4.1, 9.)
    def f(u, v):
        a = way(u); L = end(a) * v; c, s = math.cos(a), math.sin(a); fold = math.sin(a * 13 + 1.4 * math.sin(a * 2.3) + .5 * L); fold = math.copysign(abs(fold) ** .8, fold); k = min(1, L / S0); r = .145 + .50 * k ** 1.25; o = max(0, L - S0)
        amp = (.018 + .075 * k) if o <= 0 else 0; x, y, z = c * (r + amp * fold), W - 1.47 * k ** .92, s * (r + amp * fold) * .86
        if o > 0: b = math.exp(-((a - math.pi / 2) / .8) ** 2); dx, dz = c * (1 - .62 * b) + .20 * b * math.sin(o * 1.5), s * (1 - b) + b; x += dx * o + .10 * b * o * o * .55; z += dz * o; ridge = .5 + .5 * math.sin(a * 21 + 1.2 * math.sin(o * 2.1) + .8 * o); ridge = max(ridge, .55 * (.5 + .5 * fold)) if o > .15 else .5 + .5 * fold; fade = max(0, 1 - o / 3.2); y = .018 + (.17 * ridge ** 2.2 * (.30 + .70 * fade) + .07 * max(0, nz(x * 2.6, z * 2.6, 8.)) * fade) * min(1, .55 + o * 1.4); x += .05 * fold * fade
        else: y = max(y, .03 + .10 * (.5 + .5 * fold) ** 1.6 * k ** 6)
        return x, y + .02 * nz(x * 5, z * 5 + y * 4, 2.) * k, z - .05
    v, t = field(f, 78, 27); hole = lambda c: not (c[1] < .9 and nz(c[0] * 3.4 + 5, c[2] * 1.5, 11.) + .5 * nz(c[0] * 13, c[2] * 9, 3.) > .60)
    t = torn(v, t, hole); q.add(v, t, 'linen'); rags(q, lambda k: (lambda a: (f(k, .985), (math.cos(a) * .4, -.05, math.sin(a) + .3)))(way(k)), 150)
    def b(u, v): a = u * TAU; r = .148 + .052 * math.sin(min(1, v * 1.15) * 2.4) + .006 * math.sin(a * 16) * (1 - v); front = max(0, math.sin(a)); return (math.cos(a) * r * 1.22, W - .01 + v * (.40 - .13 * front ** 2 + .03 * nz(a * 5, 2., 6.)), math.sin(a) * r * .84 + .035 * front * math.sin(v * 2.6) - .04 * v - .045)
    v, t = field(b, 24, 7); q.add(v, t, 'linen'); q.add(v * [.97, 1, .97], t[:, ::-1], 'linen')
    for k in range(6): y = W + .05 + k * .043; [q.cane([(-.052 * m, y, .128 + .05 * math.sin(k * .34)), (0, y + .02, .142 + .05 * math.sin(k * .34)), (.052 * m, y + .043, .13 + .05 * math.sin(k * .34))], .0045, .0045, thorns=0, n=3, k=2, stuff='pale') for m in (-1, 1)]
    for s, P in ((1, [(.17, 1.83, -.06), (.31, 1.90, -.03), (.47, 1.98, .05), (.62, 1.95, .12), (.74, 1.80, .17)]), (-1, [(-.17, 1.83, -.06), (-.27, 1.80, 0), (-.34, 1.62, .06), (-.37, 1.42, .09), (-.41, 1.22, .13)])):
        C = spline(P, 2); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); A1 = np.cross(D, [0, 0, 1.]); A1 /= np.linalg.norm(A1, axis=1, keepdims=True); A2 = np.cross(D, A1); n = len(C) - 1
        def sl(u, v): i = min(n, int(round(v * n))); a = u * TAU; r = (.082 + .034 * math.sin(v * 3.1) + .035 * v) * (1 + .20 * math.sin(a * 5 + v * 7)); p = C[i] + (A1[i] * math.cos(a) * r * .8 + A2[i] * math.sin(a) * r) + D[i] * (.06 * nz(a * 3, 3., s + 2.) * (v > .97)); return tuple(p)
        v, t = field(sl, 12, n); t = torn(v, t, lambda c: nz(c[0] * 9, c[1] * 9, 5.) < .62); q.add(v, t, 'linen'); q.add(C.mean(0) + (v - C.mean(0)) * .985, t[:, ::-1], 'linen'); rags(q, lambda k: (sl(k, 1.), D[-1] + [0, -.8, 0]), 16, (.05, .17))
    for i in range(9): a = i * TAU / 9 + .3; q.cane([(math.cos(a) * 1.0, -.08, math.sin(a) * .8 - .15), (math.cos(a) * .84, .7, math.sin(a) * .66 - .12), (math.cos(a + .5) * .47, 1.4, math.sin(a + .5) * .4 - .08), (math.cos(a + 1.0) * .52, 1.95 + g.random() * .3, math.sin(a + 1.0) * .42), (math.cos(a + 1.3) * 1.1, 2.1 + g.random() * .6, math.sin(a + 1.3) * .85)], .05, .016, thorns=5, k=3, n=4, hips=.6, leaves=1)
    def tone(p, n, c, what):
        m = what == 'linen'; c = soiled(p, c, m, 0, .50, 4); far = np.clip((p[m][:, 2] - .7) / 2.2, 0, 1); lie = np.clip((p[m][:, 2] - .45) / .3, 0, 1); low = 1 - np.clip((p[m][:, 1] - .015) / .085, 0, 1); c[m] = c[m] * ((1 - .15 * far) * (1 + lie * (.62 - 1.15 * low)))[:, None]; return c
    q.tones = [tone]; return q.bake('v_gown', dict(land=('moss', .03), sat=.62, blood=.12, light=.92), out=1024)
@thing
def v_bower():
    """Two chairs of thorn under an arch of thorn. One of them has been sat in."""
    q = Heap(77); g = q.g
    for s in (-1, 1):
        q.stone(770 + s, 1.05, .52, .95, tris=240, cuts=6, round_=8., at=(s * .72, -.03, .1)); q.stone(780 + s, 1.0, 2.15 if s < 0 else 1.75, .26, tris=300, cuts=8, taper=.3, at=(s * .72, .1, -.42), rot=(-7, 0, s * -3)); q.carve((s * .72, 1.35, -.3), (1, 0, 0), (0, 1, 0), .34, reach=.5)
    for j in range(8): t = (j - 3.5) * .09; q.cane([(-2.2 + t, -.1, t * 2 - .3), (-2.0 + t, 1.3, t * 2 - .35), (-1.35, 2.7 + t * .8, t * 2 - .35), (0, 3.35 + t, t * 2 - .3), (1.35, 2.7 - t * .8, t * 2 - .35), (2.0 - t, 1.3, -t * 2 - .35), (2.2 - t, -.1, -t * 2 - .3)], .085, .07, thorns=7, k=4, n=5, hips=2.2, leaves=2)
    q.fringe(lambda t: ((-1.9 + t * 3.8, 3.3 - (2 * t - 1) ** 2 * 1.4, .05), (0, -.6, .6)), 60, .34, 'petal', w=.05, up=-1); [q.candle((s * (1.35 + .16 * i), 0, .55 + .14 * (i % 2)), .045, .34) for s in (-1, 1) for i in range(4)]
    v, t = field(lambda u, w: (.72 - .42 + u * .84, 1.75 - w * 1.9 + (w > .62) * (w - .62) * 1.5, -.24 + (.10 if w < .3 else .10 + (w - .3) * 1.35) + .03 * math.sin(u * 14)), 10, 12); q.add(v, t, 'cloth'); q.add(v, t[:, ::-1], 'cloth')
    return q.bake('v_bower', dict(land=('moss', .16), sat=.75, blood=.3), out=1024)
@thing
def v_thorncrown():
    """What they wear on the head (tools/borrow/valefoes.py puts it there)."""
    q = Heap(81); g = q.g
    for j in range(3): q.cane([(math.cos(a + j * 2.1) * .5, .10 * math.sin(a * 3 + j * 2) + .05 * j, math.sin(a + j * 2.1) * .5) for a in np.arange(9) * TAU / 8.2], .055, .035, thorns=7, long=.22, k=3, n=5, hips=1.6)
    for i in range(11): a = i * TAU / 11; l = g.uniform(.45, 1.0); q.cane([(math.cos(a) * .48, 0, math.sin(a) * .48), (math.cos(a) * .60, l * .5, math.sin(a) * .60), (math.cos(a + .15) * .82, l, math.sin(a + .15) * .82)], .045, .008, thorns=5, long=.16, k=2, n=4)
    return q.bake('v_thorncrown', dict(blood=.3, sat=.8), out=512)
def veil(P, at, s):
    """A crown of briars and the veil that hangs from it, laid over the head it is for (P: points of the body in its own metres, at: its joints): it rests on skull, brow, nose and shoulders and hangs free between them."""
    q = Heap(83); g = q.g; H = P[(P[:, 1] > at['head'][1] - .02 * s) & (np.abs(P[:, 0] - at['head'][0]) < .17 * s)]; top = H[:, 1].max(); mid = (np.percentile(H[:, 0], 5) + np.percentile(H[:, 0], 95)) / 2; near, far = np.percentile(H[:, 2], 99.5), np.percentile(H[:, 2], 1); C = np.array([mid, top - .125 * s, (near + far) / 2]); nu, nv, dome = 64, 34, 12
    B0 = P[(np.abs(P[:, 0] - mid) < .20 * s) & (P[:, 1] > at['chest'][1] - .35 * s)]; d = H - C; r = np.linalg.norm(d, axis=1); d = d / r[:, None]; up = d[:, 1] > -.25; d, r = d[up], r[up]; A = np.arctan2(B0[:, 0] - mid, B0[:, 2] - C[2]); Rr = np.hypot(B0[:, 0] - mid, B0[:, 2] - C[2]); R = np.zeros((nv + 1, nu)); Y = np.zeros((nv + 1, nu)); an = np.arange(nu) * TAU / nu
    front = .5 + .5 * np.cos(an); hem = (top - .43 * s) * front ** .7 + (at['chest'][1] - .16 * s) * (1 - front ** .7) + .045 * s * np.array([nz(math.cos(a) * 5, math.sin(a) * 5, 2.) + .7 * nz(math.cos(a) * 17, math.sin(a) * 17, 5.) for a in an])
    for j in range(dome + 1):
        e = math.pi / 2 * (1 - j / dome)
        for i, a in enumerate(an): D = np.array([math.sin(a) * math.cos(e), math.sin(e), math.cos(a) * math.cos(e)]); k = d @ D; w = k > .965; x = (np.percentile(r[w], 92) if w.sum() > 3 else np.nan); R[j, i] = x
        R[j] = np.where(np.isnan(R[j]), np.nanmean(R[j]) if not np.isnan(R[j]).all() else R[j - 1].mean(), R[j])
    for _ in range(2): R[:dome + 1] = (R[:dome + 1] * 2 + np.roll(R[:dome + 1], 1, 1) + np.roll(R[:dome + 1], -1, 1)) / 4
    R[0] = R[0].mean(); X = np.zeros((nv + 1, nu, 3))
    for j in range(dome + 1): e = math.pi / 2 * (1 - j / dome); rr = R[j] + .012 * s; X[j] = np.column_stack([mid + np.sin(an) * math.cos(e) * rr, C[1] + math.sin(e) * rr, C[2] + np.cos(an) * math.cos(e) * rr])
    last = R[dome] + .012 * s
    for j in range(dome + 1, nv + 1):
        k = (j - dome) / (nv - dome); y = C[1] + (hem - C[1]) * k; body = np.zeros(nu)
        for i, a in enumerate(an): w = (np.abs(B0[:, 1] - y[i]) < .022 * s) & (np.abs(np.angle(np.exp(1j * (A - a)))) < .16); body[i] = np.percentile(Rr[w], 95) if w.sum() > 2 else 0
        body = (body * 2 + np.roll(body, 1) + np.roll(body, -1)) / 4; dy = (C[1] - hem) / (nv - dome); last = np.maximum(np.minimum(body + .012 * s, last + 1.6 * dy), last - (.75 * front ** 6 + .05) * dy); loose = np.clip((k - .12) / .6, 0, 1); f = np.sin(an * 11 + 1.3 * np.sin(an * 3 + 1)); rr = last + loose * s * (.010 + .030 * k) * (.6 + f) * (1 - .55 * front ** 4) + .03 * s * k * k; X[j] = np.column_stack([mid + np.sin(an) * rr, y, C[2] + np.cos(an) * rr])
    V = np.concatenate([X, X[:, :1]], 1).reshape(-1, 3); a = (np.arange(nv)[:, None] * (nu + 1) + np.arange(nu)[None]).ravel(); b = a + nu + 1; T = np.concatenate([np.column_stack([a, b, a + 1]), np.column_stack([a + 1, b, b + 1])]); low = V[T][:, :, 1].mean(1); T = T[~((low < C[1] - .30 * s) & (np.array([nz(c[0] * 11 / s, c[1] * 7 / s, 3. + c[2] * 6) for c in V[T].mean(1)]) > .52))]
    q.add(V, T, 'gauze'); inner = T[V[T][:, :, 1].mean(1) < C[1] - .12 * s]; q.add((V - C) * [.975, 1, .975] + C, inner[:, ::-1], 'gauze'); E = X[nv]; rags(q, lambda t: (E[int(t * nu) % nu], (0, -1, 0)), 46, (.04 * s, .15 * s), 'gauze', .005 * s)
    J = 8; W0 = X[J]; ringat = lambda a, o, y: tuple(W0[int(round(a / TAU * nu)) % nu] + np.array([math.sin(a) * o, y, math.cos(a) * o]))
    for m in range(3): q.cane([ringat(k * TAU / 14 + m * .7, .012 * s + .008 * s * math.sin(k * 2 + m * 2), .016 * s * math.sin(k * 1.9 + m * 2.1) + .008 * s * m) for k in range(15)], .011 * s, .009 * s, thorns=26, long=.05 * s, k=2, n=4)
    for k in range(14): a = k * TAU / 14; q.leaf(ringat(a, .014 * s, .010 * s), .045 * s, 'leaf' if k % 3 else 'petal', (math.sin(a), .8, math.cos(a)))
    chin = top - .235 * s; spots = [(-.032, .112, .024, .75), (.032, .112, .024, .75), (0, .036, .026, .85)]
    def tone(p, n, c, what):
        m = what == 'gauze'; c = soiled(p, c, m, hem.min(), .34 * s, 9); z = p[m]; k = np.zeros(len(z)); face = z[:, 2] > C[2] + .03 * s
        for x, y, w, h in spots: e = np.hypot((z[:, 0] - mid - x * s) / 1.25, z[:, 1] - chin - y * s) / (w * s); k = np.maximum(k, h * np.clip(1.5 - e - .35 * grain(z, 40, 3), 0, 1))
        for x, y, w, h in spots[:2]: e = np.abs(z[:, 0] - mid - x * s - .004 * s * np.sin(z[:, 1] * 60)) / (.008 * s); k = np.maximum(k, .55 * np.clip(1.3 - e, 0, 1) * np.clip((chin + y * s - z[:, 1]) / (.02 * s), 0, 1) * np.clip(1 - (chin + y * s - z[:, 1]) / (.16 * s), 0, 1))
        k = (k * face)[:, None]; c[m] = c[m] * (1 - k) + np.array([.085, .045, .034]) * k; return c
    q.tones = [tone]; lo, hi = V.min(0), V.max(0); return q, q.bake('v_veil', dict(blood=.08, sat=.5, light=1.05, land=('moss', .02)), out=512)
