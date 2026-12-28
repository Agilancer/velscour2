"""The goat of Bellmourn. The four people who were made for this town are in tools/borrow/bellmfolk.py; the felt over everybody's ears is v_bellm_ears (bellmourn.py).
    blender -b --factory-startup -P tools/blend/run.py -- bellmourn_folk <out> [name ...]        then bake.py, tools/forge/relief.py --add, tools/tests/skins.py"""
from quickbody import *
from quickbody import make, BOOK
from quickbeast import beast, HIDE
HIDE['goat'] = (*HIDE['fur'][:2], None)          # its own coat is laid by hand: no tufts that stand off
from quickhouse import cube
from atelier import tube, unit
C = lambda h: tuple(((int(h.lstrip('#')[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
def coat(T, q, cols, n=150, long=.13):
    """Hair as a goat has it: long locks that lie on the body, hanging down and back, each over the root of the next. Nothing stands off."""
    o = q.main; V, N = np.asarray(o['V']), np.asarray(o['N']); b = np.array(q.names)[np.asarray(o['W']).argmax(1)]; g = T.g; trunk = np.array([x[:3] in ('hip', 'spi', 'che', 'nec', 'bac') for x in b]); lo, hi = V[trunk][:, 1].min(), V[trunk][:, 1].max(); I_ = np.flatnonzero(trunk & (V[:, 1] < lo + (hi - lo) * .62) & (np.abs(N[:, 0]) > .35)); at = []; I_ = I_[g.permutation(len(I_))]
    for i in I_:
        if len(at) >= n: break
        if all(np.linalg.norm(V[i] - V[j]) > .043 for j in at): at.append(i)
    at.sort(key=lambda i: V[i, 1])
    for m, i in enumerate(at):
        p, nn = V[i], unit(N[i]); d = V3(0, -1, -.38) + V3(0, 0, g.uniform(-.16, .16)); d = unit(d - nn * (d @ nn)); s = unit(np.cross(d, nn)); l = long * g.uniform(.8, 1.25); w = .021 * g.uniform(.8, 1.2); P = []; c, n_ = p, nn; U = []; F = []
        for t, x, up in ((-.10, .8, -.010), (.30, 1., .006), (.68, .75, .008), (1., .12, .003)):          # each step looks for the skin again: a lock follows the belly round and never leaves it
            c = p + (d if t < .5 else unit(d + V3(0, -.35, 0))) * l * t; k = np.argsort(((V - c) ** 2).sum(1))[:4]; n_ = unit(N[k].mean(0)); q_ = V[k].mean(0); P.append((c - n_ * ((c - q_) @ n_) + n_ * up, w * x, n_))
        for c, x, m_ in P: U += [c - s * x - m_ * .004, c + m_ * x * .22, c + s * x - m_ * .004]
        for k in range(3): F += [f for j in (0, 1) for f in ((k * 3 + j, k * 3 + j + 1, k * 3 + 3 + j), (k * 3 + j + 1, k * 3 + 4 + j, k * 3 + 3 + j))]
        U, F = np.array(U), np.array(F); f = np.cross(U[F[0, 1]] - U[F[0, 0]], U[F[0, 2]] - U[F[0, 0]]) @ nn; T.add((U, F if f > 0 else F[:, ::-1], None), q.dye(cols[m % len(cols)][1:], cols[m % len(cols)][0]), bone=str(b[i]))
@make
def v_bellm_goat():
    """A goat with a wooden bell: the real ones are all in use. Narrow in the face, its mouth shut, ringed horns laid back, a beard, and a coat that lies."""
    def own(T, at, q):
        coat(T, q, [(k, *HIDE['fur'][0]) for k in (.92, .78, 1.04)], 100, .135); H = at['head']; D = unit(at_tip(T, q, H) - H); k = np.linalg.norm(at_tip(T, q, H) - H); U = unit(V3(0, 1, 0) - D * D[1]); HORN, HORN2 = q.stuff(C('#5a5044')), q.stuff(C('#403830'))
        for x in (-1, 1):
            c = H + U * k * .24 + D * k * .16 + V3(x * k * .13, 0, 0); P = spline([c - U * .02, c + U * k * .28 - D * k * .06 + V3(x * .012, 0, 0), c + U * k * .46 - D * k * .30 + V3(x * .030, 0, 0), c + U * k * .46 - D * k * .62 + V3(x * .055, 0, 0), c + U * k * .28 - D * k * .86 + V3(x * .075, 0, 0)], 4); R = np.linspace(.026, .005, len(P)) * (1 + .10 * (np.arange(len(P)) % 2)); T.add(tube(P, R, 7, flat=.72), HORN, bone='head')
        J = H + D * k * .72 - U * k * .30
        for i in range(5): a = J + V3((i - 2) * .009, 0, 0) - D * .012 * abs(i - 2); T.add(tube([a + U * .02, a - V3(0, .05, .004), a - V3(0, .12 - .015 * abs(i - 2), .022)], [.012, .011, .002], 5), q.stuff(C('#8a7e6a')), bone='jaw' if 'jaw' in at else 'head')
        nk = at.get('neck', H); V, W = np.asarray(q.main['V']), np.array(q.names)[np.asarray(q.main['W']).argmax(1)]; c = H * .42 + nk * .58; ax = unit(H - nk); X = V3(1, 0, 0); Y = unit(np.cross(ax, X)); near = V[np.abs((V - c) @ ax) < .035]; rx, ry = np.percentile(np.abs((near - c) @ X), 96) + .006, np.percentile(np.abs((near - c) @ Y), 96) + .006; m = c + Y * np.median((near - c) @ Y) * .5; ring_ = lambda dx: [m + X * math.sin(a) * rx + Y * math.cos(a) * ry + ax * dx for a in np.linspace(0, 2 * math.pi, 17)]; [T.add(tube(ring_(dx), .009, 5, cap=False), q.stuff(C('#6a2a24')), bone='neck') for dx in (-.012, 0, .012)]
        front = max(ring_(0), key=lambda p: p[2] - p[1] * .8); b = front + V3(0, -.105, .028); T.add(tube([front, b + V3(0, .055, 0)], .005, 4), q.stuff(C('#6a2a24')), bone='neck'); T.add(cube(b - V3(0, .055, 0), (.090, .105, .062), T.g, .004, .014), q.stuff(C('#cdb98e')), bone='neck'); T.add(cube(b - V3(0, .064, 0), (.070, .012, .044), T.g, .0, .002), q.stuff(C('#1c1612')), bone='neck'); T.add(tube([b - V3(0, .045, 0), b - V3(0, .082, 0)], [.008, .013], 6), q.stuff(C('#4a3a28')), bone='neck')
    return beast('v_bellm_goat', 'quad', like='stag', size=.70, hide='goat', tone=(1.75, 1.66, 1.50), horns='', ears='leaf', eyes='bile', tail='stump', leg=.86, bulk=1.22, long=1.02, blood=0., gape=0., grows=[], extra=own)
def at_tip(T, q, H): return np.asarray(T.tips['head'], float) if hasattr(T, 'tips') and 'head' in T.tips else H + V3(0, -.1, .22)
