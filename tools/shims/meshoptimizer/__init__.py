"""Stands in for the Python package `meshoptimizer` where it cannot be installed (Windows: no ready-built file, and building it needs a C++ compiler). The same library, as the WebAssembly build that comes with npm; only what our tools call: simplify, simplify_with_attributes, and the raw call far.py makes.

    export PYTHONPATH="$PWD/tools/shims"           before resheet.py, thin.py, intake.py, quickplace.py ...; never on a machine that has the real package

It is looked for in $MESHOPT, then in npm's global folder: by itself, or inside @gltf-transform/cli. What is not here (decode_*, which only tools/tripo/open.py wants) raises AttributeError."""
import atexit, json, os, struct, subprocess, sys
import numpy as np
SIMPLIFY_LOCK_BORDER, SIMPLIFY_SPARSE, SIMPLIFY_ERROR_ABSOLUTE, SIMPLIFY_PRUNE, SIMPLIFY_REGULARIZE, SIMPLIFY_PERMISSIVE = (1 << i for i in range(6))
_run = None


def _home():
    npm = os.path.join(os.environ.get('APPDATA', ''), 'npm', 'node_modules'); roots = [os.environ.get('MESHOPT', '')] + [os.path.join(r, *q) for r in [npm, *os.environ.get('NODE_PATH', '').split(os.pathsep), '/usr/lib/node_modules', '/usr/local/lib/node_modules'] if r for q in (('meshoptimizer',), ('@gltf-transform', 'cli', 'node_modules', 'meshoptimizer'))]
    for r in roots:
        if r and os.path.exists(os.path.join(r, 'meshopt_simplifier.js')): return r
    raise ModuleNotFoundError('tools/shims/meshoptimizer: no meshopt_simplifier.js found; say where it lies in MESHOPT')


def _ask(I, P, target, error, options=0, A=None, w=None, lock=None):
    global _run
    if _run is None or _run.poll() is not None: _run = subprocess.Popen(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve.mjs'), _home()], stdin=subprocess.PIPE, stdout=subprocess.PIPE); atexit.register(_run.kill)
    I = np.ascontiguousarray(I, np.uint32).ravel(); P = np.ascontiguousarray(P, np.float32).reshape(len(P), -1)[:, :3]; na = 0 if A is None else np.asarray(A).reshape(len(P), -1).shape[1]
    h = json.dumps(dict(ni=len(I), nv=len(P), na=na, lock=lock is not None, target=int(target) // 3 * 3, error=float(error), options=int(options))).encode(); b = [struct.pack('<I', len(h)), h, I.tobytes(), np.ascontiguousarray(P).tobytes()]
    if na: b += [np.ascontiguousarray(A, np.float32).tobytes(), np.ascontiguousarray(w, np.float32).tobytes()]
    if lock is not None: b.append(np.ascontiguousarray(lock, np.uint8).tobytes())
    _run.stdin.write(b''.join(b)); _run.stdin.flush(); J = json.loads(_run.stdout.read(struct.unpack('<I', _run.stdout.read(4))[0]))
    out = np.frombuffer(_run.stdout.read(J['n'] * 4), np.uint32)
    if J['say']: raise RuntimeError('meshoptimizer: ' + J['say'])
    return out, J['err']


def simplify(destination, indices, vertex_positions, index_count=None, vertex_count=None, vertex_positions_stride=None, target_index_count=None, target_error=.01, options=0, result_error=None):
    o, e = _ask(indices, vertex_positions, len(indices) // 4 if target_index_count is None else target_index_count, target_error, options); destination[:len(o)] = o
    if result_error is not None: result_error[0] = e
    return len(o)


def simplify_with_attributes(destination, indices, vertex_positions, vertex_attributes, attribute_weights, index_count=None, vertex_count=None, vertex_positions_stride=None, vertex_attributes_stride=None, vertex_lock=None, target_index_count=None, target_error=.01, options=0, result_error=None):
    o, e = _ask(indices, vertex_positions, len(indices) // 4 if target_index_count is None else target_index_count, target_error, options, vertex_attributes, attribute_weights, vertex_lock); destination[:len(o)] = o
    if result_error is not None: result_error[0] = e
    return len(o)


from . import simplifier                # noqa: E402  (tools write `from meshoptimizer.simplifier import lib`)
