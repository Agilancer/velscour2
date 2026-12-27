"""Those of the Abandoned Barracks that do not go on two legs: a gun whose crew would not leave it, and a lancer who was sewn back on to his horse (barr_wear.py has the regiment's cloth, flesh.py who is in it).

    blender -b --factory-startup -P tools/blend/run.py -- barr_mounts <where> [gun_crew sewn_lancer]"""
from barr_wear import *
from folk import four
from wear import belted
from mathutils import Vector
import intake_names as IN
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
def person(**j):
    """The joints of somebody who does not stand: what is given for the left side is mirrored unless the right side is given too."""
    at = {b: V3(*p) for b, p in j.items()}
    for b in list(at):
        if b[-1] == 'L' and b[:-1] + 'R' not in at: at[b[:-1] + 'R'] = at[b] * [-1, 1, 1]
    return at
MAN = dict(hips='rider', spine='rider2', chest='rider2', neck='rneck', head='rhead', clav='rider2', arm='rarm', fore='rfore', hand='rhand', thigh='rider', shin='rider', foot='rider')          # his joints, and what they are called on the horse
def apart(T, *held, seam=None):
    """What is only held has a bone of its own and will leave the hand; so no hand and no sleeve may hang on it, or they are drawn out into a long splinter when it goes. The rule is the one of bake.py for '*', without those bones.
    seam: the number of the first part of the rider. What was made before it is horse and hangs on the horse alone, or his hand pulls its withers up with the reins; what comes after it is man, and his coat keeps the weights it was cut with. A part may say 'as': it goes as one piece with that place of the hide."""
    bn = list(T.at); s = T.r['scale']; kid = {b: next((c for c in bn if T.kin.get(c) == b), None) for b in bn}; IT = list(IN.TREE); man_ = {b for b in bn if b.rstrip('LR') in ('rider', 'rider2', 'rneck', 'rhead', 'rarm', 'rfore', 'rhand')}
    def by(V, ok):
        D = np.full((len(V), len(bn)), 1e3)
        for i, b in enumerate(bn):
            if b in held or b not in ok: continue
            a = np.asarray(T.at[b], float); e = np.asarray(T.tips.get(b, T.at[kid[b]] if kid[b] else a + [0, .01, 0]), float); d = e - a; t = np.clip((V - a) @ d / max(d @ d, 1e-9), 0, 1); D[:, i] = np.linalg.norm(V - a - t[:, None] * d, axis=1)
        w = 1 / (D / s + .012) ** 5; w[w < w.max(1, keepdims=True) * .06] = 0; return w / w.sum(1, keepdims=True)
    for n, p in enumerate(T.P):
        if p['bone'] not in (None, '', '*') or p['W'] is not None and np.shape(p['W'])[1] == len(bn): continue          # weights for a common body's 19 bones are not read for one with bones of its own
        V = p['V']; horse = seam is not None and (n < seam or 'as' in p); W = p['W']
        if seam is not None and not horse and W is not None and np.shape(W) == (len(V), len(IT)):
            p['W'] = X = np.zeros((len(V), len(bn)))
            for i, b in enumerate(IT): q = b[-1] if b[-1] in 'LR' else ''; m = MAN[b[:-1] if q else b]; X[:, bn.index(m + q if m in ('rarm', 'rfore', 'rhand') else m)] += W[:, i]
            continue
        ok = set(bn) if seam is None else set(bn) - man_ if horse else man_ - {b for b in bn if b[:-1] in ('rarm', 'rfore', 'rhand')} if p['stuff'] == 'barr_belt' else man_; p['W'] = np.repeat(by(np.array([p['as']], float), ok), len(V), 0) if 'as' in p else by(V, ok)
    return T
def ahead(p, n=16): V, F, U = lathe(p, n); return V @ turn((90, 0, 0)).T, F, U          # turned on a lathe, lying along z
def cartwheel(T, c, r, bone, n=10, broken=(), w=.05, stuff='barr_deal'):
    """A gun's wheel, standing in the plane of the road: hub with a brass box, spokes, felloes, an iron tyre."""
    g = T.g; X = turn((0, 90, 0)); P = lambda m: (m[0] @ X.T + c, m[1], None if len(m) < 3 else m[2]); H, F, U = lathe([(.001, -.12), (.050, -.12), (.072, -.07), (.082, .0), (.072, .07), (.050, .12), (.001, .12)], 10); T.add(P((H @ turn((90, 0, 0)).T, F, U)), stuff, bone=bone); B, F, U = lathe([(.001, -.135), (.034, -.135), (.036, -.118), (.036, .118), (.034, .135), (.001, .135)], 9); T.add(P((B @ turn((90, 0, 0)).T, F, U)), 'barr_brass', bone=bone)
    for i in range(n):
        a = i * TAU / n; d = V3(math.cos(a), math.sin(a), 0); e = r - .055 if i not in broken else r * .55; T.add(P(tube([d * .06, d * r * .5, d * e], [.024, .017, .021], 6, flat=.7)), stuff, bone=bone)
    m = 26; A = np.linspace(0, TAU, m + 1)
    for q, s in (([(r - .075, -w * .5), (r - .075, w * .5), (r - .012, w * .5), (r - .012, -w * .5)], stuff), ([(r - .014, -w * .62), (r - .014, w * .62), (r + .004, w * .62), (r + .004, -w * .62)], 'barr_iron')):
        V = np.array([V3(math.cos(a), math.sin(a), 0) * x + [0, 0, z] for a in A for x, z in q]); F = np.array([f for i in range(m) for j in range(4) for f in ((i * 4 + j, i * 4 + (j + 1) % 4, i * 4 + j + 4), (i * 4 + (j + 1) % 4, i * 4 + (j + 1) % 4 + 4, i * 4 + j + 4))]); o = (np.einsum('ij,ij->i', V[F[:, 0]], np.cross(V[F[:, 1]], V[F[:, 2]]))).sum(); F = F if o > 0 else F[:, ::-1]; T.add(P((V, F, np.column_stack([np.repeat(A * r, 4), np.tile([0, .06, .12, .18], m + 1)]))), s, bone=bone)


def crown(T):
    """The lid of a cap that was stove in comes out of its one middle point in folds: it is laid flat."""
    P = next(p for p in T.P[::-1] if p['stuff'] == 'barr_felt' and p['U'] is not None and len(p['V']) % 11 == 0); m = len(P['V']) // 11; P['V'][-m:] = P['V'][-2 * m:-m].mean(0)
@make
def gun_crew():
    """The order was that the gun is not to be left. Three men obeyed it. It has been looking for the enemy since then, on what it has left of them to go on."""
    T = Thing('gun_crew', 231, body=1, sat=.86, light=1.02, blood=.22, height=1.62, scale=.95, S=1024, out=1024, land=('hoar', .09)); g = T.g
    # the one in front lies on his face under the barrel: his arms are its forelegs, and where his head was the muzzle comes out of his collar
    A = person(hips=(0, .74, -.14), spine=(0, .76, .02), chest=(0, .79, .22), neck=(0, .84, .44), head=(0, .88, .56), clavL=(.07, .82, .40), armL=(.215, .80, .38), foreL=(.47, .60, .32), handL=(.43, .15, .56))
    # the one on the right was put where the wheel broke off; the last one rides the breech and still serves it
    B = person(hips=(-.40, .58, -.16), spine=(-.40, .61, -.03), chest=(-.39, .66, .17), neck=(-.40, .74, .37), head=(-.41, .82, .46), clavL=(-.33, .72, .33), clavR=(-.47, .72, .33), armL=(-.20, .74, .31), foreL=(-.13, 1.02, .22), handL=(.06, 1.14, .10), armR=(-.60, .70, .30), foreR=(-.76, .46, .36), handR=(-.77, .22, .33), thighL=(-.32, .55, -.20), shinL=(-.52, .60, -.58), footL=(-.60, .095, -.44), thighR=(-.50, .55, -.14), shinR=(-.90, .62, -.10), footR=(-.84, .095, -.20))
    C = person(hips=(0, .84, -.64), spine=(0, .96, -.68), chest=(0, 1.17, -.68), neck=(0, 1.37, -.59), head=(0, 1.47, -.53), clavL=(.06, 1.31, -.61), armL=(.20, 1.31, -.61), foreL=(.33, 1.07, -.52), handL=(.13, 1.05, -.36), armR=(-.20, 1.31, -.61), foreR=(-.40, 1.12, -.66), handR=(-.45, 1.06, -.42), thighL=(.12, .76, -.68), shinL=(.50, .56, -.50), footL=(.46, .095, -.80))
    at = T.at = dict(hips=V3(0, .78, -.52), spine=V3(0, .76, -.12), chest=V3(0, .79, .20), gun=V3(0, 1.08, .06), jaw=V3(0, .90, 1.00), wheel=V3(.52, .50, .06), trail=V3(0, .54, -.56), b0=V3(-.40, .58, -.14), bh=V3(-.40, .74, .37), bd1=B['armR'], bd2=B['foreR'], bd3=B['handR'], back=V3(0, .88, -.65), back2=V3(0, 1.12, -.68), neck=C['neck'], head=C['head']); kin = T.kin = dict(hips=None, spine='hips', chest='spine', gun='spine', jaw='gun', wheel='spine', trail='hips', b0='spine', bh='b0', bd1='b0', bd2='bd1', bd3='bd2', back='hips', back2='back', neck='back2', head='neck')
    tips = T.tips = dict(gun=V3(0, 1.085, .06), jaw=V3(0, .86, 1.16), wheel=V3(.53, .50, .06), trail=V3(0, .06, -1.24), bh=V3(-.42, .90, .54), bd3=B['handR'] + [0, -.13, .02], head=C['head'] + [0, .20, .04], chest=V3(0, .84, .46)); T.rig = 'quad'
    for q in 'LR':
        for n, P, p, L in (('a', A, 'chest', ('arm', 'fore', 'hand')), ('d', C, 'hips', ('thigh', 'shin', 'foot'))): at.update({n + str(i + 1) + q: P[b + q] for i, b in enumerate(L)}); kin.update({n + '1' + q: p, n + '2' + q: n + '1' + q, n + '3' + q: n + '2' + q}); tips[n + '3' + q] = P[L[2] + q] * [1.04, 0, 1] + [0, .05, .14]
        at.update({'arm' + q: C['arm' + q], 'fore' + q: C['fore' + q], 'hand' + q: C['hand' + q]}); kin.update({'arm' + q: 'back2', 'fore' + q: 'arm' + q, 'hand' + q: 'fore' + q}); tips['hand' + q] = C['hand' + q] + unit(C['hand' + q] - C['fore' + q]) * .10
        n = 'b' if q == 'R' else 'c'; at.update({n + '1': B['thigh' + q], n + '2': B['shin' + q], n + '3': B['foot' + q]}); kin.update({n + '1': 'b0', n + '2': n + '1', n + '3': n + '2'}); tips[n + '3'] = B['foot' + q] * [1.04, 0, 1] + [-.03, .05, .14]
    [(at.update({'flap' + q: V3(s * .13, .90, -.80)}), kin.update({'flap' + q: 'back'}), tips.update({'flap' + q: V3(s * .17, .48, -.92)})) for q, s in (('L', 1), ('R', -1))]; c, d_ = C['handR'] + unit(C['handR'] - C['foreR']) * .062 + [0, -.022, 0], unit(V3(.18, .30, .94)); at['match'] = c; kin['match'] = 'handR'; tips['match'] = c + d_ * .50          # a bone of its own: when he is dead it is no longer in his hand
    # ---- who is in it
    n0 = len(T.P); q = man(T, A, wide=1.02, deep=.95, gaunt=.7, bulk=1.02, k=1., tris=1900, stuff=SKIN, head=None, hands=dict(curl=.95, splay=.05), feet=None, legs='', claws=.002, seed=3); bare(T, lambda V: (np.abs(V[:, 0]) > .33) & (V[:, 1] < .32), n0)
    jA = garb(T, A, 'barr_blue', trunk=(.028, .020, .026), arms=(.060, .051, .046), wide=1.02, folds=.009, tris=1050, seed=5, rest=(.94, 1.)); cuffs(T, dict(fore=0, **{b + s: A[b + s] for s in 'LR' for b in ('fore', 'hand')}), .053, .085); [T.P[i].__setitem__('bone', 'a2' + s) for i in range(n0, len(T.P)) for s in 'LR' if T.P[i]['bone'] == 'fore' + s]
    n1 = len(T.P); q = man(T, B, wide=.95, deep=.95, gaunt=.85, k=.98, tris=2700, stuff=SKIN, head=dict(mouth=.85, nose=.6, eyes=.7, gaunt=1.0, ears=(1, 0), R=turn((-18, -34, 24)).T, up=.05, ahead=.03), hands=dict(L=dict(curl=.75, splay=.06), R=dict(curl=.45, splay=.12)), feet=None, claws=.003, seed=7); p, hk, m = q.head; bare(T, lambda V: ((V[:, 2] > .30) & (V[:, 1] > .70)) | ((V[:, 1] > .99)) | (V[:, 0] < -.70) & (V[:, 1] < .60) & (V[:, 2] > .08), n1); teeth(T, p, hk, m, n=5, gone_=.2, bone='bh')
    garb(T, B, 'barr_mt_wool', trunk=(.026, .022, .024), arms=(.066, .054, .050), wide=.95, folds=.010, tris=850, seed=9, rest=(.72, 1.)); lB = garb(T, B, 'barr_drill', trunk=(-.09, -.05, .022), legs=(.090, .066, .056), wide=.95, folds=.010, tris=950, seed=10, rest=(1., .80)); [shoe(T, B, s, stuff='boots', tall=.20, r=.056, tris=270, heel=.016, seed=3, out_=.5) for s in 'LR']
    n2 = len(T.P); q = man(T, C, wide=1.06, deep=1.02, gaunt=.8, bulk=1.05, k=.98, tris=2500, stuff=SKIN, head=dict(mouth=.55, nose=0., eyes=.8, gaunt=1.0, ears=(0, 1), brow=1.25, jaw=1.1, R=turn((14, -10, -4)).T), hands=dict(L=dict(curl=.55, splay=.10), R=dict(curl=1.0, splay=.03)), feet=None, claws=.003, seed=8); p, hk, m = q.head; bare(T, lambda V: (V[:, 1] > C['neck'][1] + .030) & (np.abs(V[:, 0]) < .076) | (np.linalg.norm(V - C['handL'], axis=1) < .16) | (np.linalg.norm(V - C['handR'], axis=1) < .16), n2); teeth(T, p, hk, m, n=6, gone_=.25)
    seat = lambda K, q: [(K.egg(q(s * .078, .925, -.052), (.088, .092, .092), None, .045, 1, 'hips'), K.cap(q(s * .05, .94, .01), C['thigh' + n] * .45 + C['shin' + n] * .55, .108, .084, .045, 1, 'thigh' + n)) for s, n in ((1, 'L'), (-1, 'R'))]          # what he sits with: hips as wide as a man's, and the thighs come out of them
    lC = garb(T, C, 'barr_drill', trunk=(-.09, -.02, .026), legs=(.092, .068, .056), wide=1.02, folds=.010, tris=1150, seed=13, rest=(1., .74), extra=seat); pL = T.P[-1]; jC = jacket(T, C, trunk=(.024, .008, -.014), arms=(.060, .050, .047), wide=1.0, folds=.009, tris=1200, seed=12, rest=(.95, 1.)); pJ = T.P[-1]; collar(T, C, k=C['neck'][1] / 1.56); belted(T, [pL, pJ], (C['hips'] + C['spine']) / 2 + [0, .005, 0], (0, 1, 0), w=.017, turns=1.25, tight=.05, high=.05, tail=0, stuff='barr_belt'); T.P[-1]['bone'] = 'back'
    n3 = len(T.P); tails(T, C, [pL['full'], pJ['full']], seed=4, long=.46, gap=(.44, .56), flare=1.75, torn=.4, tris=560, turned=.075, nu=22, nv=8, split=.10, off=.040, frames=5); tl = range(n3, len(T.P)); cuffs(T, C, .055, .08); [shoe(T, C, s, stuff='boots', tall=.30, r=.066, tris=330, heel=.016, seed=5, out_=.35) for s in 'LR']
    ks = C['neck'][1] / 1.56; [band(T, pJ['V'], jC[1], [V3(.13 * w, 1.375, -.62), V3(.05, 1.22, z), V3(-.10, 1.02, z), V3(-.17, .93, -.64)], .046, .005, 'barr_belt', k=3) for z, w in ((-.40, 1), (-1.0, 1))]; shako(T, p, hk, no='3', plume=0, tilt=(8, 0, -9), h=.155, broken=(-1.2, .45), cords=False); crown(T)
    name = {'thigh': 'd1', 'shin': 'd2', 'foot': 'd3'}
    for i in range(n1, len(T.P)):                                          # the parts that were hung on a man's own bones are hung on these
        b = T.P[i]['bone'] or ''
        if b[:-1] in name: s = b[-1]; T.P[i]['bone'] = name[b[:-1]] + s if i >= n2 else ('b' if s == 'R' else 'c') + name[b[:-1]][1]
        elif i < n2 and b == 'head': T.P[i]['bone'] = 'bh'
        elif b in ('chest', 'spine') and i >= n2: T.P[i]['bone'] = 'back2'
    for i in tl: Vt = T.P[i]['V']; k = sst(0, .13, .905 - Vt[:, 1]); bn = list(at); W = np.zeros((len(Vt), len(bn))); W[:, bn.index('back')] = 1 - k; W[:, bn.index('flapL')] = k * (Vt[:, 0] > 0); W[:, bn.index('flapR')] = k * (Vt[:, 0] <= 0); T.P[i].update(bone='*', W=W)          # his coat tails hang from his belt, and fall where he falls
    # ---- the gun: brass, with rings, a number, and green where the hands have been
    y, z0 = .985, -.60; T.add(ahead([(.001, z0 - .115), (.030, z0 - .108), (.038, z0 - .080), (.030, z0 - .050), (.030, z0 - .035), (.095, z0 - .020), (.142, z0), (.142, z0 + .045), (.128, z0 + .055), (.126, z0 + .42), (.138, z0 + .43), (.138, z0 + .465), (.118, z0 + .475), (.112, z0 + .86), (.122, z0 + .87), (.122, z0 + .90), (.102, z0 + .91), (.088, z0 + 1.50), (.098, z0 + 1.51), (.098, z0 + 1.535), (.088, z0 + 1.545), (.100, z0 + 1.63), (.122, z0 + 1.70), (.122, z0 + 1.725), (.062, z0 + 1.73), (.058, z0 + 1.725)], 14), 'barr_mt_brass', at=(0, y, 0), bone='gun'); b_ = ahead([(.061, z0 + 1.727), (.056, z0 + 1.50), (.001, z0 + 1.49)], 14); T.add(b_, 'pit', at=(0, y, 0), bone='gun')
    for s in (-1, 1): T.add(tube([(s * .10, y - .02, .06), (s * .235, y - .02, .06)], .040, 9), 'barr_mt_brass', bone='gun')          # trunnions
    [T.add(tube(spline([(s * .05, y + .118, z0 + .56), (s * .05, y + .165, z0 + .58), (s * .05, y + .170, z0 + .64), (s * .05, y + .118, z0 + .67)], 3), .013, 6), 'barr_mt_brass', bone='gun') for s in (-1, 1)]; T.add(lump((.022, .014, .022), g, (0, y + .138, z0 + .10), .05, 1), 'barr_iron', bone='gun'); number(T, '3', V3(0, y + .118, .52), .11, (.05, .045, .04), .010, V3(-1, 0, 0), V3(0, 0, 1)); [T.P[i].__setitem__('bone', 'gun') for i in range(len(T.P)) if T.P[i]['bone'] is None]
    for t in np.linspace(z0 + .05, z0 + 1.65, 12): a = g.uniform(-2.6, 2.6); T.spot((math.sin(a) * .11, y + math.cos(a) * .11, t), g.uniform(.02, .055), (.11, .20, .165), .55, .9)
    T.spot((0, y, z0 + 1.71), .075, (.020, .018, .018), 1, 1, (0, y, z0 + 1.45)); T.spot((0, y, z0 + 1.71), .115, (.05, .042, .038), .6, .9, (0, y, z0 + 1.62)); T.spot((0, y + .13, z0 + .10), .11, (.034, .029, .028), .95, .9, (0, y + .14, z0 + .26))
    T.spot((0, y, z0 + 1.73), .15, (.036, .031, .030), .85, .9, (0, y, z0 + 1.66)); [T.spot((math.sin(a) * r_, y + math.cos(a) * r_, z0 + z_), g.uniform(.022, .038), (.105, .195, .160), g.uniform(.5, .9), .92) for z_, r_ in ((.05, .13), (.425, .13), (.47, .12), (.865, .115), (.905, .105), (1.505, .092), (1.54, .092)) for a in g.uniform(-3.14, 3.14, 7)]
    [T.spot((-.40 + math.sin(a) * .165, .60 + math.cos(a) * .145, .02 + .02 * math.sin(a * 3)), .036, (.080, .026, .022), .85, .7) for a in np.linspace(0, TAU, 15)[:-1]]          # where the rope has gone into him
    # ---- what is left of the carriage: two cheeks, half a trail, an axle with one wheel on it
    for s in (-1, 1): T.add(board((s * .165, .88, -.42), (s * .165, .90, .40), .17, .055, g, (0, 1, 0), 0, 0), 'barr_deal', bone='spine'); T.add(tube([(s * .165, .985, .02), (s * .165, 1.035, .06), (s * .165, .985, .10)], .016, 5), 'barr_iron', bone='spine'); [T.add(lump((.014, .020, .020), g, (s * .196, .87, z), 0, 1), 'barr_iron', bone='spine') for z in (-.32, .30)]
    T.beam((-.38, .52, .06), (.52, .50, .06), .085, .085, 'barr_deal', bone='spine'); T.add(tube([(.30, .50, .06), (.62, .50, .06)], .034, 8), 'barr_iron', bone='spine'); cartwheel(T, V3(.54, .50, .06), .50, 'wheel', 10, broken=(3,))
    for s in (-1, 1): T.beam((s * .11, .60, -.44), (s * .055, .07, -1.20), .075, .11, 'barr_deal', bone='trail')
    T.beam((-.10, .10, -1.17), (.10, .11, -1.17), .07, .10, 'barr_deal', bone='trail'); T.add(tube([(math.sin(a) * .07, .13 + math.cos(a) * .02, -1.24 - .06 * math.cos(a)) for a in np.linspace(0, TAU, 11)], .013, 5, False), 'barr_iron', bone='trail')
    # ---- how he holds it: his ribs have been bent up out of his back and closed over the brass, and his neck has been drawn over it like a stocking and nailed
    for i in range(6):
        z = -.06 + i * .075; w = .17 + .012 * math.sin(i * 1.9)
        for s in (-1, 1): T.add(tube(spline([(s * .10, .80, z - .01), (s * (w + .02), .86, z), (s * (w + .015), .99 + .01 * math.sin(i * 3 + s), z + .02), (s * w * .72, 1.105, z + .035), (s * (.035 + .012 * (i % 3)), 1.135 + .012 * math.sin(i * 2.3 + s), z + .045)], 2), [.018, .018, .017, .016, .016, .014, .013, .010, .007], 5, flat=.75), 'bone', bone='chest')
        T.spot((.12, .88, z), .035, (.16, .018, .014), .8, .45); T.spot((-.12, .88, z), .035, (.16, .018, .014), .8, .45)
    m, f = meld([lump((.165, .055, .24), g, (0, .875, .12), .25, 3), lump((.150, .060, .10), g, (0, .86, .36), .2, 2)], .018, 1, 420, lambda V, N: .014 * nz(V, 14, 5)); T.add(m, 'gut', bone='chest', fine=f)
    a = 16; R = lambda t: np.interp(t, [0, .3, 1], [.128, .112, .101]); P, F = [], []
    for j in range(6):
        t = j / 5
        for i in range(a + 1): x = i / a * TAU; z = .40 + (.40 + .09 * math.sin(5 * x) + .05 * math.sin(11 * x + 1)) * t; r = R(t) + .014 + .006 * math.sin(9 * x + j * 1.3) * (1 - t) + (.03 * (1 - t) ** 3); P.append((math.sin(x) * r, .985 - .10 * (1 - t) ** 2 + math.cos(x) * r * (1 + .35 * (1 - t) ** 2), z))
    G = grid(None, a, 5); P = np.array(P); c = np.cross(P[G[0, 1]] - P[G[0, 0]], P[G[0, 2]] - P[G[0, 0]]); G = G if c @ (P[0] - [0, .985, P[0, 2]]) > 0 else G[:, ::-1]; T.add(backed(P, G), SKIN, bone='chest'); T.spot((0, 1.0, .74), .17, (.16, .035, .028), .75, .5)
    for i in range(8): x = i / 8 * TAU + .3; T.add(lump(.011, g, (math.sin(x) * .115, .985 + math.cos(x) * .115, .66 + .05 * math.sin(5 * x)), 0, 1), 'barr_iron', bone='chest')
    T.coil((0, .905, .10), (0, 0, 1), (.215, .235), 1.4, .014, bone='chest', n=14); T.coil((0, .90, -.24), (0, 0, 1), (.205, .235), 1.4, .014, bone='spine', n=14); T.coil((-.33, .56, .06), (1, 0, 0), (.078, .078), 2.4, .017, bone='spine', n=8); T.coil((-.40, .60, .02), (0, .15, 1), (.165, .145), 1.4, .013, bone='b0', n=12)
    # his jaw is where it always was: under the mouth
    J = at['jaw']; T.add(tube(spline([J + (.108, .062, -.19), J + (.112, -.020, -.02), J + (.085, -.052, .09), J + (0, -.066, .165), J + (-.085, -.052, .09), J + (-.112, -.020, -.02), J + (-.108, .062, -.19)], 3), [.020] * 3 + [.022] * 13 + [.020] * 3, 7, flat=.8), 'bone', bone='jaw')
    for i in range(11): x = (i - 5) * .27; q = J + V3(math.sin(x) * .098, -.040 - .022 * math.cos(x), .055 + math.cos(x) * .098); l = g.uniform(.030, .052) * (0 if i in (3, 8) else 1); l and T.add(tube([q, q + [0, l * .6, .003], q + [0, l, .010]], [.012, .010, .003], 5, flat=.7), 'tooth', bone='jaw')
    m, f = meld([lump((.085, .020, .10), g, J + (0, -.045, .03), .2, 2), lump((.055, .018, .06), g, J + (.01, -.040, .11), .2, 2)], .012, 1, 160, lambda V, N: .008 * nz(V, 30, 6)); T.add(m, 'gut', bone='jaw', fine=f); [T.add(tube(spline([J + (s * .112, .02, -.05), J + (s * .118, .07, -.14), (s * .108, .96, .74)], 3), [.018, .017, .016, .015, .014, .014, .013], 6, flat=.5), 'barr_mt_flayed', bone='gun>jaw') for s in (-1, 1)]
    # the slow match: the only warm thing on it
    c = at['match']; T.pole(c - d_ * .34, c + d_ * .46, .014, .012, 'barr_deal', 'match', bow=.004); T.coil(c + d_ * .40, d_, .017, 4, .010, bone='match', n=6); e = c + d_ * .47; T.add(tube([c + d_ * .42, e + [0, .03, 0], e + d_ * .03 + [0, .015, 0]], [.011, .010, .009], 6), 'rope', bone='match'); T.add(lump((.017, .017, .017), g, e + d_ * .035 + [0, .012, 0], .15, 1), 'ember', bone='match')
    bleed(T, (0, .80, .46), (0, -1, 0), .06, .20, 4); bleed(T, (-.40, .72, .36), (0, -1, -.2), .05, .16, 4); [bleed(T, C['hand' + s], (0, -1, .2), .04, .10, 3) for s in 'LR']; bleed(T, (0, 1.36, -.50), (0, -1, .1), .045, .22, 4); T.r['glow'] = ((1., .42, .10), .55, 1.1)
    T.r['points'] = {'head': ('head', tuple(C['head'] + [0, .06, .02])), 'chest': ('chest', (0, .80, .22)), 'mouth': ('gun', (0, .985, 1.16)), 'handR': ('match', tuple(e)), 'back': ('back2', (0, 1.15, -.80))}; return apart(T, 'match')


@make
def v_barr_ball():
    """What the gun has been given: as much ice as somebody."""
    T = Thing('v_barr_ball', 232, sat=.86, light=1.05, blood=.5, S=1024, out=256, scale=.44); g = T.g
    C = Clay(.0062); p = face(C, (0, .0, .055), 1.12, turn((-14, 20, 0)).T, .95, 0., .8, 1., (0, 1)); C.egg((0, 0, 0), (.150, .148, .150), None, .012, 1); [C.egg(g.normal(0, 1, 3) * .075, (.075, .07, .075), None, .03, 1) for _ in range(5)]
    V, F, N = C.skin(lambda V, N: .004 * nz(V, 22, 3)); v, f = fewer(V, F, 760); T.add((v, f, None), 'barr_mt_ice', fine=(V, N)); teeth(T, p, 1.12, .95, None, 7, gone_=.2)
    T.spot(p(0, -.02, .09), .085, (.11, .115, .13), .75, .8); T.spot(p(0, -.075, .08), .055, (.16, .012, .010), .8, .6)
    for i in range(7): d = unit(g.normal(0, 1, 3)); d[2] = -abs(d[2]) * .6; q = d * .135; T.add(lump(.026, g, q, .05, 1), 'barr_iron') if i % 2 else T.add(tube([q, q + d * .05, q + d * .09 + [0, .02, 0]], [.016, .012, .015], 5), 'bone')
    return T


def strands(V, F, N, wide=.030, deep=.0075, o=(0, 1.60, .10)):
    """The finer surface of flayed flesh: points close together, their normals bent over the strands, which run out from the withers (o) like a fan, up the neck and down to the elbow."""
    b = np.array([(1, 0, 0), (.5, .5, 0), (0, .5, .5), (.5, 0, .5), (.34, .33, .33), (.66, .17, .17), (.17, .66, .17), (.17, .17, .66)]); P = np.concatenate([np.einsum('j,ijk->ik', w, V[F]) for w in b]); n = np.concatenate([np.einsum('j,ijk->ik', w, N[F]) for w in b])
    def h(p): z, y = p[:, 2] - o[2], p[:, 1] - o[1]; r = np.hypot(z, y); a = np.arctan2(z, -y) + .10 * nz(p, 5, 3) + .035 * nz(p, 15, 4); q = np.abs(np.sin(a * math.pi * .42 / wide)); return deep * q ** .55 * np.clip(r / .30, .3, 1.5) + .0012 * nz(p, 42, 8)
    e = .0016; G = np.column_stack([(h(P + d) - h(P - d)) / (2 * e) for d in np.eye(3) * e]); n = n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9); G -= n * np.einsum('ij,ij->i', G, n)[:, None]; l = np.linalg.norm(G, axis=1, keepdims=True); G *= np.minimum(1, 1.1 / (l + 1e-9)); n = n - G; return P, n / np.linalg.norm(n, axis=1, keepdims=True)
def fringed(T, at, cloth, k=1., stuff='barr_drill', w=.060):
    """Shoulder pieces with what the frost left of their fringe: every strand is rooted in the edge of the plate, lies on the sleeve and hangs."""
    boards(T, at, k, stuff, fringe=False); ja = on(*cloth); g = T.g
    for q in 'LR':
        s = 1 if q == 'L' else -1; c = at['arm' + q] + V3(.024 * s, .046, -.004) * k; T.add(put((lambda m: (m[0] * [1, .42, 1], m[1], None))(lump(w * k, g, (0, 0, 0), .06, 2)), c), stuff, bone='arm' + q); L = []
        for i, a in enumerate(np.linspace(-1.75, 1.75, 17)):
            if (i * 7 + (q == 'R') * 3) % 17 in (2, 5, 6, 11, 12, 15): continue          # torn out
            r = V3(math.cos(a) * s, 0, math.sin(a)); x = V3(-math.sin(a) * s, 0, math.cos(a)) * .0068; l = g.uniform(.052, .080) * (1 if i % 4 else .55); P = [c + r * w * k * .90 + [0, .004, 0]]
            for j in range(2): y = P[-1] + unit(V3(r[0] * .10, -1, r[2] * .10) + g.normal(0, .05, 3)) * l / 2; m, n = ja(y); y = m + n * .009 if (y - m) @ n < .009 else y; P.append(y)
            P = np.array(P); L.append((np.vstack([P - x, P + x]), np.array([(0, 1, 3), (1, 4, 3), (1, 2, 4), (2, 5, 4)]), None))
        Vl, Fl, _ = many(L); T.add(backed(Vl, Fl), stuff, bone='arm' + q)
def czapka(T, p, k, tilt=(0, 0, 0), at_=(0, .058, -.006), bone='rhead', no='3'):
    """The lancers' cap: tight about the brow, a waist, and then a square lid that stands on its corner."""
    c = p(*at_); X = np.array([p(*(np.array(at_) + e)) - c for e in np.eye(3) * .1]); R = np.array([unit(x) for x in X]).T @ turn(tilt); n = 24; w = lambda V: np.asarray(V) * k @ R.T + c; sq = lambda a, q: 1 + q * (1 / max(abs(math.sin(a)), abs(math.cos(a))) - 1)
    def shell(S, stuff):
        V = np.array([V3(math.sin(a) * r * sq(a + math.pi / 4, q) * (1.0 if q < .5 else .97), y + lift * math.cos(a), math.cos(a) * r * sq(a + math.pi / 4, q)) for r, y, q, lift in S for a in np.linspace(0, TAU, n + 1)]); F = grid(None, n, len(S) - 1); m = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if m @ (V[0] * [1, 0, 1]) > 0 else F[:, ::-1]; T.add((w(V), F, None), stuff, bone=bone)
    shell([(.094, -.014, 0, 0), (.099, .0, 0, 0), (.099, .030, 0, 0), (.093, .068, .1, 0), (.082, .078, .25, 0)], 'barr_felt'); shell([(.084, .074, .25, 0), (.080, .100, .5, .004), (.098, .150, .9, .010), (.118, .196, 1, .016), (.124, .200, 1, .017), (.124, .212, 1, .018), (.116, .215, 1, .018), (.05, .211, 1, .010), (.001, .208, 1, 0)], 'barr_blue')
    for i in range(4): a = i * TAU / 4; d = V3(math.sin(a), 0, math.cos(a)); T.add(tube(w([d * .084 * 1.38 * .74 + [0, .082, 0], d * .100 * 1.2 + [0, .140, 0], d * .124 * 1.40 + [0, .206 + .018 * math.cos(a), 0]]), .0055 * k, 4), 'barr_drill', bone=bone)
    a = np.linspace(-.95, .95, 9); V = np.array([V3(math.sin(x) * r, y - .020 * math.cos(x) * t, math.cos(x) * r + .010 * t) for t, r, y in ((0, .098, .004), (.6, .125, -.006), (1, .142, -.016)) for x in a]); F = grid(None, 8, 2); T.add(backed(w(V), F), 'barr_tar', bone=bone)
    a = np.linspace(-.42, .42, 7); V = np.array([V3(math.sin(x) * (r + .004), y, math.cos(x) * (r + .004)) for y, r in ((.018, .101), (.050, .098), (.075, .092), (.105, .092)) for x in a * (1 if True else 1)]); T.add(backed(w(V), grid(None, 6, 3)), 'barr_brass', bone=bone); number(T, no, w([(0, .055, .103)])[0], .040 * k, (.05, .045, .04), .0050 * k, unit(X[0]), unit(X[1])); T.P[-1]['bone'] = bone
    f = w([(-.075, .20, .085), (-.085, .27, .090), (-.105, .32, .070), (-.150, .335, .045)]); T.add(tube(spline(f, 3), [.010, .016, .020, .022, .021, .018, .014, .010, .006, .003], 6, flat=.6), 'barr_belt', bone=bone)          # what is left of the plume
    return w


@make
def sewn_lancer():
    """They came back from the same charge in the same cart, and the surgeon had thread for one."""
    T = Thing('sewn_lancer', 233, body=1, sat=.86, light=1.02, blood=.30, height=2.72, scale=1.55, S=1024, out=1024, land=('hoar', .14)); g = T.g
    at, kin, tips = four([(1.36, -.66), (1.43, -.38), (1.39, -.04), (1.36, .30), (1.52, .58), (1.78, .82), (2.02, .94)], (1.66, 1.38), [(.10, 1.46, .36), (.17, 1.13, .56), (.175, .92, .36), (.175, .55, .41), (.18, .17, .41), (.185, .02, .54)], [(.13, 1.25, -.60), (.19, .96, -.44), (.17, .66, -.80), (.19, .17, -.79), (.195, .02, -.66)], [(0, 1.45, -.88), (0, 1.36, -1.04), (0, 1.12, -1.13), (0, .80, -1.13)], ((0, 1.86, 1.02), (0, 1.60, 1.30))); T.at, T.kin, T.tips = at, kin, tips; T.rig = 'quad'
    A = person(hips=(0, 1.55, -.08), spine=(0, 1.72, -.08), chest=(0, 1.93, -.05), neck=(0, 2.155, .005), head=(.015, 2.275, .050), clavL=(.05, 2.09, -.02), armL=(.195, 2.085, -.04), foreL=(.33, 1.84, .06), handL=(.15, 1.74, .27), armR=(-.195, 2.085, -.04), foreR=(-.40, 1.86, -.10), handR=(-.40, 1.72, .13), thighL=(.12, 1.48, -.06), shinL=(.36, 1.30, .20), footL=(.32, .92, .02))
    at.update(rider=A['hips'] + [0, .02, 0], rider2=V3(0, 1.80, -.07), rneck=A['neck'], rhead=A['head'], earL=V3(.055, 2.07, .90), earR=V3(-.055, 2.07, .90), lance=A['handR'], pennon=V3(0, 0, 0)); kin.update(rider='spine2', rider2='rider', rneck='rider2', rhead='rneck', earL='head', earR='head', lance='rhandR', pennon='lance')
    for q in 'LR': at.update({'rarm' + q: A['arm' + q], 'rfore' + q: A['fore' + q], 'rhand' + q: A['hand' + q]}); kin.update({'rarm' + q: 'rider2', 'rfore' + q: 'rarm' + q, 'rhand' + q: 'rfore' + q}); tips['rhand' + q] = A['hand' + q] + unit(A['hand' + q] - A['fore' + q]) * .10; tips['ear' + q] = at['ear' + q] * [1.5, 1, 1] + [0, .15, -.02]
    tips['rhead'] = A['head'] + [0, .22, .03]; ld = unit(V3(.03, .74, .67)); fist = A['handR'] + unit(A['handR'] - A['foreR']) * .062 + [0, -.010, .010]; at['lance'] = fist; at['pennon'] = fist + ld * 1.36; tips['pennon'] = at['pennon'] + V3(0, -.20, -.60); tips['lance'] = fist + ld * 1.95
    order = []; [order.append(b) for _ in range(9) for b in at if b not in order and (kin[b] is None or kin[b] in order)]; T.at = at = {b: at[b] for b in order}; T.kin = kin = {b: kin[b] for b in order}
    # ---- the horse: what the skin was put back on is not all horse
    C = Clay(.0125); N = {}; E = lambda c, r, k=.05, op=1, R=None: C.egg(V3(*c), np.array(r, float), R, k, op, '*'); L = lambda a, b, r0, r1, k=.035, op=1, flat=None: C.cap(V3(*a), V3(*b), r0, r1, k, op, '*', flat)
    E((0, 1.30, .28), (.225, .315, .30)); E((0, 1.22, .0), (.235, .285, .36), .08); E((0, 1.27, -.32), (.205, .235, .30), .08); E((0, 1.34, -.64), (.215, .215, .27), .08); L((0, 1.50, .34), (0, 1.50, -.70), .085, .095, .06); E((0, 1.55, .26), (.075, .09, .19), .06); E((0, 1.15, .52), (.175, .19, .13), .06)
    for a, b, r0, r1 in (((0, 1.33, .46), (0, 1.58, .70), .185, .140), ((0, 1.58, .70), (0, 1.80, .86), .140, .108), ((0, 1.62, .58), (0, 1.90, .84), .070, .055)): L(a, b, r0, r1, .06, flat=((1, 0, 0), .72))
    for s in (-1, 1):
        L((s * .11, 1.44, .30), (s * .175, 1.14, .54), .095, .100, .06); L((s * .175, 1.14, .54), (s * .185, .93, .38), .098, .078, .04); L((s * .180, .98, .40), (s * .175, .58, .41), .078, .040, .03); E((s * .175, .555, .418), (.043, .050, .048), .018); L((s * .175, .53, .41), (s * .18, .19, .41), .0290, .0270, .012); L((s * .176, .50, .388), (s * .18, .20, .386), .0165, .0165, .006); E((s * .18, .175, .405), (.036, .040, .040), .015); L((s * .18, .165, .415), (s * .183, .085, .475), .031, .036, .012)
        E((s * .12, 1.22, -.60), (.115, .235, .215), .06); L((s * .15, 1.16, -.54), (s * .185, .97, -.44), .130, .092, .05); L((s * .185, .99, -.46), (s * .172, .70, -.76), .090, .043, .04); L((s * .17, .86, -.62), (s * .17, .70, -.83), .030, .024, .02); E((s * .172, .665, -.795), (.041, .052, .050), .018); L((s * .174, .64, -.79), (s * .188, .20, -.785), .0320, .0285, .012); L((s * .174, .62, -.812), (s * .188, .21, -.808), .0170, .0165, .006); E((s * .188, .18, -.79), (.037, .041, .041), .015); L((s * .188, .17, -.78), (s * .193, .085, -.72), .032, .037, .012)
        # his thighs and his shins, under its hide: a knee, a bootleg, and the toe comes out again
        L(A['thighL'] * [s, 1, 1], A['shinL'] * [s * .76, 1, 1], .085, .066, .035); L(A['shinL'] * [s * .76, 1, 1], (s * .262, .98, .06), .062, .050, .025); E(A['shinL'] * [s * .79, 1, 1] + [0, .01, .02], (.050, .055, .055), .02)
        for i in range(8): z = .34 - i * .085; L((s * .06, 1.47, z), (s * (.226 - .004 * i), 1.24, z - .03), .008, .013, .022); L((s * (.226 - .004 * i), 1.24, z - .03), (s * .13, 1.02 + .008 * i, z + .02), .013, .009, .022)          # ribs
        E((s * .175, 1.44, -.58), (.034, .045, .075), .03); E((s * .20, 1.36, -.36), (.050, .10, .09), .05, -1)
    V, F, Nn = C.skin(lambda V, N: .0055 * nz(V, 9, 3) + .0022 * nz(V * [1, .4, 1], 34, 5)); v, f = fewer(V, F, 4420); mid = v[f].mean(1); w = .07 * nz(mid, 5, 9) + .030 * nz(mid, 16, 4)
    raw = (mid[:, 0] + w < -.055) & ((mid[:, 2] + w * 1.2 > .20) & (mid[:, 1] + w > .80)); raw |= (mid[:, 0] > .05) & (np.linalg.norm((mid - [.17, 1.20, -.62]) * [1, .8, 1], axis=1) + w * .9 < .20)
    ask = on(v, f); T.add((v, f[~raw], None), 'barr_mt_hide', bone='*', fine=(V, Nn)); fl = f[raw]; u = np.unique(fl); mp = np.full(len(v), -1); mp[u] = np.arange(len(u)); q = np.array([ask(x)[1] for x in v[u]]); grow = v[u] - q * .010; T.add((grow, mp[fl], None), 'barr_mt_flayed', bone='*', fine=strands(V - Nn * .010, F, Nn))
    # where the hide ends it curls away from what is under it
    ed = {}; [ed.setdefault(tuple(sorted((int(a), int(b)))), []).append(i) for i, t in enumerate(f) for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0]))]; rim = np.unique([x for e, i in ed.items() if len(i) == 2 and raw[i[0]] != raw[i[1]] for x in e]); g.shuffle(rim); lips = []; [T.spot(v[x], g.uniform(.024, .042), (.088, .056, .040), .80, .85) for x in rim[:110]]          # dry and brown where the air got at it first
    for x in rim[:46]: p, n = ask(v[x]); near = v[rim][np.argsort(np.linalg.norm(v[rim] - v[x], axis=1))[:7]]; t = near[-1] - near[0]; t = unit(t - n * (t @ n)); c = unit(np.cross(n, t)); m_ = mid[raw][np.argmin(np.linalg.norm(mid[raw] - v[x], axis=1))] - v[x]; c = c if c @ m_ < 0 else -c; h = g.uniform(.020, .045); l = g.uniform(.026, .050); lips.append((np.array([p - t * l - n * .006, p + t * l - n * .006, p - t * l * .8 + n * h * .55 + c * h * .2, p + t * l * .7 + n * h * .55 + c * h * .2, p + n * h + c * h * .9 + t * g.uniform(-.01, .01)]), np.array([(0, 1, 2), (1, 3, 2), (2, 3, 4)]), None))
    Vl, Fl, _ = many(lips); T.add(backed(Vl, Fl), 'barr_mt_hide', bone='*')
    for a, b, k_ in (((-.12, 1.34, .66), (-.09, 1.70, .82), 5), ((-.20, 1.10, .46), (-.13, 1.42, .28), 5)):
        for i in range(k_): o = V3(0, (i - k_ / 2) * .030, (i - k_ / 2) * -.034); P = [ask(x + o)[0] + ask(x + o)[1] * -.004 for x in np.linspace(a, b, 5)]; T.add(tube(P, [.005, .012, .014, .011, .004], 5), 'barr_mt_flayed' if i % 2 else 'barr_mt_fat', bone='*')
    for p_, r in (((-.2, 1.2, .5), .16), ((-.12, 1.6, .74), .10), ((-.21, 1.35, .30), .10), ((-.19, .95, .40), .07)): p, n = ask(V3(*p_)); T.spot(p, r, (.17, .030, .022), .55, .42)
    # ---- the head: a horse's on the left, and on the right what a horse's is
    H = at['head']; W = lambda x, y, z: H + [x, y, z]; C = Clay(.0068); e = lambda c, r, k=.02, op=1: C.egg(W(*c), np.array(r, float), None, k, op, 'head'); l = lambda a, b, r0, r1, k=.02, op=1, flat=None: C.cap(W(*a), W(*b), r0, r1, k, op, 'head', flat)
    l((0, -.01, .00), (0, -.05, .12), .085, .092, .03); l((0, -.05, .11), (0, -.27, .335), .084, .050, .03, flat=((1, 0, 0), .86)); e((0, -.305, .375), (.052, .050, .060), .02); e((0, -.335, .400), (.044, .030, .046), .012); l((0, -.12, -.03), (0, -.05, .05), .080, .080, .04)
    for s in (-1, 1):
        e((s * .046, -.14, .085), (.034, .090, .085), .025); l((s * .060, -.045, .150), (s * .050, -.150, .215), .015, .010, .015); e((s * .072, -.040, .115), (.018, .021, .025), .008, -1); e((s * .062, -.040, .113), (.019, .019, .021), .003); l((s * .075, -.018, .090), (s * .068, -.022, .145), .011, .010, .010); e((s * .036, -.292, .412), (.012, .020, .013), .006, -1); l((s * .030, -.272, .400), (s * .047, -.305, .398), .008, .008, .008); e((s * .066, -.105, .180), (.020, .036, .040), .02, -1)
    e((0, -.352, .385), (.060, .0075, .062), .006, -1); hv, hf, hn = C.skin(lambda V, N: .002 * nz(V, 30, 6)); v2, f2 = fewer(hv, hf, 1250); m2 = v2[f2].mean(1); bone_ = (m2[:, 0] + .018 * nz(m2, 14, 3) < -.012) & (m2[:, 1] < H[1] + .05) & (m2[:, 2] + .02 * nz(m2, 9, 6) > H[2] + .02)
    T.add((v2, f2[~bone_], None), 'barr_mt_hide', bone='head', fine=(hv, hn)); T.add((v2 + (np.array([0, -.15, .19]) + H - v2) * [.10, .03, .02] * (v2[:, :1] < H[0]), f2[bone_], None), 'bone', bone='head', fine=(hv, hn)); T.spot(W(-.075, -.040, .115), .040, (.030, .016, .014), .95, .8); T.spot(W(.068, -.040, .118), .017, (.40, .42, .44), .95, .16); T.spot(W(.070, -.040, .122), .006, (.02, .02, .025), 1, .16); T.spot(W(-.05, -.10, .20), .05, (.13, .03, .022), .6, .6); [T.spot(W(s * .038, -.292, .420), .018, (.05, .014, .014), .9, .5) for s in (-1, 1)]
    C = Clay(.0068); JW = at['jaw']; j = lambda a, b, r0, r1, k=.015, op=1: C.cap(V3(*a), V3(*b), r0, r1, k, op, 'jaw')
    for s in (-1, 1): j((s * .062, 1.87, 1.00), (s * .052, 1.735, 1.075), .026, .030); j((s * .052, 1.735, 1.075), (s * .026, 1.632, 1.275), .028, .019)
    j((-.024, 1.632, 1.275), (.024, 1.632, 1.275), .021, .021); C.egg(V3(0, 1.615, 1.325), np.array([.036, .020, .044]), None, .02, 1, 'jaw'); jv, jf, jn = C.skin(); v3, f3 = fewer(jv, jf, 420); T.add((v3, f3, None), 'bone', bone='jaw', fine=(jv, jn)); T.add(tube(spline([(.01, 1.72, 1.10), (.015, 1.668, 1.22), (.03, 1.652, 1.31), (.075, 1.60, 1.335), (.085, 1.535, 1.315)], 3), [.018, .022, .025, .026, .026, .025, .025, .024, .023, .021, .018, .013, .006], 7, flat=.45), 'barr_mt_flayed', bone='jaw')
    for s in (-1, 1):
        for i in range(6): t = i / 5; p = W(s * (.044 - .010 * t), -.215 - .040 * t, .215 + .080 * t); T.add(tube([p, p + [0, -.026, -.006], p + [0, -.034, -.006]], [.0115, .0100, .0060], 5, flat=.7), 'tooth', bone='head')
    for i in range(5): x = (i - 2) * .0165; p = W(x, -.338, .432 - abs(x) * .5); T.add(tube([p, p + [0, -.026, .010], p + [0, -.034, .013]], [.0085, .0085, .0055], 5, flat=.6), 'tooth', bone='head'); p = V3(x, 1.634, 1.352 - abs(x) * .6); T.add(tube([p, p + [0, .024, .010], p + [0, .031, .013]], [.0085, .0080, .0050], 5, flat=.6), 'tooth', bone='jaw')
    for s, t in ((1, 1.), (-1, .55)): b = at['ear' + ('L' if s > 0 else 'R')]; T.add(backed(*[x for x in tube([b + [0, -.03, .01], b + [s * .012, .045 * t, .002], b + [s * .024, .105 * t, -.010], b + [s * .030, .155 * t, -.022]], [.020, .031, .023, .003], 7, flat=.55)][:2]), 'barr_mt_hide', bone='earL' if s > 0 else 'earR')
    # its throat was cut on the ice, to be kind; it was not deep enough
    for i in range(7): x = (i - 3) / 3; p, n = ask(V3(x * .10, 1.50 + .02 * abs(x), .90)); T.add(lump((.024, .013, .018), g, p - n * .001, .2, 1), 'barr_mt_flayed', bone='neck')
    p, n = ask(V3(0, 1.50, .95)); bleed(T, p, (0, -1, -.3), .06, .34, 6); T.spot(p, .10, (.15, .014, .010), .8, .4)
    # ---- mane and tail, frozen together in locks
    for i in range(17):
        t = i / 16; b = V3(0, 1.62 + .44 * t, .36 + .60 * t) + [0, .015 + .02 * math.sin(t * 3.1), -.035]; p, n = ask(b); p = p if t < .85 else W(0, .075, -.03 + .05 * (t - .85) / .15); l_ = g.uniform(.20, .34) * (1.05 - .3 * t); s = 1 if i % 5 else -1; o = g.uniform(-.05, .05); P = [p - n * .015, p + [s * .035, .040, -.01], p + [s * (.10 + .01 * math.sin(i)), -.02, o * .5], p + [s * (.135 + .02 * math.sin(i * 2.)), -l_ * .55, o], p + [s * (.125 + .02 * math.sin(i * 3.)), -l_, o * 1.5]]; T.add(tube(spline(P, 2), [.020, .029, .032, .032, .030, .026, .021, .013, .003], 4, flat=.45), 'barr_mt_mane', bone='neck' if t < .35 else 'neck2' if t < .8 else 'head')
        if i % 4 == 1: T.add(tube([P[-1] + [0, .06, 0], P[-1], P[-1] + [0, -.07, 0]], [.006, .009, .001], 4), 'barr_ice', bone='neck' if t < .35 else 'neck2' if t < .8 else 'head')
    for i in range(3): p = W((i - 1) * .025, .070, .04); T.add(tube([p, p + [(i - 1) * .02, .0, .05], p + [(i - 1) * .03 + .01, -.07, .085], p + [(i - 1) * .02 + .015, -.14, .105]], [.013, .017, .014, .003], 5, flat=.5), 'barr_mt_mane', bone='head')
    tl = [at['tail1'] + [0, -.01, .06], at['tail1'], at['tail2'], at['tail3'], tips['tail3']]
    for i in range(7): a = i / 7 * TAU; r = .030 if i else 0; e_ = g.uniform(.80, 1.10); P = spline([x + V3(math.cos(a), 0, math.sin(a) * .8) * r * k_ * (1 + .3 * math.sin(i * 2.)) + [0, -(e_ - 1) * .3 * (j_ / 4) ** 2, 0] for j_, (x, k_) in enumerate(zip(tl, (.6, .9, 1.7, 2.3, 1.6)))], 2); T.add(tube(P, [.018, .024, .029, .033, .034, .033, .029, .020, .004], 4, flat=.6), 'barr_mt_mane', bone='*')
    [T.spot((x_ * .177, y_, z_), r_, (.055, .050, .055), .75, .8, (x_ * .185, .12, z2)) for x_ in (-1, 1) for y_, z_, z2, r_ in ((.60, .41, .42, .075), (.70, -.80, -.77, .078))]; T.spot((.03, 1.70, 1.10), .026, (.075, .022, .035), .95, .5, (.085, 1.54, 1.32)); T.spot(W(.0, -.32, .40), .055, (.06, .052, .056), .55, .7)
    # ---- hooves, and what the smith left on them
    for b, z in (('paw', .475), ('foot', -.72)):
        for s, q_ in ((1, 'L'), (-1, 'R')): c = V3(s * .186, 0, z + .025); hv_, hf_, hu = lathe([(.001, .004), (.066, .004), (.068, .020), (.049, .094), (.030, .100), (.001, .100)], 12); hv_ = hv_ + np.column_stack([0 * hv_[:, 0], 0 * hv_[:, 0], (.10 - hv_[:, 1]) * .38]); T.add((hv_ + c - [0, 0, .010], hf_, hu), 'barr_mt_hoof', bone=b + q_); T.add(tube([c + [math.sin(x) * .060, .012, math.cos(x) * .062 + .026] for x in np.linspace(-2.3, 2.3, 9)], .013, 4, flat=.8), 'barr_iron', bone=b + q_)
    # its right knee is a bit of a lance, bound on
    T.pole((-.205, .60, .455), (-.212, .20, .44), .017, .015, 'barr_deal', 'handR', bow=.003); [T.coil((-.186, y_, .415), (0, 1, 0), (.056, .062), 2.4, .012, bone='handR', n=9) for y_ in (.49, .26)]
    # the belly has been opened, emptied and filled: straw, and coarse thread down the middle and down the flank
    for P, n_, w_ in (([(.10, .985, .30), (.13, .955, .05), (.12, 1.02, -.25)], 12, .0085), ([(.235, 1.42, -.18), (.26, 1.20, -.20), (.22, 1.04, -.16)], 8, .0085), ([(-.17, 1.40, -.05), (-.24, 1.25, -.14), (-.21, 1.10, -.24), (-.14, 1.04, -.36)], 9, .0085), ([(.03, 1.54, .74), (.10, 1.50, .66), (.15, 1.40, .52)], 7, .008)): T.stitches(P, ask, n_, .062, w_, '*', 'barr_mt_thread'); [T.spot(ask(x)[0], .018, (.05, .018, .016), .85, .7) for x in spline(P, 5)]
    for c, d, n_, l_ in (((.13, .985, .06), (.3, -1, .05), 16, .20), ((.245, 1.19, -.19), (1, -.35, -.1), 10, .13), ((-.235, 1.24, -.15), (-1, -.4, 0), 12, .15), ((.14, 1.42, .54), (.8, -.4, .5), 9, .13), ((.18, 1.0, -.45), (.7, -.7, .2), 8, .12)): p, n = ask(V3(*c)); T.straw(p - n * .01, unit(V3(*d)), n_, l_, .009, stuff='straw', bone='*', open_=.7, r=.022, droop=.35)
    # ---- the shabraque, faded, with his number on the corner
    nu, nv = 10, 7; S_ = []
    for j_ in range(nv + 1):
        for i in range(nu + 1): x = (i / nu - .5) * 2; z = -.20 - .60 * j_ / nv - .14 * abs(x) ** 2 * (j_ / nv); a = abs(x); drop = a * (.56 + .13 * j_ / nv + .03 * math.sin(j_ * 2.1 + i)); s = math.copysign(1, x) if x else 0; y_ = 1.62 - max(0, drop - .13) * .96; xx = s * min(drop, .20 + .05 * a) if a else 0; p, n = ask(V3(xx, y_, z)); S_.append(p + n * (.016 + .010 * a) + (V3(s * .05, -.03, 0) * max(0, a - .72) / .28))
    S_ = np.array(S_); F_ = grid(None, nu, nv); c = np.cross(S_[F_[0, 1]] - S_[F_[0, 0]], S_[F_[0, 2]] - S_[F_[0, 0]]); mm = S_[F_].mean(1); F_ = F_ if sum(np.einsum('ij,ij->i', np.cross(S_[F_[:, 1]] - S_[F_[:, 0]], S_[F_[:, 2]] - S_[F_[:, 0]]), mm - [0, 1.2, -.45])) > 0 else F_[:, ::-1]; keep = nz(mm, 10, 8) * .5 + np.abs(mm[:, 0]) * 1.1 + (-.5 - mm[:, 2]) * .5 < .52; F_ = F_[keep]; T.add(backed(S_, F_), 'barr_mt_blue', bone='*'); eg = {}; [eg.setdefault(tuple(sorted((int(a), int(b)))), []).append(0) for t in F_ for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0]))]
    [T.spot(S_[a], g.uniform(.024, .046), (.034, .027, .024), .92, .95, S_[b]) for (a, b), n in eg.items() if len(n) == 1 and S_[a][2] + S_[b][2] < -.60]          # the fire they rode through has had its edge
    for i in range(34): a = S_[g.integers(nu + 1, len(S_))]; low = np.clip((1.52 - a[1]) / .36, .15, 1); T.spot(a + g.normal(0, .03, 3), g.uniform(.018, .075) * (.5 + low), (.105, .084, .062), .35 + .45 * low, .95)          # what the hooves threw up
    for i in (1, nu - 1): P = np.array([S_[j_ * (nu + 1) + i] for j_ in range(1, nv)]); o = np.array([ask(p)[1] for p in P]) * .007; T.add(tube(P + o, .021, 4, flat=.35), 'barr_brass', bone='*')
    P = np.array([S_[(nv - 1) * (nu + 1) + i] for i in range(1, nu)]); T.add(tube(P + np.array([ask(p)[1] for p in P]) * .007, .021, 4, flat=.35), 'barr_brass', bone='*')
    for s in (-1, 1): p, n = ask(V3(s * .22, 1.36, -.60)); p = p + n * .036; number(T, '3', p, .16, (.62, .47, .20), .016, V3(0, 0, -s), unit(V3(0, 1, 0) - n * n[1]))
    # ---- the rider, as far as there is one
    n0 = len(T.P); B = {('r' + b if b[:-1] in ('arm', 'fore', 'hand') else b): x for b, x in A.items()}; M_ = man(T, A, wide=.98, deep=.98, gaunt=.95, bulk=1., k=.98, tris=1900, stuff=SKIN, head=dict(mouth=1.0, nose=.35, eyes=0, gaunt=1.1, ears=(1, 1), jaw=1.05, long=1.05, R=turn((6, 14, 7)).T), hands=dict(L=dict(curl=.85, splay=.04), R=dict(curl=.95, splay=.02)), feet=None, legs='', claws=.003, seed=21); p, hk, m = M_.head; bare(T, lambda V: (V[:, 1] > A['neck'][1] - .01) & (np.abs(V[:, 0]) < .13) | (np.linalg.norm(V - A['handL'], axis=1) < .15) | (np.linalg.norm(V - A['handR'], axis=1) < .15), n0); teeth(T, p, hk, m, n=8, gone_=.15)
    J_ = jacket(T, A, trunk=(.032, .024, .030), arms=(.074, .058, .052), wide=.98, folds=.008, tris=1200, seed=22, rest=(.94, 1.)); collar(T, A, k=A['neck'][1] / 1.56 * .72 if False else 1.); cuffs(T, A, .054, .080); fringed(T, A, J_)
    ja = on(*J_); hit = lambda x, y_: (lambda h_: h_[0][2] if h_[0] is not None else ja(V3(x, y_, .1))[0][2])(ja.tree.ray_cast(Vector((x, y_, .8)), Vector((0, 0, -1))))
    for s in (-1, 1):          # the plastron: two halves in the other cloth, wide on the chest and narrow at the waist
        X = []
        for t in np.linspace(0, 1, 6): y_ = 2.075 - .335 * t; w_ = .118 - .050 * t ** 1.4; X += [V3(s * x, y_, hit(s * x, y_) + .013) for x in np.linspace(.004, w_, 4)]
        X = np.array(X); f_ = grid(None, 3, 5); c = np.cross(X[f_[0, 1]] - X[f_[0, 0]], X[f_[0, 2]] - X[f_[0, 0]]); f_ = f_ if c[2] > 0 else f_[:, ::-1]; T.add(backed(X, f_), 'barr_drill', bone='rider2'); [T.add(lump((.011, .011, .007), g, X[i * 4 + 2 + (i < 4)] + [0, 0, .006], 0, 1), 'barr_brass', bone='rider2') for i in range(1, 5)]
    band(T, *J_, [V3(.13, 2.12, -.1), V3(.04, 1.98, -.4), V3(-.09, 1.80, -.4), V3(-.17, 1.70, -.05)], .045, .005, 'barr_belt', k=3)
    hat = czapka(T, p, hk, (7, 0, 9)); T.add(tube(spline([hat([(s_, y_, z_)])[0] for s_, y_, z_ in ((.094, .0, .02), (.082, -.085, .035), (.030, -.165, .055), (-.030, -.168, .055), (-.082, -.085, .035), (-.094, .0, .02))], 2), .0075, 4, flat=.5), 'barr_brass', bone='rhead')
    for s in (-1, 1): e_ = [p(s * (.030 + x), -.001 + .004 * math.sin(x * 90), .083) for x in (-.017, -.0055, .006, .0165)]; T.add(tube(e_, .0030, 4), 'barr_mt_thread', bone='rhead'); [T.add(tube([q_ + [0, .013, .001], q_ + [0, 0, .008], q_ + [0, -.013, .001]], .0026, 4), 'barr_mt_thread', bone='rhead') for q_ in e_]; T.spot(e_[1], .026, (.10, .030, .026), .8, .5)
    for i in range(n0, len(T.P)):
        b = T.P[i]['bone'] or ''
        if b == 'head': T.P[i]['bone'] = 'rhead'
        elif b == 'neck': T.P[i]['bone'] = 'rneck'
        elif b in ('chest', 'spine', 'hips'): T.P[i]['bone'] = 'rider2'
        elif b[:-1] in ('arm', 'fore', 'hand', 'clav'): T.P[i]['bone'] = ('r' + b).replace('rclavL', 'rider2').replace('rclavR', 'rider2')
    # where he ends and it begins: a rim of flesh drawn up over his belt, and thread as thick as a finger
    ring = []; m_ = 16
    for i in range(m_ + 1): a = i / m_ * TAU; d = V3(math.sin(a), 0, math.cos(a)); lo, n = ask(V3(0, 1.50, -.08) + d * [.26, 0, .30]); up_ = ja(V3(0, 1.665, -.08) + d * .3); ring.append((lo + n * .002, lo * .45 + (up_[0] + up_[1] * .014) * .55 + [0, -.012, 0] + d * .010, up_[0] + up_[1] * (.012 + .004 * math.sin(i * 2.7)) + [0, .012 * math.sin(i * 1.9), 0]))
    R_ = np.array([[r[j_] for r in ring] for j_ in range(3)]).reshape(-1, 3); f_ = grid(None, m_, 2); mm = R_[f_].mean(1); f_ = f_ if np.einsum('ij,ij->i', np.cross(R_[f_[:, 1]] - R_[f_[:, 0]], R_[f_[:, 2]] - R_[f_[:, 0]]), mm - [0, 1.45, -.08]).sum() > 0 else f_[:, ::-1]; T.add(backed(R_, f_), 'barr_mt_flayed', bone='spine2>rider')
    for i in range(m_):
        lo, md, hi = ring[i]; o = unit((lo + hi) / 2 - [0, (lo + hi)[1] / 2, -.08]); x = V3(math.cos(i / m_ * TAU), 0, -math.sin(i / m_ * TAU)) * (.018 if i % 2 else -.012); T.add(tube([hi + [0, .040, 0] - o * .012, hi + [0, .022, 0] + o * .012, md + o * .014 + x * .5, lo * .75 + md * .25 + o * .012 + x, lo * .9 + md * .1 - o * .012 + x], .0092, 4), 'barr_mt_thread', bone='spine2>rider'); T.spot(hi + [0, .035, 0], .020, (.10, .016, .014), .8, .5)
    for s in (-1, 1):
        nt = len(T.P); t = A['footL'] * [s * .92, 1, 1] + [0, .02, .10]; q_, n = ask(t); T.add(tube([q_ - n * .06, q_ + n * .02 + [0, -.01, .02], q_ + n * .05 + [0, -.03, .07], q_ + n * .06 + [0, -.045, .12], q_ + n * .06 + [0, -.05, .145]], [.050, .050, .046, .038, .014], 8, flat=.72), 'boots', bone='*'); T.stitches([q_ + [0, .06, -.04], q_ + [0, .075, .03], q_ + [0, .02, .075]], ask, 5, .04, .007, '*', 'barr_mt_thread'); T.spot(q_, .075, (.13, .018, .015), .8, .5); [T.P[i].__setitem__('as', q_) for i in range(nt, len(T.P))]          # they go with the hide they come out of
    # ---- reins, bit, headstall: a rein is a strap from the bit to his fist, and every cut across it goes as one, or it is drawn out into a sail when he throws up his hand
    for s in (-1, 1): bit = W(s * .062, -.275, .335); T.add(tube([bit + [0, 0, .026 * math.cos(x)] + V3(0, .026 * math.sin(x), 0) for x in np.linspace(0, TAU, 9)], .006, 4, False), 'barr_iron', bone='head'); rn = np.array(spline([bit, bit * .5 + A['handL'] * .5 + [s * .11, -.10, .02], A['handL'] + unit(A['handL'] - A['foreL']) * .06], 5)); rv = tube(rn, .0085, 4, flat=.5); i_ = np.linalg.norm(rv[0][:, None] - rn[None], axis=2).argmin(1) / (len(rn) - 1); rw = np.zeros((len(i_), len(at))); rw[:, list(at).index('head')] = 1 - i_; rw[:, list(at).index('rhandL')] = i_; T.add(rv, 'barr_tar', bone='*', W=rw); T.add(tube(spline([bit, W(s * .083, -.14, .13), W(s * .092, -.02, .02), W(s * .055, .075, -.01), W(0, .088, -.012)], 3), .010, 4, flat=.4), 'barr_tar', bone='head')
    T.add(tube(spline([W(-.098, -.03, .06), W(-.066, .030, .115), W(0, .046, .140), W(.066, .030, .115), W(.098, -.03, .06)], 2), .010, 4, flat=.4), 'barr_tar', bone='head'); T.add(tube([W(-.066, -.185, .225), W(-.05, -.135, .275), W(0, -.118, .292), W(.05, -.135, .275), W(.066, -.185, .225)], .010, 4, flat=.4), 'barr_tar', bone='head'); T.add(lump((.022, .022, .009), g, W(0, .040, .150), 0, 1), 'barr_brass', bone='head')
    # ---- the lance: ash, a blade like a willow leaf, and a pennon that froze in the wind of the last charge
    b0 = fist - ld * .98; T.add(tube([b0, fist - ld * .5, fist, fist + ld * .8, fist + ld * 1.64], [.022, .026, .027, .024, .018], 8), 'barr_mt_ash', bone='lance'); T.add(tube([b0 - ld * .07, b0 - ld * .02, b0 + ld * .05], [.004, .025, .026], 7), 'barr_iron', bone='lance'); T.coil(fist, ld, .030, 3.2, .015, bone='lance', n=7); tip = fist + ld * 1.62; s_ = unit(np.cross(ld, [0, 1, 0])); T.add(tube([tip - ld * .10, tip, tip + ld * .05, tip + ld * .12, tip + ld * .21, tip + ld * .33], [.020, .021, .014, .036, .027, .0008], 4, flat=.42), 'barr_steel', bone='lance'); T.spot(tip + ld * .26, .05, (.16, .016, .012), .8, .4, tip + ld * .08); [T.spot(tip - ld * (.02 + .16 * i), .05, (.155, .026, .018), .92 - .10 * i, .55, tip - ld * (.18 + .16 * i)) for i in range(5)]
    o0 = fist + ld * 1.54; dn = unit(V3(0, -.34, -1)); nu, nv = 9, 4; Q = []
    for j_ in range(nv + 1):
        for i in range(nu + 1): t = i / nu; y_ = j_ / nv; cut = 1 - .34 * (1 - abs(2 * y_ - 1)); Q.append(o0 - ld * (.40 * y_) * (1 - .15 * t) + dn * (.74 * t * cut) + V3(1, 0, 0) * (.062 * math.sin(t * 7.5 + y_ * 1.3) * (t ** .6)) + [0, -.05 * t * t, 0])
    Q = np.array(Q); f_ = grid(None, nu, nv); up_ = Q[f_].mean(1); half = ((f_ // (nu + 1)).max(1) <= nv // 2); T.add(backed(Q, f_[~half]), 'barr_mt_blue', bone='pennon'); T.add(backed(Q, f_[half]), 'barr_drill', bone='pennon'); [T.add(tube([o0 - ld * d_ + s_ * .016, o0 - ld * d_ - s_ * .016], .008, 4), 'barr_mt_thread', bone='lance') for d_ in (.0, .20, .40)]
    for i in range(2, nu + 1, 2): b = Q[nv * (nu + 1) + i]; l_ = g.uniform(.05, .12); T.add(tube([b + [0, .012, 0], b - [0, l_ * .4, 0], b - [0, l_, 0]], [.011, .008, .001], 5), 'barr_ice', bone='pennon')
    bleed(T, (0, 1.70, .06), (0, -1, 0), .07, .22, 5); bleed(T, (.0, 2.14, .08), (0, -1, 0), .045, .20, 4); [bleed(T, A['hand' + q_], (0, -1, .2), .035, .08, 2) for q_ in 'LR']
    T.r['points'] = {'head': ('rhead', tuple(A['head'] + [0, .06, .02])), 'chest': ('chest', (0, 1.32, .30)), 'mouth': ('head', (0, 1.67, 1.40)), 'tip': ('lance', tuple(tip + ld * .3)), 'handR': ('rhandR', tuple(fist))}; return apart(T, 'lance', 'pennon', seam=n0)
