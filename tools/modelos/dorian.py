"""Dorian deja de parecerse a Leo: rubio ceniza peinado hacia atrás, entradas, cara larga y afeitada, cejas claras y bigote a lápiz.

python dorian.py <carpeta con dorian0.js, dorian0.png y dorian-cara0.png, el modelo que salió de noir.py (git show ca804a3:gente/dorian.js, etc.)> → gente/dorian.js, .png y -cara.png"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
import mezcla as M
T = sys.argv[1]; G = M.G; PIEL = np.array((224, 168, 127.)); RUBIO = (176, 148, 102)
def lee_img(f, m='RGB'): return np.asarray(Image.open(f).convert(m)).astype(float).copy()
# cara: fuera la barba pintada; se quedan los lados de la nariz
a = lee_img(T + '/dorian0.png'); z = a[146:212, 312:540]; liso = np.median(a[60:210, 312:540].reshape(-1, 3), 0); a[146:212, 312:540] = liso
cab = a[2:146, 308:545]; osc = np.asarray(Image.fromarray(((cab.mean(2) < 138) * 255).astype('u1')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(5))) > 0; osc[100:] = 0
# el pelo moreno pintado en la frente pasa a mechones rubios tirantes hacia atrás
rg = np.random.default_rng(4); xs = np.arange(cab.shape[1]); v = np.interp(xs, np.arange(0, 240, 3), rg.normal(0, 1, 80)) * .07 + np.interp(xs, np.arange(0, 248, 8), rg.normal(0, 1, 31)) * .09; ys = np.arange(cab.shape[0])[:, None]; tono = .93 + v[None] + .04 * np.sin(ys / 17 + xs[None] / 29); cab[osc] = (np.array(RUBIO) * np.round(tono * 7)[..., None] / 7)[osc]; bor = osc & ~(np.asarray(Image.fromarray((osc * 255).astype('u1')).filter(ImageFilter.MinFilter(5))) > 0); cab[bor] *= .8
a[2:16, 103:114] = RUBIO
Image.fromarray(a.astype('u1')).save(T + '/dorian.png')
M.QUIEN['dorian'] = dict(de='dorian', pelo='lasalle', tinte=RUBIO, ropa='dorian', piel=tuple(liso), cara=(.935, .02, 1.045, -.35, 0), vol=(.95, .955, .93), gordo=-.06, brazo=-.04); M.PROPIA.add('dorian')
M.haz('dorian', T)
# melena de Lasalle, recortada: por debajo de las orejas el pelo se pega al cráneo y a la nuca
m = M.lee(open(G + 'dorian.js').read()); C = m['cuerpo']; r = M.reparte(m); hy = m['J'][5][1]; P = C['P']; s = r['pelo']; n0 = M.normales(P, C['I'], None); cr = P[r['craneo']]; c0 = np.array([0, hy + .09, cr[:, 2].mean()])
dc = cr - c0; rc = np.linalg.norm(dc, axis=1); dc /= rc[:, None]; h = P[s] - c0; rh = np.linalg.norm(h, axis=1); dh = h / rh[:, None]; base = np.array([rc[np.argsort(-(dc @ v))[:4]].mean() for v in dh])
y = P[s][:, 1] - hy; lado = 1 - M.paso(.10, .19, y); k = np.maximum(rh - base, 0); nuevo = base + .006 + np.minimum(k, .05) * (.66 - .36 * lado); P[s] = c0 + dh * np.where(rh > base, np.minimum(rh, nuevo), rh)[:, None]
q = P[s]; baja = np.maximum(.012 - (q[:, 1] - hy), 0); q[:, 1] += baja * .8; P[s] = q; N = C['N'] / 127 + (M.normales(P, C['I'], None) - n0) * .8; C['N'] = np.round(N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6) * 127); M.guarda(m, G + 'dorian.js')
# rasgos: cejas rubias y finas, ojos claros, sin sombra de barba y con bigote
c = lee_img(T + '/dorian-cara0.png', 'RGBA')
for i in range(8):
    x0, y0 = (i % 4) * 128, (i // 4) * 128; q = c[y0:y0 + 128, x0:x0 + 128]; A = q[..., 3] > 8; fil = A.any(1).nonzero()[0]; hueco = 0
    lum = q[..., :3].mean(2)
    for s in (slice(0, 64), slice(64, 128)):  # cada ceja es la primera mancha por arriba de su lado
        h = A[:, s]; ys = h.any(1).nonzero()[0]; y = ys[0]; cols = h.any(0).nonzero()[0]
        for k in cols:
            v = h[:, k].nonzero()[0]; fin = v[0]
            while fin + 1 < 128 and h[fin + 1, k] and fin - v[0] < 15 and (lum[fin + 1, s][k] < 95 or fin - v[0] < 5): fin += 1
            if v[0] > y + 14: continue
            n = fin - v[0] + 1; col = q[v[0]:fin + 1, s][:, k]; col[:, :3] = np.array((150, 116, 70)) * (.62 + .5 * np.clip(col[:, :3].mean(1, keepdims=True) / 70, 0, 1)); col[int(n * .62):, 3] = 0; q[v[0]:fin + 1, s][:, k] = col
for i in range(8, 16):
    x0, y0 = (i % 4) * 128, (i // 4) * 128; q = c[y0:y0 + 128, x0:x0 + 128]; r, g, b = q[..., 0], q[..., 1], q[..., 2]; labio = (q[..., 3] > 30) & ((r > g * 1.75) | (q[..., :3].mean(2) < 62) | (q[..., :3].mean(2) > 205) | ((i == 8) & (np.arange(128)[:, None] > 63) & (np.arange(128)[:, None] < 72) & (q[..., :3].mean(2) < 125))); lab = np.asarray(Image.fromarray((labio * 255).astype('u1')).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MaxFilter(3))) > 0
    q[..., 3] *= lab; ys, xs = lab.nonzero(); m = (xs.min() + xs.max()) / 2; w = (xs.max() - xs.min()) / 2 + 1; y = ys.min()
    im = Image.new('RGBA', (512, 512)); d = ImageDraw.Draw(im); K = 4
    for s in (-1, 1): d.polygon([(K * (m + s * 1.5), K * (y - 7)), (K * (m + s * w * .55), K * (y - 5.4)), (K * (m + s * w * .98), K * (y + 1.5)), (K * (m + s * w * .9), K * (y + 1.8)), (K * (m + s * w * .5), K * (y - 1)), (K * (m + s * 1.5), K * (y - 2.2))], fill=(104, 72, 38, 255))
    b_ = np.asarray(im.resize((128, 128), Image.LANCZOS)).astype(float); k = b_[..., 3:] / 255; q[..., :3] = np.where(k > 0, q[..., :3] * (1 - k) * (q[..., 3:] > 0) + b_[..., :3] * np.where(q[..., 3:] > 0, k, 1), q[..., :3]); q[..., 3] = np.maximum(q[..., 3], b_[..., 3])
Image.fromarray(c.clip(0, 255).astype('u1'), 'RGBA').save(G + 'dorian-cara.png', optimize=True)
