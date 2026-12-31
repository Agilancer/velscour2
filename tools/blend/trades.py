"""What the people of a town work with, to be held in one fist: Nell's knife for the fish, Ferris's rod. y 0 is where the fist closes, y points along the haft. bash tools/blend/make.sh build trades trade_knife trade_rod
The line of the rod is not in here: it hangs plumb from the tip whatever the hand does (live/folk.js, angle)."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickthing import *
from wayside import way, outward


@way(420, 256)
def trade_knife(T):
    """a filleting knife: a narrow blade ground thin by years of it, two scales of oak on a tang with three rivets, a cord round the end"""
    q = T.st('oak#7c6040', rough=.78); s = T.st('iron#8f969c', rough=.34, metal=.9); b = T.st('iron#5a5048', rough=.5, metal=.7)
    side = lambda m: put(m, rot=(0, 90, 0))[:2] + (None,)          # the haft is as flat as the blade, and the same way
    T.add(side(tube([(0, -.062, .001), (0, -.052, 0), (0, -.02, -.001), (0, .02, 0), (0, .046, .001), (0, .056, .001)], [.010, .0165, .0145, .0155, .014, .010], 8, flat=.62)), q); T.add(side(tube([(0, .050, 0), (0, .064, 0)], .0155, 8, flat=.62)), b)
    # the blade: back, flat, edge; the belly comes up to the point
    Y = [.060, .085, .13, .18, .225, .258, .280]; back = [.013, .013, .013, .012, .009, .003, -.004]; edge = [-.012, -.018, -.019, -.018, -.015, -.010, -.0045]; V, F = [], []
    for y, k, e in zip(Y, back, edge): t = .0019 * max(.25, (k - e) / .032); V += [(k, y, 0), ((k + e) / 2 + .004, y, t), (e, y, 0), ((k + e) / 2 + .004, y, -t)]
    for i in range(len(Y) - 1):
        o = i * 4
        for j in range(4): a, c = o + j, o + (j + 1) % 4; F += [(a, c, a + 4), (c, c + 4, a + 4)]
    F += [(0, 2, 1), (0, 3, 2)]; V = np.array(V, float)[:, [2, 1, 0]]; T.add(outward(V, F)[:2] + (None,), s)
    for y in (-.036, 0., .034): T.add(tube([(-.0112, y, 0), (.0112, y, 0)], .0036, 6), b)
    T.spot((0, .235, -.01), .045, rgb('#5a1410'), .8, .3); T.spot((0, .09, -.016), .022, rgb('#5a1410'), .7, .3)


@way(620, 256)
def trade_rod(T):
    """a hazel rod somebody cut himself: the butt wrapped in cord, knots where the twigs were, four rings of wire, a line laid along it to the tip"""
    g = T.g; q = T.st('pole#6e5638'); c = T.st('rope#8a7450'); w = T.st('blackiron#2c2c30'); L = 2.30; at = lambda y: (.0, y, .016 * math.sin(y * 1.6) - .010 * max(0, y) ** 2)
    P = [at(y) for y in np.linspace(-.42, L, 13)]; T.add(tube(P, np.linspace(.0175, .0055, 13), 7), q)
    for i, y in enumerate(np.linspace(-.13, .13, 12)): T.add(tube([(0, y - .009, at(y)[2]), (0, y + .009, at(y)[2])], .0205 + .001 * (i % 2), 8), c)
    for y in (.42, .78, 1.24, 1.66): r = .0175 - (y + .42) / (L + .42) * .012; a = g.uniform(0, TAU); T.add(lump((r * .75, r * 1.2, r * .75), g, (math.sin(a) * r * .8, y, at(y)[2] + math.cos(a) * r * .8), .1, 1), q)
    for y in (.60, 1.12, 1.62, L - .01):          # wire bent to a ring under the rod, whipped on with thread
        z = at(y)[2]; r = .0175 - (y + .42) / (L + .42) * .012; T.add(tube([(math.sin(a) * .013, y, z - r - .012 + math.cos(a) * .013) for a in np.linspace(0, TAU, 9)], .0022, 4), w); T.add(tube([(0, y - .014, z), (0, y + .014, z)], r + .002, 7), T.st('rope#4a2a20'))
    T.add(tube([(0, y, at(y)[2] - (.0175 - (y + .42) / (L + .42) * .012) - .012) for y in (.14, .60, 1.12, 1.62, L - .01)], .0014, 4), T.st('rope#b8b098'))


from wayside import BOOK as ALL          # `way` writes into the book it stands in
BOOK = {n: f for n, f in ALL.items() if n.startswith('trade_')}
