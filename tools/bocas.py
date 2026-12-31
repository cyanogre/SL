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


def zonas(d, al, W):  # manchas de cambio, con tres umbrales: un ojo ya medio cerrado cambia muy poco
    L = []; g = cv2.GaussianBlur(d, (0, 0), W * .012)
    for u in (.055, .038, .026, .018):
        m = ((g > u) & (al > .9)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); n, q, st, ce = cv2.connectedComponentsWithStats(m)
        for i in range(1, n):
            if st[i][4] > (W * .018) ** 2: L.append(dict(x=ce[i][0] / W, y=ce[i][1] / W, rx=st[i][2] / 2 / W, ry=st[i][3] / 2 / W, p=float(d[q == i].sum()), u=u))
    return sorted(L, key=lambda t: -t['p'])[:40]


def cara(L):  # la boca y los dos ojos son el trío de manchas que mejor cuadra con las proporciones de una cara girada a la derecha
    O = [t for t in L if .14 < t['y'] < .44 and .3 < t['x'] < .82 and t['rx'] < .1 and t['ry'] < .075]; B = [t for t in L if .33 < t['y'] < .68 and .4 < t['x'] < .84 and t['rx'] < .16 and t['ry'] < .13]; mejor = None; e = lambda v, m, s: ((v - m) / s) ** 2
    for i in O:
        for j in O:
            dx = j['x'] - i['x']
            if not .07 < dx < .25 or abs(j['y'] - i['y']) > .08: continue
            mx, my = (i['x'] + j['x']) / 2, (i['y'] + j['y']) / 2
            for b in B:
                dy = b['y'] - my
                if not .09 < dy < .3 or b['y'] - b['ry'] < max(i['y'], j['y']) + .02: continue
                q = sum(np.log(t['p']) for t in (i, j)) + 1.3 * np.log(b['p']) - .5 * (e(dx, .14, .03) + e(j['y'] - i['y'], -.01, .025) + e(dy, .18, .035) + e(b['x'] - mx, .03, .04))
                if mejor is None or q > mejor[0]: mejor = (q, b, i, j)
    return mejor and [[t['x'], t['y'], max(t['rx'], rx), max(t['ry'], ry)] for t, rx, ry in zip(mejor[1:], (.05, .042, .035), (.034, .022, .022))]


def parche(a, b, M0, z, al, W, bl):  # una zona de b sobre a: realinea cerca, iguala el tono y difumina el borde
    cerca = elipse(W, z, 3.2); cerca[elipse(W, z, 1.15) > 0] = 0; M = alinea(a, b, cerca, cv2.MOTION_AFFINE, M0); q = lleva(b, M, W).astype(np.float32); f = a.astype(np.float32)
    aro = (elipse(W, z, 1.5) > 0) & (elipse(W, z, 1.05) == 0) & (al > .9); q += (np.median(f[aro], 0) - np.median(q[aro], 0)).clip(-14, 14) if aro.sum() > 40 else 0
    s = cv2.GaussianBlur(elipse(W, z, 1.12).astype(np.float32) / 255, (0, 0), W * .012); s = np.clip((s - .12) / .7, 0, 1) * al * np.clip(lleva(bl, M, W), 0, 1); dif = float(np.abs(q - f).mean(2)[aro].mean()) if aro.any() else 99; return np.dstack([q.clip(0, 255), s * 255]).astype(np.uint8), dif


def hace(k, ver=None):
    marcos = []; ref = f'{R}/arte/referencias/lapiz/{k}'; lapiz.hoja(ref + '.webp', marcos); A = Image.open(ref + '.webp').convert('RGB'); B = Image.open(ref + '-habla.webp').convert('RGB').resize(A.size, Image.LANCZOS)
    W = A.width // 3; out = Image.new('RGBA', (N * 3, N * 6)); nota = []; muestra = Image.new('RGB', (N * 6, N * 3), '#cdbf9f'); base = Image.open(f'{R}/retratos/{k}.webp').convert('RGBA')
    for c in range(9):
        j, i = divmod(c, 3); caja = (i * W, j * W, (i + 1) * W, (j + 1) * W); a, al = lapiz.alfa(A.crop(caja)); b, bl = lapiz.alfa(B.crop(caja)); bl = cv2.GaussianBlur(cv2.erode((bl > .96).astype(np.float32), np.ones((5, 5), np.uint8)), (0, 0), 1.2); al = al.astype(np.float32); todo = ((al > .5) * 255).astype(np.uint8)
        M = alinea(a, b, todo, cv2.MOTION_AFFINE, alinea(a, b, todo, cv2.MOTION_TRANSLATION)); q = lleva(b, M, W); d = np.abs(gris(q) - gris(a)); z = ZONAS.get(k, {}).get(str(c), {}); Z = zonas(d, al, W)
        ojos = z['o'] if 'o' in z else None; bo = z['b'] if 'b' in z else False
        if ojos is None or bo is False:
            t = cara(Z)
            if bo is False: bo = t and t[0]
            if ojos is None: ojos = t[1:] if t else []
        dif = []; vis = np.asarray(base.crop((i * N, j * N, (i + 1) * N, (j + 1) * N)))
        for fila, L in ((0, [bo] if bo else []), (3, ojos)):
            capa = np.zeros((W, W, 4), np.uint8)
            for zz in L:
                pz, e = parche(a, b, M, zz, al, W, bl); dif.append(round(e)); m = pz[..., 3] > capa[..., 3]; capa[m] = pz[m]
            t = lapiz.encaja(Image.fromarray(capa), *marcos[c][:4]); out.paste(t, (i * N, (j + fila) * N)); f = Image.new('RGBA', (N, N), '#cdbf9f'); f.alpha_composite(Image.fromarray(vis))
            f.alpha_composite(t); muestra.paste(f.convert('RGB'), ((i + (3 if fila else 0)) * N, j * N))
        nota.append(f"{c}:{'b' if bo else '-'}{len(ojos)}({','.join(map(str, dif))})")
        if ver and '--cajas' in sys.argv: print(k, c, 'elegidas', [[round(v, 3) for v in t] for t in ([bo] if bo else []) + ojos])
    out.save(f'{R}/retratos/{k}-h.webp', quality=80, alpha_quality=80, method=6); print(k, ' '.join(nota), os.path.getsize(f'{R}/retratos/{k}-h.webp'))
    if ver: muestra.save(f'{ver}/{k}-ver.jpg', quality=90)


if __name__ == '__main__':
    arg = sys.argv[1:]; ver = arg[arg.index('--ver') + 1] if '--ver' in arg else None; ids = [x for x in arg if not x.startswith('--') and x != ver] or [f[:-11] for f in sorted(os.listdir(R + '/arte/referencias/lapiz')) if f.endswith('-habla.webp')]
    for k in ids: hace(k, ver)
