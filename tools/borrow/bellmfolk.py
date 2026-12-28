"""Four of Bellmourn's people: Anders who clears the roofs, Gudrun with the goats, Signe with the dogs, and Matthis, who is dead and dear to everybody. Made as the people of the long story are (storyfolk.py): a trunk from one body, a head from another, the rest sewn on in Blender (tools/blend/bellmfolk.py).

    BLENDER=<program> PY tools/borrow/bellmfolk.py <folder with the raw bodies> [name ...] [--out DIR] [--tmp DIR]        then tools/forge/relief.py --add, tools/tests/skins.py, paint.py"""
import os, sys, types
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import storyfolk as S
from storyfolk import two, dye, bare, FG, join, bits, finish
_run = S.subprocess.run; S.subprocess = types.SimpleNamespace(run=lambda a, **k: _run([x.replace('storyfolk.py', 'bellmfolk.py') if x.endswith('.py') else x for x in a], **k))          # the needle is the same, the pattern book is this town's
def quiet(p, k=.8):
    """What was varnished is wool and old leather here."""
    for i, (b, o, n, c) in enumerate(p['P']):
        if o is not None: o = o.copy(); o[..., 1] = np.maximum(o[..., 1], k); o[..., 2] *= .2; p['P'][i] = (b, o, n, c)
    return p
def anders(src): return two(src, 'carter', 1.80, 'peddler', 1.80, .98, .0, .012, n=(4800, 2700, .003), white=True, skin=(.40, .27, .21), build=dict(chest=(1.10, .99), hips=(1.12, 1), arm=(1.04, 1), thigh=(1.04, .99)), trunk=lambda p: quiet(dye(p, (.50, .55, .44), .9, 1., mid=.25)), face=lambda q, c, k: (np.abs(c[:, 0]) < .24) & ~((c[:, 1] < q['at']['head'][1] - .02) & (k.max(1) < .30)) & ~((c[:, 1] < q['at']['head'][1] + .06) & (c[:, 2] < q['at']['head'][2] - .13)))
def gudrun(src): return two(src, 'herbwoman', 1.68, 'eelseller', 1.68, .97, .0, .012, n=(4600, 2700, .010), skin=(.41, .29, .225), build=dict(chest=(1.02, .99), hand=(.94, 1)), trunk=lambda p: quiet(dye(p, (.62, .50, .38), .92, 1., mid=.34)), face=lambda q, c, k: ~((c[:, 1] < q['at']['head'][1] - .035) & (k.max(1) - k.min(1) < .05) & (c[:, 2] > q['at']['head'][2] - .02)))
def signe(src): return two(src, 'furnacewoman', 1.72, 'dyer', 1.70, .98, .0, .010, n=(4800, 2500, .012), skin=(.40, .28, .22), build=dict(chest=(1.08, .99), hips=(1.08, 1), arm=(1.10, 1), fore=(1.06, 1), thigh=(1.06, 1)), trunk=lambda p: quiet(dye(p, (.60, .50, .40), .92, 1., mid=.29)), face=lambda q, c, k: c[:, 1] > q['at']['head'][1] - .055)
def matthis(src): return two(src, 'fishwife', 1.76, 'veteran', 1.76, .98, .0, .010, n=(4800, 2600, .003), skin=(.42, .375, .335), build=dict(chest=(.96, 1.0), hips=(.94, 1), arm=(.96, 1)), trunk=lambda p: bare(bare(quiet(dye(p, (.60, .57, .53), .8, 1., mid=.36)), 'L', .22, .037, (.42, .375, .335)), 'R', .20, .037, (.42, .375, .335)), face=lambda q, c, k: ~((k[:, 0] > k[:, 1] * 1.9) & (c[:, 1] < q['at']['head'][1] - .02)))
base = dict(bodies=2, blood=0, sat=.95, true=.45, light=1.04, grit=.42, cloud=.05, lods=(.66, .30), hue=((1., 1., 1.), .0))
FOLK = dict(
    folk_bellm_anders=dict(base, make=anders, face=dict(young=.12, crease=.7, hair=(.66, .36, .18), light=.90, sat=.84, flush=(1.02, .98, .97))),
    folk_bellm_gudrun=dict(base, make=gudrun, face=dict(young=.55, crease=.35, hair=(.50, .38, .27), light=.96, sat=.80, flush=(.99, 1., 1.))),
    folk_bellm_signe=dict(base, make=signe, face=dict(young=.30, crease=.6, hair=(.74, .80, .66), light=.98, sat=.74, flush=(.98, 1.0, 1.0))),
    folk_bellm_matthis=dict(base, make=matthis, face=dict(young=.10, crease=.7, hair=(.80, .84, .88), light=.98, sat=.40, flush=(.95, 1., 1.03))),
)
if __name__ == '__main__':
    a = sys.argv[1:]; tmp = os.environ.get('TMPDIR', '/tmp')
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    if '--tmp' in a: i = a.index('--tmp'); tmp = a[i + 1]; os.makedirs(tmp, exist_ok=True); del a[i:i + 2]
    for n in a[1:] or FOLK: r = dict(FOLK[n]); L, at = r['make'](lambda f: os.path.join(a[0], f + '.glb')); B = join(L); print(n, 'bodies', [len(p['F']) for p in L], flush=True); E = bits(n, B, at, tmp); print('  sewn on', sum(len(p['F']) for p in E), flush=True); finish(n, L + E, at, r)
