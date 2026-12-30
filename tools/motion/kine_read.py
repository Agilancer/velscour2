"""The owner's own folder of clips (`Rigging Animation Library/Custom Kine`: 98 GLBs, a mannequin on Mixamo's bones, thirty pictures a second) into the turns any body of ours can do. Numpy only, a few seconds, no Blender.
   python -I tools/motion/kine_read.py read  <folder of GLBs> <folder for npz>       every clip as <name>.npz (short names: heavy-a, light-c, shield-idle ..)
   python -I tools/motion/kine_read.py list  <folder of npz>                          name, length, top speed of the point of the blade and when, whose work it is
   python -I tools/motion/kine_read.py deal  <folder of npz> <hero> <folder> name=clip[,from,to][,mirror] ...      hands clips to one hero as <Hero>_Pack__<name>.npz; then fit.py and pack.py as ever
The GLBs and the npz never go into the repository. What each file says of its maker is kept in `by` (Quaternius CC0; ACCAD, CC BY 3.0; 100STYLE, CC BY 4.0: these two must be named in docs/CREDITS where a clip of theirs is used).
Beside what ual_read.py writes (q, p, k, rest, fps, man, leg) it knows what the figure HOLDS, picture by picture, in the game's axes and metres: `tip`, `grip`, `edge` of the sword (blade direction grip -> tip; `edge` the way its cutting edge looks) and `boss`, `face` of the shield (its middle, and the way it looks)."""
import sys, os, re, json, glob, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, '../rig')]
import glb, ual_read as U
P = 'mixamorig:'; A = 'Hips Spine1 Spine2 Neck Head LeftShoulder RightShoulder LeftArm LeftForeArm RightArm RightForeArm LeftHand RightHand LeftHandMiddle1 RightHandMiddle1 LeftFoot RightFoot LeftUpLeg LeftLeg RightUpLeg RightLeg'.split()
B = 'pelvis spine_02 spine_03 neck_01 Head clavicle_l clavicle_r upperarm_l lowerarm_l upperarm_r lowerarm_r hand_l hand_r middle_01_l middle_01_r foot_l foot_r thigh_l calf_l thigh_r calf_r'.split()
def mat(q):
    x, y, z, w = np.moveaxis(np.asarray(q, float) / np.linalg.norm(q, axis=-1, keepdims=True), -1, 0)
    return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)], -1), np.stack([2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)], -1), np.stack([2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)], -1)], -2)
def short(f):
    n = os.path.basename(f)[:-4].lower(); n = n.replace('_inplace_mixamo', '').replace('_mixamo', '')
    for a, b in (('long attack combo sword_-_aerial_combo_sword_-_aerial_slash_a_14', 'row-air'), ('sword + shield _-_dash_slash_sword_-_heavy_combo_24', 'row-shield'), ('2 handed sword_-_dash_slash_sword_-_heavy_combo_5', 'row-two'), ('sword_-_dash_slash_sword_-_heavy_combo_5', 'row-one'), ('idle_-_with_a_shield', 'shield-idle'), ('run_-_sprint_with_a_shield', 'shield-sprint'), ('recovery_-_after_', 'after-'), ('_slash_', '-'), ('sword_-_', ''), ('action_-_', ''), ('move_-_', ''), ('hit_-_', 'hit-')): n = n.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '-', n).strip('-')
def at(t, v, T, turn):
    i = np.clip(np.searchsorted(t, T, 'right') - 1, 0, len(t) - 1); j = np.minimum(i + 1, len(t) - 1); d = t[j] - t[i]; u = np.where(d > 1e-9, (T - t[i]) / np.where(d > 1e-9, d, 1), 0).clip(0, 1)[:, None]; a, b = v[i], v[j]
    if turn: b = np.where((a * b).sum(1, keepdims=True) < 0, -b, b)
    r = a + (b - a) * u; return U.unit(r) if turn else r
def read(f):
    j, b = glb.load(f); N = j['nodes']; par = {c: i for i, x in enumerate(N) for c in x.get('children', [])}; an = j['animations'][0]; ch = {}
    for c in an['channels']: s = an['samplers'][c['sampler']]; ch[c['target']['node'], c['target']['path']] = (glb.get(j, b, s['input'])[:, 0].astype(float), glb.get(j, b, s['output']).astype(float))
    end = max(t[-1] for t, _ in ch.values()); n = int(round(end * 30)) + 1; T = np.arange(n) / 30; order = []; seen = set()
    def go(i):
        if i in seen: return
        if i in par: go(par[i])
        seen.add(i); order.append(i)
    for i in range(len(N)): go(i)
    def pose(move):
        W, H = {}, {}
        for i in order:
            x = N[i]; k = n if move else 1; r = np.tile(x.get('rotation', [0, 0, 0, 1]), (k, 1)).astype(float); t = np.tile(x.get('translation', [0, 0, 0]), (k, 1)).astype(float); assert np.allclose(x.get('scale', [1, 1, 1])[:2], 1, atol=1e-3), (f, x)
            if move and (i, 'rotation') in ch: r = at(*ch[i, 'rotation'], T, True)
            if move and (i, 'translation') in ch: t = at(*ch[i, 'translation'], T, False)
            M = mat(r)
            if i in par: M, t = W[par[i]] @ M, H[par[i]] + np.einsum('nij,nj->ni', W[par[i]], t)
            W[i], H[i] = M, t
        return W, H
    W, H = pose(True); id = {(x.get('name') or '').replace(P, ''): i for i, x in enumerate(N)}; sk = j['skins'][0]; ib = glb.get(j, b, sk['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1); bind = {i: np.linalg.inv(m) for i, m in zip(sk['joints'], ib)}          # the rest is the pose the skin was bound in, not the pose the nodes happen to stand in
    rest = {o: U.unit(bind[id[a]][:3, :3].T).T for a, o in zip(A, B)}; head = {o: bind[id[a]][:3, 3] for a, o in zip(A, B)}
    q, p, k, leg = U.turns(rest, head, {o: W[id[a]] for a, o in zip(A, B)}, {o: H[id[a]] for a, o in zip(A, B)})
    d = dict(q=q.astype('f4'), p=p.astype('f4'), k=k.astype('f4'), rest=U.REST.astype('f4'), fps=np.float32(30), leg=np.float32(leg), by=j['asset'].get('copyright', '')[:200], man=np.array([head['upperarm_l'][0], np.linalg.norm(head['lowerarm_l'] - head['upperarm_l']), np.linalg.norm(head['hand_l'] - head['lowerarm_l'])], 'f4'))
    for h, name in (('RightHand', 'sword'), ('LeftForeArm', 'shield')):
        g = next((c for c in N[id[h]].get('children', []) if not N[c].get('name') and N[c].get('children')), None)
        if g is None: continue
        if name == 'sword': d.update(grip=H[g], tip=W[g][:, :, 1], edge=W[g][:, :, 0], hold=np.concatenate([np.array(N[g]['rotation']), N[g]['translation']]))
        else: d.update(boss=H[g], face=W[g][:, :, 1], wear=np.concatenate([np.array(N[g]['rotation']), N[g]['translation']]))
    return d
def main(a):
    if a[0] == 'read':
        os.makedirs(a[2], exist_ok=True); L = sorted(glob.glob(glob.escape(a[1]) + '/*.glb')); names = [short(f) for f in L]; assert len(set(names)) == len(names), sorted(x for x in names if names.count(x) > 1)
        for f, n in zip(L, names): np.savez_compressed(f'{a[2]}/{n}.npz', **read(f))
        print(len(L), 'read')
    elif a[0] == 'list':
        for f in sorted(glob.glob(a[1] + '/*.npz')):
            z = np.load(f); n = len(z['q']); s = ''
            if 'tip' in z: e = z['grip'] + z['tip'] * .9; v = np.linalg.norm(np.diff(e, axis=0), axis=1) * 30; s = f'point {v.max():5.1f} m/s at {v.argmax() / 30:.2f}' if n > 1 else ''
            print(f'{os.path.basename(f)[:-4]:28} {(n - 1) / 30:6.2f} s  {s:28} {"shield " if "boss" in z else ""}{str(z["by"])[:32] or "no maker named"}')
    elif a[0] == 'deal':
        src, hero, to = a[1:4]; os.makedirs(to, exist_ok=True)
        for g in a[4:]:
            name, c = g.split('='); c, *o = c.split(','); z = np.load(f'{src}/{c}.npz'); w = [float(x) for x in o if x != 'mirror']; i, e = (int(round(w[0] * 30)), int(round(w[1] * 30)) + 1) if w else (0, None); q, p, k = z['q'][i:e].copy(), z['p'][i:e].copy(), z['k'][i:e].copy()
            if 'mirror' in o: q = q[:, U.MIR] * np.array([1, -1, -1, 1], 'f4'); p = p[:, [0, 2, 1]] * np.array([-1, 1, 1], 'f4'); k = k[:, [1, 0]] * np.array([-1, 1, 1], 'f4')
            np.savez_compressed(f'{to}/{hero.capitalize()}_Pack__{name}.npz', q=q, p=p, k=k, rest=z['rest'], fps=z['fps'], man=z['man'])
        print(len(a) - 4, 'dealt to', hero)
if __name__ == '__main__': main(sys.argv[1:])
