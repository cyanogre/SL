"""Despliegue UV, textura horneada desde la lámina y exportación de malla, pesos y esqueleto."""
import hornear
from vestir import *
RES = 1024; RESV = (560, 220)
def limpia(L, colores, tol=46, cache={}):
    """Lámina sin lo que no es de esta prenda: lo quitado y lo de fuera se rellena con el color liso más cercano, sin arrastrar líneas de tinta. Color 'hex' o 'hex:tolerancia'; también cajas (vista, x0, y0, x1, y1) en px desde el eje."""
    k = (id(L), tuple(colores), tol)
    if k not in cache:
        from scipy.ndimage import binary_dilation as dil, gaussian_filter as gf2
        ok = erode(L.m, L.line)
        if colores:
            fu = ~L.m
            for c in colores:
                if isinstance(c, tuple) and len(c) == 7: v, x0, y0, x1, y1, h, t = c; o = {'f': L.x0, 's': L.sx, 'b': L.b0}[v]; q = np.s_[max(0, y0):y1, max(0, int(o + x0)):int(o + x1)]; fu[q] |= np.abs(L.a[q] - hexa(h)).max(2) <= t; continue
                if isinstance(c, tuple): v, x0, y0, x1, y1 = c; o = {'f': L.x0, 's': L.sx, 'b': L.b0}[v]; fu[y0:y1, int(o + x0):int(o + x1)] = True; continue
                h, _, t = c.partition(':'); fu |= np.abs(L.a - hexa(h)).max(2) <= (float(t) if t else tol)
            fu = erode(~erode(~fu, 1), 2); ok &= ~dil(fu, iterations=3) & ~(dil(fu, iterations=8) & (L.a.max(2) < 95))
        liso = ok & ~dil(L.a.max(2) < 54, iterations=2); T = getattr(L, 'otra', L.a); r = spread(T, liso, 400).astype(float); v = r.copy()
        for c in range(3): v[..., c] = gf2(r[..., c], 2.5)
        cache[k] = np.where(ok[..., None], T, v)
    return cache[k]
def terminar(s, pelo=None):
    hornear.RES = RES; L = s.L; uvs = hornear.desplegar(s.ps, RES, RES, reserva=RESV); A = np.zeros((RES, RES, 3)); ok = np.zeros((RES, RES), bool); O = dict(P=[], N=[], U=[], W=[], I=[]); nm = {}; fi = 0; lin = []
    def emit(V, N, U, Wt):
        ids = []
        for v, n, u, w in zip(V, N, U, Wt):
            k = (*np.round(v, 5), *np.round(n, 2), *np.round(u, 5))
            if k not in nm: nm[k] = len(O['P']); O['P'].append(v); O['N'].append(n); O['U'].append(u); O['W'].append(w)
            ids.append(nm[k])
        for a in range(1, len(ids) - 1): O['I'] += [ids[0], ids[a], ids[a + 1]]
    sw = {}
    def flat(c):
        if c not in sw: i = len(sw); xx, yy = 104 + (i % 16) * 12, 4 + (i // 16) * 12; A[yy:yy + 10, xx:xx + 10] = hexa(c); sw[c] = ((xx + 5) / RES, (yy + 5) / RES)
        return sw[c]
    for p in s.ps:
        n = p.nm; L.clean = p.clean if hasattr(p, 'clean') else limpia(L, getattr(p, 'quita', ())); ni = getattr(p, 'nitidez', 4); lado = getattr(p, 'lado', .8); fun = getattr(p, 'color_fn', None)
        for fk, f in enumerate(p.F):
            f = list(f); T = uvs[fi] - .5; fi += 1; emit(p.V[f] + (p.sh[f] if hasattr(p, 'sh') else 0), n[f], (T + .5) / RES, p.W[f])
            for a in range(1, len(f) - 1):
                t = T[[0, a, a + 1]]; q = p.V[[f[0], f[a], f[a + 1]]]; m = n[[f[0], f[a], f[a + 1]]]; lo = (np.floor(t.min(0)).astype(int) - 1).clip(0, RES - 1); hi = (np.ceil(t.max(0)).astype(int) + 2).clip(1, RES); d = (t[1, 0] - t[0, 0]) * (t[2, 1] - t[0, 1]) - (t[2, 0] - t[0, 0]) * (t[1, 1] - t[0, 1])
                if abs(d) < 1e-6:  # cara de canto: ocupa una línea del atlas, se pinta igual
                    k_ = np.linspace(0, 1, 40)[:, None]; pos = np.concatenate([q[0] + (q[1] - q[0]) * k_, q[1] + (q[2] - q[1]) * k_]); te = np.concatenate([t[0] + (t[1] - t[0]) * k_, t[1] + (t[2] - t[1]) * k_]); ps_ = pos.copy(); ps_[:, 1] = ps_[:, 1].clip(*getattr(p, 'tope', (-9, 9))); rgb = L.sample(ps_, next(v for v in 'fbs' if v in p.views))
                    if fun: rgb = fun(pos, np.tile(m[0], (len(pos), 1)), rgb)
                    for ox in (0, 1):
                        for oy in (0, 1): xx, yy = (np.floor(te[:, 0]).astype(int) + ox).clip(0, RES - 1), (np.floor(te[:, 1]).astype(int) + oy).clip(0, RES - 1); li = ~ok[yy, xx]; A[yy[li], xx[li]] = rgb[li]
                    lin.append(np.stack([yy, xx], 1)); continue
                X, Y = np.meshgrid(np.arange(lo[0], hi[0]), np.arange(lo[1], hi[1])); b = ((X - t[0, 0]) * (t[2, 1] - t[0, 1]) - (t[2, 0] - t[0, 0]) * (Y - t[0, 1])) / d; c = ((t[1, 0] - t[0, 0]) * (Y - t[0, 1]) - (X - t[0, 0]) * (t[1, 1] - t[0, 1])) / d; e = 1 / max(2., np.sqrt(abs(d))); g = (b > -e) & (c > -e) & (b + c < 1 + e)
                if not g.any(): continue
                bb, cc = b[g], c[g]; Q = np.stack([1 - bb - cc, bb, cc], 1); pos = Q @ q; no = nr(Q @ m); ps_ = pos.copy(); ps_[:, 1] = ps_[:, 1].clip(*getattr(p, 'tope', (-9, 9))); w = np.stack([np.clip(no[:, 2], 0, 1) ** ni, np.abs(no[:, 0]) ** ni * lado, np.clip(-no[:, 2], 0, 1) ** ni], 1) * [v in p.views for v in 'fsb'] + (1e-4 if ni == 4 else 1e-9) * np.array([v in p.views and v != 's' for v in 'fsb']); w = w if not hasattr(p, 'vista') else np.eye(3)[np.full(len(no), p.vista[fk])]; p.pesos = w; w /= w.sum(1, keepdims=True); rgb = sum(w[:, i:i + 1] * L.sample(ps_, v) for i, v in enumerate('fsb') if v in p.views)
                if fun: rgb = fun(pos, no, rgb)
                A[Y[g], X[g]] = rgb; ok[Y[g], X[g]] = True
    for q in lin:
        for ox in (0, 1):
            for oy in (0, 1): ok[q[:, 0] - oy, q[:, 1] - ox] = True
    A = np.where(ok[..., None] | (np.arange(RES)[:, None, None] >= RESV[1]) | (np.arange(RES)[None, :, None] >= RESV[0]), spread(A, ok, 4), A)
    # cara: rasgos menores (nariz, rubor, arrugas) copiados de la lámina sobre piel lisa
    fx, fy, fw, fh, q, qy = 310, 4, 232, 208, 2.0, 1.62; A[fy - 2:fy + fh + 2, fx - 2:fx + fw + 2] = hexa(s.col['piel']); y0 = s.chin - (fh - 8) / qy
    if 'ojos' in s.o:  # todo lo dibujado sobre la piel que no sea ojo, ceja, boca ni pelo
        from scipy.ndimage import gaussian_filter as gf2, binary_dilation as dil, map_coordinates
        o = s.o; e = o['ojos']; Y, X = np.mgrid[0:fh, 0:fw]; u = X / q - 56; v = Y / qy + y0; a = np.abs(u); px, py = (L.x0 + u).clip(0, L.a.shape[1] - 2), v.clip(0, L.a.shape[0] - 2); xi, yi = px.astype(int), py.astype(int); fx_, fy_ = (px - xi)[..., None], (py - yi)[..., None]; I = L.a.astype(float); col = (I[yi, xi] * (1 - fx_) + I[yi, xi + 1] * fx_) * (1 - fy_) + (I[yi + 1, xi] * (1 - fx_) + I[yi + 1, xi + 1] * fx_) * fy_; sk = hexa(s.col['piel']); cn = sorted(s.cont); hw = np.interp(v, [c[0] for c in cn], [c[1] for c in cn]); ln = np.interp(a, [c[0] for c in e['corte']], [c[1] for c in e['corte']]) + s.eye; pe = s.vis.m['f'] if hasattr(s, 'vis') else np.zeros((1, 341), bool); pe = np.pad(pe, ((0, max(0, int(v.max()) + 3 - len(pe))), (0, 0))); pel = dil(pe, iterations=4)[yi.clip(0, len(pe) - 1), np.round(u).astype(int) + 170]
        bo = o.get('marco_boca', (17, -9, 11)); fuera = (a > hw - 5) | (v > s.chin - 5) | pel | ((a > 5) & (a < e['xe'] + 2) & (v > ln - 1) & (v < s.eye + e['abajo'] + .5)) | ((a > 3) & (a < e['ceja'][1] + 4) & (v > s.eye + e['ceja'][0] - 2) & (v <= ln)) | ((a < bo[0]) & (v > s.boca + bo[1] + 1) & (v < s.boca + bo[2])) | (v > o.get('barba', 999)) | (v < o.get('frente', -999)); d = np.abs(col - sk).max(2); fuera |= dil(d > 150, iterations=2); m = gf2((~dil(fuera, iterations=1)).astype(float), 1.0)[..., None] * np.clip((d - 7) / 12, 0, 1)[..., None]; r = A[fy:fy + fh, fx:fx + fw]; r = r * (1 - m) + np.minimum(col, sk + 6) * m
        if hasattr(s, 'cab'):  # el nacimiento del pelo, pintado encima de la frente tal como está dibujado
            hp = map_coordinates(gf2(pe.astype(float), .6), [v, u + 170], order=1, mode='nearest') * (v < s.eye + 6); vo = s.vol; zz = map_coordinates(vo.D['f'], [(u - vo.U[0]) / vo.h, (v - vo.Y[0]) / vo.h], order=1, mode='nearest'); hp = np.clip((hp - .35) / .3, 0, 1) * (map_coordinates(gf2(dil(s.vis.m['s'], iterations=5).astype(float), 1.), [v, zz + 170], order=1, mode='nearest') > .5) if s.vis.m['s'].any() else hp; hp = hp[..., None]; r = r * (1 - hp) + s.cab.clean[yi, xi] * hp
        A[fy:fy + fh, fx:fx + fw] = r
    if hasattr(s, 'cab'):  # la piel que queda bajo el pelo no se exporta
        t_ = BVHTree.FromPolygons([Vector(v) for c in s.cabs for v in c.V], [[i + o for i in f] for c, o in zip(s.cabs, np.cumsum([0] + [len(c.V) for c in s.cabs])) for f in c.F]); c_ = np.array([0, s.y(s.eye), -.01]); dr = [np.zeros(3)] + [q * .75 for q in np.r_[np.eye(3), -np.eye(3)]]; oc = np.array([all(t_.ray_cast(Vector(v - n_ * .012), Vector(nr(n_ + q)), .16)[0] is not None for q in dr) for v, n_ in zip(s.R.piel.V, s.R.piel.nm)]); full = s.R.piel.F; 
        for _ in range(2): vi = np.zeros(len(oc), bool); [vi.__setitem__(list(f), True) for f in full if not oc[list(f)].all()]; oc &= ~vi
        s.R.piel.F = [f for f in full if not oc[list(f)].all()]
    def lisas(gr):
     for p in s.planas:
        if getattr(p, 'grupo', None) != gr: continue
        if p is s.R.piel:
            uv = np.stack([(fx + (p.V[:, 0] / s.k + 56).clip(1, 111) * q) / RES, (fy + (((L.sole - p.V[:, 1] / s.k) - y0) * qy).clip(1, fh - 1)) / RES], 1)
            cu = getattr(s, 'cuero', np.zeros(len(p.V), bool)); cc = [flat(s.col.get('cuero', '#000000'))]
            for f in p.F: f = list(f); emit(p.V[f], p.nm[f], cc * len(f) if cu[f].all() and not (p.nm[f, 2].min() > .06 and np.abs(p.V[f, 0]).max() < 54 * s.k) else uv[f], p.W[f])
            continue
        c = flat(p.color); 
        for f in p.F: f = list(f); emit(p.V[f], p.nm[f], [c] * len(f), p.W[f])
    lisas(None)
    for p in s.ps:
        if hasattr(p, 'canto'):
            q_ = p.canto; c = flat(q_.color); n = q_.normals()
            for f in q_.F: f = list(f); emit(q_.V[f], n[f], [c] * len(f), q_.W[f])
    if pelo:
        M, cas, col = pelo; t_ = tira(col); A[4:4 + t_.shape[0], 4:4 + t_.shape[1]] = t_; h_, w_ = t_.shape[:2]; hd = wb(('head', 1))
        if cas is not None:
            c = flat(col[2]); 
            for f in cas.F: f = list(f); emit(cas.V[f], cas.nm[f], [c] * len(f), [hd] * len(f))
        for p in M.L_:
            t, g, _ = p.lock; t = np.array(t); g = np.array(g)
            for f in p.F:
                f = list(f); gg = g[f].copy()
                if len(f) == 4 and gg.max() - gg.min() > .5: gg[gg < .5] += 1
                if len(f) == 3: gg[2] = gg[:2].mean() if abs(gg[0] - gg[1]) < .5 else .95
                emit(p.V[f], p.nm[f], np.stack([(4.5 + gg.clip(0, 1) * (w_ - 1)) / RES, (4.5 + t[f] * (h_ - 1)) / RES], 1), [p.bone] * len(f))
    nI = len(O['I']); lisas('mochila')
    P, N, U, Wt = (np.array(O[k]) for k in 'PNUW'); I = np.array(O['I']); si = np.argsort(-Wt, 1)[:, :4]; sw_ = np.take_along_axis(Wt, si, 1); sw_ /= sw_.sum(1, keepdims=True); Image.fromarray(A.clip(0, 255).astype('uint8')).save(S + s.id + '/atlas.png'); print({n: sum(len(f) - 2 for p in s.ps + s.planas if p.name == n for f in p.F) for n in {p.name for p in s.ps + s.planas}}, 'pelo', sum(len(f) - 2 for p in pelo[0].L_ for f in p.F) if pelo else 0); print(s.id, 'vértices', len(P), 'triángulos', len(I) // 3)
    # ojos y boca: calcomanías sobre la propia malla de la cara, medidas a lo largo de la piel
    r = s.R; h = r.piel; dec = {}; o = s.o
    from ojos import X0, X1, Y0, Y1
    for nm_ in ('ojos', 'boca'):
        x_, y_ = h.V[:, 0] / L.k, L.sole - h.V[:, 1] / L.k
        if nm_ == 'ojos': ax_ = np.abs(x_); ur = np.abs(r.u) / L.k; k_ = (np.abs(ax_ - 27) + np.abs(y_ - s.eye) * .3 + (ur > 42) * 99).argmin(); xm = np.where(ax_ > 27, 27 + np.maximum(ur - ur[k_], ax_ - 27) * .9, ax_) * np.sign(x_); xm = np.where(np.abs(r.u) < 2, xm, 999); Ux, Uy = (xm - X0) / (X1 - X0), (y_ - s.eye - Y0) / (Y1 - Y0)
        else: q = o.get('labios', .23); Ux, Uy = (r.u / L.k / q + 156.5) / 313.5, ((y_ - s.boca) / q + 160) / 313.5
        if nm_ == 'boca' and hasattr(s, 'barba'): h = s.barba; x_, y_ = h.V[:, 0] / L.k, L.sole - h.V[:, 1] / L.k; q = o.get('labios', .23); Ux, Uy = (x_ / q + 156.5) / 313.5, ((y_ - s.boca) / q + 160) / 313.5
        okk = (Ux > .008) & (Ux < .992) & (Uy > .01) & (Uy < .99) & (h.nm[:, 2] > .02); fs = [f for f in h.F if okk[list(f)].any() and (h.nm[list(f), 2] > 0).all()]; ids = sorted({i for f in fs for i in f}); mp = {i: j for j, i in enumerate(ids)}; X, Y = Ux * 313.5, Uy * 313.5
        dec[nm_] = dict(p=h.V[ids] + h.nm[ids] * .0012, n=h.nm[ids], uv=np.stack([X[ids] / 313.5, Y[ids] / 313.5], 1).clip(.002, .998), i=np.array([mp[i] for f in fs for b in range(1, len(f) - 1) for i in (f[0], f[b], f[b + 1])]))
    np.savez(S + s.id + '/malla.npz', P=P, N=N, U=U, I=I, nI=nI, si=si, sw=sw_, J=np.array([s.J[b] for b in BONES]), **{f'{a}_{b}': c for a, d in dec.items() for b, c in d.items()})
    from ojos import hoja_cara; hoja_cara(s, S + s.id + '/cara.png')
    import json; t = '?' + str(np.random.randint(1e9)); pt = [dict(p=P.round(4).ravel().tolist(), n=N.round(3).ravel().tolist(), uv=U.round(5).ravel().tolist(), i=I[:nI].tolist(), tex='/m/' + s.id + '/atlas.png' + t)]
    if nI < len(I): pt.append(dict(pt[0], i=I[nI:].tolist(), g='mochila'))
    for nm_, k in (('ojos', 0), ('boca', 2)): d = dec[nm_]; pt.append(dict(p=d['p'].round(4).ravel().tolist(), n=d['n'].round(3).ravel().tolist(), uv=((d['uv'] + [0, k]) / 4).round(5).ravel().tolist(), i=d['i'].tolist(), tex='/m/' + s.id + '/cara.png' + t, a=1))
    json.dump(dict(parts=pt), open(S + s.id + '/s.json', 'w'))
Persona.terminar = terminar
