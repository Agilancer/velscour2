from quickwalls import *
from quicksmall import *
from quickparts import *          # all three first: they bring words of their own that would lie over post, low and wall below
__all__ = ['wall', 'post', 'stub', 'low', 'beyond', 'make']
def _book():
    q = sys._getframe(1)
    while q.f_globals is globals(): q = q.f_back
    return q.f_globals.setdefault('BOOK', {})
def make(f): _book()[f.__name__] = f; return f
def _put(name, f): _book()[name] = f; return f
def wall(name, style, colours='', has='', **k): return _put(name, lambda: wall_(name, style, colours, has, **k))
def post(name, style, colours='', **k): return _put(name, lambda: post_(name, style, colours, **k))
def stub(name, style, colours='', **k): return _put(name, lambda: post_(name, style, colours, **{'torn': 1, 'tris': 1500, **k}))
def low(name, style, colours='', **k): return _put(name, lambda: low_piece(name, style, colours, **k))
def beyond(name, style, colours='', **k): return _put(name, lambda: beyond_(name, style, colours, **k))
__all__ += ['lamp', 'small']
def lamp(name, form, light='FIRE', colours='', **k): return _put(name, lambda: lamp_(name, form, light, colours, **k))
def small(name, kind, colours='', **k): return _put(name, lambda: small_piece(name, kind, colours, **k))
__all__ += ['stair', 'thing', 'weed']
def stair(name, kind='blocks', colours='', **k): return _put(name, lambda: stair_piece(name, kind, colours, **k))
def weed(name, stuff='grass', colours='', **k): return _put(name, lambda: tuft_(name, stuff, colours, **k))
def thing(name, part='', **k):
    if part: return _put(name, lambda: thing_(name, part, **k))
    return lambda f: _put(name, lambda: thing_(name, f, **k))
