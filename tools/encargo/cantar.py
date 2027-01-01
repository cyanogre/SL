"""Rox cantando: recorta del fondo azul un vídeo (animado con Gemini a partir de nuestros dibujos) y lo monta en opening/rox_a.webp y rox_b.webp,
a doce dibujos por segundo y ya al ritmo de la canción; el micrófono va aparte, en rox_micro.webp, para arrimárselo. El sonido del vídeo no se usa.
Uso: python3 tools/encargo/cantar.py <video.mp4> [--prueba]"""
import sys, os, subprocess
import numpy as np
from PIL import Image, ImageFilter
V = sys.argv[1]; AN, AL = 1280, 720; S = 12; T0 = 69.70; DUR = 3.37
RITMO = [(69.70, .5), (70.10, 1.0), (70.76, 2.40), (71.30, 3.08), (73.10, 4.30)] # segundo de la canción: segundo del vídeo
HH = 700; WW = 820 # casilla

def saca(t):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', V, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.uint8).reshape(AL, AN, 3).astype(np.float32)
F = np.array([62, 94, 110], np.float32)
def recorta(p):
    a = np.clip(1 - (p[..., 2] - p[..., 0]) / 48, 0, 1); a = np.clip((a - .1) / .82, 0, 1); k = np.clip(a, .08, 1)[..., None]; c = np.clip((p - (1 - k) * F) / k, 0, 255)
    m = c.mean(-1, keepdims=True); c = np.clip(m + (c - m) * 1.14, 0, 255) # el vídeo viene algo más apagado que los dibujos
    import cv2 # el azul que se cuela en el borde del pelo, fuera
    b = cv2.erode((a > .97).astype(np.uint8), np.ones((9, 9), np.uint8)) == 0; r = c[..., 0]; c[..., 2] = np.where(b, np.minimum(c[..., 2], r * .8), c[..., 2]); c[..., 1] = np.where(b, np.minimum(c[..., 1], r * .92), c[..., 1])
    return np.dstack([c, a * 255])
def parte(r): # separa a la cantante del micro: dos bultos
    import cv2
    n, L, st, _ = cv2.connectedComponentsWithStats((r[..., 3] > 60).astype(np.uint8), 8); o = sorted(range(1, n), key=lambda i: -st[i, 4])[:2]; o.sort(key=lambda i: st[i, 0]); k = np.ones((5, 5), np.uint8)
    return [np.dstack([r[..., :3], r[..., 3] * cv2.dilate((L == i).astype(np.uint8), k)]) for i in o], [st[i] for i in o]
n = int(round(DUR * S)); M = []
for i in range(n):
    t = float(np.interp(T0 + (i + .5) / S, *zip(*RITMO))); q, st = parte(recorta(saca(round(t * 24) / 24))); f = q[0]
    x = np.arange(AN); f[..., 3] *= np.clip((x - 1) / 14, 0, 1) # si el pelo se sale del cuadro, sin corte seco
    M.append(f); print(i, round(t, 2), st[0][:4], st[1][:4])
im = lambda f, s: Image.fromarray(f.clip(0, 255).astype(np.uint8), 'RGBA').resize(s, Image.LANCZOS)
P, w0 = 7, int(AL * WW / HH); print('ancho', w0)
for k, L in enumerate((M[:21], M[21:])):
    H = Image.new('RGBA', (WW * P, HH * 3))
    for i, f in enumerate(L): H.paste(im(f[:, :w0], (WW, HH)), (i % P * WW, i // P * HH))
    H.save(f'opening/rox_{"ab"[k]}.webp', quality=78, method=5, alpha_quality=88)
q, st = parte(recorta(saca(.2))); x, y, w, h = st[1][:4]; im(q[1][y-4:, x-4:x+w+4], (w + 8, AL - y + 4)).resize(((w + 8) * 2, (AL - y + 4) * 2), Image.LANCZOS).save('opening/rox_micro.webp', quality=88); print('micro', w + 8, AL - y + 4)
