"""Quaternius' Universal Animation Library 1 and 2 (CC0), read off its own skeleton into turns that any body of ours can do. The heroes' motion since 29 December 2026 comes from here and from nowhere else.

1. In Blender (tried with 5.2, through the MCP or its console; it works in a scene of its own, "UAL", and takes away only what it brought):
     import runpy; runpy.run_path('<repo>/tools/motion/ual_read.py', init_globals=dict(SRC='<folder with both archives unpacked>', OUT='<folder for npz>', BODY='M', PART='0/2'))
   BODY: 'M' the mannequin of the library, 'F' the Female Mannequin of UAL 2 with the library's clips laid on her own bones (the zips hold no clips of her own): narrower shoulders, shorter upper arms. PART: every n-th clip, when all at once takes too long.
   Every clip twice: <OUT>/<body>/<Clip>.npz as it stands on the spot, <OUT>/<body>/<Clip>_RM.npz with the way it travels (the archive's _RM file); for a blow or a leap the second knows where the boots really stood.
2. Outside:  python tools/motion/ual_read.py check <OUT>     what must hold of every clip, by number; exit 1 if anything does not
3. python tools/motion/ual_read.py deal <OUT> <hero> <folder> name=Clip[,rm][,mirror] ...     hands clips to one hero under his own names, as <Hero>_Pack__<name>.npz; then fit.py and pack.py as ever

The bones are named one by one, with their capitals (it is `Head`, not `head`); one that is missing stops everything. What is written: tools/motion/read.py (fifteen turns away from the rest, limbs in a frame of their own, so that the roll of
the source's bones does not matter; hips and ankles in leg lengths; which way the knees point), and `man`: shoulder, upper arm and forearm of the mannequin in metres, by which fit.py knows where its hands were."""
import sys, os, math, numpy as np
try: import bpy
except ImportError: bpy = None

BODY_BONES = ['pelvis', 'spine_02', 'spine_03', 'neck_01', 'Head', 'clavicle_l', 'clavicle_r']                                     # hips spine chest neck head clavL clavR
LIMB_BONES = [('upperarm_l', 'lowerarm_l'), ('upperarm_r', 'lowerarm_r'), ('lowerarm_l', 'hand_l'), ('lowerarm_r', 'hand_r'), ('hand_l', 'middle_01_l'), ('hand_r', 'middle_01_r')]
FOOT_BONES = ['foot_l', 'foot_r']; LEG_BONES = [('thigh_l', 'calf_l', 'foot_l'), ('thigh_r', 'calf_r', 'foot_r')]
ALL = sorted({*BODY_BONES, *FOOT_BONES, *(b for p in LIMB_BONES for b in p), *(b for p in LEG_BONES for b in p)}); COUNT = 65
REST = np.array([[0, 1.173, 0], [.0923, .0982, -.0483], [-.0923, .0982, -.0483], [.0923, 1.097, -.018]])                            # hips, ankles and left hip joint of the rest every set of the game shares (motion.js keeps the first it reads)
C = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float)                                                                              # Blender's axes (left +X, forward -Y, up +Z) into the game's (left +X, up +Y, forward +Z)
FILES = {'UAL1': 'ual1/Universal Animation Library[Standard]/Unreal-Godot/UAL1_Standard', 'UAL2': 'ual2/Universal Animation Library 2[Standard]/Unreal-Godot/UAL2_Standard'}
WOMAN = 'ual2/Universal Animation Library 2[Standard]/Female Mannequin/Unreal-Godot/Mannequin_F.glb'

def unit(v): return v / np.linalg.norm(v, axis=-1, keepdims=True)
def frame(y, z=(0, 0, 1.)): y = unit(y); z = np.asarray(z) - y * (y @ np.asarray(z)); z = unit(z); return np.stack([np.cross(y, z), y, z], 1)
def quat(M):
    """Turning matrices [..., 3, 3] as x y z w."""
    M = np.asarray(M, float); m = M.reshape(-1, 3, 3); o = np.zeros((len(m), 4))
    for i, r in enumerate(m):
        t = np.trace(r)
        if t > 0: s = math.sqrt(t + 1) * 2; o[i] = (r[2, 1] - r[1, 2]) / s, (r[0, 2] - r[2, 0]) / s, (r[1, 0] - r[0, 1]) / s, s / 4
        else:
            a = int(np.argmax(np.diag(r))); b, c = (a + 1) % 3, (a + 2) % 3; s = math.sqrt(max(1e-12, 1 + r[a, a] - r[b, b] - r[c, c])) * 2; o[i, a] = s / 4; o[i, b] = (r[b, a] + r[a, b]) / s; o[i, c] = (r[c, a] + r[a, c]) / s; o[i, 3] = (r[c, b] - r[b, c]) / s
    return unit(o).reshape(M.shape[:-2] + (4,))
def turns(rest, head, W, H):
    """rest, head: {bone: matrix, place} at rest; W, H: {bone: [n, 3, 3], [n, 3]} moving; all in the game's axes and metres. -> q, p, k of read.py"""
    leg = np.mean([np.linalg.norm(head[b] - head[a]) + np.linalg.norm(head[c] - head[b]) for a, b, c in LEG_BONES]); D = {b: W[b] @ rest[b].T for b in ALL}; F = {a: frame(head[b] - head[a]) for a, b in LIMB_BONES}
    q = np.stack([quat(D[b]) for b in BODY_BONES] + [quat(D[a] @ F[a]) for a, _ in LIMB_BONES] + [quat(D[b]) for b in FOOT_BONES], 1)
    for i in range(1, len(q)): q[i][(q[i] * q[i - 1]).sum(1) < 0] *= -1                                                              # the short way round, always
    up = np.array([0, REST[1, 1] - head['foot_l'][1] / leg, 0]); mid = (H['thigh_l'] + H['thigh_r']) / 2 / leg; hips = mid - D['pelvis'] @ np.array([0, REST[3, 1] - REST[0, 1], REST[3, 2]]) + up          # the hip joints are what counts: the pelvis bone sits elsewhere in every skeleton
    return q, np.stack([hips] + [H[f] / leg + D[f] @ up for f in FOOT_BONES], 1), np.stack([D[a] @ np.array([0, 0, 1.]) for a, _, _ in LEG_BONES], 1), leg

def blender(src, out, body, part):
    win = bpy.context.window_manager.windows[0] if bpy.context.window_manager.windows else None; home = win.scene if win else None; sc = bpy.data.scenes.get('UAL') or bpy.data.scenes.new('UAL'); sc.render.fps = 30; sc.render.fps_base = 1; i, n = (int(v) for v in part.split('/')); done = []; os.makedirs(f'{out}/{body}', exist_ok=True)
    if win: win.scene = sc
    area = next((a for a in win.screen.areas if a.type == 'VIEW_3D'), None) if win else None; ov = dict(scene=sc, view_layer=sc.view_layers[0], **(dict(window=win, area=area, region=next(r for r in area.regions if r.type == 'WINDOW')) if area else {}))
    def bring(path):
        old, acts = set(bpy.data.objects), set(bpy.data.actions)
        with bpy.context.temp_override(**ov): bpy.ops.import_scene.gltf(filepath=path, disable_bone_shape=True)
        new = [o for o in bpy.data.objects if o not in old]; A = next(o for o in new if o.type == 'ARMATURE'); names = {b.name for b in A.data.bones}; assert len(names) == COUNT, f'{path}: {len(names)} bones, not {COUNT}'; lost = [b for b in ALL if b not in names]; assert not lost, f'{path}: no bone called {lost}'
        for o in new:
            if o is not A: bpy.data.objects.remove(o, do_unlink=True)                                                               # the skin only slows it down
        assert max(abs(v) for r, e in zip(A.matrix_world, np.eye(4)) for v in np.array(r) - e) < 1e-5, 'the armature does not stand at the origin'; return A, [a for a in bpy.data.actions if a not in acts]
    try:
        for lib, f in FILES.items():
            for rm in ('', '_RM'):
                A, acts = bring(f'{src}/{f}{rm}.glb'); T = bring(f'{src}/{WOMAN}')[0] if body == 'F' else A; acts = sorted((a for a in acts if not a.name.startswith('A_TPose')), key=lambda a: a.name); assert len(acts) == 42, f'{lib}{rm}: {len(acts)} clips'
                if A.animation_data:
                    for t in list(A.animation_data.nla_tracks): A.animation_data.nla_tracks.remove(t)
                rest = {b: unit((C @ np.array(T.data.bones[b].matrix_local.to_3x3())).T).T for b in ALL}; head = {b: C @ np.array(T.data.bones[b].head_local) for b in ALL}; man = [head['upperarm_l'][0], np.linalg.norm(head['lowerarm_l'] - head['upperarm_l']), np.linalg.norm(head['hand_l'] - head['lowerarm_l'])]
                T.animation_data_create()
                for a in acts[i::n]:
                    T.animation_data.action = a
                    if len(a.slots): T.animation_data.action_slot = a.slots[0]
                    f0, f1 = a.frame_range; N = int(round(f1 - f0)); W = {b: np.zeros((N + 1, 3, 3)) for b in ALL}; H = {b: np.zeros((N + 1, 3)) for b in ALL}
                    for t in range(N + 1):
                        x = f0 + t; sc.frame_set(int(x), subframe=x - int(x))
                        for b in ALL: m = T.pose.bones[b].matrix; W[b][t] = unit((C @ np.array(m.to_3x3())).T).T; H[b][t] = C @ np.array(m.translation)
                    q, p, k, leg = turns(rest, head, W, H); name = a.name.split('.')[0]; name = name[:-9] if name.endswith('_Armature') else name
                    np.savez_compressed(f'{out}/{body}/{name}{rm}.npz', q=q.astype('f4'), p=p.astype('f4'), k=k.astype('f4'), rest=REST.astype('f4'), fps=np.float32(30), man=np.array(man, 'f4'), leg=np.float32(leg), lib=lib); done.append(name + rm)
                for o in {A, T}: d = o.data; bpy.data.objects.remove(o, do_unlink=True); bpy.data.armatures.remove(d)
                for a in list(bpy.data.actions):
                    if a.users == 0: bpy.data.actions.remove(a)
    finally:
        if win: win.scene = home
    print(len(done), 'clips read for', body)

def rot(q, v): v = np.broadcast_to(v, q.shape[:-1] + (3,)); x = np.cross(q[..., :3], v) * 2; return v + q[..., 3:] * x + np.cross(q[..., :3], x)
def check(out):
    bad = 0; names = {b: {f[:-4] for f in os.listdir(f'{out}/{b}') if f.endswith('.npz')} for b in 'MF' if os.path.isdir(f'{out}/{b}')}
    for b, L in names.items():
        if len(L) != 168: print(f'{b}: {len(L)} clips, not 168'); bad += 1
        for n in sorted(L):
            z = np.load(f'{out}/{b}/{n}.npz'); q, p = z['q'].astype(float), z['p'].astype(float); say = []; sho, arm, fore = z['man']
            if not all(np.isfinite(z[k]).all() for k in 'qpk'): say.append('numbers that are none')
            if np.abs(np.linalg.norm(q, axis=-1) - 1).max() > 1e-3: say.append('a turn that is not of length one')
            if len(q) > 1 and (q[1:] * q[:-1]).sum(-1).min() < 0: say.append('goes the long way round')
            step = np.degrees(2 * np.arccos(np.clip(np.abs((q[1:] * q[:-1]).sum(-1)), 0, 1))) if len(q) > 1 else np.zeros((1, 15))
            step[:, 7:] *= 95 / 150                                                                                                 # an arm at the height of a blow goes 130 degrees in a picture in these recordings, a boot that turns under him 113; a trunk never
            if step.max() > 95: i, k = np.unravel_index(step.argmax(), step.shape); say.append(f'joint {k} turns {step.max():.0f} deg in one picture at {i / 30:.2f} s')
            low = p[:, 1:, 1].min()
            if low < REST[1, 1] - .12 and not n.startswith('Swim'): say.append(f'an ankle {(REST[1, 1] - low) * 83:.0f} cm under where it stands')
            reach = [np.linalg.norm(p[:, 1 + s] - p[:, 0] - rot(q[:, 0], (REST[3] - REST[0]) * [1 - 2 * s, 1, 1]), axis=1).max() for s in (0, 1)]
            if max(reach) > 1.06: say.append(f'a leg {max(reach):.2f} of its length')
            for s in (0, 1): assert abs(sho) > .1 and .15 < arm < .35 and .15 < fore < .35
            if n.endswith('_Loop') and np.degrees(2 * np.arccos(np.clip(np.abs((q[-1] * q[0]).sum(-1)), 0, 1))).max() > 4: say.append('a loop that does not close')
            if say: bad += 1; print(f'{b}/{n}: ' + '; '.join(say))
    if len(names) == 2:
        d = [np.degrees(2 * np.arccos(np.clip(np.abs((np.load(f'{out}/M/{n}.npz')['q'] * np.load(f'{out}/F/{n}.npz')['q']).sum(-1)), 0, 1))).max() for n in names['M'] & names['F']]; print(f'the woman beside the man: the same turns to {max(d):.1f} deg, shoulders {np.load(out + "/F/Walk_Loop.npz")["man"][0]:.3f} against {np.load(out + "/M/Walk_Loop.npz")["man"][0]:.3f} m')
    print('ok' if not bad else f'{bad} FAULTS', sum(len(L) for L in names.values()), 'clips'); return bad
MIR = [0, 1, 2, 3, 4, 6, 5, 8, 7, 10, 9, 12, 11, 14, 13]
NAMES = dict(p.split('=') for p in """idle=Idle_Loop idle-sword=Sword_Idle idle-shield=Idle_Shield_Loop idle-gun=Pistol_Idle_Loop idle-torch=Idle_Torch_Loop idle-lantern=Idle_Lantern_Loop idle-fold=Idle_FoldArms_Loop idle-talk=Idle_Talking_Loop idle-no=Idle_No_Loop
 idle-spell=Spell_Simple_Idle_Loop idle-dead=Zombie_Idle_Loop walk=Walk_Loop walk-formal=Walk_Formal_Loop walk-carry=Walk_Carry_Loop walk-dead=Zombie_Walk_Fwd_Loop walk-left=Walk_Loop,left walk-right=Walk_Loop,right run=Jog_Fwd_Loop run-left=Jog_Fwd_Loop,left run-right=Jog_Fwd_Loop,right sprint=Sprint_Loop
 cut-one=Sword_Attack cut-a=Sword_Regular_A cut-a-rec=Sword_Regular_A_Rec cut-b=Sword_Regular_B cut-b-rec=Sword_Regular_B_Rec cut-c=Sword_Regular_C cut-row=Sword_Regular_Combo cut-heavy=Sword_Heavy_Combo cut-dash=Sword_Dash chop=TreeChopping_Loop
 block=Sword_Block shield-dash=Shield_Dash shield-bash=Shield_OneShot shield-break=Idle_Shield_Break punch-cross=Punch_Cross punch-jab=Punch_Jab hook=Melee_Hook hook-rec=Melee_Hook_Rec scratch=Zombie_Scratch throw=OverhandThrow
 spell-in=Spell_Simple_Enter spell-shoot=Spell_Simple_Shoot spell-out=Spell_Simple_Exit gun-shoot=Pistol_Shoot gun-aim=Pistol_Aim_Neutral gun-up=Pistol_Aim_Up gun-down=Pistol_Aim_Down gun-load=Pistol_Reload
 hit-chest=Hit_Chest hit-head=Hit_Head hit-knock=Hit_Knockback death=Death01 rise=LayToIdle roll=Roll jump-start=Jump_Start jump-air=Jump_Loop jump-land=Jump_Land leap-start=NinjaJump_Start leap-air=NinjaJump_Idle_Loop leap-land=NinjaJump_Land
 slide-in=Slide_Start slide-on=Slide_Loop slide-out=Slide_Exit kneel=Fixing_Kneeling interact=Interact drink=Consume pickup=PickUp_Table shove=Push_Loop dance=Dance_Loop nod=Yes open=Chest_Open climb=ClimbUp_1m harvest=Farm_Harvest plant=Farm_PlantSeed water=Farm_Watering
 call=Idle_Rail_Call sit-in=Sitting_Enter sit-on=Sitting_Idle_Loop sit-out=Sitting_Exit""".split())
def aside(z, sg, way=90, hips=50, spine=24, boots=64):
    """The archives have no side step. So the walk forward is led off to the side the way engines do it (orientation warping): the boots go `way` degrees to his left (sg 1) or right (-1), the pelvis turns after them as far as a pelvis can, the back takes up what is left, and breast, arms and face stay with the foe."""
    def about(a): h = np.radians(a * sg) / 2; return np.array([0, np.sin(h), 0, np.cos(h)])
    def turn(v, a): a = np.radians(a * sg); c, s = np.cos(a), np.sin(a); return np.stack([v[..., 0] * c + v[..., 2] * s, v[..., 1], v[..., 2] * c - v[..., 0] * s], -1)
    def by(q, a): x, y, u, w = about(a); X, Y, Z, W = np.moveaxis(q, -1, 0); return np.stack([w * X + y * Z, w * Y + y * W, w * Z - y * X, w * W - y * Y], -1)
    q, p, k = z['q'].copy(), z['p'].copy(), z['k'].copy(); m = p[:, 0].mean(0) * [1, 0, 1]
    for b, a in ((0, hips), (1, spine), (13, boots), (14, boots)): q[:, b] = by(q[:, b], a)
    return dict(q=q.astype('f4'), p=(turn(p - m, way) + m).astype('f4'), k=turn(k, boots).astype('f4'))
def deal(out, hero, to, gives):
    """gives: name=Clip[,rm][,mirror], a bare name out of NAMES, or `all`: every one of them. Two sets are nobody's own: ualm (men) and ualf (women), which stand under whoever has not been made yet (src/anim/ual/base.js)."""
    women = {'ranger', 'rogue', 'dragon_knight', 'carrion_witch', 'boomerang_knight', 'ualf'}; b = 'F' if hero in women else 'M'; os.makedirs(to, exist_ok=True)
    gives = [h for g in gives for h in ([f'{n}={c}' for n, c in NAMES.items()] if g == 'all' else [g if '=' in g else f'{g}={NAMES[g]}'])]
    for g in gives:
        name, what = g.split('='); clip, *how = what.split(','); z = dict(np.load(f'{out}/{b}/{clip}{"_RM" if "rm" in how else ""}.npz')); assert '_' not in name, f'{name}: names carry a - and no stroke'
        if 'mirror' in how: z['q'] = z['q'][:, MIR] * np.array([1, -1, -1, 1], 'f4'); z['p'] = z['p'][:, [0, 2, 1]] * np.array([-1, 1, 1], 'f4'); z['k'] = z['k'][:, [1, 0]] * np.array([-1, 1, 1], 'f4')
        for w, sg in (('left', 1), ('right', -1)):
            if w in how: z.update(aside(z, sg))
        np.savez_compressed(f'{to}/{hero.title()}_Pack__{name}.npz', **{k: z[k] for k in ('q', 'p', 'k', 'rest', 'fps', 'man')})
    print(len(gives), 'clips of body', b, 'for', hero)

if bpy and 'SRC' in globals(): blender(SRC, OUT, BODY, globals().get('PART', '0/1'))
elif __name__ == '__main__' and not bpy:
    if sys.argv[1] == 'check': sys.exit(1 if check(sys.argv[2]) else 0)
    if sys.argv[1] == 'deal': deal(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5:])
