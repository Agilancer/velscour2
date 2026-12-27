"""Who still goes on two legs in the Altar Beneath the Meat (altarwords.py, wear.py and flesh.py have the words).
A man of flesh in clothes, and one thing about him that has stopped being his. That one thing has bones of its own (limbs), so that it moves by itself; what they do is in src/lands/altar_beneath/men.js."""
from atelier import *
from folk import *
from wear import *
from altarwords import *
BOOK = {}
def right(T):
    """A body is drawn from outside only: whatever is closed all round and lies inside out is turned."""
    for p in T.P:
        V, F = p['V'], np.asarray(p['F']); c = V.mean(0)
        if np.einsum('ij,ij->i', V[F[:, 0]] - c, np.cross(V[F[:, 1]] - c, V[F[:, 2]] - c)).sum() > 0: continue
        w = np.unique(np.round(V, 5), axis=0, return_inverse=True)[1].ravel()[F]; e = np.sort(np.concatenate([w[:, [0, 1]], w[:, [1, 2]], w[:, [2, 0]]]), 1); e = e[e[:, 0] != e[:, 1]]; n = np.unique(e, axis=0, return_counts=True)[1]
        if (n > 1).mean() > .98: p['F'] = F[:, ::-1]
    return T
def make(f): BOOK[f.__name__] = worded(lambda: right(f())); return f
def limbs(T, **B):
    """Bones a man does not have. name=(whose child, where, where it ends)."""
    T.r.setdefault('more', {}).update({b: (k, tuple(float(x) for x in p), tuple(float(x) for x in e)) for b, (k, p, e) in B.items()})
def two(v, a, b, h):
    """Weights for bone='a+b': all a below 0, all b at 1; h: how far along each point is."""
    k = np.clip(h, 0, 1); k = k * k * (3 - 2 * k); return np.column_stack([1 - k, k])


def leaf(T, c, th, a, b, dish, on_, sgn=1, n=13, l=.115, inside='palate', outside='mustard', nu=20, nv=8, thick=.034, spine=6, root=(.0, .30), seed=1, lip=.021, stuff='molar'):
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
    T = Thing('tooth_pilgrim', 301, body=1, sat=.80, hue=((1.02, .98, .97), .12), cloud=.10, grit=.8, look='own', light=1.16, blood=.14, height=2.02); g = T.g; at = T.at = joints(1.84, .96, 1.10, .96, .62, .20, .95, .05); k = at['neck'][1] / 1.56; ch = at['chest']; mid = (at['armL'] + at['armR']) / 2; c0 = mid + V3(0, .010, -.120); c1 = mid + V3(0, -.030, .120)
    limbs(T, trapa=('chest', c0, c0 + V3(0, .5, -.25)), trapb=('chest', c1, c1 + V3(0, -.35, .2)))
    q = man(T, at, .98, .95, .82, .86, hump=.35, tris=3300, stuff='ochre', head=dict(mouth=.8, nose=.9, eyes=0, gaunt=1, ears=(1, 0), brow=1.15, jaw=1.05, up=.055, ahead=.03), hands=dict(curl=.42, splay=.16, claw=.3, long=1.18), feet=None, claws=.022, seed=4)
    v, f = robe(T, at, 'mustard', (.034, .034, .052), (.076, .072, .100), 5, tris=(1900, 1900), long=.80, flare=2.15, torn=.45, front=(.02, .02, .10))
    [shoe(T, at, s, 'hide', tall=.12, r=.050, tris=420, open_=s == 'L', seed=i) for i, s in enumerate('LR')]; q.p and teeth(T, q.p, q.head[1], .8, stuff='molar', gone_=.35)
    leaf(T, c0, -22, .350, .64, .19, 'chest+trapa', 1, 13, .160, seed=2, thick=.060, lip=.032); leaf(T, c1, 153, .315, .43, .045, 'chest+trapb', -1, 11, .125, spine=0, seed=6, root=(0, .22), thick=.045, lip=.028)
    ring = np.array([mid + V3(math.sin(a) * .345 * (1 + .05 * math.cos(2 * a)), -.010 - .060 * max(0, math.cos(a)) ** 1.5 + .012 * math.sin(5 * a), math.cos(a) * .135 - .015) for a in np.linspace(0, TAU, 25)]); T.add(tube(ring, [.026 + .024 * (.5 - .5 * math.cos(a)) + .007 * math.sin(7 * a) for a in np.linspace(0, TAU, 25)], 8, shape=lambda a, i: 1 + .15 * math.sin(i * 1.7) + .10 * math.cos(3 * a + i * .7)), 'lip', bone='chest'); ask = on(v, f)                      # the hinge goes all round his neck, and holds on to him by its strings
    for a in np.linspace(.35, TAU - .35, 13): o = mid + V3(math.sin(a) * .335, -.02 - .05 * max(0, math.cos(a)), math.cos(a) * .130 - .015); e = ask(o + V3(math.sin(a) * g.uniform(.05, .11), -g.uniform(.10, .20), math.cos(a) * g.uniform(.05, .10)))[0]; T.add(tube([o, (o + e) / 2 + V3(0, .012, 0), e, e - V3(0, .02, 0)], [.017, .010, .007, .002], 5), 'lip', bone='chest')
    P = [q(0, y, z) for y, z in ((1.44, -.150), (1.34, -.150), (1.22, -.125), (1.10, -.108), (1.00, -.115))]; ask = on(v, f); P = np.array([ask(p)[0] for p in P]); T.add(tube(P, [.050, .066, .056, .038, .010], 9, flat=.45, shape=lambda a, i: 1 + .10 * math.cos(4 * a + i)), 'palate', bone='chest>spine'); [T.spot(ask(q(s * .06, y, -.14))[0], .085, (.150, .045, .040), .75, .7) for s in (-1, 1) for y in (1.36, 1.24, 1.12)]; T.spot(at['chest'] + V3(0, -.05, .16), .16, (.150, .045, .040), .6, .7, at['spine'] + V3(.03, -.10, .15))
    for i, y in enumerate(np.linspace(1.38, 1.04, 6)): [tooth(T, ask(q(s * (.052 - .005 * i), y, -.14))[0], V3(-s * .55, .1, -1), .060 - .004 * i, .030, stuff='molar', bone='chest' if y > 1.22 else 'spine', blunt=.35, n=5) for s in (-1, 1)]
    belted(T, [p for p in T.P if p['stuff'] in ('mustard', 'weeds') and p['bone'] == '*' and p.get('W') is not None][:3], at['spine'] - V3(0, .03, 0), UP, .013, 2.3, .08, tail=.34, bones=list(IN.TREE))
    return T


def fringe(T, p, k=1., stuff='weeds', y=.012, n=15, l=.045, back=1., seed=1, r=.0125):
    """What a barber left them: a ring of hair round a shaved crown."""
    g = np.random.default_rng(seed)
    for a in np.linspace(.95, TAU - .95, n): o = V3(math.sin(a) * .071, y + g.normal(0, .006), math.cos(a) * .088 - .012); T.add(tube([p(*(o * [1, 1, 1] + V3(0, .022, 0))), p(*(o * [1.09, 1, 1.09])), p(*(o * [1.08, 1, 1.08] - V3(0, l * g.uniform(.7, 1.2) * back, 0)))], [r * k * .7, r * k * 1.15, r * k * .25], 5, flat=.6), stuff, bone='head')
def beard(T, p, k=1., stuff='weeds', l=.10, n=9, jaw=1., mouth=.4, seed=1, w=.036):
    g = np.random.default_rng(seed)
    for i in range(n): x = ((i + .5) / n * 2 - 1); o = V3(x * w, -.090 * jaw - mouth * .034 + .034 * x * x, .076 - .030 * x * x); T.add(tube([p(*(o + V3(0, .010, -.006))), p(*(o + V3(0, -.012, .006))), p(*(o + V3(-x * .006, -l * .6 * g.uniform(.8, 1.1), .004))), p(*(o + V3(-x * .014, -l * g.uniform(.8, 1.15), -.006)))], [.006 * k, .0095 * k, .0070 * k, .0012 * k], 5, flat=.7), stuff, bone='head')


def stomach(T, o, d, bone, k=1., seed=3, tris=2100):
    """Somebody's stomach, as big as a barrel: the neck it hangs by at o, the rest of it along d. It wears the bands of a censer, and smokes out of what has been eaten into it."""
    g = T.g; d, f, u = basis(d, UP); R = np.array([np.cross(f, d), f, d]); L = lambda *q: np.array(o, float) + (np.array(q, float) * k) @ R; C = Clay(.0105 * k); C.on('hips'); e = lambda c, r, k_=.05, op=1: C.egg(L(*c), np.array(r) * k, R, k_ * k, op)
    C.path([L(0, 0, -.05), L(0, .01, .06), L(.01, .02, .16)], [.062 * k, .075 * k, .13 * k], .05 * k); e((.01, .02, .40), (.30, .31, .32), .06); e((.07, .11, .57), (.27, .27, .27), .08); C.path([L(-.02, -.12, .60), L(-.24, -.17, .66), L(-.42, -.10, .56), L(-.47, .02, .40), L(-.45, .08, .28)], [.21 * k, .185 * k, .140 * k, .100 * k, .072 * k], .06 * k); C.cap(L(-.455, .055, .34), L(-.43, .13, .20), .050 * k, .046 * k, .008, -1)
    H = [((.28, .27, .62), .050), ((.10, .37, .66), .058), ((-.10, .30, .52), .044), ((.33, .10, .72), .050), ((.12, .22, .83), .056), ((.30, .20, .40), .040), ((-.05, .10, .82), .046), ((.10, -.26, .50), .050)]
    for c, r in H: C.egg(L(*c), np.array([r, r, r]) * 1.0 * k, None, .010 * k, -1)
    V, F, N = C.skin(meaty(seed, .020 * k, .008 * k, 2.2 / k, .010 * k)); v, fc = fewer(V, F, tris); T.add((v, fc, None), 'liver', bone=bone, fine=(V, N)); T.P[-1]['full'] = (V, F); ask = on(v, fc)
    for c, r in H: q, n = ask(L(*c)); T.spot(L(*c) - n * r * .3 * k, r * 1.05 * k, (.030, .018, .020), 1, .9, L(*c) - n * r * .9 * k); T.spot(q, r * 1.8 * k, (.205, .165, .120), .55, .8); a = np.linspace(0, TAU, 12); X, Y = np.cross(n, [.3, .8, .1]), None; X = unit(X); Y = np.cross(n, X); T.add(tube([ask(L(*c) + (X * math.cos(t) + Y * math.sin(t)) * r * 1.22 * k)[0] for t in a], .0095 * k, 5), 'cartilage', bone=bone)
    mid = V3(.03, .03, .45); rnd = lambda a, z, r=.42: L(mid[0] + math.cos(a) * r, mid[1] + math.sin(a) * r, z)
    for a in (.35, 1.75, 3.6, 5.0): band(T, v, fc, [L(.05 * math.cos(a), .05 * math.sin(a), .02), rnd(a, .20, .30), rnd(a, .42), rnd(a + .05, .66), L(.05 + .16 * math.cos(a), .10 + .16 * math.sin(a), .92)], .050 * k, .010 * k, 'gilt', bone, .004 * k)
    band(T, v, fc, [rnd(a, .36 + .02 * math.sin(2 * a), .55) for a in np.linspace(0, TAU, 14)], .062 * k, .012 * k, 'gilt', bone, .008 * k)
    for a, b in (((.30, -.10, .30), (.10, -.10, .86)), ((-.20, .24, .30), (.30, .30, .76)), ((-.30, -.32, .60), (.06, -.30, .34)), ((.36, 0, .56), (.0, .42, .40))): q = vessel(T, v, fc, [L(*p_) for p_ in wander(g, a, b, 6, .35, (1, 1, 1))], .017 * k, bone=bone, n=5, k=3)
    [T.spot(L(*c), .20 * k, col, .5, .5) for c, col in (((.0, -.30, .60), (.230, .190, .110)), ((-.40, 0, .5), (.24, .15, .10)), ((.1, .3, .3), (.10, .055, .075)))]
    a = np.linspace(0, TAU, 11); X = unit(L(-.40, .20, .22) - L(-.47, .02, .40)); Y = np.cross(X, R[2]); Y = unit(Y); Z = np.cross(X, Y); c = L(-.445, .085, .275); T.add(tube([c + (Y * math.cos(t) + Z * math.sin(t)) * .066 * k for t in a], [.022 * k * (1 + .2 * math.sin(3 * t)) for t in a], 6), 'gum', bone=bone); return v, fc


@make
def gut_thurifer():
    """He carried the censer. It has been given a stomach, and now it carries him."""
    T = Thing('gut_thurifer', 302, body=1, sat=.80, hue=((1.02, .98, .97), .12), cloud=.10, grit=.8, look='own', light=1.10, blood=.16, height=1.86); g = T.g; at = T.at = joints(1.80, .94, 1.06, .98, .62, .06, 1., .02); k = at['neck'][1] / 1.56
    q = man(T, at, .95, .92, .62, 1.02, tris=2900, stuff='ochre', head=dict(mouth=1., nose=1.1, eyes=1, gaunt=1, ears=(1, 1), brow=.8, jaw=1.1, long=1.06, up=.058, ahead=.026), hands=dict(curl=.80, splay=.04, claw=.2), feet=dict(toes=1.), claws=.008, seed=11); livid(T, at, k, (.235, .165, .150), .6); teeth(T, q.p, q.head[1], 1., gone_=.4, stuff='molar'); fringe(T, q.p, q.head[1], seed=4); beard(T, q.p, q.head[1], l=.13, jaw=1.1, mouth=1., seed=5)
    v, f = robe(T, at, 'russet', (.022, .022, .030), (.064, .058, .066), 12, tris=(1100, 1300), long=.66, flare=1.75, torn=.55, front=(.02, .02, .06), bell=.0, rest=.90)
    a, b = garb(T, at, 'linen', trunk=(.048, .050, .078), arms=(.092, .100, .125), folds=.015, tris=1300, seed=14, hollow=.09, rest=(.30, 1.), cell=.0072); frock(T, at, [bare(T, a, b)], 'linen', 15, front=(.02, .02, .02), off=.030, long=.36, flare=2.6, torn=.30, tris=1200, nu=34, folds=10, lining='weeds')
    p = q(0, 1.10, .16); T.spot(p, .12, (.150, .030, .022), .95, .5, p - V3(0, .26, -.05)); T.spot(q(.05, 1.2, .15), .20, (.200, .120, .070), .6, .8, q(0, .9, .20))
    h, e = at['handR'], at['foreR']; w = unit(h - e); d = unit(V3(-.10, -.20, 1.)); o = h + w * .075 + V3(0, -.012, 0); n, l = 6, .38; J = [o + d * l * i for i in range(n + 1)]; limbs(T, **{f'hng{i + 1}': ('handR' if i == 0 else f'hng{i}', J[i], J[i + 1] if i < n else J[n] + d * .8) for i in range(n + 1)})
    P = np.array([o - d * .02 + w * 0] + J[1:]); Q = spline(P, 5); m = tube(Q, [.040 * (1 + .20 * math.sin(i * 1.9) + .13 * math.sin(i * .83 + 1)) for i in range(len(Q))], 7, shape=lambda x, i: 1 + .13 * math.cos(2 * x + i * .8)); z = np.clip(((m[0] - o) @ d) / l, 0, n); W = np.zeros((len(z), n + 1)); i0 = np.minimum(np.round(z - .5), n).astype(int); fr = z - i0
    for j in range(n + 1): W[:, j] = np.clip(1 - np.abs(z - .5 - j), 0, 1)
    W[z < .5, 0] = 1; W[z < .5, 1:] = 0; W /= W.sum(1, keepdims=True); T.add(m, 'lip', bone='+'.join(f'hng{i + 1}' for i in range(n + 1)), W=W); stomach(T, J[n], d, f'hng{n + 1}', .92)
    for x, r in (('R', (.052, .040)), ('L', (.050, .038))): h_, e_ = at['hand' + x], at['fore' + x]; T.coil(h_ + (e_ - h_) * .22, h_ - e_, r[0], 3.2 if x == 'R' else 2.2, .020, bone='fore' + x, stuff='lip', n=9)
    T.add(tube(spline([h - w * .10 + V3(0, -.04, .02), h - w * .02 + V3(0, -.075, .03), h + w * .06 + V3(0, -.04, .01), o + d * .06], 4), .026, 7), 'lip', bone='foreR+handR'); return T


def coif(T, p, k=1., stuff='linen', seed=1, tris=520, low=-.085, open_=(.058, .088), out=.011, crown=1., R=None):
    """A cap of linen tied under the chin; the face looks out of it. p: the face's own finder."""
    C = Clay(.0046 * max(k, .9)); C.on('head'); X = np.array([unit(p(*e) - p(0, 0, 0)) for e in np.eye(3)]); e = lambda q, r, k_=.02, op=1: C.egg(p(*q), np.array(r) * k, X, k_ * k, op); e((0, .024, -.014), (.076 + out, .083 * crown + out, .096 + out)); e((0, low * .5, -.004), (.070 + out, .062, .066 + out)); e((0, -.030, .115), (open_[0], open_[1], .085), .014, -1); C.cap(p(0, -.075, -.01), p(0, -.20, -.01), .052 * k, .060 * k, .01, -1)
    V, F, N = C.skin(lambda V, N: .0028 * nz(V, 14, seed) - .0032 * np.abs(nz(V * [1, .5, 1], 13, seed + 2)) + .0010 * nz(V, 60, seed + 1, 2)); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='head', fine=(V, N)); T.P[-1]['full'] = (V, F); return v, f


@make
def font_belly():
    """They needed a font down here. He had the belly for it."""
    T = Thing('font_belly', 303, body=1, sat=.80, hue=((1.02, .98, .97), .12), cloud=.10, grit=.8, look='own', light=1.04, blood=.16, height=2.05); g = T.g; at = T.at = joints(1.98, 1.42, 1.04, .82, .55, -.05, .72, .06); k = at['neck'][1] / 1.56
    q = man(T, at, 1.42, 1.50, .0, 1.95, belly=1.0, breast=.12, tris=4300, stuff='ochre', neck=1.5, head=dict(mouth=.55, nose=1.2, eyes=.6, gaunt=0, ears=(1, 1), brow=.9, jaw=1.0, crown=.92, up=.050, ahead=.030, k=k * 1.10), hands=dict(curl=.25, splay=.16, thick=1.35, long=.95), feet=dict(toes=1.), claws=.006, seed=21, limb_=1.22, extra=lambda C, q: (C.on('head'), [C.egg(at['head'] + V3(s * .050, -.030, .030) * k, np.array([.036, .050, .046]) * k, None, .03) for s in (-1, 1)], C.egg(at['head'] + V3(0, -.075, .035) * k, np.array([.070, .038, .056]) * k, None, .03)))
    livid(T, at, k * 1.1, (.225, .175, .150), .6); teeth(T, q.p, q.head[1], .55, stuff='molar', gone_=.3); coif(T, q.p, q.head[1], seed=3, out=.014, low=-.10, crown=.94); T.spot(q.p(0, -.080, .085), .045, (.285, .270, .070), .8, .3, q.p(0, -.17, .07))
    c = at['spine'] + V3(0, -.035, .435); R = turn((9, 0, 0)); L = lambda x, y, z: c + R @ V3(x, y, z); limbs(T, bowl=('spine', c - V3(0, .02, .22), c + V3(0, -.05, .25)), bile=('bowl', c, c + V3(0, 0, .30)))
    # the font: eight sides without, round within, and deep; a piece of its foot has come along
    P = [(.105, -.66), (.125, -.655), (.120, -.53), (.180, -.47), (.250, -.415), (.370, -.265), (.435, -.110), (.462, -.040), (.462, .030), (.435, .055), (.385, .055), (.365, .030), (.350, -.02), (.325, -.13), (.240, -.255), (.105, -.330), (.004, -.342)]; n = 32; V, U = [], []; l = 0
    for j, (r, y) in enumerate(P):
        l += 0 if j == 0 else math.hypot(r - P[j - 1][0], y - P[j - 1][1]); oct_ = 1. if 2 < j < 10 else 0.
        for i in range(n + 1): a = i / n * TAU + math.pi / 8; m = ((a - math.pi / 8) % (math.pi / 4)) - math.pi / 8; w = r * (1 + oct_ * (math.cos(math.pi / 8) / math.cos(m) * 1.04 - 1)) + (g.normal(0, .012) if j < 2 else 0); V.append(L(math.sin(a) * w, y + (g.normal(0, .02) if j < 2 else 0), math.cos(a) * w)); U.append((a * .42, l))
    V = np.array(V).reshape(len(P), n + 1, 3); V[:, -1] = V[:, 0]; V = V.reshape(-1, 3); F = grid(None, n, len(P) - 1); m = n * 7; cr = np.cross(V[F[m, 1]] - V[F[m, 0]], V[F[m, 2]] - V[F[m, 0]]); F = F if cr @ (V[F[m, 0]] - c) > 0 else F[:, ::-1]; T.add((V, F, np.array(U)), 'fontstone', bone='bowl'); T.add(board(L(0, -.655, -.09), L(0, -.655, .09), .19, .012, g, UP, 0, 0), 'fontstone', bone='bowl')
    for i in range(8):                                                     # on each of its sides an arch, and somebody's tooth for a saint
        a = i * math.pi / 4 + math.pi / 4; o = V3(math.sin(a), 0, math.cos(a)); s = V3(o[2], 0, -o[0])
        if o[2] < -.5: continue
        A = [L(*(o * r + s * x + V3(0, y, 0))) for x, y, r in ((-.095, -.225, .392), (-.105, -.110, .430), (-.060, -.055, .452), (0, -.035, .458), (.060, -.055, .452), (.105, -.110, .430), (.095, -.225, .392))]; T.add(tube(spline(A, 2), .012, 5), 'fontstone', bone='bowl'); tooth(T, L(*(o * .372 + V3(0, -.255, 0))), R @ (V3(0, 1, 0) + o * .42), .150, .085, .05, 'molar', 'bowl', blunt=.6, side=o, n=6)
    N = 19
    for i in range(N): a = i / N * TAU; o = V3(math.sin(a), 0, math.cos(a)); g.uniform() < .93 and tooth(T, L(*(o * .412 + V3(0, .030, 0))), R @ (V3(0, 1, 0) - o * g.uniform(.10, .38) + g.normal(0, .06, 3)), .115 * g.uniform(.75, 1.25), .098 * g.uniform(.85, 1.1), .062, 'molar', 'bowl', blunt=g.uniform(.5, 1.1), side=o, n=6)
    r_ = [0, .12, .24, .343]; V = np.array([L(0, -.02, 0)] + [L(math.sin(a) * r, -.02 + .007 * math.sin(a * 3 + r * 30), math.cos(a) * r) for r in r_[1:] for a in np.linspace(0, TAU, 25)[:-1]]); F = [(0, 1 + i, 1 + (i + 1) % 24) for i in range(24)] + [t for j in range(2) for i in range(24) for b in [(i + 1) % 24] for t in ((1 + j * 24 + i, 25 + j * 24 + i, 1 + j * 24 + b), (1 + j * 24 + b, 25 + j * 24 + i, 25 + j * 24 + b))]; F = np.array(F); F = F if np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]])[1] > 0 else F[:, ::-1]; T.add((V, F, None), 'bile', bone='bile')
    [T.add(lump((r, r * .55, r), g, L(x, -.012, z), .1, 1), 'bile', bone='bile') for x, z, r in ((.12, .08, .035), (-.16, .05, .026), (.02, -.15, .030), (-.05, .20, .022))]
    # where he ends and the stone begins: the skin has crept up it, and is held by staples
    ask = on(q.V, q.F); C = Clay(.0085); C.on('spine')
    for i in range(23): a = math.pi * (.42 + 1.16 * i / 22); b = math.pi * (.42 + 1.16 * (i + 1) / 22); p0, p1 = (L(math.sin(t) * .455, -.095 - .13 * max(0, -math.cos(t)) + .030 * math.sin(t * 6), math.cos(t) * .455) for t in (a, b)); e = .030 + .045 * math.sin(math.pi * (i + .5) / 23); C.cap(p0, p1, e + .010 * math.sin(i * 2.1), e + .010 * math.sin(i * 2.1 + 2.1), .02)
    for a in np.linspace(.55, 1.45, 8) * math.pi:
        if math.cos(a) < -.72: continue                                    # there he is all behind it
        o = L(math.sin(a) * .47, -.15, math.cos(a) * .44); h = ask(o + V3(math.sin(a) * .02, -.10 if abs(math.sin(a)) < .8 else .06, -.10))[0]; C.cap(o, h, .050, .070, .05)
    skinned(T, C, 'ochre', 1150, meaty(5, .010, .005, 3., .008), bone='spine')
    for a in np.array([.50, .60, .70, 1.30, 1.40, 1.50]) * math.pi: o = L(math.sin(a) * .47, -.035, math.cos(a) * .47); w = R @ V3(math.sin(a), 0, math.cos(a)); T.add(tube([o - w * .012 + V3(0, .02, 0), o + w * .020 + V3(0, .02, 0), o + w * .045 - V3(0, .085, 0), o + w * .015 - V3(0, .10, 0)], [.011, .013, .013, .009], 5), 'rust', bone='bowl')
    # what is left of a habit, which no longer meets in front
    v, f = garb(T, at, 'verdigris', trunk=None, arms=(.124, .114, .112), folds=.012, tris=1100, seed=24, hollow=.09, rest=(.18, 1.), cell=.0085)
    W = T.P[0]['W']; I_ = list(IN.TREE); a = W[:, [I_.index(b + s) for b in ('arm', 'fore', 'hand', 'head') for s in ('LR' if b != 'head' else ('',))]].sum(1); f0 = q.F[(a[q.F] < .5).all(1)]; u, x = np.unique(f0, return_inverse=True)
    legs = [tube([at['thigh' + s] + [0, .04, 0], at['shin' + s], at['foot' + s]], [.22, .19, .15], 10)[:2] for s in 'LR']; hv, hf = frock(T, at, [(q.V[u], x.reshape(-1, 3))] + legs, 'verdigris', 25, front=(.22, .50, .20), off=.036, long=.68, flare=1.38, torn=.45, tris=2300, nu=40, folds=9, lining='weeds')
    mv = many([(q.V, q.F, None), (hv, hf, None)])[:2]; sk = on(*mv)
    for s in (-1, 1):                                                      # two cords carry it; they have been there for years
        X = [L(s * .455, -.03, -.12), L(s * .40, .06, -.22)] + [(lambda c_, n_: c_ + n_ * .020)(*sk(p)) for p in (at['chest'] + V3(s * .20, -.10, .30), at['chest'] + V3(s * .19, .08, .26), at['chest'] + V3(s * .17, .24, .10), at['chest'] + V3(s * .15, .20, -.25), at['chest'] + V3(s * .07, -.02, -.30), at['spine'] + V3(-s * .06, .02, -.30))]; X = spline(X, 5); X[9:] = [(lambda c_, n_: c_ + n_ * .016)(*sk(p)) for p in X[9:]]; T.add(tube(X, .021, 6, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9)), 'rope', bone='*')
    for p, r in ((L(.16, .03, .42), .075), (L(-.10, .03, .44), .06), (L(.02, .02, .45), .05)): T.spot(p, r, (.300, .295, .070), .85, .22, p + V3(0, -.42, -.10))
    T.spot(L(0, 0, -.3), .22, (.190, .100, .075), .45, .6); return T


def flute(T, P, R, stuff='oldbone', bone=None, n=9, deep=.09, wall=.007, W=None):
    """A pipe one can look into from above: out, over the edge, and down again. P, R: along it, from below."""
    P = np.array(P, float); R = np.broadcast_to(np.asarray(R, float), (len(P),)).astype(float); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); e = D[-1]
    P = np.concatenate([P[:1] - D[:1] * .012, P, [P[-1] + e * wall * .7, P[-1], P[-1] - e * deep, P[-1] - e * deep]]); D = np.concatenate([D[:1], D, [e] * 4]); r = R[-1] - wall; R = np.r_[.002, R, R[-1] - wall * .45, r, r * .92, .002]; u = unit(np.cross(D[0], [.3, .2, 1.])); V, U, l = [], [], 0
    for i in range(len(P)): u = unit(u - D[i] * (u @ D[i])); w = np.cross(D[i], u); l += 0 if i == 0 else np.linalg.norm(P[i] - P[i - 1]) + abs(R[i] - R[i - 1]); [(V.append(P[i] + (u * math.cos(a) + w * math.sin(a)) * R[i]), U.append((a * .03, l))) for a in np.linspace(0, TAU, n + 1)]
    V, U = np.array(V), np.array(U); m = (len(P) - 3) * (n + 1); w = lambda v: {} if W is None else dict(W=W(v)); T.add((V[:m], grid(None, n, len(P) - 4), U[:m]), stuff, bone=bone, **w(V[:m])); T.add((V[m - n - 1:], grid(None, n, 3), None), 'pit', bone=bone, **w(V[m - n - 1:])); return V


@make
def shut_cantor():
    """They sewed his mouth up. The psalm found another way out."""
    T = Thing('shut_cantor', 304, body=1, sat=.80, hue=((1.02, .98, .97), .12), cloud=.10, grit=.8, look='own', light=1.06, blood=.13, height=1.96); g = T.g; at = T.at = joints(1.90, .92, 1.05, 1.0, .64, .10, 1.10, .04); k = at['neck'][1] / 1.56
    q = man(T, at, .95, .95, .95, .80, tris=2500, stuff='ochre', head=dict(mouth=0, nose=.75, eyes=1, gaunt=1, ears=(1, 1), brow=1.2, jaw=.92, long=1.12, up=.062, ahead=.030), hands=dict(curl=.22, splay=.05, long=1.25, claw=.1), feet=None, claws=.006, seed=31); p, hk = q.p, q.head[1]; livid(T, at, k, (.150, .128, .115), .6)
    i0 = len(T.P); v, f = robe(T, at, 'sable', (.030, .030, .044), (.072, .066, .098), 32, tris=(1500, 1700), long=.86, flare=1.95, torn=.32, front=(.02, .02, .05), bell=.10, folds=10)
    [shoe(T, at, s, 'boots', tall=.10, r=.048, tris=360, seed=i + 3) for i, s in enumerate('LR')]; bv, bf = bare(T, v, f, i0); ask = on(bv, bf); skin = on(q.V, q.F)
    # the mouth: a seam from cheek to cheek, drawn so tight that it has gone blue round the thread
    M = [skin(p(x, y, .13))[0] for x, y in ((-.040, -.062), (-.020, -.0585), (0, -.057), (.020, -.0585), (.040, -.062))]; T.stitches(M, skin, 7, .030 * hk, .0034, 'head', 'black', .08); T.add(tube([m + V3(0, 0, .001) for m in M], .0034, 5), 'black', bone='head'); [T.spot(m, .026, (.120, .060, .058), .7, .5) for m in M]
    [T.spot(skin(p(s * .033, .010, .12))[0], .021, (.105, .062, .056), .75, .5) for s in (-1, 1)]
    # the throat: everything that could not get out has stayed there
    o = at['neck'] + V3(0, .012, .072); limbs(T, sac=('neck', o - V3(0, 0, .05), o + V3(0, -.02, .08))); C = Clay(.0052); C.on('neck'); [C.egg(o + V3(*a), r, None, .03) for a, r in (((-.034, .004, .010), (.052, .062, .052)), ((.040, -.006, .008), (.056, .068, .054)), ((.004, -.034, .020), (.048, .044, .042)), ((0, .010, -.040), (.070, .056, .050)))]
    m = skinned(T, C, 'lip', 620, lambda V, N: .0022 * nz(V, 22, 4) - .0040 * np.abs(nz(V * [1, .45, 1], 15, 6)) ** 1.5, bone='sac'); G_ = on(*m[:2])
    for x in (-.060, -.040, -.018, .008, .030, .050, .066): L = [(lambda c_, n_: c_ + n_ * .0022)(*G_(o + V3(x + g.normal(0, .006), y, .12))) for y in np.linspace(.050, g.uniform(-.055, .0), 5)]; T.add(tube(spline(L, 2), [.0030, .0040, .0042, .0036, .0040, .0034, .0028, .0020, .0010], 4), 'lip', bone='sac')
    # the pipes: his ribs have come out at the back and grown up over him, the long ones in the middle
    X = {}; J = {}
    for s in (-1, 1):
        for i in range(6):
            b0 = ask(q(s * (.040 + .023 * i), 1.315 - .016 * i, -.30))[0]; n_ = unit(V3(s * (.10 + .13 * i), .02, -1)); a = math.radians(4 + 7.5 * i + g.normal(0, 1.5)); t = math.radians(33 - 2 * i + g.normal(0, 2)); d = unit(V3(s * math.sin(a), math.cos(a) * math.cos(t), -math.cos(a) * math.sin(t))); L = (.80, .73, .63, .55, .45, .36)[i] * g.uniform(.95, 1.05); z = V3(s, 0, 0) * g.normal(0, .012)
            X[s, i] = ([b0 - n_ * .05, b0 + n_ * .030, b0 + n_ * .065 + d * .045, b0 + n_ * .080 + d * L * .35 + z, b0 + n_ * .082 + d * L * .72 - z, b0 + n_ * .076 + d * L], d, b0, n_, L); J.setdefault((s, i > 2), []).append(b0 + n_ * .03)
    N_ = {(1, False): 'pipa', (-1, False): 'pipb', (1, True): 'pipc', (-1, True): 'pipd'}; limbs(T, **{N_[e]: ('chest', np.mean(J[e], 0), np.mean(J[e], 0) + V3(0, .4, -.25)) for e in J})
    for (s, i), (P, d, b0, n_, L) in X.items():
        b = N_[s, i > 2]; Q_ = spline(P, 3); u = np.linspace(0, 1, len(Q_)); R = (.017 + .013 * np.clip(u * 1.6 - .2, 0, 1) + .0035 * np.exp(-((u - .30) / .05) ** 2) + .003 * np.sin(u * 17 + i * 2) * u + .008 * np.clip(u * 8 - 7, 0, 1) ** 2) * (1.14 - .05 * i); flute(T, Q_, R, 'oldbone', b, 8, .10)
        c = Q_[7]; z = unit(np.cross(d, V3(1, 0, 0))); z = z if z[2] < 0 else -z; T.spot(c + z * .030, .0135, (.035, .024, .020), 1., .9); T.add(tube([c + z * .020 + V3(-.018, .020, 0), c + z * .037 + V3(0, .024, 0), c + z * .020 + V3(.018, .020, 0)], [.005, .008, .005], 5), 'oldbone', bone=b)         # where an organ pipe has its lip
        T.add(tube(np.array([b0 + n_ * .006 + (V3(1, 0, 0) * math.cos(e) + V3(0, 1, 0) * math.sin(e)) * .031 for e in np.linspace(0, TAU, 9)]), [.013 + .003 * math.sin(e * 3) for e in range(9)], 6), 'lip', bone='chest'); T.spot(b0, .050, (.140, .050, .042), .7, .6)
    [T.add(tube(spline([X[s, i][2] + X[s, i][3] * .02, X[s, i][2] + X[s, i][3] * .05 + V3(s * .013, .03, 0), X[s, i + 1][2] + X[s, i + 1][3] * .02], 3), [.004, .008, .010, .010, .009, .006, .004], 5), 'lip', bone='chest') for s in (-1, 1) for i in range(5)]
    # a stole, and a cord that has been drawn a hole tighter every year
    for s in (-1, 1): band(T, v, f, [q(s * .075, 1.50, -.03), q(s * .092, 1.44, .10), q(s * .080, 1.30, .20), q(s * .068, 1.12, .20), q(s * .072, .97, .20), q(s * .078, .87, .22)], .072, .005, 'linen', '*', .010, k=4)
    belted(T, [p for p in T.P if p['stuff'] in ('sable', 'weeds') and p.get('W') is not None][:3] + [p for p in T.P if p['stuff'] == 'linen' and p.get('W') is not None][:2], at['spine'] - V3(0, .045, 0), UP, .012, 2.6, .07, tail=.40, bones=list(IN.TREE)); T.spot(q(0, 1.36, .15), .11, (.200, .165, .075), .6, .4, q(0, 1.0, .18)); return T


def lodged(T, i0, s0, to, off, yaw=0., about=(0, 0, 0), roll=0.):
    """Somebody who was made standing by himself is put where he belongs, and hung on other bones. to: {bone: whose it is now}, '': all others. Gives back what does the same to his joints."""
    R = turn((0, yaw, roll)); c = np.array(about, float); go = lambda v: (np.asarray(v, float) - c) @ R.T + c + np.asarray(off, float); I_ = list(IN.TREE); name = lambda b: to.get(b, to[''])
    for p in T.P[i0:]:
        p['V'] = go(p['V'])
        if p.get('fine') is not None: p['fine'] = (go(p['fine'][0]), np.asarray(p['fine'][1]) @ R.T)
        if p.get('full') is not None: p['full'] = (go(p['full'][0]), p['full'][1])
        if p['W'] is not None:
            C = {}
            for j, b in enumerate(I_):
                if p['W'][:, j].any(): C[name(b)] = C.get(name(b), 0) + p['W'][:, j]
            p['bone'] = '+'.join(C); p['W'] = np.column_stack(list(C.values())) if len(C) > 1 else None
        elif p['bone'] and p['bone'] != '*': p['bone'] = '+'.join(dict.fromkeys(name(b) for b in p['bone'].replace('>', '+').split('+')))
    for q in T.spots[s0:]: q[0:3] = go(q[0:3]); q[3:6] = go(q[3:6])
    return go


@make
def stitched_deacon():
    """There was one dalmatic left, and three deacons."""
    T = Thing('stitched_deacon', 305, body=1, sat=.80, hue=((1.02, .98, .97), .12), cloud=.10, grit=.8, look='own', light=1.10, blood=.16, height=3.32); g = T.g; J, GO, CO, FA = {}, {}, {}, {}
    # 1 stands on top, 3 carries. (how tall he was, his width, his arms, how they hang, where his hips are now, how far to one side, which way he looks)
    for n, (h, w, arm, drop, y, x, z, yaw, head, hd) in {1: (2.02, 1.02, 1.42, .72, 2.10, -.020, .02, -5, (0, .12, .05), dict(mouth=.15, nose=1.25, eyes=1, gaunt=1, ears=(1, 1), brow=1.1, jaw=1.0, long=1.10)), 2: (2.16, 1.16, 1.18, .80, 1.46, .035, .0, 13, (.035, .030, .205), dict(mouth=1., nose=.8, eyes=.6, gaunt=1, ears=(1, 0), brow=.9, jaw=1.15, long=1.02)), 3: (2.34, 1.34, .98, .86, .78, -.015, -.01, -9, (-.03, .020, .215), dict(mouth=.35, nose=1., eyes=0, gaunt=0, ears=(1, 1), brow=1.2, jaw=1.1))}.items():
        i0, s0 = len(T.P), len(T.spots); a = joints(h, w, arm, 1., drop, .05, .9, .02); k = a['neck'][1] / 1.56; a['head'] = a['neck'] + V3(*head) * k; J0 = {b: v.copy() for b, v in a.items()}; R = turn({1: (12, 0, 0), 2: (-8, 9, 7), 3: (-14, -6, -8)}[n]).T
        q = man(T, a, w * .93, 1.05, (.75, .7, .2)[n - 1], (.90, .95, 1.25)[n - 1], tris=(3000, 2600, 2600)[n - 1], stuff='pallid', belly=(0, .1, .7)[n - 1], head=dict(up=.062, ahead=.022, R=R, k=k * (1.12, 1.20, 1.18)[n - 1], **hd), hands=dict(curl=(.30, .42, .22)[n - 1], splay=(.22, .10, .20)[n - 1], long=(1.25, 1.1, 1.)[n - 1], claw=.3), legs='', claws=(.026, .018, .012)[n - 1], seed=40 + n, limb_=(1.14, 1.16, 1.20)[n - 1]); p, hk, mo = q.head
        n != 3 and teeth(T, p, hk, mo, stuff='molar', gone_=.25); n == 3 and teeth(T, p, hk, mo, stuff='molar', gone_=.6)
        if n == 1: fringe(T, p, hk, seed=6)
        if n == 2: beard(T, p, hk, l=.10, jaw=1.15, mouth=1., seed=8)
        if n == 3: coif(T, p, hk, seed=9, crown=.96, out=.013)
        [T.spot(p(s_ * .030, -.002, .085), .020 * hk, (.095, .058, .052), .7, .5) for s_ in (-1, 1)]; [(T.spot(a['hand' + s_] + (a['hand' + s_] - a['fore' + s_]) * .22, .085, (.150, .128, .115), .55, .6), T.spot(a['fore' + s_], .06, (.24, .11, .08), .4, .6)) for s_ in 'LR']
        v, f = garb(T, a, ('russet', 'verdigris', 'linen')[n - 1], trunk=[(.048, .050, .066), (.054, .056, .074), (.066, .110, .124)][n - 1], arms=[(.088, .104, .150), (.090, .104, .140), (.100, .112, .135)][n - 1], folds=.016, tris=(1300, 1150, 1150)[n - 1], seed=50 + n, hollow=.085, wall=.017, rest=((.42, .34, .30)[n - 1], 1.), cell=.0085, wide=w * .95, deep=1.08, extra=lambda C, q_: [C.cap(a['fore' + s_] + [0, -.02, 0], a['fore' + s_] + (a['hand' + s_] - a['fore' + s_]) * (.42, .34, .30)[n - 1] * .80 - [0, .045, 0], .085, .115, .04, bone='fore' + s_) for s_ in 'LR'])
        bv, bf = bare(T, v, f)
        for s_ in (-1, 1): X = [q(s_ * .085 , 1.50, -.02), q(s_ * .088, 1.44, .12), q(s_ * .085, 1.32, .20), q(s_ * .080, 1.16, .20), q(s_ * .080, 1.0, .20)]; band(T, bv, bf, X, .058 * k, .005, ('linen', 'linen', 'madder')[n - 1], 'chest', .009, k=3)
        go = lodged(T, i0, s0, {1: {'hips': 'chest', 'spine': 'chest', '': 'chest', **{b + s_: b + s_ for b in ('clav', 'arm', 'fore', 'hand') for s_ in 'LR'}, 'neck': 'neck', 'head': 'head'}, **{m_: {'': b_, 'neck': f'h{m_}', 'head': f'h{m_}', **{o_ + s_: f'{e_}{m_}{s_}' for o_, e_ in (('arm', 'a'), ('fore', 'e'), ('hand', 'w')) for s_ in 'LR'}} for m_, b_ in ((2, 'spine'), (3, 'hips'))}}[n], (x, y - a['hips'][1], z), yaw, a['hips'], (2, -3, 1.5)[n - 1])
        J[n] = {b: go(v_) for b, v_ in J0.items()}; GO[n] = go; CO[n] = (go(bv), bf); FA[n] = lambda *e, go=go, p=p: go(p(*e))
    # the joints of the whole: what he bends at is where one ends and the next begins
    leg = dict(thighL=(.150, .700, .0), shinL=(.185, .395, .035), footL=(.205, .115, -.02)); at = T.at = {b: v for b, v in J[1].items() if b[-1] in 'LR' and b[:4] in ('clav', 'armL', 'armR', 'fore', 'hand') or b in ('neck', 'head')}; at.update(hips=V3(0, .78, 0), spine=J[2]['hips'] + V3(0, .02, 0), chest=J[1]['hips'] + V3(0, .02, 0)); [at.update({b: V3(*v), b[:-1] + 'R': V3(-v[0], v[1], v[2])}) for b, v in leg.items()]; at = T.at = {b: np.array(at[b], float) for b in IN.TREE if b in at}
    limbs(T, **{k_: v for m_, b_ in ((2, 'spine'), (3, 'hips')) for k_, v in {f'h{m_}': (b_, J[m_]['neck'], J[m_]['head'] + V3(0, .12, .10)), **{f'{e_}{m_}{s_}': (b_ if e_ == 'a' else {'e': 'a', 'w': 'e'}[e_] + f'{m_}{s_}', J[m_][o_ + s_], J[m_][nx + s_] if nx else J[m_]['hand' + s_] * 1.35 - J[m_]['fore' + s_] * .35) for s_ in 'LR' for o_, e_, nx in (('arm', 'a', 'fore'), ('fore', 'e', 'hand'), ('hand', 'w', None))}}.items()})
    C = Clay(.0062); C.egg(at['hips'] + V3(0, .03, 0), (.20, .13, .15), None, .05, bone='hips'); N = []
    for s_ in 'LR': legof(C, at, s_, .35, 1.35, 1.12); N += [('foot' + s_, foot(C, at, s_, 1.22, toes=1.))]
    V, F, nn = C.skin(lambda V, N: .0018 * nz(V, 16, 7) + .0010 * nz(V, 48, 8, 2)); v, f = fewer(V, F, 1300); T.add((v, f, None), 'pallid', bone='*', fine=(V, nn), W=C.weights(v)); T.P[-1]['full'] = (V, F); [nails(T, L, b, .008, k=1.2) for b, L in N]; [T.spot(at['foot' + s_] + [0, -.04, .06], .16, (.085, .062, .045), .75, .9) for s_ in 'LR']
    # the skirt of the lowest is what is left for all of them
    legs = [tube([at['thigh' + s_] + [0, .06, 0], at['shin' + s_], at['foot' + s_]], [.19, .17, .15], 10)[:2] for s_ in 'LR']; frock(T, J[3], [CO[3]] + legs, 'linen', 61, front=(.02, .02, .05), off=.030, long=.60, flare=1.95, torn=.42, tris=1600, nu=36, folds=10, lining='weeds')
    # where they meet: the cloth has gone dark, something has swollen out of it, and a rope goes through all of it
    for lo, up, y, b in ((3, 2, 1.50, 'spine'), (2, 1, 2.13, 'chest')):
        A, B = on(*CO[lo]), on(*CO[up]); c = J[up]['hips'] + V3(0, .0, 0); P = []; m = 30
        for i in range(m + 1):
            e = i / m * TAU; o = V3(math.sin(e), 0, math.cos(e)); hi = i % 2; r = B(c + o * .5 + V3(0, .10 + g.normal(0, .010), 0)) if hi else A(c + o * .5 - V3(0, .10 + g.normal(0, .012), 0)); P.append(r[0] + r[1] * .010)
        z = J[lo]['neck']; [T.spot(z + V3(x_, -.02, -.07), .150, (.090, .040, .034), .92, .7, z + V3(x_ * 1.5, -.05, -.02)) for x_ in (-.10, 0, .10)]
        T.add(tube(np.array(P), .0085, 5), 'rope', bone=b); L = np.array([(P[i] + P[(i + 1) % m]) / 2 for i in range(m)]); [T.spot(q_, .062, (.110, .045, .036), .75, .7) for q_ in L[::2]]
        W_ = np.array([(lambda r1, r2: (r1[0] + r2[0]) / 2)(A(q_ - V3(0, .03, 0)), B(q_ + V3(0, .03, 0))) for q_ in L]); W_ = np.concatenate([W_, W_[:1]]); T.add(tube(W_, [.026 + .012 * math.sin(i * 2.4) + .006 * math.sin(i * 1.1) for i in range(m + 1)], 7), 'lip', bone=b)
    a, c = on(*CO[1]), J[1]; X = [c['neck'] + V3(.13, -.02, -.10), c['neck'] + V3(.15, .0, .0), c['neck'] + V3(.11, -.12, .20), (c['neck'] + c['hips']) / 2 + V3(-.02, .02, .30), c['hips'] + V3(-.15, .12, .20)]; band(T, *CO[1], X, .105, .008, 'linen', 'chest', .018, k=5)
    return T
