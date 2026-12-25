"""After a blind round: put the three critics' notes together with the key, see who could pick out the borrowed ones, install what all three approved and write docs/critics/weapons.md.

    $PY tools/review/settle.py <folder with <round>.json (the key) and <round>_art/_tech/_player.json> <round>[,<round>...] <dir of GLBs>[,<dir>...] [--write]      without --write it only reports

A critic's file: {"items": {"<number>": {"elsewhere": true|false, "score": 7.5, "verdict": "APPROVE|REJECT", "fix": "..."}}, "twins": [[a, b, ...]], "overall": "..."}. The last round a model stood in counts. A model that
changed after its approval has to stand again: what goes in is the file the critics saw, so never re-make the GLBs between the pictures and this."""
import json, os, re, shutil, sys
a = [x for x in sys.argv[1:] if x != '--write']; write = '--write' in sys.argv; D, rounds, dirs = a[0], a[1].split(','), a[2].split(','); HANDS, DOC = 'src/data/hands.js', 'docs/critics/weapons.md'; WHO = ('art', 'tech', 'player')
KIND = {k: v.split() for k, v in dict(blunt='mire_mace knuckle_mace', kite='lionheart_shield seraph_shield martyr_shield starcross_shield', tower='serpent_shield vigil_shield root_shield', dragonshield='coil_shield spinedrake_shield', staff='rime_staff pyre_staff hourglass_staff', monk='seraph_staff sunspoke_staff moonwane_staff knell_staff',
    totem='fist_staff skullhorn_staff gale_staff bogheart_staff idol_totem', dark='abbot_wand ribcage_wand gravecaller_wand shroud_wand king_wand spine_sceptre', star='astrolabe_wand maelstrom_wand galaxy_wand umbral_wand', skull='vesper_skull', frost='rime_skull', jar='heart_jar', gun='hydra_pistol', chucks='fang_chain viper_chain', drum='death_bell marrow_drum', lantern='skull_lantern', idol='spirit_post', orb='armillary_orb').items()}
END = dict(axe='axe', mace='mace', sword='sword', blade='great', spear='spear', lance='lance', crook='crook', buckler='buckler', dagger='dagger', katana='katana', rapier='rapier', bow='bow', rang='rang', lute='lute')
def kind(n): return next((k for k, L in KIND.items() if n in L), END.get(n.split('_')[-1]))
js = open(HANDS).read(); lists = {m[1]: re.findall(r"'(\w+)'", m[2]) for m in re.finditer(r"(\w+): \[([^\]]*)\]", js[js.index('const L'):js.index('const K')])}; best = {}
for r in rounds:
    key = json.load(open(f'{D}/{r}.json')); C = {c: json.load(open(f'{D}/{r}_{c}.json')) for c in WHO}; miss = [n for n in key for c in WHO if n not in C[c]['items']]; assert not miss, f'{r}: no word on {miss[:9]}'
    print(f'--- {r}: {len(key)} models')
    for c in WHO: q = [key[n]['new'] for n in key if C[c]['items'][n].get('elsewhere')]; N = sum(v['new'] for v in key.values()); print(f'  {c:7s} picked out {len(q):3d}: {sum(q):3d} of {N} borrowed or grafted, {len(q) - sum(q):3d} of {len(key) - N} of ours')
    for n, v in key.items():
        s = [C[c]['items'][n] for c in WHO]; best[v['name'][2:]] = dict(new=v['new'], scores=[x['score'] for x in s], ok=sum(x['verdict'].upper().startswith('APP') and x['score'] >= 8 for x in s), away=sum(bool(x.get('elsewhere')) for x in s), fix=[x.get('fix', '') for x in s], round=r, num=n)
    for nm in (True, False): q = [b for b in best.values() if b['round'] == r and bool(b['new']) == nm]; print('  ', 'new ' if nm else 'ours', len(q), 'three approvals', sum(b['ok'] == 3 for b in q), 'two', sum(b['ok'] == 2 for b in q), 'mean', round(sum(sum(b['scores']) for b in q) / 3 / max(1, len(q)), 2))
    tw = {}; [tw.setdefault(tuple(sorted(key[str(x)]['name'][2:] for x in t if str(x) in key)), []).append(c) for c in WHO for t in C[c].get('twins', [])]; print('   twins:', '; '.join('/'.join(t) + f' ({len(w)})' for t, w in sorted(tw.items(), key=lambda x: -len(x[1])) if len(w) > 1 and len(t) > 1))
new = [n for n, b in best.items() if b['new'] and b['ok'] == 3 and not b['away'] >= 2]; put = []
for n in new:
    k = kind(n); f = next((f'{d}/w_{n}.glb' for d in reversed(dirs) if os.path.exists(f'{d}/w_{n}.glb')), None)
    if not k or not f: print('  cannot place', n, k, f); continue
    put.append(n)
    if write: shutil.copyfile(f, f'assets/models/w_{n}.glb')
    if n not in lists[k]: lists[k].insert(max(1, len(lists[k]) - 1), n)
if write and put:
    i, j = js.index('const L'), js.index('const K'); js = js[:i] + re.sub(r"(\w+): \[([^\]]*)\]", lambda m: f"{m[1]}: [{', '.join(repr(x) for x in lists[m[1]])}]", js[i:j]) + js[j:]; open(HANDS, 'w').write(js)
use = {m[1]: (m[2], m[3]) for m in re.finditer(r"(\w+): K\('(\w+)', (?:'(\w+)'|null)", js)}; rows = [(c, len(lists[m]), len(lists[o]) if o else None) for c, (m, o) in use.items()]; print('installed' if write else 'would install', len(put), ':', ' '.join(put)); print('per class:', '; '.join(f"{c} {m}/{'-' if o is None else o}" for c, m, o in rows)); print('short:', [c for c, m, o in rows if m < 6 or (o is not None and o < 3)])
if write:
    say = lambda b: 'approved' if b['ok'] == 3 and not (b['new'] and b['away'] >= 2) else ('stays out' if b['new'] else 'not yet approved'); used = {x for L in lists.values() for x in L}; T = lambda q: '\n'.join(f"| {n.replace('_', ' ')} | {' | '.join(f'{s:g}' for s in b['scores'])} | {say(b)} | {b['round'].replace('blind', '')} |" for n, b in sorted(q, key=lambda x: (-x[1]['ok'], -sum(x[1]['scores'])))); H = '| Model | Art Director | Technical Artist | Player | Verdict | Round |\n|---|---|---|---|---|---|\n'; doc = open(DOC).read() if os.path.exists(DOC) else '# Weapons, shields and things for the other hand\n'; mark = '<!-- made by tools/review/settle.py from here on -->'; doc = doc.split(mark)[0].rstrip() + '\n\n' + mark + '\n\n## Main and off hands per class\n\n| Class | Main | Off |\n|---|---|---|\n' + '\n'.join(f"| {c.replace('_', ' ')} | {m} | {'two of the same' if o is None else o} |" for c, m, o in rows)
    never = sorted(x for x in used if x not in best); doc += '\n\n## In the game but not yet approved\n\n' + ', '.join(sorted(n.replace('_', ' ') for n, b in best.items() if n in used and say(b) != 'approved')) + ('.\n\nNever shown to the critics: ' + ', '.join(n.replace('_', ' ') for n in never) if never else '') + '.\n\n## Borrowed and grafted\n\n' + H + T([x for x in best.items() if x[1]['new']]) + '\n\n## Our own\n\n' + H + T([x for x in best.items() if not x[1]['new']]) + '\n'; open(DOC, 'w').write(doc); print('wrote', DOC)
