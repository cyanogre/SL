#!/usr/bin/env python3
"""Capas para que los retratos hablen y parpadeen.

ChatGPT dibuja una segunda hoja 3×3 igual que la primera, con la boca hablando y los ojos cerrados (arte/referencias/lapiz/<id>-habla.webp).
Aquí no se dibuja nada: se alinea con la original, se recortan sólo la boca y los ojos y se guardan en retratos/<id>-h.webp (3×6: arriba bocas, abajo párpados).

Uso: python3 tools/bocas.py [ids] [--ver carpeta]     necesita opencv. Si una zona no se encuentra sola, se apunta a mano en ZONAS."""
import json, os, sys
import cv2
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lapiz
from lapiz import N, R
ZONAS = json.load(open(R + '/tools/bocas.json')) if os.path.exists(R + '/tools/bocas.json') else {}  # {id: {casilla: {"b": [x, y, rx, ry], "o": [[x, y, rx, ry], …]}}} en fracciones de casilla; null = sin capa


def gris(a): return cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_RGB2GRAY), (0, 0), 1.2).astype(np.float32) / 255


def alinea(a, b, masc, modo, M=None):  # M lleva puntos de a a puntos de b
    M = np.eye(2, 3, dtype=np.float32) if M is None else M.copy()
    try: return cv2.findTransformECC(gris(a), gris(b), M, modo, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 140, 1e-6), masc, 5)[1]
    except cv2.error: return M


def lleva(b, M, W): return cv2.warpAffine(b, M, (W, W), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)


def elipse(W, z, k=1.0): m = np.zeros((W, W), np.uint8); cv2.ellipse(m, (int(z[0] * W), int(z[1] * W)), (max(2, int(z[2] * W * k)), max(2, int(z[3] * W * k))), 0, 0, 360, 255, -1); return m


def zonas(d, al, W):  # manchas de cambio: las de arriba son ojos y la de abajo, boca
    m = ((cv2.GaussianBlur(d, (0, 0), W * .012) > .055) & (al > .9)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); n, _, st, ce = cv2.connectedComponentsWithStats(m)
    L = sorted(((st[i], ce[i], float(d[_ == i].sum())) for i in range(1, n) if st[i][4] > (W * .02) ** 2), key=lambda t: -t[2])[:8]
    return [dict(x=c[0] / W, y=c[1] / W, rx=s[2] / 2 / W, ry=s[3] / 2 / W, p=p) for s, c, p in L]


def parche(a, b, M0, z, al, W):  # una zona de b sobre a: realinea cerca, iguala el tono y difumina el borde
    cerca = elipse(W, z, 3.2); cerca[elipse(W, z, 1.15) > 0] = 0; M = alinea(a, b, cerca, cv2.MOTION_AFFINE, M0); q = lleva(b, M, W).astype(np.float32); f = a.astype(np.float32)
    aro = (elipse(W, z, 1.5) > 0) & (elipse(W, z, 1.05) == 0) & (al > .9); q += (np.median(f[aro], 0) - np.median(q[aro], 0)).clip(-14, 14) if aro.sum() > 40 else 0
    s = cv2.GaussianBlur(elipse(W, z, 1.12).astype(np.float32) / 255, (0, 0), W * .012); s = np.clip((s - .12) / .7, 0, 1) * al; dif = float(np.abs(q - f).mean(2)[aro].mean()) if aro.any() else 99; return np.dstack([q.clip(0, 255), s * 255]).astype(np.uint8), dif


def hace(k, ver=None):
    marcos = []; ref = f'{R}/arte/referencias/lapiz/{k}'; lapiz.hoja(ref + '.webp', marcos); A = Image.open(ref + '.webp').convert('RGB'); B = Image.open(ref + '-habla.webp').convert('RGB').resize(A.size, Image.LANCZOS)
    W = A.width // 3; out = Image.new('RGBA', (N * 3, N * 6)); nota = []; muestra = Image.new('RGB', (N * 6, N * 3), '#cdbf9f'); base = Image.open(f'{R}/retratos/{k}.webp').convert('RGBA')
    for c in range(9):
        j, i = divmod(c, 3); caja = (i * W, j * W, (i + 1) * W, (j + 1) * W); a, al = lapiz.alfa(A.crop(caja)); b = lapiz.alfa(B.crop(caja))[0]; al = al.astype(np.float32); todo = ((al > .5) * 255).astype(np.uint8)
        M = alinea(a, b, todo, cv2.MOTION_AFFINE, alinea(a, b, todo, cv2.MOTION_TRANSLATION)); q = lleva(b, M, W); d = np.abs(gris(q) - gris(a)); z = ZONAS.get(k, {}).get(str(c), {}); Z = zonas(d, al, W)
        ojos = z['o'] if 'o' in z else None; bo = z['b'] if 'b' in z else False
        if ojos is None: ojos = [[t['x'], t['y'], t['rx'], t['ry']] for t in Z if .16 < t['y'] < .40 and t['rx'] < .13][:2]
        if bo is False: Q = [t for t in Z if .34 < t['y'] < .66 and t['rx'] < .16 and all(t['y'] > o[1] + .06 for o in ojos)]; bo = [Q[0]['x'], Q[0]['y'], Q[0]['rx'], Q[0]['ry']] if Q else None
        dif = []; vis = np.asarray(base.crop((i * N, j * N, (i + 1) * N, (j + 1) * N)))
        for fila, L in ((0, [bo] if bo else []), (3, ojos)):
            capa = np.zeros((W, W, 4), np.uint8)
            for zz in L:
                pz, e = parche(a, b, M, zz, al, W); dif.append(round(e)); m = pz[..., 3] > capa[..., 3]; capa[m] = pz[m]
            t = lapiz.encaja(Image.fromarray(capa), *marcos[c][:4]); out.paste(t, (i * N, (j + fila) * N)); f = Image.new('RGBA', (N, N), '#cdbf9f'); f.alpha_composite(Image.fromarray(vis))
            f.alpha_composite(t); muestra.paste(f.convert('RGB'), ((i + (3 if fila else 0)) * N, j * N))
        nota.append(f"{c}:{'b' if bo else '-'}{len(ojos)}({','.join(map(str, dif))})")
        if ver and '--cajas' in sys.argv: print(k, c, [[round(t[x], 3) for x in ('x', 'y', 'rx', 'ry')] for t in Z])
    out.save(f'{R}/retratos/{k}-h.webp', quality=80, alpha_quality=80, method=6); print(k, ' '.join(nota), os.path.getsize(f'{R}/retratos/{k}-h.webp'))
    if ver: muestra.save(f'{ver}/{k}-ver.jpg', quality=90)


if __name__ == '__main__':
    arg = sys.argv[1:]; ver = arg[arg.index('--ver') + 1] if '--ver' in arg else None; ids = [x for x in arg if not x.startswith('--') and x != ver] or [f[:-11] for f in sorted(os.listdir(R + '/arte/referencias/lapiz')) if f.endswith('-habla.webp')]
    for k in ids: hace(k, ver)
