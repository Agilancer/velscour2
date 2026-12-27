"""The Altar Beneath the Meat: a chapel that has been grown over and then swallowed. Walls, posts, lamps, furniture. (altarwords.py has the words.)"""
from altarwords import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
WALL = dict(sat=.62, light=1.16, grit=.55, blood=.10, S=1024, out=1024, two=0, keeps=(.42, .18))


# ------------------------------------------------------------------------------------------------ walls: 4.7 m wide, 5 m high, z ahead is the room
@make
def v_altar_flank():
    """The chapel wall gave way in the middle, and what leaned on it from outside leaned in. Its ribs are where the blind arches were."""
    T = Thing('v_altar_flank', 11, **WALL); g = T.g; edge = lambda x, y: float(sst(.25, .95, abs(x) / 2.2 * .75 + abs(y - 2.3) / 2.6 * .75 + .16 * math.sin(x * 3 + y * 1.7)))
    courses(T, -2.33, 2.33, .0, 4.62, .06, .42, .42, .74, edge); [block(T, (x, 4.80, .04), (.76, .24, .56), g.normal(0, 1.2, 3), 'flagstone', .04) for x in np.arange(-1.95, 2.2, .78)]
    C = Clay(.026); C.egg((.05, 2.25, -.18), (2.02, 2.05, .52), None, .1); C.egg((-.9, 1.1, -.05), (1.15, 1.05, .46), None, .2); C.egg((1.0, 1.35, -.08), (1.0, 1.25, .48), None, .2); C.egg((.2, 3.5, -.12), (1.2, .85, .40), None, .2); C.cap((-2.2, .12, .02), (2.2, .10, .04), .24, .22, .2)
    R = [[(x * .30, 4.35, .06), (x * .62, 3.75, .30), (x * .98, 2.75, .46), (x * 1.06, 1.75, .44), (x * .86, .85, .36), (x * .55, .22, .26)] for x in (-1.95, -1.05, -.1, .95, 1.9)]; [C.path(p, [.10, .13, .13, .12, .10], .10, n=4) for p in R]
    v, f = skinned(T, C, 'flank', 2300, meaty(3, .035, .013, 1.5, .02))
    for i, p in enumerate(R):                                               # the ribs have worn through where it leans hardest
        q = spline(p, 4); a, b = [(5, 15), (3, 13), (6, 17), (4, 12), (6, 15)][i]; rib(T, [x + V3(0, 0, .085) for x in q[a:b:3]], .15, .095, k=3, n=7, tip=.5, head=.7)
    for a, b in (((-1.5, 3.6, .5), (-1.3, .6, .5)), ((.45, 4.0, .4), (.35, .9, .5)), ((1.45, 3.3, .5), (1.6, .5, .45)), ((-.5, 3.1, .5), (-.75, 1.2, .5))): Q = vessel(T, v, f, wander(g, a, b, 7, .3), .034); vessel(T, v, f, wander(g, Q[len(Q) // 3], Q[len(Q) // 3] + V3(g.choice([-1, 1]) * .55, -.6, 0), 4, .3), .020)
    for x, y in ((-2.02, 1.3), (-1.92, 3.55), (2.0, 2.3), (1.75, 4.0), (-1.2, 4.1)): block(T, (x, y, .30), (.50, .34, .34), g.normal(0, 9, 3), 'chapel', .05)       # stones on their way in
    T.spot((0, .15, .3), .5, (.075, .050, .065), .8, .6, (1.2, .1, .3)); T.spot((-1.2, .15, .3), .45, (.075, .050, .065), .8, .6); return T
@make
def v_altar_teeth():
    """The mason set his courses true. They have loosened since, and something has set them again, in gum, the way it wanted them."""
    T = Thing('v_altar_teeth', 12, **WALL); g = T.g; courses(T, -2.33, 2.33, 3.55, 4.62, .02, .42, .36, .72); courses(T, -2.33, 2.33, 0, .62, .10, .46, .31, .8, lambda x, y: .8)
    [block(T, (x, 4.80, .0), (.76, .24, .56), g.normal(0, 1.2, 3), 'flagstone', .04) for x in np.arange(-1.95, 2.2, .78)]
    C = Clay(.026); up = lambda x: 3.02 - .30 * math.cos(x * 1.25) - .06 * math.sin(x * 5); lo = lambda x: 1.18 + .26 * math.cos(x * 1.1) + .05 * math.sin(x * 4 + 1)
    C.egg((0, 2.1, -.30), (2.5, 1.7, .34), None, .1); xs = np.linspace(-2.25, 2.25, 13); C.path([(x, up(x) + .28, .10) for x in xs], .36, .12, n=1); C.path([(x, lo(x) - .34, .14) for x in xs], .36, .12, n=1); C.path([(x, up(x) + .02, .20) for x in xs], .17, .10, n=1); C.path([(x, lo(x) - .02, .24) for x in xs], .18, .10, n=1)
    n = 9
    for i in range(n): x = -2.05 + 4.1 * i / (n - 1); C.egg((x, up(x) + .10, .24), (.21, .24, .17), None, .05); C.egg((x + .22, lo(x + .22) - .10, .28), (.22, .23, .17), None, .05)
    v, f = skinned(T, C, 'gum', 2200, meaty(5, .018, .008, 2.4))
    for i in range(n):                                                      # the stones, as teeth: the upper ones hang, the lower ones stand
        x = -2.05 + 4.1 * i / (n - 1); a = up(x); b = lo(x + .22)
        if i != 6: block(T, (x, a - .20 - .04 * (i % 3), .24), (.40, .74, .30), (g.normal(4, 3), g.normal(0, 5), g.normal(0, 4)), 'chapel' if i % 4 else 'flagstone', .085, .016)
        if i != 2 and x + .22 < 2.3: block(T, (x + .22, b + .21 + .05 * (i % 2), .30), (.41, .70, .30), (g.normal(-4, 3), g.normal(0, 5), g.normal(0, 5)), 'chapel' if i % 3 else 'flagstone', .085, .016)
    x = -2.05 + 4.1 * 6 / 8; tooth(T, (x, up(x) + .06, .22), (0.05, -1, .1), .52, .34, .26, blunt=.8); x = -2.05 + 4.1 * 2 / 8 + .22; T.spot((x, lo(x) + .02, .42), .15, (.30, .02, .02), .95, .25, (x + .04, lo(x) - .45, .42))
    for x in (-1.6, -.2, 1.3): vessel(T, v, f, wander(g, (x, 3.6, .5), (x + g.normal(0, .3), up(x) + .1, .5), 4), .026); vessel(T, v, f, wander(g, (x + .4, .55, .5), (x + .5, lo(x) - .1, .5), 4), .026)
    T.spot((-1.4, 2.05, .02), .55, (.045, .022, .030), .95, .6, (1.4, 2.05, .02)); T.spot((-1.2, .2, .4), .4, (.075, .05, .065), .7, .6, (1.4, .15, .4)); return T
