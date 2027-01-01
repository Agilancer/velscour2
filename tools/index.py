"""Writes docs/TOOLS.md: every tool of the workshop with the words at its head, so that nobody has to open two hundred files to find the one that does it.

    python3 tools/index.py            writes the page      python3 tools/index.py --check    says whether it is up to date, and which tools have no words at their head
Run it after a tool is added or its head is changed. The words belong in the tool itself: what it is for, how it is called, how long it takes."""
import os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
PARTS = [('tools', 'At the top'), ('tools/ship', 'Publishing'), ('tools/review', 'Seeing'), ('tools/tests', 'Testing'), ('tools/bring', 'Bringing a batch home'), ('tools/forge', 'Making: bodies, suits, things, paint'), ('tools/forge/models', 'Making: sculpted from numbers'), ('tools/meshy', 'Making: what is bought'), ('tools/borrow', 'Making: from the sister games'), ('tools/pets', 'Making: animals'), ('tools/motion', 'Making: motion'), ('tools/rig', 'Making: skeleton, skin, hands'), ('tools/tree', 'Making: the tree'), ('tools/ui', 'Making: the interface')]
def head(p):
    t = open(p, encoding='utf8').read(); t = re.sub(r'^#!.*\n', '', t)
    if p.endswith('.py'):
        m = re.match(r'\s*(?:#[^\n]*\n)*\s*[rR]?"""(.*?)"""', t, re.S)
        if m: return m.group(1).strip('\n').rstrip()
    if p.endswith('.html'):
        u = subprocess.run(['git', 'grep', '-l', '--untracked', os.path.basename(p), '--', 'tools/*.js', 'tools/*.sh', 'tools/*.py', 'tools/*.mjs', ':!tools/index.py'], capture_output=True, text=True).stdout.split()
        return 'The page that is opened by ' + ', '.join(u) + '.' if u else ''
    out = []
    for l in t.split('\n'):
        m = re.match(r'\s*(?://|#)\s?(.*)', l)
        if not m: break
        out.append(m.group(1))
    if not out:
        m = re.match(r'\s*/\*\*?(.*?)\*/', t, re.S)
        if m: out = [re.sub(r'^\s*\*\s?', '', l) for l in m.group(1).split('\n')]
    return '\n'.join(out).strip('\n').rstrip()
def page():
    F = [f for f in subprocess.run(['git', 'ls-files', '-co', '--exclude-standard', 'tools'], capture_output=True, text=True).stdout.split('\n') if re.search(r'\.(js|mjs|py|sh|html)$', f) and not f.endswith('__init__.py')]
    o = ['# Every tool of the workshop', '', 'Written by `python3 tools/index.py` from the words at the head of each file; do not edit it by hand. Which one to take for what: [`HANDOFF.md`](HANDOFF.md), sections 5 and 6. Start everything from the root of the repository.', '']; bare = []
    for d, name in PARTS:
        L = sorted(f for f in F if os.path.dirname(f) == d)
        if not L: continue
        o += [f'## {name} (`{d}`)', '']
        for f in L:
            h = head(f)
            if not h: bare.append(f)
            o += [f'### `{f}`', '', *(['```text', h.replace('```', "'''"), '```'] if h else ['No words at its head.']), '']
    rest = sorted(f for f in F if os.path.dirname(f) not in [d for d, _ in PARTS])
    if rest: o += ['## Elsewhere', '', *[f'- `{f}`' for f in rest], '']
    return '\n'.join(o), bare, len(F)
T, bare, n = page()
if '--check' in sys.argv:
    ok = os.path.exists('docs/TOOLS.md') and open('docs/TOOLS.md', encoding='utf8').read() == T; print(f'{n} tools', '· the page is up to date' if ok else '· docs/TOOLS.md IS OUT OF DATE: python3 tools/index.py', '· without words:', ', '.join(bare) or 'none'); sys.exit(0 if ok else 1)
open('docs/TOOLS.md', 'w', encoding='utf8').write(T); print(f'docs/TOOLS.md: {n} tools, {len(T) // 1024} KB; without words:', ', '.join(bare) or 'none')
