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
QUIEN |= {
    'eddie': dict(de='dorian', pelo='leo', tinte=(44, 34, 30), ropa='benny', piel=(222, 168, 128), cara=(1, 0, 1.05, .1, 0), vol=(1, .95, 1), gordo=-.06, brazo=-.03, talle=(.17, .012), cuello=.018, mini=(1.055, 1), pinta='eddie', rasgos=('leo', (40, 30, 26), (222, 168, 128))),
    'sereno': dict(de='dorian', pelo='bell', tinte=(50, 46, 46), ropa='bell', tela=[(200, 270, (30, 32, 46), .08, 1, 1), (18, 60, (196, 138, 46), .04, .5, 1)], gorra=[(200, 270, (40, 42, 58), .08, 1, 1), (18, 60, (44, 40, 44), .2, 1, 1)], piel=(150, 104, 74), cara=(1.08, .1, 1.03, .35, 0), vol=(.97, .98, .95), gordo=-.06, brazo=-.02, pinta='sereno', rasgos=('dorian', (60, 52, 48), (150, 104, 74))),
    'maud': dict(de='clara', pelo='odile', tinte=(58, 44, 38), ropa='gus', tela=[(30, 60, (48, 62, 96), .3, 1, 1)], piel=(238, 190, 160), cara=(1.02, -.06, .93, -.35, 0), vol=(1.02, .97, 1), gordo=-.02, brazo=.02, mini=(.93, 1.24), pinta='maud', rasgos=('clara', (58, 44, 38), (238, 190, 160))),
    'toby': dict(de='clara', pelo='benny', tinte=(196, 84, 30), ropa='leo', tela=[(0, 46, (222, 176, 52), .2, 1, 1)], piel=(240, 190, 152), cara=(1.05, .06, .91, -.1, .003), vol=(1.07, 1.02, 1.05), gordo=-.04, brazo=-.02, oreja=1.3, mini=(.92, 1.28), pinta='toby', rasgos=('clara', (150, 70, 30), (240, 190, 152))),
}
QUIEN |= {  # los recuerdos de la nana: Ada, y Leo a los tres, a los siete (en verano y con el abrigo de irse) y a los diecinueve
    'ada': dict(de='clara', pelo='vera', tinte=(70, 42, 30), ropa='lena', piel=(240, 194, 164), cara=(.98, -.1, 1.02, -.14, 0), vol=(1.03, 1, 1.02), gordo=-.05, brazo=-.03, pinta='ada', rasgos=('clara', (62, 38, 28), (240, 194, 164))),
    'leo3': dict(de='clara', pelo='leo', tinte=(66, 42, 32), ropa='sunny', piel=(244, 198, 168), cara=(1.1, .1, .84, -.5, .006), vol=(.97, .96, .97), ojazos=1.2, gordo=.06, brazo=.1, talle=(-.09, -.012), mini=(.74, 1.62), pinta='leo3', rasgos=('clara', (62, 38, 28), (244, 198, 168))),
    'leo7': dict(de='clara', pelo='leo', tinte=(66, 42, 32), ropa='sunny', piel=(238, 186, 150), cara=(1.05, .06, .9, -.3, .003), vol=(.97, .97, .97), ojazos=1.12, gordo=-.06, brazo=-.03, talle=(-.07, -.008), mini=(.88, 1.34), pinta='leo7', rasgos=('clara', (62, 38, 28), (238, 186, 150))),
    'leo7ab': dict(de='clara', pelo='leo', tinte=(66, 42, 32), ropa='gus', tela=[(30, 60, (132, 92, 58), .3, 1, 1)], piel=(238, 186, 150), cara=(1.05, .06, .9, -.3, .003), vol=(.97, .97, .97), ojazos=1.12, gordo=-.04, brazo=0, mini=(.88, 1.34), pinta='leo7ab', rasgos=('clara', (62, 38, 28), (238, 186, 150))),
    'leo19': dict(de='leo', pelo='leo', tinte=(66, 42, 32), ropa='leo', piel=(238, 190, 156), cara=(.97, -.04, 1, -.1, 0), vol=(1.02, 1.02, 1.02), gordo=-.07, brazo=-.04, pinta='leo19', rasgos=('leo', (62, 38, 28), (238, 190, 156))),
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
    th = im(f'{T}/{id}.png') if os.path.exists(f'{T}/{id}.png') else im(G + q['de'] + '.png'); tb = th.copy() if id in PROPIA else im(G + q['ropa'] + '.png'); tk = im(G + q['pelo'] + '.png'); rh, rb, rk = reparte(H), reparte(R), reparte(K)
    cab = saca(H['cuerpo'], rh['craneo'] | rh['oreja']); pelo = saca(K['cuerpo'], rk['pelo']); piel = saca(R['cuerpo'], rb['piel']); ropa = saca(R['cuerpo'], rb['ropa']); gorra = None
    if q.get('oreja'):
        for sx in (-1, 1): s = np.sign(cab['P'][:, 0]) == sx; o_ = saca(H['cuerpo'], rh['oreja'])['P']; o_ = o_[np.sign(o_[:, 0]) == sx]; c = o_.mean(0) * [.8, 1, 1] + [0, 0, .012]; w = s & np.array([tuple(v) in set(map(tuple, o_)) for v in cab['P']]); cab['P'][w] = (cab['P'][w] - c) * q['oreja'] + c
    if q.get('gorra'): C = K['cuerpo']; k = piezas(C); s = np.array([rk['resto'][i] for i in range(len(k))]); b = [x for x in np.unique(k[s]) if C['P'][k == x][:, 1].max() > K['J'][5][1] + .2][0]; gorra = saca(C, k == b)
    # las manos van cosidas a la manga: se separan para darles la piel de su dueño
    C = R['cuerpo']; W = np.zeros(len(C['P'])); [np.add.at(W, np.arange(len(W)), C['sw'][:, i] / 255 * np.isin(C['si'][:, i], [9, 10, 14, 15, *range(28, 64)])) for i in range(4)]; u = (C['U'] / 65535 * 1023).astype(int); col = tb[u[:, 1], u[:, 0]]; bp = np.median(col[rb['piel']], 0); mano = (W > .35) & (np.abs(col - bp).sum(1) < 110) & rb['ropa']; T_ = C['I'].astype(int).reshape(-1, 3); m_ = mano[T_].sum(1) >= 2
    def saca_t(tr): u, i = np.unique(T_[tr], return_inverse=True); return {k: C[k][u].astype(float) for k in ('P', 'N', 'U', 'si', 'sw')} | {'I': i.ravel()}
    ropa, piel = saca_t(rb['ropa'][T_].all(1) & ~m_), saca_t(rb['piel'][T_].all(1) | m_)
    def zona(C):
        z = Image.new('L', (1024, 1024)); d = ImageDraw.Draw(z)
        for t in C['I'].reshape(-1, 3): d.polygon([tuple(C['U'][v] / 65535 * 1024) for v in t], fill=255, outline=255)
        return np.asarray(z.filter(ImageFilter.MaxFilter(5))) > 0
    if not os.path.exists(f'{T}/{id}.png'): z = zona(cab); h, s = matiz(th); w = z & (h > 8) & (h < 40) & (s > .2) & (th.mean(2) > 90); th[w] = tono(th[w], q['piel'], np.median(th[w].mean(-1)))
    zp = zona(piel); tp = tb.copy(); tp[zp] = tono(tb[zp], q['piel']) if id not in PROPIA else tb[zp]
    if id not in PROPIA:  # telas de otro color
        h, s = matiz(tb); tb2 = tb.copy()
        for h0, h1, col, s0, s1, l1 in q.get('tela', []): w = (h >= h0) & (h <= h1) & (s > s0) & (s <= s1) & (tb.mean(2) / 255 < l1); tb2[w] = tono(tb[w], col)
        tb = tb2
    if gorra is not None:
        tg = tk.copy(); h, s = matiz(tg); t2 = tg.copy()
        for h0, h1, col, s0, s1, l1 in q['gorra']: w = (h >= h0) & (h <= h1) & (s > s0) & (s <= s1); t2[w] = tono(tg[w], col)
        tg = t2
    import nuevos
    hy_, al_ = H['J'][5][1], q['cara'][2]; nuevos.CRANEO = saca(H['cuerpo'], rh['craneo'])['P'] * [1, al_, 1] + [0, hy_ * (1 - al_), 0]
    if q.get('pinta'): getattr(nuevos, q['pinta'])(tb, th, zona, ropa, cab, H['J'][5][1])
    if q.get('borra'):  # el broche del hotel no es suyo
        P = ropa['P']; w = (P[:, 2] > .02) & (np.abs(P[:, 1] - 1.225) < .065) & (P[:, 0] > .055) & (P[:, 0] < .135); I = ropa['I'].reshape(-1, 3); z = zona(dict(U=ropa['U'], I=I[w[I].all(1)])); h, s = matiz(tb); rojo = z & ((h < 14) | (h > 346)) & (s > .5) & (tb[..., 0] > 80); md = np.median(tb[rojo], 0); tb[z & ~rojo] = md; g = np.asarray(Image.fromarray(tb.astype('u1')).filter(ImageFilter.GaussianBlur(3))); tb[z] = g[z]
    # los rasgos van en calcomanías: lo que quede pintado en la piel alrededor de los ojos (gafas, sombras) sobra
    if id in ('noemi', 'hugo', 'aldo', 'celia'):
        U = cab['U'] / 65535 * 1024; P = cab['P'] - [0, H['J'][5][1], 0]; w = (P[:, 2] > .035) & (P[:, 1] > .035) & (P[:, 1] < .112) & (np.abs(P[:, 0]) < .066); I = cab['I'].reshape(-1, 3); z = zona(dict(U=cab['U'], I=I[w[I].all(1)])); c = tb if 0 else th; pi = np.array(q['piel'], float); lim = np.abs(c - pi).sum(2) < 60; pi = np.median(c[z & lim], 0) if (z & lim).any() else pi; m = np.asarray(Image.fromarray(z.astype('u1') * 255).filter(ImageFilter.GaussianBlur(4))).astype(float)[..., None] / 255 * z[..., None]; th = th * (1 - m) + pi * m
    if id == 'aldo': z = zona(cab); h, s = matiz(th); w = z & (s < .2) & (th.mean(2) > 60) & (th.mean(2) < 200); th[w] = tono(th[w], (206, 200, 192))
    zk = zona(pelo); tk[zk] = tono(tk[zk], q['tinte'])
    # --- encajar: el pelo sobre su cráneo y la cabeza sobre su cuello
    def caja(C): P = C['P']; return P.min(0), P.max(0)
    a0, a1 = caja(saca(K['cuerpo'], rk['craneo'])); b0, b1 = caja(saca(H['cuerpo'], rh['craneo'])); J = R['J'].copy(); J[5][1] += q.get('cuello', 0); dy = J[5] - H['J'][5]; esc = np.array([(b1[0] - b0[0]) / (a1[0] - a0[0]), 1, (b1[2] - b0[2]) / (a1[2] - a0[2]) if q.get('fondo') else 1]); ca, cb = (a0 + a1) / 2, (b0 + b1) / 2; ca[1:] = [a1[1], (a0[2] + a1[2]) / 2]; cb[1:] = [b1[1], (b0[2] + b1[2]) / 2]
    pe = getattr(nuevos, 'peina_' + id, lambda P, hy: P)
    aj = lambda P: pe((P - ca) * esc * q['vol'] + cb, H['J'][5][1]); pelo['P'] = aj(pelo['P']); gorra is not None and gorra.update(P=aj(gorra['P'])); J[26:28] = aj(K['J'][26:28]) + dy
    J5 = J[5].copy(); ml, mc = q.get('mini', (1, 1)); J[26:28] = (J[26:28] - J[5]) * mc + J[5]
    an, ma, al, na, pa = q['cara']; hy = H['J'][5][1]
    encaja = getattr(nuevos, 'encaja_' + id, lambda P, hy, pelo: P)
    def cara(P, pelo=0):
        P = P.copy(); x, y, z = P[:, 0].copy(), P[:, 1].copy() - hy, P[:, 2].copy(); f = paso(-.08, .02, z); e = np.exp(-((y - .012) / .045) ** 2); P[:, 0] = x * (an + (0 if pelo else ma * e * f)); P[:, 1] = hy + y * al; P = encaja(P, hy, pelo)
        g = np.exp(-((x / .022) ** 2 + ((y - .062) / .024) ** 2)) * paso(.065, .095, z) * (not pelo); P[:, 0] += x * na * .6 * g; P[:, 2] += .02 * na * g; k = np.exp(-((y + .01) / .022) ** 2) * paso(-.03, .03, z) * (not pelo); P[:, 1] -= pa * k; P[:, 0] += x * pa * 6 * k; P += dy; c = J5 + [0, -.012, 0]; return (P - c) * mc + c
    antes = np.concatenate([cab['P'], pelo['P'] + 0]); 
    def mueve(C, f): n0 = normales(C['P'], C['I'], None); C['P'] = f(C['P']); N = C['N'] / 127 + (normales(C['P'], C['I'], None) - n0) * .8; C['N'] = np.round(N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6) * 127)
    mueve(cab, cara); mueve(pelo, lambda P: cara(P, 1)); gorra is not None and mueve(gorra, lambda P: cara(P, 1)); cosas = nuevos.cosas(id, R['J'], tb)
    J4 = J[4].copy()
    for C in (ropa, piel):
        W = np.zeros((len(C['P']), 64)); [np.add.at(W, (np.arange(len(W)), C['si'][:, i].astype(int)), C['sw'][:, i] / 255) for i in range(4)]
        def cuerpo(P):
            Q = P.copy(); x, y, z = P.T; hu = [0, 1, 2, 3, 16, 17, 20, 21]; t = W[:, hu].sum(1) * (1 - paso(J[4][1] - .22, J[4][1] - .06, y)) * paso(.15, .5, y); b = np.exp(-((y - J[1][1] - .04) / .2) ** 2) * paso(-.02, .06, z); Q[:, 0] += x * q['gordo'] * t; Q[:, 2] += (z + .01) * q['gordo'] * t * (1 + .7 * b)
            for a in (7, 12):
                for i in (a, a + 1): A, B = J[i], J[i + 1]; u = ((P - A) @ (B - A) / ((B - A) @ (B - A))).clip(0, 1); Q += (P - A - u[:, None] * (B - A)) * (q['brazo'] * W[:, i] * (1 - paso(.7, 1, u) * (i > a)))[:, None]
            if q.get('talle'):  # cintura metida, hombros abiertos y cuello largo
                tk_, hs = q['talle']; k = tk_ * W[:, [0, 1, 2, 3, 16, 17, 20, 21]].sum(1) * paso(.55, .88, y) * (1 - paso(1.02, 1.27, y)); Q[:, 0] -= x * k; Q[:, 2] -= (z + .01) * k * .8; br = W[:, 6:16].sum(1) + W[:, 28:].sum(1); Q[:, 0] += np.sign(x) * hs * br
            if C is piel: Q[:, 1] += q.get('cuello', 0) * paso(J4[1] - .01, J4[1] + .07, y) * (np.abs(x) < .12)
            cu = paso(J[4][1] - .03, J[4][1] + .02, y) * (C is piel); r = np.clip(np.hypot(x, z - J[4][2]), 1e-6, 1); ex = max(0, q['gordo']) * .5; Q[:, 0] += x * ex * cu; Q[:, 2] += (z - J[4][2]) * ex * cu; return Q
        mueve(C, cuerpo)
    if q.get('talle'): J[7:11, 0] += q['talle'][1]; J[12:16, 0] -= q['talle'][1]
    partes = [ropa, piel, cab, pelo] + ([gorra] if gorra is not None else []) + cosas
    if ml != 1:  # talla de niño (o de señor bajito): piernas más cortas y todo lo demás a su altura
        pz = J[16][1]; baja = lambda P: np.stack([P[:, 0], np.where(P[:, 1] < pz, P[:, 1] * ml, P[:, 1] - pz * (1 - ml)), P[:, 2]], 1)
        for C in partes: C['P'] = baja(C['P'])
        J = baja(J); ma_ = pz * (1 - ml)
    else: ma_ = 0
    # --- un solo atlas: el cuerpo donde estaba y, debajo, los recortes de cabeza y pelo
    trozos = []
    for C, t in ((piel, tp), (cab, th), (pelo, tk), *([(gorra, tg)] if gorra is not None else [])):
        k = piezas(C, False)
        for i in np.unique(k): s = k == i; u = C['U'][s] / 65535 * 1024; a, b = np.floor(u.min(0)).astype(int) - 3, np.ceil(u.max(0)).astype(int) + 3; trozos.append((C, s, t, a.clip(0), b.clip(0, 1024)))
    trozos.sort(key=lambda t: -(t[4][1] - t[3][1])); x = y = fila = 0; lug = []
    for C, s, t, a, b in trozos:
        w, h = b - a
        if x + w > 1024: x = 0; y += fila; fila = 0
        lug.append((x, y)); x += w; fila = max(fila, h)
    alto = 1024 + (y + fila + 3) // 4 * 4; A = np.zeros((alto, 1024, 3)); A[:1024] = tb; NU = {id_(C): C['U'].copy() for C in (cab, pelo, piel, *([gorra] if gorra is not None else []))}
    for (C, s, t, a, b), (x, y) in zip(trozos, lug): A[1024 + y:1024 + y + b[1] - a[1], x:x + b[0] - a[0]] = t[a[1]:b[1], a[0]:b[0]]; NU[id_(C)][s] = (C['U'][s] / 65535 * 1024 - a + [x, 1024 + y]) / [1024, alto] * 65535
    cab['U'], pelo['U'], piel['U'] = NU[id_(cab)], NU[id_(pelo)], NU[id_(piel)]; gorra is not None and gorra.update(U=NU[id_(gorra)]); [c.update(U=c['U'] * [1, 1024 / alto]) for c in cosas]; ropa['U'] = ropa['U'] * [1, 1024 / alto]
    Image.fromarray(A.clip(0, 255).astype('u1')).quantize(256, dither=0).save(G + id + '.png', optimize=True)
    n = 0; todo = []; I = []
    for C in partes: todo.append(C); I.append(C['I'] + n); n += len(C['P'])
    M = {k: np.concatenate([C[k] for C in todo]) for k in ('P', 'N', 'U', 'si', 'sw')}; M['U'] = np.round(M['U']); M['I'] = np.concatenate(I); o, b = H['ojos'], H['boca']; o['P'], b['P'] = cara(o['P']) - [0, ma_, 0], cara(b['P']) - [0, ma_, 0]; 
    if q.get('ojazos'):
        for sx in (-1, 1): w = np.sign(o['P'][:, 0]) == sx; c = o['P'][w].mean(0); o['P'][w, :2] = (o['P'][w, :2] - c[:2]) * q['ojazos'] + c[:2]
    q.get('rasgos') and nuevos.rasgos(id, *q['rasgos'])
    guarda(dict(n=[n, len(M['I']), len(M['I']), len(o['P']), len(o['I']), len(b['P']), len(b['I'])], J=J, cuerpo=M, ojos=o, boca=b), G + id + '.js'); print(id, n, len(M['I']) // 3, alto, {k: int(v.sum()) for k, v in rh.items()}, {k: int(v.sum()) for k, v in rk.items()}, {k: int(v.sum()) for k, v in rb.items()})
id_ = id
if __name__ == '__main__':
    for i in sys.argv[2:] or QUIEN: haz(i, sys.argv[1])
