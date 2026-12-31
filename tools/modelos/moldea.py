"""Retoques sobre un modelo ya exportado, sin volver a Blender: lee gente/<id>.js, mueve vértices y lo guarda con el mismo formato."""
import re, json, base64, numpy as np
def lee(js):
    n = json.loads(re.search(r'n: (\[.*?\])', js)[1]); j = np.array(json.loads(re.search(r'j: (\[.*?\])', js)[1])).reshape(-1, 3); b = base64.b64decode(re.search(r"b: '(.*?)'", js)[1]); o = [0]
    def toma(t, k):
        a = np.frombuffer(b, t, k, o[0]).copy(); o[0] += k * np.dtype(t).itemsize; return a
    def pad(): o[0] = (o[0] + 3) & ~3
    def malla(v, i):
        P = toma('<i2', v * 3).reshape(-1, 3) / 16000; pad(); N = toma('i1', v * 3).reshape(-1, 3); pad(); U = toma('<u2', v * 2).reshape(-1, 2); pad(); I = toma('<u2', i); pad(); return dict(P=P, N=N, U=U, I=I)
    nv, ni, main, en, ei, mn, mi = n; C = malla(nv, ni); C['si'] = toma('u1', nv * 4).reshape(-1, 4); C['sw'] = toma('u1', nv * 4).reshape(-1, 4); return dict(n=n, J=j, cuerpo=C, ojos=malla(en, ei), boca=malla(mn, mi))
def normales(P, I, N0):
    """Normales nuevas; los vértices repetidos en las costuras comparten la suya si antes también la compartían."""
    T = I.reshape(-1, 3); F = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); N = np.zeros_like(P)
    for k in range(3): np.add.at(N, T[:, k], F)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
def guarda(m, f):
    buf = b''
    def pon(a):
        nonlocal buf; buf += a.tobytes()
    def pad():
        nonlocal buf; buf += b'\0' * (-len(buf) % 4)
    for k in ('cuerpo', 'ojos', 'boca'):
        q = m[k]; pon(np.clip(np.round(q['P'] * 16000), -32767, 32767).astype('<i2')); pad(); pon(q['N'].astype('i1')); pad(); pon(q['U'].astype('<u2')); pad(); pon(q['I'].astype('<u2')); pad()
        if k == 'cuerpo': pon(q['si'].astype('u1')); pon(q['sw'].astype('u1'))
    open(f, 'w').write("export default { n: %s, j: %s, b: '%s' };\n" % (json.dumps(m['n'], separators=(',', ':')), '[' + ','.join('%g' % round(v, 4) for v in m['J'].ravel()) + ']', base64.b64encode(buf).decode()))
paso = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
def nell(m):
    """Nell según su retrato: cuello ancho con papada, carrillos, nariz gorda, ojos pequeños, moño grande y cuerpo de cocinera."""
    J = m['J']; C = m['cuerpo']; W = np.zeros((len(C['P']), 64)); np.put_along_axis(W, C['si'].astype(int), 0, 1)
    for k in range(4): W[np.arange(len(W)), C['si'][:, k]] += C['sw'][:, k] / 255
    def cara(P, f=1.):
        P = P.copy(); x, y, z = P.T; de = paso(-.07, 0, z)
        a = np.exp(-((y - 1.395) / .042) ** 2) * de * f; P[:, 0] += x * .2 * a; P[:, 2] += .006 * a * np.exp(-((np.abs(x) - .045) / .025) ** 2)  # carrillos
        g = np.exp(-((x / .024) ** 2 + ((y - 1.452) / .024) ** 2)) * paso(.07, .1, z) * f; P[:, 0] += x * .42 * g; P[:, 2] += .013 * g; P[:, 1] -= .005 * g  # nariz
        return P
    P = C['P']; Q = cara(P, W[:, 5])
    # cuello: lo de dentro se ensancha y el cuello de la blusa se aparta lo mismo
    x, y, z = P.T; cz = -.034; r = np.hypot(x, z - cz) + 1e-6; v = paso(1.235, 1.3, y) * (1 - paso(1.34, 1.385, y)); d = np.where(r < .062, r * .52, .0322 * (1 - paso(.062, .17, r))) * v * (1 - W[:, 7:11].sum(1) - W[:, 12:16].sum(1)).clip(0, 1); d *= 1 - W[:, 5] * paso(.0, .05, z)
    Q[:, 0] += x / r * d; Q[:, 2] += (z - cz) / r * d
    pa = paso(1.275, 1.34, y) * (1 - paso(1.34, 1.366, y)) * paso(-.03, .02, z) * (r < .1) * (1 - paso(.0, .6, W[:, 5]) * paso(.05, .08, z)); Q[:, 2] += .03 * pa; Q[:, 1] -= .006 * pa  # papada
    # moño
    b = paso(-.12, -.165, z) * W[:, 5:].sum(1).clip(0, 1) * (y > 1.45); Q += (P - np.array([0, 1.55, -.19])) * np.array([.3, .22, .22]) * b[:, None]; Q[:, 2] -= .012 * b; Q[:, 1] -= .02 * b
    # cuerpo: tronco, falda y brazos con más carne
    t = W[:, [0, 1, 2, 3, 6, 11, 16, 17, 20, 21, 24, 25]].sum(1) if W.shape[1] > 25 else 0; t = t * (1 - paso(1.1, 1.24, y)) * paso(.1, .4, y); Q[:, 0] += x * .15 * t; Q[:, 2] += (z + .015) * .2 * t
    for a, k in ((7, 1), (12, -1)):
        for p, q in ((a, a + 1), (a + 1, a + 2)):
            A, B = J[p], J[q]; u = ((P - A) @ (B - A) / ((B - A) @ (B - A))).clip(0, 1); e = P - (A + u[:, None] * (B - A)); Q += e * (.2 * W[:, p] * (1 - .8 * paso(.75, 1, u) * (p != a)))[:, None]; 
        Q[:, 0] += k * .012 * W[:, a:a + 5].sum(1) * 0
    # el moño tenía un gajo vacío: se rellena con una bola de pelo por dentro
    n0 = normales(P, C['I'], None); n1 = normales(Q, C['I'], None); N = C['N'] / 127 + (n1 - n0) * .8; C['N'] = np.round(N / np.linalg.norm(N, axis=1, keepdims=True) * 127); C['P'] = Q
    h, k = 9, 14; a, b = np.meshgrid(np.linspace(0, np.pi, h), np.linspace(0, 2 * np.pi, k), indexing='ij'); n = np.stack([np.sin(a) * np.cos(b), np.cos(a), np.sin(a) * np.sin(b)], -1).reshape(-1, 3); p = n * np.array([.064, .06, .056]) + np.array([0, 1.545, -.212])
    uv = np.stack([(928 + n[:, 0] * 52) / 1024, (655 - n[:, 1] * 38) / 1024], 1); b0 = len(C['P']); t = np.array([[i * k + j, i * k + j + 1, (i + 1) * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j] for i in range(h - 1) for j in range(k - 1)]).ravel() + b0; ni = m['n'][2]
    C['P'] = np.concatenate([C['P'], p]); C['N'] = np.concatenate([C['N'], np.round(n * 127)]); C['U'] = np.concatenate([C['U'], np.round(uv * 65535)]); C['I'] = np.concatenate([C['I'][:ni], t, C['I'][ni:]]); g = np.zeros((len(p), 4)); C['si'] = np.concatenate([C['si'], g + [5, 0, 0, 0]]); C['sw'] = np.concatenate([C['sw'], g + [255, 0, 0, 0]]); m['n'][0] += len(p); m['n'][1] += len(t); m['n'][2] += len(t)
    o = m['ojos']; q = cara(o['P']); s = np.sign(q[:, 0]); c = np.stack([s * .043, np.full(len(q), 1.5), np.zeros(len(q))], 1); u = (q - c) * np.array([.86, .84, 1]); q = np.where(np.abs(o['P'][:, :1]) > .004, c + u, q); q[:, 2] = o['P'][:, 2] + .0; o['P'] = q
    m['boca']['P'] = cara(m['boca']['P']); return m
def pinta_nell(src, dst):
    """Canas con más tinta y arrugas de lápiz, como en el retrato."""
    from PIL import Image, ImageDraw, ImageFilter
    im = np.asarray(Image.open(src + '/nell.png').convert('RGBA')).astype(float); a = im.copy()
    for x0, y0, x1, y1 in ((836, 590, 1024, 742), (0, 812, 252, 960), (422, 812, 640, 900), (102, 0, 113, 16)):
        q = a[y0:y1, x0:x1, :3]; l = q.mean(2) / 255; sat = q.max(2) - q.min(2); w = (sat < 46)[..., None]; m_ = np.asarray(Image.fromarray((l * 255).astype('u1')).filter(ImageFilter.GaussianBlur(7))) / 255; v = np.clip(.6 + (l - m_) * 2.5 + (m_ - .8) * .6, .27, .78) * 255; q[:] = np.where(w, v[..., None] * np.array([.97, .98, 1.03]), q)
    im = Image.fromarray(a.clip(0, 255).astype('u1')); K = 4; c = Image.new('RGBA', (240 * K, 214 * K), (0, 0, 0, 0)); d = ImageDraw.Draw(c); f = lee(open(src + '/nell.js').read())['cuerpo']; U = f['U'] / 65535 * 1024; ok = (U[:, 0] > 306) & (U[:, 0] < 546) & (U[:, 1] < 214) & (f['P'][:, 2] > .02)
    A = np.c_[f['P'][ok][:, :2], np.ones(ok.sum())]; M = np.linalg.lstsq(A, U[ok], rcond=None)[0]; uv = lambda x, y: tuple(((np.array([x, y, 1]) @ M) - [306, 0]) * K)
    def raya(P, t, col): d.line([uv(*p) for p in P], fill=col, width=int(t * K), joint='curve')
    for s in (-1, 1):
        x, y = uv(s * .055, 1.44); d.ellipse((x - 26 * K, y - 20 * K, x + 26 * K, y + 20 * K), fill=(222, 140, 104, 70))
    c = c.filter(ImageFilter.GaussianBlur(9 * K)); d = ImageDraw.Draw(c); T = (134, 88, 62, 215)
    for s in (-1, 1):
        raya([(s * .021, 1.449), (s * .032, 1.436), (s * .041, 1.418), (s * .043, 1.402)], 1.7, T); raya([(s * .027, 1.484), (s * .04, 1.477), (s * .054, 1.481)], 1.5, T); raya([(s * .031, 1.474), (s * .042, 1.469), (s * .052, 1.472)], 1., (150, 104, 78, 160)); raya([(s * .046, 1.392), (s * .05, 1.378)], 1.6, T); raya([(s * .066, 1.505), (s * .074, 1.51)], 1.2, T); raya([(s * .066, 1.499), (s * .075, 1.497)], 1.2, T)
        for i in range(5): raya([(s * (.05 + i * .006), 1.462 - i * .003), (s * (.043 + i * .006), 1.44 - i * .003)], .7, (190, 112, 84, 120))
    c = c.resize((240, 214), Image.LANCZOS); im.alpha_composite(c, (306, 0)); al = np.asarray(im).copy(); al[..., 3] = a[..., 3]; Image.fromarray(al).save(dst + '/nell.png', optimize=True)
    e = np.asarray(Image.open(src + '/nell-cara.png').convert('RGBA')).astype(float).copy(); yy = np.arange(512)[:, None] % 128; k = (yy < 56) & (np.arange(512)[:, None] < 256); q = e[..., :3]; l = q.mean(2); osc = np.clip((150 - l) / 50, 0, 1) * k; q[:] = q + osc[..., None] * (np.array([86, 82, 84]) + (l[..., None] - 45) * 1.5 - q)  # cejas canosas
    m_ = np.asarray(Image.fromarray(e[..., 3].astype('u1')).filter(ImageFilter.MinFilter(3))).astype(float); e[..., 3] = np.where(k, m_ * .55 + e[..., 3] * .45, e[..., 3]); Image.fromarray(e.clip(0, 255).astype('u1')).save(dst + '/nell-cara.png', optimize=True)
if __name__ == '__main__':
    import sys
    for i in sys.argv[2:]: guarda(globals()[i](lee(open(f'{sys.argv[1]}/{i}.js').read())), f'../../gente/{i}.js')  # python moldea.py <carpeta con los originales> nell
    if 'nell' in sys.argv[2:]: pinta_nell(sys.argv[1], '../../gente')
