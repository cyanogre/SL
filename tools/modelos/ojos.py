"""Hoja de la cara: el ojo, la ceja y la boca de la propia lámina, y a partir de ellos los demás estados (parpadeo, miradas, risa…)."""
from modelo import *
from vestir import S
from scipy.ndimage import gaussian_filter1d as gf, label, binary_fill_holes
Q = 8; X0, X1, Y0, Y1 = -46, 46, -36, 22; CEL = 256  # aumento de trabajo, marco en px de lámina alrededor de (eje, ojo) y lado de celda
def hexa(c): return np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
def recorte(L, cx, cy, x0, x1, y0, y1): return np.asarray(Image.fromarray(L.a.astype('uint8')).crop((int(cx + x0), int(cy + y0), int(cx + x1), int(cy + y1))).resize(((x1 - x0) * Q, (y1 - y0) * Q), Image.LANCZOS)).astype(float)
def piel_de(L, cx, y0, y1, hw=30):  # color de piel más frecuente de la cara
    if getattr(L, 'piel', None) is not None: return L.piel.copy()  # fijado en la ficha (barbas, pieles oscuras)
    P = L.a[int(y0):int(y1), int(cx - hw):int(cx + hw)].reshape(-1, 3); P = P[(P[:, 0] > 200) & (P[:, 0] - P[:, 2] > 40)]; h = np.bincount((P[:, 0] // 6) * 10000 + (P[:, 1] // 6) * 100 + P[:, 2] // 6); b = h.argmax(); return P[(P[:, 0] // 6 == b // 10000) & (P[:, 1] // 6 == b // 100 % 100) & (P[:, 2] // 6 == b % 100)].mean(0)
def alfa(C, piel, a=13., b=30.): return np.clip((np.abs(C - piel).max(-1) - a) / b, 0, 1)
class Ojos:
    """xe: fin de las pestañas; corte: línea (x, y) entre ceja y párpado; abajo: última fila del ojo; ceja: (y superior, x exterior)."""
    def __init__(s, L, cx, ey, sep, xe, corte, abajo, ceja, piel, xi=6, fijo=False, fin=(-6, 3), a0=13.):
        C = s.C = recorte(L, cx, ey, 0, X1, Y0, Y1); h, w = C.shape[:2]; s.x = (np.arange(w) + .5) / Q; s.y = (np.arange(h) + .5) / Q + Y0; X, Y = np.meshgrid(s.x, s.y); A = alfa(C, piel, a0); ln = np.interp(s.x, [p[0] for p in corte], [p[1] for p in corte])[None]; suave = lambda d: np.clip(d * 1.2 + .5, 0, 1)
        A = np.where((X > xe - 4.5) & (Y > ln) & ((Y < fin[0]) | (Y > fin[1])), 0, A); s.ceja = A * (Y < ln) * suave(Y - ceja[0]) * suave(ceja[1] - X) * suave(X - xi + 2); E = A * (Y >= ln) * suave(abajo - Y) * suave(xe - X) * suave(X - xi); s.fijo = fijo; s.sep = sep; lb, n = label(s.ceja > .3); s.ceja = np.where(lb == np.bincount(lb.ravel())[1:].argmax() + 1, s.ceja, 0) if n else s.ceja; lb, n = label(E > .45); c = lb[int((2 - Y0) * Q), int(sep * Q)]; m = binary_fill_holes(lb == c) if c else E > .45; lum = C @ [.3, .59, .11]; neg = m & (lum < 66); neg &= np.roll(neg, -6, 0) & np.roll(neg, -3, 0); t0 = np.where(neg.any(0), neg.argmax(0), 0); i_ = np.nonzero(t0)[0]; m &= np.arange(h)[:, None] >= (np.interp(np.arange(w), i_, t0[i_]) if len(i_) and not fijo else 0) - 7; s.ojo = np.where(m | (np.roll(m, 2, 0) | np.roll(m, -2, 0) | np.roll(m, 2, 1) | np.roll(m, -2, 1)), np.maximum(E, m), 0); s.pliegue = np.where(s.ojo > 0, 0, E); lb, n = label(s.pliegue > .1); borde = {*np.unique(lb[:, int((xe - 1) * Q):]), *np.unique(lb[np.abs(Y - ln) < .6]), *np.unique(lb[int((abajo - 1.5 - Y0) * Q):])}; s.pliegue = np.where(np.isin(lb, list(borde)), 0, s.pliegue); s.m = m
        if fijo: return
        ok = m.any(0); s.ok = ok; ok &= np.arange(w) >= 0; t = np.where(ok, m.argmax(0), 0); b = np.where(ok, h - 1 - m[::-1].argmax(0), 0); run = np.zeros(w)
        for i in np.nonzero(ok)[0]: q = lum[t[i]:b[i] + 1, i]; j = np.nonzero(q < 118)[0]; j = j[0] if len(j) and j[0] < 14 else 0; k = np.nonzero(q[j:] > 105)[0]; run[i] = j + k[0] if len(k) else b[i] - t[i]
        r = lum[int((3 - Y0) * Q)]; i0 = i1 = int(sep * Q)
        while i0 > 0 and r[i0 - 1] < 185: i0 -= 1
        while i1 < w - 1 and r[i1 + 1] < 185: i1 += 1
        s.ir = (i0 - 3, i1 + 3); fuera = ok & ((np.arange(w) < i0 - 6) | (np.arange(w) > i1 + 6)); idx = np.nonzero(fuera)[0]; cap = np.interp(np.arange(w), idx, run[idx]) if len(idx) else run; th = np.where((np.arange(w) >= i0 - 6) & (np.arange(w) <= i1 + 6), np.minimum(run, np.maximum(cap, 2.2 * Q)), run); s.th = gf(th, 5); s.t, s.b = t.astype(float), b.astype(float)
        yy = np.arange(h)[:, None]; dentro = m & (yy > s.t + s.th - 2); s.dentro = dentro; cl = dentro & (lum > 205) & ((np.arange(w) < i0 - 4) | (np.arange(w) > i1 + 4)); s.blanco = np.median(C[cl], 0) if cl.any() else np.array([250, 244, 238.]); s.iris = dentro & (np.arange(w) >= i0 - 2) & (np.arange(w) <= i1 + 2)
        # curvas lisas de pestaña, borde inferior y grosor para dibujar los demás estados
        i_ = np.nonzero(ok)[0]; P = lambda v, g=5: np.polyval(np.polyfit(s.x[i_] - sep, v[i_], g), s.x.clip(s.x[i_[0]], s.x[i_[-1]]) - sep); s.T, s.Bm = P(t / Q + Y0), P(b / Q + Y0); g_ = np.clip(P(np.minimum(s.th / Q, 4.2), 3), 1.2, 4.2); s.G = np.minimum(g_, np.maximum(s.Bm - s.T, 1.)); s.u = (s.x - s.x[i_[0]]) / (s.x[i_[-1]] - s.x[i_[0]]); s.tinta = np.median(C[m & (lum < 60)], 0); s.pliegue = np.where(np.roll(s.pliegue, 0) * (Y < s.T - .8), s.pliegue, 0)
    def base(s, dx=0, esc=1.):  # ojo con el iris desplazado o encogido
        if not dx and esc == 1: return s.C
        C = s.C.copy(); h, w = C.shape[:2]; Y = s.y[:, None]; den = s.m & (Y > s.T + s.G * .8); sh = np.clip((Y - s.T - s.G) / 3.5, 0, 1)[..., None]; bl = s.blanco * (.84 + .16 * sh); zona = den & (np.arange(w) >= s.ir[0] - 3) & (np.arange(w) <= s.ir[1] + 3); C[zona] = bl[zona] if bl.shape == C.shape else np.broadcast_to(bl, C.shape)[zona]
        cx = (s.ir[0] + s.ir[1]) / 2; f = np.nonzero(s.iris.any(1))[0]; cy = (f[0] + f[-1]) / 2; yy, xx = np.mgrid[:h, :w]; rx = (s.ir[1] - s.ir[0]) / 2 * esc; ry = (f[-1] - f[0]) / 2 * esc + 6; e = ((xx - cx - dx * Q) / rx) ** 2 + ((yy - cy) / ry) ** 2; sx = np.round((xx - cx - dx * Q) / esc + cx).astype(int).clip(0, w - 1); sy = np.round((yy - cy) / esc + cy).astype(int).clip(0, h - 1); k = (e < 1) & den; C[k] = s.C[sy, sx][k]; return C
    def trazo(s, top, g): Y = s.y[:, None]; k = 2.2; c = np.clip(np.minimum(s.u * 14, (1 - s.u) * 9), 0, 1) ** .6; g = g * c; return np.clip((Y - top) * k + .5, 0, 1) * np.clip((top + g - Y) * k + .5, 0, 1) * ((s.u >= 0) & (s.u <= 1)) * np.clip(g, 0, 1)
    def estado(s, n, lado=1):
        """Medio rostro (ojo derecho de la imagen) en el estado n; lado −1: se usará reflejado."""
        out = np.zeros((*s.m.shape, 4)); k0 = lambda x: 0 * x; ink = np.broadcast_to(getattr(s, 'tinta', np.zeros(3)), s.C.shape); hh = getattr(s, 'Bm', 0) - getattr(s, 'T', 0)
        f = {1: lambda x: k0(x) + .8, 2: lambda x: k0(x) + .8, 3: lambda x: k0(x) - 1.6, 6: lambda x: k0(x) - 3, 7: lambda x: np.interp(x, [8, 32], [-3., 2.2])}.get(n, k0); a = s.mueve(s.ceja, f); out = sobre(out, s._c, a)
        if s.fijo or n == 0: return sobre(sobre(out, s.C, s.pliegue), s.C, s.ojo)
        a = s.mueve(s.pliegue, lambda x: k0(x) + {1: 1.2, 2: 2.5}.get(n, 0)); out = sobre(out, s._c, a)
        if n == 2: v = (s.u >= 0) & (s.u <= 1); fo = s.Bm[v].max(); al = min(hh[v].max(), 16); u = s.u.clip(0, 1); return sobre(out, ink, s.trazo(fo - 1.6 - al * (.30 * (1 - u) + .42 * u) * (2 * np.abs(u - .47)) ** 2.0, np.clip(s.G, 1.6, 3.4) * .85))
        if n == 3: return sobre(out, ink, s.trazo(s.T + 2.5 + .16 * hh.max(), np.minimum(s.G, 3.) * .9))
        C = s.base(*(((-3.8 if n == 4 else 3.8) * lado,) if n in (4, 5) else (0, .84) if n == 6 else ())); p = {1: .42, 7: .16}.get(n, 0)
        if not p: return sobre(out, C, s.ojo)
        top = s.T + p * np.maximum(hh - s.G, 0); out = sobre(out, C, s.ojo * np.clip((s.y[:, None] - top) * 2 + .5, 0, 1)); return sobre(out, ink, s.trazo(top, s.G))
    def mueve(s, a, f):  # desplaza una capa en vertical según x (px)
        h, w = a.shape; d = np.asarray(f(s.x)) * Q; yy, xx = np.mgrid[:h, :w]; sy = np.round(yy - d[None]).astype(int); ok = (sy >= 0) & (sy < h); sy = sy.clip(0, h - 1); s._c = s.C[sy, xx]; return np.where(ok, a[sy, xx], 0)
    def celda(s, n):
        d = s.estado(n, 1); i = s.estado(n, -1)[:, ::-1]; return np.concatenate([i, d], 1)
def sobre(o, C, a):
    a = a[..., None]; b = o[..., 3:] / 255; r = a + b * (1 - a); c = (C * a + o[..., :3] * b * (1 - a)) / np.maximum(r, 1e-6); return np.dstack([c, r[..., 0] * 255])
def reduce_(c, w, h):  # RGBA con color extendido bajo la transparencia
    a = c[..., 3] / 255; p = Image.fromarray(np.dstack([c[..., :3] * a[..., None], c[..., 3]]).clip(0, 255).astype('uint8'), 'RGBA'); p = np.asarray(p.resize((w, h), Image.BOX if w < c.shape[1] else Image.LANCZOS)).astype(float); al = p[..., 3]; rgb = p[..., :3] / np.maximum(al[..., None] / 255, 1e-3); return np.dstack([spread(rgb.clip(0, 255), al > 40, 60), al])
def hoja_cara(s, path):
    """Atlas 4×4 de 1024: ocho estados de ojos y ocho bocas. Marco de ojos: X0..X1 × Y0..Y1 px; bocas: 313 px de la hoja original."""
    o = s.o; L = s.L; A = np.zeros((4 * CEL, 4 * CEL, 4)); pl = hexa(s.col['piel']) if isinstance(s.col['piel'], str) else s.col['piel']; E = Ojos(L, s.cx, s.eye, o.get('sep', 21), piel=piel_de(L, s.cx, s.eye - 20, s.chin - 4), **o['ojos']); s.ojos_ = E
    for n in range(8): A[(n // 4) * CEL:(n // 4 + 1) * CEL, (n % 4) * CEL:(n % 4 + 1) * CEL] = reduce_(E.celda(n), CEL, CEL)
    f = np.asarray(Image.open(S + ('riku' if o.get('barba') else s.id) + '/face.png').convert('RGB')).astype(float); g = np.clip((f[..., 1] - np.maximum(f[..., 0], f[..., 2])) / 255, 0, 1); al = np.clip(1 - g * 1.3, 0, 1); m = al > .9; rgb = spread(f, m, 40); rgb[~m & (rgb[..., 1] > 250)] = 60; F_ = np.asarray(Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype('uint8')).resize((1024, 1024), Image.LANCZOS)); A[512:] = F_[512:]
    if o.get('barba'): A[512:512 + CEL, :CEL] = 0
    if o.get('boca_', True):  # la boca de reposo es la dibujada en la lámina
        x, y0, y1 = o.get('marco_boca', (17, -9, 11)); C = recorte(L, s.cx, s.boca, -x, x, y0, y1); a = alfa(C, piel_de(L, s.cx, s.eye - 20, s.chin - 4)); h, w = a.shape; X, Y = np.meshgrid(np.linspace(-1, 1, w), np.linspace(-1, 1, h)); a *= np.clip((1 - np.maximum(np.abs(X), np.abs(Y))) * 9, 0, 1); q = o.get('labios', .23); e = 1 / q * CEL / 313.5; W_, H_ = int(2 * x * e), int((y1 - y0) * e); c = reduce_(np.dstack([C, a * 255]), W_, H_); cx, cy = 156.5 * CEL / 313.5, 160 * CEL / 313.5; ix, iy = int(round(cx - W_ / 2)), int(round(cy + y0 * e)); Z = np.zeros((CEL, CEL, 4)); sy, sx = max(0, -iy), max(0, -ix); hh, ww = min(H_ - sy, CEL - max(iy, 0)), min(W_ - sx, CEL - max(ix, 0)); Z[max(iy, 0):max(iy, 0) + hh, max(ix, 0):max(ix, 0) + ww] = c[sy:sy + hh, sx:sx + ww]; A[512:512 + CEL, :CEL] = Z
    Image.fromarray(A.clip(0, 255).astype('uint8'), 'RGBA').save(path)
