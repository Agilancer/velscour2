# source tools/meshy/env.sh        where Meshy's raw downloads go (outside the repo: they are big, and can be fetched again from the ledger)
D=/tmp/claude-0/s/913711921839/scratchpad; [ -d "$D/meshy_raw" ] || D=$HOME/velscour_raw                       # the first machine kept them in its own scratch folder
export MESHY_RAW=${MESHY_RAW:-$D/meshy_raw} MESHY_REF=${MESHY_REF:-$D/meshy_ref} PYTHONDONTWRITEBYTECODE=1 PY=${PY:-/opt/bl/venv/bin/python}
mkdir -p "$MESHY_RAW" "$MESHY_REF"
