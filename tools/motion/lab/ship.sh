# ship.sh <hero> <model of the suit, e.g. ninja_shadow>: everything that needs no browser page before a merge: full.sh, the models, four approved heroes beside him, style, v2ship. R=<a worktree> tests that copy
H=$1; S=$2; D="$(cd "$(dirname "$0")" && pwd)"; . "$D/env.sh"; export R PYTHONUTF8=1; O="$LAB/out"; mkdir -p "$O"; bash "$D/full.sh" $H > "$O/full_$H.txt" 2>&1
(for t in "tests/pieces.py" "tests/skins.py" "forge/pack.py --check" "tests/paint.py $S" "tests/silhouette.py $H" "tests/afloat.py $H" "forge/relief.py --check"; do echo "-- $t: $(python tools/$t 2>&1 | tail -2 | tr '\n' '|')"; done > "$O/${H}_models.txt")&
(for h in lancer paladin barbarian dragoon; do for t in inside hops hafts whole clash; do echo "$h $t: $(node tools/tests/$t.mjs $h 2>/dev/null | tail -1)"; done; done > "$O/${H}_others.txt")& wait
(node tools/tests/style.mjs | tail -3; node tools/tests/v2ship.mjs | tail -2) > "$O/${H}_ship.txt" 2>&1
cut -c1-230 "$O/full_$H.txt"; for f in models others ship; do echo "== $f"; tail -22 "$O/${H}_$f.txt" | cut -c1-220; done
