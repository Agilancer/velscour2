"""First step of borrowing recorded motion: reads FBX clips (Mixamo's skeleton, without skin) and writes what a body does, freed of that skeleton, as .npz.
   $PY -I tools/motion/read.py <folder of packs> <folder for npz> [part of a name] [i/n]
The FBX files are never kept in the repository (their licence lets a game use them, not hand them on). Second step: pack.py.

What is written, for each frame, in our axes (left +X, up +Y, forward +Z), lengths in leg lengths:
  q  15 turns away from the rest pose, as x y z w: hips spine chest neck head clavL clavR | armL armR foreL foreR handL handR (a frame: y along the limb, z to the thumb) | footL footR
  p  hips, left ankle, right ankle: where they are   k  left and right knee: which way they point"""
import bpy, sys, os, math, hashlib
import numpy as np
from mathutils import Matrix, Quaternion, Vector

C = Matrix(((1, 0, 0), (0, 0, 1), (0, -1, 0)))
P = 'mixamorig:'
BODY = ['Hips', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder']
LIMB = [('LeftArm', 'LeftForeArm'), ('RightArm', 'RightForeArm'), ('LeftForeArm', 'LeftHand'), ('RightForeArm', 'RightHand'), ('LeftHand', 'LeftHandMiddle1'), ('RightHand', 'RightHandMiddle1')]
FEET = ['LeftFoot', 'RightFoot']

def frame(y, z):
    y = y.normalized(); z = (z - y * z.dot(y)).normalized(); x = y.cross(z); return Matrix((x, y, z)).transposed()

def read(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=path)
    a = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); s = bpy.context.scene; pre = next(b.name for b in a.data.bones if b.name.endswith('Hips'))[:-4]
    W = a.matrix_world; R0 = {}; H0 = {}
    for b in a.data.bones: R0[b.name[len(pre):]] = (C @ (W.to_3x3().normalized() @ b.matrix_local.to_3x3())).normalized(); H0[b.name[len(pre):]] = C @ (W @ b.head_local)
    leg = (H0['LeftLeg'] - H0['LeftUpLeg']).length + (H0['LeftFoot'] - H0['LeftLeg']).length; F0 = {n: frame(H0[c] - H0[n], Vector((0, 0, 1))) for n, c in LIMB}
    f0, f1 = (int(round(v)) for v in a.animation_data.action.frame_range); q, p, k = [], [], []
    for f in range(f0, f1 + 1):
        s.frame_set(f); D = {}; B = {}
        for b in a.pose.bones:
            n = b.name[len(pre):]
            if 'Hand' in n and n not in ('LeftHand', 'RightHand'): continue
            D[n] = (C @ (W.to_3x3().normalized() @ b.matrix.to_3x3())).normalized() @ R0[n].inverted(); B[n] = C @ (W @ b.head)
        Q = [D[n].to_quaternion() for n in BODY] + [(D[n] @ F0[n]).to_quaternion() for n, _ in LIMB] + [D[n].to_quaternion() for n in FEET]
        q.append([[v.x, v.y, v.z, v.w] for v in Q]); p.append([list(B[n] / leg) for n in ['Hips'] + FEET]); k.append([list(D[n] @ Vector((0, 0, 1))) for n in ('LeftUpLeg', 'RightUpLeg')])
    q = np.array(q)
    for i in range(1, len(q)): q[i][np.sum(q[i] * q[i - 1], 1) < 0] *= -1
    r = np.array([list(H0[n] / leg) for n in ['Hips'] + FEET + ['LeftUpLeg']])
    return dict(q=q.astype('f4'), p=np.array(p, 'f4'), k=np.array(k, 'f4'), rest=r.astype('f4'), fps=np.float32(s.render.fps / s.render.fps_base))

if __name__ == '__main__':
    src, out = sys.argv[1], sys.argv[2]; want = sys.argv[3].lower() if len(sys.argv) > 3 else ''; part = [int(v) for v in sys.argv[4].split('/')] if len(sys.argv) > 4 else [0, 1]; seen = {}; L = []
    for d in sorted(os.listdir(src)):
        for f in sorted(os.listdir(os.path.join(src, d))):
            if not f.lower().endswith('.fbx') or 'x bot' in f.lower() or want not in (d + '/' + f).lower(): continue
            L.append((d, f))
    n = 0
    for i, (d, f) in enumerate(L):
        if i % part[1] != part[0]: continue
        o = os.path.join(out, d + '__' + f[:-4].replace(' ', '_').replace('(', '').replace(')', '').lower() + '.npz')
        if os.path.exists(o): continue
        try: np.savez_compressed(o, **read(os.path.join(src, d, f))); n += 1
        except Exception as e: print('FAILED', d, f, repr(e)[:200])
    print(n, 'read')
