"""join.py <repo>: the files that every land adds a line to are joined by themselves when two lands meet: relief.json key by key, papers and lists by keeping both sides. What is left in conflict is named."""
import subprocess, json, sys, os
os.chdir(sys.argv[1]); G = lambda *a: subprocess.run(['git', *a], capture_output=True)
U = [l for l in G('diff', '--name-only', '--diff-filter=U').stdout.decode().split('\n') if l]; left = []
for f in U:
    v = [G('show', f':{k}:{f}').stdout for k in (1, 2, 3)]
    if f.endswith('relief.json'):
        b, o, t = (json.loads(x or b'{}') for x in v)
        def mix(b, o, t):
            if isinstance(o, dict) and isinstance(t, dict):
                r = {}
                for k in list(o) + [k for k in t if k not in o]:
                    if k in o and k in t: r[k] = mix((b or {}).get(k) if isinstance(b, dict) else None, o[k], t[k])
                    elif k in o:
                        if not (isinstance(b, dict) and k in b): r[k] = o[k]
                    elif not (isinstance(b, dict) and k in b): r[k] = t[k]
                return r
            return t if o == b else o
        r = mix(b, o, t); s = json.dumps(r, separators=(',', ':')) if b'": ' not in v[1][:200] else json.dumps(r); open(f, 'w', newline='').write(s + ('\n' if v[1].endswith(b'\n') else '')); G('add', f); print('joined', f, len(r)); continue
    if f.endswith('.md') or f in ('src/lands/bring.js', 'src/data/places.js'):
        import tempfile; P = []
        for x in v: h = tempfile.NamedTemporaryFile(delete=False); h.write(x.replace(b'\r\n', b'\n')); h.close(); P.append(h.name)
        subprocess.run(['git', 'merge-file', '--union', P[1], P[0], P[2]]); s = open(P[1], 'rb').read(); open(f, 'wb').write(s); G('add', f); print('both sides kept in', f); [os.unlink(p) for p in P]; continue
    left.append(f)
print('LEFT', *left) if left else print('no conflict left')
