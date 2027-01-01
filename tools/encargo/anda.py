#!/usr/bin/env python3
"""El andar de Ada en el opening: 16 fotogramas de un ciclo entero (dos pasos) montados con las piezas de dos dibujos de ChatGPT.
Los seis dibujos que devolvió adelantan siempre la misma pierna; aquí se separan piernas, falda, brazos y farol, y se mueve cada pieza.
Uso: python3 tools/encargo/anda.py <hoja ada ya ampliada y sin verde, 4608×3072>     escribe opening/ada.webp (8×2 casillas de 384×768)"""
import os, sys
import cv2
import numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); N, L = 16, 1500; X0, X1 = 345, 1095
Y, X = np.mgrid[:L, :L].astype(np.float32)


def ss(a, b, v): u = np.clip((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)


def celda(H, k):  # RGBA premultiplicado
    a = np.asarray(H.crop((k % 3 * 1536, k // 3 * 1536, k % 3 * 1536 + 1536, k // 3 * 1536 + 1536)).resize((L, L), Image.LANCZOS)).astype(np.float32) / 255; a[..., :3] *= a[..., 3:]; return a


def poli(*p): m = np.zeros((L, L), np.uint8); cv2.fillPoly(m, [np.array(p, np.int32)], 255, cv2.LINE_AA); return (m.astype(np.float32) / 255)[..., None]


def mapa(a, dx, dy): return cv2.remap(a, (X - dx).astype(np.float32), (Y - dy).astype(np.float32), cv2.INTER_CUBIC, borderValue=(0, 0, 0, 0)).clip(0, 1)


def afin(a, M): return cv2.warpAffine(a, np.float32(M), (L, L), flags=cv2.INTER_CUBIC, borderValue=(0, 0, 0, 0)).clip(0, 1)


def sobre(f, a): return a + f * (1 - a[..., 3:])


def gira(cx, cy, g, tx=0, ty=0, s=1): M = cv2.getRotationMatrix2D((cx, cy), g, s); M[:, 2] += (tx, ty); return M


def pie(p):  # p: fase de esa pierna. Devuelve avance (1 delante, -1 detrás) y cuánto se levanta
    if p < .6: return 1 - 2 * p / .6, 0.3 * float(ss(.42, .6, p))
    u = (p - .6) / .4; return -1 + 2 * float(ss(0, 1, u)), .3 * (1 - u) ** 2 + np.sin(np.pi * u) * .9


def monta(H):
    a, b = celda(H, 0), celda(H, 3)
    pierna = a * poli((706, 1165), (716, 1149), (745, 1144), (780, 1154), (797, 1172), (777, 1250), (769, 1290), (772, 1340), (784, 1400), (784, 1452), (686, 1452), (686, 1400), (690, 1345), (703, 1290), (707, 1270)); espejo = pierna[:, ::-1]; espejo = afin(espejo, [[1, 0, 737 - (L - 1 - 737)], [0, 1, 0]])
    falda = b * poli((628, 546), (615, 610), (601, 668), (571, 780), (557, 850), (520, 1045), (520, 1300), (920, 1300), (920, 1085), (904, 1040), (896, 950), (888, 850), (879, 700), (871, 655), (848, 600), (837, 546)); falda[1236:][(Y[1236:] > 1236 + 18)] = 0
    # los pies del dibujo b asoman bajo el dobladillo: fuera
    falda *= 1 - poli((654, 1240), (694, 1235), (784, 1240), (800, 1300), (640, 1300))
    arriba = a * np.maximum(poli((300, 0), (1100, 0), (1100, 547), (300, 547)), np.maximum(poli((300, 540), (601, 540), (596, 580), (572, 642), (520, 690), (490, 760), (480, 900), (300, 900)), poli((836, 540), (843, 577), (863, 617), (881, 660), (896, 670), (913, 702), (918, 750), (925, 788), (1100, 788), (1100, 540))))
    farol = a * poli((920, 786), (1100, 786), (1100, 1100), (922, 1100), (914, 975), (911, 950), (910, 850)); S = []
    for n in range(N):
        t = n / N; f = 2 * np.pi * t; cuerpo = np.cos(2 * f - .5) * 6; lado = np.sin(f - .3); o = np.zeros((L, L, 4), np.float32); P = []
        for q, im, s in ((t, pierna, 1), ((t + .5) % 1, espejo, -1)):
            d, l = pie(q); z = 1 - .065 * d; x = 722 + s * (29 + 9 * l) - 737; y = 1408 - 37 * d - 42 * l - 1445; luz = np.float32([1 - .3 * max(0, d) ** .7] * 3 + [1]); P.append((d - l * .2, afin(im * luz, gira(737, 1445, s * 3 * l, x, y, z)), s, d, l))
        for p in sorted(P, key=lambda p: p[0], reverse=True): o = sobre(o, p[1])
        v = np.clip((Y - 740) / 500, 0, 1.06); dx = v ** 1.5 * 24 * lado + (X - 722) / 135 * v ** 1.6 * 5 * abs(np.cos(f)); dy = np.zeros_like(X) + cuerpo * (1 - .5 * v)
        for _, _, s, d, l in P: dy -= v ** 2 * np.exp(-((X - 722 - s * 45) / 85) ** 2) * (max(0, -d) * 34 + 10 * l); dx += v ** 2 * np.exp(-((X - 722 - s * 75) / 80) ** 2) * s * max(0, -d) * 20
        pan = np.clip((Y - 660) / 400, 0, 1) ** 1.5 * (ss(640, 590, X) + ss(840, 890, X)); dx = dx + pan * 14 * np.sin(f - 1.1); o = sobre(o, mapa(falda, dx, dy))
        br = np.cos(f); izq = ss(300, 820, Y) * ss(640, 560, X); der = ss(300, 820, Y) * ss(820, 900, X)  # el brazo izquierdo va con la pierna derecha
        hx = 2.5 * lado; o = sobre(o, mapa(arriba, hx * ss(900, 100, Y) + izq * (42 + 34 * br) + der * 7 * br, cuerpo + izq * (-6 - 16 * br) + der * 7 * br)); hdx, hdy = hx * .1 + 7 * br, cuerpo + 7 * br
        o = sobre(o, afin(farol, gira(957, 772, 4.5 * np.sin(f - .9), hdx, hdy))); S.append(o)
    return S


if __name__ == '__main__':
    F = monta(Image.open(sys.argv[1])); h = Image.new('RGBA', (384 * 8, 768 * 2))
    for n, o in enumerate(F):
        c = cv2.resize(o[:, X0:X1], (384, 768), interpolation=cv2.INTER_AREA); A = c[..., 3:]; c = np.dstack([np.where(A > 0, c[..., :3] / np.maximum(A, 1e-4), 0), A]); h.paste(Image.fromarray((c.clip(0, 1) * 255).round().astype(np.uint8), 'RGBA'), (n % 8 * 384, n // 8 * 768))
    h.save(f'{R}/opening/ada.webp', quality=82, method=5, alpha_quality=90); print(h.size, os.path.getsize(f'{R}/opening/ada.webp'))
