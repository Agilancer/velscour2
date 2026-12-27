"""Settles the conflicts a merge left in one file, piece by piece, and puts two lists of relief together. Look at the pieces first: --show.

    python3 tools/settle.py --show src/audio/audio.js                      every piece: its number, how long both sides are, and the lines only one side has
    python3 tools/settle.py src/audio/audio.js both                        ours, theirs or both (first ours, then theirs) for every piece; with several words the first is for the first piece, and so on
    python3 tools/settle.py --relief HEAD work/other                       assets/models/relief.json of two branches in one (then: tools/forge/relief.py --check)
Lines here are long: when both sides changed one line in two places, neither word is right. Then put it together by hand."""
import difflib, json, os, re, subprocess, sys
RX = re.compile(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n', re.S)
def git(*a): return subprocess.run(['git', *a], capture_output=True, text=True).stdout
def relief(a, b):
    g = lambda r: json.loads(git('show', r + ':assets/models/relief.json')); base, x, y = g(git('merge-base', a, b).strip()), g(a), g(b); out = {}
    for k in sorted({**x, **y}):
        p = f'assets/models/{k}.glb'; n = os.path.getsize(p) if os.path.exists(p) else None; o, u, v = base.get(k), x.get(k), y.get(k)
        w = u if v == o or u == v else v if u == o else next((q for q in (u, v) if q and n in q), u or v)                # changed on one side: that one; on both: the one that fits the file that lies here
        if w is not None: out[k] = w
    json.dump(out, open('assets/models/relief.json', 'w'), separators=(',', ':')); print(len(x), len(y), '->', len(out))
def main():
    a = sys.argv[1:]
    if len(a) < 2: sys.exit(__doc__)
    if a[0] == '--relief': return relief(a[1], a[2])
    if a[0] == '--show':
        for i, m in enumerate(RX.finditer(open(a[1]).read()), 1):
            A, B = [re.split(r'(?<=[;}])\s', x) for x in m.groups()]; print(f'#### {i}: ours {len(m.group(1))}, theirs {len(m.group(2))} letters')
            for d in list(difflib.unified_diff([x.strip() for x in A], [x.strip() for x in B], lineterm='', n=0))[2:]: print('  ', d[:400])
        return
    p, *how = a; t = open(p).read(); i = [0]
    def one(m): k = how[min(i[0], len(how) - 1)]; i[0] += 1; return {'ours': m.group(1), 'theirs': m.group(2), 'both': m.group(1) + m.group(2)}[k]
    t = RX.sub(one, t); open(p, 'w').write(t); print(p, i[0], 'pieces')
main()
