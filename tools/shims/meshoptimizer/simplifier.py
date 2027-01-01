"""The raw call, as tools/blend/far.py and tools/forge/resheet.py make it: with addresses instead of arrays."""
import ctypes as c
import numpy as np
from . import _ask, simplify, simplify_with_attributes


def _at(a, kind, n): return np.ctypeslib.as_array(c.cast(getattr(a, 'value', a), c.POINTER(kind)), (n,)).copy()
def _raw(out, I, ni, P, nv, stride, A, astride, w, na, lock, target, error, options, err=None):
    o, e = _ask(_at(I, c.c_uint32, ni), _at(P, c.c_float, nv * stride // 4).reshape(nv, -1), target, error, options, _at(A, c.c_float, nv * astride // 4).reshape(nv, -1)[:, :na] if na else None, _at(w, c.c_float, na) if na else None, _at(lock, c.c_uint8, nv) if lock else None)
    np.ctypeslib.as_array(c.cast(out, c.POINTER(c.c_uint32)), (ni,))[:len(o)] = o; return len(o)
class lib: meshopt_simplifyWithAttributes = _raw
