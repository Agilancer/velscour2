"""Runs in Blender. The male mannequin of the Universal Animation Library is stood into a hero's own pose and proportions, joint on joint, and its skin is written out with the weights
its maker painted: rerig.py hangs the hero's skin on his bones by them.
   blender -b --factory-startup --python tools/rig/mannequin.py -- <UAL1_Standard.glb> <joints.json> <out.npz>
or in a running Blender:  runpy.run_path('tools/rig/mannequin.py', init_globals={'ARGS': [glb, joints, out]})
joints.json: { model: { bone: [x, y, z] } } in the game's axes (left +X, up +Y, forward +Z), metres. out.npz gets, for each model, V_<model> (the posed skin); F, W, names are the same for all."""
import bpy, sys, json
import numpy as np
from mathutils import Matrix, Vector
#          mannequin bone: (our joint at its head, our joint at its tail or None: keeps the direction it has)
MAP = [('pelvis', 'hips', None), ('spine_02', 'spine', 'chest'), ('spine_03', 'chest', 'neck'), ('neck_01', 'neck', 'head'), ('Head', 'head', None)] + [x for s, S in (('l', 'L'), ('r', 'R')) for x in (
    ('clavicle_' + s, 'clav' + S, 'arm' + S), ('upperarm_' + s, 'arm' + S, 'fore' + S), ('lowerarm_' + s, 'fore' + S, 'hand' + S), ('hand_' + s, 'hand' + S, 'fing' + S),
    ('thigh_' + s, 'thigh' + S, 'shin' + S), ('calf_' + s, 'shin' + S, 'foot' + S), ('foot_' + s, 'foot' + S, None))]
REACH = {'hand_l': 'middle_01_l', 'hand_r': 'middle_01_r'}                       # a hand is as long as from the wrist to the knuckle
B = lambda p: Vector((p[0], -p[2], p[1]))                                          # the game's axes into Blender's

def main(glb, joints, out):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    bpy.ops.import_scene.gltf(filepath=glb)
    arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); skin = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature() == arm), key=lambda o: len(o.data.vertices))
    arm.animation_data_clear(); A = arm.matrix_world; Ai = A.inverted(); res = {}; tall0 = (A @ arm.data.bones['Head'].head_local).z
    for b in arm.data.bones: b.inherit_scale = 'NONE'
    names = [b.name for b in arm.data.bones]; W = np.zeros((len(skin.data.vertices), len(names)), 'f4'); gi = {g.index: names.index(g.name) for g in skin.vertex_groups if g.name in names}
    for v in skin.data.vertices:
        for g in v.groups:
            if g.group in gi: W[v.index, gi[g.group]] = g.weight
    W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
    for model, J in json.load(open(joints)).items():
        for pb in arm.pose.bones: pb.matrix_basis = Matrix()
        bpy.context.view_layer.update(); k = B(J['head']).z / tall0
        for name, a, b in MAP:
            pb = arm.pose.bones[name]; bone = pb.bone; R = bone.matrix_local.to_3x3(); h = Ai @ B(J[a]); y0 = R.col[1].normalized()
            if b: d = (Ai @ B(J[b])) - h; L0 = ((arm.data.bones[REACH[name]].head_local if name in REACH else bone.tail_local) - bone.head_local).length; ky = d.length / L0; R = y0.rotation_difference(d.normalized()).to_matrix() @ R
            else: ky = k
            kx = max(k, (ky * k) ** .5) if b else k                                 # a limb that is longer is a little thicker too, never thinner than the man is big
            M = (R @ Matrix.Diagonal((kx, ky, kx))).to_4x4(); M.translation = h; pb.matrix = M; bpy.context.view_layer.update()
        dg = bpy.context.evaluated_depsgraph_get(); ev = skin.evaluated_get(dg); me = ev.to_mesh(); Mw = ev.matrix_world
        V = np.array([list(Mw @ v.co) for v in me.vertices], 'f4'); res['V_' + model] = np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1)
        if 'F' not in res: me.calc_loop_triangles(); res['F'] = np.array([list(t.vertices) for t in me.loop_triangles], 'i4')
        res['P_' + model] = np.array([[(A @ arm.pose.bones[n].head)[c] for c in (0, 2, 1)] for n in names], 'f4') * [1, 1, -1]
        ev.to_mesh_clear()
    np.savez_compressed(out, W=W, names=np.array(names), **res); print('mannequin stood into', len(res) // 2, 'bodies')

if 'ARGS' in globals(): main(*ARGS)
elif '--' in sys.argv: main(*sys.argv[sys.argv.index('--') + 1:])
