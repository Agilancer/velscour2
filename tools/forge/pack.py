#!/usr/bin/env python3
"""Packs the models of the game (how: glb.py). New ones are born packed (bake.py, forge.py, every tool that saves one); this is for those that come from elsewhere, and for looking after them.

  $PY tools/forge/pack.py --all            packs every model in assets/models that is not packed yet, side by side; folds in what relief.json (creases the other way up) and snips.json (scraps to leave out) say about it, and takes the lines out
  $PY tools/forge/pack.py a b c            only these
  $PY tools/forge/pack.py --check          fails if a model in assets/models is not packed or a list still has something to say about one
  $PY tools/forge/pack.py --again [names]  packs once more what is packed (after a change in glb.py)
  $PY tools/forge/pack.py --plain a x.glb  the model a as a plain GLB, for a program that knows nothing of us
  $PY tools/forge/pack.py --prove [names]  packs into the air and says how far anything has moved; writes nothing

Every model is unpacked again and laid beside the old one, point by point, before it is saved: another triangle, a crease turned over, a place 0.1 mm off (0.3 for what is big), a tenth of a dot on the sheet, two degrees of a normal, and it stays as it was."""
import glob, json, os, sys
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.append(ROOT); DIR = os.path.join(ROOT, 'assets', 'models')
from tools.forge import glb as G


def lists(): return [json.load(open(os.path.join(DIR, f))) if os.path.exists(os.path.join(DIR, f)) else {} for f in ('relief.json', 'snips.json')]


def one(a):
    n, turn, snip, how = a; f = os.path.join(DIR, n + '.glb'); b = open(f, 'rb').read(); T = turn[1:] if turn and turn[0] == len(b) else None; S = snip[1:] if snip and snip[0] == len(b) else None
    if G.packed(b) and T is None and S is None and not how: return n, len(b), len(b), None
    try: p, W = G.prove(G.read(b), T, S)
    except ValueError as e: return n, len(b), len(b), str(e)
    if how != 'prove': open(f + '~', 'wb').write(p); os.replace(f + '~', f)
    return n, len(b), len(p), W


def main():
    a = sys.argv[1:]; names = [x for x in a if x[0] != '-']; relief, snips = lists(); size = lambda n: os.path.getsize(os.path.join(DIR, n + '.glb')) if os.path.exists(os.path.join(DIR, n + '.glb')) else -1
    if '--plain' in a: open(names[1], 'wb').write(G.read(os.path.join(DIR, names[0] + '.glb'))); return print(names[1], os.path.getsize(names[1]) // 1024, 'KB')
    every = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(DIR, '*.glb')))
    if '--check' in a:
        def bare(n):
            with open(os.path.join(DIR, n + '.glb'), 'rb') as h: b = h.read(20); return not G.packed(b + h.read(int.from_bytes(b[12:16], 'little')))
        raw = [n for n in every if bare(n)]; said = sorted({n for L in (relief, snips) for n, v in L.items() if v[0] == size(n)}); print(f'{len(every)} models, {len(raw)} not packed, {len(said)} still to be turned or trimmed' + (': tools/forge/pack.py ' + ' '.join(sorted({*raw, *said})) if raw or said else ' ok')); sys.exit(bool(raw or said))
    how = 'prove' if '--prove' in a else 'again' if '--again' in a else ''
    if not (names or how or '--all' in a): return print(__doc__)
    todo = [(n, relief.get(n), snips.get(n), how) for n in names or every]; J = min(len(todo), max(1, (os.cpu_count() or 2) - 4))
    if J > 1:
        with ProcessPoolExecutor(J) as ex: R = list(ex.map(one, todo, chunksize=2))
    else: R = [one(t) for t in todo]
    bad = [(n, w) for n, _, _, w in R if isinstance(w, str)]; did = [r for r in R if isinstance(r[3], dict)]; was, now = sum(r[1] for r in did), sum(r[2] for r in did)
    for n, w in bad: print(f'  {n} stays as it is: {w}')
    if how != 'prove' and did:
        for f, L in zip(('relief.json', 'snips.json'), (relief, snips)):
            keep = {n: v for n, v in L.items() if n not in {r[0] for r in did}}
            if len(keep) != len(L): open(os.path.join(DIR, f), 'w', newline='\n').write(json.dumps(keep, separators=(',', ':')) if f[0] == 'r' else '{' + ','.join('\n' + json.dumps(n) + ':' + json.dumps(keep[n], separators=(',', ':')) for n in sorted(keep)) + '\n}\n')
    if did: print('furthest off:', ', '.join(f'{k} {max(r[3].get(k, 0) for r in did):.2f}' for k in ('place', 'sheet', 'normal', 'tangent', 'turned', 'weight', '_REGION', '_AO')), '(mm, dots of the finest grid, degrees, points turned over, 255ths)')
    print(f'{len(did)} of {len(R)} packed, {len(R) - len(did) - len(bad)} were already, {len(bad)} cannot be' + (f'; {was / 1048576:.1f} -> {now / 1048576:.1f} MB, {(was - now) / max(1, was) * 100:.0f}% saved' if did else '')); sys.exit(bool(bad))


if __name__ == '__main__': main()
