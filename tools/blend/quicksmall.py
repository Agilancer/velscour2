"""Lamps and small things that break, for quickplace.py, which has the table of words. A lamp is a head (HEAD) on a stand (STAND: standing, on the wall, on the floor); a small thing is one function (SMALL) that also says what it is made of, for src/data/brittle.js."""
from quickwalls import *
HEAD, STAND, SMALL = {}, {}, {}
LIGHTS = dict(FIRE='#ff8428', CANDLE='#ffb05c', LANTERN='#ffbe6a', GOLD='#ffd058', RED='#ff3018', EMBER='#ff5618', TEAL='#30f0c0', VIOLET='#a458ff', ICE='#74bcff', GREEN='#84ff4c', WHITE='#dceaff', ROSE='#ff7892', GAS='#dcffa4')
hexed = lambda c: LIGHTS.get(c, c)
def dimmed(h, k): return '#' + ''.join(f'{int(np.clip(v * k, 0, 1) * 255):02x}' for v in rgb(h))
def shining(T, k=1., shade=1.): return T.st('glow' + dimmed(hexed(T.light), shade), shine=round(k, 2))
def head(slots, hang=False, fire=0, **d):
    def f(q): HEAD[q.__name__[2:]] = dict(slots=slots, hang=hang, fire=fire, build=q, dials=d); return q
    return f
def small_(slots, matter, pieces, **o):
    def f(q): SMALL[q.__name__[2:]] = dict(slots=slots, matter=matter, pieces=pieces, more=o, build=q); return q
    return f
def rod(T, P, r, i, n=6, k=1): T.add(tube(spline(P, k) if k > 1 else P, r, n), T.c(i) if isinstance(i, int) else i)
def rnd(T, p, r, i, n=10, **k): T.add(put(lathe(p, n), k.get('at', (0, 0, 0)), k.get('rot', (0, 0, 0)), r), T.c(i, k.get('dark')) if isinstance(i, int) else i)

# ------------------------------------------------------------------------------------------------ heads: p is where it stands or hangs from, k how large
@head('blackiron glow', hang=True)
def i_lantern(T, p, k, hangs):
    """four or six panes in a frame, a roof, a ring"""
    g = T.g; n = int(T.dial('sides', g.choice([4, 6]))); h, r = .34 * k * g.uniform(.9, 1.3), .125 * k; y = p[1] - h - .16 * k if hangs else p[1]; c = A3(p[0], y, p[2]); A_ = (np.arange(n) + .5) / n * TAU; q = lambda e, z: [c + (math.sin(a) * e, z, math.cos(a) * e) for a in A_]; T.add(tube([c + (0, .03, 0), c + (0, h * .98, 0)], [r * .80, r * .92], n), shining(T, .9)); [T.add(tube([a, b], .014 * k, 4), T.c(0)) for a, b in zip(q(r * .86, 0), q(r * 1.02, h))]; T.add(tube([c + (0, -.03 * k, 0), c + (0, .03 * k, 0)], r * 1.08, n), T.c(0)); T.add(tube([c + (0, h, 0), c + (0, h + .02, 0), c + (0, h + .11 * k, 0), c + (0, h + .14 * k, 0)], [r * 1.35, r * 1.3, r * .4, r * .2], n), T.c(0)); T.add(put(tube(ring((0, 0, 0), .035 * k, 7), .009 * k, 4, False), c + (0, h + .165 * k, 0), (90, 0, 0)), T.c(0)); [T.add(tube([a, b], .009 * k, 3), T.c(0)) for a, b in zip(q(r * .95, h * .5), np.roll(q(r * .95, h * .5), -1, 0))]; T.lit(c + (0, h * .5, 0), T.light)
@head('blackiron wax', fire=.13)
def i_tree(T, p, k, hangs):
    """a tree of candles: arms in one or two tiers, wax down everything"""
    g = T.g; n = int(T.dial('arms', g.integers(4, 7))); L = [(p, 1.)]; tiers = int(T.dial('tiers', g.integers(1, 3)))
    for t in range(tiers):
        r = (.42 - .14 * t) * k; y = p[1] - .10 * k + .20 * t * k
        for a in np.arange(n - t) / (n - t) * TAU + t * .5: d = A3(math.cos(a), 0, math.sin(a)); e = A3(p[0], y, p[2]) + d * r; rod(T, [A3(p[0], y - .12 * k, p[2]), A3(p[0], y - .20 * k, p[2]) + d * r * .6, e + (0, -.03, 0)], .016 * k, 0, 4, 1); L.append((e, g.uniform(.6, 1.1)))
    rod(T, [p - (0, .35 * k, 0), p + (0, .12 * k * tiers, 0)], .022 * k, 0); L[0] = (p + (0, .12 * k * tiers, 0), 1.2)
    for e, s in L: h = .17 * k * s; T.add(put(lathe([(.02, 0), (.062, .02)], 6), e, (0, 0, 0), k), T.c(0)); T.add(tube([e, e + (0, h, 0)], [.034 * k, .023 * k], 5), T.c(1)); T.lit(e + (0, h + .02, 0), T.light, flame=.13 * k)
    T.burns = [round(float(p[1] + .25 * k), 2), T.light, 0, round(float(p[0]), 2), round(float(p[2]), 2)]
@head('blackiron coal', fire=.62)
def i_brazier(T, p, k, hangs):
    """a basket of iron with a fire in it"""
    g = T.g; r = .30 * k; n = int(T.dial('bars', 9)); w = T.dial('bowl', g.choice(['basket', 'bowl', 'box'])); c = A3(*p)
    if w == 'bowl': T.add(put(lathe([(.05, 0), (.22, .06), (.33, .20), (.36, .26), (.33, .25)], 12), c, (0, 0, 0), k), T.c(0)); top = .24
    elif w == 'box': T.add(put(tube([(0, 0, 0), (0, .24, 0)], [.26, .36], 4), c, (0, 45, 0), k), T.c(0)); top = .24
    else: [T.add(tube([c + A3(math.cos(a) * .12, 0, math.sin(a) * .12) * k, c + A3(math.cos(a) * .30, .14, math.sin(a) * .30) * k, c + A3(math.cos(a) * .35, .36, math.sin(a) * .35) * k], .016 * k, 4), T.c(0)) for a in np.arange(n) / n * TAU]; [T.add(put(tube(ring((0, 0, 0), q, 11), .018, 4, False), c + (0, y * k, 0), (0, 0, 0), k), T.c(0)) for q, y in ((.29, .13), (.345, .30))]; T.add(put(dome(.27, .12, 9, 2), c, (0, 0, 0), k), T.c(1)); top = .16
    for _ in range(11): a = g.uniform(0, 6.3); T.add(rough(c + A3(math.cos(a) * r * g.uniform(0, .7), top * k + g.uniform(0, .06) * k, math.sin(a) * r * g.uniform(0, .7)), .075 * k, g, 0, .3), shining(T, g.uniform(.5, 1.), .75) if g.uniform() < .55 else T.c(1))
    [T.add(tube([c + A3(math.cos(a) * .25, top - .03, math.sin(a) * .25) * k, c + A3(-math.cos(a) * .08, top + .2, -math.sin(a) * .08) * k], .028 * k, 5), T.st('char')) for a in (.4, 2.5, 4.6)]; T.lit(c + (0, (top + .02) * k, 0), T.light, flame=.62 * k, k=1.); [T.lit(c + A3(math.cos(a) * .15, top, math.sin(a) * .15) * k, T.light, flame=.62 * k, k=.7) for a in (1, 3.1, 5.2)]; T.burns[0] = round(float(p[1] + .55 * k), 2); T.blow = 1
@head('beam sack blackiron', fire=.42)
def i_torch(T, p, k, hangs):
    """a torch bound with rags and pitch"""
    c = A3(*p); d = unit(T.dial('lean', (0, 1, .16))); T.add(tube([c - d * .55 * k, c + d * .02], [.026 * k, .034 * k], 6), T.c(0)); T.add(wob(tube([c - d * .02, c + d * .08 * k, c + d * .20 * k, c + d * .26 * k], [.045 * k, .075 * k, .07 * k, .03 * k], 8), T.g, .06, 6), T.st('tar')); T.coil(c + d * .03 * k, d, .055 * k, 2.4, .013 * k, stuff=T.c(1), n=7); T.add(tube([c - d * .12 * k, c - d * .05 * k], .042 * k, 7), T.c(2)); T.lit(c + d * .20 * k, T.light, flame=.42 * k); T.blow = 1; T.burns[0] += round(.18 * k, 2)
@head('clear#6a8a80 blackiron rope', hang=True)
def i_jar(T, p, k, hangs):
    """light kept in a jar: something in it moves"""
    g = T.g; h = .36 * k; y = p[1] - h - .10 * k if hangs else p[1]; c = A3(p[0], y, p[2]); T.add(put(lathe([(0, 0), (.115, .01), (.135, .10), (.13, .22), (.085, .29), (.095, .34)], 10), c, (0, 0, 0), k), shining(T, .55, .62)); [T.add(lump(.026 * k * g.uniform(.7, 1.4), g, c + g.normal(0, .045, 3) * k * (1, .9, 1) + (0, .14 * k, 0), .1, 0), shining(T, 1.2)) for _ in range(6)]; T.add(put(lathe([(.10, .33), (.105, .38), (0, .40)], 9), c, (0, 0, 0), k), T.c(1)); T.coil(c + (0, .30 * k, 0), (0, 1, 0), .095 * k, 2, .010 * k, stuff=T.c(2), n=8); hangs and T.rope([c + (-.1 * k, .31 * k, 0), c + (0, .5 * k, 0), c + (.1 * k, .31 * k, 0)], .008 * k, stuff=T.c(2), n=4); T.lit(c + (0, h * .45, 0), T.light)
@head('fungus fungus#6a5a48')
def i_mushroom(T, p, k, hangs):
    """mushrooms whose gills give light"""
    g = T.g; n = int(T.dial('many', 4))
    for j in range(n):
        a = g.uniform(0, 6.3); s = (1. if j == 0 else g.uniform(.35, .7)) * k; c = A3(*p) + A3(math.cos(a), 0, math.sin(a)) * (.0 if j == 0 else g.uniform(.10, .24)) * k; h = .46 * s; b = A3(g.normal(0, .05), 0, g.normal(0, .05)); T.add(tube([c - (0, .04, 0), c + b * .5 + (0, h * .5, 0), c + b + (0, h, 0)], [.055 * s, .036 * s, .045 * s], 5), T.c(0)); T.add(put(lathe([(.24, -.03), (.25, .02), (.17, .12), (0, .17)], 9), c + b + (0, h, 0), (g.normal(0, 7), 0, g.normal(0, 7)), s), T.c(1, g.uniform(.85, 1.2))); T.add(put(lathe([(.05, -.01), (.235, -.035)], 10), c + b + (0, h, 0), (0, 0, 0), s), shining(T, .9)); s > .5 * k and T.add(many([put(dome(.030, .016, 4, 1), c + b + A3(math.cos(q) * .15, .115, math.sin(q) * .15) * s + (0, h, 0)) for q in g.uniform(0, 6.3, 4)])[:2] + (None,), shining(T, .7))
    T.lit(A3(*p) + (0, .42 * k, 0), T.light)
@head('rock clear')
def i_crystal(T, p, k, hangs):
    """a crystal that has never been dark"""
    g = T.g; q = T.dial('shine', .7); [T.add(prism(A3(*p) + (g.normal(0, .05) * k, -.05, g.normal(0, .05) * k), (g.normal(0, .35) if j else 0, 1, g.normal(0, .35) if j else 0), (.085 if j == 0 else g.uniform(.035, .06)) * k, (.62 if j == 0 else g.uniform(.2, .42)) * k, g, 6, .3), shining(T, q * (1. if j % 2 else .7), .9 if j % 2 else .7)) for j in range(int(T.dial('many', 7)))]; [T.add(rough(A3(*p) + A3(math.cos(a), 0, math.sin(a)) * .11 * k, .07 * k, g, 0, .3), T.c(0)) for a in np.arange(5) * 1.26]; T.lit(A3(*p) + (0, .34 * k, 0), T.light)
@head('bone wax', fire=.12)
def i_skull(T, p, k, hangs):
    """a skull with candles on it, or a light behind its eyes (eyes=1)"""
    g = T.g; s = .20 * k; c = A3(*p) + (0, s * 1.05, 0); skull(T, c, s, T.c(0), g.uniform(-15, 15))
    if T.dial('eyes', g.uniform() < .4): [T.add(lump((s * .16, s * .18, s * .08), g, c + (e * s * .30, 0, s * .76), 0, 0), shining(T, 1.2)) for e in (-1, 1)]; T.lit(c + (0, 0, s), T.light)
    else: [(T.add(tube([c + (x * s, s * .85, z * s), c + (x * s, s * (.95 + h), z * s)], [.05 * k, .032 * k], 6), T.c(1)), T.lit(c + (x * s, s * (.98 + h), z * s), T.light, flame=.12 * k)) for x, z, h in ((-.35, -.3, .6), (.1, -.1, 1.1), (.4, -.5, .35))]; T.add(wob(put(dome(s * .85, s * .30, 9, 2), c + (0, s * .72, -s * .2)), g, .05), T.c(1)); T.burns[0] = round(float(c[1] + s * 2.4), 2)
@head('bronze coal', fire=.40)
def i_bowl(T, p, k, hangs):
    """an oil bowl with a flame that never moves away"""
    g = T.g; n = int(T.dial('lobes', g.choice([0, 6, 8]))); m = put(lathe([(.07, 0), (.05, .05), (.16, .10), (.30, .20), (.32, .25), (.29, .245), (.26, .19)], 14), p, (0, 0, 0), k); V = m[0].copy(); a = np.arctan2(V[:, 0] - p[0], V[:, 2] - p[2]); V[:, [0, 2]] = (V[:, [0, 2]] - [p[0], p[2]]) * (1 + (.07 * np.cos(a * n) if n else 0 * a))[:, None] + [p[0], p[2]]; T.add((V, m[1], m[2]), T.c(0)); T.add(put(dome(.27, .02, 12, 1), A3(*p) + (0, .19 * k, 0), (0, 0, 0), k), T.st('tar#2a1c12', shine=.25)); T.lit(A3(*p) + (0, .22 * k, 0), T.light, flame=.40 * k); [T.lit(A3(*p) + A3(math.cos(q) * .12, .21, math.sin(q) * .12) * k, T.light, flame=.4 * k, k=.6) for q in (.5, 2.6, 4.7)]; T.burns[0] = round(float(p[1] + .42 * k), 2); T.blow = 1
@head('coral coral#c0a080')
def i_coral(T, p, k, hangs):
    """coral whose tips give light"""
    g = T.g
    def go(q, d, l, r, deep):
        e = q + d * l; T.add(tube([q, (q + e) / 2 + g.normal(0, .06, 3) * l, e], [r, r * .8, r * .6], 4), T.c(0, g.uniform(.85, 1.15)))
        if deep: [go(q + d * l * t, unit(d + g.normal(0, .55, 3) + (0, .15, 0)), l * .68, r * .66, deep - 1) for t in (.6, 1.)]
        else: T.add(prism(e, d, r * 1.3, r * 2.4, g, 4, .5), shining(T, 1.))
    [go(A3(*p) - (0, .03, 0), unit((math.cos(a) * .5, 1, math.sin(a) * .5)), .26 * k, .045 * k, 2 if a < 4 else 1) for a in (0, 2.1, 4.2)]; T.lit(A3(*p) + (0, .5 * k, 0), T.light)
@head('brass porcelain glow')
def i_coil(T, p, k, hangs):
    """a spiral that glows: wire round a rod, or a spring of light"""
    g = T.g; n = T.dial('turns', g.uniform(4, 7)); h = .42 * k; t = np.linspace(0, 1, int(n * 9)); r = .10 * k * (1 - .55 * t if T.dial('cone', g.uniform() < .5) else 1 + 0 * t); P = np.column_stack([np.cos(t * n * TAU) * r, .08 * k + t * h, np.sin(t * n * TAU) * r]) + p; T.add(tube(P, .013 * k, 4), shining(T, 1.1)); T.add(put(lathe([(.14, 0), (.12, .05), (.05, .08), (.04, .12)], 9), p, (0, 0, 0), k), T.c(0)); T.add(tube([A3(*p) + (0, .08 * k, 0), A3(*p) + (0, h + .16 * k, 0)], .022 * k, 6), T.st('bone')); T.add(lump(.045 * k, g, A3(*p) + (0, h + .19 * k, 0), 0, 1), T.c(0)); T.lit(A3(*p) + (0, h * .6, 0), T.light)
@head('paper#c8a878 pole rope', hang=True)
def i_paper(T, p, k, hangs):
    """a paper lamp: ball, drum or fish, ribs showing through"""
    g = T.g; w = T.dial('shape', g.choice(['ball', 'drum', 'drop'])); h = .46 * k; y = p[1] - h - .08 * k if hangs else p[1]; c = A3(p[0], y, p[2]); R = dict(ball=[.05, .15, .19, .20, .18, .13, .05], drum=[.13, .14, .14, .14, .14, .14, .13], drop=[.03, .10, .17, .20, .16, .09, .04])[w]; Y = np.linspace(0, h, 7); T.add(tube([c + (0, v, 0) for v in Y], np.array(R) * k * 1.05, 10, shape=lambda a, i: 1 - .05 * (i % 2)), shining(T, .5, .66)); [T.add(put(tube(ring((0, 0, 0), (R[i] + .006) * k * 1.05, 10), .006 * k, 3, False), c + (0, Y[i], 0)), T.c(1, .7)) for i in (1, 3, 5)]; [T.add(tube([c + (0, v, 0), c + (0, v + s * .04 * k, 0)], (R[j] + .02) * k, 8), T.c(1, .6)) for v, s, j in ((0, -1, 0), (h, 1, 6))]; T.add(blades(c - (0, .05 * k, 0), (0, -1, 0), g, 9, .18 * k, .008), T.st('brocade')); T.lit(c + (0, h * .5, 0), T.light)
@head('blackiron glow', hang=True)
def i_cage(T, p, k, hangs):
    """a round cage with a ball of light in it"""
    r = .17 * k; c = A3(*p) + (0, -r - .08 * k if hangs else r, 0); T.add(lump(r * .52, T.g, c, .05, 1), shining(T, 1.2)); [T.add(put(tube(ring((0, 0, 0), r, 12), .010 * k, 4, False), c, (90, a, 0)), T.c(0)) for a in (0, 45, 90, 135)]; T.add(put(tube(ring((0, 0, 0), r * 1.02, 12), .014 * k, 4, False), c), T.c(0)); T.add(lump(.035 * k, T.g, c + (0, r + .02 * k, 0), 0, 0), T.c(0)); T.lit(c, T.light)
@head('shell barnacle')
def i_shell(T, p, k, hangs):
    """a great shell, open, and the light where the pearl was"""
    g = T.g; c = A3(*p)
    for s, tilt in ((1, 62), (-1, 8)):
        V = [(0, 0, 0)]; n = 15
        for j, q in ((1, .5), (2, 1.)): V += [(math.sin(a) * .30 * q, (.05 * q + .035 * (i % 2) * q) * -1 + .10 * (q == .5) * -1, .02 + math.cos(a) * .34 * q) for i, a in enumerate(np.linspace(-1.35, 1.35, n))]
        F = [(0, 1 + i, 2 + i) for i in range(n - 1)] + [f for i in range(n - 1) for f in ((1 + i, 1 + n + i, 2 + n + i), (1 + i, 2 + n + i, 2 + i))]; m = put((np.array(V), np.array(F), None), c + (0, .10 * k, -.16 * k), (-tilt, 0, 0), k); T.add(m, T.c(0)); T.add((m[0] + (0, .012, 0) if tilt < 20 else m[0] + (0, 0, .012), m[1][:, ::-1], None), T.st('shell#c8b0b0'))
    T.add(lump(.075 * k, g, c + (0, .14 * k, .04 * k), 0, 1), shining(T, 1.3)); [T.add(rough(c + A3(math.cos(a) * .2, .0, math.sin(a) * .15) * k, .05 * k, g, 0, .3), T.c(1)) for a in g.uniform(0, 6.3, 6)]; T.lit(c + (0, .18 * k, .06), T.light)
@head('leafs twig glow', hang=True)
def i_flower(T, p, k, hangs):
    """a bell flower with a lit throat, hanging from its own stem"""
    g = T.g; c = A3(*p) - (0, .06 * k, 0) if hangs else A3(*p) + (0, .5 * k, 0); hangs or rod(T, [A3(*p), A3(*p) + (.05, .45 * k, 0), c + (.02, .08 * k, 0), c], .018 * k, 0, 5, 2); T.add(tube([c, c - (0, .10 * k, 0), c - (0, .24 * k, 0), c - (0, .33 * k, 0)], [.03 * k, .09 * k, .12 * k, .19 * k], 10, False, shape=lambda a, i: 1 + (.16 * math.cos(5 * a) if i == 3 else 0)), shining(T, .45, .6)); T.add(lump((.035 * k, .09 * k, .035 * k), g, c - (0, .2 * k, 0), 0, 1), shining(T, 1.4)); T.add(blades(c, (0, .2, 0), g, 5, .16 * k, .06), T.c(0)); T.lit(c - (0, .25 * k, 0), T.light)
@head('bronze blackiron', hang=True)
def i_censer(T, p, k, hangs):
    """a pierced ball on three chains, coals in it"""
    c = A3(*p) - (0, .42 * k, 0) if hangs else A3(*p) + (0, .16 * k, 0); T.add(put(lathe([(.03, -.16), (.05, -.13), (.13, -.06), (.15, .0)], 11), c, (0, 0, 0), k), T.c(0)); T.add(tube([c, c + (0, .05 * k, 0)], .125 * k, 10), shining(T, 1.)); T.add(put(lathe([(.15, .05), (.13, .12), (.06, .18), (.02, .25), (0, .27)], 11), c, (0, 0, 0), k), T.c(0)); [T.add(tube([c + A3(math.cos(a) * .15, .02, math.sin(a) * .15) * k, c + (0, .42 * k, 0)], .008 * k, 3), T.c(1)) for a in (0, 2.1, 4.2) if hangs]; T.lit(c + (0, .04 * k, 0), T.light)
@head('leather# hide', hang=False)
def i_eye(T, p, k, hangs):
    """an eye on a stalk that gives the light itself"""
    g = T.g; c = A3(*p) + (0, .17 * k, 0); T.add(lump(.15 * k, g, c, .03, 2), T.st('tooth')); d = unit((g.normal(0, .3), .15, 1)); T.add(put(dome(.095, .05, 11, 2), c + d * .115 * k, (75, 0, 0), k), shining(T, 1.2)); T.add(lump((.03 * k, .055 * k, .03 * k), g, c + d * .165 * k, 0, 1), T.st('pit')); T.add(put(dome(.165, .10, 10, 2), c + (0, .055 * k, -.01), (-14, 0, 0), k), T.c(0)); T.add(put(dome(.165, .09, 10, 2), c - (0, .06 * k, 0), (166, 0, 0), k), T.c(0)); T.lit(c + d * .2 * k, T.light)
HEAD['eye']['slots'] = 'meat#6a3e40 hide'
# what carries it
def carry(f): STAND[f.__name__[3:]] = f; return f
@carry
def st_tripod(T, h, i): [rod(T, [(math.cos(a) * .30, -.03, math.sin(a) * .30), (math.cos(a) * .10, h * .55, math.sin(a) * .10), (math.cos(a) * .04, h - .02, math.sin(a) * .04)], .022, i, 5) for a in (.5, 2.6, 4.7)]; T.add(put(tube(ring((0, 0, 0), .15, 9), .012, 4, False), (0, h * .38, 0)), T.c(i)); return A3(0, h, 0), False
@carry
def st_pole(T, h, i): rnd(T, [(.24, -.02), (.24, .05), (.13, .09), (.06, .18), (.045, .3)], 1, i); rod(T, [(0, .1, 0), (0, h, 0)], .032, i, 7); T.add(lump(.06, T.g, (0, h * .5, 0), 0, 1), T.c(i)); rnd(T, [(.05, 0), (.11, .05), (.10, .07)], 1, i, 8, at=(0, h - .07, 0)); return A3(0, h, 0), False
@carry
def st_hook(T, h, i): T.pole((0, -.05, 0), (.02, h * .92, 0), .042, .034, T.c(i) if T.word(i) in ('pole', 'beam', 'bark') else T.st('pole'), k=4); r = .30; rod(T, [(.02, h * .86, 0), (.03, h + .06, 0), (.03 + r * .55, h + .20, .05), (.03 + r, h + .06, .08), (.03 + r, h - .02, .08)], .018, T.st('blackiron'), 5, 2); [T.add(rough((math.cos(a) * .14, .03, math.sin(a) * .14), .09, T.g, 0, .25), T.st('stone')) for a in np.arange(5) * 1.26]; return A3(.03 + r, h - .02, .08), True
@carry
def st_branch(T, h, i): g = T.g; q = T.c(i) if T.word(i) in ('root', 'bark', 'twig', 'coral') else T.st('root'); limb(T, [(0, -.05, 0), (.05, h * .3, .04), (-.05, h * .65, 0), (.0, h * .96, 0)], .085, .045, q, 6, 3); [limb(T, [(0, .15, 0), (math.cos(a) * .2, .06, math.sin(a) * .2), (math.cos(a) * .4, -.02, math.sin(a) * .4)], .05, .015, q, 5, 2) for a in (.3, 1.9, 3.4, 5.)]; [limb(T, [(0, h * t, 0), (math.cos(a) * .18, h * t + .16, math.sin(a) * .18), (math.cos(a) * .2, h * t + .42, math.sin(a) * .2)], .03, .008, q, 4, 2) for t, a in ((.5, 1.), (.72, 3.8), (.84, 2.2))]; return A3(0, h * .96, 0), False
@carry
def st_stone(T, h, i): g = T.g; y = 0; q = T.c(i) if T.word(i) in ('stone', 'rock', 'marble', 'granite', 'limestone', 'salt') else T.st('stone'); L = [(.40, .14), (.26, h * .5), (.24, h - .14 - h * .5 - .12), (.36, .12)]; [(T.add(cube((g.normal(0, .006), sum(b for _, b in L[:j]) - .02, g.normal(0, .006)), (w, b, w), g, .010, .03, (0, g.normal(0, 3), 0)), q)) for j, (w, b) in enumerate(L)]; return A3(0, h - .02, 0), False
@carry
def st_bone(T, h, i): g = T.g; q = T.st('bone'); [T.add(tube([(math.cos(a) * .16, -.03, math.sin(a) * .16), (math.cos(a) * .09, .06, math.sin(a) * .09), (math.cos(a) * .05, h * .5, math.sin(a) * .05), (math.cos(a) * .07, h - .06, math.sin(a) * .07), (math.cos(a) * .08, h, math.sin(a) * .08)], [.05, .035, .028, .036, .05], 5), q) for a in (.4, 2.5, 4.6)]; T.coil((0, h * .5, 0), (0, 1, 0), .09, 3, .014, stuff=T.st('rope'), n=8); T.coil((0, h * .84, 0), (0, 1, 0), .10, 2, .014, stuff=T.st('rope'), n=8); return A3(0, h, 0), False
@carry
def st_figure(T, h, i): m = T.mark(); q = T.c(i) if T.word(i) in ('stone', 'marble', 'bronze', 'wax', 'salt') else T.st('stone'); person(T, (0, 0, 0), h * .94, q, arms='sword', n=8); T.P = [p for p in T.P if p['stuff'] != T.st('steel')]; T.r['mix'].pop(T.st('steel'), None); T.r['mix'].pop('q_steel_7c8088', None); rod(T, [(0, h * .50, .27), (0, h * .74, .27)], .03, q); return A3(0, h * .74, .27), False
def w_plate(T, i, y0=.02, y1=.5): T.add(block(-.09, .09, y0, y1, -.34, -.27, T.g, .003, .02), T.c(i)); T.add(tube([(0, (y0 + y1) / 2, -.30), (0, (y0 + y1) / 2, -.18)], .05, 7), T.c(i))
def lamp_(name, form, light='FIRE', colours='', of='', on='stand', foot=None, high=None, size=None, seed=None, tris=900, out=256, over='', extra=None, **dials):
    if form not in HEAD: raise SystemExit(f'{name}: no lamp called {form}. There are: ' + ' '.join(HEAD))
    H = HEAD[form]; T = Quick(name, H['slots'], colours, of, seed, tris, out, over=over, blood=.05, **{**H['dials'], **dials}); T.light = hexed(light); T.lightword = light if light in LIGHTS else None; T.blow = 0; g = T.g; k = size or (g.uniform(1.15, 1.35) if on == 'stand' else g.uniform(.9, 1.05) if on == 'wall' else g.uniform(1.0, 1.25)); T.s = int(g.integers(1, 900)); T.kind = form; T.holes = []
    if on == 'stand':
        can = dict(mushroom=['branch', 'stone'], coral=['branch', 'stone'], crystal=['stone', 'tripod', 'branch'], skull=['bone', 'pole', 'stone'], torch=['pole', 'bone'], shell=['stone', 'tripod'], eye=['branch', 'bone'], tree=['pole', 'tripod'], brazier=['tripod', 'stone', 'pole'], bowl=['tripod', 'stone', 'figure', 'pole'], coil=['pole', 'tripod', 'stone']).get(form, ['hook', 'pole', 'branch'] if H['hang'] else ['pole', 'tripod', 'stone']); f = foot or str(g.choice(can)); f in STAND or exit(f'{name}: a lamp can not stand on {f}. It can on: ' + ' '.join(STAND)); h = high or {'brazier': 1.05, 'bowl': 1.10, 'mushroom': .9, 'coral': .95, 'crystal': 1.0, 'shell': 1.0}.get(form, 1.65) * g.uniform(.94, 1.1); p, hangs = STAND[f](T, h, 0); H['build'](T, p, k, hangs)
    elif on == 'wall':
        hangs = H['hang'] and g.uniform() < .8; f = foot or str(g.choice(['arm', 'scroll', 'root'] if T.word(0) not in ('fungus', 'coral') else ['root'])); q = 0 if T.word(0) in ('blackiron', 'brass', 'bronze', 'iron', 'rust') else T.st('blackiron')
        if f == 'root': limb(T, [(0, .1, -.36), (.03, .16, -.12), (-.02, .22, .06), (0, .28 if not hangs else .66, .10)], .075, .035, T.st('root'), 6, 3); p = A3(0, .28 if not hangs else .66, .10)
        else: T.add(block(-.10, .10, .02 if not hangs else .30, .46 if not hangs else .76, -.36, -.27, g, .003, .02), T.c(q) if isinstance(q, int) else q); p = A3(0, .24, .10) if not hangs else A3(0, .68, .10); rod(T, [(0, .16, -.30), (0, .10, -.08), (0, .13, .08), p] if not hangs else [(0, .56, -.30), (0, .74, -.15), (0, .76, .02), p], .020, q, 5, 2); f == 'scroll' and T.add(put(tube([(math.cos(a) * a * .013, math.sin(a) * a * .013, 0) for a in np.linspace(1, 11, 14)], .010, 4), (0, .30 if not hangs else .58, -.12), (0, 90, 0)), T.c(q) if isinstance(q, int) else q)
        H['build'](T, p, k * (.72 if form in ('brazier', 'bowl', 'tree', 'mushroom', 'coral') else .9), hangs)
    elif on == 'floor':
        if H['hang'] or form in ('coil', 'cage', 'lantern', 'jar'): n = int(T.dial('many', g.integers(1, 3 if form in ('paper', 'cage', 'coil') else 4)))
        else: n = 1
        if form in ('torch',): T.d['lean'] = (.25, 1, .1); [T.add(rough((math.cos(a) * .15, .05, math.sin(a) * .15), .11, g, 0, .25), T.st('stone')) for a in np.arange(7) * .9]; H['build'](T, A3(.08, .62, 0), k, False)
        elif form == 'tree': [(T.add(tube([(x, -.02, z), (x, .05, z), (x, h, z)], [.075, .045, .04], 7), T.c(1)), T.lit((x, h + .02, z), T.light, flame=.13)) for x, z, h in zip(g.normal(0, .16, 9), g.normal(0, .16, 9), g.uniform(.07, .34, 9))]; T.add(wob(put(dome(.36, .05, 11, 2)), g, .06), T.c(1)); T.burns = [.45, T.light, 0, 0, 0]
        else: [H['build'](T, A3(*((0, 0) if j == 0 else (math.cos(j * 2.3) * .3, math.sin(j * 2.3) * .3)), 0)[[0, 2, 1]], k * (1 if j == 0 else g.uniform(.6, .8)), False) for j in range(n)]; T.burns and T.burns.__setitem__(0, max(T.burns[0], .35))
    else: raise SystemExit(f"{name}: a lamp is on='stand', 'wall' or 'floor'")
    T.sort = on; extra and extra(T, None, T); T.reach = T.blow
    T.brk = None; return T

# ------------------------------------------------------------------------------------------------ small things that break. All stand on y 0, look towards +z, and are about knee to hip high
@small_('oak beam blackiron', 'wood', 11, top=True)
def s_crate(T):
    """a crate: lid=0 open with something in it"""
    g = T.g; w, h, d = g.uniform(.62, .85), g.uniform(.55, .8), g.uniform(.55, .75); box_(T, (0, 0, 0), (w, h, d), 0, 1); q = T.dial('lid', g.uniform() < .7); T.shift(0, (0, 0, 0), (0, g.uniform(-9, 9), 0))
    if not q: m = T.mark(); T.add(slab((w * .1, h, d * .1), (w * .98, .05, d * .98), (9, 14, 0)), T.c(0, 1.15)); [good(T, 'bottle', (x, h * .8, -d * .25), .32) for x in (-.18, .02)]
    if g.uniform() < .5: m = T.mark(); box_(T, (0, 0, 0), (w * .55, h * .5, d * .55), 0, 1); T.shift(m, (w * .75, 0, g.uniform(-.1, .25)), (0, g.uniform(20, 60), 0))
@small_('oak blackiron', 'wood', 12, along='y', top=True, fill=['rats'])
def s_barrel(T):
    """a barrel, standing, or lying on chocks (lying=1)"""
    g = T.g; r, h = g.uniform(.30, .38), g.uniform(.8, 1.0); n = 12; T.add(tube([(0, y * h, 0) for y in (0, .02, .25, .5, .75, .98, 1.)], np.array([.80, .84, .97, 1.02, .97, .84, .80]) * r, n, cap=False, shape=lambda a, i: 1 + .012 * math.cos(n * a)), T.c(0)); T.add(put(dome(r * .80, .001, n, 1), (0, h * .955, 0)), T.c(0, .8)); T.add(put(dome(r * .80, .001, n, 1), (0, h * .045, 0), (180, 0, 0)), T.c(0, .7)); [T.add(tube([(0, y * h - .025, 0), (0, y * h + .025, 0)], r * k * 1.03, n, cap=False), T.c(1)) for y, k in ((.10, .88), (.30, .985), (.70, .985), (.90, .88))]
    if T.dial('lying', g.uniform() < .3): T.shift(0, (-h / 2, r, 0), (0, 0, -90)); [T.add(cube((x, -.01, z), (.12, .14, .14), g, .01, .02), T.st('beam')) for x in (-h * .25, h * .25) for z in (-.24, .24)]; T.add(tube([(h * .5, r * .5, 0), (h * .5 + .10, r * .5, 0)], .03, 6), T.st('brass')); T.spot((h * .55, 0, 0), .2, rgb('#1c1410'), .7, .3)
@small_('clay clay#5a3a2a rope', 'clay', 11, fill=['ash', 'flies'])
def s_jar(T):
    """jars: one large, two beside it, a lid, a band of paint"""
    g = T.g
    for x, z, k in ((0, 0, 1.), (.36, .16, .6), (-.26, .28, .45))[:int(T.dial('many', g.integers(1, 4)))]: q = g.choice(['fat', 'tall', 'round']); R = dict(fat=[(.17, 0), (.29, .20), (.31, .38), (.22, .56), (.15, .62), (.19, .70), (.15, .69)], tall=[(.12, 0), (.20, .22), (.22, .46), (.14, .72), (.10, .80), (.14, .88), (.10, .87)], round=[(.13, 0), (.30, .16), (.33, .30), (.26, .45), (.12, .52), (.15, .58), (.11, .57)])[str(q)]; m = put(lathe(R, 11), (x, 0, z), (g.normal(0, 3), g.uniform(0, 90), g.normal(0, 3)), k * g.uniform(.95, 1.15)); T.add(m, T.c(0, g.uniform(.8, 1.2))); y = R[2][1] * k; T.spot((x, y, z), .1 * k, rgb('#1e1814'), 0, .8); T.add(put(tube(ring((0, 0, 0), R[2][0] * 1.03, 11), .018, 4, False), (x, y, z), (0, 0, 0), k), T.c(1)); T.add(put(dome(R[-1][0], .02, 9, 1), (x, (R[-1][1] - .04) * k, z), (0, 0, 0), k), T.st('pit'))
    if g.uniform() < .5: T.add(put(dome(.17, .09, 9, 2), (0, .66, 0)), T.c(1)); T.coil((0, .60, 0), (0, 1, 0), .17, 2, .014, stuff=T.c(2), n=8)
@small_('wicker wicker#5a4630 cloth', 'straw', 11, fill=['rats'])
def s_basket(T):
    """a basket with something in it: in_='apples', 'fish', 'rags', 'skulls', 'bread', 'coal'"""
    g = T.g; r, h = .34, g.uniform(.34, .5); T.add(tube([(0, 0, 0), (0, h * .5, 0), (0, h, 0)], [r * .72, r * .92, r], 13, cap=False, shape=lambda a, i: 1 + .03 * math.cos(13 * a + i * 3.1)), T.c(0)); T.add(put(tube(ring((0, 0, 0), r * 1.01, 13), .032, 5, False), (0, h, 0)), T.c(1)); T.add(put(tube(ring((0, 0, 0), r * .86, 13), .02, 4, False), (0, h * .4, 0)), T.c(1)); T.add(put(dome(r * .95, .10, 11, 2), (0, h * .74, 0)), T.st('shade')); w = T.dial('in_', g.choice(['apples', 'rags', 'fish', 'bread', 'skulls', 'coal']))
    for a, q in zip(g.uniform(0, 6.3, 9), g.uniform(0, .8, 9)):
        p = A3(math.cos(a) * r * q, h * .92 + .06 * (1 - q), math.sin(a) * r * q)
        if w == 'apples': T.add(lump(.075, g, p, .06, 1), T.st('pot#7a2c22' if a < 4 else 'pot#6a6a2c'))
        elif w == 'coal': T.add(rough(p, .09, g, 0, .3), T.st('coal'))
        elif w == 'bread': T.add(lump((.10, .06, .07), g, p, .08, 1), T.st('fat#8a6238'))
        elif w == 'rags': T.add(wob(put(dome(.14, .09, 7, 2), p), g, .12), T.c(2, g.uniform(.7, 1.3)))
        elif w == 'fish': d = unit((g.normal(), .15, g.normal())); T.add(tube([p - d * .15, p - d * .08, p + d * .06, p + d * .13, p + d * .19], [.02, .045, .05, .015, .05], 6, flat=.5), T.st('silver#7c8890'))
        elif w == 'skulls' and q > .25 and a < 5: skull(T, p, .10, None, math.degrees(a))
    T.dial('handle', g.uniform() < .5) and rod(T, [(-r, h, 0), (-r * .7, h + .3, 0), (0, h + .42, 0), (r * .7, h + .3, 0), (r, h, 0)], .02, 1, 5, 2)
@small_('sack rope sack#6a5c44', 'straw', 11, fill=['rats'])
def s_sack(T):
    """sacks leaning on each other, tied, one that has burst"""
    g = T.g
    for j, (x, z, k, a) in enumerate(((0, 0, 1., 4), (.42, .08, .85, -14), (-.36, .16, .7, 18), (.05, .38, .5, 60))[:int(T.dial('many', g.integers(2, 5)))]): m = tube([(0, 0, 0), (0, .06, 0), (0, .26, 0), (0, .46, .0), (0, .60, .0), (0, .66, .0), (0, .76, .0)], [.20, .27, .29, .23, .10, .06, .12], 10, shape=lambda t, i: 1 + .08 * math.cos(3 * t + j) + (.12 * math.cos(5 * t) if i > 4 else 0)); T.add(put(wob(m, g, .03), (x, 0, z), (g.normal(0, 4), g.uniform(0, 360), a), (k * 1.05, k, k * .85)), T.c(2 if j % 2 else 0, g.uniform(.85, 1.15))); mm = turn((0, 0, a)); T.coil(A3(x, 0, z) + mm @ A3(0, .655 * k, 0), mm @ A3(0, 1, 0), .07 * k, 2, .013, stuff=T.c(1), n=7)
    if g.uniform() < .5: T.add(wob(put(dome(.26, .10, 10, 2), (.2, -.02, .42)), g, .05), T.st(T.d.get('spilt', 'sand#8a7448')))
@small_('pot#4a4238 bronze bone', 'clay', 11, fill=['ash', 'bones'], rich=[1, 1, 2], goods='dust')
def s_urn(T):
    """an urn on a foot, with handles and a lid"""
    g = T.g; k = g.uniform(.9, 1.15); rnd(T, [(.16, 0), (.17, .05), (.08, .12), (.10, .16), (.25, .38), (.27, .52), (.20, .66), (.11, .72), (.14, .78)], k, 0, 11); rnd(T, [(.15, .78), (.12, .85), (.04, .90), (.05, .95), (0, .98)], k, 1, 9); [rod(T, [A3(s * .24, .56, 0) * k, A3(s * .38, .68, 0) * k, A3(s * .30, .80, 0) * k, A3(s * .13, .74, 0) * k], .02, 1, 5, 2) for s in (-1, 1)]; [T.add(put(tube(ring((0, 0, 0), q, 11), .014, 4, False), (0, y, 0), (0, 0, 0), k), T.c(1)) for q, y in ((.265, .44), (.275, .52))]; g.uniform() < .5 and skull(T, (0, .46 * k, .25 * k), .075, T.c(2), 0, jaw=False)
@small_('blackiron coal bone', 'iron', 11, mix='bone')
def s_pot(T):
    """a cooking pot on three feet, what was cooked still in it"""
    g = T.g; k = g.uniform(.95, 1.2); m = T.mark(); rnd(T, [(.05, .10), (.24, .14), (.34, .30), (.33, .46), (.27, .54), (.31, .59), (.27, .57), (.26, .50)], k, 0, 12); T.add(put(dome(.27, .02, 10, 1), (0, .50 * k, 0), (0, 0, 0), k), T.st('slime' + T.d.get('stew', '#4a4424'))); [rod(T, [A3(math.cos(a) * .22, .2, math.sin(a) * .22) * k, A3(math.cos(a) * .30, -.02, math.sin(a) * .30) * k], .035, 0, 5) for a in (.5, 2.6, 4.7)]; [rod(T, [A3(math.cos(a) * .1, .5, math.sin(a) * .1) * k, A3(math.cos(a) * .33, .72, math.sin(a) * .3) * k], .025, T.c(2), 5) for a in g.uniform(0, 6.3, 2)]; skull(T, A3(.06, .53, -.06) * k, .10, T.c(2), 40, -20); [T.add(rough((math.cos(a) * .3, .03, math.sin(a) * .3), .07, g, 0, .3), T.c(1)) for a in np.arange(7) * .9]
@small_('bone bone#7a6e54', 'bone', 16, rich=[.6, 1, 1.8], fill=['rats'])
def s_bones(T):
    """a heap of bones, a skull or three, a ribcage"""
    g = T.g; [T.add(tube([(p := A3(g.normal(0, .22), .05 + .06 * j / 3, g.normal(0, .22))) - (d := unit((g.normal(), g.normal(0, .25), g.normal())) * g.uniform(.12, .26)), p - d * .8, p + d * .8, p + d], [.045, .025, .025, .045], 5), T.c(j % 2, g.uniform(.8, 1.15))) for j in range(12)]; [skull(T, (x, y, z), .135, T.c(0, g.uniform(.85, 1.1)), g.uniform(-70, 70), g.uniform(-20, 10)) for x, y, z in ((.05, .36, .02), (-.28, .13, .20), (.32, .13, .14))[:int(T.dial('skulls', g.integers(1, 4)))]]; g.uniform() < .6 and [T.add(tube(spline([(-.1 + j * .1, .1, -.22), (-.1 + j * .1, .34, -.28), (-.08 + j * .1, .40, -.08), (-.06 + j * .1, .28, .06)], 2), [.03, .03, .028, .026, .022, .016, .01], 4), T.c(1)) for j in range(4)]
@small_('stone stone#5a5850 bone', 'stone', 10, goods='nails')
def s_cairn(T):
    """stones piled for somebody, with what he left on top"""
    g = T.g; y = 0; [T.add(rough((math.cos(a) * .32, .10, math.sin(a) * .32), (.20, .14, .17), g, 0, .2), T.c(j % 2, g.uniform(.85, 1.15))) for j, a in enumerate(np.arange(7) * .9)]
    for r in (.30, .24, .19, .15, .11): T.add(rough((g.normal(0, .02), y + r * .42, g.normal(0, .02)), (r, r * .42, r * .9), g, 1, .16), T.c(int(g.integers(0, 2)), g.uniform(.85, 1.15))); y += r * .76
    w = T.dial('on', g.choice(['skull', 'stick', 'nothing'])); w == 'skull' and skull(T, (0, y + .10, .02), .11, T.c(2), g.uniform(-20, 20)); w == 'stick' and (rod(T, [(0, y - .1, 0), (.03, y + .55, 0)], .02, T.st('pole')), drape(T, (.03, y + .52, 0), (.3, y + .46, .03), .22, T.st('cloth#6a2c28'), None, 1, .04, .5, 5, 2))
@small_('bark oak#8a7048 fungus', 'wood', 12, along='y', top=True, goods='resin')
def s_stump(T):
    """a stump with roots, rings, an axe or fungus on it"""
    g = T.g; h = g.uniform(.38, .6); k = g.uniform(0, 6); r = .30; T.add(tube([(0, -.04, 0), (0, .12, 0), (0, h, 0)], [r * 1.35, r * 1.02, r * .95], 11, cap=False, shape=lambda a, i: 1 + .09 * math.cos(5 * a + k)), T.c(0)); T.add(put(dome(r * .96, .02, 11, 2), (0, h - .02, 0)), T.c(1)); [T.add(put(tube(ring((0, 0, 0), r * q, 11), .006, 3, False), (0, h + .004, 0)), T.c(1, .6)) for q in (.35, .62)]; [limb(T, [(math.cos(a) * r * .8, .18, math.sin(a) * r * .8), (math.cos(a) * r * 1.6, .04, math.sin(a) * r * 1.6), (math.cos(a) * r * 2.1, -.03, math.sin(a) * r * 2.1)], .09, .02, T.c(0, .9), 5, 2) for a in np.arange(5) * 1.26 + k]
    w = T.dial('on', g.choice(['axe', 'fungus', 'candle']));
    if w == 'axe': rod(T, [(.05, h + .06, 0), (.42, h + .46, .05)], .02, T.st('pole')); T.add(slab((.06, h - .04, 0), (.05, .17, .13), (0, 0, -42)), T.st('steel'))
    elif w == 'fungus': [T.add(put(lathe([(0, 0), (.09, .01), (.12, .04), (.06, .08), (0, .09)], 8), (math.cos(a) * r, y, math.sin(a) * r), (0, 0, 0), g.uniform(.7, 1.4)), T.c(2)) for a, y in zip(g.uniform(0, 3.1, 6), g.uniform(.1, h, 6))]
    else: [T.add(tube([(x, h, z), (x, h + q, z)], [.045, .03], 6), T.st('wax')) for x, z, q in ((0, 0, .18), (.1, .06, .10), (-.09, .08, .13))]
@small_('bark oak#9a7e54 rope', 'wood', 14, goods='resin')
def s_logs(T):
    """split logs piled between two stakes"""
    g = T.g; [T.add(put(tube([(-.42, 0, 0), (.42, 0, 0)], .085 * g.uniform(.85, 1.15), 6), (g.normal(0, .02), .085 + r * .150, (c - (3 - r % 2 * 1) / 2 + .5 * 0) * .175 + .09), (0, g.normal(0, 3), 0)), T.c(0, g.uniform(.8, 1.15))) for r in range(int(T.dial('rows', 3))) for c in range(4 - r % 2)]
    ends = [p for p in T.P]; [T.add(put(dome(.078, .006, 6, 1), (s * .425 + p['V'][:, 0].mean(), p['V'][:, 1].mean(), p['V'][:, 2].mean()), (0, 0, -90 * s)), T.c(1, g.uniform(.85, 1.1))) for p in ends for s in (1,)]; [rod(T, [(x, -.03, z), (x, .62, z)], .03, 0, 5) for x in (-.3, .3) for z in (-.31, .36)]
@small_('twig bone wicker', 'straw', 10, fill=['flies'], rich=[1, .5, 2])
def s_nest(T):
    """a nest with eggs, or what hatched and ate the rest"""
    g = T.g
    for j in range(34): a, r = g.uniform(0, 6.3), g.uniform(.26, .42); t = g.uniform(.5, .9); T.add(tube([(math.cos(a) * r, .04 + .2 * (j / 34), math.sin(a) * r), (math.cos(a + t) * r * 1.04, .08 + .22 * (j / 34) + g.normal(0, .03), math.sin(a + t) * r * 1.04)], .014, 3), T.c(0, g.uniform(.7, 1.4)))
    T.add(put(lathe([(.42, 0), (.44, .14), (.34, .24), (.22, .10), (0, .07)], 12)), T.c(2, .7)); [T.add(put(lump((.09, .12, .09), g, (0, 0, 0), .02, 1), (x, .20, z), (g.uniform(-40, 40), 0, g.uniform(-40, 40))), T.st('shell' + T.d.get('egg', '#8a8e84'))) for x, z in ((0, .02), (.15, -.06), (-.13, -.1), (-.02, .19))[:int(T.dial('eggs', g.integers(2, 5)))]]
@small_('blackiron bone sack', 'iron', 11, mix='bone', rich=[.8, 1.5, 1])
def s_cage(T):
    """a cage, small, with somebody small in it, long dead"""
    g = T.g; r, h = .30, g.uniform(.62, .85); n = 10; [T.add(tube([(math.cos(a) * r, .04, math.sin(a) * r), (math.cos(a) * r, h * .72, math.sin(a) * r), (math.cos(a) * r * .6, h * .93, math.sin(a) * r * .6), (0, h, 0)], .013, 4), T.c(0)) for a in np.arange(n) / n * TAU]; [T.add(put(tube(ring((0, 0, 0), r * 1.02, 12), .018, 4, False), (0, y, 0)), T.c(0)) for y in (.05, h * .40, h * .72)]; T.add(put(dome(r, .04, 11, 1)), T.c(0, .8)); T.add(put(tube(ring((0, 0, 0), .06, 8), .013, 4, False), (0, h + .05, 0), (90, 0, 0)), T.c(0)); skull(T, (.03, .15, .05), .10, T.c(1), g.uniform(-40, 40)); [T.add(tube([(g.normal(0, .1), .07, g.normal(0, .1)), (g.normal(0, .15), .09, g.normal(0, .15))], .02, 5), T.c(1)) for _ in range(5)]
@small_('hide#4c2c22 paper hide#2e3a34', 'paper', 11, top=True, rich=[.6, .6, 1.4])
def s_books(T):
    """books in heaps, one open on top"""
    g = T.g
    for x, z, n in ((0, 0, int(g.integers(6, 11))), (.36, .10, int(g.integers(3, 6))), (-.18, .36, 2)):
        y = 0
        for _ in range(n): q = g.uniform(.045, .085); w = g.uniform(.24, .34); a = g.normal(0, 22); s_ = T.st('hide' + str(g.choice(['#4c2c22', '#2e3a34', '#5a4a34', '#26262e', '#6a3a2a', '#3a2c3c']))) if not T.told else T.c(int(g.choice([0, 2])), g.uniform(.8, 1.2)); dx, dz = g.normal(0, .02, 2); [T.add(slab((x + dx, y + e, z + dz), (w * k, t, w * .74 * k), (0, a, 0)), st) for e, t, k, st in ((0, .012, 1., s_), (.012, q - .024, .93, T.c(1)), (q - .012, .012, 1., s_))]; y += q
        if n > 5: X = np.linspace(-1, 1, 7); V = np.array([(x + u * .22, y + .02 + .05 * (1 - (abs(u) - .45) ** 2 * 3.2) * (abs(u) > .02), z + s * .15) for s in (-1, 1) for u in X]); T.add((V, grid(None, 6, 1), None), T.st('script')); T.add(slab((x, y, z), (.46, .014, .32)), T.c(0))
@small_('oak blackiron gold', 'wood', 12, rich=[6, 2.5, 3])
def s_chest(T):
    """a chest with bands and a lock; open=1: open, something still in it"""
    g = T.g; w, h, d = g.uniform(.7, .9), .34, .46; n = 7; T.add(cube((0, 0, 0), (w, h, d), g, .004, .015), T.c(0)); L = T.mark(); A_ = np.linspace(0, math.pi, n + 1); P = [(math.cos(a) * d / 2, math.sin(a) * d * .36) for a in A_]; V = np.array([(x, y, z) for x in (-w / 2, w / 2) for z, y in P]); F = [f for i in range(n) for f in ((i, i + 1, i + n + 2), (i, i + n + 2, i + n + 1))] + [(0, i + 1, i) for i in range(1, n)] + [(n + 1, n + 1 + i, n + 2 + i) for i in range(1, n)]; T.add((V, np.array(F), None), T.c(0, 1.1)); [T.add(tube([(x, y * 1.03 + .003, z * 1.03) for z, y in P], .024, 4, flat=.4), T.c(1)) for x in (-w * .40, 0, w * .40)]
    o = T.dial('open', g.uniform() < .35); T.shift(L, (0, h, 0) if not o else (0, h + d * .42, -d * .52), (0, 0, 0) if not o else (-78, 0, 0)); [T.add(block(x - .035, x + .035, .0, h, d / 2 - .02, d / 2 + .022, g, .002, .008), T.c(1)) for x in (-w * .40, w * .40)]; T.add(block(-.07, .07, h - .16, h + .03, d / 2 - .02, d / 2 + .04, g, .002, .01), T.c(2)); T.add(lump((.018, .03, .01), g, (0, h - .07, d / 2 + .042), 0, 0), T.st('pit')); [T.add(put(tube(ring((0, 0, 0), .06, 7), .012, 4, False), (s * (w / 2 + .02), h * .6, 0), (90, 90, 0)), T.c(1)) for s in (-1, 1)]
    if o: T.add(put(dome(1, .10, 10, 2), (0, h - .06, 0), (0, 0, 0), (w * .44, 1, d * .42)), T.c(2)); [T.add(put(tube([(0, 0, 0), (0, .012, 0)], .045, 7), (g.uniform(-w * .4, w * .4), h + .035, g.uniform(-.15, .2)), (g.normal(0, 25), 0, g.normal(0, 25))), T.c(2, g.uniform(.9, 1.3))) for _ in range(9)]
@small_('beam clear#2e4a38 clear#4a3020', 'glass', 12, spill='wine', mix='wood', rich=[.6, .4, .8])
def s_bottles(T):
    """a rack of bottles, one row missing"""
    g = T.g; w, h = .8, .78; [T.add(slab((s * w / 2, 0, 0), (.05, h, .34)), T.c(0)) for s in (-1, 1)]; [T.add(slab((0, y, 0), (w, .04, .34)), T.c(0, 1.1)) for y in (.04, .28, .52, .76)]; [T.add(put(lathe([(.045, -.15), (.05, .04), (.018, .10), (.018, .20), (0, .20)], 6), (-w / 2 + .10 + c * .125, y + .09, .02), (90, 0, 0)), T.c(1 + int(g.integers(0, 2)), g.uniform(.7, 1.4))) for y in (.08, .32, .56) for c in range(6) if g.uniform() < .82]; [good(T, 'bottle', (x, .80, 0), .36) for x in (-.22, .04, .2)]
@small_('shell shell#7a6a70 barnacle', 'bone', 14, goods='dust', rich=[.6, .5, 2])
def s_shells(T):
    """a heap of shells: fans, spirals, a crab's claw"""
    g = T.g; T.add(wob(put(dome(.38, .16, 11, 2), (0, -.02, 0)), g, .05), T.c(2, .8))
    for j in range(13):
        a, r = g.uniform(0, 6.3), g.uniform(0, .36); p = A3(math.cos(a) * r, .16 - r * .3, math.sin(a) * r); k = g.uniform(.10, .2)
        if j % 3: V = np.array([(0, 0, -.5)] + [(math.sin(t) * .62, .10 + .06 * (i % 2), math.cos(t) * .62 - .15) for i, t in enumerate(np.linspace(-1.3, 1.3, 8))]); T.add(put((V, np.array([(0, i + 1, i + 2) for i in range(7)]), None), p, (g.uniform(-50, 10), g.uniform(0, 360), 0), k), T.c(j % 2, g.uniform(.8, 1.2)))
        else: t = np.linspace(0, 1, 13); T.add(put(tube(np.column_stack([np.cos(t * 15) * .3 * (1 - t), t * 1.0, np.sin(t * 15) * .3 * (1 - t)]), .28 * (1 - t) + .02, 5), p, (g.uniform(40, 90), g.uniform(0, 360), 0), k * 1.3), T.c(j % 2, g.uniform(.8, 1.2)))
@small_('ice snow', 'ice', 14, rich=[.5, 1.5, 1.5])
def s_ice(T):
    """a block of ice with something in it"""
    g = T.g; w = T.dial('what', g.choice(['skull', 'sword', 'nothing'])); T.add(cube((0, -.02, 0), (.62, .72, .56), g, .05, .10), T.c(0)); [T.add(prism((math.cos(a) * .3, -.03, math.sin(a) * .28), (math.cos(a) * .5, 1, math.sin(a) * .5), .09, g.uniform(.2, .5), g, 5, .4), T.c(0, 1.3)) for a in g.uniform(0, 6.3, 5)]; w == 'skull' and skull(T, (0, .40, .22), .15, None, g.uniform(-20, 20)); w == 'sword' and (T.add(slab((.05, .3, .0), (.06, .95, .02), (0, 20, 12)), T.st('steel')), T.add(slab((-.16, 1.12, .0), (.28, .05, .05), (0, 20, 12)), T.st('brass'))); T.add(wob(put(dome(.36, .10, 10, 2), (0, .66, 0)), g, .05), T.c(1)); T.add(wob(put(dome(.52, .09, 11, 2), (0, -.03, 0)), g, .05), T.c(1))
@small_('fungus#8a7a64 fungus#6a3a30', 'fungus', 12, fill=['flies'], goods='dust')
def s_mushrooms(T):
    """mushrooms, knee high, a ring of small ones"""
    g = T.g
    for j in range(int(T.dial('many', 6))): a = j * 2.4; r = 0 if j == 0 else g.uniform(.18, .40); s = 1.15 if j == 0 else g.uniform(.3, .75); c = A3(math.cos(a) * r, -.03, math.sin(a) * r); h = .46 * s; b = A3(g.normal(0, .05), 0, g.normal(0, .05)); T.add(tube([c, c + b * .4 + (0, h * .5, 0), c + b + (0, h, 0)], [.085 * s, .055 * s, .06 * s], 6), T.c(0)); T.add(put(lathe([(.05, -.02), (.27, -.04), (.28, .02), (.19, .14), (0, .20)], 9), c + b + (0, h, 0), (g.normal(0, 8), 0, g.normal(0, 8)), s), T.c(1, g.uniform(.8, 1.2))); [T.add(put(dome(.028, .015, 5, 1), c + b + (0, h, 0) + A3(math.cos(q) * .17, .155, math.sin(q) * .17) * s, (0, 0, 0), s), T.c(0, 1.2)) for q in g.uniform(0, 6.3, 4) if s > .6]
@small_('twig#4a3a30 nail pot#6a2028', 'wood', 12, goods='resin')
def s_thornbush(T):
    """a thorn bush, berries or rags in it"""
    g = T.g; W = [limb(T, [(0, -.04, 0), (math.cos(a) * .25, .42, math.sin(a) * .25), (math.cos(a) * .52, .52 * q, math.sin(a) * .52), (math.cos(a) * .6, .1, math.sin(a) * .6)], .034, .010, T.c(0, g.uniform(.8, 1.4)), 4, 2) for a, q in zip(np.arange(8) * .80, g.uniform(.6, 1.6, 8))]; T.add(many([thorn(p, g.normal(0, 1, 3) + (0, .4, 0), .12, .016, 3) for P in W for p in P[1::2]])[:2] + (None,), T.c(1)); [T.add(lump(.035, g, p + (0, .03, 0), 0, 0), T.c(2)) for P in W for p in P[2:5:2]]
@small_('oak beam blackiron', 'wood', 14, big=True, goods='nails')
def s_cart(T):
    """a hand cart, loaded: load='sacks', 'corpse', 'hay', 'stones', 'empty'"""
    g = T.g; T.add(slab((0, .40, 0), (.62, .05, 1.0)), T.c(0)); [T.add(plank((s * .31, .54, -.5), (s * .31, .54, .5), .2, .035, g, (s, 0, 0), seg=1), T.c(0, 1.1)) for s in (-1, 1)]; T.add(plank((-.31, .54, -.5), (.31, .54, -.5), .2, .035, g, (0, 0, -1), seg=1), T.c(0)); [T.add(tube([(s * .24, .40, -.4), (s * .25, .46, .5), (s * .22, .30, 1.15)], .028, 5), T.c(1)) for s in (-1, 1)]; [wheel_(T, (s * .42, .36, -.05), .36, 0, 1, 6, (0, 90, 0)) for s in (-1, 1)]; T.add(tube([(-.44, .36, -.05), (.44, .36, -.05)], .03, 5), T.c(1)); w = T.dial('load', g.choice(['sacks', 'corpse', 'hay', 'stones']))
    if w == 'sacks': [T.add(wob(put(dome(1, 1, 9, 3), (x, .42, z), (0, 0, 0), (.24, .26, .28)), g, .05), T.st('sack', None)) for x, z in ((-.1, -.2), (.12, .15))]
    elif w == 'hay': T.add(wob(put(dome(1, 1, 10, 3), (0, .42, 0), (0, 0, 0), (.36, .42, .52)), g, .06), T.st('straw')); T.add(blades(np.column_stack([g.normal(0, .2, 40), np.full(40, .66), g.normal(0, .25, 40)]), g.normal(0, 1, (40, 3)), g, 40, .22, .012), T.st('straw'))
    elif w == 'stones': [T.add(rough((g.normal(0, .14), .50 + .05 * (j % 3), g.normal(0, .24)), .13, g, 0, .2), T.st('stone')) for j in range(8)]
    elif w == 'corpse': T.add(wob(tube([(0, .52, .44), (0, .56, .2), (0, .58, -.15), (0, .55, -.42)], [.09, .17, .20, .10], 8), g, .04), T.st('linen#8a7c68')); T.add(tube([(.12, .55, -.1), (.34, .50, -.05), (.40, .24, .0)], [.055, .045, .03], 5), T.st('skin')); T.coil((0, .57, -.05), (0, 0, 1), (.19, .19), 1.5, .014, stuff=T.st('rope'), n=8); T.coil((0, .56, .25), (0, 0, 1), (.16, .16), 1.5, .014, stuff=T.st('rope'), n=8); T.spot((0, .6, -.3), .18, rgb('#4a1410'), .8, .5)
@small_('oak#5a4c3c blackiron water', 'wood', 9, along='y', spill='water')
def s_bucket(T):
    """a bucket, a mop or a rope with it: with_='water', 'blood', 'slime'"""
    g = T.g; w = T.dial('with_', g.choice(['water', 'blood', 'water'])); r, h = .22, .38; T.add(tube([(0, 0, 0), (0, h, 0)], [r * .80, r], 11, cap=False, shape=lambda a, i: 1 + .02 * math.cos(11 * a)), T.c(0)); T.add(put(dome(r * .92, .001, 11, 1), (0, h * .80, 0)), T.st({'water': 'water', 'blood': 'pot#4a100c', 'slime': 'slime'}[str(w)], rough=.1)); [T.add(tube([(0, y - .016, 0), (0, y + .016, 0)], r * k, 11, cap=False), T.c(1)) for y, k in ((.08, .87), (h * .78, .98))]; rod(T, [(-r, h, 0), (-r * .9, h + .13, .10), (0, h + .19, .16), (r * .9, h + .13, .10), (r, h, 0)], .010, 1, 4, 2); T.pole((.35, -.02, .15), (-.02, 1.15, -.12), .018, .016, T.st('pole'), k=2); T.add(blades((.35, .10, .15), (.2, -1, .1), g, 26, .22, .014), T.st('cloth')); T.spot((0, h, r), .10, rgb('#2a0c08' if w == 'blood' else '#14181a'), .7, .3, (0, 0, r + .1))
@small_('stone rock gold', 'stone', 11, rich=[1.5, .8, 2.5], goods='dust')
def s_idol(T):
    """an idol nobody remembers: a squat body, a great head, hands on its belly"""
    g = T.g; T.add(cube((0, -.02, 0), (.52, .14, .46), g, .012, .03), T.c(1)); w = T.dial('of_', g.choice(['toad', 'owl', 'bull', 'face'])); T.add(put(tube([(0, .10, 0), (0, .22, 0), (0, .42, .0), (0, .54, .0)], [.21, .25, .20, .13], 9), (0, 0, 0)), T.c(0)); hy = .68; T.add(lump((.22, .20, .19), g, (0, hy, .03), .03, 2), T.c(0)); [T.add(tube([(s * .22, .40, .04), (s * .30, .30, .12), (s * .09, .28, .23)], [.06, .055, .05], 5), T.c(0)) for s in (-1, 1)]; [T.add(lump((.052, .052, .03), g, (s * .09, hy + .05, .20), 0, 1), T.c(2)) for s in (-1, 1)]
    if w == 'bull': [T.add(tube([(s * .15, hy + .12, 0), (s * .32, hy + .20, .02), (s * .36, hy + .36, .06)], [.05, .04, .01], 5), T.c(0, 1.2)) for s in (-1, 1)]; T.add(lump((.12, .09, .09), g, (0, hy - .08, .19), .03, 1), T.c(0))
    elif w == 'owl': [T.add(thorn((s * .14, hy + .14, .04), (s * .3, 1, 0), .16, .06, 4), T.c(0)) for s in (-1, 1)]; T.add(thorn((0, hy, .20), (0, -.7, .7), .12, .04, 4), T.c(2))
    elif w == 'toad': T.add(lump((.24, .035, .12), g, (0, hy - .10, .12), 0, 1), T.st('pit'))
    else: T.add(tube([(0, hy + .06, .20), (0, hy - .05, .25), (0, hy - .07, .20)], [.03, .045, .03], 5), T.c(0)); T.add(lump((.09, .035, .04), g, (0, hy - .12, .19), 0, 1), T.st('pit')); T.add(put(tube(ring((0, 0, 0), .2, 9), .03, 5, False), (0, hy + .15, .02)), T.c(2))
@small_('stone moss', 'stone', 10, fill=['bones'], rich=[.8, .6, 1.2])
def s_gravestone(T):
    """a gravestone: round, cross, broken, with a face, leaning"""
    g = T.g; w = T.dial('shape', g.choice(['round', 'cross', 'broken', 'point'])); L = g.normal(0, 6), g.normal(0, 8), g.normal(0, 7); m = T.mark(); W, H, D = g.uniform(.44, .58), g.uniform(.7, .95), .15
    if w == 'cross': T.add(cube((0, -.1, 0), (.18, H + .25, .14), g, .010, .03), T.c(0)); T.add(cube((0, H * .72, 0), (.58, .17, .14), g, .010, .03), T.c(0, 1.05)); T.add(put(tube(ring((0, 0, 0), .19, 11), .032, 5, False), (0, H * .72 + .085, 0), (90, 0, 0)), T.c(0, 1.1))
    else:
        X = np.linspace(-1, 1, 8); top = [(x * W / 2, H * .72 + (H * .28) * (math.sqrt(max(0, 1 - x * x)) if w == 'round' else 1 - abs(x) if w == 'point' else (.7 * abs(x) + .5 * g.uniform(0, .4)))) for x in X]; P = [(-W / 2, -.1), *top[:0], *top, (W / 2, -.1)]; n = len(P); V = np.array([(x, y, z) for z in (D / 2, -D / 2) for x, y in P] + [(0, H * .4, D / 2), (0, H * .4, -D / 2)]); F = [(i, 2 * n, (i + 1) % n) for i in range(n)] + [(n + i, n + (i + 1) % n, 2 * n + 1) for i in range(n)] + [f for i in range(n) for j in [(i + 1) % n] for f in ((i, j, n + j), (i, n + j, n + i))]; F = np.array(F); T.add((V, F, None), T.c(0)); T.add(block(-W * .34, W * .34, H * .16, H * .56, D / 2 - .01, D / 2 + .018, g, .002, .015), T.c(0, .78)); w == 'broken' and T.add(rough((W * .5, .08, .3), (.2, .1, .14), g, 1, .2), T.c(0)); w == 'round' and skull(T, (0, H * .73, D / 2 - .02), .075, T.c(0, 1.2), jaw=False)
    T.shift(m, (0, 0, 0), L); T.add(cube((0, -.05, 0), (W + .2, .13, .34), g, .02, .04), T.c(0, .8)); [T.add(wob(put(dome(.14, .07, 7, 2), (g.normal(0, .25), .0, .2)), g, .08), T.c(1)) for _ in range(3)]; T.add(blades(np.column_stack([g.normal(0, .28, 26), np.zeros(26), g.normal(.12, .12, 26)]), (0, 1, .2), g, 26, .24, .014), T.st('grass'))
@small_('oak#4a3a2c blackiron linen', 'wood', 14, big=True, fill=['bones', 'rats'], rich=[1.5, 1.5, 1.2])
def s_coffin(T):
    """a coffin on the floor, its lid slid off; stand=1: leaning upright"""
    g = T.g; L = 1.0; X = [(-.20, -L), (-.34, -.45), (-.24, L), (.24, L), (.34, -.45), (.20, -L)]; h = .34; n = 6; V = np.array([(x * k, y, z * k) for y, k in ((0, .92), (h, 1.)) for x, z in X]); F = [(0, 1, 2), (0, 2, 3), (0, 3, 5), (3, 4, 5)] + [f for i in range(n) for j in [(i + 1) % n] for f in ((i, j, n + j), (i, n + j, n + i))]; T.add((V, np.array(F), None), T.c(0)); T.add((np.array([(x * .92, h * .72, z * .95) for x, z in X]), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 5), (3, 4, 5)]), None), T.st('shade')); who = T.dial('who', g.uniform() < .7)
    if who: T.add(wob(tube([(0, .24, .85), (0, .26, .3), (0, .27, -.35), (0, .24, -.55)], [.10, .15, .20, .10], 8), g, .03), T.c(2)); skull(T, (0, .30, -.72), .11, None, 0, -80)
    a = g.uniform(8, 26); m = T.mark(); W = np.array([(x * 1.06, y, z * 1.04) for y in (0, .055) for x, z in X]); T.add((W, np.array([(0, 2, 1), (0, 3, 2), (0, 5, 3), (3, 5, 4), (6, 7, 8), (6, 8, 9), (6, 9, 11), (9, 10, 11)] + [f for i in range(n) for j in [(i + 1) % n] for f in ((i, j, n + j), (i, n + j, n + i))]), None), T.c(0, 1.18)); T.add(slab((0, .055, -.1), (.05, .02, 1.1)), T.c(1)); T.add(slab((0, .055, -.35), (.36, .02, .05)), T.c(1)); T.shift(m, (g.choice([-1, 1]) * .24, h - .01, .12), (0, a, 0)); [T.add(put(tube(ring((0, 0, 0), .05, 7), .011, 4, False), (s * .33, h * .55, z), (0, 0, 90)), T.c(1)) for s in (-1, 1) for z in (-.45, .5)]
    if T.dial('stand', 0): T.shift(0, (0, L * .99, -.1), (-82, 0, 0))
@small_('straw rope wicker', 'straw', 12, fill=['flies'])
def s_hive(T):
    """a straw beehive on a board"""
    g = T.g; [T.add(put(tube(ring((0, 0, 0), r, 12), .062, 5, False), (0, y, 0)), T.c(0, g.uniform(.85, 1.15))) for r, y in ((.25, .20), (.27, .30), (.265, .40), (.235, .50), (.18, .59), (.10, .66))]; T.add(put(dome(.24, .52, 10, 3), (0, .15, 0)), T.c(0, .8)); T.add(slab((0, .08, 0), (.66, .06, .60)), T.st('oak')); [T.add(cube((x, -.02, z), (.08, .12, .08), g, .004), T.st('oak')) for x in (-.24, .24) for z in (-.2, .2)]; T.add(lump((.07, .045, .03), g, (0, .22, .29), 0, 1), T.st('pit')); T.add(lump(.05, g, (0, .72, 0), .05, 1), T.c(0)); T.spot((0, .2, .3), .09, rgb('#8a5a18'), .7, .3, (0, .05, .33))
@small_('meat#8a5a50 fat', 'flesh', 10, spill='slime', fill=['flies', 'worms'])
def s_eggs(T):
    """a clutch of soft eggs with something in each"""
    g = T.g; T.add(wob(put(dome(.46, .10, 12, 2), (0, -.03, 0)), g, .07), T.c(0, .7))
    for j in range(int(T.dial('many', 6))): a, r = j * 2.4, 0 if j == 0 else g.uniform(.2, .36); s = 1. if j == 0 else g.uniform(.5, .8); T.add(put(lathe([(.10, 0), (.19, .14), (.20, .28), (.13, .44), (.04, .52), (0, .53)], 9), (math.cos(a) * r, -.02, math.sin(a) * r), (g.normal(0, 9), 0, g.normal(0, 9)), s), T.c(0, g.uniform(.85, 1.2)) if j % 2 else T.c(1)); [T.add(tube([(math.cos(a) * r + math.cos(b) * .19 * s, .14 * s, math.sin(a) * r + math.sin(b) * .19 * s), (math.cos(a) * r + math.cos(b + .3) * .17 * s, .36 * s, math.sin(a) * r + math.sin(b + .3) * .17 * s)], .012, 3), T.st('meat#4a2030')) for b in (.5, 1.7, 2.9)]
@small_('linen rope', 'flesh', 11, mix='paper', fill=['flies', 'worms'])
def s_shroud(T):
    """somebody sewn into cloth, tied in three places"""
    g = T.g; T.add(wob(tube([(-.82, .10, 0), (-.7, .13, 0), (-.45, .16, .02), (0, .18, .0), (.45, .14, .02), (.72, .13, 0), (.86, .10, .0)], [.05, .12, .19, .20, .14, .11, .05], 10, flat=.85), g, .015, 7), T.c(0)); [T.coil((x, .16, 0), (1, 0, 0), (r, r), 1.7, .016, stuff=T.c(1), n=9) for x, r in ((-.52, .19), (0, .205), (.48, .15))]; T.spot((-.35, .3, .05), .17, rgb('#4a1812'), .8, .7); T.spot((-.65, .2, .05), .10, rgb('#3a1610'), .7, .7); g.uniform() < .5 and T.add(tube([(.1, .14, .15), (.2, .06, .34), (.32, .03, .42)], [.045, .035, .02], 5), T.st('skin#7a7468'))
@small_('beam blackiron rope', 'wood', 12, mix='iron', rich=[.6, 4, .5], goods='nails')
def s_weapons(T):
    """a rack with spears, swords, an axe"""
    g = T.g; [T.add(cube((s * .48, -.02, 0), (.10, .95, .10), g, .006, .015), T.c(0)) for s in (-1, 1)]; [T.add(plank((-.55, y, .03), (.55, y, .03), .10, .07, g, seg=1), T.c(0, 1.1)) for y in (.28, .82)]; [T.add(slab((s * .48, -.02, 0), (.14, .08, .5)), T.c(0)) for s in (-1, 1)]
    for j, x in enumerate(np.linspace(-.36, .36, 5)):
        w = g.choice(['spear', 'sword', 'axe']); z = .10; 
        if w == 'spear': rod(T, [(x, .0, .22), (x, 1.35, .02)], .016, T.st('pole'), 5); T.add(prism((x, 1.33, .02), (0, 1, -.1), .035, .22, g, 4, .7), T.st('steel'))
        elif w == 'sword': T.add(slab((x, .12, .13), (.055, .78, .014), (-6, 0, 0)), T.st('steel')); T.add(slab((x, .88, .05), (.2, .035, .035)), T.st('brass')); rod(T, [(x, .9, .05), (x, 1.06, .03)], .018, T.st('hide'), 5)
        else: rod(T, [(x, .0, .2), (x, 1.0, .05)], .018, T.st('pole'), 5); T.add(slab((x + .07, .84, .06), (.18, .2, .025), (0, 0, 8)), T.st('steel'))
@small_('coral#8c4c44 coral#b08a58 rock', 'stone', 12, goods='dust', rich=[.6, .5, 1.8])
def s_reef(T):
    """a head of coral that grew on something"""
    g = T.g; T.add(rough((0, .12, 0), (.38, .22, .34), g, 1, .2), T.c(2)); [staghorn(T, (math.cos(a) * .15, .22, math.sin(a) * .15), unit((math.cos(a) * .6, 1, math.sin(a) * .6)), .28, T.c(0, g.uniform(.85, 1.2)), .036, 1) for a in np.arange(4) * 1.6]; [T.add(put(dome(.15, .12, 8, 2), (math.cos(a) * .30, .10, math.sin(a) * .28)), T.c(1)) for a in g.uniform(0, 6.3, 3)]
@small_('blackiron rust rope', 'iron', 10, big=True)
def s_anchor(T):
    """an anchor leaning on a coil of rope"""
    g = T.g; m = T.mark(); rod(T, [(0, .12, 0), (0, 1.15, 0)], .045, 0, 6); rod(T, [(-.42, .40, 0), (-.30, .16, 0), (0, .06, 0), (.30, .16, 0), (.42, .40, 0)], [.03, .05, .06, .05, .03] if 0 else .048, 0, 6, 2); [T.add(prism((s * .40, .34, 0), (s * .25, 1, 0), .09, .22, g, 4, .7), T.c(0)) for s in (-1, 1)]; rod(T, [(-.3, 1.02, 0), (.3, 1.02, 0)], .035, 1, 6); T.add(put(tube(ring((0, 0, 0), .085, 8), .022, 5, False), (0, 1.23, 0), (90, 0, 0)), T.c(1)); T.shift(m, (0, .05, -.05), (-24, 0, 8)); [T.add(put(tube(ring((0, 0, 0), r, 12), .045, 5, False), (.05, y, .22)), T.c(2, g.uniform(.85, 1.1))) for r, y in ((.32, .045), (.30, .13), (.27, .21), (.20, .05))]
@small_('straw#8a7848 sack pole', 'straw', 12, along='y', fill=['flies', 'rats'])
def s_scarecrow(T):
    """a scarecrow, half fallen, straw out of its sleeves"""
    g = T.g; m = T.mark(); T.pole((0, -.1, 0), (0, 1.45, 0), .035, .03, T.c(2), k=3); T.pole((-.55, 1.05, .02), (.55, 1.10, .02), .028, .025, T.c(2), k=3); T.add(wob(tube([(0, .45, .03), (0, .8, .04), (0, 1.12, .03), (0, 1.2, .02)], [.20, .18, .22, .08], 8), g, .04), T.st('cloth#4a4038')); [T.add(tube([(s * .14, 1.10, .03), (s * .5, 1.06, .03)], [.09, .075], 7), T.st('cloth#4a4038')) for s in (-1, 1)]; T.add(wob(lump((.13, .155, .13), g, (0, 1.36, .03), .06, 1), g, .02), T.c(1)); [T.add(blades((s * .5, 1.06, .03), (s, -.3, .1), g, 10, .24, .014), T.c(0)) for s in (-1, 1)]; T.add(blades((0, .48, .03), (0, -1, 0), g, 18, .34, .014), T.c(0)); [T.add(lump((.025, .025, .015), g, (s * .045, 1.38, .15), 0, 0), T.st('pit')) for s in (-1, 1)]; T.add(tube([(0, 1.45, .02), (0, 1.47, .02), (0, 1.475, .02), (0, 1.64, .0)], [.24, .235, .12, .07], 9), T.st('wool#2c2622')); T.shift(m, (0, 0, 0), (g.uniform(4, 14), 0, g.normal(0, 7)))
@small_('bark leafs clay', 'clay', 11, top=False)
def s_plant(T):
    """something in a pot that wanted to live: plant='fern', 'dead', 'lily'"""
    g = T.g; w = T.dial('plant', g.choice(['fern', 'dead', 'lily'])); rnd(T, [(.17, 0), (.25, .34), (.28, .36), (.28, .42), (.24, .42), (.23, .37)], 1, 2, 11); T.add(put(dome(.24, .03, 10, 1), (0, .36, 0)), T.st('mud'))
    if w == 'fern': T.add(blades(np.tile((0, .36, 0), (26, 1)), np.array([(math.cos(a), g.uniform(.4, 1.6), math.sin(a)) for a in np.arange(26) * 2.4]), g, 26, .55, .055, droop=.6), T.c(1))
    elif w == 'dead': [limb(T, [(0, .34, 0), (g.normal(0, .08), .62, g.normal(0, .08)), (g.normal(0, .2), .95, g.normal(0, .2))], .022, .006, T.c(0), 4, 2) for _ in range(5)]; T.add(blades(g.normal(0, .15, (12, 3)) * (1, .3, 1) + (0, .8, 0), (0, -1, 0), g, 12, .14, .05), T.st('leafs#5a4428'))
    else: [(rod(T, [(0, .36, 0), (x * .5, .7, z * .5), (x, .92, z)], .012, T.st('leafs#4a5a34'), 4), T.add(tube([(x, .90, z), (x * 1.15, 1.0, z * 1.15), (x * 1.4, 1.08, z * 1.4)], [.012, .035, .085], 6, False), T.st('shell'))) for x, z in ((.1, .1), (-.14, .05), (.02, -.15))]; T.add(blades(np.tile((0, .36, 0), (9, 1)), g.normal(0, .5, (9, 3)) + (0, 1, 0), g, 9, .5, .05), T.c(1))
@small_('bronze beam rope', 'iron', 10, big=False)
def s_bell(T):
    """a bell on the floor, cracked, or in a low frame"""
    g = T.g; q = T.dial('frame', g.uniform() < .5); m = T.mark(); T.add(lathe([(.36, 0), (.345, .06), (.26, .20), (.22, .40), (.19, .52), (.09, .58), (0, .59)], 14), T.c(0)); [T.add(put(tube(ring((0, 0, 0), r, 14), .012, 4, False), (0, y, 0)), T.c(0, 1.2)) for r, y in ((.345, .07), (.235, .32), (.205, .48))]; T.add(put(tube(ring((0, 0, 0), .06, 7), .02, 4, False), (0, .63, 0), (90, 0, 0)), T.c(0)); T.add((np.array([(-.03, .01, .358), (.025, .01, .358), (.01, .18, .292), (-.02, .30, .246)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('pit'))
    if q: T.shift(m, (0, .28, 0), k=.8); [T.add(cube((s * .42, -.02, z), (.09, .98, .09), g, .006, .015, (0, 0, 0)), T.c(1)) for s in (-1, 1) for z in (0,)]; T.add(cube((0, .92, 0), (1.05, .11, .12), g, .006, .015), T.c(1)); T.coil((0, .87, 0), (1, 0, 0), (.09, .09), 3, .014, stuff=T.c(2), n=7); [T.add(slab((s * .42, -.02, 0), (.12, .08, .5)), T.c(1)) for s in (-1, 1)]
    else: T.shift(m, (0, .03, 0), (g.uniform(-14, -4), 0, 5))
@small_('stone water moss', 'stone', 12, spill='water', big=True)
def s_trough(T):
    """a stone trough: in it water, blood, or feed"""
    g = T.g; w = T.dial('with_', g.choice(['water', 'blood'])); L = .92; [T.add(cube((0, -.02, s * .22), (L, .44, .09), g, .008, .02), T.c(0)) for s in (-1, 1)]; [T.add(cube((s * (L / 2 - .045), -.02, 0), (.09, .44, .36), g, .008, .02), T.c(0, 1.06)) for s in (-1, 1)]; T.add((A3(-L / 2 + .05, .32, -.2, L / 2 - .05, .32, -.2, L / 2 - .05, .32, .2, -L / 2 + .05, .32, .2).reshape(4, 3), np.array([(0, 2, 1), (0, 3, 2)]), None), T.st('pot#480e0c' if w == 'blood' else 'water', rough=.08)); [T.add(wob(put(dome(.10, .06, 6, 2), (x, -.01, .28)), g, .1), T.c(2)) for x in g.uniform(-.4, .4, 4)]; T.spot((g.uniform(-.3, .3), .4, .27), .09, rgb('#4a100c' if w == 'blood' else '#20261c'), .8, .4, (0, 0, .28))
@small_('rock clear', 'glass', 12, rich=[1, .5, 5], goods='dust', light=.6)
def s_geode(T):
    """crystals in a broken stone"""
    g = T.g; b, h = T.slots[1]; q = [T.st('clear#' + (h or '8a6ac0'), shine=T.dial('shine', .3) * k, rough=.12) for k in (.6, 1.3)]; [T.add(prism((math.cos(a) * r, -.02, math.sin(a) * r), (math.cos(a) * r * 2.4, 1, math.sin(a) * r * 2.4), g.uniform(.05, .10), g.uniform(.25, .7) * (1.2 - r), g, 6, .35), q[j % 2]) for j, (a, r) in enumerate(zip(np.arange(11) * 2.4, np.linspace(0, .32, 11)))]; [T.add(rough((math.cos(a) * .36, .06, math.sin(a) * .36), (.17, .13, .15), g, 0, .2), T.c(0, g.uniform(.85, 1.1))) for a in np.arange(8) * .79]
@small_('cloth#5a3034 oak rope', 'straw', 11, rich=[1.5, 1.2, 1])
def s_bundle(T):
    """what somebody fled with: a roll, a box, a kettle, tied together"""
    g = T.g; T.add(tube([(-.38, .16, 0), (-.36, .16, 0), (.36, .16, 0), (.38, .16, 0)], [.10, .16, .16, .10], 10), T.c(0)); [T.coil((x, .16, 0), (1, 0, 0), .165, 1.5, .016, stuff=T.c(2), n=9) for x in (-.2, .2)]; box_(T, (0, 0, -.32), (.46, .30, .28), 1, 1); T.add(put(lathe([(.02, 0), (.12, .02), (.13, .10), (.08, .17), (0, .18)], 9), (.12, .30, -.30)), T.st('copper#7a5038')); T.add(slab((-.08, .31, -.02), (.4, .05, .28), (0, 20, 0)), T.st('wool#4a4c40')); T.pole((-.55, .02, .22), (.5, .06, .26), .02, .018, T.st('pole'), k=2)
def wheel_(T, at, r, wood, iron, spokes=8, rot=(0, 0, 0), wide=.07):
    """A wheel in the x-y plane, then turned: felloe, tyre, spokes, nave."""
    m = T.mark(); T.add(put(tube(ring((0, 0, 0), r * .90, 14), r * .085, 4, False), (0, 0, 0), (90, 0, 0)), T.c(wood)); T.add(put(tube(ring((0, 0, 0), r * .985, 14), r * .035, 4, False), (0, 0, 0), (90, 0, 0), (1, 2.2, 1)), T.c(iron) if isinstance(iron, int) else iron); [T.add(tube([(0, 0, 0), (math.cos(a) * r * .88, math.sin(a) * r * .88, 0)], r * .05, 4), T.c(wood, 1.1)) for a in np.arange(spokes) / spokes * TAU]; T.add(tube([(0, 0, -wide * 1.2), (0, 0, -wide * .6), (0, 0, wide * .6), (0, 0, wide * 1.2)], [r * .10, r * .17, r * .17, r * .10], 8), T.c(wood)); return T.shift(m, at, rot)
@small_('beam blackiron', 'wood', 11, goods='nails')
def s_wheel(T):
    """a cart wheel leaning on its axle, broken spokes"""
    g = T.g; wheel_(T, (0, .44, .0), .46, 0, 1, int(T.dial('spokes', 8)), (-16, g.uniform(-20, 20), 0)); T.add(tube([(-.5, .06, .22), (.45, .07, .28)], .05, 6), T.c(0)); T.add(cube((.1, -.02, -.16), (.5, .16, .16), g, .01, .02, (0, 12, 0)), T.c(0, .9))
def small_piece(name, kind, colours='', of='', size=1., seed=None, tris=900, out=256, over='', brk=None, extra=None, **dials):
    if kind not in SMALL: raise SystemExit(f'{name}: no small thing called {kind}. There are: ' + ' '.join(SMALL))
    K = SMALL[kind]; T = Quick(name, K['slots'], colours, of, seed, tris, out, over=over, **dials); T.s = int(T.g.integers(1, 900)); T.kind = kind; T.holes = []; K['build'](T); extra and extra(T, None, T); size != 1 and T.shift(0, k=size); T.sort = 'small'; o = {k: v for k, v in K['more'].items() if v is not False and k != 'light'}; T.brk = brk or [K['matter'], K['pieces'], o]; return T
