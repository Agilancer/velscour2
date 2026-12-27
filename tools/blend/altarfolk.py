"""Who still goes on two legs in the Altar Beneath the Meat (altarwords.py, wear.py and flesh.py have the words).
A man of flesh in clothes, and one thing about him that has stopped being his. That one thing has bones of its own (limbs), so that it moves by itself; what they do is in src/lands/altar_beneath/men.js."""
from atelier import *
from folk import *
from wear import *
from altarwords import *
BOOK = {}
def right(T):
    """tube() is wound inwards, and a body is drawn from outside only: whatever is closed all round and lies inside out is turned."""
    for p in T.P:
        V, F = p['V'], np.asarray(p['F']); c = V.mean(0)
        if np.einsum('ij,ij->i', V[F[:, 0]] - c, np.cross(V[F[:, 1]] - c, V[F[:, 2]] - c)).sum() > 0: continue
        w = np.unique(np.round(V, 5), axis=0, return_inverse=True)[1].ravel()[F]; e = np.sort(np.concatenate([w[:, [0, 1]], w[:, [1, 2]], w[:, [2, 0]]]), 1); e = e[e[:, 0] != e[:, 1]]; n = np.unique(e, axis=0, return_counts=True)[1]
        if (n > 1).mean() > .98: p['F'] = F[:, ::-1]
    return T
def make(f): BOOK[f.__name__] = lambda: right(f()); return f
def limbs(T, **B):
    """Bones a man does not have. name=(whose child, where, where it ends)."""
    T.r.setdefault('more', {}).update({b: (k, tuple(float(x) for x in p), tuple(float(x) for x in e)) for b, (k, p, e) in B.items()})
def two(v, a, b, h):
    """Weights for bone='a+b': all a below 0, all b at 1; h: how far along each point is."""
    k = np.clip(h, 0, 1); k = k * k * (3 - 2 * k); return np.column_stack([1 - k, k])


def leaf(T, c, th, a, b, dish, on_, sgn=1, n=13, l=.115, inside='palate', outside='wool', nu=20, nv=8, thick=.034, spine=6, root=(.0, .30), seed=1, lip=.021, stuff='molar'):
    """One half of a mantrap: c the middle of its hinge, th how far it is turned from upright to ahead (degrees), a half its width, b its height, dish how hollow. on_: 'parent+itself'. A palate inside, inside out what he had on; teeth round the rim that stand at right angles to it."""
    g = T.g; t = math.radians(th); X = V3(1, 0, 0); U = V3(0, math.cos(t), math.sin(t)); N = V3(0, -math.sin(t), math.cos(t)) * sgn; c = np.array(c, float); bend = lambda V: two(V, 0, 0, (np.asarray(V - c) @ U / b - root[0]) / (root[1] - root[0])); own = on_.split('+')[1]; I, O, Q = [], [], []
    H = lambda f: (math.cos(f) ** .72) * (1 + .035 * math.sin(f * 9 + seed)); at_ = lambda f, y: c + X * a * math.sin(f) * (1 + .10 * math.sin(y * math.pi) * math.cos(f)) + U * b * H(f) * y - N * dish * math.cos(f) ** .6 * math.sin(math.pi * (.10 + .74 * y))
    for j in range(nv + 1):
        for i in range(nu + 1):
            f = (i / nu - .5) * math.pi * .985; y = j / nv; p = at_(f, y); k = math.cos(f) ** .5; I.append(p + N * (.009 * math.sin(y * b * 62 + 2.2 * f * f) * k * (y < .95) + .006 * math.exp(-(f / .12) ** 2))); O.append(p - N * thick * (.35 + .65 * k) * (1 + .5 * nz(p[None], 7, seed)[0]) - N * .010 * abs(math.sin(f * 7 + y * 2)) * k * y); Q.append((f * a, y * b))
    F = grid(None, nu, nv); I, O = np.array(I), np.array(O); cr = np.cross(I[F[nu * nv, 1]] - I[F[nu * nv, 0]], I[F[nu * nv, 2]] - I[F[nu * nv, 0]]); F = F if cr @ N > 0 else F[:, ::-1]
    T.add((I, F, np.array(Q)), inside, bone=on_, W=bend(I)); T.add((O, F[:, ::-1], np.array(Q)), outside, bone=on_, W=bend(O)); A = np.linspace(-.5, .5, 27) * math.pi * .985; R = np.array([at_(f, 1.) - N * thick * .32 for f in A]); m = tube(R, [lip * (1 + .22 * math.cos(x * n * TAU / math.pi) * math.cos(x) + .12 * math.sin(x * 5 + seed)) for x in A], 7, shape=lambda x, i: 1 + .14 * math.sin(2 * x + i * 1.3)); T.add(m, 'lip', bone=on_, W=bend(m[0]))
    for i in range(n):                                                     # the two at the corners are grinders, those in front are for holding
        f = ((i + .5) / n - .5) * math.pi * .93; h = math.cos(f); p = at_(f, 1.) - N * .012; big = (.55 + .45 * h) * (1.18 if i % 2 else .86) * g.uniform(.9, 1.1); tooth(T, p, N + U * .16 * h + X * (-.20 * math.sin(f) + g.normal(0, .05)), l * big, .042 * (.75 + .35 * h) * g.uniform(.9, 1.1), stuff=stuff, bone=own, blunt=.10 + .5 * (1 - h), side=X, n=6)
        g.uniform() < .5 and tooth(T, at_(f + .06, .87) + N * .004, N + X * g.normal(0, .1), l * .42 * big, .026, stuff=stuff, bone=own, blunt=.4, side=X, n=5)
    for i in range(spine): y = .10 + .88 * i / max(1, spine - 1); p = at_(.0, y) - N * thick * 1.25; vertebra(T, p, U, .044 * (1.1 - .3 * y), -N, .064, bone=own if y > root[1] * .7 else own, wings=.7, spike=1.1 + .5 * y)
    return at_, U, N


def bare(T, v, f, i=-1):
    """A garment without its sleeves: what a skirt is hung on."""
    W = T.P[i]['W']; n = list(IN.TREE); a = W[:, [n.index(b + s) for b in ('arm', 'fore', 'hand') for s in 'LR']].sum(1); f = f[(a[f] < .35).all(1)]; u, x = np.unique(f, return_inverse=True); return v[u], x.reshape(-1, 3)
def robe(T, at, stuff, trunk, arms, seed=1, long=.80, flare=1.5, torn=.35, front=(.02, .02, .06), tris=(2400, 2300), lining='weeds', bell=.055, rest=.84, folds=8, nu=36, off=.010, under=(), wide=1., deep=1., waist=1., frames=22):
    """A gown with sleeves that hang open underneath, and the skirt of it. Gives back the upper part."""
    v, f = garb(T, at, stuff, trunk=trunk, arms=arms, folds=.013, tris=tris[0], seed=seed, hollow=.07, rest=(rest, 1.), cell=.0068, wide=wide, deep=deep, extra=lambda C, q: [C.cap(at['fore' + s] + [0, .005, 0], at['fore' + s] + (at['hand' + s] - at['fore' + s]) * (rest - .07) - [0, bell, 0], arms[1] * .66, arms[2] * .70, .03, bone='fore' + s) for s in 'LR'] if bell else None)
    k = at['neck'][1] / 1.56; legs = [tube([at['thigh' + s] + [0, .04, 0], at['shin' + s], at['foot' + s]], [.125 * k, .11 * k, .10 * k], 10)[:2] for s in 'LR']; w = bare(T, v, f); frock(T, at, [w, *under] + legs, stuff, seed + 1, front=front, off=off, long=long, flare=flare, torn=torn, tris=tris[1], nu=nu, folds=folds, lining=lining, waist=waist, frames=frames); return v, f


@make
def tooth_pilgrim():
    """He came to be healed of his back. It has been opened for him."""
    T = Thing('tooth_pilgrim', 301, body=1, sat=.52, light=1.16, blood=.14, height=2.02); g = T.g; at = T.at = joints(1.84, .96, 1.10, .96, .62, .20, .95, .05); k = at['neck'][1] / 1.56; ch = at['chest']; mid = (at['armL'] + at['armR']) / 2; c0 = mid + V3(0, .010, -.120); c1 = mid + V3(0, -.030, .120)
    limbs(T, trapa=('chest', c0, c0 + V3(0, .5, -.25)), trapb=('chest', c1, c1 + V3(0, -.35, .2)))
    q = man(T, at, .98, .95, .82, .86, hump=.35, tris=3300, stuff='tanned', head=dict(mouth=.8, nose=.9, eyes=0, gaunt=1, ears=(1, 0), brow=1.15, jaw=1.05, up=.055, ahead=.03), hands=dict(curl=.42, splay=.16, claw=.3, long=1.18), feet=None, claws=.022, seed=4)
    v, f = robe(T, at, 'wool', (.034, .034, .052), (.076, .072, .100), 5, tris=(1900, 1900), long=.80, flare=2.15, torn=.45, front=(.02, .02, .10))
    [shoe(T, at, s, 'hide', tall=.12, r=.050, tris=420, open_=s == 'L', seed=i) for i, s in enumerate('LR')]; q.p and teeth(T, q.p, q.head[1], .8, stuff='molar', gone_=.35)
    leaf(T, c0, -22, .350, .64, .19, 'chest+trapa', 1, 13, .160, seed=2, thick=.060, lip=.032); leaf(T, c1, 153, .315, .43, .045, 'chest+trapb', -1, 11, .125, spine=0, seed=6, root=(0, .22), thick=.045, lip=.028)
    ring = np.array([mid + V3(math.sin(a) * .345 * (1 + .05 * math.cos(2 * a)), -.010 - .060 * max(0, math.cos(a)) ** 1.5 + .012 * math.sin(5 * a), math.cos(a) * .135 - .015) for a in np.linspace(0, TAU, 25)]); T.add(tube(ring, [.026 + .024 * (.5 - .5 * math.cos(a)) + .007 * math.sin(7 * a) for a in np.linspace(0, TAU, 25)], 8, shape=lambda a, i: 1 + .15 * math.sin(i * 1.7) + .10 * math.cos(3 * a + i * .7)), 'lip', bone='chest'); ask = on(v, f)                      # the hinge goes all round his neck, and holds on to him by its strings
    for a in np.linspace(.35, TAU - .35, 13): o = mid + V3(math.sin(a) * .335, -.02 - .05 * max(0, math.cos(a)), math.cos(a) * .130 - .015); e = ask(o + V3(math.sin(a) * g.uniform(.05, .11), -g.uniform(.10, .20), math.cos(a) * g.uniform(.05, .10)))[0]; T.add(tube([o, (o + e) / 2 + V3(0, .012, 0), e, e - V3(0, .02, 0)], [.017, .010, .007, .002], 5), 'lip', bone='chest')
    P = [q(0, y, z) for y, z in ((1.44, -.150), (1.34, -.150), (1.22, -.125), (1.10, -.108), (1.00, -.115))]; ask = on(v, f); P = np.array([ask(p)[0] for p in P]); T.add(tube(P, [.050, .066, .056, .038, .010], 9, flat=.45, shape=lambda a, i: 1 + .10 * math.cos(4 * a + i)), 'palate', bone='chest>spine'); [T.spot(ask(q(s * .06, y, -.14))[0], .085, (.150, .045, .040), .75, .7) for s in (-1, 1) for y in (1.36, 1.24, 1.12)]; T.spot(at['chest'] + V3(0, -.05, .16), .16, (.150, .045, .040), .6, .7, at['spine'] + V3(.03, -.10, .15))
    for i, y in enumerate(np.linspace(1.38, 1.04, 6)): [tooth(T, ask(q(s * (.052 - .005 * i), y, -.14))[0], V3(-s * .55, .1, -1), .060 - .004 * i, .030, stuff='molar', bone='chest' if y > 1.22 else 'spine', blunt=.35, n=5) for s in (-1, 1)]
    T.girdle([(v, f)], at['spine'] - V3(0, .03, 0), UP, 2.3, .013, tail=.34, sag=.02)
    return T
