"""The Hanging Ossuary: those who live in it and do not walk. The hanged one on his rope, the coffin that goes on the arms of who is in it, the shroud that sails. Each has a skeleton of its own (T.at, T.kin, T.tips, T.rig); how they move is in src/lands/hanging_ossuary/swinging.js."""
from hanging import *
from crowfield import wheel
from flesh import *
from wear import *
import os, intake_names as IN
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
from mathutils import Vector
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
    T = Thing('hanged_one', 301, body=1, sat=.70, light=1.0, blood=.55, height=2.30, scale=1.9); g = T.g; at = joints(1.84, .94, 1.04, 1.0, 1.0, .02, neck=1.75, ahead=.02); at['head'] = at['head'] + [-.035, -.02, .03]; at['neck'] = at['neck'] + [0, -.012, 0]
    for s, Q in ((1, 'L'), (-1, 'R')):                                           # he hangs, and what hangs has no shoulders
        at['clav' + Q] = at['clav' + Q] + [0, -.025, 0]
        for b in ('arm', 'fore', 'hand'): at[b + Q] = at[b + Q] + [-.036 * s, -.055, 0]
    N = at['neck']; SL = ['slack', 'slack2', 'slack3', 'slack4', 'slack5', 'slack6']; kin = {'noose': None, **{b: SL[i - 1] if i else 'noose' for i, b in enumerate(SL)}, 'rope': SL[-1], 'neck': 'noose', 'head': 'neck', 'chest': 'neck', 'spine': 'chest', 'hips': 'spine'}
    for q in 'LR': kin.update({'clav' + q: 'chest', 'arm' + q: 'clav' + q, 'fore' + q: 'arm' + q, 'hand' + q: 'fore' + q, 'thigh' + q: 'hips', 'shin' + q: 'thigh' + q, 'foot' + q: 'shin' + q})
    R = turn((26, 14, 34)).T
    q = man(T, at, .94, 1.0, gaunt=.8, bulk=.92, belly=.35, tris=5600, stuff='hung', head=dict(mouth=1.15, nose=1., eyes=1., gaunt=.55, R=R, up=.085, ahead=.03, long=1.04), hands=dict(L=dict(curl=.45, splay=.16), R=dict(curl=.95, splay=.05)), feet=dict(out_=.10), neck=.80, claws=.007, seed=3)
    p = q.p; i0 = next(i for i, x in enumerate(T.P) if x.get('full') is not None); skin = on(*T.P[i0]['full']); T.P.append(split(T, i0, ['head'], .42)); T.P[-1]['bone'] = 'neck>head'; T.P[-1]['stuff'] = 'hungface'; teeth(T, p, 1.0, 1.15, gone_=.25)
    # where the knot sits: under the left ear, and as near to him as his head lets it
    away = unit([.80, 0, -.60]); near = lambda P: min((lambda c, n: np.linalg.norm(P + UP * h - c) * np.sign(np.dot(P + UP * h - c, n)))(*skin(P + UP * h)) for h in np.linspace(.0, .16, 9)); K = next(P for P in (p(.060, -.066, -.030) + away * t for t in np.arange(-.03, .14, .003)) if near(P) > .033)
    top = 3.0; at['noose'] = N + V3(0, .02, -.02); [at.__setitem__(b, K + UP * (top - K[1]) * i / 6) for i, b in enumerate(SL)]; at['rope'] = V3(K[0], top, K[2]); T.tips = {'rope': V3(K[0], 14, K[2]), 'head': at['head'] + [0, .2, .02], 'handL': at['handL'] + unit(at['handL'] - at['foreL']) * .17, 'handR': at['handR'] + unit(at['handR'] - at['foreR']) * .17, 'footL': at['footL'] + [.02, -.13, .12], 'footR': at['footR'] + [-.02, -.13, .12]}; at = {b: at[b] for b in kin}; T.at, T.kin, T.rig = at, kin, 'hung'
    # the tongue, as black as a boot, and what the eyes have done: red all round, half under their lids, and one of them looks at the rope
    T.add(tube(spline([p(0, -.070, .060), p(.004, -.082, .100), p(.010, -.105, .118), p(.014, -.135, .112), p(.015, -.158, .100)], 3), [.014, .017, .019, .019, .018, .018, .017, .016, .016, .015, .013, .010, .004], 8, flat=.55), 'tongue', bone='head')
    for s, dx, dy in ((-1, .004, -.003), (1, .001, .0065)): T.add(lump(.0165, g, p(s * .030, .001, .073), 0, 2), 'hungeye', bone='head'); T.add(lump((.0052, .0052, .003), g, p(s * .030 + dx, dy, .0888), 0, 1), 'black', bone='head'); T.add(lump((.0195, .0110, .0185), g, p(s * .030, .0105, .0725), .05, 2), 'hungface', bone='head'); T.add(lump((.0175, .0060, .0165), g, p(s * .030, -.0125, .0725), .05, 1), 'hungface', bone='head'); [T.spot(p(s * .030 + x, y, .086), .0048, (.27, .030, .024), .85, .2) for x, y in ((-.011, .000), (.011, -.001), (-.005, -.008), (.007, -.007))]
    for k in range(30):                                                          # hair in locks that lie on his head and end below it, none so thin that it breaks into dots
        a = g.uniform(-1.95, 1.95) + math.pi; e = g.uniform(.10, 1.15); r = V3(math.sin(a) * math.cos(e) * .074, .022 + math.sin(e) * .076, math.cos(a) * math.cos(e) * .090 - .012); b = p(*r); c, n_ = skin(b); L = [c - n_ * .002]; l = g.uniform(.13, .23)
        for j in range(4): x = L[-1] - UP * l / 4 + n_ * .006; c, n_ = skin(x); L.append(c + n_ * .0055 if np.dot(x - c, n_) < .0055 else x)
        T.add(tube(L, [.0085, .0090, .0085, .0070, .0030], 3, flat=.45), 'black', bone='head')
    # the noose: one rope. It comes out from under the coil, goes round his neck as deep as a rope goes in a week, and back in under the coil
    H = at['head']; f0 = math.atan2(K[0] - N[0], K[2] - N[2]); mid = lambda y: N + (H - N) * (y - N[1]) / (H[1] - N[1]); lie = lambda f: N[1] + .090 + (K[1] - .030 - N[1] - .090) * (.5 + .5 * math.cos(f - f0)) ** 1.5
    def round_(f, dy=0.):
        e = V3(math.sin(f), 0, math.cos(f)); A = mid(lie(f) + dy); h = skin.tree.ray_cast(Vector(A), Vector(e))[0]; return A, e, min(.082, (Vector(A) - h).length if h else .055)
    fs = f0 + np.linspace(math.radians(34), math.radians(326), 17); O = [round_(f) for f in fs]; r = np.array([o[2] for o in O]); r = np.convolve(np.r_[r[0], r, r[-1]], (.25, .5, .25), 'valid'); W = [A + e * (k - .0015) for (A, e, _), k in zip(O, r)]; T.add(tube(spline([K + UP * .02, K - UP * .012 - away * .010] + W + [K - UP * .020 - away * .012, K + UP * .012], 2), .0155, 6), 'hemp', bone='noose')
    for dy, w, c, k in ((.027, .0125, (.085, .022, .036), .92), (-.027, .0125, (.085, .022, .036), .92), (.052, .024, (.17, .060, .105), .60), (-.054, .026, (.19, .070, .100), .55)): Z = [(lambda A, e, r_: A + e * r_)(*round_(f, dy)) for f in fs]; [T.spot(a, w, c, k, .45, b) for a, b in zip(Z[:-1], Z[1:])]
    T.coil(K + UP * .076, UP, (.0255, .0245), 7, .0125, bone='slack', stuff='hemp'); hs = np.linspace(-.015, top + .02 - K[1], 26); m = tube([K + UP * h for h in hs], .0165, 6, shape=lambda a, i: 1 + .10 * math.cos(2 * a + i * 1.9)); names = list(kin); y = np.clip((m[0][:, 1] - K[1]) / ((top - K[1]) / 6), 0, 5.6); Wr = np.zeros((len(y), len(names))); j = np.clip(np.round(y), 1, 6).astype(int); w = np.clip((y - j + .35) / .70, 0, 1); w = w * w * (3 - 2 * w); al = [names.index(b) for b in SL + ['rope']]
    for i in range(len(y)): Wr[i, al[j[i]]] += w[i]; Wr[i, al[j[i] - 1]] += 1 - w[i]
    T.add(m, 'hemp', bone='*', W=Wr); i1 = len(T.P); T.rope([(K[0], v, K[2]) for v in np.linspace(2.98, 5.22, 4)], .0165, bone='rope', stuff='hemp', k=1, n=5); [T.again(i1, i1 + 1, (0, 2.2 * j, 0), bone='rope') for j in range(1, 1 if os.environ.get('SHORT') else 5)]
    e = V3(.80, 0, .35); a = K + UP * .012 + e * .022; T.add(tube(spline([a, a + e * .030 - UP * .020, a + e * .040 - UP * .080, a + e * .034 - UP * .135], 2), .0125, 5), 'hemp', bone='slack'); a = a + e * .034 - UP * .130
    for c, l in ((a, 1), (V3(K[0], top - .01, K[2]), -1)):                       # where it was cut and where it has parted: three strands that let go of each other
        for k in range(5): f = k / 5 * TAU + .4; d = V3(math.cos(f), 0, math.sin(f)); T.add(tube([c + d * .004, c + d * .013 - UP * .028 * l, c + d * .026 - UP * (.052 + g.uniform(0, .02)) * l], [.0062, .0052, .0018], 3), 'hemp', bone='slack' if l > 0 else 'slack6')
    # what they left him: a jacket torn down the front, its collar half off, trousers, one shoe
    v, f = garb(T, at, 'jacket', trunk=(.030, .030, .027), arms=(.063, .053, .050), sides='LR', rest=(.38, 1.), folds=.006, tris=2300, seed=4, extra=lambda C, Q: [C.cap(N + [.022 * s_, -.028, -.014], at['arm' + b] + [-.02 * s_, .004, -.004], .060, .062, .03, bone='chest') for s_, b in ((1, 'L'), (-1, 'R'))] + [C.cap(np.array(at['neck']) + [.0, -.06, .16], np.array(at['spine']) + [.02, -.06, .17], .078, .125, .02, -1)]); coat = T.P[-1]
    # what of him lies under it stays under it, whatever his arms do
    sk = T.P[i0]; hull = on(*coat['full']); Vs = sk['V'] = np.array(sk['V'], float)
    for i, x in enumerate(Vs):
        if x[1] > N[1] + .030 or x[1] < at['spine'][1] - .06 or (x[2] > .03 and abs(x[0]) < .115): continue
        c, n_ = hull(x); h_ = np.dot(x - c, n_)
        if np.linalg.norm(x - c) < .045 and h_ > -.012 and abs(x[0]) < abs(at['foreL'][0]) - .01: Vs[i] = x - n_ * (h_ + .012)
    vt, ft = garb(T, at, 'breech', trunk=None, legs=(.098, .078, .074), rest=(1., .62), folds=.006, tris=1900, seed=6, extra=lambda C, Q: C.egg(Q(0, .985, .000), np.array((.158, .125, .124)) * Q.k, None, .05 * Q.k, 1, 'hips')); T.girdle([(vt, ft), (q.V, q.F)], at['hips'] + [0, .075, 0], UP, 1.7, .013, bone='hips', stuff='hemp', tail=.26, start=.3, reach=.27)
    cloth_ = on(*coat['full']); nu = 26; Y0 = N[1] + .022; over = lambda x, z: max((h[1] for h in (S_.ray_cast(Vector((x, N[1] + .045, z)), Vector((0, -1, 0)))[0] for S_ in (cloth_.tree, skin.tree)) if h), default=Y0 - .06); V, k = [], len(np.atleast_2d(coat['W'])[0]); F0 = np.linspace(math.radians(38), math.radians(318), nu + 1); rag_ = g.uniform(0, 1, nu + 1)
    for t in range(6):                                                           # it stands up round his neck under the rope, turns over, and lies down over what the jacket no longer covers
        for i, f_ in enumerate(F0):
            e = V3(math.sin(f_), 0, math.cos(f_)); A = mid(Y0 + .01); h = skin.tree.ray_cast(Vector(A), Vector(e))[0]; r0 = min(.072, (Vector(A) - h).length if h else .055); side = abs(e[0]) ** .7; o, up = ((.001, -.022), (.007, .020), (.018, .024), (.034, .010), (.052 + .030 * side, None), (.070 + .046 * side + .020 * rag_[i], None))[t]; x = A + e * (r0 + o + .003 * math.sin(i * 1.7)); x[1] = Y0 + up + .006 * math.sin(i * .9 + 1) * (t > 0) if up is not None else 0
            if t > 2: g_ = over(x[0], x[2]) + (.011 if t < 5 else .007 + .010 * (i % 3 == 1)); last = V[-nu - 1][1]; g_ = last - .040 if g_ < last - .085 else g_; x[1] = max(x[1], g_) if t == 3 else g_          # past his back there is nothing under it but his feet
            V.append(x)
    V = np.array(V); F = grid(None, nu, 5); 
    if (np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[F[:, 0] > (nu + 1) * 2] @ UP).sum() < 0: F = F[:, ::-1]
    Wc = np.asarray(coat['W'])[np.linalg.norm(V[:, None] - coat['V'][None], axis=2).argmin(1)].copy(); tr = list(IN.TREE); Wc[:, [tr.index(b + q_) for b in ('arm', 'fore', 'hand') for q_ in 'LR']] = 0; Wc[:, tr.index('chest')] += 1e-3 + (1 - Wc.sum(1)).clip(0); Wc /= Wc.sum(1, keepdims=True); n2 = len(V); T.add((np.vstack([V, V - normals(V, F) * .004]), np.vstack([F, F[:, ::-1] + n2]), None), 'jacket', bone='*', W=np.vstack([Wc, Wc]))
    shoe(T, at, 'L', 'hungshoe', tall=.10, r=.050, seed=3); T.spot(at['footR'] + [0, -.05, .06], .11, (.27, .175, .185), .7, .6)
    for s, Q in ((1, 'L'), (-1, 'R')):                                           # he got his hands free, and it did not help
        h, e = at['hand' + Q], at['fore' + Q]; d = unit(h - e); T.coil(h - d * .035, d, (.034, .030), 3, .0095, bone='fore' + Q, stuff='hemp'); o = h - d * .03 + [0, -.03, .02]; T.add(tube(spline([o, o + [s * .02, -.10, .02], o + [s * .01, -.24, .01], o + [s * .02, -.34, .03]], 2), [.0090] * 6 + [.0085], 4), 'hemp', bone='fore' + Q); [T.spot(h + d * z, .020, (.15, .026, .028), .8, .4) for z in (-.078, .006)]
    h, e = at['handR'], at['foreR']; d = unit(h - e); grip = h + d * .085 + V3(0, -.012, .026); sd = unit(V3(-.14, -.25, 1)); shears(T, grip, sd, V3(-.2, -1, -.2), 'handR')
    # what a week does to him; none of it on the rope
    livid(T, at, col=(.13, .065, .105), much=.85, soil=(.215, .165, .135)); [T.spot(p(s * .034, .003, .070), .030, (.080, .030, .050), .75, .4, p(s * .050, -.012, .060)) for s in (-1, 1)]; T.spot(p(.015, -.13, .11), .036, (.075, .030, .050), .8, .3, p(.005, -.09, .10)); T.spot(at['spine'] + [0, -.03, .12], .13, (.150, .135, .085), .6, .5, at['hips'] + [0, .04, .12]); T.spot(p(0, -.112, .078), .026, (.15, .02, .02), .85, .35); T.spot(N + [.0, -.02, .075], .032, (.15, .022, .020), .8, .4, at['chest'] + [0, .02, .12]); T.spot(at['chest'] + [.02, -.12, .12], .085, (.16, .022, .016), .8, .4, at['spine'] + [.03, -.10, .13])
    [T.spot(at['clav' + q] + [.03 * s, .02, .02], .05, (.16, .105, .115), .6, .5, at['chest'] + [.09 * s, .08, .10]) for s, q in ((1, 'L'), (-1, 'R'))]; [T.spot(at['arm' + q], .075, (.045, .038, .034), .5, .95, at['fore' + q]) for q in 'LR']; T.spot(at['hips'] + [0, -.10, .03], .070, (.075, .055, .036), .85, .5); [T.spot(at['hips'] + [.03 * s, -.12, .02], .048, (.080, .058, .038), .85, .5, at['shin' + q] + [-.035 * s, -.12 if s > 0 else .12, .02]) for s, q in ((1, 'L'), (-1, 'R'))]
    legs = on(vt, ft).tree; back = cloth_.tree
    for s, Q in ((1, 'L'), (-1, 'R')):                                           # a seam down the outside of each leg, and one down his back
        L = [at['thigh' + Q] * (1 - t) + at['shin' + Q] * t for t in np.linspace(.0, .95, 5)] + [at['shin' + Q] * (1 - t) + at['foot' + Q] * t for t in (.15, .35, .55)]; Z = [h[0] for h in (legs.ray_cast(Vector(x), Vector((s, 0, -.1))) for x in L) if h[0]]; [T.spot(a, .0065, (.105, .082, .070), .6, .95, b) for a, b in zip(Z[:-1], Z[1:])]
    Z = [h[0] for h in (back.ray_cast(Vector(at['chest'] * (1 - t) + at['spine'] * t + [0, .10 * (1 - t), 0]), Vector((0, 0, -1))) for t in np.linspace(0, 1.25, 6)) if h[0]]; [T.spot(a, .0065, (.035, .028, .026), .8, .95, b) for a, b in zip(Z[:-1], Z[1:])]
    up = unit(V3(-.2, -1, -.2) - sd * np.dot(sd, V3(-.2, -1, -.2)))
    for s in (-1, 1):                                                            # what is on the shears has run back from the point
        for a, b, r in ((.425, .33, .016), (.33, .27, .009), (.24, .19, .007)): T.spot(grip + sd * a + up * s * (.012 + (.43 - a) * .10), r, (.20, .022, .016), .85, .3, grip + sd * b + up * s * (.012 + (.43 - b) * .13))
    return lift(T, .30)
def shears(T, h, d, up, bone):
    """Sheep shears: one bent piece of iron, two blades, honed on the inside."""
    d = unit(d); up = unit(np.asarray(up, float) - d * np.dot(up, d)); n = np.cross(d, up); a = np.asarray(h, float)
    T.add(tube(spline([a + d * .11 + up * .048, a - d * .02 + up * .042, a - d * .085 + up * .046, a - d * .125, a - d * .085 - up * .046, a - d * .02 - up * .042, a + d * .11 - up * .048], 3), .0165, 6, flat=.62), 'bowiron', bone=bone)
    for s in (-1, 1):
        V = []; edge = []
        for t in np.linspace(0, 1, 7): c = a + d * (.09 + .34 * t) + up * s * (.050 - .050 * t + .012); w = .044 * (1 - t ** 2.4) + .002; V += [c + n * .0045 * s + up * s * w * .45, c - n * .0045 * s + up * s * w * .45, c - up * s * w * .55]; edge.append(c - up * s * (w * .55 - .002))
        F = [f for i in range(6) for j in range(3) for f in ((i * 3 + j, i * 3 + (j + 1) % 3, i * 3 + j + 3), (i * 3 + (j + 1) % 3, i * 3 + (j + 1) % 3 + 3, i * 3 + j + 3))]; V = np.array(V); F = np.array(F); T.add((V, fix(V, F), None), 'osshone', bone=bone); T.add(tube(edge, .0038, 3), 'honed', bone=bone)



# ------------------------------------------------------------------------------------------------ the coffin crab
def moved(T, i, R, t, bone=None, k=1.):
    """Everything put on the bench since part i, turned, made k times as big and set down somewhere else."""
    R = np.asarray(R, float); t = np.asarray(t, float); f = lambda V: np.asarray(V, float) @ R.T * k + t
    for p in T.P[i:]:
        p['V'] = f(p['V'])
        if p.get('fine') is not None: p['fine'] = (f(p['fine'][0]), p['fine'][1] @ R.T)
        if p.get('full') is not None: p['full'] = (f(p['full'][0]), p['full'][1])
        if bone: p['bone'] = bone; p['W'] = None
def longarm(T, S, E, H, th, flip=1, gaunt=.7, bulk=1., k=1.3, seed=1, tris=770, curl=.16, splay=.34, claw=.012):
    """An arm that has learned to be a leg. In its own plane: S shoulder, E elbow, H wrist as (out, up); th: which way out is, about the plumb line; flip: which hand it is. Gives back where the three joints came to lie."""
    c, s = math.cos(th), math.sin(th); M = np.array([[s, 0, c * flip], [0, 1, 0], [c, 0, -s * flip]]); o = V3(S[2] if len(S) > 2 else 0, 0, S[3] if len(S) > 3 else 0); P = lambda q: V3(q[0], q[1], 0); w = {'armL': P(S), 'foreL': P(E), 'handL': P(H)}; C = Clay(.0062); armof(C, w, 'L', gaunt, bulk, k); N = hand(C, {'foreL': P(H) - V3(1, -.10, 0), 'handL': P(H)}, 'L', k, curl, splay, thick=1.1)
    V, F, n = C.skin(lambda V, N: .0022 * nz(V, 14, seed) + .0010 * nz(V, 44, seed + 1, 2)); W = C.weights(V, .016); v, f = fewer(V, F, tris, np.clip(W[:, list(IN.TREE).index('handL')] * .6, 0, 1)); g = lambda X: np.asarray(X, float) @ M.T + o; r = (lambda F: F) if np.linalg.det(M) > 0 else (lambda F: F[:, ::-1]); T.add((g(v), r(f), None), 'laidout', bone='*', fine=(g(V), n @ M.T)); T.P[-1]['full'] = (g(V), r(F)); i = len(T.P); return [g(P(q)[None])[0] for q in (S, E, H)], [(g(a[None])[0], M @ d, M @ u, q) for a, d, u, q in N]
@make
def coffin_crab():
    """There was room for one. They put in four, and nailed it down, and the four have come to an arrangement."""
    T = Thing('coffin_crab', 302, body=1, sat=.72, light=1.0, blood=.5, height=1.15, scale=1.3); g = T.g; Y, L, W, HH = .43, 1.96, .80, .40; hinge = V3(0, Y + HH + .01, -.40); at = {'hips': V3(0, Y + .20, 0), 'lid': hinge, 'chest': V3(.12, Y + .16, .02), 'head': V3(-.30, Y + .26, .12)}; kin = {'hips': None, 'lid': 'hips', 'chest': 'hips', 'head': 'chest'}; T.tips = {'lid': hinge + V3(0, 0, .8), 'head': at['head'] + V3(-.1, .1, .1)}
    # the box: across the way it goes, the head end to its right
    q = coffin(T, (0, Y, 0), (0, 90, 0), l=L, w=W, h=HH, stuff='pine', lid=None, shut=False, bone='hips', handles=True, inside='coffinbed'); O = np.array(HEX) * [W * .835, L / 2] * 1.06; m = prism(O * 1.05, HH + .012, HH + .087, .085, .035); T.add((q(m[0]), m[1], m[2]), 'pine', bone='lid'); lidtop = on(q(m[0]), m[1]).tree; b = prism(O * .92, HH + .002, HH + .014); T.add((q(b[0]), b[1], b[2]), 'coffinbed', bone='lid')
    for x0, z0, x1, z1 in ((-.022, -.70, .022, .30), (-.14, -.42, .14, -.375)): c = prism([(x0, z0 * L / 2), (x1, z0 * L / 2), (x1, z1 * L / 2), (x0, z1 * L / 2)], HH + .084, HH + .102); T.add((q(c[0]), c[1], None), 'rust', bone='lid')
    # what it stands on when it stands: a bottom board that has lain in the wet, two battens across it, and their nails
    b = prism(O / 1.06 * .985, -.009, .003); T.add((q(b[0]), b[1], b[2]), 'coffinkeel', bone='hips')
    for v in (-.50, .46):
        h = np.interp(v, [-1, -.46, 1], [.36, .60, .33]) * W * .835 * .94; z = v * L / 2; b = prism([(-h, z - .042), (h, z - .034), (h, z + .044), (-h, z + .038)], -.031, -.006); T.add((q(b[0]), b[1], b[2]), 'coffinkeel', bone='hips'); [T.add(lathe([(.001, -.036), (.010, -.034), (.012, -.030)], 5), 'rust', q([x * h, 0, z + y]), bone='hips') for x, y in ((-.86, .012), (-.30, -.012), (.34, .014), (.84, -.010))]
    # and what it looks like from inside: boards, the seams between them, and what fingernails did to those over whoever was in it
    for v in (-.42, .02, .46): T.add(tube([q([np.interp(u, [-1, -.46, 1], [.30, .54, .27]) * W * v * 1.40, HH + .0015, u * L / 2 * .90]) for u in np.linspace(-1, 1, 5)], .005, 4, flat=.6), 'pit', bone='lid')
    for k in range(13):
        x, z, a, l = g.uniform(-.20, .20), g.uniform(-.80, .55) * L / 2, g.uniform(-.5, .5), g.uniform(.07, .15); d = V3(math.sin(a), 0, math.cos(a)); n = V3(d[2], 0, -d[0])
        for j in range(4): c = V3(x, HH + .002, z) + n * (j - 1.5) * .019; T.spot(q(c + d * g.uniform(-.02, .02)), .0052, (.40, .29, .175), .85, .8, q(c + d * l * g.uniform(.6, 1.1)))
        if k % 3 == 0: T.spot(q(V3(x, HH + .002, z)), .055, (.105, .018, .014), .8, .5, q(V3(x, HH + .002, z) + d * l * .8))
    # planks: one sees where they meet, where they have sprung, and where somebody was thorough
    seam = lambda P, bone, w=.007: T.add(tube(P, w, 4, flat=.5), 'pit', bone=bone); top = lambda x, z: q([z, HH + .0875, x])
    for v in (-.42, .02, .46): P = [q([np.interp(u, [-1, -.46, 1], [.30, .54, .27]) * W * v * 1.55 + .006 * math.sin(u * 9 + v * 5), HH + .087, u * L / 2 * .955]) for u in np.linspace(-1, 1, 7)]; seam(P, 'lid')
    for v in (.36, .70):
        for s in (-1, 1): seam([q([s * np.interp(u, [-1, -.46, 1], [.36, .60, .33]) * W * .835 * (1 + .06 * v) * 1.004, HH * v + .006 * math.sin(u * 8 + s), u * L / 2]) for u in (-1, -.73, -.46, -.1, .3, .7, 1)], 'hips')
        for s in (-1, 1): z = s * L / 2 * (1 + .018 * v) * 1.003; h = (.36 if s < 0 else .33) * W * .835 * (1 + .06 * v); seam([q([-h, HH * v, z]), q([h, HH * v + .01, z])], 'hips')
    for x0, y0, x1, y1, z in ((-.30, .06, .28, .24, .405), (.22, .30, .60, .02, .385)):
        a, b_ = V3(x0, Y + y0, z), V3(x1, Y + y1, z - .035); d = unit(b_ - a); u = unit(np.cross(V3(0, 0, 1), d)); n = np.cross(d, u); c = [a - u * .045, b_ - u * .04, b_ + u * .05, a + u * .05]; B8 = np.array([p - n * .006 for p in c] + [p + n * .020 for p in c]); T.add((B8, np.array([(4, 5, 6), (4, 6, 7), (0, 2, 1), (0, 3, 2), (0, 1, 5), (0, 5, 4), (1, 2, 6), (1, 6, 5), (2, 3, 7), (2, 7, 6), (3, 0, 4), (3, 4, 7)]), None), 'pine', bone='hips'); [T.add(lathe([(.013, 0), (.011, .008), (.001, .010)], 5), 'rust', p + n * .018, bone='hips') for p in (a + d * .05, b_ - d * .05)]
    # the nails. They were driven in from outside, and none of them went where it should
    edge = lambda u, k: q([np.interp(u, [-1, -.46, 1], [.36, .60, .33]) * W * .835 * 1.06 * k, 0, u * L / 2])
    for i in range(17):
        u = -.93 + i * .115
        for k, y, d, bone, l in ((.985, HH + .030, -1, 'lid', g.uniform(.10, .19)), (.93, HH - .015, 1, 'hips', g.uniform(.07, .13))):
            p = edge(u + (.055 if d > 0 else 0), k); z = abs(p[2]); a = V3(p[0], Y + y, z); e = a + V3(g.uniform(-.018, .018), d * l, g.uniform(-.03, .02) + (.012 if d < 0 else 0)); T.add(tube([a - V3(0, d * .03, 0), a + (e - a) * .55 + V3(0, 0, .006), e], [.0095, .0080, .0012], 5), 'rust', bone=bone)
            if d < 0:                                                            # its head lies in the wood it was driven into, and has run
                h = lidtop.ray_cast(Vector(a + V3(0, .5, 0)), Vector((0, -1, 0))); t = np.array(h[0]) if h[0] else a + V3(0, .03, 0); up_ = np.array(h[1]) if h[0] else UP; T.add((lathe([(.0165, -.004), (.0150, .0045), (.001, .0065)], 6)[0] @ towards([0, 1, 0], up_).T + t, lathe([(.0165, -.004), (.0150, .0045), (.001, .0065)], 6)[1], None), 'rust', bone=bone); T.spot(t, .024, (.150, .062, .028), .75, .8); T.spot(t + V3(0, -.03, .022), .015, (.130, .056, .028), .6, .8, t + V3(0, -.10, .022))
    # who is in it: on his side, his face at the gap
    i0 = len(T.P); a0 = joints(1.76, .98, 1.0, 1.0, .62, .10, neck=1.0, ahead=.03); m = man(T, a0, .98, .92, gaunt=.8, bulk=.8, tris=2100, stuff='laidout', head=dict(mouth=1.25, nose=.2, eyes=1., gaunt=.8, up=.062, ahead=.03, long=1.05), hands=None, feet=None, arms='', legs='', neck=.8, seed=9); teeth(T, m.p, 1.0, 1.25, gone_=.3); [T.add(lump(.0150, g, m.p(s * .030, .000, .071), 0, 2), 'osseye', bone='head') for s in (-1, 1)]
    for k in range(34): a = g.uniform(-2.5, 2.5) + math.pi; e = g.uniform(.15, 1.3); b = m.p(math.sin(a) * math.cos(e) * .074, .022 + math.sin(e) * .078, math.cos(a) * math.cos(e) * .090 - .012); d = unit(b - m.p(0, .02, -.01)); l = g.uniform(.12, .26); T.add(tube([b - d * .004, b + d * .018 + V3(0, .3, -.1) * l * .3, b + d * .03 + V3(.1, .3, -.2) * l], [.0050, .0040, .001], 3, flat=.4), 'black', bone='head')
    f = T.P[i0]; keep = T.P[i0 + 1:]; Rb = turn((0, 0, 90)); Rl = turn((-52, 0, 0)) @ Rb                                # laid down with his head to its right, then rolled until he looks out over the edge
    h0 = a0['head']; moved(T, i0, Rl, V3(-.40, Y + .235, .085) - Rl @ h0); T.P[i0]['W'] = None; T.P[i0]['bone'] = 'chest>head'; [p.update(bone='head', W=None) for p in T.P[i0 + 1:]]; at['chest'] = V3(.02, Y + .17, .0); at['head'] = V3(-.34, Y + .23, .07); eye = lambda x, y, z: Rl @ (m.p(x, y, z) - h0) + V3(-.40, Y + .235, .085)
    skull(T, V3(.42, Y + .27, .10), .105, (-34, 14, 22), 'hips', True, 'boxbone', 300); skull(T, V3(.70, Y + .17, .02), .10, (-10, -40, -60), 'hips', False, 'boxbone', 200)
    for x, r in ((.10, 20), (.24, -30), (.55, 8)): longbone(T, V3(x, Y + .14, .20), V3(x + .2 * math.cos(r), Y + .30, -.12), .017, 'hips', 'boxbone')
    # eight arms. The holes they broke for them
    S, E, H = (.0, .60), (.40, .80), (.34, .052); K = []
    ARMS = [('armR', 'foreR', 'handR', -.60, .30, -22, 1, .60, 1.05), ('mid1', 'mid2', 'mid3', .04, .30, 3, -1, .85, .9), ('armL', 'foreL', 'handL', .66, .25, 24, -1, .70, 1.), ('thighR', 'shinR', 'footR', -.58, -.31, 200, -1, .75, 1.), ('back1', 'back2', 'back3', .02, -.32, 178, 1, .55, 1.1), ('thighL', 'shinL', 'footL', .64, -.26, 157, 1, .85, .9), ('sideR', 'sideR2', 'sideR3', -.93, .02, 268, 1, .8, .95), ('sideL', 'sideL2', 'sideL3', .93, -.02, 92, 1, .65, 1.)]
    for j, (a, b, c, x, z, th, fl, ga, bu) in enumerate(ARMS):
        t = math.radians(th); y = Y + HH * .46 + g.uniform(-.02, .02); far = g.uniform(.40, .47); o = V3(math.sin(t), 0, math.cos(t)); J, N = longarm(T, (-.03, y, x, z), (.335, y + .235, 0), (far, .058, 0), t, fl, ga * .8, bu * 1.35, 1.42, 20 + j, curl=g.uniform(.08, .26), splay=g.uniform(.25, .45))
        for bone, p in zip((a, b, c), J): at[bone] = p
        kin.update({a: 'hips', b: a, c: b}); T.tips[c] = J[2] + o * .17 - UP * .02; nails(T, N, c, .010, k=1.4); p = V3(x, y, z); T.add(lump((.085, .070, .085), g, p - o * .035, .10, 2), 'pit', bone='hips')
        for i in range(7): w = i / 7 * TAU + g.uniform(-.2, .2); e = V3(o[2], 0, -o[0]) * math.cos(w) + UP * math.sin(w); k_ = g.uniform(.8, 1.25); T.add(tube([p + e * .125 + o * .012, p + e * .088 + o * .034 * k_, p + e * .058 + o * .082 * k_], [.026, .019, .002], 4, flat=.34), 'splinter', bone='hips')          # broken outwards, from inside
        T.spot(p + o * .03, .078, (.020, .013, .011), .92, .9); T.spot(p + o * .06, .040, (.17, .022, .018), .8, .35, p + o * .12)
        for i in range(3): x_ = V3(o[2], 0, -o[0]) * (i - 1) * .040; T.spot(p + o * .035 + x_ - UP * .055, .011 + .006 * (i == 1), (.150, .018, .014), .9, .3, p + o * .030 + x_ - UP * g.uniform(.11, .19))
    # it hung from somewhere: what is left of the chains
    for s, n in ((-1, 'R'), (1, 'L')):
        p = V3(s * .985, Y + HH * .70, .17 if s > 0 else -.16); P = [p, p + V3(s * .07, -.16, .02), p + V3(s * .09, -.36, .03), p + V3(s * .10, -.56, .04)]; at['chain' + n], at['link' + n] = P[0], P[2] * .5 + P[1] * .5; kin.update({'chain' + n: 'hips', 'link' + n: 'chain' + n}); T.tips['link' + n] = P[3]; M = (P[1] + P[2]) / 2; chain(T, [P[0], P[1], M], .13, .075, .0125, 'rust', bone='chain' + n, n=7); chain(T, [M, P[2], P[3]], .13, .075, .0125, 'rust', bone='link' + n, n=7)
    at['wax'] = V3(-.62, Y + HH + .086, .0); kin['wax'] = 'lid'; T.tips['wax'] = at['wax'] + UP * .1          # candles, on a bone of their own: whoever turns the box over puts them out
    for x, z, r, h in ((-.62, -.06, .032, .13), (-.52, .06, .026, .07), (-.71, .05, .024, .05)): tallow(T, V3(x, Y + HH + .086, z), r, h, 'wax', lit=False)
    for x in (-.30, .38): T.add(tube(spline([(x, Y + HH + .03, .40), (x + .01, Y + HH + .092, .33), (x + .02, Y + HH + .094, -.05), (x, Y + HH + .092, -.36), (x - .01, Y + HH + .02, -.43)], 3), .014, 5), 'hemp', bone='lid'); T.add(tube(spline([(x, Y + HH + .03, .40), (x + .01, Y + HH - .06, .43), (x + .03, Y + HH - .16, .42)], 3), [.014] * 6 + [.017], 5), 'hemp', bone='lid')
    # earth, damp, and what ran out of it
    for k in range(9): T.spot(V3(g.uniform(-.9, .9), Y + g.uniform(-.02, .12), g.choice([-.32, .32])), g.uniform(.10, .22), (.050, .038, .030), .75, .95)
    for k in range(6): x = g.uniform(-.8, .8); T.spot(V3(x, Y + HH * .95, .36), .055, (.14, .020, .016), .85, .3, V3(x + g.uniform(-.03, .03), Y + g.uniform(0, .2), .37))
    for k in range(5): T.spot(V3(g.uniform(-.8, .8), Y + HH + .09, g.uniform(-.25, .25)), g.uniform(.16, .3), (.085, .080, .055), .30, .9)
    [T.spot(V3(x, .03, z), .20, (.120, .085, .080), .26, .8) for *_, x, z, th, _, _, _ in [(0, A[3] + math.sin(math.radians(A[5])) * .55, A[4] + math.cos(math.radians(A[5])) * .55, A[5], 0, 0, 0) for A in ARMS]]
    T.spot(eye(0, .0, .05), .13, (.150, .110, .115), .80, .5); [T.spot(eye(s * .03, .0, .070), .036, (.075, .028, .045), .85, .4) for s in (-1, 1)]; [T.spot(eye(s * .031, .001, .080), .016, (.40, .34, .24), 1, .16) for s in (-1, 1)]; [T.spot(eye(s * .030, -.001, .086), .0055, (.01, .01, .01), 1, .2) for s in (-1, 1)]; T.spot(eye(0, -.09, .08), .05, (.13, .02, .02), .8, .35)
    T.spot(q([0, -.02, -.42]), .19, (.036, .032, .027), .85, .9, q([0, -.02, .40])); [T.spot(q([g.uniform(-.26, .26), -.02, g.uniform(-.8, .8)]), g.uniform(.05, .10), (.075, .066, .042), .5, .9) for _ in range(9)]
    for x, y, z in ((.42, .30, .20), (.70, .20, .12)): T.spot(V3(x, Y + y, z), .034, (.085, .055, .035), .7, .8)
    T.at = {b: at[b] for b in kin}; T.kin, T.rig = kin, 'crab'; return T


# ------------------------------------------------------------------------------------------------ the shroud ray
def taut(H, lid, pin, n=2600):
    """A sheet drawn over what lies under it: held where pin says, resting on lid, straight wherever nothing touches it."""
    H = np.where(pin, H, np.maximum(H, lid))
    for i in range(n):
        A = np.pad(H, 1, mode='edge'); M = (A[:-2, 1:-1] + A[2:, 1:-1] + A[1:-1, :-2] + A[1:-1, 2:]) / 4; H = np.where(pin, H, np.maximum(M, lid))
    return H
def strung(T, J, bones, names, r, n=5, k=3, stuff='hemp'):
    """A cord with a bone at each of its joints J: it bends where they are, and not like a stick with a hinge. names: every bone of the body, in order."""
    P = spline(J, k); m = tube(P, r, n); t = np.r_[np.repeat(np.arange(len(P)) / k, n + 1), 0, len(J) - 1]; W = np.zeros((len(t), len(names))); j = np.clip(np.round(t), 1, len(bones) - 1).astype(int); w = np.clip((t - j + .4) / .8, 0, 1); w = w * w * (3 - 2 * w); c = np.array([names.index(b) for b in bones]); W[np.arange(len(t)), c[j]] = w; W[np.arange(len(t)), c[j - 1]] += 1 - w; T.add(m, stuff, bone='*', W=W)
@make
def shroud_ray():
    """The one who was sewn into it is gone, and it has kept his face, and his ribs, and his arms. It sails on them."""
    from mathutils.bvhtree import BVHTree; from mathutils import Vector
    T = Thing('shroud_ray', 303, body=1, sat=.66, light=1.0, blood=.5, height=1.75, scale=1.2); g = T.g; Y0 = 1.30
    a0 = joints(1.80, .98, 1.90, 1.0, .10, .0, neck=1.05, ahead=.02); yc = a0['hips'][1] + .30; M = np.array([[-1., 0, 0], [0, 0, 1], [0, 1, 0]]); go = lambda V: np.asarray(V, float) @ M.T + V3(0, Y0, -yc)
    q = man(T, a0, .98, 1.12, gaunt=1., bulk=.72, tris=2600, stuff='laidout', head=dict(mouth=1.5, nose=1.3, eyes=1., gaunt=.8, brow=1.25, R=np.array([[-1., 0, 0], [0, -.966, .26], [0, .26, .966]]), up=.085, ahead=-.03, long=1.12, k=1.55 * a0['neck'][1] / 1.56), hands=dict(curl=.42, splay=.46, long=1.3, thick=1.05), feet=None, arms='LR', legs='', neck=.8, claws=.014, seed=12); body = T.P[0]; nailed = T.P[1:]; T.P.clear(); BV, BF = body['full']; BV = go(BV); tree = BVHTree.FromPolygons([Vector(v) for v in BV], [tuple(int(i) for i in f) for f in BF]); face_ = lambda x, y, z: go(q.p(x, y, z)[None])[0]
    # the cut of it: a point at the face, wings along the arms, a train where the legs were
    fc = face_(0, -.030, .05); fk = 1.55 * a0['neck'][1] / 1.56; front = face_(0, -.125, .05)[2] + .055; X1 = 1.20; nx, nz_ = 241, 121; u = np.linspace(-1, 1, nx); X = np.sign(u) * np.abs(u) ** 1.06 * X1; ax = np.abs(X); zf = np.interp(ax, [0, .07, .15, .26, .42, .62, .90, 1.10, X1], [front, front - .012, front - .070, .43, .325, .275, .225, .175, .105]); zb = np.interp(ax, [0, .10, .22, .40, .62, .86, 1.06, X1], [-.93, -.83, -.58, -.33, -.24, -.23, -.17, -.075]); E = np.stack([X * 9, X * 0, X * 0], 1); tear = .035 * nz(E, 1., 5) + .075 * np.clip(np.sin(X * 23 + 1.2) - .55, 0, 1) + .055 * np.clip(np.sin(X * 41 + .4) - .5, 0, 1); zb = zb + tear * np.interp(ax, [0, .1, X1 * .9, X1], [1, 1, 1, .2]); zf = zf + .010 * nz(E, 1.7, 9)
    S = np.linspace(0, 1, nz_) ** 1.0; ZZ = zf[:, None] + (zb - zf)[:, None] * S[None]; XX = np.repeat(X[:, None], nz_, 1); base = Y0 - .030 - .035 * (np.abs(XX) / X1) ** 2 - .050 * (S[None] ** 3) - .030 * np.exp(-S[None] / .05)
    lid = np.full(XX.shape, -9.); down = Vector((0, -1, 0))
    for i in range(nx):
        for j in range(nz_):
            h = tree.ray_cast(Vector((XX[i, j], Y0 + 1, ZZ[i, j])), down)[0]
            if h: lid[i, j] = h[1] + .007
    from numpy import roll as rl; inb = lid > -5; lo = np.where(inb, lid, Y0); bl = lo.copy()
    for _ in range(26): bl = (rl(bl, 1, 0) + rl(bl, -1, 0) + rl(bl, 1, 1) + rl(bl, -1, 1)) / 4
    lid = np.where(inb, lid + np.where(ZZ > .27, .35, 1.5) * np.clip(lo - bl, -.02, .03) * np.clip((.34 - np.abs(XX)) / .08, 0, 1), lid); pin = np.zeros(XX.shape, bool); pin[:, 0] = pin[:, -1] = pin[0] = pin[-1] = True; H = taut(base.copy(), lid, pin); gap = np.clip(1 - (H - lid) / .075, 0, 1); H = H - (H - np.maximum(lid, H - .075)) * (gap * gap * (3 - 2 * gap)) * np.where(ZZ > .20, .95 * np.clip((1.18 - np.hypot((XX - fc[0]) / (.066 * fk), (ZZ - fc[2]) / (.092 * fk))) / .35, 0, 1), .88); free = np.clip((H - lid - .004) / .03, 0, 1); P3 = np.stack([XX, XX * 0, ZZ], -1).reshape(-1, 3)
    # what is drawn tight makes folds: from the armpits, from the wrists, across the belly
    f = np.zeros(XX.shape)
    for cx, cz, n_, r in ((.30, .10, 13, .55), (-.30, .10, 12, .55), (1.12, .06, 17, .42), (-1.12, .06, 16, .42), (.12, -.45, 9, .45), (-.12, -.45, 10, .45)): dx, dz = XX - cx, ZZ - cz; f += np.sin(np.arctan2(dz, dx) * n_ + cx * 3 + 1.6 * nz(P3, 5., 11).reshape(XX.shape)) * np.exp(-np.hypot(dx, dz) / r) * np.clip(np.hypot(dx, dz) / .12, 0, 1)
    H = H + free * (.0085 * f * np.clip(.6 + nz(P3, 3., 8).reshape(XX.shape), .05, 1.3) + .016 * nz(P3, 3.4, 3).reshape(XX.shape)) + .0016 * nz(P3, 30., 4, 2).reshape(XX.shape); d_ = ZZ[:, :1] - ZZ; w = np.clip(1 - d_ / .10, 0, 1) * np.exp(-(XX / .19) ** 4); rip = np.clip(np.sin(XX * 61 + .8) - .25, 0, 1) + .6 * np.clip(np.sin(XX * 133) - .3, 0, 1)
    # in front it goes over his chin and in under it, in folds, and there it is torn
    m_ = np.clip(1 - d_ / .115, 0, 1) ** .5 * np.exp(-(XX / .11) ** 4) * .9; m_[:, 0] = 0          # the edge itself stays down
    for _ in range(60): A = np.pad(H, 1, mode='edge'); H = H + ((A[:-2, 1:-1] + A[2:, 1:-1] + A[1:-1, :-2] + A[1:-1, 2:]) / 4 - H) * m_
    ZZ = ZZ - .175 * w ** 1.25 + .016 * np.cos(XX * 47) * w; H = H - .050 * w * (1 - w) * 2 - (.018 + .034 * rip) * w ** 2 + .010 * np.sin(XX * 58) * w; V = np.stack([XX, H, ZZ], -1).reshape(-1, 3); idx = np.arange(nx * nz_).reshape(nx, nz_); a, b, c, d = idx[:-1, :-1].ravel(), idx[1:, :-1].ravel(), idx[1:, 1:].ravel(), idx[:-1, 1:].ravel(); F = np.vstack([np.column_stack([a, b, c]), np.column_stack([a, c, d])]); 
    if np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 1].sum() < 0: F = F[:, ::-1]
    N = normals(V, F); keep = np.exp(-np.hypot(V[:, 0], (V[:, 2] - .44) * .9) / .14) * .9 + np.exp(-np.hypot(V[:, 0] / .16, (V[:, 2] - .02) / .22) ** 2) * .5; v, t = fewer(V, F, 4700, np.clip(keep, 0, 1)); T.add((v, t, None), 'shroud', bone='*', fine=(V, N)); T.P[-1]['full'] = (V, F); ask = on(V, F)
    nl = normals(v, t); T.add((v - nl * .012, t[:, ::-1], None), 'shroudin', bone='*')
    # his hands have come through at the ends of it
    keep_ = np.abs(BV[:, 0]) > 1.135; ids = np.where(keep_[BF].all(1))[0]; uq, j = np.unique(BF[ids], return_inverse=True); hv, hf = BV[uq], j.reshape(-1, 3)
    for s, n_ in ((1, 'L'), (-1, 'R')):
        m = np.where((hv[hf][:, :, 0] * s > 0).all(1))[0]; uu, jj = np.unique(hf[m], return_inverse=True); W_ = hv[uu]; w_ = jj.reshape(-1, 3); x, y = fewer(W_, w_, 640); T.add((x, y, None), 'laidout', bone='wing4' + n_, fine=(W_, normals(W_, w_)))
    for p in nailed: p['V'] = go(p['V']); p['bone'] = 'wing4' + ('L' if p['V'][:, 0].mean() > 0 else 'R'); p['W'] = None; p['fine'] = None; T.P.append(p)
    # bones
    at, kin = {}, {}; B = lambda n_, p, k: (at.__setitem__(n_, np.asarray(p, float)), kin.__setitem__(n_, k)); B('hips', (0, Y0, -.30), None); B('spine', (0, Y0, -.13), 'hips'); B('chest', (0, Y0, .08), 'spine'); B('head', (0, Y0 + .02, .33), 'chest'); T.tips = {'head': V3(0, Y0 + .05, .58)}
    J = [go(a0[k][None])[0] for k in ('armR', 'foreR', 'handR')]                     # (his right arm is its left wing: he lies on his back)
    for s, n_ in ((1, 'L'), (-1, 'R')):
        a_, e_, w_ = [j_ * [s, 1, 1] for j_ in J]; B('wing1' + n_, a_ * [.72, 1, 1], 'chest'); B('wing2' + n_, a_ + (e_ - a_) * .62, 'wing1' + n_); B('wing3' + n_, e_ + (w_ - e_) * .22, 'wing2' + n_); B('wing4' + n_, w_ - V3(s * .10, 0, 0), 'wing3' + n_); T.tips['wing4' + n_] = w_ + V3(s * .16, 0, 0); B('hem' + n_, (s * .52, Y0 - .06, -.02), 'wing2' + n_); T.tips['hem' + n_] = V3(s * .58, Y0 - .08, -.30)
    # underneath it is only bones: the back he had, going on where the legs left off
    n0 = 6; tl = [V3(0, Y0 - .02 - .006 * i, -.52 - .205 * i) for i in range(n0 + 1)]
    for i in range(n0): B(f'tail{i + 1}', tl[i], f'tail{i}' if i else 'hips')
    T.tips['tail6'] = tl[-1] + V3(0, 0, -.12)
    for i in range(n0): T.add(tube([tl[i] + V3(0, -.02, .03), tl[i + 1] + V3(0, -.012, -.01)], [.015 - .0012 * i, .014 - .0012 * i], 5), 'gut', bone=f'tail{i + 1}')
    for i in range(27):
        w = i / 26; z = .24 - w * 1.98; k = np.interp(w, [0, .3, .55, 1], [.026, .036, .040, .017]); y = Y0 - .040 - .014 * math.sin(w * 6); n_ = 'chest' if z > .02 else 'spine' if z > -.2 else 'hips' if z > -.50 else f'tail{int(np.clip((-.52 - z) / .205 + 1, 1, 6))}'; c = V3(0, y, z); T.add(lump((k, k * .85, .030 * (1.1 - .4 * w)), g, c, .10, 1), 'obone', bone=n_)
        for d in ((0, -1.7, -.5), (1.6, .1, -.4), (-1.6, .1, -.4)): e = c + V3(*d) * k * 1.15; T.add(tube([c + V3(d[0], d[1], 0) * k * .5, e], [k * .36, k * .10], 4, flat=.6), 'obone', bone=n_)
    for i in range(8):
        z = .20 - .052 * i; r = np.interp(i, [0, 2, 5, 7], [.095, .135, .150, .115]); [T.add(tube(spline([(0, Y0 - .045, z), (s * r * .7, Y0 - .070, z + .012), (s * r * 1.05, Y0 - .035, z - .02), (s * r * .95, Y0 + .012, z - .05)], 2), [.0085, .0095, .0095, .009, .008, .007, .006], 4), 'obone', bone='chest' if i < 5 else 'spine') for s in (-1, 1)]
    e = tl[-1]; T.add(tube(spline([e + V3(0, .01, .08), e + V3(0, .0, -.06), e + V3(0, .03, -.20), e + V3(0, .10, -.30)], 3), [.020, .019, .018, .017, .015, .013, .010, .007, .004, .0008][:10], 6, flat=.75), 'osshone', bone='tail6'); T.coil(e + V3(0, .004, -.01), (0, 0, -1), (.024, .024), 4, .0085, bone='tail6', stuff='hemp'); [T.add(tube([tl[i] - V3(0, .02, 0), tl[i] + V3(s * .02, -.10, -.03), tl[i] + V3(s * .03, -.20, -.10)], [.018, .013, .002], 4, flat=.25), 'shroudin', bone=f'tail{i + 1}') for i, s in ((1, 1), (2, -1), (3, 1), (4, -1))]
    # what it was tied with
    cords = []
    for s, n_ in ((1, 'L'), (-1, 'R')):
        for x, k, name, m, l in ((.86, 'wing3', 'long', 5, .165), (.34, 'wing1', 'short', 3, .16)):
            z = np.interp(x, ax[nx // 2:], zb[nx // 2:]) + .03; Jc = [V3(s * x, Y0 - .10, z)]; d = V3(s * .25, -.10, -1)
            for i in range(m): d = unit(d + V3(g.uniform(-.55, .55), g.uniform(-.34, .16), 0)); Jc.append(Jc[-1] + d * l)
            bones = [f'{name}{i + 1}{n_}' for i in range(m)]; [B(b, Jc[i], bones[i - 1] if i else k + n_) for i, b in enumerate(bones)]; T.tips[bones[-1]] = Jc[-1]; cords.append((Jc, bones))
    for Jc, bones in cords: strung(T, Jc, bones, list(kin), .0112); T.add(lump((.018, .016, .020), g, Jc[-1], .2, 1), 'hemp', bone=bones[-1]); [T.add(tube([Jc[-1], Jc[-1] + unit(Jc[-1] - Jc[-2]) * .035 + V3(x, -.012, 0), Jc[-1] + unit(Jc[-1] - Jc[-2]) * .065 + V3(x * 1.9, -.03, 0)], [.006, .005, .0015], 3), 'hemp', bone=bones[-1]) for x in (-.012, .012)]
    # his likeness, in what came out of him
    dot = lambda p, r, c, k, rough=.9, q=None: T.spot(p, r, c, k, rough, q)
    dot(face_(0, .0, .06), .20, (.33, .245, .165), .62); [dot(face_(s * .033, -.002, .072), .058, (.035, .020, .018), .97) for s in (-1, 1)]; dot(face_(-.010, -.086, .075), .052, (.030, .010, .010), .98, .4, face_(.010, -.108, .070)); dot(face_(0, -.105, .06), .095, (.15, .022, .018), .70, .5); [dot(face_(s * .009, -.034, .10), .016, (.05, .02, .02), .9) for s in (-1, 1)]; dot(face_(.02, .06, .06), .05, (.17, .03, .022), .7, .6); dot(V3(0, Y0 + .05, front - .050), .046, (.140, .024, .019), .85, .6, V3(.008, Y0 - .10, front - .105)); dot(V3(-.030, Y0 + .02, front - .055), .022, (.120, .022, .018), .8, .6, V3(-.036, Y0 - .09, front - .10))
    for s in (-1, 1):
        a_, e_, w_ = [j_ * [s, 1, 1] + V3(0, .04, 0) for j_ in J]; dot(a_, .080, (.30, .205, .13), .62, .9, e_); dot(e_, .065, (.27, .175, .11), .70, .9, w_); dot(w_, .10, (.16, .030, .022), .8, .6)
        for i in range(7): z = .15 - .052 * i; dot(V3(s * .03, Y0 + .13, z), .017, (.16, .085, .055), .85, .9, V3(s * .125, Y0 + .10, z - .02))
    dot(V3(.03, Y0 + .12, -.02), .10, (.17, .028, .020), .85, .5, V3(.05, Y0 + .08, -.22)); dot(V3(0, Y0 + .1, -.30), .13, (.22, .14, .085), .6)
    # the wet has come up into it from the edge, and stopped, and dried brown; where it stayed wet it has gone black
    rim = lambda x, k: ask(V3(x, Y0 - .06, np.interp(x, X, zb) + k))[0]; xs = np.linspace(-1.12, 1.12, 29); Z = [(rim(x, .022), rim(x, .085 + .035 * math.sin(x * 9 + 1) + .02 * math.sin(x * 23))) for x in xs]
    for a, b in zip(Z[:-1], Z[1:]): dot(a[0], .046, (.150, .095, .058), .72, .92, b[0]); dot(a[1], .0125, (.205, .130, .072), .72, .92, b[1])
    for k in range(6): x = g.uniform(-1.0, 1.0); a = rim(x, .05); r = g.uniform(.045, .080); e = V3(r * g.uniform(-.8, .8), 0, r * .5); dot(a, r * 1.35, (.175, .105, .055), .75, .92, a + e); dot(a, r * .85, (.070, .050, .038), .85, .7, a + e)
    # one shroud was not enough: where the next begins there is a seam, sewn with whatever they had
    for s_, P in ((1, [(.20, .22), (.235, .0), (.20, -.22), (.22, -.50)]), (-1, [(-.44, .24), (-.50, .05), (-.46, -.22)])):
        Q_ = spline([ask(V3(x, Y0 + .1, z))[0] for x, z in P], 4); [dot(a, .0070, (.105, .072, .050), .85, .9, b) for a, b in zip(Q_[:-1], Q_[1:])]
        for i in range(0, len(Q_) - 1, 1): d = unit(Q_[i + 1] - Q_[i]); n = V3(d[2], 0, -d[0]); T.add(tube([ask(Q_[i] - n * .016)[0] + UP * .001, Q_[i] + UP * .006, ask(Q_[i] + n * .016 + d * .008)[0] + UP * .001], .0032, 3), 'hemp', bone='chest' if s_ > 0 and Q_[i][2] > -.05 else 'spine' if s_ > 0 and Q_[i][2] > -.22 else 'hips' if s_ > 0 else 'wing2R')
    # and behind, where the train was, it is all one with what hangs under it
    dot(V3(0, Y0 - .06, -.62), .135, (.095, .042, .034), .92, .9, V3(0, Y0 - .10, -1.0)); dot(V3(0, Y0 - .05, -.50), .17, (.135, .075, .050), .7, .9)
    for k in range(5): dot(V3(g.uniform(-1, 1), Y0, g.uniform(-.2, .25)), g.uniform(.04, .07), (.25, .20, .125), .35)
    T.at = {b: at[b] for b in kin}; T.kin, T.rig = kin, 'ray'; return T
