"""Second step: turns what read.py saw into assets/motion/<set>.bin, which src/anim/motion.js plays on any of our skeletons.
   python3 tools/motion/pack.py <folder of npz> [assets/motion]      also prints each move: length, stride, and when hands and feet strike
A loop loses its travel and starts on the left footfall; other moves lose the smooth part of theirs, which is kept beside them (r). Frames that can be guessed from their neighbours are left out."""
import numpy as np, sys, os, glob, json, re, struct, hashlib
SETS = dict(rokoko='Rokoko', gait='Gait', strike='Strike', sword='Pro_Sword_and_Shield Lite_Sword_and_Shield', great='Great_Sword', bow='Pro_Longbow Longbow_Locomotion Lite_Longbow', magic='Pro_Magic Magic_Spell Magic_Locomotion Lite_Magic', axe='Pro_Melee_Axe', beast='Creature Creature_NPC', dead='Scary_Zombie', plain='Locomotion Action_Adventure', paladin='Paladin', folk='Folk', hollow='Hollow')
FREE = 'ranger wizard necromancer barbarian dragoon totem_master death_knight arcane_sorcerer carrion_witch bard slime_lord boomerang_knight lancer dragon_knight gunner monk rogue ninja vampire ualm ualf'.split()          # each of them has a set of free recordings of his own (rokoko.py), named after him without the strokes
SETS.update({h.replace('_', ''): h.title() for h in FREE})
OWN = {'paladin', 'rokoko', 'folk', 'hollow', *(h.replace('_', '') for h in FREE)}                                                                        # sets one hero has for himself, fitted to his body (fit.py): turns on the spot stay in, and fewer pictures are left out, for he is looked at from near by
SKIP = re.compile(r'turn|cover|aim_walk|fall_a|falling_idle|crouch_to|land_to|jump_running_landing')
LOOP = re.compile(r'^(rest|stroll|jog)[_.]|idle|walk|run(?!_forward_stop|_to|_jump)|strafe|crawl|sneak|sprint|biting_2$')
LYING = re.compile(r'death|dying')
fps = 30

def qn(q): return q / np.linalg.norm(q, axis=-1, keepdims=True)
def rot(q, v): x = np.cross(q[..., :3], v) * 2; return v + q[..., 3:] * x + np.cross(q[..., :3], x)
def smooth(a, s):
    n = int(s * 3) + 1; k = np.exp(-.5 * (np.arange(-n, n + 1) / s) ** 2); k /= k.sum(); return np.stack([np.convolve(np.pad(c, n, mode='edge'), k, 'valid') for c in a.T], 1)
def tips(q, p):
    """Tip of what each hand would hold, against the hips."""
    out = []
    for s in (0, 1):
        a = rot(q[:, 7 + s], np.array([0, .313, 0])) + rot(q[:, 9 + s], np.array([0, .319, 0])) + rot(q[:, 11 + s], np.array([0, .08, .75])); out.append(a)
    return out
def peaks(v, lo, gap=7):
    out = []; w = v.copy()
    while len(out) < 7:
        i = int(w.argmax())
        if w[i] < max(lo, v.max() * .45): break
        out.append((i, w[i])); w[max(0, i - gap):i + gap + 1] = 0
    return sorted(out)
def thin(x, q, tol):
    """Indices of the frames to keep. x: [n, m] numbers, q: [n, 15, 4]."""
    n = len(x); keep = {0, n - 1}; todo = [(0, n - 1)]
    while todo:
        a, b = todo.pop()
        if b - a < 2: continue
        t = (np.arange(a + 1, b) - a)[:, None] / (b - a); e1 = np.abs(x[a] * (1 - t) + x[b] * t - x[a + 1:b]).max(1) / tol[1]; k = qn(q[a] * (1 - t[..., None]) + q[b] * t[..., None]); e2 = (2 * np.arccos(np.clip(np.abs((k * q[a + 1:b]).sum(-1)), 0, 1))).max(1) / tol[0]; e = np.maximum(e1, e2); i = int(e.argmax())
        if e[i] > 1: c = a + 1 + i; keep.add(c); todo += [(a, c), (c, b)]
    return sorted(keep)

def belt(q, p, H, axis):
    """How fast the floor ran by under somebody recorded on the spot, in metres for the whole round: the middle of what the lowest heel or toe does while it carries (within 3.5 cm of the ground), a boot that is just coming down or going up left out. None where too little carries to say so."""
    n = len(p) - 1; pts = np.stack([p[:, 1 + f] + rot(q[:, 13 + f], np.array([0, -H, z])) for f in (0, 1) for z in (-.06, .06, .15)], 1); lo = pts[:, :, 1].min(); v = []
    for f in (0, 1):
        P = pts[:, f * 3:f * 3 + 3]; i = P[:, :, 1].argmin(1); v += [((P[k + 1, i[k]] - P[k, i[k]])[[0, 2]] @ axis) for k in range(n) if P[k, i[k], 1] < lo + .035]
    v = -np.array(v); return float(np.median(v[v > v.max() * .6]) * n) if len(v) > 5 else None

def plant(q, p, H, d):
    """How the body really surged along: whichever heel or toe is lowest stands still on the ground. p: [n, 3, 3] without its even travel d. Returns the surge to add, and the true travel."""
    n = len(p) - 1; pts = np.stack([p[:, 1 + f] + rot(q[:, 13 + f], np.array([0, -H, z])) for f in (0, 1) for z in (-.06, .06, .15)], 1); lo = pts[:, :, 1].min(); w = np.exp(-((pts[:, :, 1] - pts[:, :, 1].min(1, keepdims=True)) / .012) ** 2)[:n]; w /= w.sum(1, keepdims=True); step = (np.diff(pts, axis=0)[:, :, [0, 2]] * w[..., None]).sum(1)
    on = pts[:n, :, 1].min(1) < lo + .035; sure = np.convolve(np.pad(on.astype(float), 1, mode='wrap'), np.ones(3), 'valid') > 2.5
    if sure.sum() < n * .2: sure = on
    t = np.arange(n); i = t[sure]; v = np.stack([np.interp(t, np.concatenate([i - n, i, i + n]), np.tile(-step[sure, c], 3)) for c in (0, 1)], 1); k = np.exp(-.5 * (np.arange(-3, 4) / 1.1) ** 2); k /= k.sum(); v = np.stack([np.convolve(np.pad(c, 3, mode='wrap'), k, 'valid') for c in v.T], 1); m = v.mean(0); s = np.concatenate([np.zeros((1, 2)), np.cumsum(v - m, 0)]); return s - s[:n].mean(0), m * n, float(np.linalg.norm(step[sure] + d[[0, 2]] / n, axis=1).mean() * fps)

src, out = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 'assets/motion'; os.makedirs(out, exist_ok=True); seen = {}; total = 0; table = {}
for S, packs in SETS.items():
    clips = {}; blob = bytearray()
    for pack in packs.split():
        for f in sorted(glob.glob(f'{src}/{pack}_Pack__*.npz')):
            name = os.path.basename(f)[:-4].split('__', 1)[1]; name = re.sub(r'^(sword_and_shield|great_sword|two_handed_sword|standing|mutant|zombie)_', '', name).replace('melee_attack_', '').replace('magic_', '').replace('ver__', ''); name = re.sub(r'_0?(\d)$', r'\1', name).replace('_', '-')
            if S not in OWN and SKIP.search(os.path.basename(f).split('__')[1]): continue
            z = np.load(f); q, p, k, rest = z['q'].astype('f8'), z['p'].astype('f8'), z['k'].astype('f8'), z['rest'].astype('f8'); h = hashlib.md5(np.round(q, 3).tobytes() + np.round(p[:, 1], 2).tobytes()).hexdigest()
            if h in seen: continue
            while name in clips: name += 'b'
            seen[h] = S + '/' + name; n = len(q); d = p[-1, 0] - p[0, 0]; d[1] = 0; dist = float(np.hypot(d[0], d[2])); c = dict(); base = os.path.basename(f).split('__')[1]; loop = bool(LOOP.search(base)) and not re.search('attack|death|idle_to|stop', base)
            p[:, :, [0, 2]] -= p[:1, :1, [0, 2]]; r = np.zeros((n, 2))
            fast = None; spot = bool(loop and dist < .3 and re.search('walk|run|sprint|jog', base))
            if spot:          # taken on the spot, as on a treadmill: the boot that stands says how fast the floor went by, and that way is given back to him
                g, tr, _ = plant(q, p, rest.reshape(-1)[4], np.zeros(3)); fast = belt(q, p, rest.reshape(-1)[4], tr / max(1e-6, float(np.hypot(*tr)))) if np.abs(g).max() > .12 else None; tr = tr * (fast / float(np.hypot(*tr)) if fast else 1); w = np.linspace(0, 1, n)[:, None]; p[:, :, 0] += w * tr[0]; p[:, :, 2] += w * tr[1]; d = np.array([tr[0], 0, tr[1]]); dist = float(np.hypot(*tr))
            if loop and dist > .3:                                                  # a way of going
                r = np.linspace(0, 1, n)[:, None] * d[[0, 2]]; p[:, :, 0] -= r[:, :1]; p[:, :, 2] -= r[:, 1:]; u = d / dist; m = p[:, 0].mean(0); p[:, :, [0, 2]] -= m[[0, 2]]
                a = ((p[:-1, 1] - p[:-1, 0]) * u).sum(1); pk = [i for i, v in peaks(np.concatenate([a[-3:], a, a[:3]]) - a.min(), 0, 8)]; pk = [i for i in range(n - 1) if a[i] == max(a[(i + j) % (n - 1)] for j in range(-7, 8))]; hi = [i for i in pk if a[i] > a.max() * .5] or [int(a.argmax())]; s = hi[0]; o = [(i + s) % (n - 1) for i in range(n - 1)] + [s]; q, p, k = q[o], p[o], k[o]; c['n'] = len(hi); c['go'] = [round(float(d[0] / len(hi)), 3), round(float(d[2] / len(hi)), 3)]; r[:] = 0
                g, tr, bad = plant(q, p, rest.reshape(-1)[4], d)
                if spot and np.abs(g).max() > .12: g *= .03 / float(np.abs(g).max())          # whoever was recorded on the spot stood still over his floor: a sprint touches the ground too shortly to be read, and the Paladin once shot 58 cm to and fro
                if bad > .16 and 'crawl' not in name: tr = d[[0, 2]] if fast else tr; c['go'] = [round(float(v / len(hi)), 3) for v in tr]; p[:, :, 0] += g[:, :1]; p[:, :, 2] += g[:, 1:]; print(f"   {S}/{name}: slid {bad:.2f} a second; travel {d[0]:.2f} {d[2]:.2f} is truly {tr[0]:.2f} {tr[1]:.2f}, surge {np.abs(g).max():.2f}")
                for i in range(1, n): q[i][np.sum(q[i] * q[i - 1], 1) < 0] *= -1
            elif not loop and dist > .22 and not LYING.search(base): s = smooth(p[:, 0][:, [0, 2]], 7); s -= s[0]; keepk = 0 if dist > .5 else .4; r = s * (1 - keepk); p[:, :, 0] -= r[:, :1]; p[:, :, 2] -= r[:, 1:]
            if loop: c['loop'] = 1
            tp = tips(q, p); st = {}
            for nm, a in (('R', tp[1]), ('L', tp[0]), ('fL', p[:, 1] - p[:, 0]), ('fR', p[:, 2] - p[:, 0])):
                v = np.linalg.norm(np.gradient(smooth(a, 1), axis=0), axis=1) * fps; st[nm] = [(round(i / fps, 2), round(x, 1)) for i, x in peaks(v, 7 if nm[0] != 'f' else 4)]
            x = np.concatenate([p[:, 0], p[:, 1], p[:, 2], k[:, 0] * .15, k[:, 1] * .15, np.repeat(r, 1, 1)], 1); K = thin(x, q, (np.radians(.9), .006) if S in OWN else (np.radians(1.7), .011) if not (loop and 'n' not in c) else (np.radians(1.3), .008)); q = qn(q); Q = q[K] * np.where(q[K][..., 3:] < 0, -1, 1)
            a = np.concatenate([np.round(Q[..., :3] * 32767).astype('<i2').reshape(len(K), -1), np.round(np.concatenate([p[K].reshape(len(K), 9), r[K]], 1) * 4096).astype('<i2'), np.round(k[K].reshape(len(K), 6) * 16384).astype('<i2')], 1)
            c.update(at=len(blob), k=len(K), dur=round((n - 1) / fps, 3)); blob += np.array(K, '<u2').tobytes() + a.astype('<i2').tobytes(); clips[name] = c; table[S + '/' + name] = (c, dist, st, float(p[:, 0, 1].min()))
    if not clips: continue                                                        # none of its recordings are here: the set in the repository stays as it is
    j = json.dumps(dict(rest=[round(float(v), 4) for v in rest.reshape(-1)], clips=clips), separators=(',', ':')).encode(); j += b' ' * (-(len(j) + 8) % 4); open(f'{out}/{S}.bin', 'wb').write(b'VMO1' + struct.pack('<I', len(j)) + j + blob); total += len(j) + len(blob); print(f'## {S}: {len(clips)} moves, {(len(j) + len(blob)) / 1024:.0f} KB')
for n, (c, d, st, lo) in table.items(): print(f"{n:34} {c['dur']:5.2f}s {c['k']:3}k" + (f" {c['n']}x go {c['go']}" if 'n' in c else ' loop' if 'loop' in c else f' moves {d:.2f}' if d > .2 else '') + ('' if 'loop' in c else '  ' + '  '.join(f"{k}:" + ' '.join(f'{t}({v:.0f})' for t, v in a) for k, a in st.items() if a)))
print(f'{total / 1024:.0f} KB in all')
