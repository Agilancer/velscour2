"""A run with quiet shoulders. The jog of the Universal Animation Library (the same one on the man's and on the woman's mannequin) turns the breast 76 degrees from side to side over hips that stand still, and tips it 38: on a broad man that looks mincing (the owner, 30 December 2026).
   python tools/motion/steady.py <fitted folder> <Hero> <from> <to> [yaw=.35] [roll=.3] [nod=.8] [arm=.55] [drive=1] [tuck=0] [cross=0] [lean=0]
Takes <Hero>_Pack__<from>.npz as fit.py left it and writes <Hero>_Pack__<to>.npz beside it; then pack.py as ever. Legs, hips, timing and the fore-and-aft swing of the arms stay as recorded. Of what spine, breast and collar bones do about their own middle, `yaw`, `roll` and `nod` are the shares that are left;
`arm` is the share left of how far upper arm, forearm and hand swing across the body, drive of how far they swing fore and aft; tuck: so many degrees the elbows are brought in to the ribs; cross: so many degrees the forearms point further in; lean: so many degrees more upright. Every turn in the file is one away from the rest, in the world, so each bone can be told by itself."""
import sys, numpy as np
D, HERO, A, B = sys.argv[1:5]; O = dict(s.split('=') for s in sys.argv[5:]); g = lambda k, d: float(O.get(k, d))
def mul(a, b): x, y, z, w = np.moveaxis(a, -1, 0); X, Y, Z, W = np.moveaxis(b, -1, 0); return np.stack([w * X + x * W + y * Z - z * Y, w * Y - x * Z + y * W + z * X, w * Z + x * Y - y * X + z * W, w * W - x * X - y * Y - z * Z], -1)
def inv(q): return q * np.array([-1, -1, -1, 1])
def vec(q): q = np.where(q[..., 3:] < 0, -q, q); s = np.linalg.norm(q[..., :3], axis=-1, keepdims=True); return q[..., :3] * np.where(s > 1e-7, 2 * np.arctan2(s, q[..., 3:]) / np.maximum(s, 1e-7), 2)
def turn(v): a = np.linalg.norm(v, axis=-1, keepdims=True); return np.concatenate([v * np.where(a > 1e-7, np.sin(a / 2) / np.maximum(a, 1e-7), .5), np.cos(a / 2)], -1)
def middle(q): return np.linalg.eigh(q.T @ q)[1][:, -1]
def calm(q, share):
    m = np.broadcast_to(middle(q[:-1]), q.shape); return mul(turn(vec(mul(q, inv(m))) * share), m)
f = dict(np.load(f'{D}/{HERO}_Pack__{A}.npz')); q = f['q'].astype(float); n = q.copy(); body = np.array([g('nod', .8), g('yaw', .35), g('roll', .3)]); up = turn(np.array([[-np.radians(g('lean', 0)), 0, 0]]))
for i in (1, 2): n[:, i] = calm(q[:, i], body)
n[:, 1] = mul(np.broadcast_to(turn(vec(up) / 2), q[:, 1].shape), n[:, 1]); n[:, 2] = mul(np.broadcast_to(up, q[:, 2].shape), n[:, 2]); by = mul(n[:, 2], inv(q[:, 2]))
for i in (5, 6): n[:, i] = mul(by, q[:, i])
n[:, 3] = mul(turn(vec(by) / 2), q[:, 3])
for i in range(7, 13): n[:, i] = calm(q[:, i], np.array([g('drive', 1), g('arm', .55), g('arm', .55)]))
for i in range(7, 13):
    s = -1 if i % 2 else 1; n[:, i] = mul(np.broadcast_to(turn(np.array([[0, 0, s * np.radians(g('tuck', 0))]])), n[:, i].shape), n[:, i])          # 7 9 11 the left, 8 10 12 the right
    if i > 8: n[:, i] = mul(np.broadcast_to(turn(np.array([[0, s * np.radians(g('cross', 0)), 0]])), n[:, i].shape), n[:, i])
f['q'] = (n / np.linalg.norm(n, axis=-1, keepdims=True)).astype(f['q'].dtype); np.savez(f'{D}/{HERO}_Pack__{B}.npz', **f)
span = lambda q: np.ptp(np.degrees(np.unwrap(2 * np.arctan2(q[:, 1], q[:, 3])))); print(f'{B}: breast turns {span(q[:, 2]):.0f} -> {span(n[:, 2]):.0f} degrees, upper arms {span(q[:, 7]):.0f} -> {span(n[:, 7]):.0f}')
