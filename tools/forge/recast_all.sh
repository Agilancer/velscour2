# recast_all.sh <scratch folder> [classes]: every suit anew from what it was before it was ever cut up (commit dc4c4e4c). zones.py once (its result is kept in <scratch>/zoned), then recast.py, under.py and loose.py. Three minutes after the first time.
N=$(python -c "import sys; sys.path[:0]=['tools/forge','tools/rig']; import hale; print(' '.join(hale.suits()))")
if [ ! -d "$1/zoned" ]; then for f in $N; do echo "assets/models/$f.glb"; done | git checkout -q dc4c4e4c --pathspec-from-file=-; python tools/forge/zones.py --jobs 12 > "$1/zones.txt" 2>&1; mkdir "$1/zoned"; for f in $N; do cp "assets/models/$f.glb" "$1/zoned/"; done; fi
# HELD: suits somebody else is mending by hand (the heroes' session, 1 January 2027). They take part in the build and are put back as they were; take a name off the list when it is on main and may be built again.
C=${2:-$(python -c "import sys; sys.path[:0]=['tools/forge']; import recast; print(' '.join(recast.CAST))")}
HELD=$(for f in lancer_gatewarden dragoon_cliffporter rogue_nightblade dragon_knight_scalesmith death_knight_honourguard; do for c in $C; do [ "${f%_*}" = "$c" ] && echo $f; done; done); rm -rf "$1/held"; mkdir "$1/held"; for f in $HELD; do git show "HEAD:assets/models/$f.glb" > "$1/held/$f.glb"; done          # only those of the classes built here, so that several builds can run side by side
for c in $C; do cp "$1"/zoned/${c}_*.glb assets/models/; done
python tools/forge/recast.py --jobs 7 $C > "$1/recast.txt" 2>&1; python tools/forge/under.py --jobs 8 $C > "$1/under.txt" 2>&1; python tools/forge/loose.py --jobs 7 $C > "$1/loose.txt" 2>&1; python tools/forge/loose.py --stride --jobs 6 $C > "$1/stride.txt" 2>&1; python tools/forge/loose.py --last --jobs 6 $C > "$1/last.txt" 2>&1
[ -z "$HELD" ] || cp "$1"/held/*.glb assets/models/
grep -i -A4 "fail\|Traceback" "$1/recast.txt" "$1/under.txt" "$1/loose.txt" "$1/stride.txt" "$1/last.txt" | head -40; echo built $(grep -c triangles "$1/under.txt")
