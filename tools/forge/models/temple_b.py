"""Ruined Temple, the rest of the congregation, and the god that holds the roof up. See docs/BESTIARY.md."""
from .common import *
from .temple_a import hairsheet


def cantilever_hand():
    """dh_09_03 Cantilever-Hand Creature: when the vault came down he held it. It is still in his hand; it is his hand."""
    SK, ST, IR, CL, DK, BO, FL, RB = range(8)
    L = LM(hips=(0, 1.12, -.10), spine=(0, 1.28, -.06), chest=(0, 1.58, .06), neck=(.03, 1.86, .24), head=(.05, 1.90, .33), top=(.07, 2.10, .42), clav=(.09, 1.80, .10), sh=(.36, 1.80, .08), el=(.54, 1.42, .02), wr=(.60, 1.06, .20), fin=(.62, .84, .30),
           hip=(.15, 1.08, -.10), kn=(.24, .60, .10), an=(.25, .11, -.10), toe=(.29, .02, .14), shR=(-.42, 1.82, .06), elR=(-.80, 1.42, -.04), wrR=(-.86, .80, .20), finR=(-.86, .30, .34))
    m = Model('cantilever_hand', L.skeleton({'fingR': ('handR', (-.86, .42, .32), (-.86, .14, .36), .16, 'armR'), 'jaw': ('head', (.05, 1.89, .38), (.06, 1.80, .46), .06, 'head')}, arm=.10, leg=.11, trunk=.24, headr=.13), 1024,
              [skin('pallor', .54, .7, .7, .1, 1, grime=.8), stone('stone', .56, .35, 2, blood=.35), metal('black_steel', .62, 1.2, 1.2, .5, .7, 3), rotten('wool', .40, .6, .7, .35, .6, .7, seed=4), dark(), bone(.6, .8, 5), flesh(.50, .8, 6), M.Mat(stone('stone', .62, .1, 7).paint, (6, .004, 24))], finish=gore_finish(.30, 12, high=.1, skip=(4,)), height=2.35)
    t = torso(L['hips'], L['chest'], .37, SK, .15, .66, .18, k=.09, hipw=.72); hump = union(ell((-.12, 1.86, -.06), (.30, .17, .24), (0, 0, 12), SK), ell((.26, 1.84, .02), (.20, .15, .19), None, SK), mirror(fcone((.04, 1.90, .16), (.30, 1.86, .06), .11, .12, (0, 1, 0), .8, SK)), k=.09); t = union(t, hump, k=.08)
    t = noise(t, .014, 7.5, 0, 3)
    rub = [box((-.30 + .13 * i, 2.02 + .03 * math.sin(i * 2), -.10 + .04 * math.cos(i * 3)), (.085, .070, .10), (12 * math.sin(i * 1.7), 25 * i, 14 * math.cos(i * 2.2)), .012, ST) for i in range(5)] + [box((-.42, 1.94, -.14), (.13, .10, .12), (8, 20, 24), .014, ST), box((-.20, 1.92, -.27), (.12, .09, .09), (-22, 8, 6), .012, ST)]
    st = strapped = union(tube(spline([(.33, 1.92, .12), (.10, 1.70, .345), (-.14, 1.38, .28), (-.30, 1.22, .02), (-.16, 1.30, -.28), (.10, 1.66, -.27), (.32, 1.92, -.02)], 6), .021, IR)); st = at(st, (0, 0, 0))
    m.solid('trunk', union(t, noise(union(*rub), .012, 12), st, spine([(0, 1.98, .02), (-.02, 1.90, -.18), (0, 1.58, -.27), (0, 1.22, -.30)], .036, BO, 9, .8)), ['hips', 'spine', 'chest'], 2900, .008, 1.0, 12)
    f = at(head(SK, hole=DK, teeth=BO, gaunt=.75, nose=1.1, eyes='sunk', socket=1.0, brow=1.6, jaw=14, lips=False), (.055, 1.965, .375), (20, 10, -10), 1.22); nk = tube([(.0, 1.82, .14), (.04, 1.92, .30)], [.15, .11], SK)
    m.solid('head', union(f, nk, k=.05), ['head', 'neck', 'chest'], 1700, .005, 1.15, 5, region='head')
    m.sheet('hood', drape(23, 13, (.055, 1.975, .335), (.128, .150, .150), 62, 298, .34, .10, .44, .022, 4, 31, .35, (0, 0, -.07)), lambda u, v: {'head': max(0, 1 - max(0, v - .4) * 1.6), 'chest': min(1, max(0, v - .4) * 1.6)}, CL, .010, .9, .4, region='head'); m.solid('cap', at(inter(ell((0, .050, -.02), (.094, .094, .112), None, CL), plane((0, -1, .35), -.012), k=.01), (.055, 1.965, .375), (20, 10, -10), 1.24), 'head', 260, .006, .7, region='head')
    arm(m, L, 'L', SK, .092, .2, .165, BO, .5, 1.1, .3, .95, seed=2, tris=(900, 800))
    # the other arm: courses of masonry on an iron hinge
    a, e, w = L.g('sh', 'R'), L.g('el', 'R'), L.g('wr', 'R'); up = union(upper_arm(a, lerp(a, e, .86), .115, SK, .1), *[tube([lerp(a, e, .35) + A(.02 * i, .05, .09 - .05 * i), lerp(a, e, 1.0) + A(.03 * i, .02, .08 - .05 * i)], [.022, .010], FL) for i in range(-1, 3)], k=.03); m.solid('armR', noise(up, .008, 12), ['armR', 'clavR', 'chest'], 700, .008, .9, 10)
    d = unit(w - e); R = aim(d, (0, 0, 1)); hg = union(cyl(e, .19, .085, .085, (90, 0, 0), .010, IR), cyl(e, .21, .038, .038, (90, 0, 0), .006, IR), box(e + d * .13 + A(0, 0, .155), (.055, .20, .016), R, .008, IR), box(e + d * .13 - A(0, 0, .155), (.055, .20, .016), R, .008, IR), *[ell(e + d * q + A(0, 0, z), .018, None, IR) for q in (.10, .24) for z in (-.175, .175)])

    def course(c, h, R, seed, mat=ST):
        """One squared block with a chiselled margin."""
        b = box(c, h, R, .012, mat); return emboss(b, box(c, (h[0] * 2, h[1] * .72, h[2] * .76), R, .005, mat), .006, bevel=.008)
    L_ = np.linalg.norm(w - e); cs = []; rs = np.random.RandomState(5)
    for i in range(4):
        c = e + d * (L_ * (.26 + .235 * i)); wd = .150 + .016 * i; sp = (-1 if i % 2 else 1) * .03; q = R @ rot(0, rs.uniform(-5, 5), rs.uniform(-3, 3))
        cs += [course(c + R[:, 2] * (-.078 + sp), (wd, .068, .072 + sp), q, i), course(c + R[:, 2] * (.078 + sp), (wd, .068, .072 - sp), q, i + 9)]
    core = tube([e, w], .10, DK); m.solid('foreR', union(noise(union(*cs), .010, 11, 0, 3), hg, core), 'foreR', 1500, .0075, 1.0)
    f = L.g('fin', 'R'); d = unit(f - w); R = aim(d, (0, 0, 1)); hb = [course(w + d * .10 + R[:, 0] * x, (.108, .110, .150), R @ rot(0, x * 20, 0), 1) for x in (-.115, .115)] + [course(w + d * .30 + R[:, 0] * x, (.074, .085, .135), R, 2) for x in (-.16, 0, .16)]
    m.solid('palmR', union(noise(union(*hb), .010, 10, 0, 6), *[torus(w + d * .20, .22, .014, aim(d) @ np.diag([1.05, 1, .74]), 180, 1, IR)]), 'handR', 1100, .008, 1.0, region='armR'); fg = []
    for i, x in enumerate((-.195, -.065, .065, .195)):
        p = w + d * .40 + R[:, 0] * x; cu = 0
        for j, l in enumerate((.135, .110, .085)): cu += 13 + 5 * j; q = R @ rot(-cu, 0, 0) @ rot(0, 0, x * -40); v = q[:, 1]; hh = l * (.5 if i in (1, 2) else .45); fg.append(course(p + v * hh, (.054 - .005 * j, hh * .93, .064 - .006 * j), q, j, RB if j == 2 else ST)); p = p + v * hh * 2.02
    th = R @ rot(-20, 0, 0) @ rot(0, 0, -48); p = w + d * .10 + R[:, 0] * .235 + R[:, 2] * .05
    for j, l in enumerate((.12, .10)): v = th[:, 1]; fg.append(course(p + v * l * .5, (.060 - .006 * j, l * .5, .066 - .006 * j), th, j)); p = p + v * l * 1.02
    m.solid('fingR', noise(union(*fg), .007, 13, 0, 8), 'fingR', 1900, .0065, 1.0, region='armR'); m.point('slam', 'fingR', tuple(f + A(0, -.14, .06)))
    for s in 'LR': leg(m, L, s, SK, .125, .15, .33, BO, tris=(800, 560))
    skirt(m, L, CL, 1.20, .270, .235, .56, ((-26, 26), (32, 92), (-92, -32), (98, 178), (-178, -98)), .28, 21, .7, cz=-.09, wave=.022, ny=9)
    m.solid('belt', at(union(torus((0, 0, 0), .278, .030, None, 180, 1.4, IR), *[link_chain(spline([(math.sin(a) * .28, 0, math.cos(a) * .28), (math.sin(a + .25) * .33, -.15, math.cos(a + .25) * .33), (math.sin(a + .5) * .28, 0, math.cos(a + .5) * .28)], 5), .022, .0065, IR, 9) for a in (-.6, .1)]), (0, 1.205, -.09), np.diag([1, 1, .87])), 'hips', 900, .006, .7); return m


def wicker_porter():
    """dh_01_08 Wicker-Sternum Porter: a basket woven of ribs, packed full, and something in it still beating."""
    SK, BO, FL, GU, WK, CL, DK, SKL = range(8)
    c0 = A(0, 1.10, -.08); R0 = .43
    L = LM(hips=(0, .74, -.02), spine=(0, .86, -.02), chest=(0, 1.12, .02), neck=(0, 1.33, .30), head=(0, 1.34, .40), top=(0, 1.52, .50), clav=(.12, 1.27, .16), sh=(.33, 1.23, .20), el=(.44, .96, .30), wr=(.33, .84, .48), fin=(.24, .82, .56),
           hip=(.13, .72, -.02), kn=(.20, .43, .10), an=(.19, .09, -.05), toe=(.23, .02, .14))
    m = Model('wicker_porter', L.skeleton({'sac': ('chest', tuple(c0), tuple(c0 + A(0, .2, 0)), .40, 'extra'), 'cage': ('chest', tuple(c0), tuple(c0 + A(0, .3, 0)), .42, 'torso'), 'jaw': ('head', (0, 1.345, .43), (0, 1.26, .50), .05, 'head')}, arm=.06, leg=.085, trunk=.2), 1024,
              [skin('pallor', .52, .6, .7, .1, 1), bone(.64, .9, 2), flesh(.54, 1, 3, .25), M.Mat(guts_paint, (1, .004, 26)), wood(.46, 4), rotten('wool', .42, .4, .4, .4, .6, .8, seed=5), dark(), bone(.70, .7, 6)], finish=gore_finish(.40, 14, low=.1, skip=(3, 6)), height=1.65)
    rs = np.random.RandomState(8); g = [ell(c0, (R0 * .80, R0 * .78, R0 * .78), None, GU)]; pts = []
    for i in range(30):                      # coils of gut packed into a ball
        v = unit(rs.normal(size=3)); a = unit(np.cross(v, rs.normal(size=3))); r = R0 * .80; pts.append(tube([c0 + unit(v + a * t) * r * (1 + .035 * math.sin(t * 6 + i)) for t in np.linspace(-.75, .75, 7)], .034 + .012 * rs.rand(), GU if i % 3 else FL, k=.008))
    lung = [ell(c0 + unit(A(math.sin(i * 2.4), math.cos(i * 1.9) * .7, math.cos(i * 2.4))) * R0 * .84, (.075, .10, .055), aim(A(math.sin(i * 2.4), math.cos(i * 1.9) * .7, math.cos(i * 2.4)), (0, 1, 0), 'z'), FL) for i in range(5)]
    m.solid('sac', union(*g, *pts, *lung, k=.014), 'sac', 2700, .0075, 1.0, region='extra')
    cage = [at(tube([(math.sin(t) * R0 * (1 + .012 * math.sin(3 * t + i)), math.cos(t) * R0, 0) for t in np.linspace(.12, math.pi - .12, 13)], lambda u: .0145 + .0055 * math.sin(u * math.pi), BO, k=.004), c0, (0, i * 360 / 13 + 5 * math.sin(i * 2), 0)) for i in range(13)]
    cage += [at(torus((0, 0, 0), R0 * math.sin(math.radians(q)) * 1.025, .0135, (3 * math.sin(q), 0, 3 * math.cos(q)), 180, 1, WK), c0 + A(0, R0 * math.cos(math.radians(q)) * 1.01, 0)) for q in (30, 58, 86, 114, 142)]
    for q in (58, 86, 114):                  # lashings where rib crosses withy
        for i in range(13): a = math.radians(i * 360 / 13 + 90); o = A(math.sin(a) * math.sin(math.radians(q)), math.cos(math.radians(q)), math.cos(a) * math.sin(math.radians(q))); cage.append(ell(c0 + o * R0 * 1.012, (.024, .026, .024), None, WK))
    cage += [cone(c0 + unit(A(math.sin(a), b, math.cos(a))) * R0, c0 + unit(A(math.sin(a), b + .2, math.cos(a))) * R0 * 1.28, .015, .002, BO) for a, b in [(2.6, .4), (3.4, .7), (4.0, .2), (2.1, .9), (3.0, -.1), (4.4, .8), (1.8, .2)]]
    m.solid('cage', union(*cage, ell(c0 + A(0, R0, 0), (.055, .035, .055), None, BO), ell(c0 - A(0, R0, 0), (.07, .04, .07), None, WK)), 'cage', 4300, .0058, 1.15)
    low = union(torso((0, .72, -.02), (0, .93, .0), .24, SK, .3, .8, .3, k=.07), mirror(tube(spline([(.10, .86, .16), (.25, 1.02, .30), (.33, 1.23, .20), (.20, 1.36, .10), (.10, 1.40, .02)], 4), [.05, .035, .06, .045, .03], SK)), tube([(0, 1.25, .32), (0, 1.30, .36)], [.07, .06], SK), mirror(tube([(.30, 1.25, .20), (.14, 1.28, .30), (0, 1.27, .335)], [.05, .035, .05], SK)), k=.04)
    m.solid('trunk', noise(low, .008, 11), ['hips', 'spine', 'chest', 'neck'], 1500, .0065, .95, 9)
    h = at(skull(SKL, DK, 24), (0, 1.395, .47), (18, 0, 0), 1.1); nk = tube([(0, 1.24, .32), (0, 1.33, .42)], [.065, .045], SK); rags = at(noise(union(ell((0, .058, -.030), (.083, .076, .104), None, SK), k=0), .012, 30), (0, 1.395, .47), (18, 0, 0), 1.1); m.solid('head', union(h, inter(rags, plane((0, 0, 1), .50), k=.01), nk), ['head', 'neck'], 1700, .004, 1.3, 5, region='head')
    for s in 'LR': arm(m, L, s, SK, .060, .45, .115, BO, .9, 1.3, .4, 1.1, palm=(-.4 if s == 'L' else .4, .2, -1), seed=4); leg(m, L, s, SK, .098, .35, .27, None)
    skirt(m, L, CL, .80, .215, .20, .40, ((-40, 40), (48, 130), (-130, -48), (138, 222)), .25, 25, .7, cz=-.02)
    for i, (a, dr) in enumerate(((25, .34), (-38, .28), (160, .40))): p = c0 + A(math.sin(math.radians(a)) * R0 * .9, -.18, math.cos(math.radians(a)) * R0 * .9); m.solid(f'hang{i}', union(tube(spline([p, p + A(.03, -dr * .4, .02), p + A(-.02, -dr * .75, .01), p + A(.01, -dr, .0)], 5), [.022, .018, .020, .008], FL), drips(p - A(.05, 0, 0), p + A(.05, 0, 0), 4, .22, .007, FL, i)), 'cage', 300, .005, .7)
    m.point('sac', 'sac', tuple(c0)); m.point('mouth', 'head', (0, 1.33, .58)); return m


def guts_paint(c):
    n = c.n(9, seed=2); f = c.n(50, seed=3); v = sst(.70, .84, c.n(8, 1, 4, 3)); t = .55 + n * .25 + light(c, .2) + c.cvb * .2 - (1 - c.ao) * .3; col = ramp('flesh', t); col = mix(col, ramp('arcane', .22) * .5 + ramp('blood', .4) * .5, v * .6)
    g = sst(.05, .5, n + .1) * (1 - v); return dict(col=col, rough=np.clip(.20 + f * .2, .08, .6), metal=0, emis=ramp('hellfire', .30 + n * .2) * (g * .42 + .06)[:, None])


def mourner():
    """dh_01_09 Spine-Recess Mourner: she has not stopped weeping since the roof fell. Do not let her finish."""
    SK, HR, FL, BO, GW, DK, CL, TE = range(8)
    L = LM(hips=(0, 1.06, -.10), spine=(0, 1.20, -.08), chest=(0, 1.40, .04), neck=(0, 1.57, .19), head=(0, 1.59, .27), top=(0, 1.77, .36), clav=(.045, 1.54, .10), sh=(.165, 1.52, .11), el=(.26, 1.27, .26), wr=(.115, 1.40, .43), fin=(.055, 1.52, .47),
           hip=(.08, 1.03, -.10), kn=(.10, .57, .03), an=(.10, .09, -.10), toe=(.12, .02, .06))
    ex = {'hair1': ('head', (0, 1.66, .38), (0, 1.36, .46), .08, 'head'), 'hair2': ('hair1', (0, 1.36, .46), (0, 1.05, .45), .08, 'head'), 'hair3': ('hair2', (0, 1.05, .45), (0, .70, .42), .08, 'head'), 'jaw': ('head', (0, 1.57, .32), (0, 1.48, .38), .05, 'head'),
          'gwn1': ('hips', (0, .92, -.26), (0, .60, -.36), .2, 'torso'), 'gwn2': ('gwn1', (0, .58, -.36), (0, .28, -.46), .2, 'torso'), 'gwn3': ('gwn2', (0, .27, -.46), (0, .02, -.62), .2, 'torso')}
    m = Model('mourner', L.skeleton(ex, arm=.036, leg=.055, trunk=.12, headr=.09), 1024,
              [skin('pallor', .72, .9, .35, .15, 1, sore=.2, grime=.45), hairsheet(9), flesh(.50, 1, 3, .25), bone(.68, .8, 4), rotten('bone', .60, .6, 1.0, .30, .55, .55, seed=5, blood_top=.5), dark(), rotten('blood', .46, .3, .9, .4, .5, .2, seed=7), M.Mat(bone(.26, .9, 8).paint, (7, .002, 30))], finish=weep, height=1.8)
    t = torso(L['hips'], L['chest'], .165, SK, .95, .68, k=.045, hipw=.95); t = union(t, mirror(tube([(.02, 1.545, .19), (.09, 1.555, .155), (.165, 1.53, .11)], .011, SK)), k=.015)
    t = sub(t, ell((0, 1.33, -.115), (.072, .235, .085), (-32, 0, 0), FL), k=.018, m=FL); sp = spine([(0, 1.545, .075), (0, 1.44, -.045), (0, 1.30, -.125), (0, 1.14, -.175), (0, 1.02, -.185)], .0225, BO, 13, 1.2, lambda q: (0, .5 - q * .7, -1)); rb = []
    for i in range(7):                        # the back opened like a gown, the ribs folded outwards
        q = i / 6; p = lerp((0, 1.49, .0), (0, 1.14, -.165), q); up = A(0, .4 - .35 * q, 0); rb.append(mirror(tube(spline([p + A(.03, 0, .01), p + A(.085, .01, -.03) + up * .02, p + A(.125 - .02 * q, .0, -.10) + up * .10, p + A(.095 - .02 * q, .01, -.17) + up * .20], 4), [.0095, .0092, .0075, .0015], BO)))
    m.solid('trunk', union(t, sp, *rb, *[tube(spline([(.03 * s, 1.46 - .05 * i, -.035 - .025 * i), (.05 * s, 1.42 - .05 * i, -.10 - .02 * i), (.02 * s, 1.36 - .05 * i, -.09 - .025 * i)], 3), .004, FL) for i in range(4) for s in (1, -1)]), ['hips', 'spine', 'chest', 'neck'], 2700, .0048, 1.1, 9)
    hd = (0, 1.665, .345); hr = (24, 0, 0); f = head(SK, hole=DK, teeth=TE, gaunt=1.0, nose=.55, eyes='sunk', socket=1.55, brow=.1, ears=False, lips=False, jaw=48, cheek=.9); scalp = inter(ell((0, .044, -.024), (.0835, .090, .1045), None, HR), plane((0, -1, .9), .030), k=.012)
    nk = union(tube([(0, 1.54, .12), (0, 1.60, .22), (0, 1.635, .30)], [.046, .036, .040], SK), mirror(cone((.035, 1.53, .15), (.035, 1.62, .30), .009, .008, SK)), k=.012); m.solid('head', union(union(at(f, hd, hr, .98), at(scalp, hd, hr, .98), k=.004), nk), ['head', 'neck', 'chest'], 2000, .0036, 1.45, 5, region='head')
    for i in range(9):                        # hair from a middle parting, over the face and to the thigh
        a = math.radians(-104 + 26 * i); face = max(0, math.cos(a)); top = lambda u, a=a: (math.sin(a + (u - .5) * .62) * .088, 1.735 - .010 * abs(i - 4), .335 + math.cos(a + (u - .5) * .62) * .100); ln = (.72 + .22 * face) * (1 + .10 * math.sin(i * 2.7))
        g = rag(6, 14, top, ln, .12, .014, 1.4, 50 + i, -.02, lean=(0, 0, .035 + .02 * face)); g[:, :3, 0] *= 1.10; g[:, :3, 2] += .012 * np.cos(a); m.sheet(f'hair{i}', g, chain_w(['head', 'hair1', 'hair2', 'hair3']), HR, .004, .75, .45, region='head')
    cp = at(inter(noise(ell((0, .046, -.022), (.092, .096, .112), None, HR), .006, 40, 1, 0, (1, .3, 1)), plane((0, -1.0, .75), -.012), k=.012), hd, hr, .98); m.solid('hairroot', cp, 'head', 420, .005, .8, region='head')
    for s in 'LR': arm(m, L, s, SK, .036, 1.0, .105, TE, .35, 1.0, 1.0, 1.45, palm=(-.25 if s == 'L' else .25, .15, -1), seed=6, tris=(650, 820)); leg(m, L, s, SK, .056, .95, .21, None, tris=(420, 380))

    def gw(u, v):
        a = math.radians(-180 + 360 * u); bk = max(0, -math.cos(a)); q = v * 3; i = min(int(q), 2); w = q - i; n = ['hips', 'gwn1', 'gwn2', 'gwn3']; b = .25 + .75 * bk ** .7; o = {n[i]: (1 - w) * b, n[i + 1]: w * b}; lg = (1 - b) * v ** .6; o['hips'] = o.get('hips', 0) + (1 - b) * (1 - v ** .6); o['thigh' + ('L' if math.sin(a) > 0 else 'R')] = lg; return o
    top = lambda u: (math.sin(math.radians(-180 + 360 * u)) * .150, 1.20 - .10 * max(0, -math.cos(math.radians(-180 + 360 * u))), -.085 + math.cos(math.radians(-180 + 360 * u)) * .125); g = rag(49, 17, top, 1.16, .62, .046, 9, 61, .0)
    for i, u in enumerate(np.linspace(0, 1, 49)): bk = max(0, -math.cos(math.radians(-180 + 360 * u))); v = np.linspace(0, 1, 17); g[i, :, 2] -= bk * v ** 2.2 * .52; g[i, :, 1] = np.maximum(g[i, :, 1], .012 + .02 * (1 - v)); g[i, :, 2] += (1 - bk) * v * .04
    m.sheet('gown', g, gw, GW, .006, .8, .4)
    m.sheet('bodice', rag(19, 7, lambda u: (math.sin(math.radians(-128 + 256 * u)) * .142, 1.455 - .02 * math.cos(math.radians(-128 + 256 * u)), .055 + math.cos(math.radians(-128 + 256 * u)) * .115), .30, -.22, .010, 5, 71, 0, lean=(0, 0, -.13)), lambda u, v: {'chest': 1 - v * .7, 'spine': v * .7}, GW, .005, .8, .3)
    m.point('mouth', 'head', (0, 1.58, .45)); m.point('back', 'chest', (0, 1.34, -.14)); return m


def weep(c):
    gore_finish(.26, 21, low=.2, skip=(1, 5), hands=[((.08, 1.46, .45), .16), ((-.08, 1.46, .45), .16)])(c)


def inward_crown():
    """dh_13_07 The Inward-Facing Crown: it was a king, once, and the crown was put on the wrong way round."""
    SK, BO, FL, DK, TH, IR, CLW = range(7)
    L = LM(hips=(0, .80, -.52), spine=(0, .90, -.32), chest=(0, .92, .02), neck=(0, .94, .26), head=(0, 1.00, .36), top=(0, 1.22, .50), clav=(.08, .95, .14), sh=(.24, .90, .16), el=(.52, .82, .10), wr=(.50, .26, .38), fin=(.50, .05, .52),
           hip=(.13, .78, -.52), kn=(.40, .74, -.30), an=(.42, .10, -.66), toe=(.46, .02, -.48))
    ex = {'veil1': ('chest', (0, 1.02, -.02), (0, .85, -.40), .2, 'torso')}
    for i in range(6): a = math.radians(i * 60); ex[f'fang{i + 1}'] = ('head', (math.sin(a) * .20, 1.06 + math.cos(a) * -.07, .42 + math.cos(a) * .16), (math.sin(a) * .16, 1.26, .50 + math.cos(a) * .12), .07, 'head')
    m = Model('inward_crown', L.skeleton(ex, arm=.055, leg=.075, trunk=.17, headr=.17), 1024,
              [skin('pallor', .52, .8, .7, .15, 1, grime=.7), bone(.62, 1.0, 2), flesh(.52, 1, 3, .25), dark(), glow('hellfire', .34, .85, 4, .3), metal('gold', .46, 1, 1.4, .42, .5, 5), M.Mat(bone(.34, .9, 6).paint, (7, .002, 30))], finish=gore_finish(.42, 17, high=.35, skip=(3, 4)), height=1.35)
    t = union(ell((0, .82, -.50), (.150, .125, .17), None, SK), ell((0, .85, -.28), (.125, .105, .20), None, SK), ell((0, .87, .02), (.205, .165, .235), None, SK), ell((0, .92, .18), (.215, .12, .13), None, SK), k=.07); rb = []
    for i in range(8): z = .17 - i * .052; w = .188 - .010 * abs(i - 2); rb.append(mirror(tube(spline([(.02, 1.025 - i * .004, z), (w * .8, 1.00 - i * .006, z - .01), (w * 1.08, .87, z + .012), (w * .7, .735, z + .03), (.03, .715 + i * .008, z + .05)], 4), .0105, SK)))
    t = union(t, *rb, k=.018); sp = spine([(0, 1.05, .20), (0, 1.055, .0), (0, .985, -.24), (0, .955, -.46), (0, .86, -.66)], .027, BO, 13, 1.5, (0, 1, -.35)); t = noise(t, .008, 11, 0, 4)
    m.solid('trunk', union(t, sp, *[tube(spline([(.05 * s, 1.03, .10 - .09 * i), (.12 * s, 1.03, .06 - .09 * i), (.16 * s, .96, .02 - .09 * i)], 3), [.010, .007, .002], FL) for i in range(5) for s in (1, -1)]), ['hips', 'spine', 'chest', 'neck'], 3000, .0062, 1.0, 12)
    # the crown: a gum of raw flesh, two courses of fangs all pointing in, gilt still nailed round it
    C = A(0, 1.03, .42); Rm = rot(38, 0, 0); gum = union(torus((0, 0, 0), .185, .058, None, 180, 1.1, FL), torus((0, -.055, 0), .160, .062, None, 180, 1.2, SK), ell((0, -.10, 0), (.175, .10, .175), None, SK), k=.04); gum = sub(gum, ell((0, .02, 0), (.140, .115, .140), None, DK), k=.02, m=FL); gum = union(gum, ell((0, -.068, 0), (.090, .025, .090), None, TH)); gum = noise(gum, .012, 13, 1, 2)
    small = teeth_ring(17, .150, .075, BO, seed=3, inward=1.0, rad=.0095); mid = at(teeth_ring(13, .128, .055, BO, seed=5, inward=1.1, rad=.008), (0, -.035, 0)); band = union(torus((0, -.030, 0), .243, .011, None, 180, 2.4, IR), *[ell((math.sin(a) * .250, -.030, math.cos(a) * .250), (.020, .024, .020), None, IR) for a in np.linspace(0, 6.283, 9, endpoint=False)])
    nk = union(tube([(0, .92, .14), (0, .95, .28), (0, .99, .37)], [.13, .115, .13], SK), *[tube([(.10 * s, .90 + .06 * i, .16), (.12 * s, .95 + .04 * i, .30)], [.018, .014], SK) for s in (1, -1) for i in range(3)], k=.03)
    m.solid('maw', union(at(union(gum, small, mid, band), C, Rm), nk), ['head', 'neck', 'chest'], 3700, .0050, 1.35, 5, region='head')
    for i in range(6):
        fs = []
        for j in (-1, 0, 1):
            a = math.radians(i * 60 + j * 19); o = A(math.sin(a), 0, math.cos(a)); l = (.30 if j == 0 else .20) * (1 + .15 * math.sin(i * 2.7 + j)); p = o * .205; fs.append(tube(spline([p - A(0, .045, 0), p + o * .035 + A(0, l * .40, 0), p + o * .005 + A(0, l * .78, 0), p - o * .075 + A(0, l, 0)], 4), [.0235, .021, .013, .0015], BO, k=.004))
        m.solid(f'fang{i + 1}', at(union(*fs), C, Rm), f'fang{i + 1}', 360, .0048, 1.1, region='head')
    str_ = union(*[tube(spline([(math.sin(a) * .24, 0, math.cos(a) * .24), (math.sin(a) * .29, -.08 - .03 * math.sin(a * 5), math.cos(a) * .28), (math.sin(a) * .27, -.22 - .10 * math.sin(a * 3 + 1), math.cos(a) * .25)], 4), [.013, .006, .002], FL) for a in np.linspace(.2, 6.4, 17, endpoint=False)]); m.solid('strings', at(str_, C, rot(12, 0, 0)), 'head', 700, .0045, .7, region='head')
    for s in 'LR': arm(m, L, s, SK, .060, .7, .150, CLW, .35, 1.7, .8, 1.2, palm=(0, -.55, -.6), seed=3, tris=(900, 900)); leg(m, L, s, SK, .080, .65, .25, CLW, tris=(800, 520), long=1.4)
    vm = len(m.mats); m.mats.append(rotten('flesh', .46, .5, .7, .55, 1.3, .5, seed=8))
    for i, sg in enumerate((1, -1)): m.sheet(f'veil{i}', rag(13, 10, lambda u, sg=sg: (sg * .035, 1.065 - .06 * u, .20 - .72 * u), .52, 0, .02, 3, 81 + i, .20 * sg * -1 if False else 0, lean=(sg * .34, 0, -.10)), lambda u, v: {'chest': (1 - u) * (1 - v * .5), 'spine': u * (1 - v * .5), 'veil1': v * .5}, vm, .005, .8, .5)
    m.point('mouth', 'head', tuple(C + A(0, .06, .05))); return m


def lintel_god():
    """dh_13_03 The Breathing Lintel God: the temple prayed for something to hold the roof. It answered."""
    ST, SK, BO, FL, GO, CL, DK, TH, HR, MO = range(10)
    L = LM(hips=(0, 1.75, -.25), spine=(0, 2.05, -.20), chest=(0, 2.75, .00), neck=(0, 3.42, .30), head=(0, 3.52, .52), top=(0, 4.0, .72), clav=(.30, 3.40, .10), sh=(1.18, 3.42, .10), el=(1.62, 2.25, .22), wr=(1.55, .98, .52), fin=(1.52, .42, .72),
           hip=(.36, 1.68, -.25), kn=(.66, .98, .22), an=(.62, .20, -.22), toe=(.72, .04, .26))
    ex = {'jaw': ('head', (0, 3.52, .62), (0, 3.30, .86), .12, 'head'), 'lintel': ('chest', (0, 3.60, -.05), (0, 4.30, -.05), .6, 'extra'), 'ribL': ('chest', (.10, 2.75, .10), (.50, 2.70, .40), .3, 'torso'), 'ribR': ('chest', (-.10, 2.75, .10), (-.50, 2.70, .40), .3, 'torso'), 'heart': ('chest', (0, 2.62, .22), (0, 2.8, .25), .2, 'torso'),
          'ban1': ('lintel', (0, 3.62, .30), 'ban2', .3, 'extra'), 'ban2': ('ban1', (0, 3.05, .34), 'ban3', .3, 'extra'), 'ban3': ('ban2', (0, 2.45, .36), (0, 1.9, .36), .3, 'extra')}
    m = Model('lintel_god', L.skeleton(ex, arm=.24, leg=.24, trunk=.50, headr=.26), 2048,
              [stone('stone', .58, .30, 1, blood=.25), skin('pallor', .52, .9, .7, .15, 2, micro=(1, .006, 20), grime=.8), bone(.62, .9, 3, (8, .003, 20)), flesh(.50, 1, 4, .3, (7, .008, 13)), metal('gold', .50, 1.1, 1.3, .38, .3, 5, (3, .002, 26)), rotten('blood', .42, .8, 1.7, .35, .6, .3, border='gold', seed=6), dark(), glow('hellfire', .46, 1.0, 7, .3, 3), rotten('bone', .58, .5, 1.0, .5, .5, .55, seed=8), M.Mat(stone('stone', .66, .05, 9, blood=.15).paint, (6, .005, 18))], finish=gore_finish(.34, 23, low=.10, skip=(6, 7)), ao_dist=.8, height=4.6)
    # --- the lintel: architrave, arcade, cornice; cracked through, still carrying a piece of the roof
    y0 = 3.62; ln = union(box((0, y0 + .10, -.06), (1.86, .10, .36), None, .02, ST), box((0, y0 + .22, -.06), (1.90, .035, .40), None, .012, MO), box((0, y0 + .46, -.10), (1.76, .22, .30), None, .012, ST), box((0, y0 + .72, -.08), (1.94, .055, .42), None, .015, MO), box((0, y0 + .82, -.08), (2.04, .055, .50), None, .015, ST), box((0, y0 + .905, -.08), (1.96, .035, .44), None, .012, MO))
    arch = poly((0, 0, 0), [(-.095, -.18), (.095, -.18), (.095, .04), (.066, .11), (0, .15), (-.066, .11), (-.095, .04)], .16, None, .004, DK); ln = sub(ln, *[at(arch, (x, y0 + .46, .20)) for x in np.arange(-7, 8) * .245], k=.006, m=DK)
    col = lambda x: union(cyl((x, y0 + .44, .215), .165, .026, .024, None, .004, MO), box((x, y0 + .28, .215), (.036, .018, .036), None, .004, MO), box((x, y0 + .60, .215), (.036, .020, .036), None, .004, MO)); ln = union(ln, *[col(x) for x in (np.arange(-8, 8) + .5) * .245]); dent = repeat(box((0, y0 + .645, .30), (.030, .030, .045), None, .004, MO), .098, -18, 18, 0); ln = union(ln, dent)
    ln = union(ln, *[at(union(ell((0, .03, 0), (.055, .068, .05), None, BO), ell((0, -.03, .02), (.036, .03, .034), None, BO)), (x, y0 + .40, .19)) for x in (-1.47, -.98, -.49, .49, .98, 1.47)])        # the last congregation, in the niches
    crack = union(*[tube(spline([(x, y0 - .1, .4), (x + .05, y0 + .2, .4), (x - .06, y0 + .45, .4), (x + .04, y0 + .75, .4), (x + .09, y0 + 1.0, .4)], 4), [.05, .022, .03, .02, .06], ST) for x in (-1.22, .74)]); ln = sub(ln, *[fcone((x + dx0, y0 + ya, .1), (x + dx1, y0 + yb, .1), .022, .030, (0, 0, 1), 16, ST) for x in (-1.22, .74) for dx0, ya, dx1, yb in ((0, -.05, .06, .2), (.06, .2, -.05, .5), (-.05, .5, .08, 1.0))], k=.02)
    ln = sub(ln, noise(ell((2.05, y0 + .95, .2), (.36, .30, .5), None, ST), .08, 4), noise(ell((-2.0, y0 + .1, .3), (.26, .22, .4), None, ST), .07, 5), noise(ell((-.55, y0 + 1.0, .35), (.26, .13, .2), None, ST), .05, 6), k=.02)
    top = union(*[box((x, y0 + 1.02 + .05 * math.sin(i * 3), -.12 + .1 * math.sin(i * 1.3)), (.13 + .05 * math.sin(i), .09, .16), (8 * math.sin(i * 2), 30 * i, 10 * math.cos(i * 1.5)), .02, ST) for i, x in enumerate((-1.45, -1.12, -.2, .15, .48, 1.2, 1.5))]); m.solid('lintel', noise(union(ln, top), .022, 5, 0, 2), 'lintel', 6500, .0155, .85, region='extra')
    halo = at(union(torus((0, 0, 0), .52, .030, (90, 0, 0), 180, 1, GO), torus((0, 0, 0), .43, .013, (90, 0, 0), 180, 1, GO), at(polar(union(cone((0, 0, .53), (0, 0, .82), .034, .003, GO)), 14), (0, 0, 0), (90, 0, 0)), at(polar(cone((0, 0, .53), (0, 0, .67), .020, .003, GO), 14, 360 / 28), (0, 0, 0), (90, 0, 0))), (0, 3.86, .38), (-8, 0, 0)); m.solid('halo', halo, 'neck', 1300, .010, .8, region='extra')
    # --- the body hung beneath it: shoulders grown into the stone, a chest with its doors open
    t = union(ell((0, 1.80, -.25), (.42, .30, .33), None, SK), ell((0, 2.12, -.16), (.31, .36, .25), None, SK), ell((0, 2.80, -.06), (.66, .60, .42), None, SK), ell((0, 3.28, .0), (.95, .30, .36), None, SK), mirror(ell((1.0, 3.42, .06), (.38, .27, .32), None, SK)), mirror(fcone((.12, 3.36, .24), (.95, 3.46, .16), .13, .15, (0, 1, 0), .8, SK)), k=.20)
    t = union(t, *[mirror(tube(spline([(.42 + .15 * i, 3.18, .22), (.46 + .17 * i, 3.45, .22), (.50 + .18 * i, 3.70, .16)], 4), [.05, .032, .055], FL)) for i in range(5)], k=.05); t = sub(t, ell((0, 2.72, .36), (.40, .56, .34), (-4, 0, 0), FL), k=.08, m=FL); t = sub(t, ell((0, 2.66, .30), (.28, .40, .30), None, DK), k=.05, m=DK); t = noise(t, .035, 3.2, 0, 5)
    gut = union(*[tube(spline([(.18 * math.sin(i * 2.1), 2.25 - .02 * i, .20), (.22 * math.cos(i * 1.7), 2.10 - .05 * i, .29), (.16 * math.sin(i * 1.3 + 2), 1.95 - .06 * i, .27), (.10 * math.cos(i * 2.9), 1.72 - .10 * i, .22)], 5), .042, FL) for i in range(6)], k=.02)
    m.solid('trunk', union(t, gut, drips((-.34, 2.36, .34), (.34, 2.36, .34), 13, .55, .022, FL, 5), spine([(0, 3.45, -.32), (0, 2.95, -.46), (0, 2.40, -.42), (0, 1.80, -.52)], .085, BO, 11, 1.0)), ['hips', 'spine', 'chest', 'clavL', 'clavR'], 5200, .018, .9, 12)
    m.solid('heart', noise(union(ell((0, 2.64, .20), (.17, .21, .15), (0, 0, 20), TH), tube(spline([(.02, 2.80, .20), (.10, 2.98, .16), (-.04, 3.08, .12)], 4), [.07, .055, .05], FL), tube(spline([(-.05, 2.80, .22), (-.16, 2.94, .18), (-.26, 2.96, .06)], 4), [.05, .04, .04], FL), k=.04), .02, 7, 1), 'heart', 700, .010, .9)
    for s, sg in (('L', 1), ('R', -1)):
        rb = [tube(spline([(sg * .10, 3.16 - .135 * i, -.30), (sg * (.52 - .02 * i), 3.10 - .14 * i, -.10), (sg * (.60 - .03 * i), 2.98 - .145 * i, .22), (sg * (.44 - .02 * i), 2.88 - .145 * i, .46), (sg * (.15 + .02 * i), 2.86 - .14 * i, .53)], 5), lambda u: .042 * (1 - .55 * max(0, u - .4)), BO, k=.01) for i in range(6)]; m.solid('rib' + s, union(*rb, *[tube(spline([(sg * (.36 - .03 * i), 2.88 - .14 * i, .47), (sg * (.35 - .03 * i), 2.80 - .14 * i, .46), (sg * (.34 - .03 * i), 2.74 - .14 * i, .47)], 3), [.02, .009, .02], FL) for i in range(5)]), 'rib' + s, 1500, .012, 1.0, region='torso')
    # --- the head in its niche: veiled in its own beard, eyes long since given to the choir
    f = at(head(SK, hole=DK, teeth=BO, gaunt=1.0, nose=1.2, eyes='sunk', socket=1.3, brow=1.6, jaw=30, lips=False, ears=False), (0, 3.70, .66), (16, 0, 0), 2.15); nk = union(tube([(0, 3.34, .12), (0, 3.50, .40), (0, 3.60, .52)], [.24, .17, .15], SK), *[mirror(tube([(.18, 3.32, .28), (.10, 3.56, .60)], [.035, .024], SK)) for _ in (0,)], k=.06); eyes = mirror(ell((.031 * 2.15, 3.71, .66 + .072 * 2.15), .021, None, TH))
    m.solid('head', union(f, nk, eyes), ['head', 'neck', 'chest'], 2600, .0085, 1.4, 5, region='head')
    for i, a in enumerate((-62, -31, 0, 31, 62)): top = lambda u, a=a: (math.sin(math.radians(a + (u - .5) * 34)) * .15, 3.52 - .04 * abs(a) / 60, .70 + math.cos(math.radians(a + (u - .5) * 34)) * .13); m.sheet(f'beard{i}', rag(9, 14, top, 1.0 - .006 * abs(a), .10, .035, 2.2, 90 + i, .03), chain_w(['head', 'head', 'chest']) if False else (lambda u, v: {'jaw': 1 - v * .8, 'chest': v * .8}), HR, .012, .7, .4, region='head')
    m.sheet('veil', drape(27, 15, (0, 3.735, .60), (.235, .285, .275), 48, 312, .85, .06, .40, .035, 5, 97, .30, (0, 0, -.12)), lambda u, v: {'head': 1 - max(0, v - .4), 'chest': max(0, v - .4)}, HR, .012, .85, .4, region='head'); m.solid('skullcap', at(inter(ell((0, .050, -.02), (.094, .094, .112), None, HR), plane((0, -1, .5), -.010), k=.01), (0, 3.70, .66), (16, 0, 0), 2.2), 'head', 380, .012, .7, region='head')
    # --- arms: the temple's own columns, and hands to match
    for s, F, sg in (('L', lambda n: n, 1), ('R', flip, -1)):
        a, e, w, fn = (A(*L[k]) for k in ('sh', 'el', 'wr', 'fin')); d1, d2 = unit(e - a), unit(w - e); R1, R2 = aim(d1), aim(d2); q1, q2 = np.linalg.norm(e - a), np.linalg.norm(w - e)
        up = at(union(sub(cyl((0, q1 * .50, 0), q1 * .36, .200, .175, None, .01, ST), polar(cyl((0, q1 * .5, .205), q1 * .34, .026, .022, None, 0, ST), 16), k=.01), lathe((0, q1 * .84, 0), [(0, 0), (.19, 0), (.235, .03), (.235, .06), (.19, .09), (.22, .13), (.22, .17), (0, .17)], None, .006, MO), torus((0, q1 * .16, 0), .215, .035, None, 180, 1, MO)), a, R1); fl = union(*[tube(spline([A(0, .10, 0) + R1 @ A(math.sin(t) * .20, -.05, math.cos(t) * .20) + a, R1 @ A(math.sin(t + .3) * .215, q1 * .2, math.cos(t + .3) * .215) + a, R1 @ A(math.sin(t + .5) * .20, q1 * (.38 + .1 * math.sin(t * 5)), math.cos(t + .5) * .20) + a], 4), [.06, .035, .006], FL) for t in np.linspace(0, 6.283, 9, endpoint=False)], k=.03)
        m.solid('arm' + s, F(noise(union(up, fl), .014, 6, 0, 1 + sg)), 'arm' + s, 1700, .013, .8)
        fo = at(union(sub(cyl((0, q2 * .5, 0), q2 * .37, .175, .205, None, .01, ST), polar(cyl((0, q2 * .5, .205), q2 * .36, .026, .030, None, 0, ST), 16), k=.01), ell((0, 0, 0), (.21, .19, .21), None, FL), lathe((0, q2 * .05, 0), [(0, 0), (.20, 0), (.22, .04), (.19, .09), (.215, .13), (0, .13)], None, .006, MO), lathe((0, q2 * .86, 0), [(0, 0), (.21, 0), (.235, .035), (.235, .07), (.26, .10), (.26, .155), (0, .155)], None, .006, MO), torus((0, q2 * .5, 0), .215, .016, None, 180, 1.6, GO)), e, R2); m.solid('fore' + s, F(noise(fo, .014, 6, 0, 4 + sg)), 'fore' + s, 1900, .013, .8)
        hd = hand(w + d2 * .06, fn - w, (-.55, -.25, -.45), .42, [.55, .45, .5, .7, .4], 1.3, SK, BO, .42, 1, k=.03, long=1.15, jitter=.2, seed=3); m.solid('hand' + s, F(noise(union(hd, tube([lerp(e, w, .94), w + d2 * .12], [.19, .17], SK), *[tube([w - d2 * .02 + A(math.sin(t) * .20, .0, math.cos(t) * .19), w + d2 * .22 + A(math.sin(t) * .15, 0, math.cos(t) * .12)], [.030, .012], FL) for t in np.linspace(0, 6.283, 9, endpoint=False)], k=.05), .014, 7)), 'hand' + s, 1900, .011, 1.0); m.point('hand' + s, 'hand' + s, (sg * fn[0], .25, fn[2]))
        leg(m, L, s, SK, .27, .3, .62, BO, tris=(1300, 800), scale=.8, k=.09)
    m.solid('capital', union(*[F(n) for F in (lambda n: n, flip) for n in (torus((1.18, 3.44, .10), .25, .05, (0, 0, 20), 180, 1, MO),)]), 'chest', 400, .016, .6)
    skirt(m, L, CL, 1.92, .46, .38, 1.15, ((-26, 26), (32, 90), (-90, -32), (98, 178), (-178, -98)), .20, 33, .7, cz=-.24, wave=.035, ny=12)
    for i, x in enumerate((-1.45, -.95, .95, 1.45)): m.sheet(f'banner{i}', rag(8, 14, lambda u, x=x: (x + (u - .5) * .34, 3.66, .34), 1.55 + .3 * math.sin(i * 4), .06, .03, 1, 101 + i), chain_w(['ban1', 'ban2', 'ban3']) if False else (lambda u, v: {'lintel': max(0, 1 - v * 2), 'ban2': 1 - abs(v * 2 - 1), 'ban3': max(0, v * 2 - 1)}), CL, .010, .75, .4, region='extra')
    m.solid('chains', union(*[link_chain([(x, 3.66, .36), (x + .04, 3.2, .38), (x, 2.7, .37)], .042, .012, GO, 11) for x in (-1.72, 1.70)]), 'lintel', 1200, .008, .6, region='extra')
    m.point('mouth', 'head', (0, 3.52, .95)); m.point('heart', 'heart', (0, 2.64, .35)); m.extras['boss'] = True; return m


BUILD = [cantilever_hand, wicker_porter, mourner, inward_crown, lintel_god]
