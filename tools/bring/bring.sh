# bring.sh <folder of the worktree> <title> <body.md>  ($S: a scratch folder all builders share; $PY: the Python with numpy and Pillow): main merged in, shared files joined, quick tests, pushed, pull request, merged. Stops at the first thing that is not right and says so.
: "${S:?a scratch folder that all builders share}" "${PY:?the Python of the tools}"; TB=$(cd "$(dirname "$0")" && pwd); mkdir -p "$S/slots"
LK="$S/bring.lock"; n=0; until mkdir "$LK" 2>/dev/null; do [ -n "$(find "$LK" -maxdepth 0 -mmin +50 2>/dev/null)" ] && { rmdir "$LK"; continue; }; [ $((n++ % 12)) = 0 ] && echo "waiting: another place is being merged"; sleep 5; done; trap "rmdir \"$LK\" 2>/dev/null" EXIT
cd "$1" || exit 1; W=$PWD; B=$(git branch --show-current)
A="${TRAILER:-}"          # what every commit ends with
[ -f "$(git rev-parse --git-path MERGE_HEAD)" ] && { echo 'STOP: a merge is still open here'; exit 2; }; git add -A 2>/dev/null; git diff --cached --quiet || git commit -q -m "What was still on the bench of this place

$A" 2>/dev/null
git fetch -q origin main; if ! git merge -q --no-edit -m "Main merged into this place

$A" origin/main >/dev/null 2>&1; then "$PY" "$(cygpath -m "$TB/join.py" 2>/dev/null || echo "$TB/join.py")" "$(cygpath -m "$W" 2>/dev/null || echo "$W")"; [ -n "$(git diff --name-only --diff-filter=U)" ] && { echo "STOP: conflict in $(git diff --name-only --diff-filter=U | tr '\n' ' ')"; exit 2; }; git commit -q --no-edit 2>/dev/null; fi
"$PY" tools/forge/pack.py --check >/dev/null 2>&1 || { "$PY" tools/forge/pack.py --all --jobs 3 2>&1 | tail -1; git add -A; git diff --cached --quiet || git commit -q -m "Models packed

$A" 2>/dev/null; "$PY" tools/forge/pack.py --check >/dev/null 2>&1 || { echo "STOP: models that will not pack"; exit 3; }; }
M=$(git grep -lE '^(<<<<<<<|>>>>>>>) ' -- . | head -3); [ -z "$M" ] || { echo "STOP: conflict marks in $M"; exit 2; }
# Only lands touched: only they are walked through. Anything of the engine or the kit touched: all of them, in parts.
X=$(git diff --name-only origin/main...HEAD -- src vendor tools/tests | grep -vE '^src/lands/(bring\.js|[a-z_0-9]+/)|^src/data/(places|atlas|legacy|world)\.js$' ; git diff --name-only origin/main...HEAD -- src/lands/quick); export LANDS=
if [ -z "$X" ]; then for d in $(git diff --name-only origin/main...HEAD -- src/lands | grep -oE '^src/lands/[a-z_0-9]+/' | sort -u | cut -d/ -f3); do k=$(grep -oE "^  [a-z_0-9]+: \(\) => import\('\./$d/" src/lands/bring.js | sed 's/:.*//; s/ //g'); LANDS="$LANDS,$k"; done; LANDS=${LANDS#,}; fi
if [ -n "$LANDS" ]; then echo "only: $LANDS"; T=("wreck" "walls 6" "area 24" "heights seeds=12"); else unset LANDS; T=("wreck part=1/3" "wreck part=2/3" "wreck part=3/3" "walls 3 1/2" "walls 3 2/2" "area 12 1/3" "area 12 2/3" "area 12 3/3" "heights part=1/2" "heights part=2/2"); fi
[ -z "$X" ] && [ -z "$LANDS" ] && { echo "papers and tools only"; T=(); }
R=0; D=$(mktemp -d); for t in "syntax" "style" "world" "unique --all" "engine" "acts" "${T[@]}"; do ( n=${t%% *}; a=${t#$n}; k=${t//[ \/=]/_}; H=(bash "$TB/slot.sh"); case $n in syntax|style|world|acts) H=();; esac; "${H[@]}" node tools/tests/$n.mjs $a > "$D/$k" 2>&1; c=$?; echo $c > "$D/$k.code"; echo "  $t: $c" ) & done; wait
for f in "$D"/*.code; do n=$(basename $f .code); [ "$(cat $f)" = 0 ] || { R=1; echo "FAILS $n: $( (grep -vE "^[a-z_]+ +[0-9a-z]+ .*(to an area|sides walked)" "$D/$n" | head -12; tail -2 "$D/$n") | cut -c1-300)"; }; done; "$PY" tools/forge/relief.py --check > "$D/relief" 2>&1 || { R=1; echo "FAILS relief: $(tail -2 "$D/relief" | cut -c1-300)"; }
P=$(git diff origin/main...HEAD -- . ':!*.glb' ':!*.webp' ':!*.jpg' ':!*.png' | grep '^+' | grep -ciE "users[/\\\\]${USERNAME:-$USER}|@g[m]ail"); [ "$P" = 0 ] || { R=1; echo "STOP: $P new lines name this machine"; git diff origin/main...HEAD | grep '^+' | grep -iE "users[/\\\\]${USERNAME:-$USER}|@g[m]ail" | cut -c1-200 | head -3; }
[ $R = 0 ] || exit 3; echo "tests ok"
git push -q -u origin "$B" >/dev/null 2>&1 || { sleep 8; git push -q -u origin "$B" 2>&1 | tail -2; }; [ "$(git ls-remote origin "refs/heads/$B" | cut -f1)" = "$(git rev-parse HEAD)" ] || { echo "STOP: not pushed, run it again"; exit 4; }; U=$(gh pr create --repo Agilancer/velscour2 --base main --head "$B" --title "$2" --body-file "$3" 2>&1 | tail -1); echo "$U"; N=${U##*/}; H=$(git rev-parse HEAD)
for i in 1 2 3 4 5 6 7 8 9 10; do sleep 4; m=$(gh pr view $N --repo Agilancer/velscour2 --json mergeStateStatus,headRefOid -q '.mergeStateStatus+" "+.headRefOid'); [ "$m" = "CLEAN $H" ] && break; done
[ "$m" = "CLEAN $H" ] || { echo "STOP: $m"; exit 4; }; gh api -X PUT repos/Agilancer/velscour2/pulls/$N/merge -f merge_method=merge -f sha=$H -q '.message'
