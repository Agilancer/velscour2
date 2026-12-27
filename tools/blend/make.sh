#!/usr/bin/env bash
# Builds what is written in tools/blend without a window: bash tools/blend/make.sh build|clay|fine <book> <name>...
#   build: in Blender, then painted, into assets/models/<name>.glb        clay: how it is shaped, without paint, half a minute, one picture for each side        fine: the same with the fine surface under it
# BLENDER = the program (5.2 or newer), PY = a Python with numpy, scipy, numba, scikit-image, xatlas, pillow, OUT = where drafts go, SISTERS = where the sister repos lie (cloth, bark and stone come from there)
set -u; cd "$(dirname "$0")/../.."; how=$1; book=$2; shift 2
if [ -z "${BLENDER:-}" ]; then for b in "$(command -v blender || true)" /opt/blender/blender "/c/Program Files/Blender Foundation/"*/blender.exe; do [ -x "$b" ] && BLENDER=$b; done; fi
PY=${PY:-python3}; OUT=${OUT:-${TMPDIR:-/tmp}/blend}; mkdir -p "$OUT"; export PYTHONIOENCODING=utf-8
if [ "$how" = build ]; then
  for n in "$@"; do while [ "$(jobs -r | wc -l)" -ge "${JOBS:-4}" ]; do sleep .3; done; "$BLENDER" -b --factory-startup -P tools/blend/run.py -- "$book" "$OUT" "$n" 2>&1 | grep -E "MADE|LOOSE|Error|line " & done; wait
  "$PY" tools/blend/bake.py "$OUT" "$@" --jobs "${JOBS:-4}"
else
  [ "$how" = fine ] && export FINE=1
  for n in "$@"; do "$BLENDER" -b --factory-startup -P tools/blend/look.py -- "$book" "$n" "$OUT/$n" 2>&1 | grep -E "MADE|LOOK|Error|line "; done
fi
