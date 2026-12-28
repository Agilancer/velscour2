"""Brings the recorded voices of the heroes into the game: assets/audio/heroes/<class>/manifest.json with mp3/ beside it.

    python tools/voices.py <Velscour_2_Voices.zip>            unpacks every hero in it      only=totem_master,dragon_knight     those alone
The pack is what the voice studio delivers: Characters/<class>.zip (60 spoken lines, 12 cries), Scripts_only/<class>_SCRIPT_ONLY.zip (words nobody has spoken yet: the manifest comes in, status script_only, and that hero is silent).
Checked before anything is written: the sums in SHA256SUMS.txt, and that every clip a manifest names is there. The WAV masters stay with the owner; the game gets the MP3s. Afterwards: node tools/tests/voices.mjs. Some seconds."""
import hashlib, io, json, os, shutil, sys, zipfile
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'audio', 'heroes')

def main(src, only):
    Z = zipfile.ZipFile(src)
    for line in Z.read('SHA256SUMS.txt').decode('utf-8-sig').splitlines():
        if not line.strip(): continue
        want, name = line.split(None, 1); name = name.strip().lstrip('*').removeprefix('./')
        if hashlib.sha256(Z.read(name)).hexdigest() != want.lower(): sys.exit(f'{name} is not what the studio sent')
    total = 0
    for pack in sorted(n for n in Z.namelist() if n.endswith('.zip')):
        P = zipfile.ZipFile(io.BytesIO(Z.read(pack))); book = next(n for n in P.namelist() if n.endswith('manifest.json')); root = book[:-len('manifest.json')]; M = json.loads(P.read(book).decode('utf-8-sig')); cls = M['class_id']
        if only and cls not in only: continue
        if not cls.replace('_', '').isalpha(): sys.exit(f'{pack}: strange class {cls!r}')
        clips = {}
        for c in M['cues']:
            c.pop('wav', None)
            if not c['mp3']: continue
            if os.path.dirname(c['mp3']) != 'mp3': sys.exit(f"{cls}: strange path {c['mp3']!r}")
            clips[c['mp3']] = P.read(root + c['mp3'])
        if M['status'] == 'audio' and len(clips) != len(M['cues']): sys.exit(f"{cls}: {len(M['cues'])} cues, {len(clips)} clips")
        d = os.path.join(OUT, cls); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
        if clips: os.makedirs(os.path.join(d, 'mp3'))
        for n, b in clips.items():
            with open(os.path.join(d, *n.split('/')), 'wb') as f: f.write(b)
        head = {k: v for k, v in M.items() if k != 'cues'}
        with open(os.path.join(d, 'manifest.json'), 'w', encoding='utf-8', newline='\n') as f: f.write(json.dumps(head, ensure_ascii=False)[:-1] + ', "cues": [\n' + ',\n'.join(json.dumps(c, ensure_ascii=False) for c in M['cues']) + '\n]}\n')
        size = sum(map(len, clips.values())); total += size; print(f"{cls:18} {M['status']:12} {len(clips):3} clips {size / 1048576:.1f} MB")
    print(f'{total / 1048576:.1f} MB')

if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('only=')]
    if len(a) != 1: sys.exit(__doc__)
    main(a[0], {c for x in sys.argv[1:] if x.startswith('only=') for c in x[5:].split(',')})
