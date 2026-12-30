#!/usr/bin/env python3
"""Recorta las hojas de gestos (3x3, fondo verde) generadas con ChatGPT y hace un atlas por personaje.

Uso: python3 tools/retratos.py [N]     lee arte/referencias/gestos/*.webp y escribe gente/retratos/*.png
Orden de los gestos: neutro, sonrisa, risa / tristeza, sorpresa, enfado / vergüenza, pensativo, lágrimas."""
import glob, os, sys
import numpy as np
from PIL import Image, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = int(sys.argv[1]) if len(sys.argv) > 1 else 104


def hoja(p, n=N):
    im = Image.open(p).convert('RGB'); W = im.width // 3; a = np.asarray(im).astype(np.int16); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    fondo = (g > 150) & (g - np.maximum(r, b) > 70); casi = (g - np.maximum(r, b) > 18) & ~fondo
    # el verde que se cuela en el contorno se apaga hasta el tono de sus vecinos
    a[..., 1] = np.where(casi & (g > 90), np.maximum(r, b), g); fig = ~fondo
    # tamaño único: cada busto se encuadra igual en las nueve casillas
    cx = [np.where(fig[j * W:(j + 1) * W, i * W:(i + 1) * W]) for j in range(3) for i in range(3)]
    top = min(c[0].min() for c in cx); bot = max(np.percentile(c[0], 99.9) for c in cx); out = Image.new('RGBA', (n * 3, n * 3))
    esc = (n - 1) / (bot - top + 1); col = Image.fromarray(a.clip(0, 255).astype(np.uint8)); al = Image.fromarray((fig * 255).astype(np.uint8))
    for k, c in enumerate(cx):
        j, i = divmod(k, 3); mid = (np.percentile(c[1], .5) + np.percentile(c[1], 99.5)) / 2 + i * W; lado = n / esc; y0 = j * W + bot + 1 - lado; bx = (mid - lado / 2, y0, mid + lado / 2, y0 + lado)
        # media ponderada por la figura, sin mezclar el fondo
        A = np.asarray(al.convert('F').resize((n, n), Image.BOX, box=lim(bx, im.size))) / 255; C = [np.asarray(Image.fromarray((np.asarray(col)[..., q] * fig).astype(np.float32)).resize((n, n), Image.BOX, box=lim(bx, im.size))) / np.maximum(A, 1e-3) for q in range(3)]
        t = Image.fromarray(np.dstack(C).clip(0, 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(.8, 95, 2)); t.putalpha(Image.fromarray(((A > .5) * 255).astype(np.uint8))); out.paste(t, (i * n, j * n))
    rgb = out.convert('RGB').quantize(40, Image.Quantize.MEDIANCUT, dither=0).convert('RGB') if 0 else pal(out, 44); return borde(rgb, out.getchannel('A'))


def borde(rgb, al):  # en el contorno no puede quedar verde del fondo: se oscurece
    a = np.asarray(rgb).astype(np.int16).copy(); m = np.asarray(al) > 0; p = np.pad(m, 2); dentro = p[2:-2, 2:-2] & p[1:-3, 2:-2] & p[3:-1, 2:-2] & p[2:-2, 1:-3] & p[2:-2, 3:-1] & p[:-4, 2:-2] & p[4:, 2:-2] & p[2:-2, :-4] & p[2:-2, 4:]
    q = m & ~dentro & (a[..., 1] > np.maximum(a[..., 0], a[..., 2]) + 3); a[..., 1] = np.where(q, np.minimum(a[..., 0], a[..., 2]), a[..., 1]); o = Image.fromarray(a.clip(0, 255).astype(np.uint8)); o.putalpha(al); return o


def lim(b, s):  # la caja no puede salirse de la hoja
    dx = max(0, -b[0]) - max(0, b[2] - s[0]); dy = max(0, -b[1]) - max(0, b[3] - s[1]); return (b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy)


def pal(o, k):  # paleta corta, calculada sólo con la figura
    a = np.asarray(o); px = a[a[..., 3] > 0][:, :3]; w = 512; h = -(-len(px) // w); pad = np.concatenate([px, np.repeat(px[:1], w * h - len(px), 0)]).reshape(h, w, 3); q = Image.fromarray(pad).quantize(k, Image.Quantize.MAXCOVERAGE, kmeans=3, dither=0); return o.convert('RGB').quantize(palette=q, dither=0).convert('RGB')


if __name__ == '__main__':
    for f in sorted(glob.glob(R + '/arte/referencias/gestos/*.webp')):
        k = os.path.basename(f)[:-5]; o = hoja(f); d = f'{R}/gente/retratos/{k}.png'; o.quantize(64, Image.Quantize.FASTOCTREE, dither=0).save(d, optimize=True); print(k, os.path.getsize(d))
