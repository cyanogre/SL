"""Recorta los letreros dibujados (letras_titulo, letras_nombres, letras_rotulos) y los monta en opening/titulo.webp y opening/letras.webp.
Uso: python3 tools/encargo/letras.py <carpeta con letras_*/img.png>. Imprime la tabla LETRERO de js/opening.js."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from opening import sin_verde

D = sys.argv[1]
def lee(n): return sin_verde(Image.open(f'{D}/{n}/img.png'))
def ajusta(i, m=4):
    a = np.asarray(i)[..., 3] > 40; y = np.where(a.any(1))[0]; x = np.where(a.any(0))[0]
    return i.crop((max(0, x[0] - m), max(0, y[0] - m), min(i.width, x[-1] + m), min(i.height, y[-1] + m)))

t = lee('letras_titulo'); a = np.array(t).astype(int) # sin los caracteres japoneses de arriba: todo lo rojo fuera
rojo = (a[..., 0] > a[..., 1] + 70) & (a[..., 0] > a[..., 2] + 50) & (a[..., 1] < 110); rojo[int(t.height * .6):] = False
t = np.array(t); t[np.asarray(Image.fromarray(rojo).filter(ImageFilter.MaxFilter(7)))] = 0; t = ajusta(Image.fromarray(t), 6); t.save('opening/titulo.webp', quality=90, method=6); print('titulo', t.size)
n, r, P = lee('letras_nombres'), lee('letras_rotulos'), {}
for k, v in enumerate(('NELL', 'VIVIAN', 'BELL', 'IRIS', 'DORIAN', 'ODILE')):
    c, f = k % 2, k // 2; P[v] = ajusta(n.crop((c * 768, f * 1024 // 3, c * 768 + 768, (f + 1) * 1024 // 3)))
for f, v in enumerate(('isla', 'fecha', 'foto', '307')): P[v] = ajusta(r.crop((0, f * 256, 1536, f * 256 + 256)))
x = y = al = 0; W = 1536; T = {}; H = Image.new('RGBA', (W, 2048))
for k, i in P.items():
    if x + i.width > W: x = 0; y += al + 4; al = 0
    H.paste(i, (x, y)); T[k] = [x, y, i.width, i.height]; x += i.width + 4; al = max(al, i.height)
H.crop((0, 0, W, y + al)).save('opening/letras.webp', quality=90, method=6)
print('const LETRERO = { ' + ', '.join(f"{k if k.isalpha() else repr(k)}: {v}" for k, v in T.items()) + ' };')
