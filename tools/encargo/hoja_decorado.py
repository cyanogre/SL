# Junta las hojas de decorado de ChatGPT en cuadros/decorado.webp. python3 tools/encargo/hoja_decorado.py <carpeta de salida de va.sh>
import sys, os
from PIL import Image, ImageOps
O = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'cuadros'); L = Image.new('RGB', (2048, 2048), '#6b5a48')
def trozos(n, c, f, w, h):
    m = Image.open(f'{O}/{n}.d/{n}.png').convert('RGB'); a, b = m.width / c, m.height / f; r = 6
    return [ImageOps.fit(m.crop((int(i * a) + r, int(j * b) + r, int((i + 1) * a) - r, int((j + 1) * b) - r)), (w, h), Image.LANCZOS) for j in range(f) for i in range(c)]
for k, n in enumerate(['carteles', 'papeles']):
    for i, t in enumerate(trozos(n, 4, 2, 256, 340)): L.paste(t, (i * 256, k * 340))
j = 0
for n in ['cuadros', 'superficies', 'calle']:
    for t in trozos(n, 3, 2, 340, 340): L.paste(t, ((j % 6) * 340, 680 + (j // 6) * 340)); j += 1
L.save(f'{D}/decorado.webp', quality=86, method=6)
