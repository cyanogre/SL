#!/usr/bin/env python3
"""Pasa las hojas extra de <carpeta>/<id>/caras{2,3}.png y habla{2,3}.png a arte/referencias/lapiz/ y de ahí a retratos/. Uso: python3 tools/encargo/monta_caras.py <carpeta> [ids] [--ver carpeta]"""
import os, subprocess, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); a = sys.argv[1:]; ver = a[a.index('--ver') + 1] if '--ver' in a else None; O = a[0]; ids = [x for x in a[1:] if not x.startswith('--') and x != ver] or sorted(os.listdir(O)); A, B = [], []
for k in ids:
    for h in '23':
        for de, a_, L in (('caras', '', A), ('habla', '-habla', B)):
            f = f'{O}/{k}/{de}{h}.png'
            if os.path.exists(f): Image.open(f).convert('RGB').save(f'{R}/arte/referencias/lapiz/{k}{h}{a_}.webp', quality=92, method=6); L.append(k + h)
T = R + '/tools/'; A and subprocess.run([sys.executable, T + 'lapiz.py', *A], check=True); B = [x for x in B if x in A]; B and subprocess.run([sys.executable, T + 'bocas.py', *B, *(['--ver', ver] if ver else [])], check=True)
subprocess.run([sys.executable, T + 'encargo/inventario.py'])
