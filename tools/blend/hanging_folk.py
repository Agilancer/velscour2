"""Those of the Hanging Ossuary who go on two legs, or did: who climbs the ropes, who ties them, who carries the light. (hanging.py has the words for chains, bones and candles, flesh.py and wear.py those for bodies.)"""
from hanging import *
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
def side(q): return 1 if q == 'L' else -1
def hookof(T, p, d, up, l=.30, r=.10, w=.016, bone=None, turn_=235, tip=True):
    """An iron hook: a shank from p along d, then a bow of radius r towards up, and a point that has been filed."""
    p = np.asarray(p, float); d = unit(d); up = unit(np.asarray(up, float) - d * (np.asarray(up, float) @ d)); c = p + d * l + up * r; P = [p, p + d * l * .5, p + d * l * .92] + [c - up * r * math.cos(a) + d * r * math.sin(a) for a in np.radians(np.linspace(12, turn_, 11))]; n = len(P); R = [w * 1.05] * (n - 4) + [w * .92, w * .70, w * .42, .0012]; T.add(tube(P[:-3], R[:-3], 7), 'nightiron', bone=bone); T.add(tube(P[-4:], [w * .93] + R[-3:], 7), 'hone' if tip else 'nightiron', bone=bone); T.spot(P[-1], .034, OLD, .7, .4, P[-3]); return P
def loin(T, over, c, a0, a1, long, stuff, seed=1, full=1.6, tris=900, d=(0, 1, 0), slits=2, bone='*', dirt=(.075, .055, .042), off=.012, flare=.10, frays=9, bend=.12, short=.22, hang=None):
    """A cloth tucked under what goes round the waist and let fall over whoever wears it. over: the skins it lies on; c, d: middle and axis of the waist; a0 to a1: from where to where round him in degrees (0 in front, positive to his left);
    full: how much more cloth than waist, and so how deep the folds; short: how uneven the hem is; slits: tears that go up from it; frays: threads that hang out; hang: a letter: the cloth hangs by three joints of its own down its middle (hngK1, 2, 3, children of the hips; the land's `hangs` lets them swing), or it stands out behind like a board as soon as he stoops. Dirt comes from below."""
    g = np.random.default_rng(seed); ask = on(np.vstack([v for v, _ in over]), np.vstack([f + o for (_, f), o in zip(over, np.r_[0, np.cumsum([len(v) for v, _ in over])])])); c = np.asarray(c, float); R = towards([0, 1, 0], d); a = np.radians(np.linspace(a0, a1, 90)); E = np.column_stack([np.sin(a), 0 * a, np.cos(a)]) @ R.T
    def out(o, e, r0=.0): h = ask.tree.ray_cast(Vector(o + e * 1.6), Vector(-e), 1.6)[0]; return max(r0, float((np.array(h) - o) @ e)) if h else r0
    r = np.array([out(c, e, .05) for e in E]) + off; P = c + E * r[:, None]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; nu = int(np.clip(L[-1] * full / .026, 14, 84)); nv = int(np.clip(long / .032, 8, 30)); s = np.linspace(0, 1, nu + 1); n_ = max(2, L[-1] * full / .19); ph = g.uniform(0, 6); wv = n_ * TAU * (s + .16 * nz(np.column_stack([s * 3.1, s * 0, s * 0 + seed * 1.7]), 1., seed + 3)); deepn = .35 + .95 * np.clip(.5 + nz(np.column_stack([s * 4.3, s * 0 + 5, s * 0 + seed]), 1., seed + 5), 0, 1)          # no two folds alike
    x = s + .28 / n_ * np.sin(wv + ph) * deepn / 2; x = np.maximum.accumulate((x - x[0]) / (x[-1] - x[0])); ang = np.interp(x * L[-1], L, a); lg = long * (1 - short * np.clip(.5 + .9 * nz(np.column_stack([s * L[-1] * 5, s * 0, s * 0 + seed]), 1.0, seed), 0, 1) - .10 * short * nz(np.column_stack([s * L[-1] * 26, s * 0, s * 0 + seed]), 1., seed + 1)); V, U = [], []; far_ = np.zeros(nu + 1)
    for j in range(nv + 1):
        for i in range(nu + 1): t = j / nv; e = R @ np.array([math.sin(ang[i]), 0, math.cos(ang[i])]); o = c - UP * lg[i] * t; far_[i] = max(far_[i] * .995, out(o, e) + off + .004); q = far_[i] + (.020 * full * (1 + math.sin(wv[i] + ph + t * .9)) * deepn[i] * min(1.25, .30 + t * 1.6) + flare * lg[i] * t); V.append(o + e * q); U.append((s[i] * L[-1] * full, t * lg[i]))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); row = np.repeat(np.arange(nv + 1), nu + 1); n = normals(V, F); mid = np.tile(np.arange(nu + 1), nv + 1); F = F if ((V - c) * n).sum(1).mean() > 0 else F[:, ::-1]; keep = np.ones(len(F), bool); fc, fr = mid[F].min(1), row[F].max(1)
    for _ in range(slits): i, h = int(g.integers(2, nu - 2)), int(nv * g.uniform(.35, .75)); w = 1 if g.random() < .6 else 2; keep &= ~((fc >= i) & (fc < i + w) & (fr > h + np.abs(fc - i)))
    F = F[keep]; v = fall(V, F, np.where(row < 1, 1., 0.), over, 30, stiff=9., heavy=.22, thick=.008, bend=bend, air=3.); v = np.where(np.isfinite(v), v, V); u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); v, U, f = v[u], U[u], mp[F]; q = thin(v, f, tris // 2)
    from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); near = [K.find(Vector(p))[1] for p in q[0]]; m = cloth(q[0], q[1], U[near], .0022); low = v[(row[u] == nv)]; w0 = float(P[:, 1].mean()); names = ['hips', 'thighL', 'thighR'] + [f'hng{hang}{i}' for i in (1, 2, 3)]
    def own(X):                                                           # by how far down it is: the hips, then joint after joint, and the leg beside it pushes a little
        t = np.clip((w0 - X[:, 1]) / long, 0, 1); a, b, k = (sst(lo, hi, t) for lo, hi in ((.06, .26), (.30, .55), (.60, .88))); p = .30 * sst(.15, .6, t); s_ = sst(-.09, .09, X[:, 0] - c[0]); return np.column_stack([1 - a, a * p * s_, a * p * (1 - s_), a * (1 - p) * (1 - b), a * (1 - p) * b * (1 - k), a * (1 - p) * b * k])
    def put(m): (T.add(m, stuff, W=own(np.asarray(m[0], float))), T.P[-1].update(names=names)) if hang else T.add(m, stuff, bone=bone)
    put(m)
    if hang: T.more = {**(getattr(T, 'more', None) or {}), **{f'hng{hang}{i}': ('hips' if i == 1 else f'hng{hang}{i - 1}', (float(p[0]), w0 - long * (.04 + .30 * (i - 1)), float(p[2]))) for i in (1, 2, 3) for p in [c + E[45] * (r[45] + .02 + .03 * i)]}}
    for p in low[g.permutation(len(low))[:frays]]: e = V3(g.normal(0, .010), -g.uniform(.03, .09), g.normal(0, .010)); put(tube([p + UP * .020, p + e * .5 + V3(g.normal(0, .006), 0, g.normal(0, .006)), p + e], [.0036, .0030, .0016], 3))
    for p in low[g.permutation(len(low))[:7]]: T.spot(p - UP * .02, g.uniform(.05, .10), dirt, g.uniform(.25, .50), .95, p + UP * g.uniform(.0, .10))
    for p in v[g.permutation(len(v))[:9]]: T.spot(p, g.uniform(.03, .07), dirt, g.uniform(.10, .28), .95, p - UP * g.uniform(.05, .16))
    return v, f
def jowls(C, q, fat=0.):
    """What closes a jaw towards the neck: the floor of the mouth, cheeks, and on who was fed well a second chin. Without it an open mouth is a hoop. Said inside man(extra=)."""
    p, k, mo = q.head; o = mo * .034; C.on('head'); E = lambda a, r, b=.016: C.egg(p(*a), np.array(r) * k, None, b * k, bone='head'); E((0, -.074 - o * .75, .026), (.040, .024 + .012 * fat, .044)); E((0, -.050 - o * .3, .004), (.044, .040 + o * .5, .034))
    for s in (-1, 1): E((s * .047, -.046 - o * .35, .034), (.013 + .010 * fat, .036 + o * .4, .024)); fat and E((s * .044, -.088 - o * .8, .026), (.026 * fat + .008, .022, .034))
    if fat: E((0, -.112 - o, .034), (.046, .022 * fat + .006, .042), .022)
def bound(T, e, h, r0, r1, a=0., b=1., n=9, w=.012, stuff='cord', bone=None):
    """Cord wound tightly round a limb from a to b of its length (shares), n times."""
    e, h = np.asarray(e, float), np.asarray(h, float); d = h - e; R = towards([0, 1, 0], d); m = n * 9 + 1; t = np.linspace(0, 1, m); th = t * n * TAU; r = r0 + (r1 - r0) * t; P = np.column_stack([np.cos(th) * r, np.zeros(m), np.sin(th) * r]) @ R.T + e + d * (a + (b - a) * t)[:, None] + T.g.normal(0, w * .10, (m, 3)); T.add(tube(P, w, 5), stuff, bone=bone)


@make
def rope_climber():
    """Whoever is let down alive climbs. He has been at it so long that his hands have grown round the hooks, and he has forgotten what he wanted up there."""
    T = Thing('rope_climber', 301, body=1, sat=.66, hue=((.90, .97, 1.16), .38), light=1.04, blood=0, height=1.80, S=1024, out=1024, fingers=0); g = T.g; at = T.at = joints(1.80, .98, 1.30, .95, .46, .05, neck=1.05, ahead=.02); k = at['neck'][1] / 1.56
    def stumps(C, q):                                                     # what is left of the hands has closed round iron
        for s in 'LR': e, h = at['fore' + s], at['hand' + s]; d = unit(h - e); C.on('hand' + s); C.egg(h + d * .030, (.040, .034, .030), None, .02); [C.egg(h + d * .052 + np.array([math.cos(a) * .024, math.sin(a) * .020, math.sin(a) * .024]), (.013, .013, .013), None, .010) for a in np.arange(5) / 5 * TAU]
    q = man(T, at, .98, .96, .86, .96, hump=.35, tris=5600, stuff='corpse', head=dict(mouth=1.05, nose=0, eyes=1., gaunt=1., brow=1.15, jaw=1.08, ears=(1, 0)), hands=None, feet=dict(toes=.8, claw=.5, long=1.7, out_=.30), extra=stumps, claws=.012, seed=4, limb_=1.02); livid(T, at, k, much=.85); p, hk, mo = q.head; teeth(T, p, hk, mo, n=8, gone_=.25, long=1.3)
    for x in (-1, 1): T.add(lump(.0128 * hk, g, p(x * .030, -.003, .067), 0, 2), 'obone', bone='head'); T.spot(p(x * .030, -.002, .085), .020, (.05, .025, .03), .75, .7); T.spot(p(x * .030, -.003, .081), .0045, (.02, .015, .02), 1, .3)
    skin = [(q.V, q.F)]; ask = on(q.V, q.F)
    # right: three flukes; left: one hook as long as a forearm
    e, h = at['foreR'], at['handR']; d = unit(h - e); a0, a1 = basis(d)[1:]; T.add(tube([h - d * .02, h + d * .10, h + d * .225], [.022, .021, .024], 8), 'nightiron', bone='handR'); T.add(lump((.034, .034, .034), g, h + d * .228, .1, 1), 'nightiron', bone='handR')
    for i in range(3): a = i / 3 * TAU + .5; o = a0 * math.cos(a) + a1 * math.sin(a); c = h + d * .215; P = [c, c + o * .046 + d * .034, c + o * .112 + d * .026, c + o * .158 - d * .024, c + o * .172 - d * .088]; T.add(tube(spline(P[:4], 2), .0168, 6), 'nightiron', bone='handR'); T.add(tube([P[3] + (P[2] - P[3]) * .1, P[4], P[4] - d * .035 - o * .006], [.0168, .0095, .001], 6), 'hone', bone='handR'); T.spot(P[4], .034, OLD, .7, .4)
    e2, h2 = at['foreL'], at['handL']; d2 = unit(h2 - e2); hookof(T, h2 - d2 * .02, d2, (0, -.25, 1), .165, .128, .0185, 'handL', 238)
    for s in 'LR': E, H = at['fore' + s], at['hand' + s]; bound(T, E, H, .040 * k + .004, .030 * k + .004, .52, 1.02, 7, .0105, bone='fore' + s); bound(T, H, H + unit(H - E) * .1, .036, .030, .15, .85, 4, .0100, bone='hand' + s); T.spot(H + unit(H - E) * .03, .05, (.20, .04, .03), .7, .5, H - unit(H - E) * .06)
    # the harness: round the waist, round each thigh, over both shoulders and across
    hp, ch, sp = at['hips'], at['chest'], at['spine']; T.girdle(skin, hp + [0, .045, 0], (0, 1, .04), 2.6, .014, .95, bone='*', stuff='cord', tail=.0, n=20)
    for s in (-1, 1): Q = 'L' if s > 0 else 'R'; t = at['thigh' + Q]; T.girdle(skin, t + [s * .012, -.105, 0], (s * .30, 1, .0), 2.2, .0125, .95, bone='thigh' + Q, stuff='cord', reach=.22, n=16); T.girdle(skin, ch + [s * .035, .02, -.005], (s * .72, .60, .06), 1.3, .0125, .95, bone='*', stuff='cord', n=22)
    P = [ask(np.array([0, y, .3]) + sp * [0, 0, 1])[0] for y in np.linspace(hp[1] + .06, ch[1] + .05, 5)]; T.add(tube([a + [0, 0, .010] for a in P], .0115, 5), 'cord', bone='*'); T.add(lump(.030, g, P[-1] + [0, 0, .016], .15, 1), 'cord', bone='chest'); T.add(tube([(math.cos(a) * .040 + P[0][0], P[0][1] - .01 + math.sin(a) * .040, P[0][2] + .020) for a in np.linspace(0, TAU, 11)], .009, 5), 'rust', bone='hips')
    # the coil he hopes will be long enough: from the right shoulder to the left hip
    c = ch + np.array([.012, -.045, -.010]); dd = unit([.60, .74, .10]); R = towards([0, 1, 0], dd); tr = on(q.V, q.F).tree
    for j in range(5):
        V = []; 
        for a in np.linspace(0, TAU, 25): e_ = R @ np.array([math.sin(a), 0, math.cos(a)]); o = c + dd * ((j - 2) * .031 + .010 * math.sin(a * 2 + j)); hit = tr.ray_cast(Vector(o + e_ * .6), Vector(-e_))[0]; r = .6 - (Vector(o + e_ * .6) - hit).length if hit else .15; V.append((o, e_, min(r, .235)))
        r = np.array([v[2] for v in V]); r[-1] = r[0]; r = np.convolve(np.r_[r[-4:-1], r, r[1:4]], np.ones(7) / 7, 'valid'); r = np.maximum(r, np.array([v[2] for v in V])); T.add(tube([o + e_ * (x + .020 + .006 * (j % 2)) for (o, e_, _), x in zip(V, r)], .0200, 6, cap=False, shape=lambda a, i: 1 + .14 * math.cos(2 * a + i * 1.9)), 'cord', bone='chest')
    pp, nn = ask(c + R @ np.array([0, 0, .45])); T.coil(pp + nn * .022, R @ np.array([1., 0, 0]), (.027, .078), 3, .0095, bone='chest', stuff='twine')
    # the end of it, from the coil down his back to the floor of his heels
    b = ask(ch + [.05, -.12, -.4])[0] + [0, 0, -.045]; T.rope([b, b + [.02, -.06, -.02], b + [.035, -.15, -.015], b + [.03, -.22, .0]], .0150, bone='spine', stuff='cord', k=2, n=5); T.add(lump(.025, g, b + [.03, -.235, .0], .2, 1), 'cord', bone='spine'); T.add(tube([b + [.03, -.24, 0], b + [.034, -.30, .005]], [.012, .017], 5), 'cord', bone='spine')
    # a noose that did not hold, and what he has on
    T.girdle(skin, at['neck'] + [0, .015, .012], (0, 1, .30), 2.2, .0140, .75, bone='neck', stuff='cord', reach=.2, n=16); nn = at['neck'] + np.array([.055, .02, -.075]); T.add(tube([nn, nn + [.02, -.02, -.05], nn + [.03, -.14, -.075]], [.014, .015, .017], 6), 'cord', bone='neck'); [T.coil(nn + [.004 + .003 * i, .006 - .012 * i, -.012 - .016 * i], (.3, -.3, -1), .020, 1.4, .008, bone='neck', stuff='cord', n=8) for i in range(3)]
    loin(T, skin, hp + V3(0, .042, 0), -52, 58, .44, 'rags', 3, 1.7, 700, slits=2, hang='J'); loin(T, skin, hp + V3(0, .042, 0), 118, 244, .52, 'rags', 5, 1.6, 760, slits=3, hang='K')
    for s in 'LR': E, H = at['shin' + s], at['foot' + s]; bound(T, E, H, .038 * k, .026 * k, .42, .95, 9, .0125, stuff='grime', bone='shin' + s); T.spot(H + [0, -.04, .10], .10, (.07, .05, .04), .75, .9)
    # a stub of tallow on a strap round the brow, burnt out
    T.girdle(skin, p(0, .042, 0), (0, 1, -.12), 1.1, .0085, .6, bone='head', stuff='grime', reach=.22, n=18, flat=1.6); f = p(0, .050, .096); T.add(lump((.026, .014, .022), g, f + [0, -.006, .002], .2, 1), 'tallow', bone='head'); T.add(tube([f, f + UP * .036 + [0, 0, .004]], [.0145, .0125], 7), 'tallow', bone='head'); T.spot(f, .05, (.10, .075, .055), .75, .7, f + UP * .05); T.add(tube([f + UP * .034, f + UP * .052], .003, 3), 'black', bone='head')
    T.spot(at['chest'] + [.05, -.02, .13], .09, BLOOD, .7, .45, at['spine'] + [.03, 0, .12]); T.spot(p(0, -.09, .08), .05, BLOOD, .75, .4, at['chest'] + [0, .06, .10]); return T


def tips(q, at, s, n=5, near=.026):
    """Where the fingers of a hand end, from the skin itself."""
    h = at['hand' + s]; d = unit(h - at['fore' + s]); V = q.V; x = (V - h) @ d; r = np.linalg.norm(V - h, axis=1); m = (r < .34) & (x > .02); P, r = V[m], r[m]; out = []
    for i in np.argsort(-r):
        if all(np.linalg.norm(P[i] - o) > near for o in out): out.append(P[i])
        if len(out) == n: break
    c = basis(d)[1]; return sorted(out, key=lambda p: (p - h) @ c)
def knotted(P, w, at_, k=2.3, n=5, m=7):
    """A cord with knots in it: P the points it runs along, at_ where the knots are (shares of its length)."""
    P = spline(P, 4); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; L /= L[-1]; e = w * 1.5 / max(.2, np.linalg.norm(P[-1] - P[0])); t = np.unique(np.r_[np.linspace(0, 1, m), [a + x for a in at_ for x in (-e, 0, e)]].clip(0, 1)); R = [w * (k if any(abs(x - a) < 1e-6 for a in at_) else 1.25 if any(abs(abs(x - a) - e) < 1e-6 for a in at_) else 1) for x in t]
    return tube(np.column_stack([np.interp(t, L, P[:, i]) for i in range(3)]), R, n)
def fist_of(T, c, R, w, bone, stuff='cord', n=3, seg=12, tilt=(18, 25, 8)):
    """A monkey's fist: a ball that is nothing but one rope, three times three times round itself."""
    M = turn(tilt); T.add(lump(R * .93, T.g, c, 0, 2), 'pit', bone=bone)
    for x in range(3):
        for j in range(n): o = (j - (n - 1) / 2) * w * 2.0; r = math.sqrt(R * R - o * o) + w * .45 * ((x + j) % 2); a = np.linspace(0, TAU, seg + 1) + x; r = r + w * .5 * np.cos(2 * a + x * 1.5); P = np.column_stack([np.full(seg + 1, o), np.cos(a) * r, np.sin(a) * r])[:, [(0 - x) % 3, (1 - x) % 3, (2 - x) % 3]]; T.add(tube(P @ M.T + c, w, 5, cap=False), stuff, bone=bone)
def down(V, at):
    """Something that hangs from the head over the back: the head carries the top of it, the back the rest."""
    import intake_names as IN; W = np.zeros((len(V), len(IN.TREE))); y = V[:, 1]; h, c, s = at['head'][1] + .02, at['chest'][1] + .06, at['spine'][1]; a = sst(c, h, y); b = sst(s - .05, c, y) * (1 - a); I = IN.TREE.index; W[:, I('head')] = a; W[:, I('chest')] = b; W[:, I('spine')] = 1 - a - b; return W


@make
def knot_woman():
    """She tied them all: who went up, who went down, who was to wait. She has not looked at anybody since; she can tell who it is by the knot."""
    T = Thing('knot_woman', 302, body=1, sat=.70, hue=((.92, .98, 1.13), .30), light=1.22, blood=0, height=1.92, S=1024, out=1024, fingers=0); g = T.g; at = T.at = joints(1.70, .92, 1.12, 1.0, .46, .03, neck=1.02, ahead=.012); k = at['neck'][1] / 1.56
    q = man(T, at, .88, .90, .84, .9, tris=3100, stuff='ossdrowned', head=dict(mouth=.35, nose=1., eyes=.75, gaunt=.95, brow=1., ears=(0, 0)), hands=dict(curl=.30, splay=1.5, long=1.55, thick=.80), feet=None, legs='', seed=9, limb_=.95); livid(T, at, k, col=(.13, .09, .12), much=.8); p, hk, mo = q.head; hp, ch, sp = at['hips'], at['chest'], at['spine']
    v, f = garb(T, at, 'grime', trunk=(.014, .010, .020), arms=(.062, .050, .066), wide=.88, deep=.90, folds=.011, tris=1250, seed=5, rest=(.30, 1.))[:2]; body = [(v, f)]; ask = on(v, f)
    # stitched shut, so that she would not look down
    for x in (-1, 1): T.add(lump((.0145 * hk, .0100 * hk, .0100 * hk), g, p(x * .030, -.004, .068), 0, 2), 'ossdrowned', bone='head'); [T.add(tube([p(x * .030 + o, .010, .080), p(x * .030 + o * 1.1, -.004, .0835), p(x * .030 + o * .9, -.018, .078)], .0019, 4), 'black', bone='head') for o in (-.012, -.004, .004, .012)]; T.spot(p(x * .030, -.004, .08), .020, (.09, .03, .035), .7, .6, p(x * .031, -.055, .075))
    # what she is wound into: from under the arms to the hips, cord upon cord, and a net over it
    for y, n_, w in ((-.075, 1.4, .0105), (-.105, 1.4, .0115), (-.150, 2.4, .0125)): T.girdle(body, ch + [0, y, 0], (0, 1, .10 * math.sin(y * 40)), n_, w, .7, bone='*', stuff='cord', n=16, reach=.21, start=g.uniform(0, 6))
    T.girdle(body, hp + [0, .055, 0], (0, 1, .04), 3.5, .0165, .75, bone='hips', stuff='oldcord', n=16, reach=.21)
    N = 12; ring = lambda y, o: [ask(np.array([math.sin(a) * .17, y, math.cos(a) * .14]) + [0, 0, sp[2]]) for a in (np.arange(N) + o) / N * TAU]; rows = [[c + n * .008 for c, n in ring(y, .5 * (j % 2))] for j, y in enumerate(np.linspace(hp[1] + .11, ch[1] - .17, 3))]
    for j in range(2): [T.add(tube([rows[j][i], (rows[j][i] + rows[j + 1][(i + o - (0 if j % 2 == 0 else -1) * 1) % N]) / 2 + unit((rows[j][i] - sp) * [1, 0, 1]) * .006, rows[j + 1][(i + o - (0 if j % 2 == 0 else -1)) % N]], .0060, 4), 'cord', bone='*') for i in range(N) for o in (-1, 0)]
    for s in (-1, 1): T.girdle(body, ch + [s * .03, .025, 0], (s * .75, .60, .05), 1.3, .0120, .7, bone='*', stuff='cord', n=16, reach=.21)
    # the bell: a dark one, and round it all the rope there was
    top, low = hp[1] + .035, .035; bell = lambda t: .150 + .43 * (np.clip(t, 0, 1) ** .62) * (1 - .30 * np.sin(np.clip(t, 0, 1) * math.pi)) ; nu, nv = 24, 9; t = np.repeat(np.linspace(0, .93, nv + 1), nu + 1); a = np.tile(np.linspace(0, TAU, nu + 1), nv + 1); r = bell(t) * .90 * (1 + .05 * np.cos(a * 8) * t); V = np.column_stack([hp[0] + np.sin(a) * r, top + (low - top) * t, hp[2] + np.cos(a) * r * .94]); T.add(backed(V, grid(None, nu, nv)[:, ::-1], np.column_stack([a * .3, t])), 'grime', bone='*')
    for lay_, (n, w, k0, stuff) in enumerate(((26, .0225, .985, 'oldcord'), (20, .0185, 1.075, 'cord'))):
        for i in range(n):
            a = (i + .5 * lay_ + g.uniform(-.18, .18)) / n * TAU; end = g.uniform(.90, 1.0) if lay_ == 0 else g.choice([g.uniform(.45, .7), g.uniform(.80, .99)], p=[.4, .6]); tw = g.normal(0, .16); P = []
            for t_ in np.linspace(0, end, 6): b_ = a + tw * t_ + .10 * math.sin(t_ * 5 + i * 2.3) * t_; r = bell(t_) * k0 * (1 + g.normal(0, .012)); P.append(np.array([hp[0] + math.sin(b_) * r, top + .01 * lay_ + (low - top) * t_, hp[2] + math.cos(b_) * r * .94]))
            T.add(knotted(P, w, sorted(g.uniform(.25, .97, 2 + (i % 3 == 0) - (lay_ and i % 2))), n=5 if lay_ else 4, m=6 if lay_ else 5), stuff, bone='*')
    T.spot(hp + [.05, -.62, .42], .15, OLD, .75, .5, hp + [.08, -.92, .50]); T.spot(hp + [-.3, -.8, .3], .10, OLD, .6, .6, hp + [-.36, -.95, .34])
    for i in range(14): a = i / 14 * TAU; r = bell(.95); T.spot(hp * [1, 0, 1] + [math.sin(a) * r, .02, math.cos(a) * r], .09, (.085, .070, .058), .5, .9)
    # a spike of bone to open knots with, and the noose she has ready
    o = ask(hp + [.17, .06, .06])[0] + [.028, 0, .01]; T.add(tube([o + [.0, .10, -.01], o + [.004, .06, -.005], o, o + [.02, -.14, .03]], [.017, .013, .013, .002], 7), 'knuckle', bone='hips'); o = ask(hp + [-.17, .05, .05])[0] + [-.030, .01, .01]; T.add(tube([o + [math.cos(b) * .052 - .01, -.085 + math.sin(b) * .085, .02] for b in np.linspace(.2, TAU + .2, 15)], .0095, 5), 'cord', bone='hips')
    # one hand holds the strings that the other one pulls
    for s in 'LR':
        h = at['hand' + s]; d = unit(h - at['fore' + s]); F = tips(q, at, s); n = len(F); pal = h + d * .045 * k
        for i in range(n): T.coil(F[i] - d * .012, d, .0095, 1.4, .0036, bone='hand' + s, stuff='twine', n=4)
        for i in range(n - 1): [T.add(tube(sag(F[i] - d * .012 * j, F[i + 1] - d * (.012 * j + .02 * (j == 1)), .012 + .012 * j, 4), .0026, 3, cap=False), 'cord', bone='hand' + s) for j in range(2)]
        for i in range(n - 2): T.add(tube([F[i] - d * .008, F[i + 2] - d * .035], .0026, 3), 'cord', bone='hand' + s)
        c = sum(F) / n + d * .16 - UP * .05; [T.add(tube([F[i] - d * .010, (F[i] + c) / 2 + g.normal(0, .010, 3), c], [.0028, .0028, .0034], 3), 'cord', bone='hand' + s) for i in range(n)]; T.add(lump(.017, g, c, .2, 1), 'cord', bone='hand' + s); [T.add(knotted([c, c + d * .05 - UP * .03 + g.normal(0, .02, 3), c + d * .07 - UP * l + g.normal(0, .02, 3)], .0058, [.55, .97], 2.0, 4), 'cord', bone='hand' + s) for l in (.10, .15, .20)]; bound(T, at['fore' + s], h, .040 * k, .030 * k, .66, 1.0, 4, .0085, 'cord', 'fore' + s)
    for s in 'LR': T.spot(at['hand' + s] + unit(at['hand' + s] - at['fore' + s]) * .05, .05, OLD, .55, .5, at['hand' + s] + unit(at['hand' + s] - at['fore' + s]) * .16)
    # the veil she tied for herself, up to the seams
    M, K = 4, 8; brow = [p(math.sin(a) * .088, -.030 - .008 * math.cos(a), math.cos(a) * .098) for a in np.linspace(-1.9, 1.9, K)]; no = lambda j, i: brow[min(i, K - 1)] + (np.array([(brow[min(i, K - 1)] - at['head'])[0] * .10, 0, .020]) * j - UP * .044 * j) * hk + (0 if j % 2 == 0 or i >= K - 1 else (brow[i + 1] - brow[i]) / 2)
    G_ = np.array([[no(j, i) * [1, 1, 1] - unit((brow[i] - at['head']) * [1, 0, 1]) * .006 for i in range(K)] for j in range(M + 1)]).reshape(-1, 3); T.add(backed(G_, grid(None, K - 1, M), np.column_stack([np.tile(np.arange(K) * .04, M + 1), np.repeat(np.arange(M + 1) * .045, K)])), 'grime', bone='head')
    T.add(tube(brow, .0085, 5), 'cord', bone='head')
    for j in range(M): [T.add(tube([no(j, i), no(j + 1, i_)], .0050, 3, cap=False), 'cord', bone='head') for i in range(K - (j % 2)) for i_ in ((i, i + 1) if j % 2 else (i - 1, i)) if 0 <= i_ < K - ((j + 1) % 2)]
    [T.add(lump(.0088, g, no(j, i), .1, 0), 'cord', bone='head') for j in range(1, M + 1) for i in range(K - (j % 2))]; [T.add(knotted([no(M, i), no(M, i) - UP * .05 + [0, 0, .006], no(M, i) - UP * g.uniform(.07, .12) + [0, 0, .010]], .0060, [.95], 1.9, 4), 'cord', bone='head') for i in range(K - (M % 2))]
    # her hair is rope too, and all of it goes into one knot
    c = p(0, .118, -.062); fist_of(T, c, .108, .0215, 'head', 'cord'); T.add(lump((.090 * hk, .070 * hk, .098 * hk), g, p(0, .042, -.012), .02, 2), 'grime', bone='head')
    for a in np.linspace(-2.5, 2.5, 13): T.add(tube(spline([p(math.sin(a) * .080, .010 + .030 * max(0, math.cos(a)), math.cos(a) * .088), p(math.sin(a) * .070, .058, math.cos(a) * .074 - .008), c + [math.sin(a) * .055, -.045, math.cos(a) * .05]], 1), .0125, 5), 'cord', bone='head')
    for z, (a, b) in enumerate((((-.17, .05, .02), (.20, -.03, -.04)), ((-.12, -.08, -.05), (.15, .13, .03)))): T.add(tube([c + a, c + np.array(b) * .9, c + b], [.0125, .0075, .001], 6), 'knuckle', bone='head'); T.add(lump(.017, g, c + a, .1, 1), 'knuckle', bone='head')
    for i, a in enumerate(np.linspace(-1.0, 1.0, 7)): b = c + [math.sin(a) * .06, -.05, -.07]; pp = ask(np.array([math.sin(a) * .13, ch[1] - .02, -.5]))[0] + [0, 0, -.035]; e = ask(np.array([math.sin(a) * .16, sp[1] + .02 + .05 * (i % 3), -.5]))[0] + [0, 0, -.045]; m = knotted([b, (b + pp) / 2 + [math.sin(a) * .03, .02, -.055], pp, e], .0155, [.55, .8 + .03 * (i % 2), .97], 1.9, 4, 6); T.add(m, 'cord', bone='*', W=down(m[0], at))
    return T


@make
def bone_lamplighter():
    """He goes along the walks in the evening and lights whoever is left. The pole is made of those who held it before him."""
    T = Thing('bone_lamplighter', 303, body=1, sat=.62, hue=((.94, .98, 1.10), .22), light=1.06, blood=0, height=2.42, S=1024, out=1024, fingers=0, glow=((1., .52, .15), .55, .9)); g = T.g; at = T.at = joints(2.06, .80, 1.10, 1.12, .42, .05, neck=1.12, ahead=.03); k = at['neck'][1] / 1.56
    for s in 'LR': at['hand' + s] = at['hand' + s] * [1, 1, 0] + [0, 0, at['fore' + s][2]]
    q = man(T, at, .74, .76, .95, .80, hump=0., tris=3300, stuff='corpse', head=dict(mouth=.55, nose=1., eyes=1., gaunt=1., brow=1.1, jaw=1.1, ears=(1, 1), long=1.12), hands=dict(L=dict(curl=.45, splay=1.1, long=1.45, thick=.85), R=dict(curl=1.45, splay=.4, long=1.25, thick=.85)), feet=None, legs='', seed=12, limb_=.92); T.P[:] = [x for x in T.P if not (x['stuff'] == 'nail' and x['bone'] == 'handR')]          # or the fist would take its own nails for a part of the pole
    livid(T, at, k, much=.7); p, hk, mo = q.head; hp, ch, sp = at['hips'], at['chest'], at['spine']; teeth(T, p, hk, mo, n=7, gone_=.35, long=1.2)
    for x in (-1, 1): T.add(lump(.0112 * hk, g, p(x * .029, -.002, .068), 0, 2), 'tallow', bone='head'); T.spot(p(x * .030, .0, .084), .019, (.05, .03, .03), .8, .7); T.spot(p(x * .029, -.012, .084), .008, (.40, .34, .24), .9, .3, p(x * .034, -.070, .078))
    legs = garb(T, at, 'dark', trunk=None, legs=(.082, .062, .058), folds=.010, tris=1300, seed=6, rest=(1., .72))[:2]; [shoe(T, at, s, 'boots', .19, .050, .050, .27, .20, k=1.02, tris=520, open_=(s == 'R')) for s in 'LR']
    v, f = garb(T, at, 'winding', trunk=(.022, .018, .030), arms=(.068, .054, .078), wide=.82, deep=.88, folds=.014, tris=2000, seed=7, rest=(.80, 1.))[:2]; body = [(v, f)]; ask = on(v, f)
    frock(T, at, body + [legs], 'winding', 23, front=(.20, .10, .20), long=.80, flare=1.55, torn=.55, tris=3000, folds=8, lining='grime', wind=((.2, 0, -.6), 3))
    # the shroud is still tied where they tied it
    T.girdle(body, sp + [0, -.02, 0], (0, 1, .05), 2.4, .0120, .9, bone='*', stuff='cord', n=16, tail=.22, reach=.24); [bound(T, at['fore' + s], at['hand' + s], .062 * k, .046 * k, .30, .62, 3, .0085, 'cord', 'fore' + s) for s in 'LR']
    T.spot(ch + [.04, -.05, .2], .10, OLD, .75, .55, sp + [.05, -.06, .2]); T.spot(hp + [.10, -.30, .2], .07, OLD, .6, .6, hp + [.12, -.62, .22]); T.spot(at['handL'], .05, SOOT, .7, .8, at['handL'] + unit(at['handL'] - at['foreL']) * .16)
    # the collar, up to the ears
    T.add(backed(*(lambda V: (V, grid(None, 14, 2)))(np.array([[math.sin(a) * r, at['neck'][1] + y, at['neck'][2] + .01 + math.cos(a) * r * .95] for r, y in ((.088, -.045), (.112, .035), (.135, .105)) for a in np.linspace(.55, TAU - .55, 15)]) * [k, 1, 1] + [0, 0, 0])), 'winding', bone='chest')
    # a hat as high as it was when he was buried in it, and what he has stood on the brim
    c = p(0, .066, -.012); lean = turn((-7, 0, 5)); nn = 16; prof = [(.001, .318), (.076, .322), (.092, .312), (.088, .22), (.084, .12), (.090, .02), (.098, .004), (.128, -.002), (.160, -.006), (.176, .004), (.172, -.008), (.128, -.014), (.088, -.012)]; V, F, U = lathe([(r * hk, y * hk) for r, y in prof[::-1]], nn); y = V[:, 1] / (.32 * hk); V = V + np.column_stack([.030 * np.sin(y * 4.2) * y, -.012 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 2) * (y > .9), -.030 * y * y]); V += .006 * nz(V, 14, 5)[:, None] * [1, .4, 1]; hv = V @ lean.T + c; T.add((hv, F, U), 'felt', bone='head'); T.girdle([(hv, F)], c + lean @ np.array([0, .028, 0]), lean @ np.array([0, 1., 0]), 1.1, .0095, .7, bone='head', stuff='grime', n=16, reach=.2, flat=1.8)
    for i, (a, h, lit) in enumerate(((.45, .062, 1), (-.35, .040, 0), (-1.05, .085, 1), (1.35, .050, 0), (2.5, .070, 1), (-2.3, .048, 0))): b = c + lean @ (np.array([math.sin(a) * .138, .002, math.cos(a) * .138]) * hk); tallow(T, b, .0165, h, 'head', bool(lit)); T.add(tube([b + np.array([math.sin(a), 0, math.cos(a)]) * .025, b + np.array([math.sin(a), -.6, math.cos(a)]) * .042, b + [math.sin(a) * .046, -.055 - .02 * (i % 3), math.cos(a) * .046]], [.0075, .0068, .0030], 5), 'tallow', bone='head')
    tallow(T, c + lean @ (np.array([.012, .316, -.03]) * hk), .024, .055, 'head', True)
    # the cage he carries his fire home in: somebody's ribs, shut with cord
    o = np.array([0, ch[1] - .06, ask(ch + [0, -.06, -.4])[0][2] - .165]); longbone(T, o + [0, -.25, .115], o + [0, .27, .115], .022, 'chest'); [T.add(lump((.030, .024, .034), g, o + [0, y, .118], .12, 1), 'obone', bone='chest') for y in np.linspace(-.20, .22, 7)]
    for j, y in enumerate(np.linspace(-.20, .19, 6)):
        r = .150 * (1 - .28 * abs(y - .01) / .2)
        for x in (-1, 1): T.add(tube([o + [x * math.sin(b) * r * 1.02, y - .030 * math.sin(b * .5) + .010 * math.sin(b * 2), .118 - (1 - math.cos(b)) * r * .93] for b in np.linspace(.12, 2.85, 8)], [.0085, .0100, .0105, .0105, .0100, .0095, .0085, .0060], 5), 'obone', bone='chest')
    T.add(tube([o + [0, -.20, -.150], o + [0, .0, -.172], o + [0, .16, -.148]], [.016, .020, .017], 5, flat=1.6), 'obone', bone='chest'); T.add(lathe([(.001, -.226), (.088, -.222), (.095, -.206), (.001, -.200)], 9), 'nightiron', o + [0, 0, -.02], bone='chest'); [T.add(tube([o + [x * .085, -.214, -.02 + z], o + [x * .10, -.205, .10]], .0085, 4), 'nightiron', bone='chest') for x in (-1, 1) for z in (0,)]
    for x, z, h in ((0, -.02, .20), (.046, .012, .13), (-.044, -.05, .10)): tallow(T, o + [x, -.204, z], .024, h, 'chest', True)
    for s in (-1, 1): a = ask(ch + [s * .10, .16, .0])[0]; T.add(tube(spline([o + [s * .02, .24, .110], a + [0, .022, -.03], a + [s * .008, -.02, .085], ask(ch + [s * .09, -.10, .3])[0] + [0, 0, .010], ask(sp + [s * .13, .0, .03])[0] + [s * .008, 0, 0], o + [s * .05, -.19, .105]], 3), .0120, 5), 'cord', bone='chest')
    lashing(T, o + [0, .235, .112], (0, 1, 0), .032, 3, .010, 'chest'); lashing(T, o + [0, -.20, .112], (0, 1, 0), .032, 3, .010, 'chest')
    # the pole: thigh after thigh, and at the top the hook, the wick and the little lamp
    h = at['handR']; dd = unit(h - at['foreR']); G_ = h + dd * .028 * k; ax = V3(0, 0, 1)                 # it hangs along z: whoever closes the fist round it (anim/own_foes.js: seat) expects it so
    lo, hi = G_ - ax * 1.12, G_ + ax * 1.78; L = np.linalg.norm(hi - lo); n = 6
    for i in range(n):
        a, b = lo + ax * L * i / n, lo + ax * L * (i + 1) / n; sd = unit(np.cross(ax, [.3, .2, 1])) * .006 * (-1) ** i; u, v_ = a + ax * .012 + sd, b - ax * .012 - sd; w = .0205 - .0009 * i; o = unit(np.cross(ax, [.3, .2, 1.])); T.add(tube([u, u + (v_ - u) * .12, (u + v_) / 2, u + (v_ - u) * .88, v_], [w * 1.5, w, w * .86, w, w * 1.5], 6), 'thigh', bone='handR'); [T.add(lump(w * 1.40, g, q_ + o * w * .80 * x, .06, 1), 'knuckle', bone='handR') for q_ in (u, v_) for x in (-1, 1)]
        if i: lashing(T, a, ax, .0330 - .001 * i, 5, .0088, 'handR')
    T.add(tube([G_ - ax * .07, G_, G_ + ax * .07], [.0215, .0225, .0215], 8), 'hide', bone='handR'); T.add(tube([lo + ax * .03, lo - ax * .02, lo - ax * .13], [.024, .021, .002], 6), 'nightiron', bone='handR'); u0 = V3(-1, 0, 0); T.add(tube([hi - ax * .07, hi + ax * .02, hi + ax * .13], [.030, .026, .017], 7), 'nightiron', bone='handR'); hookof(T, hi + ax * .06, ax, u0, .10, .085, .0120, 'handR', 215, tip=False)
    w = hi + ax * .13; T.add(tube([w - ax * .01, w + ax * .05 + u0 * -.012, w + ax * .10 - u0 * .010], [.016, .022, .010], 6), 'black', bone='handR'); T.add(put(lathe([(.001, -.01), (.026, .018), (.022, .055), (.001, .140)], 7), w + ax * .07, (90, 0, 0)), 'wick', bone='handR')
    return T
