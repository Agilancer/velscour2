"""The Bone Wastes, a bare draft out of words. Grey ash that falls and falls, a wafer of sun behind it, fires of marrow, and the skeletons of things that should not have had skeletons."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('carcass_a', 'ash', '#4a4844 #8d8a84 #2c2a28 #c8c4a8', drift=.9, char=.15, bones=.45, crust=.4, prints=.5, across=4.2)
ground('carcass_b', 'bones', '#4c4a40 #b4ae90 #8d8a70 #5c5a30', many=1.4, set=1, old=.7, across=3.4)
ground('carcass_c', 'cracked', '#5c5a54 #7c7a70 #2a2c1c #8c8e44', plate=44, gap=4, wet=.2, across=3.8)
B1, B2, OLD, SAP = 'bone#c4bea0', 'bone#98927a', 'bone#6c6858', 'glow#b8c040'
wall('v_carcass_wall_a', 'bone', '#a49e84 #c0ba9c', has='skulls:-1.2', crown='ragged', foot='drift'); wall('v_carcass_wall_b', 'dune', '#7c7a74 #5c5a54 #c8c2a4', has='skulls:1', buried=1.3)
@thing('v_carcass_blade', tris=1800)
def _(g):
    """A shoulder blade as high as a gate, stuck in the ash."""
    P = np.array([(-1.0, -.2, 0), (-1.3, 1.6, .05), (-1.0, 3.0, .1), (.1, 3.3, .1), (1.2, 2.9, .1), (.8, 1.4, 0), (.3, -.2, 0)]); c = P.mean(0)
    for s in (-.07, .07): g.add((np.vstack([P + (0, 0, s), c + (0, 0, s * 2.4)]), np.array([(i, (i + 1) % 7, 7) if s > 0 else ((i + 1) % 7, i, 7) for i in range(7)]), None), g.st(B1))
    g.add(tube(np.vstack([P, P[:1]]), .13, 6), g.st(B2)); g.add(tube([(-1.15, 2.0, .1), (0, 2.3, .42), (1.05, 2.5, .1)], [.10, .15, .10], 6), g.st(B1)); g.add(lump(.3, g.g, (.05, .1, 0), .1, 1), g.st(B2))
post('v_carcass_post', 'spine', '#c4bea0'); stub('v_carcass_stub', 'spine', '#98927a'); low('v_carcass_low', 'bones', '#b4ae92'); beyond('v_carcass_beyond', 'ribs', '#7c7a70'); weed('v_carcass_weed', 'hair', '#6c6a60')
stair('v_carcass_stair', 'bone', '#b4ae92', litter='bones'); lamp('v_carcass_lamp_a', 'brazier', '#d4dc58', '#4a463c', foot='bone', bowl='bowl'); lamp('v_carcass_lamp_c', 'skull', '#d4dc58', on='floor')
small('v_carcass_bones', 'bones', '#c4bea0'); small('v_carcass_urn', 'urn', '#6c6a62'); small('v_carcass_cairn', 'cairn', '#8d8a84', on='skull'); small('v_carcass_eggs', 'eggs', '#b4ae8c'); small('v_carcass_box', 'cage', '#8c866c'); small('v_carcass_pot', 'pot', '#3c3a34 #c3c46a'); small('v_carcass_sack', 'sack', '#5c564a'); small('v_carcass_nest', 'nest', '#7c765c'); small('v_carcass_geode', 'geode', '#8c866c #c3c46a')
def ribs(g, h, n, w, step=.62, z0=0.):
    """A ribcage to walk through: the back on top, open at both ends."""
    S = [(0, h + .12 * math.sin(i), z0 - i * step) for i in range(-1, n + 1)]; g.add(tube(spline(S, 2), .17, 7), g.st(B2)); [g.add(lump((.26, .30, .20), g.g, p, .08, 1), g.st(B1)) for p in S]
    for i in range(n):
        z = z0 - i * step; k = 1 - .10 * abs(i - n / 2)
        for s in (-1, 1): g.add(tube(spline([(0, h, z), (s * w * .62 * k, h * .97, z + .05), (s * w * k, h * .60, z + .12), (s * w * .86 * k, h * .22, z + .2), (s * w * .62 * k, -.1, z + .26)], 3), np.linspace(.15, .08, 13), 6), g.st(B1 if i % 2 else B2))
@thing('v_carcass_arch')
def _(g): ribs(g, 3.6, 3, 1.9)
@thing('v_carcass_bell')
def _(g):
    """The skeleton of a bell. Nobody knows how."""
    for k in range(9): a = k / 9 * TAU; g.add(tube(spline([(.18 * math.sin(a), 2.5, .18 * math.cos(a)), (.62 * math.sin(a), 2.1, .62 * math.cos(a)), (.80 * math.sin(a), 1.2, .80 * math.cos(a)), (1.15 * math.sin(a), .25, 1.15 * math.cos(a))], 2), [.05, .07, .08, .08, .08, .09, .10], 5), g.st(B1 if k % 2 else B2))
    for r, y in ((.66, 2.05), (.82, 1.2), (1.17, .22)): g.add(tube([(r * math.sin(a), y, r * math.cos(a)) for a in np.linspace(0, TAU, 13)], .07, 5), g.st(B2))
    g.add(tube([(0, 2.5, 0), (.05, 1.4, .05), (.1, .7, .1)], [.06, .05, .16], 6), g.st(OLD)); g.add(lump(.24, g.g, (.1, .62, .1), .1, 1), g.st(SAP)); g.small('bones', (1.1, 0, .9), 30, 1.)
@thing('v_carcass_great', great=True)
def _(g):
    """The ribcage. The place of the heart has been swept."""
    ribs(g, 4.3, 6, 2.9, .72, 1.6)
    for a in np.linspace(0, TAU, 8)[:-1]: g.add(lump(.20, g.g, (1.1 * math.sin(a), .08, 1.1 * math.cos(a)), .2, 1), g.st(B2))
    for x, z in ((-1.7, 2.0), (1.8, 1.9)): g.lamp('skull', (x, 0, z), '#d4dc58')
    g.add(tube(spline([(0, 4.3, 2.2), (.1, 4.6, 2.8), (.2, 4.2, 3.3)], 3), .16, 6), g.st(B2)); g.add(lump((.50, .46, .66), g.g, (.2, 3.9, 3.5), .05, 2), g.st(B1)); [g.add(lump(.14, g.g, (.2 + s * .24, 3.95, 4.02), 0, 1), g.st(SAP)) for s in (-1, 1)]; g.add(tube([(.2, 3.6, 3.7), (.2, 3.35, 4.3)], [.34, .16], 7), g.st(B2))

@make
def v_carcass_cage():
    def f(T, at, q):
        b = q.stuff((.62, .58, .44, .7)); d = q.stuff((.40, .37, .28, .8)); y = float(at['hips'][1]); T.add(tube([(0, y + .62, -.55), (0, y + .72, -.1), (0, y + .66, .40)], .055, 6), d, bone='hips')
        for i in range(5):
            z = -.5 + i * .22
            for s in (-1, 1): T.add(tube(spline([(0, y + .68, z), (s * .40, y + .60, z), (s * .50, y + .22, z + .04), (s * .26, y - .10, z + .07)], 2), [.05, .045, .04, .035, .03, .025, .02], 5), b, bone='hips')
    return QT.beast('v_carcass_cage', 'crawler', like='spider', size=1.25, hide='bone', tone=(1.05, 1., .78), legs=6, limb='finger', eyes='bile', head='skull', headsize=1.1, blood=.35, extra=f)
@make
def v_carcass_worm(): return QT.beast('v_carcass_worm', 'worm', like='leech', size=1.1, hide='flayed', tone=(1.1, .55, .48), head='maw', thick=1.15, rear=1.3, grows=[('spine', 'back', 9, 2.2), ('plate', 'back', 5, 1.4)], blood=.9)
@make
def v_carcass_vulture(): return QB.body('v_carcass_vulture', tall=2.15, wide=.95, gaunt=.7, hump=.9, lean=34, neck=1.7, arm=1.25, head=('crow', 'hide'), skin=(.52, .20, .18), wears=[('shawl', ('dun', (.05, .05, .055))), ('coat', ('dun', (.045, .045, .05)))], R='crook', back='wings', grows=[('feather', 'shoulders', 14, 1.6), ('feather', 'arms', 10, 1.4)], blood=.7)
@make
def v_carcass_tenant():
    def f(T, at, q):
        b = q.stuff((.60, .56, .42, .7)); d = q.stuff((.34, .32, .24, .85)); s = q.s; c = np.array(at['chest'], float); 
        for k, (w, y) in enumerate(((.62, .10), (.50, .42), (.38, .70), (.26, .94))):
            y0 = c[1] + (y - .1) * s; R = w * s
            for i in range(8): a = i / 8 * TAU; p = np.array([c[0] + R * math.sin(a), y0, c[2] + R * math.cos(a)]); T.add(tube([p, p + (0, .15 * s, 0), p + (-.05 * R * math.sin(a), .30 * s, -.05 * R * math.cos(a))], [.05 * s, .034 * s, .05 * s], 5), b, bone='chest')
            T.add(tube([(c[0] + R * 1.06 * math.sin(a), y0 + .30 * s, c[2] + R * 1.06 * math.cos(a)) for a in np.linspace(0, TAU, 9)], .055 * s, 5), d, bone='chest'); T.add(lump((R * .82, .15 * s, R * .82), q.g, (c[0], y0 + .15 * s, c[2]), .1, 1), q.stuff((.05, .05, .035, .9)), bone='chest')
        T.add(tube([(c[0], c[1] + 1.10 * s, c[2]), (c[0], c[1] + 1.5 * s, c[2])], [.24 * s, .02], 6), b, bone='chest')
    return QT.beast('v_carcass_tenant', 'blob', like='bones', size=1.85, hide='bone', tone=(.95, .90, .72), tall=.95, wide=1.1, arms=1, eyes='bile', head='bull skull', guardian=True, blood=.6, extra=f)
