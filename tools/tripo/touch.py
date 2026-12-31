"""Paint laid on by hand over the Studio's own, before the sheet is finished: `touch` in bodies.py is a list of strokes, each with a place and with what is done there. Places are in metres of the baked body after `turn` (tools/tripo/chart.py raw=1), as every other place in the book.
  WHERE (all of them together)   box ((x0, x1), (y0, y1), (z0, z1)) · ball (x, y, z, r) or a list of them, both=1: in the mirror too · bones 'head thigh': what these hold · own n or [n, m]: the n-th thing (0: the body itself) · up (lo, hi): what looks up · lum (lo, hi): how light the Studio had it, (hi, lo): how dark
                                 like ((r, g, b), tol): this colour of the Studio's · noise (frequency, lo, hi): patches · fold (lo, hi): in the creases · rim (lo, hi): on the edges · soft: metres over which a box or ball ends (.03) · amt: how much of it all (1)
  WHAT                           light x: times · lift x: plus · sat x · tint (r, g, b): this hue at its own lightness · to (r, g, b): this colour, the drawing stays · rough, metal: to this · glow (r, g, b, strength) · flat x: relief taken away · wet x
  eyes [(x, y, z, r), ...]       a dark socket, a small light in it: col (r, g, b), k strength, socket (how dark, 0..1)"""
import numpy as np
LUM = np.array([.2126, .7152, .0722])
def step(a, b, x): t = np.clip((x - a) / (b - a if b != a else 1e-9), 0, 1); return t * t * (3 - 2 * t)


def touched(L, g):
    """g: what the painter has in hand: c R M e hgt keep (how much of the baked relief stays) P N B m AO noise crease edge, and bw(names): the share of these bones, own: whose it is."""
    c, R, M, e, hgt, keep, P, N, B, m = (g[k] for k in ('c', 'R', 'M', 'e', 'hgt', 'keep', 'P', 'N', 'B', 'm')); l0 = B @ LUM
    ball = lambda q, s, mid, both: step(q[3] + s, max(0, q[3] - s), np.sqrt(((np.abs(P[..., 0] - mid) - abs(q[0] - mid)) if both else (P[..., 0] - q[0])) ** 2 + (P[..., 1] - q[1]) ** 2 + (P[..., 2] - q[2]) ** 2))
    for t in L:
        s, mid = t.get('soft', .03), t.get('mid', 0.); k = m.astype(np.float32) * t.get('amt', 1.)
        if 'eyes' in t:
            for q in t['eyes']:
                d = np.sqrt(((np.abs(P[..., 0] - mid) - abs(q[0] - mid)) if t.get('both') else (P[..., 0] - q[0])) ** 2 + (P[..., 1] - q[1]) ** 2 + (P[..., 2] - q[2]) ** 2) / q[3]; a = step(t.get('wide', 2.6), 1.25, d) * t.get('socket', .85) * k; i = step(1.12, .70, d) * k; col = np.array(t.get('col', (1., .55, .2)), float); hot = step(.75, 0, d)
                c = c * (1 - a[..., None] * (1 - .16 * np.array([1.1, 1., .95]))); c = c * (1 - i[..., None]) + (col * .55 + .30 * hot[..., None]) * i[..., None]; e = e * (1 - i[..., None]) + i[..., None] * col * t.get('k', 1.1) * (.55 + .6 * hot[..., None]); R = R + (.22 - R) * i + (.55 - R) * a * (1 - i); M = M * (1 - a); keep = keep * (1 - .8 * i); hgt = hgt * (1 - i)
            continue
        if 'box' in t:
            for i, (a, b) in enumerate(t['box']): x = np.abs(P[..., 0] - mid) if t.get('both') and i == 0 else P[..., i]; k = k * step(a - s, a + s, x) * step(b + s, b - s, x)
        if 'ball' in t: q = t['ball'] if isinstance(t['ball'], list) else [t['ball']]; k = k * np.max([ball(x, t.get('soft', x[3] * .35), mid, t.get('both')) for x in q], 0)
        if 'bones' in t: k = k * step(.25, .75, g['bw'](t['bones'].split()))
        if 'own' in t: k = k * np.isin(np.round(g['own']), t['own'])
        if 'up' in t: k = k * step(*t['up'], N[..., 1])
        if 'lum' in t: k = k * step(*t['lum'], l0)
        if 'like' in t: q = np.array(t['like'][0], float); d = np.linalg.norm(B / (np.linalg.norm(B, axis=-1, keepdims=True) + .02) - q / np.linalg.norm(q), axis=-1); k = k * step(t['like'][1], t['like'][1] * .5, d)
        if 'noise' in t: n = t['noise']; k = k * step(n[1], n[2], g['noise'](n[0], n[3] if len(n) > 3 else 77))
        if 'fold' in t: k = k * step(*t['fold'], g['crease'])
        if 'rim' in t: k = k * step(*t['rim'], g['edge'])
        k3 = k[..., None]; l = (c @ LUM)[..., None]
        if 'sat' in t: c = c * (1 - k3) + np.clip(l + (c - l) * t['sat'], 0, 1) * k3
        if 'tint' in t: q = np.array(t['tint'], float); c = c * (1 - k3) + np.clip(q / (q @ LUM) * l, 0, 1) * k3
        if 'to' in t: q = np.array(t['to'], float); w = max(float(l[..., 0][k > .5].mean()) if (k > .5).any() else .1, .01); c = c * (1 - k3) + np.clip(q * np.clip(.35 + .65 * l / w, .3, 1.9), 0, 1) * k3
        if 'light' in t: c = np.clip(c * (1 + (t['light'] - 1) * k3), 0, 1)
        if 'lift' in t: c = np.clip(c + t['lift'] * k3, 0, 1)
        if 'rough' in t: R = R + (t['rough'] - R) * k
        if 'metal' in t: M = M + (t['metal'] - M) * k
        if 'wet' in t: R = R - .3 * t['wet'] * k
        if 'flat' in t: hgt = hgt * (1 - t['flat'] * k); keep = keep * (1 - t['flat'] * k)
        if 'glow' in t: q = np.array(t['glow'][:3], float); e = e + q * t['glow'][3] * k3; c = c * (1 - .5 * k3) + q * .5 * k3 * (.5 + l)
    return c, R, M, e, hgt, keep
