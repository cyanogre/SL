#!/usr/bin/env python3
"""Personajes que comparten hechura con otro: recolorea su textura. También pone canas a Tadashi y a Chiyo."""
import os
import numpy as np
from PIL import Image
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/gente/'


def abre(n):
    a = np.asarray(Image.open(G + n + '.png').convert('RGB')).astype(np.float32) / 255; mx, mn = a.max(2), a.min(2); d = np.maximum(mx - mn, 1e-5); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]] / 1024 * (1024 / a.shape[0]); return a, h, np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-5), 0), mx, xx, yy


def tinte(a, m, c, v, k=1.0, g=1.0):  # sustituye el color conservando luces y sombras
    c = np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255; L = np.clip((v / k) ** g, 0, 1.6)[..., None]; a[m] = np.clip(c * L, 0, 1)[m]


def guarda(n, a): Image.fromarray((a * 255 + .5).astype(np.uint8)).quantize(200, dither=0).save(G + n + '.png', optimize=True); print(n, os.path.getsize(G + n + '.png'))


def cuadro(x, y): return ~((x > .295) & (x < .535) & (y < .215)) & ~((y < .02) & (x < .2))  # ni la cara ni la tira de la paleta


# La locutora: el corte de Emi, de noche
a, h, s, v, x, y = abre('emi'); q = cuadro(x, y); pelo = q & (h > 8) & (h < 36) & (s > .42) & ~((y > .81) & (x > .44)); boina = q & ((h > 340) | (h <= 8)) & (s > .5) & (y > .8) & (x > .1) & (x < .46); lana = q & (h > 150) & (h < 200) & (s > .2); falda = q & (h > 14) & (h < 52) & (((x > .53) & (y < .335)) | ((x < .21) & (y > .33) & (y < .66))); zapa = q & (y > .8) & (x > .44) & (h > 8) & (h < 40) & (s > .3)
tinte(a, zapa, '#3a3240', v, .6); tinte(a, pelo & ~zapa, '#3c4266', v, .72, 1.25); tinte(a, boina, '#3d4675', v, .8); tinte(a, lana, '#94304a', v, .5); tinte(a, falda, '#4a4a5e', v, .97, 1.4); guarda('locutora', a)
# Aki: el corte de Haru, rayas grises y un calcetín de cada color
a, h, s, v, x, y = abre('haru'); q = cuadro(x, y); azul = q & (h > 200) & (h < 250) & (s > .25); pies = (y > .5) & (y < .86); tej = (y > .5) & (y < .72) & (x > .23) & (x < .82)
sock = azul & pies & ~tej & ((x < .3) | (x > .8) | (x > .4) & (x < .48) & (y > .72)); pelo = q & (h < 40) & (s > .15) & (s < .6) & (v < .62) & (y > .25) & (y < .73) & ((x < .24) | (x > .48))
tinte(a, azul & ~sock, '#565a66', v, .72); tinte(a, tej & (h > 200) & (h < 250), '#4c4a52', v, .6); tinte(a, sock & (x < .13), '#77797f', v, .75); tinte(a, sock & (x >= .13), '#4f8a55', v, .75); tinte(a, pelo, '#4a4148', v, .42); guarda('aki', a)
# Shun: el corte de Riku, de fontanero
a, h, s, v, x, y = abre('riku'); q = cuadro(x, y); verde = q & (h > 75) & (h < 150) & (s > .12) & (y < .74); nar = q & (h > 10) & (h < 32) & (s > .7) & (v > .55) & (y > .35); marron = q & (h > 10) & (h < 40) & (s > .3) & (s <= .7) & (y < .38) & (x > .5); pelo = q & (y > .6) & (y < .76) & (x < .4) & (s < .25)
tinte(a, verde, '#35507e', v, .45); tinte(a, nar, '#ece6d6', v, .95, .8); tinte(a, marron, '#5b606e', v, .5); tinte(a, pelo, '#5a4438', v, .32); guarda('shun', a)
if __name__ == '__main__' and os.environ.get('CANAS'):  # una sola vez: escribe encima
    for n, caja, c in (('tadashi', lambda x, y: (y > .82) & (y < .96) & (x < .26), '#a3a1ae'), ('chiyo', lambda x, y: ((y > .46) & (y < .6) & (x > .8)) | ((y > .78) & (y < .92) & (x < .26)) | ((y > .91) & (x > .36) & (x < .61)), '#cfc6c8')):
        a, h, s, v, x, y = abre(n); m = caja(x, y) & (s < .35) & (v > .08) & (v < .6); hebra = np.sin(x * 210 + np.sin(y * 47) * 2.1) + np.sin(x * 97 - y * 31) * .7
        tinte(a, m, '#5d5a66' if n == 'tadashi' else '#6a5d60', v, .36); tinte(a, m & (v > .3) & (hebra > .1), c, v, .42, .7); guarda(n, a)
