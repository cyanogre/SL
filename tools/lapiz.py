#!/usr/bin/env python3
"""Recorta los bustos a lápiz de color (hojas 3x3 sobre verde, hechas con ChatGPT) y hace un atlas con transparencia por personaje.

Uso: python3 tools/lapiz.py [ids]     lee arte/referencias/lapiz/<id>.webp y escribe retratos/<id>.webp y retratos/<id>-m.webp (cabeza, para listas)
Orden de los gestos: neutro, sonrisa, risa / tristeza, sorpresa, enfado / verguenza, pensativo, conmovido."""
import glob, os, sys
import numpy as np
from PIL import Image, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); N = 372


def alfa(im):  # distancia al verde del fondo, con el borde suavizado
    a = np.asarray(im.convert('RGB')).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]; v = g - np.maximum(r, b)
    q = v / np.maximum(g, 1); al = 1 - np.clip((q - .36) / .3, 0, 1) * np.clip((v - 8) / 14, 0, 1)
    # cerca del borde el verde se cuela en el trazo: allí el canal verde no puede mandar
    cerca = np.asarray(Image.fromarray(((al < .6) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0; g = np.where(cerca, np.minimum(g, r * .62 + b * .38 + 2), np.where(v > 34, np.maximum(r, b) + 34, g))
    return np.dstack([r, g, b]).clip(0, 255).astype(np.uint8), al


def manchas(al):  # quita motas sueltas: se queda con la mancha grande de cada casilla
    from collections import deque
    k = 6; m = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).resize((al.shape[1] // k, al.shape[0] // k), Image.BOX)) > 60; h, w = m.shape; vis = np.zeros_like(m, int); n = 0; tam = [0]
    for y in range(h):
        for x in range(w):
            if m[y, x] and not vis[y, x]:
                n += 1; q = deque([(y, x)]); vis[y, x] = n; c = 0
                while q:
                    b, a = q.popleft(); c += 1
                    for i, j in ((b + 1, a), (b - 1, a), (b, a + 1), (b, a - 1)):
                        if 0 <= i < h and 0 <= j < w and m[i, j] and not vis[i, j]: vis[i, j] = n; q.append((i, j))
                tam.append(c)
    g = int(np.argmax(tam)); keep = Image.fromarray(((vis == g) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).resize((al.shape[1], al.shape[0]), Image.BILINEAR); return al * (np.asarray(keep) > 40)


def encaja(o, x0, y0, L, W):  # casilla RGBA → N×N con el alfa premultiplicado al reducir
    pm = np.asarray(o).astype(np.float32); pm[..., :3] *= pm[..., 3:] / 255; lienzo = Image.new('RGBA', (W * 2, W * 2)); lienzo.paste(Image.fromarray(pm.astype(np.uint8)), (W // 2, W // 2))
    t = lienzo.resize((N, N), Image.LANCZOS, box=(x0 + W // 2, y0 + W // 2, x0 + W // 2 + L, y0 + W // 2 + L)); q = np.asarray(t).astype(np.float32); q[..., :3] = np.where(q[..., 3:] > 0, q[..., :3] * 255 / np.maximum(q[..., 3:], 1), 0); return Image.fromarray(q.clip(0, 255).astype(np.uint8))


def hoja(p, marcos=None):  # marcos: si se pasa una lista, recibe el encuadre de cada casilla (lo usa bocas.py)
    im = Image.open(p).convert('RGB'); W = im.width // 3; out = Image.new('RGBA', (N * 3, N * 3)); C = []
    for k in range(9):
        j, i = divmod(k, 3); c, al = alfa(im.crop((i * W, j * W, (i + 1) * W, (j + 1) * W))); C.append((c, manchas(al)))
    fila = lambda al: np.where((al > .5).sum(1) > 6)[0]; top = min(fila(al)[0] for _, al in C); bot = max(fila(al)[-1] for _, al in C); esc = N / (bot - top - 5)
    for k, (c, al) in enumerate(C):
        j, i = divmod(k, 3); xs = np.where((al > .5).sum(0) > 3)[0]; mid = (xs[0] + xs[-1]) / 2; bajo = fila(al)[-1]; L = N / esc; o = Image.fromarray(np.dstack([c, (al * 255).astype(np.uint8)])); x0 = mid - L / 2; y0 = bajo - 5 - L
        if marcos is not None: marcos.append((x0, y0, L, W))
        out.paste(encaja(o, x0, y0, L, W), (i * N, j * N))
    return out


if __name__ == '__main__':
    os.makedirs(R + '/retratos', exist_ok=True); ids = sys.argv[1:] or [os.path.basename(f)[:-5] for f in sorted(glob.glob(R + '/arte/referencias/lapiz/*.webp')) if 'habla' not in f]
    for k in ids:
        o = hoja(f'{R}/arte/referencias/lapiz/{k}.webp'); d = f'{R}/retratos/{k}.webp'; o.save(d, quality=80, alpha_quality=80, method=6)
        if k[-1].isdigit(): print(k, os.path.getsize(d)); continue  # las hojas 2 y 3 no dan miniatura
        a = np.asarray(o.crop((0, 0, N, N)).getchannel('A')); y = np.where((a > 128).sum(1) > 6)[0][0]; ca = a[y:y + int(N * .42)]; xs = np.where((ca > 128).sum(0) > 3)[0]; m = (xs[0] + xs[-1]) / 2; L = N * .56; o.crop((int(m - L / 2), int(y - 4), int(m + L / 2), int(y - 4 + L))).resize((112, 112), Image.LANCZOS).save(f'{R}/retratos/{k}-m.webp', quality=82, method=6); print(k, os.path.getsize(d))
