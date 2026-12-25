"""New suits of armour out of the ones we have: pieces of several suits on one body, things bolted on, struck into new metal, cut from new cloth, and one hand over all of it.

    . tools/meshy/env.sh; $PY tools/forge/armourer.py [suit ...] [--out DIR] [--jobs 2]        recipes: tools/forge/suitbook.py; costs nothing

A recipe:
  wear  {slot: 'class_suit'} or a pair (left, right) for shoulders, gloves and boots; `all` stands for every slot not named
  grow  {slot: factor}: that piece bigger or smaller round its own bone; for the helm (x, y, z) is allowed
  add   [(slot, thing, bone, way, lift, turn, size, look, more)]: bolted onto that piece and worn with it. bone 'arm*' does both sides, mirrored
        it stands where a line from the joint towards `way` (x, y, z; x points outwards) leaves the piece, `lift` metres above that (below: minus), its foot down and its top along `way`; turn is about its own axes, size its longest side in metres
        thing: a model's name, or a shape of ours: horn spike blade halo rays plume candle chain orb disc crown fin
        look: None keeps the model's own paint; else one of LOOK's names (gold, iron, bone ...)
        more: up=1 (stays upright), free=1 (`way` is a plain offset from the joint), off=(x, y, z) moves the start of the line, part=(from, to) of its height, tris=, stretch=(x, y, z), and what the shape itself takes (bend=, n=, r= ...)
  dye   {metal, trim, cloth, leather, pale: a LOOK name or (r, g, b)}: what each stuff becomes; anything not named keeps its colour; dye_of: {suit: a dye for what came from that one}
  blood 0..1, mud 0..1, scuff 0..1 (bare edges), rust 0..1, frost / moss / wax 0..1: what has happened to it
"""
import math, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow'), os.path.join(ROOT, 'tools', 'forge')]
import monsters as MO
from monsters import I, FG, S, raster, spread, inside, step, LUM, turn, fewer, paper
SLOTS = I.SLOTS; ARMS = ['clav', 'arm', 'fore', 'hand', 'fing', 'tip']; AT = dict(helm='head', chest='chest', legs='hips', shoulders='arm', gloves='fore', boots='shin')
# colour, how much metal, how rough
LOOK = dict(iron=((.17, .165, .17), .9, .46), black=((.055, .052, .060), .85, .34), steel=((.44, .45, .48), 1, .30), silver=((.70, .71, .74), 1, .22), gold=((.66, .43, .15), 1, .33), brass=((.46, .33, .14), 1, .42), copper=((.52, .25, .14), 1, .40), rose=((.70, .38, .30), 1, .30), verdigris=((.18, .40, .34), .35, .62), bone=((.47, .40, .29), 0, .62), ivory=((.58, .53, .43), 0, .46), porcelain=((.62, .62, .61), 0, .20), blood=((.33, .022, .022), 0, .30), lacquer=((.46, .030, .024), .15, .18), wine=((.22, .020, .040), 0, .72), obsidian=((.040, .038, .046), .25, .12), jade=((.13, .38, .25), 0, .20), teal=((.050, .22, .23), 0, .70), navy=((.040, .065, .18), 0, .72), violet=((.17, .060, .30), 0, .66), tallow=((.74, .67, .52), 0, .36), ash=((.23, .225, .225), 0, .86), linen=((.44, .39, .31), 0, .88), white=((.57, .55, .52), 0, .82), ochre=((.52, .31, .070), 0, .80), rust=((.33, .15, .070), .35, .82), moss=((.18, .23, .080), 0, .86), hide=((.20, .115, .065), 0, .74), tar=((.075, .058, .050), 0, .60), wax=((.56, .47, .33), 0, .40), frost=((.38, .55, .68), .15, .20), rime=((.52, .60, .66), 0, .44), ember=((.95, .30, .05), 0, .50), rubble=((.32, .30, .28), 0, .88), flesh=((.50, .17, .14), 0, .42), pearl=((.60, .57, .59), .35, .20), lead=((.27, .285, .32), .8, .52), amber=((.70, .36, .06), 0, .20), ink=((.035, .040, .075), 0, .60), pink=((.66, .33, .36), 0, .60), sand=((.52, .42, .28), 0, .84))
LOOK |= dict(flame=((1., .62, .20), 0, .5), soul=((.35, .95, .80), 0, .4), hex=((.62, .25, 1.), 0, .4), cinder=((1., .30, .05), 0, .5), rimefire=((.45, .80, 1.), 0, .4), gore=((.85, .05, .03), 0, .3))
GLOW = dict(flame=((1., .55, .16), 1.), soul=((.25, 1., .75), .9), hex=((.55, .18, 1.), .9), cinder=((1., .28, .04), 1.), rimefire=((.30, .72, 1.), .9), gore=((1., .05, .02), .8))


# ------------------------------------------------------------------------------------------------ shapes of our own, a metre or so big, +Y out of the body
def tube(P, R, n=10, cap=True, ridge=0, rings=0):
    """A round thing along a line of points, thick as R says; ridge: lengthwise edges; rings: swellings along it."""
    P = np.array(P, float); R = np.array(R, float); k = len(P); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; u = np.cross(T[0], [0, 0, 1]); u = u if np.linalg.norm(u) > .1 else np.cross(T[0], [1, 0, 0]); V, UV = [], []
    for i in range(k):
        u = u - (u @ T[i]) * T[i]; u /= np.linalg.norm(u); w = np.cross(T[i], u); a = np.arange(n + 1) / n * 2 * np.pi; r = R[i] * (1 + ridge * np.cos(a * (n // 2)) * .5) * (1 + rings * (.5 + .5 * math.cos(i * np.pi)) if rings else 1); V.append(P[i] + np.outer(np.cos(a) * r, u) + np.outer(np.sin(a) * r, w)); UV.append(np.column_stack([np.arange(n + 1) / n, np.full(n + 1, i / (k - 1))]))
    V, UV = np.concatenate(V), np.concatenate(UV); i, j = np.meshgrid(np.arange(k - 1), np.arange(n), indexing='ij'); a = (i * (n + 1) + j).ravel(); b = a + n + 1; F = np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])]); return V, UV, F
def slab(outline, t, bevel=.25):
    """A flat thing with a worn edge: an outline (x, y), thickest in the middle."""
    P = np.array(outline, float); n = len(P); c = P.mean(0); q = c + (P - c) * (1 - bevel); V = np.concatenate([np.column_stack([P, 0 * P[:, 0]]), np.column_stack([q, 0 * q[:, 0] + t / 2]), [[*c, t / 2]], np.column_stack([q, 0 * q[:, 0] - t / 2]), [[*c, -t / 2]]]); a = np.arange(n); b = (a + 1) % n; m, z1, k, z2 = n, 2 * n, 2 * n + 1, 3 * n + 1; F = np.concatenate([np.column_stack([a, b, b + m]), np.column_stack([a, b + m, a + m]), np.column_stack([a + m, b + m, 0 * a + z1]), np.column_stack([b, a, a + k]), np.column_stack([b, a + k, b + k]), np.column_stack([b + k, a + k, 0 * a + z2])]); lo, hi = V.min(0), V.max(0); UV = (V[:, :2] - lo[:2]) / (hi[:2] - lo[:2] + 1e-9) * [.48, 1]; UV[k:, 0] += .5; return V, UV, F
def many(L):
    V, U, F, o = [], [], [], 0
    for v, u, f in L: V.append(v); U.append(u); F.append(f + o); o += len(v)
    return np.concatenate(V), np.concatenate(U), np.concatenate(F)
def put(m, at=(0, 0, 0), rot=(0, 0, 0), size=1): return (m[0] * size) @ turn(rot).T + np.array(at, float), m[1], m[2]
def horn(bend=1.1, r=.13, n=14, tip=.012, twist=0, **k):
    t = np.linspace(0, 1, n); a = t * bend; P = np.column_stack([np.cumsum(np.r_[0, np.sin(a[1:])]) / (n - 1), np.cumsum(np.r_[0, np.cos(a[1:])]) / (n - 1), np.sin(t * 2.4) * twist]); return tube(P, r * (1 - t) ** .75 * (1 + .10 * np.cos(np.arange(n) * np.pi)) + tip, 9, ridge=.10)
def spike(r=.10, **k): return tube([[0, 0, 0], [0, .06, 0], [0, .12, 0], [0, 1, 0]], [r * 1.5, r * 1.5, r, .004], 6)
def blade(w=.16, hook=.25, t=.05, **k): return slab([(-w * .5, 0), (w * .5, 0), (w * .8, .30), (w * .55 + hook * .3, .65), (hook, 1), (hook * .3 - w * .4, .72), (-w * .55, .35)], t, .45)
def halo(n=48, r=.018, **k): a = np.linspace(0, 2 * np.pi, n + 1); return tube(np.column_stack([np.cos(a), np.sin(a), 0 * a]) * .5, np.full(n + 1, r) * (1 + .22 * np.cos(a * 12)), 7)
def rays(n=16, r=.5, l=.24, r0=.006, **k): return many([put(slab([(-.055, 0), (.055, 0), (.035, .6), (0, 1), (-.035, .6)], .05, .4), (math.cos(a) * r, math.sin(a) * r, 0), (0, 0, math.degrees(a) - 90), l * (1 if i % 2 else .62)) for i in range(n) for a in [i / n * 2 * math.pi]])
def plume(n=9, spread_=70, l=1, w=.11, **k): return many([put(slab([(-w * .15, 0), (w * .15, 0), (w * .5, .35), (w * .46, .75), (.0, 1), (-w * .46, .75), (-w * .5, .35)], .018, .55), (0, 0, .012 * (i % 2)), ((i % 3 - 1) * 5, 0, -spread_ / 2 + spread_ * i / (n - 1)), l * (1 - .28 * abs(i / (n - 1) * 2 - 1))) for i in range(n)])
def candles(n, r, seed): R = np.random.default_rng(seed); return [((math.cos(i * 2.4) * r * (i / n) ** .5 * .55, 0, math.sin(i * 2.4) * r * (i / n) ** .5 * .55), (R.uniform(-6, 6), 0, R.uniform(-6, 6)), R.uniform(.40, 1)) for i in range(n)]
def candle(n=5, r=.5, seed=1, **k): return many([put(tube([[0, 0, 0], [0, .1, 0], [0, h * .5, 0], [0, h * .85, 0], [0, h, 0], [0, h * .97, 0], [0, h + .05, 0]], [.150, .110, .088, .094, .100, .012, .006], 9), p, q) for p, q, h in candles(n, r, seed)])
def flames(n=5, r=.5, seed=1, **k): return many([put(tube([[0, h + y, 0] for y in (.02, .05, .10, .17, .27)], [.008, .038, .044, .026, .002], 7), p, q) for p, q, h in candles(n, r, seed)])
def chain(n=9, sag=.25, r=.030, **k):
    a = np.linspace(0, 2 * np.pi, 11); L = []
    for i in range(n): t = i / (n - 1); L.append(put(tube(np.column_stack([np.cos(a) * .072, np.sin(a) * .115 / 1, 0 * a]) * 9 / n, np.full(11, r * .62 * 9 / n), 5), (t - .5, -sag * 4 * t * (1 - t), 0), (0 if i % 2 else 90, 0, 90 + math.degrees(math.atan(-sag * 4 * (1 - 2 * t))))))
    return many(L)
def orb(**k): t = np.linspace(-1, 1, 11) * np.pi / 2; return tube(np.column_stack([0 * t, np.sin(t) * .5, 0 * t]), np.cos(t) * .5 + 1e-4, 14)
def disc(n=28, **k): return put(slab([(math.cos(i / n * 2 * math.pi) * .5, math.sin(i / n * 2 * math.pi) * .5) for i in range(n)], .10, .22), rot=(90, 0, 0))
def crown(n=9, h=.42, lean=10, **k): a = np.linspace(0, 2 * np.pi, 41); band = tube(np.column_stack([np.cos(a), 0 * a, np.sin(a)]) * .5, np.full(41, .045), 6); return many([band] + [put(slab([(-.085, 0), (.085, 0), (.055, .35), (.0, 1), (-.055, .35)], .05, .4), (math.sin(q) * .5, 0, math.cos(q) * .5), (lean, math.degrees(q), 0), h * (1.45 if i % 3 == 0 else 1)) for i in range(n) for q in [i / n * 2 * math.pi]])
def fin(**k): return slab([(-.32, 0), (.30, 0), (.36, .30), (.22, .62), (.46, 1), (.02, .80), (-.10, .46)], .05, .35)
SHAPES = dict(flames=flames, horn=horn, spike=spike, blade=blade, halo=halo, rays=rays, plume=plume, candle=candle, chain=chain, orb=orb, disc=disc, crown=crown, fin=fin)


def aim(d):
    """Turns +Y towards d, and +Z as near to the front as that allows."""
    y = d / np.linalg.norm(d); z = np.array([0, 0, 1.]) - y[2] * y; z = z if np.linalg.norm(z) > .2 else np.array([0, 1., 0]) - y[1] * y; z /= np.linalg.norm(z); return np.column_stack([np.cross(y, z), y, z])
def hit(o, d, host):
    """How far from the joint a line leaves the piece for good."""
    far = 0
    for p in host:
        a, b, c = (p['V'][p['F'][:, i]] for i in range(3)); e1, e2 = b - a, c - a; h = np.cross(d, e2); k = (e1 * h).sum(1); ok = np.abs(k) > 1e-12; f = np.where(ok, 1 / np.where(ok, k, 1), 0); w = o - a; u = f * (w * h).sum(1); q = np.cross(w, e1); v = f * (q @ d); t = f * (e2 * q).sum(1); t = t[ok & (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001) & (t > 0) & (t < .7)]; far = max(far, t.max() if len(t) else 0)
    return far


def normals(V, F, hard=.45):
    """Smooth where it is round, sharp where it turns: corners sharper than that get vertices of their own."""
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; key = np.unique(np.round(V * 2e4).astype(int), axis=0, return_inverse=True)[1].reshape(-1); f = np.arange(len(F)).repeat(3); k = key[F.ravel()]; o = np.argsort(k, kind='stable'); out = np.zeros((len(F) * 3, 3)); a = 0; ks = k[o]
    while a < len(o):
        b = np.searchsorted(ks, ks[a], 'right'); g = o[a:b]; m = n[f[g]]; w = (m @ m.T) > hard; out[g] = w @ m; a = b
    return out / (np.linalg.norm(out, axis=1, keepdims=True) + 1e-12)
def shape(name, **k): V, U, F = SHAPES[name](**k); A = V[F[:, 1]] - V[F[:, 0]]; ok = np.linalg.norm(np.cross(A, V[F[:, 2]] - V[F[:, 0]]), axis=1) > 1e-9; F = F[ok]; N = normals(V, F); K = np.column_stack([F.ravel(), np.round(N * 400).astype(int)]); _, i, q = np.unique(K, axis=0, return_index=True, return_inverse=True); return V[F.ravel()][i], N[i], U[F.ravel()][i], np.asarray(q).reshape(-1, 3)


# ------------------------------------------------------------------------------------------------ taking pieces
def rest(m): n = m['names']; return {b: m['jp'][i] for i, b in enumerate(n)}
def onto(m, A, sA):
    """Where every vertex of a suit goes when it is hung on another body: what outfit.js does when a hero puts it on."""
    B = rest(m); s = B['neck'][1] / 1.5; k = sA / s; nx = {**{a + q: b + q for q in 'LR' for a, b in (('arm', 'fore'), ('fore', 'hand'), ('hand', 'fing'), ('fing', 'tip'), ('thigh', 'shin'), ('shin', 'foot'))}, **{f'sk{i}{a}': f'sk{i}{b}' for i in range(8) for a, b in ('ab', 'bc')}}; bn = m['names']; Rs, Ts = [], []
    for b in bn:
        x, n = nx.get(b), b
        if b[:3] == 'tip': x, n = b, 'fing' + b[-1]
        elif b[:2] == 'sk' and b[-1] == 'c': x, n = b, b[:-1] + 'b'
        R = np.eye(3)
        if x:
            u, v = B[x] - B[n], A[x] - A[n]; u /= np.linalg.norm(u) + 1e-12; v /= np.linalg.norm(v) + 1e-12; c = np.cross(u, v); d = u @ v
            if d > -.999: K = np.array([[0, -c[2], c[1]], [c[2], 0, -c[0]], [-c[1], c[0], 0]]); R = np.eye(3) + K + K @ K / (1 + d)
        Rs.append(R); Ts.append(A[b] - R @ B[b] * k)
    R, T = np.array(Rs), np.array(Ts); W = m['W'] / (m['W'].sum(1, keepdims=True) + 1e-12); M = (R[m['J']] * W[..., None, None]).sum(1); t = (T[m['J']] * W[..., None]).sum(1); return np.einsum('nij,nj->ni', M, m['V']) * k + t, np.einsum('nij,nj->ni', M, m['N'])


KINDS = ('metal', 'trim', 'pale', 'leather', 'cloth')
def stuffs(B, O):
    """What each spot looks like it is made of: five shares."""
    mx, mn = B.max(-1), B.min(-1); l = B @ LUM; sat = (mx - mn) / (mx + 1e-3); warm = step(B[..., 0] - B[..., 2], .03, .14) * step(sat, .28, .52); red = step(B[..., 0] - np.maximum(B[..., 1], B[..., 2]) * 1.5, 0, .06); M = step(O[..., 2], .30, .62)
    trim = warm * (1 - red) * step(l, .22, .38) * (.30 + .70 * M); metal = M * (1 - trim); r = 1 - np.clip(trim + metal, 0, 1); pale = step(l, .36, .56) * r; hide = warm * (1 - red) * step(.44 - l, 0, .10) * (r - pale) * .9; return np.stack([metal, trim, pale, hide, np.clip(r - pale - hide, 0, 1)], -1)
def regions(g, B, O, rounds=170):
    """The same, agreed on by neighbours over the skin of the piece, so a reflection painted on a breastplate does not turn into gold."""
    V, F, UV = g['V'], g['F'], g['UV']; n = B.shape[0]; at = lambda X: np.stack([nd.map_coordinates(nd.gaussian_filter(X[..., c], 2.), [UV[:, 1] * n - .5, UV[:, 0] * n - .5], order=1, mode='nearest') for c in range(X.shape[-1])], -1); b = at(B); q = at(stuffs(B, O).astype(np.float32)) + .02; q /= q.sum(1, keepdims=True)
    w = np.unique(np.round(V * 1e4).astype(int), axis=0, return_inverse=True)[1].reshape(-1); k = w.max() + 1; e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); d = np.exp(-np.abs(np.log(b[e[:, 0]] + .06) - np.log(b[e[:, 1]] + .06)).sum(1) * .9); A = coo_matrix((np.r_[d, d], (np.r_[w[e[:, 0]], w[e[:, 1]]], np.r_[w[e[:, 1]], w[e[:, 0]]])), shape=(k, k)).tocsr(); D = np.asarray(A.sum(1)).ravel() + 1e-6; c = np.bincount(w, minlength=k)[:, None]; q0 = np.stack([np.bincount(w, q[:, i], k) for i in range(5)], 1) / np.maximum(c, 1); x = q0.copy()
    for _ in range(rounds): x = .12 * q0 + .88 * (A @ x) / D[:, None]; x = x ** 1.12; x /= x.sum(1, keepdims=True) + 1e-9
    return x[w]


def big_enough(a, n):
    """Only marks that somebody drew: ornament and hems, not speckles."""
    L, k = nd.label(nd.binary_closing(a > .45, iterations=2)); z = np.bincount(L.ravel(), minlength=k + 1); z[0] = 0; return a * inside((z[L] >= n).astype(np.float32), np.ones(a.shape, bool), .7)
def dyes(B, O, m, Q, d):
    """New stuffs for old. The drawing (folds, rivets, ornament) stays; the painter's big patches of light do not."""
    here = stuffs(B, O); l = B @ LUM; W = np.maximum(Q, 1e-3) ** 2.2 * (here + .40); fine = here[..., 1] - inside(here[..., 1], m, 9.); fp = here[..., 2] - inside(here[..., 2], m, 9.); W[..., 1] = np.maximum(W[..., 1], big_enough(step(np.maximum(fine, fp * (Q[..., 2] < .5)), .16, .36), 130) * .92); stray = here[..., 2] * step(.45 - Q[..., 2], 0, .2); W[..., 2] *= 1 - .97 * step(.45 - Q[..., 2], 0, .2); W /= W.sum(-1, keepdims=True); W = np.stack([inside(W[..., i], m, .8) for i in range(5)], -1); W /= W.sum(-1, keepdims=True) + 1e-6
    ll = np.log(l + .03); b0, b1, b2 = (inside(ll, m, q) for q in (1.6, 5., 22.)); x = (ll - b0) * 1.35 + (b0 - b1) * 1.0 + (b1 - b2) * .36 + b2 * .14; flat = np.exp(np.clip(x - np.median(x[m]), -1.6, 1.2)); flat = flat * (1 - stray) + np.minimum(flat, 1.15) * stray; O = O.copy(); out = np.zeros_like(B)
    for i, k in enumerate(KINDS):
        w = W[..., i:i + 1]; v = d.get(k)
        if v is None: out += B * w; continue
        c, mt, ro = LOOK[v] if isinstance(v, str) else (*v, None, None)[:3]; c = np.array(c); hi = np.clip(flat - 1.25, 0, 1.2)[..., None]; out += np.clip(c * flat[..., None] ** .85 + hi * (.05 + .30 * c), 0, 1) * w
        if mt is not None: O[..., 2] += (mt - O[..., 2]) * w[..., 0]; O[..., 1] += (np.clip(ro - (flat - 1) * .10, .08, .95) - O[..., 1]) * w[..., 0]
    return out, O


def pack(parts):
    """One sheet for everything: each island of paint keeps its turn, so its relief stays true, and is laid close to the next."""
    import xatlas
    at = xatlas.Atlas()
    for p in parts: at.add_uv_mesh((p['UV'] * p['den']).astype(np.float32), p['F'].astype(np.uint32))
    po = xatlas.PackOptions(); po.rotate_charts = po.rotate_charts_to_axis = False; po.padding = 3; po.bilinear = True; po.texels_per_unit = 0; po.resolution = S; at.generate(pack_options=po)
    if at.atlas_count > 1 or max(at.width, at.height) > S * 1.02:
        lo, hi = 50., 4000.
        for _ in range(9):
            mid = (lo * hi) ** .5; a2 = xatlas.Atlas(); [a2.add_uv_mesh((p['UV'] * p['den']).astype(np.float32), p['F'].astype(np.uint32)) for p in parts]; po.texels_per_unit = mid; a2.generate(pack_options=po)
            if a2.atlas_count == 1 and max(a2.width, a2.height) <= S: lo, at = mid, a2
            else: hi = mid
    for i, p in enumerate(parts):
        vm, f, uv = at.get_mesh(i); vm = vm.astype(int); p['new'] = dict(vm=vm, F=f.astype(int), uv=np.asarray(uv, float) * [at.width / S, at.height / S])
    return at


def make(name, r):
    cls = name.split('_')[0] if not name.startswith(('death_knight', 'arcane_sorcerer', 'carrion_witch', 'slime_lord', 'boomerang_knight', 'dragon_knight', 'totem_master')) else '_'.join(name.split('_')[:2]); wear = {s: r['wear'].get(s, r['wear'].get('all')) for s in SLOTS}; first = lambda v: v if isinstance(v, str) else v[0]; cache = {}; get = lambda f: cache.setdefault(f, I.load(os.path.join(ROOT, 'assets', 'models', f + '.glb'))); base = get(r.get('body') or first(wear['chest'])); at = rest(base); s = at['neck'][1] / 1.5; bn = list(I.PLAN); parts = []
    for slot in SLOTS:
        v = wear[slot]
        for f, side in ([(v, 0)] if isinstance(v, str) else [(v[0], 1), (v[1], -1)]):
            m = get(f); key = f + '~'; V, N = cache.setdefault(key, None) or cache.__setitem__(key, onto(m, at, s)) or cache[key]; ex = next(z['extras'] for z in m['G'].g['nodes'] if 'extras' in z); a, n = ex['cuts'][slot]; F = m['F'][a // 3:(a + n) // 3]
            if side: F = F[(V[F][:, :, 0].mean(1) * side) > 0]
            W = np.zeros((len(V), len(bn))); ix = np.array([bn.index(b) for b in m['names']]); np.add.at(W, (np.arange(len(V))[:, None], ix[m['J']]), m['W']); g = r.get('grow', {}).get(slot, 1)
            if g != 1:                                                       # bigger round its own bone, fading out where the next piece begins
                V = V.copy(); b = AT[slot]; L = [b] if b in at else [b + 'L', b + 'R']; o = V.copy()
                for q in L:
                    k = W[:, [bn.index(x) for x in ([q] if b in at and b != 'arm' else [q, *(['clav' + q[-1]] if b == 'arm' else [])])]].sum(1) if b != 'arm' else (o[:, 0] * (1 if q[-1] == 'L' else -1) > 0) * np.clip(1 - W[:, [bn.index(x + q[-1]) for x in ('hand', 'fing', 'tip')]].sum(1), 0, 1); V += k[:, None] * (o - at[q]) * (np.array(g, float) - 1)
            parts.append(dict(slot=slot, src=f, V=V, N=N, UV=m['UV'] % 1.0000001, F=F, W=W, den=1., kind=0, sheet=f))
    sheets = {f: tuple(np.asarray(a) for a in paper(get(f), S)) for f in dict.fromkeys(p['src'] for p in parts)}
    for a in [y for x in r.get('add', ()) for y in ([x, (x[0], 'flames', *x[2:7], 'flame', *x[8:])] if x[1] == 'candle' and not (len(x) > 8 and x[8].get('dead')) else [x])]:
        slot, thing, bone, way, lift, trn, size, look, more = (*a, None, None)[:9]; more = dict(more or {}); up = more.pop('up', 0); free = more.pop('free', 0); off = np.array(more.pop('off', (0, 0, 0)), float); host = [p for p in parts if p['slot'] == slot and p.get('host', 1)]
        for q in ('LR' if bone.endswith('*') else ' '):
            b = bone.replace('*', q); sg = -1 if q == 'R' else 1
            if thing in SHAPES: V, N, UV, F = shape(thing, **more); sh = ('plain', look or 'iron'); den = .10
            else:
                m = get(thing); V, N, UV, F = m['V'], m['N'], m['UV'] % 1.0000001, m['F']; ex = next((z['extras'] for z in m['G'].g['nodes'] if 'extras' in z), {}); L = ex.get('lods'); F = F[:L[0][1] // 3] if L else F; sh = (thing, look); den = more.get('den', .22)
                if 'part' in more: y = (V[:, 1] - V[:, 1].min()) / np.ptp(V[:, 1]); f0, f1 = more['part']; X = [V, N, UV]; F = I.clip(X, F, y - f0); y = (X[0][:, 1] - V[:, 1].min()) / np.ptp(V[:, 1]); F = I.clip(X, F, f1 - y); V, N, UV = X
                if more.get('tris'): F = fewer(V, F, more['tris'], .02)
                u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, N, UV, F = V[u], N[u], UV[u], mp[F]
                V = V - (V.min(0) + V.max(0)) / 2 * [1, 0, 1] - [0, 0 if more.get('mid') else V[:, 1].min(), 0]; V = V - ([0, (V[:, 1].min() + V[:, 1].max()) / 2, 0] if more.get('mid') else 0)
            z = np.array(more.get('stretch', (1, 1, 1)), float); V = V * z; N = N / z; V = V * (size * s / np.ptp(candle(**more)[0] if thing == 'flames' else V, 0).max()); R = turn(trn); V = V @ R.T; N = N @ R.T; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
            mir = np.array([sg, 1, 1.]); d = np.array(way, float) * mir; o = at[b] + off * mir * s
            if sg < 0: V, N, F = V * [-1, 1, 1], N * [-1, 1, 1], F[:, ::-1]
            if free: V = V + o + d * s + [0, lift * s, 0]
            else:
                d /= np.linalg.norm(d); t = hit(o, d, host)
                if not up: Q_ = aim(d); V, N = V @ Q_.T, N @ Q_.T
                V = V + o + d * (t + lift * s)
            W = np.zeros((len(V), len(bn))); W[:, bn.index(b)] = 1; parts.append(dict(slot=slot, src=thing, V=V, N=N, UV=UV, F=F, W=W, den=den * max(.25, size) / .30, kind=1 if thing in SHAPES else 0, sheet=sh, host=0))
            if sh not in sheets:
                if sh[0] == 'plain': c, mt, ro = LOOK[sh[1]]; one = lambda v: np.broadcast_to(np.array(v, np.float32), (16, 16, 3)).copy(); sheets[sh] = (one(c), one((1, ro, mt)), one((.5, .5, 1)))
                else:
                    B, O, H = (np.asarray(x) for x in paper(get(thing), 512))
                    if look: c, mt, ro = LOOK[look]; l = B @ LUM; t = np.clip(l / (np.median(l[l > .02]) + 1e-3), 0, 2.6) ** .8; B = np.clip(np.array(c) * t[..., None], 0, 1); O = O.copy(); O[..., 2] = mt; O[..., 1] = np.clip(ro + (O[..., 1] - .5) * .3, .08, .95)
                    sheets[sh] = (B, O, H)
    # islands shared by two pieces of the same suit are laid down once
    groups = {}
    for i, p in enumerate(parts): groups.setdefault((p['src'], id(p['V'])) if p['src'] in cache and p['slot'] not in r.get('grow', {}) and p['kind'] == 0 and isinstance(p['sheet'], str) else ('own', i), []).append(p)
    G = []
    for L in groups.values(): q = L[0]; F = np.concatenate([p['F'] for p in L]); u = np.unique(F); mp = np.full(len(q['V']), -1); mp[u] = np.arange(len(u)); G.append(dict(V=q['V'][u], N=q['N'][u], UV=q['UV'][u], W=q['W'][u], F=mp[F], den=q['den'], kind=q['kind'], sheet=q['sheet'], slots=np.concatenate([np.full(len(p['F']), SLOTS.index(p['slot'])) for p in L])))
    ks = list(sheets); at_ = pack(G); V, N, UV, W, F, SL, KD, OU, SH, o = [], [], [], [], [], [], [], [], [], 0
    for g in G: x = g['new']; vm = x['vm']; V.append(g['V'][vm]); N.append(g['N'][vm]); W.append(g['W'][vm]); UV.append(x['uv']); OU.append(g['UV'][vm]); F.append(x['F'] + o); SL.append(g['slots']); KD.append(np.full(len(vm), float(g['kind']))); SH.append(np.full(len(vm), float(ks.index(g['sheet'])))); o += len(vm)
    V, N, UV, W, F, SL, KD, OU, SH = map(np.concatenate, (V, N, UV, W, F, SL, KD, OU, SH)); A, m = raster(UV, F, np.column_stack([OU, SH]).astype(float), S); out = [np.zeros((S, S, 3), np.float32) for _ in range(3)]; which = np.round(A[..., 2]).astype(int); mine = np.zeros((S, S), bool)
    for i, k in enumerate(ks):
        a = m & (which == i); u, v = A[a][:, 0], A[a][:, 1]; n = sheets[k][0].shape[0]; plain = isinstance(k, tuple); mine |= a & plain
        sharp = 1 if n < 64 else max(1., n / S)
        for O_, X in zip(out, sheets[k]): O_[a] = np.column_stack([nd.map_coordinates(X[..., c], [v * n - .5, u * n - .5], order=1, mode='nearest') for c in range(3)])
    out[2][~m] = (.5, .5, 1); B, O, H = out
    if 'dye' in r:                                                            # each suit by its own light and shade, so that three of them come out as one
        for i, k in enumerate(ks):
            if not isinstance(k, str): continue
            a = m & (which == i); q = np.zeros((len(V), 5)); o = 0
            for g in G:
                if g['sheet'] == k and g['kind'] == 0: q[o:o + len(g['new']['vm'])] = regions(g, *sheets[k][:2])[g['new']['vm']]
                o += len(g['new']['vm'])
            Q = raster(UV, F, q, S)[0]; B2, O2 = dyes(B, O, a, Q, r.get('dye_of', {}).get(k, r['dye'])); B[a], O[a] = B2[a], O2[a]
    lit = [(which == i, GLOW[k[1]][0], GLOW[k[1]][1]) for i, k in enumerate(ks) if isinstance(k, tuple) and k[1] in GLOW]
    T, ao = finish(V, N, UV, F, W, KD, bn, at, s, (B, O, H), r, lit)
    cuts, low, L, o = {}, {}, [], 0
    for i, sl in enumerate(SLOTS): f = F[SL == i]; cuts[sl] = [o, 3 * len(f)]; o += 3 * len(f); L.append(f)
    allin = o
    for i, sl in enumerate(SLOTS): q = I.thin(V, L[i], len(L[i]) * .13, .03); low[sl] = [o, 3 * len(q)]; o += 3 * len(q); L.append(q)
    F = np.concatenate(L); pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}; ex = next(z['extras'] for z in base['G'].g['nodes'] if 'extras' in z)
    I.write(name, V, N, UV, F, W, bn, at, T, points=pts, height=ex['height'], parents=I.PLANTREE, ao=ao, regions_of={b: 'arm' + b[-1] for b in I.FINGERS}, cloth=ex.get('cloth', .1), neck=ex['neck'], cls=cls, cuts=cuts, whole=[0, allin], wholeLow=[allin, o - allin], cutsLow=low, kind='armourer'); f = os.path.join(FG.OUT, name + '.glb'); return f'{name}: {allin // 3} triangles, {os.path.getsize(f) // 1024} KB, sheet {at_.width}x{at_.height}'


def finish(V, N, UV, F, W, kind, bn, at, s, sheets, r, lit):
    """One hand over all of it: shadow in the folds, bare metal on the edges, the grain of iron, hide and cloth, dirt from the road up, and somebody's blood."""
    B, O, H = sheets; ao = I.ambient(V, N, F, s); A, m = raster(UV, F, np.column_stack([V, N, ao]).astype(float), S); idx = np.where(m); P, Nl, AO = A[..., :3], A[..., 3:6], A[..., 6]; Nl = Nl / (np.linalg.norm(Nl, axis=-1, keepdims=True) + 1e-9); p, nl = P[idx], Nl[idx]; put_ = lambda v: (lambda z: (z.__setitem__(idx, v), z)[1])(np.zeros((S, S) + v.shape[1:], np.float32)); g_ = lambda k, d: r.get(k, d); fill = lambda a: spread(a, m)
    noise = lambda f, seed=0, o=3, st=(1, 1, 1): put_(MO.noise_points(np.ascontiguousarray(p / s * np.array(st, float)), 0, float(f), float(seed), o).astype(np.float32)); bend, px = MO.bends(P, Nl, m); k1, k2 = (inside(np.clip(bend, -400, 400), m, q) * px * q * 2.2 for q in (1.4, 4.)); crease = np.clip(step(-k1, .10, .55) * .7 + step(-k2, .10, .6), 0, 1.2); edge = np.clip(step(k1, .14, .60) * .6 + step(k2, .14, .65) * .7, 0, 1.)
    Mt = np.clip(O[..., 2], 0, 1); metal = step(Mt, .3, .6); l = B @ LUM; pale = step(l, .42, .62) * (1 - metal); tri = np.abs(nl) ** 5; tri /= tri.sum(1, keepdims=True) + 1e-9; sc = 1 / (.26 * s); lay = lambda n: put_(sum(MO.look_up(MO.tile(n), u * sc + i * .37, v * sc) * tri[:, i:i + 1] for i, (u, v) in enumerate(((p[:, 2], -p[:, 1]), (p[:, 0], p[:, 2]), (p[:, 0], -p[:, 1]))))[:, 0].astype(np.float32)); G = lay('leather') * (1 - metal) * (1 - pale) * .9 + lay('steel') * metal * .7 + lay('bone') * pale * .8
    fl = fill(np.log(l + .04)); g = lambda a, q: nd.gaussian_filter(a, q); h = np.clip(sum(w * (g(fl, q) - g(fl, q * 4)) / (g(np.abs(fl - g(fl, q * 4)), q * 6) + .06) for q, w in ((.8, .22), (2., .34))), -2, 2)
    L = np.exp(h * .10 + G * .10 + noise(14, 7) * .05 - crease * .75 - (1 - AO) * .75); c = np.clip(B * L[..., None], 0, 1); R = np.clip(O[..., 1], .08, .96) + G * .035 + crease * .16 - edge * .06 + noise(24, 8) * .06; M = Mt * .96
    e = np.zeros((S, S, 3), np.float32); hgt = h * .30 + G * .30 - crease * .3
    wr = g_('scuff', .5); bare = np.clip(edge * (.55 + 1.3 * noise(34, 5, 2)) * 1.6 * wr, 0, 1) * (1 - pale * .8); sc_ = step(np.abs(noise(9, 71, 2, (1, .25, 1)) + noise(60, 72, 2, (.15, 1, .15)) * .5), .035, .0) * step(noise(6, 73, 2), .05, .3) * metal * wr; bare = np.maximum(bare, sc_ * .7); hard = np.maximum(metal, step(.42 - O[..., 1], 0, .12)); rub = np.where((hard > .5)[..., None], np.clip(c * 1.35 + np.array([.16, .155, .15]), 0, .95), np.clip(c * 1.30 + .05, 0, .95)); c = c * (1 - bare[..., None] * .8) + rub * bare[..., None] * .8; R -= bare * hard * .10; M = np.maximum(M, bare * hard * .85)
    ru = g_('rust', .15)
    if ru: k = step(noise(11, 9) * 1.2 + noise(34, 10) * .8 + crease * .55 + ru - .75, .0, .45) * metal * (1 - step(B[..., 0] - B[..., 2], .05, .14)); c = c * (1 - .75 * k[..., None]) + np.array([.22, .105, .050]) * (.75 + .3 * np.clip(G, -1, 1.5))[..., None] * .75 * k[..., None]; M *= 1 - .8 * k; R += (.84 - R) * k * .8; hgt += k * noise(90, 11, 2) * 1.2
    mu = g_('mud', .4); y = P[..., 1] / s; k = np.clip(step(.52 - y + noise(7, 21) * .35 + crease * .10, 0, .55) * mu + crease * .35 * mu, 0, .9); c = c * (1 - k[..., None] * .7) + np.array([.105, .080, .058]) * (.8 + .25 * np.clip(G, -1, 1))[..., None] * k[..., None] * .7; R += (.88 - R) * k * .7; M *= 1 - k * .7
    for n, col, ro, sd in (('frost', (.62, .80, .94), .34, 41), ('moss', (.18, .24, .085), .88, 45), ('wax', (.70, .58, .40), .34, 49)):
        t = g_(n, 0)
        if t: up = Nl[..., 1] * .8 + crease * .35 + noise(6, sd) * .9 + noise(20, sd + 1) * .7; q = np.quantile(up[m], 1 - t * .8); k = step(up, q, q + .16); c = c * (1 - k[..., None] * .92) + np.array(col) * (.66 + .34 * AO + .10 * np.clip(G, -1, 1) + .25 * noise(60, sd + 2, 2))[..., None] * k[..., None] * .92; R += (ro - R) * k; M *= 1 - k * .95; hgt = hgt * (1 - k * .5) + k * (.9 + noise(70, sd + 3, 2) * 1.6)
    bl = g_('blood', .2)
    if bl:
        ha = W[:, [bn.index(b) for b in bn if b[:4] in ('hand', 'fing', 'tipL', 'tipR', 'fore')]].sum(1); HA = raster(UV, F, ha[:, None].astype(float), S)[0][..., 0]; wh = HA * .55 + step(.45 * s - P[..., 1], 0, .4 * s) * .35 + step(Nl[..., 2], -.1, .7) * .14; nb = lambda *q: noise(*q) * 2.2; runs = step(nb(30, 15, 2, (1, .09, 1)) + nb(85, 16, 2, (1, .15, 1)) * .4 + wh * 1.4 + bl - 1.72, 0, .22); fleck = step(nb(80, 18, 2) + nb(12, 19) * .6 + wh * .9 + bl - 1.62, 0, .10); b = np.clip(np.maximum(runs, fleck * .9), 0, 1); c = c * (1 - b[..., None] * .82) + np.array([.17, .012, .009]) * b[..., None] * .82; M *= 1 - .9 * b; R += (.40 - R) * b * .8
    for a, col, k in lit: q = inside((a & m).astype(np.float32), m, .7) * (.55 + .9 * step(l, .05, .5)); e += q[..., None] * np.array(col) * k
    c = fill(np.clip(c, 0, 1)); c = np.clip(c + (c - np.dstack([g(c[..., i], 1.1) for i in range(3)])) * .55, 0, 1); hgt = nd.gaussian_filter(fill(hgt.astype(np.float32)), .5); gx, gy = np.gradient(hgt, axis=1), np.gradient(hgt, axis=0); b0 = H * 2 - 1; n = np.dstack([b0[..., 0] * 1.25 - gx * .26, b0[..., 1] * 1.25 + gy * .26, np.ones(m.shape)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); n = np.where(m[..., None], n, [0, 0, 1])
    im = lambda a, z: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((z, z), Image.LANCZOS if z >= S else Image.BOX); T = dict(base=(im(c, S), 86), orm=(im(fill(np.dstack([np.clip(.30 + .70 * AO, 0, 1), np.clip(R, .10, .97), np.clip(M, 0, 1)])), S // 2), 80), normal=(im(fill(n * .5 + .5), S), 82))
    if e.max() > .08: T['emissive'] = (im(fill(np.clip(e, 0, 1)), S // 2), 86)
    return T, ao


def job(n): import suitbook; return make(n, suitbook.SUITS[n])


if __name__ == '__main__':
    import suitbook; a = sys.argv[1:]; J = 2
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; FG.OUT, J = (os.path.abspath(v), J) if k == '--out' else (FG.OUT, int(v))
    L = [n for w in a for n in ([k for k in suitbook.SUITS if k.startswith(w[1:])] if w[0] == '@' else [w])] or list(suitbook.SUITS)
    if len(L) == 1: print(job(L[0]))
    else:
        from concurrent.futures import ProcessPoolExecutor, as_completed; import multiprocessing as mp
        with ProcessPoolExecutor(J, mp_context=mp.get_context('fork')) as ex:
            Q = {ex.submit(job, n): n for n in L}
            for q in as_completed(Q): print(q.result() if not q.exception() else ('BROKE', Q[q], repr(q.exception())[:300]), flush=True)
