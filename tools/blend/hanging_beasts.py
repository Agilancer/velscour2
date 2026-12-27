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


# ------------------------------------------------------------------------------------------------ the coffin crab
def moved(T, i, R, t, bone=None, k=1.):
    """Everything put on the bench since part i, turned, made k times as big and set down somewhere else."""
    R = np.asarray(R, float); t = np.asarray(t, float); f = lambda V: np.asarray(V, float) @ R.T * k + t
    for p in T.P[i:]:
        p['V'] = f(p['V'])
        if p.get('fine') is not None: p['fine'] = (f(p['fine'][0]), p['fine'][1] @ R.T)
        if p.get('full') is not None: p['full'] = (f(p['full'][0]), p['full'][1])
        if bone: p['bone'] = bone; p['W'] = None
def longarm(T, S, E, H, th, flip=1, gaunt=.7, bulk=1., k=1.3, seed=1, tris=800, curl=.16, splay=.34, claw=.012):
    """An arm that has learned to be a leg. In its own plane: S shoulder, E elbow, H wrist as (out, up); th: which way out is, about the plumb line; flip: which hand it is. Gives back where the three joints came to lie."""
    c, s = math.cos(th), math.sin(th); M = np.array([[s, 0, c * flip], [0, 1, 0], [c, 0, -s * flip]]); o = V3(S[2] if len(S) > 2 else 0, 0, S[3] if len(S) > 3 else 0); P = lambda q: V3(q[0], q[1], 0); w = {'armL': P(S), 'foreL': P(E), 'handL': P(H)}; C = Clay(.0062); armof(C, w, 'L', gaunt, bulk, k); N = hand(C, {'foreL': P(H) - V3(1, -.10, 0), 'handL': P(H)}, 'L', k, curl, splay, thick=1.1)
    V, F, n = C.skin(lambda V, N: .0022 * nz(V, 14, seed) + .0010 * nz(V, 44, seed + 1, 2)); W = C.weights(V, .016); v, f = fewer(V, F, tris, np.clip(W[:, list(IN.TREE).index('handL')] * .6, 0, 1)); g = lambda X: np.asarray(X, float) @ M.T + o; r = (lambda F: F) if np.linalg.det(M) > 0 else (lambda F: F[:, ::-1]); T.add((g(v), r(f), None), 'laidout', bone='*', fine=(g(V), n @ M.T)); T.P[-1]['full'] = (g(V), r(F)); i = len(T.P); return [g(P(q)[None])[0] for q in (S, E, H)], [(g(a[None])[0], M @ d, M @ u, q) for a, d, u, q in N]
@make
def coffin_crab():
    """There was room for one. They put in four, and nailed it down, and the four have come to an arrangement."""
    T = Thing('coffin_crab', 302, body=1, sat=.72, light=1.0, blood=.5, height=1.15, scale=1.3); g = T.g; Y, L, W, HH = .43, 1.96, .80, .40; hinge = V3(0, Y + HH + .01, -.40); at = {'hips': V3(0, Y + .20, 0), 'lid': hinge, 'chest': V3(.12, Y + .16, .02), 'head': V3(-.30, Y + .26, .12)}; kin = {'hips': None, 'lid': 'hips', 'chest': 'hips', 'head': 'chest'}; T.tips = {'lid': hinge + V3(0, 0, .8), 'head': at['head'] + V3(-.1, .1, .1)}
    # the box: across the way it goes, the head end to its right
    q = coffin(T, (0, Y, 0), (0, 90, 0), l=L, w=W, h=HH, stuff='pine', lid=None, shut=False, bone='hips', handles=True, inside='pit'); I = T.P[1]; F = np.asarray(I['F']).copy(); n = np.cross(I['V'][F[:, 1]] - I['V'][F[:, 0]], I['V'][F[:, 2]] - I['V'][F[:, 0]]); side = np.abs(n[:, 1]) < .5 * np.linalg.norm(n, axis=1); F[side] = F[side][:, ::-1]; I['F'] = F; O = np.array(HEX) * [W * .835, L / 2] * 1.06; m = prism(O * 1.05, HH + .012, HH + .087, .085, .035); T.add((q(m[0]), m[1], None), 'pine', bone='lid'); b = prism(O * .90, HH + .002, HH + .014); T.add((q(b[0]), b[1], None), 'pit', bone='lid')
    for x0, z0, x1, z1 in ((-.022, -.70, .022, .30), (-.14, -.42, .14, -.375)): c = prism([(x0, z0 * L / 2), (x1, z0 * L / 2), (x1, z1 * L / 2), (x0, z1 * L / 2)], HH + .084, HH + .102); T.add((q(c[0]), c[1], None), 'rust', bone='lid')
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
        for k, y, d, bone, l in ((1.055, HH + .040, -1, 'lid', g.uniform(.10, .19)), (.93, HH - .015, 1, 'hips', g.uniform(.07, .13))):
            p = edge(u + (.055 if d > 0 else 0), k); z = abs(p[2]); a = V3(p[0], Y + y, z); e = a + V3(g.uniform(-.018, .018), d * l, g.uniform(-.03, .02) + (.012 if d < 0 else 0)); T.add(tube([a - V3(0, d * .03, 0), a + (e - a) * .55 + V3(0, 0, .006), e], [.0095, .0080, .0012], 5), 'rust', bone=bone)
            if d < 0: T.add(lathe([(.019, 0), (.017, .010), (.001, .013)], 5), 'rust', a + V3(0, .056, -.012), bone=bone)
    # who is in it: on his side, his face at the gap
    i0 = len(T.P); a0 = joints(1.76, .98, 1.0, 1.0, .62, .10, neck=1.0, ahead=.03); m = man(T, a0, .98, .92, gaunt=.8, bulk=.8, tris=2100, stuff='laidout', head=dict(mouth=1.25, nose=.2, eyes=1., gaunt=.8, up=.062, ahead=.03, long=1.05), hands=None, feet=None, arms='', legs='', neck=.8, seed=9); teeth(T, m.p, 1.0, 1.25, gone_=.3); [T.add(lump(.0150, g, m.p(s * .030, .000, .071), 0, 2), 'eyeball', bone='head') for s in (-1, 1)]
    for k in range(34): a = g.uniform(-2.5, 2.5) + math.pi; e = g.uniform(.15, 1.3); b = m.p(math.sin(a) * math.cos(e) * .074, .022 + math.sin(e) * .078, math.cos(a) * math.cos(e) * .090 - .012); d = unit(b - m.p(0, .02, -.01)); l = g.uniform(.12, .26); T.add(tube([b - d * .004, b + d * .018 + V3(0, .3, -.1) * l * .3, b + d * .03 + V3(.1, .3, -.2) * l], [.0050, .0040, .001], 3, flat=.4), 'black', bone='head')
    f = T.P[i0]; keep = T.P[i0 + 1:]; Rb = turn((0, 0, 90)); Rl = turn((-52, 0, 0)) @ Rb                                # laid down with his head to its right, then rolled until he looks out over the edge
    h0 = a0['head']; moved(T, i0, Rl, V3(-.40, Y + .235, .085) - Rl @ h0); T.P[i0]['W'] = None; T.P[i0]['bone'] = 'chest>head'; [p.update(bone='head', W=None) for p in T.P[i0 + 1:]]; at['chest'] = V3(.02, Y + .17, .0); at['head'] = V3(-.34, Y + .23, .07); eye = lambda x, y, z: Rl @ (m.p(x, y, z) - h0) + V3(-.40, Y + .235, .085)
    skull(T, V3(.42, Y + .27, .10), .105, (-34, 14, 22), 'hips', True, 'obone', 300); skull(T, V3(.70, Y + .17, .02), .10, (-10, -40, -60), 'hips', False, 'obone', 200)
    for x, r in ((.10, 20), (.24, -30), (.55, 8)): longbone(T, V3(x, Y + .14, .20), V3(x + .2 * math.cos(r), Y + .30, -.12), .017, 'hips')
    # eight arms. The holes they broke for them
    S, E, H = (.0, .60), (.40, .80), (.34, .052); K = []
    ARMS = [('armR', 'foreR', 'handR', -.60, .30, -22, 1, .60, 1.05), ('mid1', 'mid2', 'mid3', .04, .30, 3, -1, .85, .9), ('armL', 'foreL', 'handL', .66, .25, 24, -1, .70, 1.), ('thighR', 'shinR', 'footR', -.58, -.31, 200, -1, .75, 1.), ('back1', 'back2', 'back3', .02, -.32, 178, 1, .55, 1.1), ('thighL', 'shinL', 'footL', .64, -.26, 157, 1, .85, .9), ('sideR', 'sideR2', 'sideR3', -.93, .02, 268, 1, .8, .95), ('sideL', 'sideL2', 'sideL3', .93, -.02, 92, 1, .65, 1.)]
    for j, (a, b, c, x, z, th, fl, ga, bu) in enumerate(ARMS):
        t = math.radians(th); y = Y + HH * .46 + g.uniform(-.02, .02); far = g.uniform(.40, .47); o = V3(math.sin(t), 0, math.cos(t)); J, N = longarm(T, (-.03, y, x, z), (.335, y + .235, 0), (far, .058, 0), t, fl, ga * .8, bu * 1.35, 1.42, 20 + j, curl=g.uniform(.08, .26), splay=g.uniform(.25, .45))
        for bone, p in zip((a, b, c), J): at[bone] = p
        kin.update({a: 'hips', b: a, c: b}); T.tips[c] = J[2] + o * .17 - UP * .02; nails(T, N, c, .010, k=1.4); p = V3(x, y, z); T.add(lump((.085, .070, .085), g, p - o * .035, .10, 2), 'pit', bone='hips')
        for i in range(9): w = i / 9 * TAU + g.uniform(-.2, .2); e = V3(o[2], 0, -o[0]) * math.cos(w) + UP * math.sin(w); T.add(tube([p + e * .118 + o * .020, p + e * .078 + o * g.uniform(.035, .065), p + e * g.uniform(.048, .062) + o * g.uniform(.06, .10)], [.020, .014, .002], 4, flat=.45), 'pine', bone='hips')
        T.spot(p + o * .05, .10, (.15, .022, .018), .85, .35, p + o * .14)
    # it hung from somewhere: what is left of the chains
    for s, n in ((-1, 'R'), (1, 'L')):
        p = V3(s * .985, Y + HH * .70, .17 if s > 0 else -.16); P = [p, p + V3(s * .07, -.16, .02), p + V3(s * .09, -.36, .03), p + V3(s * .10, -.56, .04)]; at['chain' + n], at['link' + n] = P[0], P[2] * .5 + P[1] * .5; kin.update({'chain' + n: 'hips', 'link' + n: 'chain' + n}); T.tips['link' + n] = P[3]; M = (P[1] + P[2]) / 2; chain(T, [P[0], P[1], M], .13, .075, .0125, 'rust', bone='chain' + n, n=7); chain(T, [M, P[2], P[3]], .13, .075, .0125, 'rust', bone='link' + n, n=7)
    for x, z, r, h in ((-.62, -.06, .032, .13), (-.52, .06, .026, .07), (-.71, .05, .024, .05)): tallow(T, V3(x, Y + HH + .086, z), r, h, 'lid', lit=False)
    for x in (-.30, .38): T.add(tube(spline([(x, Y + HH + .03, .40), (x + .01, Y + HH + .092, .33), (x + .02, Y + HH + .094, -.05), (x, Y + HH + .092, -.36), (x - .01, Y + HH + .02, -.43)], 3), .014, 5), 'hemp', bone='lid'); T.add(tube(spline([(x, Y + HH + .03, .40), (x + .01, Y + HH - .06, .43), (x + .03, Y + HH - .16, .42)], 3), [.014] * 6 + [.017], 5), 'hemp', bone='lid')
    # earth, damp, and what ran out of it
    for k in range(9): T.spot(V3(g.uniform(-.9, .9), Y + g.uniform(-.02, .12), g.choice([-.32, .32])), g.uniform(.10, .22), (.050, .038, .030), .75, .95)
    for k in range(6): x = g.uniform(-.8, .8); T.spot(V3(x, Y + HH * .95, .36), .055, (.14, .020, .016), .85, .3, V3(x + g.uniform(-.03, .03), Y + g.uniform(0, .2), .37))
    for k in range(5): T.spot(V3(g.uniform(-.8, .8), Y + HH + .09, g.uniform(-.25, .25)), g.uniform(.16, .3), (.085, .080, .055), .30, .9)
    [T.spot(V3(x, .03, z), .20, (.085, .060, .055), .42, .8) for *_, x, z, th, _, _, _ in [(0, A[3] + math.sin(math.radians(A[5])) * .55, A[4] + math.cos(math.radians(A[5])) * .55, A[5], 0, 0, 0) for A in ARMS]]
    T.spot(eye(0, .0, .05), .13, (.150, .110, .115), .80, .5); [T.spot(eye(s * .03, .0, .070), .036, (.075, .028, .045), .85, .4) for s in (-1, 1)]; [T.spot(eye(s * .031, .001, .080), .016, (.40, .34, .24), 1, .16) for s in (-1, 1)]; [T.spot(eye(s * .030, -.001, .086), .0055, (.01, .01, .01), 1, .2) for s in (-1, 1)]; T.spot(eye(0, -.09, .08), .05, (.13, .02, .02), .8, .35)
    T.at = {b: at[b] for b in kin}; T.kin, T.rig = kin, 'crab'; return T


# ------------------------------------------------------------------------------------------------ the shroud ray
def taut(H, lid, pin, n=2600):
    """A sheet drawn over what lies under it: held where pin says, resting on lid, straight wherever nothing touches it."""
    H = np.where(pin, H, np.maximum(H, lid))
    for i in range(n):
        A = np.pad(H, 1, mode='edge'); M = (A[:-2, 1:-1] + A[2:, 1:-1] + A[1:-1, :-2] + A[1:-1, 2:]) / 4; H = np.where(pin, H, np.maximum(M, lid))
    return H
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
    H = H + free * (.0085 * f * np.clip(.6 + nz(P3, 3., 8).reshape(XX.shape), .05, 1.3) + .016 * nz(P3, 3.4, 3).reshape(XX.shape)) + .0016 * nz(P3, 30., 4, 2).reshape(XX.shape); V = np.stack([XX, H, ZZ], -1).reshape(-1, 3); idx = np.arange(nx * nz_).reshape(nx, nz_); a, b, c, d = idx[:-1, :-1].ravel(), idx[1:, :-1].ravel(), idx[1:, 1:].ravel(), idx[:-1, 1:].ravel(); F = np.vstack([np.column_stack([a, b, c]), np.column_stack([a, c, d])]); 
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
    e = tl[-1]; T.add(tube(spline([e + V3(0, .01, .08), e + V3(0, .0, -.06), e + V3(0, .03, -.20), e + V3(0, .10, -.30)], 3), [.020, .019, .018, .017, .015, .013, .010, .007, .004, .0008][:10], 6, flat=.75), 'honed', bone='tail6'); T.coil(e + V3(0, .004, -.01), (0, 0, -1), (.024, .024), 4, .0085, bone='tail6', stuff='hemp'); [T.add(tube([tl[i] - V3(0, .02, 0), tl[i] + V3(s * .02, -.10, -.03), tl[i] + V3(s * .03, -.20, -.10)], [.018, .013, .002], 4, flat=.25), 'shroudin', bone=f'tail{i + 1}') for i, s in ((1, 1), (2, -1), (3, 1), (4, -1))]
    # what it was tied with
    for s, n_ in ((1, 'L'), (-1, 'R')):
        for m, (x, k) in enumerate(((.86, 'wing3'), (.34, 'wing1'))):
            z = np.interp(x, ax[nx // 2:], zb[nx // 2:]) + .02; p = V3(s * x, Y0 - .10, z); P = [p + V3(0, .012, .05), p, p + V3(s * .02, -.02, -.20), p + V3(s * .01, -.04, -.42), p + V3(s * .03, -.05, -.62)]; c = f'cord{m + 1}{n_}'; B(c, P[1], k + n_); B(f'end{m + 1}{n_}', P[3] * .6 + P[2] * .4, c); T.tips[f'end{m + 1}{n_}'] = P[4]; T.rope(spline(P, 3), .0115, bone=f'{c}>end{m + 1}{n_}', stuff='hemp', k=1, n=5); T.add(lump((.018, .016, .020), g, P[4], .2, 1), 'hemp', bone=f'end{m + 1}{n_}')
    # his likeness, in what came out of him
    dot = lambda p, r, c, k, rough=.9, q=None: T.spot(p, r, c, k, rough, q)
    dot(face_(0, .0, .06), .20, (.33, .245, .165), .62); [dot(face_(s * .033, -.002, .072), .058, (.035, .020, .018), .97) for s in (-1, 1)]; dot(face_(-.010, -.086, .075), .052, (.030, .010, .010), .98, .4, face_(.010, -.108, .070)); dot(face_(0, -.105, .06), .095, (.15, .022, .018), .70, .5); [dot(face_(s * .009, -.034, .10), .016, (.05, .02, .02), .9) for s in (-1, 1)]; dot(face_(.02, .06, .06), .05, (.17, .03, .022), .7, .6)
    for s in (-1, 1):
        a_, e_, w_ = [j_ * [s, 1, 1] + V3(0, .04, 0) for j_ in J]; dot(a_, .080, (.30, .205, .13), .62, .9, e_); dot(e_, .065, (.27, .175, .11), .70, .9, w_); dot(w_, .10, (.16, .030, .022), .8, .6)
        for i in range(7): z = .15 - .052 * i; dot(V3(s * .03, Y0 + .13, z), .017, (.16, .085, .055), .85, .9, V3(s * .125, Y0 + .10, z - .02))
    dot(V3(.03, Y0 + .12, -.02), .10, (.17, .028, .020), .85, .5, V3(.05, Y0 + .08, -.22)); dot(V3(0, Y0 + .1, -.30), .13, (.22, .14, .085), .6); dot(V3(0, Y0, -.75), .20, (.10, .065, .05), .7)
    for k in range(12): x = g.uniform(-1.1, 1.1); z = np.interp(x, X, zb) + .03; dot(V3(x, Y0 - .07, z), g.uniform(.06, .13), (.085, .062, .048), .7)
    for k in range(9): dot(V3(g.uniform(-1, 1), Y0, g.uniform(-.2, .25)), g.uniform(.05, .10), (.30, .25, .16), .35)
    T.at = {b: at[b] for b in kin}; T.kin, T.rig = kin, 'ray'; return T
