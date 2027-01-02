"""Pack the V2 dialogue & bestiary handoff. Run from the repository root.
python3 tools/field_audio.py /path/to/extracted/packs [--verify]
The directory contains assets/audio/v2voices and OptionalVoices/assets/audio/v2voices.
Banks are concatenated unmodified MP3s. A ref is [bank, offset, byte count].
"""
import argparse
import hashlib
import json
from pathlib import Path

p = argparse.ArgumentParser(description=__doc__)
p.add_argument('root', type=Path)
p.add_argument('--verify', action='store_true')
args = p.parse_args()
base = Path('assets/audio/v2voices')
src = args.root / base
temp = args.root / 'OptionalVoices' / base
out = Path('assets/audio/field')
out.mkdir(parents=True, exist_ok=True)
banks, seen, files = [], {}, set()
data = bytearray()


def emit(name, raw):
    if args.verify:
        assert (out / name).read_bytes() == raw, name
    else:
        (out / name).write_bytes(raw)


def flush():
    if data:
        name = hashlib.sha256(data).hexdigest()[:16] + '.bin'
        emit(name, data)
        banks.append(name)
        data.clear()


def sound(row, file):
    path = (temp if row.get('temporary') else src) / row['dir'] / file
    raw = path.read_bytes()
    files.add(path)
    digest = hashlib.sha256(raw).digest()
    if digest not in seen:
        if len(data) + len(raw) > 1800000:
            flush()
        seen[digest] = [len(banks), len(data), len(raw)]
        data.extend(raw)
    return seen[digest]


def read(name):
    return json.loads((src / (name + '.json')).read_text())


def calls(row):
    return {k: sound(row, f) for k, f in row['calls'].items()}


def put(key, obj):
    emit(key + '.json', json.dumps(obj, separators=(',', ':'), ensure_ascii=False).encode())


foes = {}
for key, row in (read('enemies') | read('bosses')).items():
    moves, scripts = [], {}
    for m in row['moves']:
        rec = {k: sound(row, m[k]) for k in ('tell', 'run', 'hit', 'hold') if m.get(k)}
        if rec.get('hold'):
            rec['duration'] = m.get('effectSeconds')
        if m['trigger'] == 'script':
            assert m['key'] not in scripts
            scripts[m['key']] = rec
        else:
            assert len(moves) == m['index']
            moves.append(rec)
    foes[key] = dict(calls=calls(row), steps=[sound(row, f) for f in row['steps']],
                     moves=moves, scripts=scripts, motion=row['motion'])
champions = {k: dict(name=r['name'], foe=r['foe'], calls=calls(r)) for k, r in read('champions').items()}
effects = {k: {e['event']: sound(r, e['file']) for e in r['events']} for k, r in read('effects').items()}
places = {k: dict(bed=sound(r, r['bed']) if r.get('bed') else r.get('reuseBedFrom'),
                  spots=[[sound(r, e['file']), e['minDelay'], e['maxDelay']] for e in r['spots']])
          for k, r in read('ambience').items()}
animals = {k: [sound(r, f) for f in r['takes']] for k, r in read('animals').items()}
flush()
actors, cast = {}, {}
for key, row in (read('npc') | json.loads((temp / 'temp09.json').read_text())).items():
    cast[key] = [row['name'], row.get('origin'), bool(row.get('temporary'))]
    actors[key] = [[e['text'], e['kind'], sound(row, e['file'])] for e in row['lines']]
    assert len(actors[key]) == 30
flush()
assert files == set(src.rglob('*.mp3')) | set(temp.rglob('*.mp3'))
assert set(out.glob('*.bin')) == {out / b for b in banks}, 'Remove obsolete banks before rebuilding'
put('world', dict(banks=banks, foes=foes, champions=champions, effects=effects, places=places,
                  animals=animals, aliases=read('aliases')))
put('lines', actors)
put('cast', cast)
print(len(files), 'MP3s,', len(seen), 'unique,', len(banks), 'banks')
