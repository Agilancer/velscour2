"""The household: whoever kept a great house running and has not been told that it is over. Made over from the court of the sister game (free, theirs and ours have the same owner). Recipes as in monsters.py and deadbook.py; what they do and how they go: src/lands/household/foes.js.
Their outlines were good already: a picture frame for a face, a lamp for a head, a crown on a cook. What they get here is the game's own paint (nothing blue as a toy, nothing yellow as butter), a tool of their trade in the hand and what it has done to them.

    . tools/meshy/env.sh; $PY tools/borrow/housebook.py [name ...] [--out DIR] [--jobs 3]"""
import bandbook as B
from bandbook import S, D, grip, pole
OLD, WINE, LEAD, WAX, BRASS, SOOT = ((1.10, .98, .82), .22), ((1.16, .84, .80), .26), ((.90, .98, 1.08), .24), ((1.10, 1.0, .78), .24), ((1.16, .96, .66), .26), ((1.0, .96, .94), .22)
LONG = {'neck': (1, 1.12), 'arm': (.96, 1.08), 'fore': (.98, 1.14), 'hand': 1.16}; BIG = {'arm': (1.08, 1.05), 'fore': (1.14, 1.08), 'hand': 1.16, 'chest': 1.05}; HAND = {'hand': 1.12}
BOW, STAND = {'chest': (0, -.04, .09), 'neck': (0, -.03, .05), 'head': (0, -.04, .06)}, {'chest': (0, -.02, .04), 'head': (0, -.02, .03)}
R = lambda f, h, skin, build, lean, add=(), **k: dict(f='court_' + f, h=h, hue=skin, build=build, lean=lean, add=list(add), **{'sat': .80, 'light': .88, 'old': .5, 'blood': .45, 'land': ('dust', .10), **k})
HOUSE = {
    'house_binder': R('binder', 2.35, OLD, BIG, BOW, [S('v_letter_bundle', 'load:chest', (0, -.30, -.21), (0, 0, 8), .50, 600)]),
    'house_captain': R('captain', 2.15, LEAD, HAND, STAND, [pole('w_gate_lance', 2.2, .42, tris=900)], rust=.35),
    'house_clockmaker': R('clockmaker', 1.98, BRASS, LONG, BOW, [grip('maces/bluewheel_mace', 1.05, tris=900), S('p_diffgear', 'load:chest', (0, -.30, -.17), (90, 0, 0), .42, 700)], sat=.63, rust=.3),
    'house_distiller': R('distiller', 1.92, WINE, LONG, BOW, [S('w_eye_jar', 'hang:A:1:handL', (.02, -.42, .02), (0, 0, 0), .36, 700), S('dead_ladle', 'handR', ('grip', .74), (-90, 0, 0), .95, 500)], touch=[dict(like=((.70, .14, .20), .45), to=(.13, .052, .050), rough=.85, amt=.8), dict(bones='thigh shin', to=(.075, .058, .050), amt=.65)], glow=((.45, 1., .30), .35, .9)),
    'house_duchess': R('duchess', 1.96, WINE, {'neck': (1, 1.10), 'hand': 1.12, 'fore': (1, 1.10)}, STAND, [grip('w_rose_rapier', 1.15, at=.12, tris=700)], sat=.75, light=.86),
    'house_feast': R('feast', 2.75, OLD, {**BIG, 'head': .92}, STAND, [grip('axes/butcher_axe', 1.15, at=.2, tris=800)], sat=.75, blood=.8),
    'house_framer': R('framer', 1.90, WAX, LONG, BOW, [grip('maces/war_hammer', .92, tris=700)], sat=.68),
    'house_glass': R('glass', 2.06, LEAD, {'neck': (1, 1.12), 'fore': (.96, 1.16), 'hand': 1.2}, STAND, [grip('w_glass_rapier', 1.2, at=.12, tris=800)], sat=.75, light=1.12, blood=.25),
    'house_greatwork': R('greatwork', 2.85, BRASS, {**BIG, 'fore': (1.22, 1.12), 'hand': 1.26}, BOW, sat=.63, light=.88, blood=.7),
    'house_indexer': R('indexer', 1.80, WAX, LONG, BOW, [S('w_map_tome', 'handL', 'grip', (70, 0, 0), .46, 700), grip('w_ink_wand', .62, at=.1, tris=500)]),
    'house_jarmother': R('jarmother', 2.40, SOOT, {**BIG, 'hand': 1.24}, BOW, [S('w_eye_jar', 'hips', (.45, -.24, .22), (0, 0, -8), .32, 500), S('w_slime_jar', 'hips', (-.45, -.26, .20), (0, 40, 8), .30, 500), S('w_eye_jar', 'load:chest', (.0, -.10, -.30), (-8, 0, 0), .46, 600)], glow=((.35, 1., .62), .3, .8)),
    'house_keeper': R('keeper', 2.55, ((1.04, 1., .80), .40), {**BIG, 'hand': 1.24}, BOW, [grip('maces/iron_maul', 1.55, at=.3, tris=900), S('throne_chain', 'hang:A:2:hips', (.17, -.42, .19), (90, 0, 0), .80, 700)], sat=.68, land=('moss', .07)),
    'house_kennelmaster': R('kennelmaster', 2.10, SOOT, BIG, BOW, [grip('maces/flanged_mace', .95, tris=700)], light=1.0, land=('mud', .2)),
    'house_lector': R('lector', 1.94, ((.90, 1.02, .90), .30), LONG, BOW, [S('w_sutra_tome', 'handL', 'grip', (70, 0, 0), .38, 700)], sat=.54, light=.86, touch=[dict(own=[1], to=(.055, .075, .050), rough=.8, amt=.85)], land=('mould', .34), blood=.3),
    'house_marshal': R('marshal', 2.45, LEAD, BIG, STAND, [grip('w_executioner', 1.75, at=.26, tris=1100)], rust=.4, light=.86),
    'house_matron': R('matron', 2.25, ((1.02, .92, 1.0), .30), LONG, BOW, [grip('w_crow_crook', 1.9, at=.8, tris=800)], sat=.57, light=.9),
    'house_painter': R('painter', 1.86, OLD, {'fore': (1, 1.10), 'hand': 1.2}, BOW, [grip('w_ink_wand', .95, at=.2, tris=500), S('v_cure_pail', 'hang:A:1:handL', (.0, -.42, .02), (0, 0, 0), .30, 500, 'big')], sat=.72, blood=.9),
    'house_quartermaster': R('quartermaster', 2.65, SOOT, BIG, STAND, [grip('maces/iron_maul', 1.6, at=.30, tris=900)], legs=1.6, sat=.42, light=.80, rust=.2, touch=[dict(bones='thigh shin', to=(.10, .078, .062), amt=.6), dict(bones='head hand fing', to=(.36, .31, .24), amt=.45)]),
    'house_regulator': R('regulator', 2.10, LEAD, LONG, STAND, [pole('w_compass_staff', 2.0, .46, tris=900)], sat=.68, light=.9),
    'house_starreader': R('starreader', 2.12, ((.98, .92, 1.04), .28), {**LONG, 'neck': (1, 1.2)}, BOW, [pole('w_star_wand', 1.15, .35, tris=700)], touch=[dict(own=[1], sat=.2, light=.42, rough=.6)], sat=.63, light=1.12, blood=.3),
    'house_striker': R('striker', 2.80, ((1., 1., .88), .40), {**BIG, 'fore': (1.2, 1.1), 'hand': 1.24}, BOW, [], sat=.63, light=.95, rust=.5, land=('moss', .14)),
}
for r in HOUSE.values(): r['touch'] = [dict(own=[1], sat=.60, light=.76, rough=.62), *r.get('touch', ())]          # what they hold is as old as they are, and never louder than the head (round 47)
D.DEAD.clear(); D.DEAD.update(HOUSE)
if __name__ == '__main__': B.run(HOUSE)
