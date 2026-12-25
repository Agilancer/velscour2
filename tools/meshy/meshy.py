"""Meshy, run from one ledger. Every paid task is written down before it is waited on, so nothing is ever bought twice.

    python tools/meshy/meshy.py concept hymn_husk          front, side and back views from the Velscour sprite
    python tools/meshy/meshy.py model hymn_husk            the sculpt, textured
    python tools/meshy/meshy.py rig hymn_husk              bones and weights
    python tools/meshy/meshy.py all hymn_husk mourner      every stage each asset still needs, side by side
    python tools/meshy/meshy.py cost                       what each asset has cost
    python tools/meshy/meshy.py fetch paladin_pilgrim      brings back the raw files of what has been paid for (free: it can only download, never create)

What to make is in assets.py. Raw downloads go to $MESHY_RAW (big, not committed); intake.py turns them into game models."""
import fcntl, json, os, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); LEDGER = os.path.join(HERE, 'ledger.json')
RAW = os.environ.get('MESHY_RAW', os.path.join(ROOT, 'meshy_raw')); lock = threading.Lock()


def ledger(): return json.load(open(LEDGER)) if os.path.exists(LEDGER) else {}


def note(name, stage, **kw):
    """Several runs may write at once: one lock file between them, and the ledger is swapped in whole."""
    with lock, open(LEDGER + '.lock', 'w') as f:
        fcntl.flock(f, fcntl.LOCK_EX); L = ledger(); L.setdefault(name, {}).setdefault(stage, {}).update(kw); t = LEDGER + '.new'
        with open(t, 'w') as o: json.dump(L, o, indent=1, sort_keys=True)
        os.replace(t, LEDGER)


def cli(*a, wait=3700):
    p = subprocess.run(['meshy', *map(str, a), '--format', 'json'], capture_output=True, text=True, timeout=wait)
    try: r = json.loads(p.stdout)
    except ValueError: raise SystemExit(f'meshy {a[0]}: no answer\n{p.stderr[-800:]}')
    return r


def say(*a): print(*a, flush=True)


def run(name, stage, args, save):
    """Create once, wait, save. A stage already in the ledger is only waited on and saved again."""
    e = ledger().get(name, {}).get(stage, {}); d = os.path.join(RAW, name); os.makedirs(d, exist_ok=True)
    if not e.get('id'):
        if e.get('unknown'): say(f'{name}/{stage}: an earlier create ended without an answer; settle it by hand first'); return None
        for k in range(40):                                              # a full queue or a rate limit is a refusal: nothing was made, so ask again later
            r = cli(*args); t = (r.get('result') or {}); tid = (t.get('submission') or {}).get('task_id'); er = json.dumps(r.get('error') or {}).lower()
            if tid or (t.get('submission') or {}).get('state') == 'unknown' or not any(w in er for w in ('429', 'rate', 'concurren', 'too many', 'queue')): break
            time.sleep(20 + 5 * k)
        if not tid:
            er = r.get('error') or {}; state = (t.get('submission') or {}).get('state')
            if state == 'unknown': note(name, stage, unknown=True)
            say(f"{name}/{stage}: refused: {er.get('message')} {json.dumps(er.get('details'))[:300]}"); return None
        note(name, stage, id=tid); e = {'id': tid}; say(f'{name}/{stage}: started {tid}')
    if e.get('status') != 'SUCCEEDED':
        r = cli('tasks', 'wait', e['id'], '--timeout', 3000); t = (r.get('result') or {}).get('task') or {}; note(name, stage, status=t.get('status'), credits=t.get('consumed_credits'))
        if t.get('status') != 'SUCCEEDED': say(f"{name}/{stage}: {t.get('status')} {json.dumps(t.get('task_error') or r.get('error'))[:400]}"); return None
    files = (cli('download', e['id'], '--list').get('result') or {}); keys = [f.get('key') or f.get('asset') for f in files.get('assets') or files.get('files') or []]
    for k in keys:
        n = save(k)
        if not n: continue
        out = os.path.join(d, n)
        if os.path.exists(out): continue
        r = cli('download', e['id'], '--asset', k, '-o', out, '--workspace', RAW)
        if not r.get('ok'): say(f"{name}/{stage}: could not save {k}: {(r.get('error') or {}).get('message')}")
    say(f'{name}/{stage}: done'); return e['id']


if __name__ == '__main__':
    sys.path.insert(0, HERE); import assets; cmd, names = sys.argv[1], sys.argv[2:]
    if cmd == 'cost':
        tot = 0
        for n, s in ledger().items(): c = sum(v.get('credits') or 0 for v in s.values()); tot += c; say(f'{c:5d}  {n}  ' + ' '.join(f"{k}:{v.get('credits')}" for k, v in s.items()))
        say(f'{tot:5d}  total'); sys.exit()
    if cmd == 'fetch':
        def back(n):                                                     # on a new machine: the raw model and the rigged one, which touch.py, part.sh and intake.py start from
            for st in ('model', 'rig2'):
                e = ledger().get(n, {}).get(st, {}); out = os.path.join(RAW, n, st + '.glb')
                if not e.get('id') or e.get('status') != 'SUCCEEDED': say(f'{n}/{st}: not in the ledger'); continue
                if os.path.exists(out): say(f'{n}/{st}: here already'); continue
                os.makedirs(os.path.dirname(out), exist_ok=True); fl = (cli('download', e['id'], '--list').get('result') or {}).get('files') or []; K = [f.get('key') for f in fl]; k = next((q for q in K if q in ('model_urls.glb', 'rigged_character_glb_url')), None)
                r = cli('download', e['id'], '--asset', k, '-o', out, '--workspace', RAW) if k else {}; say(f"{n}/{st}: {'fetched' if r.get('ok') else 'could not: ' + str((r.get('error') or {}).get('message') or K)}")
        with ThreadPoolExecutor(4) as ex: list(ex.map(back, names)); sys.exit()
    names = list(assets.SHEETS) if cmd == 'sheet' and names == ['@all'] else [n for w in names for n in ([k for k, a in assets.A.items() if a['route'] == w[1:] or a.get('cls') == w[1:]] if w[0] == '@' else [w])]
    def one(n):
        try: assets.build(n, cmd, run, ledger)
        except BaseException as e: say(f'{n}: BROKE {type(e).__name__}: {str(e)[:300]}')
    with ThreadPoolExecutor(int(os.environ.get('MESHY_JOBS', 10))) as ex: list(ex.map(one, names))
