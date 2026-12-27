"""The skeletons of the animals, in metres, as measured with look.py: x to its left, y up, z forward. For four-legged ones only the left legs are written; the right ones are the
same seen in a mirror, and every joint below the belly is then moved into the middle of the limb it is in. Tails are traced along their own middle."""
import numpy as np

def part(n):                                                                                     # which piece of a carcass a bone belongs to (game/gibs.js)
    if n[-1] in 'LR':
        if n[:-1] in ('clav', 'arm', 'fore', 'hand', 'paw'): return 'arm' + n[-1]
        if n[:-1] in ('thigh', 'shin', 'hock', 'foot'): return 'leg' + n[-1]
    return 'head' if n[:3] in ('hea', 'jaw', 'ear') or n in ('neck2', 'neck3') else 'torso'

def quad(trunk, nose, fore, hind, ears=None, tail=None, jaw=None, headx=(0, 0), snap=.45, fat=.055, stand=None, **o):
    """trunk: heights and lengths of hips, spine, spine2, chest, neck..., head. fore: shoulder blade, shoulder, elbow, wrist, ball, tip. hind: hip, knee, hock, ball, tip."""
    names = ['hips', 'spine', 'spine2', 'chest', 'neck', 'neck2', 'head'] if len(trunk) == 7 else ['hips', 'spine', 'spine2', 'chest', 'neck', 'head']
    def build(F):
        B, tips, chain = [], {}, dict(zip(names, names[1:])); belly = snap * trunk[0][0]
        for i, (n, (y, z)) in enumerate(zip(names, trunk)): B.append((n, names[i - 1] if i else None, np.array([headx[0] * max(0, i - len(names) + 3) / 2, y, z])))
        tips['head'] = np.array([headx[1], *nose])
        if jaw: B.append(('jaw', 'head', jaw[0])); tips['jaw'] = jaw[1]
        for s, sg in (('L', 1), ('R', -1)):
            if ears:
                e = [np.array(p) * [sg, 1, 1] for p in (ears if isinstance(ears, list) else ears[s])]
                for k in range(len(e) - 1): nm = 'ear' + ('' if k == 0 else str(k + 1)) + s; B.append((nm, 'head' if k == 0 else 'ear' + s, e[k])); tips[nm] = e[k + 1]
            for limb, L, root in ((('clav', 'arm', 'fore', 'hand', 'paw'), fore, 'chest'), (('thigh', 'shin', 'hock', 'foot'), hind, 'hips')):
                J = [np.array(p) * [sg, 1, 1] for p in L]
                for k in range(len(J) - 1):
                    if J[k][1] < belly: J[k] = F.ring(J[k])
                J[-1] = J[-2] + (J[-1] - np.array(L[-2]) * [sg, 1, 1])
                for k, n in enumerate(limb): B.append((n + s, (limb[k - 1] + s) if k else root, J[k])); chain[n + s] = limb[k + 1] + s if k + 1 < len(limb) else None
                tips[limb[-1] + s] = J[-1]
        if tail:
            n = tail[2]; T = F.trace(tail[0], tail[1], n)
            for k in range(n): B.append((f'tail{k + 1}', f'tail{k}' if k else 'hips', T[k])); chain[f'tail{k + 1}'] = f'tail{k + 2}'
            tips[f'tail{n}'] = T[-1]
        f = {'hips': fat, 'spine': fat, 'spine2': fat, 'chest': fat, 'neck': fat * .8, 'neck2': fat * .6, 'head': fat * .8}
        for s in 'LR': f.update({'clav' + s: fat * .45, 'arm' + s: fat * .6, 'thigh' + s: fat * .75, 'fore' + s: fat * .15, 'shin' + s: fat * .2})
        f.update(o.get('fats', {}))
        return {'kind': 'quad', 'bones': B, 'tips': tips, 'chain': chain, 'fat': f, 'regions': part, **{k: o[k] for k in ('cuts', 'heat', 'res', 'sharp', 'smooth', 'loose', 'after', 'also') if k in o}}
    return {'build': build, **({'stand': stand} if stand else {})}

def ridden(animal, *who):
    """What is stuck in a beast and may move by itself one day: (name, the bone it sits on, joint, tip). Weights: tools/borrow/wildfoes.py."""
    plain = animal['build']
    def build(F): S = plain(F); S['bones'] = [*S['bones'], *((n, b, np.array(j, float)) for n, b, j, _ in who)]; S['tips'] = {**S['tips'], **{n: np.array(t, float) for n, _, _, t in who}}; S['cold'] = [n for n, *_ in who]; return S
    return {**animal, 'build': build}

BEASTS = {
    'beast_stag': quad([(1.00, -.44), (1.02, -.24), (1.01, -.02), (1.00, .18), (1.06, .32), (1.20, .42), (1.36, .46)], (1.30, .74), [(.07, 1.08, .24), (.11, .86, .38), (.13, .72, .25), (.14, .43, .29), (.17, .12, .29), (.18, .02, .38)], [(.10, .92, -.42), (.13, .71, -.36), (.15, .50, -.60), (.17, .12, -.62), (.18, .02, -.52)], ears=[(.10, 1.40, .47), (.33, 1.50, .45)], tail=((0, 1.03, -.59), (.09, .63, -.77), 3), res=190, also={'head': [q for s in (1, -1) for q in (((s * .05, 1.46, .47), (s * .20, 1.57, .47), .012), ((s * .20, 1.57, .47), (s * .33, 1.65, .47), .012), ((s * .33, 1.65, .47), (s * .33, 1.74, .68), .01), ((s * .07, 1.5, .5), (s * .09, 1.6, .5), .012))]}),
    'beast_doe': quad([(.78, -.30), (.80, -.16), (.80, .0), (.78, .13), (.82, .24), (.95, .32), (1.07, .35)], (1.02, .57), [(.05, .85, .17), (.08, .66, .27), (.09, .56, .17), (.10, .35, .205), (.12, .10, .20), (.13, .01, .26)], [(.07, .74, -.30), (.09, .57, -.24), (.10, .40, -.43), (.12, .10, -.42), (.14, .01, -.35)], ears=[(.065, 1.13, .37), (.16, 1.29, .34)], tail=((0, .81, -.44), (0, .48, -.57), 3)),
    'beast_rabbit': quad([(.115, -.055), (.128, -.028), (.130, .0), (.125, .03), (.145, .05), (.172, .066)], (.185, .128), [(.018, .140, .035), (.024, .108, .062), (.026, .088, .045), (.027, .035, .054), (.028, .012, .058), (.030, .006, .073)], [(.022, .115, -.055), (.032, .075, -.035), (.030, .050, -.073), (.028, .014, -.064), (.032, .006, -.045)], ears=[(.012, .215, .062), (.025, .255, .06), (.044, .297, .045)], tail=((0, .108, -.092), (0, .045, -.12), 2)),
    'beast_rat': quad([(.125, -.075), (.133, -.045), (.133, -.01), (.128, .025), (.138, .055), (.146, .08)], (.145, .133), [(.015, .145, .02), (.022, .10, .045), (.024, .078, .02), (.026, .028, .022), (.027, .008, .022), (.03, .002, .04)], [(.018, .115, -.07), (.028, .072, -.055), (.03, .036, -.09), (.032, .008, -.078), (.034, .002, -.062)], ears=[(.022, .165, .078), (.035, .183, .074)], tail=((-.005, .098, -.105), (-.097, -.013, -.046), 6), stand=(0, (-.027, -.0135, 0))),
    'beast_cat_black': quad([(.185, -.075), (.195, -.045), (.195, .0), (.195, .06), (.215, .10), (.245, .13), (.265, .15)], (.262, .215), [(.02, .215, .09), (.028, .165, .135), (.030, .125, .105), (.034, .045, .113), (.034, .016, .118), (.036, .008, .14)], [(.022, .175, -.07), (.034, .125, -.045), (.034, .066, -.102), (.036, .016, -.082), (.038, .008, -.062)], ears={'L': [(.03, .300, .168), (.03, .338, .18)], 'R': [(.044, .300, .165), (.05, .338, .165)]}, headx=(-.006, -.018), tail=((0, .19, -.092), (.005, .012, -.205), 6)),
    'beast_cat_tabby': quad([(.215, -.055), (.225, -.02), (.225, .04), (.22, .095), (.24, .145), (.255, .17), (.27, .19)], (.262, .258), [(.022, .235, .12), (.03, .18, .175), (.034, .135, .135), (.034, .05, .135), (.034, .016, .14), (.036, .008, .162)], [(.024, .195, -.04), (.036, .135, -.015), (.034, .075, -.062), (.034, .018, -.045), (.036, .008, -.026)], ears=[(.034, .300, .215), (.042, .338, .23)], tail=((0, .21, -.09), (0, .045, -.258), 6)),
    'beast_cat_tortie': quad([(.2, -.095), (.205, -.055), (.205, 0), (.2, .05), (.22, .095), (.245, .12), (.262, .14)], (.255, .215), [(.022, .21, .07), (.03, .155, .125), (.033, .12, .095), (.032, .045, .095), (.032, .016, .10), (.034, .008, .118)], [(.024, .175, -.085), (.036, .12, -.06), (.034, .066, -.118), (.033, .016, -.10), (.035, .008, -.082)], ears=[(.034, .295, .155), (.042, .337, .172)], tail=((0, .195, -.133), (0, .008, -.20), 6)),
    'beast_dog_hound': quad([(.475, -.285), (.49, -.16), (.485, -.02), (.475, .11), (.505, .2), (.55, .25), (.605, .29)], (.60, .47), [(.035, .49, .12), (.065, .375, .215), (.07, .30, .15), (.075, .09, .17), (.08, .035, .19), (.085, .012, .24)], [(.05, .43, -.30), (.075, .31, -.245), (.085, .155, -.37), (.09, .035, -.34), (.1, .012, -.285)], ears={'L': [(.05, .66, .285), (.065, .59, .28), (.06, .505, .28)], 'R': [(.105, .655, .31), (.125, .59, .32), (.115, .505, .33)]}, headx=(-.03, -.085), tail=((-.01, .465, -.355), (-.095, .15, -.50), 5), stand=(-15, (-.04, 0, 0))),
    'beast_dog_shepherd': quad([(.42, -.16), (.45, -.07), (.455, .04), (.45, .14), (.48, .22), (.53, .265), (.575, .30)], (.575, .49), [(.04, .47, .16), (.07, .36, .27), (.075, .285, .19), (.078, .09, .195), (.08, .035, .215), (.085, .012, .255)], [(.05, .40, -.15), (.08, .28, -.10), (.085, .14, -.245), (.087, .035, -.21), (.09, .012, -.17)], ears=[(.05, .65, .30), (.062, .748, .32)], tail=((0, .425, -.262), (0, .03, -.46), 6)),
    'beast_dog_terrier': quad([(.235, -.115), (.245, -.06), (.245, .0), (.245, .06), (.265, .105), (.295, .135), (.325, .155)], (.325, .285), [(.03, .25, .075), (.045, .195, .135), (.05, .155, .10), (.05, .06, .105), (.05, .025, .115), (.055, .01, .145)], [(.035, .215, -.1), (.05, .15, -.085), (.05, .08, -.165), (.052, .025, -.155), (.055, .01, -.135)], ears=[(.035, .395, .185), (.08, .385, .185)], tail=((0, .243, -.15), (0, .06, -.27), 5)),
    'beast_wolf': quad([(.66, -.33), (.69, -.18), (.70, -.02), (.70, .14), (.74, .30), (.78, .42), (.80, .54)], (.70, .745), [(.05, .86, .20), (.10, .60, .36), (.12, .46, .25), (.13, .15, .31), (.14, .06, .35), (.15, .02, .43)], [(.07, .62, -.36), (.11, .42, -.27), (.13, .20, -.50), (.14, .055, -.48), (.15, .02, -.40)], ears={'L': [(.02, .87, .62), (.025, .96, .625)], 'R': [(.13, .87, .56), (.15, .96, .55)]}, headx=(-.03, -.125), jaw=((-.06, .725, .62), (-.115, .655, .70)), tail=((-.01, .66, -.46), (-.05, .06, -.79), 5), stand=(-27, (-.08, 0, 0))),
    'beast_bear': quad([(1.02, -.62), (1.10, -.36), (1.12, -.06), (1.08, .22), (1.08, .48), (1.06, .72)], (.93, 1.08), [(.2, 1.15, .28), (.30, .85, .36), (.36, .55, .20), (.40, .20, .32), (.42, .08, .44), (.43, .04, .62)], [(.2, .92, -.62), (.28, .55, -.56), (.30, .20, -.95), (.28, .07, -.84), (.27, .04, -.70)], ears=[(.17, 1.22, .80), (.2, 1.31, .82)]),
    'moor_wolf': quad([(.79, -.18), (.82, -.03), (.83, .15), (.80, .35), (.87, .54), (.92, .67), (.93, .80)], (.81, 1.05), [(.05, .88, .36), (.10, .68, .50), (.125, .50, .40), (.12, .20, .49), (.12, .06, .54), (.13, .02, .65)], [(.07, .72, -.16), (.13, .47, -.10), (.16, .22, -.40), (.21, .055, -.33), (.22, .015, -.22)], jaw=((0, .80, .86), (0, .72, .985)), tail=((0, .80, -.34), (0, .44, -.70), 5)),
    'old_tuskfather': ridden(quad([(1.92, -1.25), (1.98, -.72), (2.05, -.13), (2.10, .40), (2.16, .90), (2.05, 1.40)], (1.78, 2.10), [(.30, 2.35, .60), (.44, 1.60, .92), (.52, 1.04, .45), (.54, .42, .50), (.55, .16, .60), (.52, .03, .92)], [(.42, 1.65, -1.15), (.58, 1.02, -1.20), (.52, .50, -1.70), (.52, .15, -1.60), (.52, .03, -1.30)], ears=[(.50, 2.45, 1.30), (.68, 2.95, 1.15)], tail=((0, 2.0, -1.88), (.20, .75, -2.30), 4), jaw=((0, 1.72, 1.40), (0, 1.60, 1.95)), snap=.30), ('rideA', 'chest', (.05, 3.05, .52), (.05, 3.65, .95)), ('rideB', 'spine', (-.06, 2.60, -.42), (-.06, 3.45, -.55)), ('stuckA', 'chest', (.1, 2.7, .5), (.1, 3.4, .5)), ('stuckB', 'spine', (0, 2.3, -.7), (0, 3.0, -.7))),
}

# ------------------------------------------------------------------------------------------------ the ones that are not four-legged animals
V3 = lambda *a: np.array(a, float)
mirror = lambda p: np.array(p, float) * [-1, 1, 1]

def simple(kind, fn, stand=None): return {'build': fn, 'kind': kind, **({'stand': stand} if stand else {})}
def limbs(B, chain, tips, names, joints, root):                                                 # a chain of bones with a tip at the end
    for k, n in enumerate(names): B.append((n, names[k - 1] if k else root, V3(*joints[k]))); chain[n] = names[k + 1] if k + 1 < len(names) else None
    tips[names[-1]] = V3(*joints[len(names)])
def torso(*names): return lambda n: part(n) if n not in names else 'torso'

def raven(F):
    """The wing is a leading edge of three bones that carries the feathers, and the feathers hang on it in six bundles, so that the fan can close."""
    B, chain, tips, frames = [], {}, {}, {}; limbs(B, chain, tips, ['hips', 'spine', 'chest', 'neck', 'head'], [(0, .235, .045), (0, .28, .075), (0, .325, .105), (0, .365, .135), (0, .395, .155), (0, .395, .25)], None)
    limbs(B, chain, tips, ['jaw'], [(0, .388, .185), (0, .368, .243)], 'head'); limbs(B, chain, tips, ['tail1', 'tail2'], [(0, .205, -.005), (0, .15, -.07), (0, .02, -.24)], 'hips'); lead = [(.06, .35, .11), (.17, .365, .115), (.31, .435, .125), (.44, .478, .11)]
    fans = {'tert': ((.10, .355, .11), (.11, .22, .03)), 'secA': ((.175, .362, .11), (.18, .21, .04)), 'secB': ((.265, .405, .12), (.29, .22, .05)), 'priA': ((.34, .435, .12), (.43, .24, .07)), 'priB': ((.38, .452, .115), (.56, .32, .08)), 'priC': ((.40, .465, .112), (.62, .525, .09))}; own = {'tert': 'wing1', 'secA': 'wing2', 'secB': 'wing2', 'priA': 'wing3', 'priB': 'wing3', 'priC': 'wing3'}
    for s, sg in (('L', 1), ('R', -1)):
        m = [sg, 1, 1]; limbs(B, chain, tips, ['fan' + s], [V3(.012, .19, -.02) * m, V3(.10, .09, -.16) * m], 'tail1'); limbs(B, chain, tips, ['thigh' + s, 'shin' + s, 'foot' + s], [V3(.05, .25, .07) * m, V3(.066, .165, .035) * m, V3(.068, .122, .10) * m, V3(.07, .078, .135) * m], 'hips')
        limbs(B, chain, tips, ['wing1' + s, 'wing2' + s, 'wing3' + s], [V3(*p) * m for p in lead], 'chest')
        for k in (1, 2, 3): frames[f'wing{k}{s}'] = V3(0, -1, -.45)
        for f, (a, b) in fans.items(): limbs(B, chain, tips, [f + s], [V3(*a) * m, V3(*b) * m], own[f] + s); frames[f + s] = V3(0, 0, -1)
    def after(F, V, at):
        E = V3(*lead); seg = E[1:] - E[:-1]; L = np.linalg.norm(seg, axis=1); order = list(fans); big = np.bincount(F.comp[F.used], minlength=F.nc)
        for c in range(F.nc):
            m = (F.comp == c) & F.used
            if not m.any(): continue
            P = F.P[m]; mid = P.mean(0); sg = 1 if mid[0] > 0 else -1; s = 'L' if sg > 0 else 'R'; Q = P * [sg, 1, 1]; size = np.linalg.norm(np.ptp(P, axis=0))
            if mid[2] < .005 and abs(mid[0]) < .15 and mid[1] < .235 and size > .05 and big[c] < 40:                                   # a feather of the tail
                far = P[np.argmin(P[:, 2])]; w = min(1, abs(far[0]) / .10); W = np.zeros(V.shape[1]); W[at['fan' + s]] = w * .85; W[at['tail2']] = (1 - w * .85) * .55; W[at['tail1']] = (1 - w * .85) * .45; V[F.comp == c] = W; continue
            near = min(np.linalg.norm(Q - (E[k] + np.clip((Q - E[k]) @ seg[k] / L[k] ** 2, 0, 1)[:, None] * seg[k]), axis=1).min() for k in range(3))
            if Q[:, 0].mean() > .125 and big[c] <= 40 and (near < .05 or Q[:, 0].mean() > .28): W = np.zeros(V.shape[1]); W[at[('wing3' if Q[:, 0].mean() > .325 else 'wing2' if Q[:, 0].mean() > .178 else 'wing1') + s]] = 1; V[F.comp == c] = W                    # straps, plates and ribbons go whole with the bone they are tied to
            mx = Q[:, 0].mean()
            if .045 < size < .13 and mx > .125 and near < .06 and Q[:, 1].mean() < np.interp(mx, E[:, 0], E[:, 1]) - .010 and big[c] < 9:      # the small feathers over the quills fold away with the great ones
                u = np.interp(mx, [.10, .175, .265, .34], [0, 1, 2, 3])
                if mx > .325: e = Q[Q[:, 0].argmin()]; d = Q[np.linalg.norm(Q - e, axis=1).argmax()] - e; u = np.interp(np.degrees(np.arctan2(-d[1], d[0])), [0, 32, 62], [5, 4, 3])
                a = int(min(4, u)); W = np.zeros(V.shape[1]); W[at[order[a] + s]] = 1 - (u - a); W[at[order[a + 1] + s]] = u - a; V[F.comp == c] = W; continue
            if big[c] > 26 or size < .06 or Q[:, 0].max() < .12: continue
            best = None                                                                          # where on the leading edge its quill sits
            for k in range(3): t = np.clip((Q - E[k]) @ seg[k] / L[k] ** 2, 0, 1); d = np.linalg.norm(Q - (E[k] + t[:, None] * seg[k]), axis=1); i = d.argmin(); best = min(best or (9,), (d[i], i, k, t[i]))
            q = Q[best[1]]; far = Q[np.linalg.norm(Q - q, axis=1).argmax()]; d = far - q
            if np.linalg.norm(d) < .075: continue                                                # down: it stays with the arm
            ang = np.degrees(np.arctan2(-d[1], max(d[0], 1e-3))) if d[0] > 0 else 95; W = np.zeros(V.shape[1]); x = q[0]
            u = np.interp(ang, [-12, 32, 62], [5, 4, 3]) if ang < 62 and x > .30 else np.interp(x, [.10, .175, .265, .34], [0, 1, 2, 3]); a = int(min(4, np.floor(u))); W[at[order[a] + s]] = 1 - (u - a); W[at[order[a + 1] + s]] = u - a; V[F.comp == c] = W
        return V
    cold = [f + s for f in fans for s in 'LR'] + ['fanL', 'fanR']
    return {'kind': 'bird', 'bones': B, 'tips': tips, 'chain': chain, 'frames': frames, 'cold': cold, 'fat': {'hips': .05, 'spine': .06, 'chest': .06, 'neck': .03, 'head': .04}, 'regions': lambda n: 'arm' + n[-1] if n[:4] in ('wing', 'tert', 'secA', 'secB', 'priA', 'priB', 'priC') else 'torso' if n[:3] == 'fan' else part(n), 'after': after, 'res': 200, 'loose': .30, 'points': {'mouth': ('head', V3(0, .38, .25))}}

def wyvern(F):
    B, chain, tips, frames = [], {}, {}, {}; limbs(B, chain, tips, ['hips', 'spine', 'chest', 'neck', 'neck2', 'neck3', 'head'], [(0, .78, .16), (0, .94, .21), (0, 1.12, .26), (0, 1.30, .29), (0, 1.44, .27), (0, 1.56, .23), (.005, 1.66, .24), (.048, 1.65, .49)], None)
    limbs(B, chain, tips, ['jaw'], [(.02, 1.625, .30), (.045, 1.595, .485)], 'head'); T = F.trace((0, .70, .0), (-.67, .03, .49), 8); limbs(B, chain, tips, [f'tail{k + 1}' for k in range(8)], T, 'hips')
    legs = {'L': [(.10, .74, .22), (.17, .52, .34), (.18, .345, .17), (.225, .085, .24), (.28, .05, .44)], 'R': [(-.10, .74, .19), (-.16, .50, .23), (-.18, .345, -.03), (-.23, .085, .045), (-.30, .05, .24)]}
    wing = {'L': dict(arm=(.09, 1.25, .11), fore=(.57, 1.43, .21), hand=(.60, 1.87, .37), claw=(.42, 1.85, .37), fa=[(.62, 1.86, .39), (.78, 1.54, .54), (.79, 1.16, .62)], fb=[(.63, 1.85, .38), (.865, 1.35, .43), (.91, .85, .38), (.88, .36, .28)], fc=[(.61, 1.85, .35), (.77, 1.42, .20), (.74, .68, .09)], under=(0, -1, -.45)),
            'R': dict(arm=(-.08, 1.26, .01), fore=(-.39, 1.43, -.31), hand=(-.50, 1.88, -.31), claw=(-.34, 1.88, -.12), fa=[(-.52, 1.87, -.31), (-.80, 1.58, -.36), (-.94, 1.24, -.45)], fb=[(-.52, 1.86, -.33), (-.73, 1.45, -.54), (-.80, .95, -.61), (-.69, .39, -.68)], fc=[(-.49, 1.86, -.33), (-.47, 1.40, -.51), (-.43, .68, -.57)], under=(-.25, -1, -.25))}
    for s, sg in (('L', 1), ('R', -1)):
        limbs(B, chain, tips, [n + s for n in ('thigh', 'shin', 'hock', 'foot')], legs[s], 'hips'); limbs(B, chain, tips, [n + s for n in ('arm', 'fore', 'hand')], [V3(*p) * [sg, 1, 1] for p in ((.13, 1.14, .30), (.26, .985, .21), (.30, .87, .37), (.33, .70, .48))], 'chest'); w = wing[s]
        limbs(B, chain, tips, ['wing1' + s, 'wing2' + s, 'wing3' + s], [w['arm'], w['fore'], w['hand'], w['claw']], 'chest'); limbs(B, chain, tips, ['fa1' + s, 'fa2' + s], w['fa'], 'wing3' + s); limbs(B, chain, tips, ['fb1' + s, 'fb2' + s, 'fb3' + s], w['fb'], 'wing3' + s); limbs(B, chain, tips, ['fc1' + s, 'fc2' + s], w['fc'], 'wing3' + s)
        a, b, c, e, h = (V3(*x) for x in (w['fa'][2], w['fb'][1], w['fc'][1], w['fore'], w['hand'])); frames.update({'wing1' + s: V3(*w['under']), 'wing2' + s: c - (e + h) / 2, 'wing3' + s: V3(*w['fc'][2]) - a, 'fa1' + s: V3(*w['fc'][2]) - a, 'fa2' + s: V3(*w['fc'][2]) - a, 'fb1' + s: c - b, 'fb2' + s: c - b, 'fb3' + s: c - b, 'fc1' + s: c - b, 'fc2' + s: c - b})
    of = lambda n: 'arm' + n[-1] if n[:4] == 'wing' or n[:2] in ('fa', 'fb', 'fc') else 'head' if n == 'neck3' else 'torso' if n == 'neck2' else part(n)
    return {'kind': 'wyvern', 'bones': B, 'tips': tips, 'chain': chain, 'frames': frames, 'fat': {'hips': .05, 'spine': .055, 'chest': .06, 'neck': .035, 'neck2': .03, 'neck3': .025, 'head': .02, 'thighL': .02, 'thighR': .02}, 'regions': of, 'res': 200, 'also': {'head': [((.05, 1.75, .28), (.09, 1.84, .15), .01), ((.09, 1.84, .15), (.05, 1.93, .02), .008), ((-.05, 1.75, .28), (-.14, 1.83, .15), .01), ((-.14, 1.83, .15), (-.13, 1.96, .05), .008), ((0, 1.70, .30), (.045, 1.67, .47), .012)]}, 'cuts': [(1, 1.618, (-.12, .16, 1.55, 1.68, .33, .55))], 'points': {'mouth': ('head', V3(.05, 1.62, .50))}}

def hydra(F):
    B, chain, tips, frames = [], {}, {}, {}; limbs(B, chain, tips, ['hips', 'chest'], [(0, .16, 0), (0, .42, .02), (0, .62, .06)], None); pts = {}
    for k, (J, jaw) in enumerate((([(.28, .66, .08), (.345, .88, .0), (.47, 1.09, .0), (.45, 1.30, .0), (.55, 1.46, .05), (.68, 1.49, .14), (.89, 1.40, .31)], [(.73, 1.425, .17), (.85, 1.29, .26)]),
                                  ([(.02, .68, .30), (.11, .93, .34), (.08, 1.14, .335), (.03, 1.34, .32), (-.01, 1.53, .26), (.07, 1.67, .34), (.29, 1.61, .56)], [(.12, 1.60, .39), (.25, 1.50, .51)]),
                                  ([(-.30, .68, .14), (-.34, .93, .14), (-.36, 1.16, .17), (-.41, 1.37, .20), (-.50, 1.52, .27), (-.62, 1.50, .38), (-.77, 1.38, .54)], [(-.65, 1.43, .41), (-.73, 1.27, .50)]))):
        n = 'abc'[k]; limbs(B, chain, tips, [f'{n}{i + 1}' for i in range(5)] + ['head' + n], J, 'chest'); limbs(B, chain, tips, ['jaw' + n], jaw, 'head' + n); pts['mouth' + n] = ('head' + n, V3(*J[6]))
        d = V3(*J[6]) - V3(*J[5]); d[1] = 0; d /= np.linalg.norm(d)                             # the throat looks where the head looks
        for i in range(5): frames[f'{n}{i + 1}'] = d
        frames['head' + n] = V3(0, -1, 0); frames['jaw' + n] = V3(0, -1, 0)
    for n, J in dict(fl=[(.36, .47, .50), (.42, .30, .72), (.41, .12, .92), (.37, .02, 1.10)], fr=[(-.36, .47, .50), (-.42, .30, .73), (-.47, .12, .93), (-.53, .03, 1.07)], ml=[(.50, .47, -.10), (.77, .40, -.17), (.87, .15, -.10), (1.06, .07, -.03)], mr=[(-.55, .47, -.02), (-.83, .38, .0), (-.905, .16, .16), (-.90, .07, .36)], bl=[(.33, .47, -.55), (.37, .36, -.74), (.38, .13, -.89), (.41, .04, -1.05)], br=[(-.36, .47, -.55), (-.44, .34, -.75), (-.49, .12, -.95), (-.53, .03, -1.10)]).items(): limbs(B, chain, tips, [n + '1', n + '2', n + '3'], J, 'chest')
    of = lambda n: 'head' if n[:4] in ('head', 'jaw' + n[-1]) and n[-1] == 'b' or n in ('b3', 'b4', 'b5') else 'armL' if n[-1] == 'a' or n in ('a2', 'a3', 'a4', 'a5') else 'armR' if n[-1] == 'c' or n in ('c2', 'c3', 'c4', 'c5') else 'legL' if n[:2] in ('fl', 'ml', 'bl') else 'legR' if n[:2] in ('fr', 'mr', 'br') else 'torso'
    return {'kind': 'hydra', 'bones': B, 'tips': tips, 'chain': chain, 'frames': frames, 'regions': of, 'res': 180, 'fat': {'hips': .11, 'chest': .14, **{f'{n}{i}': .025 for n in 'abc' for i in range(1, 6)}, **{'head' + n: .02 for n in 'abc'}}, 'points': pts,
            'also': {'hips': [((-.3, .16, -.2), (.3, .16, -.2), .10), ((-.3, .16, .25), (.3, .16, .25), .10)], 'chest': [((-.25, .45, -.3), (.25, .45, -.3), .09), ((0, .5, -.3), (0, .8, -.2), .05)]}}

def slime(F):
    B, chain, tips = [], {}, {}; limbs(B, chain, tips, ['hips', 'spine', 'chest', 'neck', 'head', 'tip'], [(0, .17, 0), (0, .29, 0), (0, .43, 0), (0, .56, .015), (.012, .67, .055), (.045, .765, .085), (.10, .72, .11)], None)
    for n, a, b in (('jf', (0, .32, .13), (0, .32, .20)), ('jb', (0, .32, -.13), (0, .32, -.20)), ('jl', (.14, .32, 0), (.21, .32, 0)), ('jr', (-.14, .32, 0), (-.21, .32, 0))): limbs(B, chain, tips, [n], [a, b], 'spine')
    for s, sg in (('L', 1), ('R', -1)): m = V3(sg, 1, 1); limbs(B, chain, tips, [n + s for n in ('arm', 'fore', 'hand')], [V3(.17, .50, -.02) * m, V3(.275, .425, -.02) * m, V3(.345, .345, .03) * m, V3(.36, .24, .04) * m], 'chest'); limbs(B, chain, tips, [n + s for n in ('thigh', 'foot')], [V3(.13, .15, -.02) * m, V3(.15, .05, -.02) * m, V3(.16, .03, .06) * m], 'hips')
    return {'kind': 'slime', 'bones': B, 'tips': tips, 'chain': chain, 'regions': lambda n: 'torso' if n[0] == 'j' else 'head' if n in ('head', 'tip', 'neck') else part(n), 'res': 130, 'smooth': 5, 'loose': .14, 'fat': {'hips': .10, 'spine': .12, 'chest': .10, 'neck': .05, 'head': .03, 'jf': .05, 'jb': .05, 'jl': .05, 'jr': .05}}

def turret(F):
    """Iron does not stretch: every piece goes whole with one bone."""
    B, chain, tips = [], {}, {}; limbs(B, chain, tips, ['hips', 'gun', 'tilt'], [(0, .60, -.09), (0, .72, -.09), (0, .90, -.12), (0, .92, .2)], None)
    for s, x in (('L', .16), ('R', -.115)): limbs(B, chain, tips, ['bar' + s], [(x, .96, .22), (x, .96, .69)], 'tilt')
    for n, p in dict(wheelA=(.225, .915, -.095), wheelB=(.225, .885, .045), wheelC=(-.205, .915, -.095), wheelD=(-.205, .885, .045)).items(): limbs(B, chain, tips, [n], [p, V3(*p) + V3(np.sign(p[0]) * .06, 0, 0)], 'tilt')
    for n, sx, sz in (('A', 1, 1), ('B', -1, 1), ('C', 1, -1), ('D', -1, -1)): f = lambda x, y, z: (sx * x, y, sz * z - .095); limbs(B, chain, tips, [q + n for q in ('hip', 'knee', 'claw')], [f(.14, .47, .15), f(.32, .50, .305), f(.455, .17, .435), f(.455, .0, .435)], 'hips')
    def after(F, V, at):
        V = np.zeros_like(V); round_ = {}
        for c in range(F.nc):
            m = F.comp == c; u = m & F.used
            if not u.any(): V[m, at['hips']] = 1; continue
            P = F.P[u]; lo, hi = P.min(0), P.max(0); mid = (lo + hi) / 2; b = 'hips'
            if hi[2] > .30 and lo[1] > .75: b = 'barL' if mid[0] > 0 else 'barR'
            elif lo[1] > .685 and mid[1] > .72 or hi[1] > .8 and lo[1] > .6: b = 'tilt' if mid[2] > -.16 and lo[1] > .76 and hi[1] < 1.3 else 'gun'
            elif abs(mid[0]) > .15 and hi[1] < .60 and abs(mid[2] + .095) > .10:
                n = {(1, 1): 'A', (-1, 1): 'B', (1, -1): 'C', (-1, -1): 'D'}[(1 if mid[0] > 0 else -1, 1 if mid[2] > -.095 else -1)]; b = ('claw' if hi[1] < .23 else 'knee' if lo[1] < .345 or hi[1] > .575 else 'hip') + n
            if b == 'tilt':
                for w in 'ABCD':
                    q = next(x[2] for x in B if x[0] == 'wheel' + w)
                    if np.linalg.norm((mid - q)[1:]) < .025 and abs(mid[0] - q[0]) < .08 and hi[1] - lo[1] < .24 and hi[0] - lo[0] < .12 and abs((hi - lo)[1] - (hi - lo)[2]) < .05: b = 'wheel' + w
            round_[b] = round_.get(b, 0) + 1; V[m, at[b]] = 1
        print('   pieces of iron:', round_); return V
    of = lambda n: 'head' if n in ('tilt', 'barL', 'barR') or n[:5] == 'wheel' else {'A': 'armL', 'B': 'armR', 'C': 'legL', 'D': 'legR'}[n[-1]] if n != 'hips' and n[:-1] in ('hip', 'knee', 'claw') else 'torso'
    return {'kind': 'turret', 'bones': B, 'tips': tips, 'chain': chain, 'regions': of, 'res': 60, 'heat': 5, 'smooth': 0, 'loose': 0, 'after': after, 'points': {'mouthL': ('barL', V3(.16, .965, .69)), 'mouthR': ('barR', V3(-.115, .955, .70))}}

BEASTS.update({'beast_raven': simple('bird', raven), 'beast_wyvern': simple('wyvern', wyvern), 'beast_hydra': simple('hydra', hydra), 'beast_slime': simple('slime', slime), 'beast_turret': simple('turret', turret)})
