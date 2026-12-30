"""Despliega UV, hornea la textura desde la lámina y exporta malla, pesos y esqueleto."""
from prendas import *
import json
RES = 512
DIR = np.array([[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]], float)  # frente, izquierda, espalda, derecha
def desplegar(ps, W_, H_, x0=0, y0=0, reserva=None):
    """Una isla plana por pieza y cara (frente, lados, espalda), a escala uniforme y empaquetada por estantes. Devuelve UV en píxeles por cara."""
    isl = []; fi = 0; out = {}
    for p in ps:
        n = p.normals(); fn = np.array([np.cross(p.V[f[1]] - p.V[f[0]], p.V[f[2]] - p.V[f[0]]) for f in p.F]); fn /= np.linalg.norm(fn, axis=1)[:, None] + 1e-12; s = fn @ DIR.T; 
        if 's' not in p.views: s[:, [1, 3]] *= .5
        else: s[:, [1, 3]] *= getattr(p, 'lado', 1.) ** .4
        k = s.argmax(1); top = np.abs(fn[:, 1]) > .97; k[top] = 0 if 'f' in p.views else k[top]
        k[k == 3] = 1
        if hasattr(p, 'vista'): k = p.vista.copy()  # mismo reparto que al pintar: dos caras sólo comparten texel si comparten dibujo
        for d_ in (0, 1, 2):  # las caras con la misma proyección comparten isla: el color sólo depende de (x, y)
            c = np.nonzero(k == d_)[0]
            if not len(c): continue
            r = np.array([[1., 0, 0], [0, 0, 1.], [-1., 0, 0]][d_]); U = {q: np.stack([p.V[list(p.F[q])] @ r, -p.V[list(p.F[q])][:, 1]], 1) for q in c}
            grupos = [[q for q in c if p.V[list(p.F[q]), 0].mean() * g > 0] for g in (1, -1)] if d_ != 1 and p.name in ('piernas', 'brazos') else [list(c)]
            for G_ in grupos:
                if G_: al = np.concatenate([U[q] for q in G_]); lo, hi = al.min(0), al.max(0); isl.append((fi, {q: U[q] for q in G_}, lo, hi - lo))
        fi += len(p.F)
    def pack(sc):
        o = sorted(range(len(isl)), key=lambda i: -isl[i][3][1]); x, y, h = x0, y0, 0; pos = {}
        for i in o:
            w, q = np.ceil(isl[i][3] * sc).astype(int) + 4
            if reserva and y < reserva[1]: mx = max(x, reserva[0]); x = mx if x == x0 or x < reserva[0] else x
            if x + w > x0 + W_: x = x0; y += h; h = 0; x = reserva[0] if reserva and y < reserva[1] else x0
            if x + w > x0 + W_: return None
            pos[i] = (x + 2, y + 2); x += w; h = max(h, q)
            if y + h > y0 + H_: return None
        return pos
    a, b = 50., 1500.
    for _ in range(18): m = (a + b) / 2; a, b = (m, b) if pack(m) else (a, m)
    pos = pack(a); print('densidad', round(a), 'islas', len(isl))
    for i, (base, U, lo, sz) in enumerate(isl):
        for q, u in U.items(): out[base + q] = (u - lo) * a + pos[i]
    return out
def hexa(c): return np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
def exportar(pj, ps, cap, locks, extra=()):
    id, L, cuerpo, J, col = pj.id, pj.L, pj.cuerpo, pj.J, pj.col; S = os.environ.get('LAMINAS', '/tmp/claude-0/s/013373170184/scratchpad/m/')
    ps = list(ps); pr = [p for p in ps if p.name != 'cabeza']; uvs = desplegar(pr, RES, RES, reserva=(316, 100)); ps = pr + [p for p in ps if p.name == 'cabeza']
    A = np.zeros((RES, RES, 3)); ok = np.zeros((RES, RES), bool); O = dict(P=[], N=[], U=[], W=[], I=[]); base = 0; fi = 0; nm = {}
    def emit(V, N, U, Wt):
        nonlocal base
        key = {}; ids = []
        for v, n, u, w in zip(V, N, U, Wt):
            k = (*np.round(v, 5), *np.round(n, 2), *np.round(u, 5))
            if k not in key and k not in nm: nm[k] = len(O['P']); O['P'].append(v); O['N'].append(n); O['U'].append(u); O['W'].append(w)
            ids.append(nm[k])
        for a in range(1, len(ids) - 1): O['I'] += [ids[0], ids[a], ids[a + 1]]
    skin = hexa(col['piel']); SK = (307 / RES, 9 / RES)
    for p in ps:
        n = p.normals(); 
        if p.W is None: p.bind(cuerpo, 3)
        for f in p.F:
            f = list(f); 
            if p.name == 'cabeza': emit(p.V[f], n[f], [SK] * len(f), p.W[f]); continue
            T = uvs[fi] - .5; fi += 1; emit(p.V[f], n[f], (T + .5) / RES, p.W[f])
            for a in range(1, len(f) - 1):
                t = T[[0, a, a + 1]]; q = p.V[[f[0], f[a], f[a + 1]]]; m = n[[f[0], f[a], f[a + 1]]]; lo = np.floor(t.min(0)).astype(int) - 1; hi = np.ceil(t.max(0)).astype(int) + 2; lo = lo.clip(0, RES - 1); hi = hi.clip(1, RES); d = (t[1, 0] - t[0, 0]) * (t[2, 1] - t[0, 1]) - (t[2, 0] - t[0, 0]) * (t[1, 1] - t[0, 1])
                if abs(d) < 1e-9: continue
                X, Y = np.meshgrid(np.arange(lo[0], hi[0]), np.arange(lo[1], hi[1])); b = ((X - t[0, 0]) * (t[2, 1] - t[0, 1]) - (t[2, 0] - t[0, 0]) * (Y - t[0, 1])) / d; c = ((t[1, 0] - t[0, 0]) * (Y - t[0, 1]) - (X - t[0, 0]) * (t[1, 1] - t[0, 1])) / d; e = 1 / max(2., np.sqrt(abs(d))); g = (b > -e) & (c > -e) & (b + c < 1 + e)
                if not g.any(): continue
                bb, cc = b[g], c[g]; B_ = np.stack([1 - bb - cc, bb, cc], 1); pos = B_ @ q; pos[:, 1] = pos[:, 1].clip(*getattr(p, 'tope', (-9, 9))); no = B_ @ m; no /= np.linalg.norm(no, axis=1)[:, None] + 1e-9; w = np.stack([np.clip(no[:, 2], 0, 1) ** 4, np.abs(no[:, 0]) ** 4 * getattr(p, 'lado', .8), np.clip(-no[:, 2], 0, 1) ** 4], 1) * [v in p.views for v in 'fsb'] + 1e-4 * np.array([v in p.views and v != 's' for v in 'fsb']); w /= w.sum(1, keepdims=True); rgb = sum(w[:, i:i + 1] * L.sample(pos, v) for i, v in enumerate('fsb') if v in p.views)
                Yg, Xg = Y[g], X[g]; A[Yg, Xg] = rgb; ok[Yg, Xg] = True
    A = spread(A, ok, 3); A[2:16, 300:314] = skin
    # pelo: tira de 64×64 con borde oscuro, brillo y puntas más oscuras (u: contorno del mechón, v: raíz→punta)
    h0, h1, h2, h3 = (hexa(c) for c in col['pelo']); x0, y0 = 4, 4; w_, h_ = 96, 92; X, Y = np.meshgrid((np.arange(w_) + .5) / w_, (np.arange(h_) + .5) / h_); front = np.abs(((X * 6 + .5) % 6) - .5) ; ang = X * 2 * np.pi; side = np.abs(np.sin(ang)); c = np.repeat(h0[None, None], h_, 0).repeat(w_, 1); band = np.abs(Y - .36 - .05 * np.sin(ang * 3)) < .085; c[band & (side < .8)] = h1; c[(Y > .72 + .08 * np.cos(ang * 2)) | (Y < .10)] = (h0 + h2) / 2; c[np.cos(ang) < -.2] = h2; c[(side > .93)] = h3 * .5 + h2 * .5; A[y0:y0 + h_, x0:x0 + w_] = c
    sw = {}
    def flat(name, c):
        i = len(sw); xx, yy = 112 + (i % 16) * 12, 4 + (i // 16) * 12; A[yy:yy + 10, xx:xx + 10] = hexa(c); sw[name] = ((xx + 5) / RES, (yy + 5) / RES); return sw[name]
    head = np.zeros(len(BONES)); head[B['head']] = 1; uc = flat('casco', col['pelo'][2]); n = cap.normals()
    for f in cap.F: f = list(f); emit(cap.V[f], n[f], [uc] * len(f), [head] * len(f))
    for p in locks:
        n = p.normals(); t, g, sh = p.lock; t = np.array(t); g = np.array(g)
        for f in p.F:
            f = list(f); gg = g[f].copy()
            if len(f) == 4 and gg.max() - gg.min() > .5: gg[gg < .5] += 1
            if len(f) == 3: gg[2] = gg[:2].mean() if abs(gg[0] - gg[1]) < .5 else .95
            emit(p.V[f], n[f], np.stack([(x0 + .5 + gg.clip(0, 1) * (w_ - 1)) / RES, (y0 + .5 + t[f] * (h_ - 1)) / RES], 1), [p.bone if hasattr(p, 'bone') else head] * len(f))
    for p, c, wt in extra:
        n = p.normals(); u = flat(p.name + c, c)
        for f in p.F: f = list(f); emit(p.V[f], n[f], [u] * len(f), p.W[f] if wt is None else [wt] * len(f))
    P, N, U, Wt = (np.array(O[k]) for k in 'PNUW'); I = np.array(O['I']); si = np.argsort(-Wt, 1)[:, :4]; sw_ = np.take_along_axis(Wt, si, 1); sw_ /= sw_.sum(1, keepdims=True)
    im = Image.fromarray(A.clip(0, 255).astype('uint8')); im.save(S + id + '/atlas.png'); print(id, 'vértices', len(P), 'triángulos', len(I) // 3)
    # cara: dos calcomanías sobre la propia malla de la cabeza (ojos y boca), cada una con ocho dibujos
    h = pj.cabeza; hn = h.normals(); dec = {}
    for nm_, cy, py, v0, v1, k in (('ojos', 187, pj.eye, 62, 262, .306 * pj.ojo), ('boca', 160, pj.mouth, 55, 300, .306)):
        q = L.k * k; X = h.V[:, 0] / q + 156.5; Y = (L.y(py) - h.V[:, 1]) / q + cy; ok_ = (X > 2) & (X < 311) & (Y > v0) & (Y < v1) & (hn[:, 2] > .02); fs = [f for f in h.F if ok_[list(f)].all()]; ids = sorted({i for f in fs for i in f}); mp = {i: a for a, i in enumerate(ids)}; tri = [mp[t] for f in fs for a in range(1, len(f) - 1) for t in (f[0], f[a], f[a + 1])]; dec[nm_] = dict(p=(h.V[ids] + hn[ids] * .0016), n=hn[ids], uv=np.stack([X[ids] / 313.5, Y[ids] / 313.5], 1), i=np.array(tri))
    np.savez(S + id + '/malla.npz', P=P, N=N, U=U, I=I, si=si, sw=sw_, J=np.array([J[b] for b in BONES]), **{f'{a}_{b}': c for a, d in dec.items() for b, c in d.items()})
    f = np.asarray(Image.open(S + id + '/face.png').convert('RGB')).astype(float); g = np.clip((f[..., 1] - np.maximum(f[..., 0], f[..., 2])) / 255, 0, 1); al = np.clip(1 - g * 1.3, 0, 1); m = al > .9; rgb = spread(f, m, 40); rgb[~m & (rgb[..., 1] > 250)] = 60; C_ = 88; im = Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype('uint8')).resize((C_ * 4, C_ * 4), Image.LANCZOS); im.save(S + id + '/cara.png')
    t = '?' + str(np.random.randint(1e9)); pt = [dict(p=P.round(4).ravel().tolist(), n=N.round(3).ravel().tolist(), uv=U.round(5).ravel().tolist(), i=I.tolist(), tex='/m/' + id + '/atlas.png' + t)]
    for nm_, o in (('ojos', 0), ('boca', 2)): d = dec[nm_]; pt.append(dict(p=d['p'].round(4).ravel().tolist(), n=d['n'].round(3).ravel().tolist(), uv=((d['uv'] + [0, o]) / 4).round(5).ravel().tolist(), i=d['i'].tolist(), tex='/m/' + id + '/cara.png' + t, a=1))
    json.dump(dict(parts=pt), open(S + id + '/s.json', 'w'))
