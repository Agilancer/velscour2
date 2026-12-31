"""The recorded gestures of the sister game's townsfolk (Bellmourn, repository bm) for ours: a greeting, a laugh, a complaint, a hand on the heart. So assets/motion/hollow.bin was made.

    python3 tools/borrow/folkclips.py <the sister game's folder> <folder for the turns> [name ...]        then: python3 tools/motion/pack.py <that folder> assets/motion

The folder is only read (assets/game/folk/clips.json and clips.bin). Her skeleton stands with its arms out and ours with its arms down: convert() in tools/motion/rokoko.py measures arms by where they point and trunk, head and boots by how far they
have turned, so nothing has to be stood up anew. Turned round the vertical when a clip does not begin facing ahead; left as recorded otherwise. What each person does with them, and which seconds: src/anim/manners.js.
"""
import sys, os, json, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'motion')); import rokoko as R

# what is taken: clips in which somebody stands and says something with his hands, or passes the time
TAKE = 'greet greet_2 greet_4 wave_2 agree nod laugh laugh_2 complain complain_2 rant frustrated frustrated_2 clap cheer sob depressed talk look_around fold_arms relax wait sing_1 sing_3 afraid scared scared_2 dance_5'.split()
MAP = dict(hips='Hips', spine='Spine1', chest='Spine2', neck='Neck', head='Head', clav='*Shoulder', arm='*Arm', fore='*ForeArm', hand='*Hand', mid='*HandMiddle1', thigh='*UpLeg', shin='*Leg', foot='*Foot', sides=['Left', 'Right'])
mul, rot, qn = R.mul, R.rot, R.qn

def book(folder):
    J = json.load(open(f'{folder}/assets/game/folk/clips.json')); raw = open(f'{folder}/assets/game/folk/clips.bin', 'rb').read(); at = J['hipsByteOffset']; return J, np.frombuffer(raw[:at], '<i2'), np.frombuffer(raw[at:], '<f4')
def forward(S, q, t0):
    """World turns and places from turns against the parent. q: [n, joints, 4]; t0: where the first joint is, [n, 3]."""
    n = len(q); W = np.zeros_like(q); P = np.zeros((n, len(S), 3))
    for j, s in enumerate(S):
        p = s['parent']
        if p < 0: W[:, j] = q[:, j]; P[:, j] = t0
        else: W[:, j] = mul(W[:, p], q[:, j]); P[:, j] = P[:, p] + rot(W[:, p], np.array(s['t'], float))
    return qn(W), P
def clip(J, Q, H, name):
    S, c = J['skeleton'], J['clips'][name]; n = c['frames']; q = np.tile(np.array([s['r'] for s in S], float), (n, 1, 1))
    for j, off, still in c['tracks']: v = Q[off:off + (1 if still else n) * 4].reshape(-1, 4) / 32767; q[:, j] = qn(v)
    return q, H[c['hips']:c['hips'] + n * 3].reshape(n, 3).astype(float)

if __name__ == '__main__':
    src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); J, Q, H = book(src); S = J['skeleton']; names = [s['name'].replace('mixamorig:', '') for s in S]
    rq, rp = forward(S, np.array([[s['r'] for s in S]], float), np.array([S[0]['t']], float)); rest = {k: (rq[0, i], rp[0, i]) for i, k in enumerate(names)}
    left = rest['LeftUpLeg'][1] - rest['RightUpLeg'][1]; assert left[0] > 0 and abs(left[2]) < .2 * left[0], ('she does not face ahead', left)
    for name in sys.argv[3:] or TAKE:
        W, P = forward(S, *clip(J, Q, H, name)); w = {k: (W[:, i], P[:, i]) for i, k in enumerate(names)}; z = R.convert(rest, w, MAP, False); n = len(W)
        # which way he faces on the whole: put straight, so that whoever plays it speaks to whoever stands before him
        f = rot(z['q'][:, 0], np.array([0, 0, 1.])); a = np.arctan2(np.median(f[:, 0]), np.median(f[:, 2])); say = ''
        if abs(a) > np.radians(6):
            t = np.array([0, np.sin(-a / 2), 0, np.cos(-a / 2)]); c = z['p'][:, :1].mean(0, keepdims=True) * np.array([1, 0, 1]); z['q'] = mul(np.broadcast_to(t, z['q'].shape), z['q']); z['p'] = rot(np.broadcast_to(t, z['p'].shape[:-1] + (4,)), z['p'] - c) + c; z['k'] = rot(np.broadcast_to(t, z['k'].shape[:-1] + (4,)), z['k']); say = f', turned by {np.degrees(-a):.0f}'
        low = min(z['p'][:, 1, 1].min(), z['p'][:, 2, 1].min()); R.save(f'{out}/Hollow_Pack__{name}.npz', z); print(f"{name:14} {n / J['fps']:5.2f} s  hips {z['p'][:, 0, 1].min():.2f}..{z['p'][:, 0, 1].max():.2f} (rest {R.REST[0, 1]:.2f})  ankle {low:.3f} (rest {R.REST[1, 1]:.3f}){say}")
