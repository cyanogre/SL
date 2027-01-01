"""Público del Medianoche: personas propias montadas con piezas (cráneo, pelo, ropa) de orígenes distintos, deformadas y con otros colores.

Parte de las texturas de publico.py. python mezcla.py <carpeta con esas texturas> [ids…] → gente/<id>.js y gente/<id>.png"""
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from moldea import lee, guarda, normales, paso
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../gente/')
# de: cráneo; pelo: de quién y color; ropa: de quién, y cambios de color; cara: [ancho, mandíbula, alto, nariz, papada]; vol: volumen del pelo; gordo: tronco, brazos
QUIEN = {
    'pilar': dict(de='nell', pelo='lena', tinte=(176, 170, 172), ropa='lena', tela=[(150, 200, (150, 88, 34), .12, 1, 1)], piel=(156, 88, 53), cara=(.93, -.1, .97, -.3, .012), vol=(1.04, .97, .98), gordo=.24, brazo=.25),
    'noemi': dict(de='iris', pelo='rox', tinte=(44, 34, 38), ropa='iris', piel=(193, 137, 97), cara=(1.05, .06, .97, .2, 0), vol=(.98, 1, 1), gordo=.05, brazo=0),
    'celia': dict(de='clara', pelo='vera', tinte=(74, 44, 30), ropa='clara', piel=(196, 132, 88), cara=(.96, -.12, 1.03, -.12, 0), vol=(1.05, 1.02, 1.05), gordo=-.05, brazo=0, borra=1),
    'mateo': dict(de='dorian', pelo='benny', tinte=(52, 48, 48), ropa='benny', tela=[(8, 26, (58, 84, 112), .72, 1, 1), (5, 40, (78, 84, 58), .12, .72, .58)], piel=(110, 80, 59), cara=(1.1, .1, .96, .45, .004), vol=(1, .97, 1), gordo=.1, brazo=.08),
    'aldo': dict(de='lasalle', pelo='leo', tinte=(214, 208, 200), ropa='lasalle', piel=(203, 133, 73), cara=(1.1, .2, .95, .5, .02), vol=(1, .95, 1), gordo=.3, brazo=.16),
    'hugo': dict(de='gus', pelo='dorian', tinte=(158, 78, 30), ropa='bell', tela=[(200, 270, (186, 140, 40), .12, 1, 1)], piel=(229, 148, 120), cara=(1.06, .14, 1, .3, 0), vol=(1.02, 1, 1.03), gordo=.06, brazo=.05),
    'tom': dict(de='leo', pelo='benny', tinte=(196, 154, 92), ropa='leo', piel=(238, 184, 140), cara=(1.07, .1, .97, .25, 0), vol=(1.04, 1.03, 1.02), gordo=.1, brazo=.05),
}
PROPIA = {'noemi', 'celia', 'aldo', 'tom'}  # la ropa sale de su propia textura
def piezas(C, suelda=True):
    if suelda: _, w = np.unique(np.round(C['P'] * 4000).astype(int), axis=0, return_inverse=True); w = w.ravel()
    else: w = np.arange(len(C['P']))
    p = list(range(w.max() + 1))
    def f(a):
        while p[a] != a: p[a] = p[p[a]]; a = p[a]
        return a
    for a, b, c in w[C['I'].astype(int)].reshape(-1, 3): p[f(a)] = f(b); p[f(b)] = f(c)
    return np.array([f(a) for a in w])
def saca(C, sel):
    T = C['I'].astype(int).reshape(-1, 3); T = T[sel[T].all(1)]; u, i = np.unique(T, return_inverse=True); return {k: C[k][u].astype(float) for k in ('P', 'N', 'U', 'si', 'sw')} | {'I': i.ravel()}
def reparte(m):
    """Clasifica las piezas de un modelo: cráneo, orejas, pelo, gafas o pendientes, piel del cuerpo y ropa."""
    C = m['cuerpo']; k = piezas(C); hy = m['J'][5][1]; o = {}; c = [(q, k == q) for q in np.unique(k) if (k == q).sum() >= 3]; cab = [(q, s) for q, s in c if C['P'][s][:, 1].min() > hy - .03]
    cr = max((x for x in cab if C['P'][x[1]][:, 2].max() > .09 and C['P'][x[1]][:, 1].max() - C['P'][x[1]][:, 1].min() > .15 and np.ptp(C['P'][x[1]][:, 0]) < .175), key=lambda x: x[1].sum(), default=None)
    for q, s in c:
        P = C['P'][s]; a, b = P.min(0), P.max(0); W = np.ptp(P, axis=0)
        if cr and q == cr[0]: t = 'craneo'
        elif a[1] > hy - .02 and b[1] < hy + .11 and W[0] < .03 and a[2] < -.01 and W[1] > .03 and W[2] < .05: t = 'oreja'
        elif s.sum() > 1500 and b[1] > hy + .2: t = 'pelo'
        elif W[0] > .3 and a[1] > hy - .2 and W[1] < .25: t = 'piel'
        elif a[1] > hy + .03 or (a[1] > hy - .03 and b[1] < hy + .06 and W[0] < .05): t = 'resto'
        elif b[1] > hy + .07: t = 'resto'
        elif W[0] < .1 and W[1] > .25: t = 'resto'  # una trenza
        else: t = 'ropa'
        o.setdefault(t, np.zeros(len(k), bool)); o[t] |= s
    return o
def tono(a, z, n=None):  # mismo dibujo, otro color
    l = a.mean(-1, keepdims=True); n = n or np.median(l); r = l / max(n, 1); return np.clip(np.array(z) * np.where(r > 1, 1 + (r - 1) * .55, r), 0, 250)
def matiz(a):
    m, n = a.max(-1), a.min(-1); d = np.maximum(m - n, 1e-6); r, g, b = a[..., 0], a[..., 1], a[..., 2]; h = np.where(m == r, ((g - b) / d) % 6, np.where(m == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(m, 1)
def haz(id, T):
    q = QUIEN[id]; L = lambda b: lee(open(T + f'/{b}0.js' if os.path.exists(T + f'/{b}0.js') else G + b + '.js').read()); H, R, K = L(q['de']), L(q['ropa']), L(q['pelo']); im = lambda f: np.asarray(Image.open(f).convert('RGB').resize((1024, 1024))).astype(float).copy()
    th = im(f'{T}/{id}.png'); tb = th.copy() if id in PROPIA else im(G + q['ropa'] + '.png'); tk = im(G + q['pelo'] + '.png'); rh, rb, rk = reparte(H), reparte(R), reparte(K)
    cab = saca(H['cuerpo'], rh['craneo'] | rh['oreja']); pelo = saca(K['cuerpo'], rk['pelo']); piel = saca(R['cuerpo'], rb['piel']); ropa = saca(R['cuerpo'], rb['ropa'])
    # las manos van cosidas a la manga: se separan para darles la piel de su dueño
    C = R['cuerpo']; W = np.zeros(len(C['P'])); [np.add.at(W, np.arange(len(W)), C['sw'][:, i] / 255 * np.isin(C['si'][:, i], [9, 10, 14, 15, *range(28, 64)])) for i in range(4)]; u = (C['U'] / 65535 * 1023).astype(int); col = tb[u[:, 1], u[:, 0]]; bp = np.median(col[rb['piel']], 0); mano = (W > .35) & (np.abs(col - bp).sum(1) < 110) & rb['ropa']; T_ = C['I'].astype(int).reshape(-1, 3); m_ = mano[T_].sum(1) >= 2
    def saca_t(tr): u, i = np.unique(T_[tr], return_inverse=True); return {k: C[k][u].astype(float) for k in ('P', 'N', 'U', 'si', 'sw')} | {'I': i.ravel()}
    ropa, piel = saca_t(rb['ropa'][T_].all(1) & ~m_), saca_t(rb['piel'][T_].all(1) | m_)
    def zona(C):
        z = Image.new('L', (1024, 1024)); d = ImageDraw.Draw(z)
        for t in C['I'].reshape(-1, 3): d.polygon([tuple(C['U'][v] / 65535 * 1024) for v in t], fill=255, outline=255)
        return np.asarray(z.filter(ImageFilter.MaxFilter(5))) > 0
    zp = zona(piel); tp = tb.copy(); tp[zp] = tono(tb[zp], q['piel']) if id not in PROPIA else tb[zp]
    if id not in PROPIA:  # telas de otro color
        h, s = matiz(tb); tb2 = tb.copy()
        for h0, h1, col, s0, s1, l1 in q.get('tela', []): w = (h >= h0) & (h <= h1) & (s > s0) & (s <= s1) & (tb.mean(2) / 255 < l1); tb2[w] = tono(tb[w], col)
        tb = tb2
    if q.get('borra'):  # el broche del hotel no es suyo
        P = ropa['P']; w = (P[:, 2] > .02) & (np.abs(P[:, 1] - 1.225) < .065) & (P[:, 0] > .055) & (P[:, 0] < .135); I = ropa['I'].reshape(-1, 3); z = zona(dict(U=ropa['U'], I=I[w[I].all(1)])); h, s = matiz(tb); rojo = z & ((h < 14) | (h > 346)) & (s > .5) & (tb[..., 0] > 80); md = np.median(tb[rojo], 0); tb[z & ~rojo] = md; g = np.asarray(Image.fromarray(tb.astype('u1')).filter(ImageFilter.GaussianBlur(3))); tb[z] = g[z]
    # los rasgos van en calcomanías: lo que quede pintado en la piel alrededor de los ojos (gafas, sombras) sobra
    if id in ('noemi', 'hugo', 'aldo', 'celia'):
        U = cab['U'] / 65535 * 1024; P = cab['P'] - [0, H['J'][5][1], 0]; w = (P[:, 2] > .035) & (P[:, 1] > .035) & (P[:, 1] < .112) & (np.abs(P[:, 0]) < .066); I = cab['I'].reshape(-1, 3); z = zona(dict(U=cab['U'], I=I[w[I].all(1)])); c = tb if 0 else th; pi = np.array(q['piel'], float); lim = np.abs(c - pi).sum(2) < 60; pi = np.median(c[z & lim], 0) if (z & lim).any() else pi; m = np.asarray(Image.fromarray(z.astype('u1') * 255).filter(ImageFilter.GaussianBlur(4))).astype(float)[..., None] / 255 * z[..., None]; th = th * (1 - m) + pi * m
    if id == 'aldo': z = zona(cab); h, s = matiz(th); w = z & (s < .2) & (th.mean(2) > 60) & (th.mean(2) < 200); th[w] = tono(th[w], (206, 200, 192))
    zk = zona(pelo); tk[zk] = tono(tk[zk], q['tinte'])
    # --- encajar: el pelo sobre su cráneo y la cabeza sobre su cuello
    def caja(C): P = C['P']; return P.min(0), P.max(0)
    a0, a1 = caja(saca(K['cuerpo'], rk['craneo'])); b0, b1 = caja(saca(H['cuerpo'], rh['craneo'])); J = R['J'].copy(); dy = J[5] - H['J'][5]; esc = np.array([(b1[0] - b0[0]) / (a1[0] - a0[0]), 1, 1]); ca, cb = (a0 + a1) / 2, (b0 + b1) / 2; ca[1:] = [a1[1], (a0[2] + a1[2]) / 2]; cb[1:] = [b1[1], (b0[2] + b1[2]) / 2]
    aj = lambda P: (P - ca) * esc * q['vol'] + cb; pelo['P'] = aj(pelo['P']); J[26:28] = aj(K['J'][26:28]) + dy
    an, ma, al, na, pa = q['cara']; hy = H['J'][5][1]
    def cara(P, pelo=0):
        P = P.copy(); x, y, z = P[:, 0].copy(), P[:, 1].copy() - hy, P[:, 2].copy(); f = paso(-.08, .02, z); e = np.exp(-((y - .012) / .045) ** 2); P[:, 0] = x * (an + (0 if pelo else ma * e * f)); P[:, 1] = hy + y * al
        g = np.exp(-((x / .022) ** 2 + ((y - .062) / .024) ** 2)) * paso(.065, .095, z) * (not pelo); P[:, 0] += x * na * .6 * g; P[:, 2] += .02 * na * g; k = np.exp(-((y + .01) / .022) ** 2) * paso(-.03, .03, z) * (not pelo); P[:, 1] -= pa * k; P[:, 0] += x * pa * 6 * k; return P + dy
    antes = np.concatenate([cab['P'], pelo['P'] + 0]); 
    def mueve(C, f): n0 = normales(C['P'], C['I'], None); C['P'] = f(C['P']); N = C['N'] / 127 + (normales(C['P'], C['I'], None) - n0) * .8; C['N'] = np.round(N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6) * 127)
    mueve(cab, cara); mueve(pelo, lambda P: cara(P, 1))
    for C in (ropa, piel):
        W = np.zeros((len(C['P']), 64)); [np.add.at(W, (np.arange(len(W)), C['si'][:, i].astype(int)), C['sw'][:, i] / 255) for i in range(4)]
        def cuerpo(P):
            Q = P.copy(); x, y, z = P.T; hu = [0, 1, 2, 3, 16, 17, 20, 21]; t = W[:, hu].sum(1) * (1 - paso(J[4][1] - .22, J[4][1] - .06, y)) * paso(.15, .5, y); b = np.exp(-((y - J[1][1] - .04) / .2) ** 2) * paso(-.02, .06, z); Q[:, 0] += x * q['gordo'] * t; Q[:, 2] += (z + .01) * q['gordo'] * t * (1 + .7 * b)
            for a in (7, 12):
                for i in (a, a + 1): A, B = J[i], J[i + 1]; u = ((P - A) @ (B - A) / ((B - A) @ (B - A))).clip(0, 1); Q += (P - A - u[:, None] * (B - A)) * (q['brazo'] * W[:, i] * (1 - paso(.7, 1, u) * (i > a)))[:, None]
            cu = paso(J[4][1] - .03, J[4][1] + .02, y) * (C is piel); r = np.clip(np.hypot(x, z - J[4][2]), 1e-6, 1); ex = max(0, q['gordo']) * .5; Q[:, 0] += x * ex * cu; Q[:, 2] += (z - J[4][2]) * ex * cu; return Q
        mueve(C, cuerpo)
    # --- un solo atlas: el cuerpo donde estaba y, debajo, los recortes de cabeza y pelo
    trozos = []
    for C, t in ((piel, tp), (cab, th), (pelo, tk)):
        k = piezas(C, False)
        for i in np.unique(k): s = k == i; u = C['U'][s] / 65535 * 1024; a, b = np.floor(u.min(0)).astype(int) - 3, np.ceil(u.max(0)).astype(int) + 3; trozos.append((C, s, t, a.clip(0), b.clip(0, 1024)))
    trozos.sort(key=lambda t: -(t[4][1] - t[3][1])); x = y = fila = 0; lug = []
    for C, s, t, a, b in trozos:
        w, h = b - a
        if x + w > 1024: x = 0; y += fila; fila = 0
        lug.append((x, y)); x += w; fila = max(fila, h)
    alto = 1024 + (y + fila + 3) // 4 * 4; A = np.zeros((alto, 1024, 3)); A[:1024] = tb; NU = {id_(C): C['U'].copy() for C in (cab, pelo, piel)}
    for (C, s, t, a, b), (x, y) in zip(trozos, lug): A[1024 + y:1024 + y + b[1] - a[1], x:x + b[0] - a[0]] = t[a[1]:b[1], a[0]:b[0]]; NU[id_(C)][s] = (C['U'][s] / 65535 * 1024 - a + [x, 1024 + y]) / [1024, alto] * 65535
    cab['U'], pelo['U'], piel['U'] = NU[id_(cab)], NU[id_(pelo)], NU[id_(piel)]; ropa['U'] = ropa['U'] * [1, 1024 / alto]
    Image.fromarray(A.clip(0, 255).astype('u1')).quantize(256, dither=0).save(G + id + '.png', optimize=True)
    n = 0; todo = []; I = []
    for C in (ropa, piel, cab, pelo): todo.append(C); I.append(C['I'] + n); n += len(C['P'])
    M = {k: np.concatenate([C[k] for C in todo]) for k in ('P', 'N', 'U', 'si', 'sw')}; M['U'] = np.round(M['U']); M['I'] = np.concatenate(I); o, b = H['ojos'], H['boca']; o['P'], b['P'] = cara(o['P']), cara(b['P'])
    guarda(dict(n=[n, len(M['I']), len(M['I']), len(o['P']), len(o['I']), len(b['P']), len(b['I'])], J=J, cuerpo=M, ojos=o, boca=b), G + id + '.js'); print(id, n, len(M['I']) // 3, alto, {k: int(v.sum()) for k, v in rh.items()}, {k: int(v.sum()) for k, v in rk.items()}, {k: int(v.sum()) for k, v in rb.items()})
id_ = id
if __name__ == '__main__':
    for i in sys.argv[2:] or QUIEN: haz(i, sys.argv[1])
