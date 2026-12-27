"""Bodies to try the clay on: nobody lives here."""
from atelier import *
from folk import joints
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
@make
def nude():
    T = Thing('nude', 5, body=1, height=1.9); at = T.at = joints(1.9, 1., 1.1, 1., .42, .02); man(T, at, gaunt=.65, head=dict(mouth=.5, gaunt=.8), hands=dict(curl=.35, splay=.14), feet={}, claws=.004); return T
@make
def fed():
    T = Thing('fed', 5, body=1, height=1.9); at = T.at = joints(1.9, 1.1, 1.05, .95, .42, .10); man(T, at, wide=1.12, gaunt=.0, bulk=1.25, belly=.9, head=dict(mouth=.1, gaunt=.0, nose=.0), hands=dict(curl=.6, thick=1.25), feet=dict(claw=0)); return T
@make
def dressed():
    T = Thing('dressed', 5, body=1, height=1.9); at = T.at = joints(1.9, 1., 1.1, 1., .42, .02); q = man(T, at, gaunt=.4, head=dict(mouth=.3, gaunt=.6), hands=dict(curl=.45, splay=.14), feet=None, claws=.004)
    v, f = garb(T, at, 'dun', trunk=(.030, .040, .036), arms=(.072, .060, .052)); garb(T, at, 'blue', trunk=None, legs=(.105, .078, .072), seed=3); [shoe(T, at, s, open_=s == 'L') for s in 'LR']; sackface(T, q.p, seed=3, holes=((.034, .008, .085, .024), (-.036, .010, .085, .030))); return T
@make
def birds():
    T = Thing('birds', 6, body=1, height=1.9); at = T.at = joints(1.9, 1., 1.1, 1., .42, .02); man(T, at, gaunt=.4, head=dict(mouth=.3), hands=dict(curl=.45), feet={}); c = at['chest']; n = crowhead(T, c + [.10, .34, .20], (.3, .1, 1), open_=.5, k=1.5, bone='chest'); crowhead(T, c + [-.14, .30, .18], (-.5, .2, 1), open_=0, k=1.5, bone='chest', of=n); wing(T, c + [.20, .20, -.05], (1, .3, -.2), (.2, -1, 0), k=1.4); chick(T, c + [0, .42, .12], (.1, .5, 1), k=1.3, bone='chest'); chick(T, c + [-.02, .40, -.05], (-.7, .5, .4), k=1.2, bone='chest', gape=.4); flames(T, at['handR'], (0, 1, 0), bone='handR'); return T
