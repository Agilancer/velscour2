#!/opt/bl/venv/bin/python
"""Stands in for the program Blender where only its Python module is there: BLENDER=tools/blend/window.py <any tool that calls Blender>. It takes `-b [...] -P script -- args` and runs that script under the module bpy."""
import os, runpy, sys
a = sys.argv[1:]; p = a[next(k for k, x in enumerate(a) if x in ('-P', '--python')) + 1]; sys.argv = ['blender'] + a
import bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(p))); runpy.run_path(p, run_name='__main__')
