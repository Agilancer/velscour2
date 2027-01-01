"""afloat.py [classes] [least=20]: what floats beside a hero in mixed gear. Every class is dressed in eight mixes that show every piece of every suit once (the same as tools/review/mixes.js), and whatever touches nothing else within a
finger's breadth is listed: whose it is, how big, where. Nothing listed: nothing floats. The cure: tools/forge/loose.py."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'forge'))
from loose import one, suits, ProcessPoolExecutor

if __name__ == '__main__':
    o = dict(a.split('=') for a in sys.argv[1:] if '=' in a); pick = [a for a in sys.argv[1:] if '=' not in a]; L = suits(); n = 0
    with ProcessPoolExecutor(7) as p:
        for r in [p.submit(one, c, l, float(o.get('least', 20))) for c, l in L.items() if not pick or c in pick]:
            for o_ in r.result(): print(o_[3]); n += 1
    print(n, 'things float'); sys.exit(1 if n else 0)
