# recast_all.sh <scratch folder> [classes]: every suit anew from what it was before it was ever cut up (commit dc4c4e4c). zones.py once (its result is kept in <scratch>/zoned), then recast.py, under.py and loose.py. Three minutes after the first time.
N=$(python -c "import sys; sys.path[:0]=['tools/forge','tools/rig']; import hale; print(' '.join(hale.suits()))")
if [ ! -d "$1/zoned" ]; then for f in $N; do echo "assets/models/$f.glb"; done | git checkout -q dc4c4e4c --pathspec-from-file=-; python tools/forge/zones.py --jobs 12 > "$1/zones.txt" 2>&1; mkdir "$1/zoned"; for f in $N; do cp "assets/models/$f.glb" "$1/zoned/"; done; fi
C=${2:-$(python -c "import sys; sys.path[:0]=['tools/forge']; import recast; print(' '.join(recast.CAST))")}; for c in $C; do cp "$1"/zoned/${c}_*.glb assets/models/; done
python tools/forge/recast.py --jobs 7 $C > "$1/recast.txt" 2>&1; python tools/forge/under.py --jobs 8 $C > "$1/under.txt" 2>&1; python tools/forge/loose.py --jobs 7 $C > "$1/loose.txt" 2>&1
grep -i -A4 "fail\|Traceback" "$1/recast.txt" "$1/under.txt" "$1/loose.txt" | head -40; echo built $(grep -c triangles "$1/under.txt")
