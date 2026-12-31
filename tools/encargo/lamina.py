# Junta lo que ha pintado ChatGPT: cuadros/lamina.webp (paredes y texturas del juego) y cuadros/*.webp (los que se miran de cerca). python3 tools/encargo/lamina.py <carpeta de salida de va.sh>
import sys, os
from PIL import Image, ImageOps, ImageStat
O = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'cuadros'); os.makedirs(D, exist_ok=True)
A = lambda n: Image.open(f'{O}/{n}.d/{n}.png').convert('RGB')
L = Image.new('RGB', (1024, 1024), '#6b5a48')
def gris(n, lado, b, pos, media=206):  # textura que se repite: gris, clara, y con el borde continuado para que no se vea la junta
    s = lado - 2 * b; m = ImageOps.autocontrast(ImageOps.grayscale(A(n)).resize((s, s), Image.LANCZOS), cutoff=1); k = ImageStat.Stat(m).mean[0]; c = {'papel': 0.62, 'corredor': 0.62, 'madera': 0.26}.get(n, 0.42); m = m.point(lambda v: max(0, min(255, int(media + (v - k) * c))))
    t = Image.new('L', (lado, lado)); [t.paste(m, (b + i * s, b + j * s)) for i in (-1, 0, 1) for j in (-1, 0, 1)]; L.paste(t.convert('RGB'), pos)
gris('papel', 512, 16, (0, 0)); gris('tapiz', 256, 16, (512, 0)); gris('madera', 256, 16, (768, 0)); gris('corredor', 256, 16, (512, 256))
for n, x, y, w, h, corte in [('retrato', 768, 256, 192, 252, None), ('mar1', 0, 512, 256, 186, None), ('mar2', 256, 512, 256, 183, None), ('mar3', 512, 512, 256, 183, None), ('fotosbar', 768, 512, 252, 222, .755), ('retratoclara', 0, 712, 236, 256, None), ('lena', 256, 712, 204, 256, None), ('funda', 512, 712, 256, 256, None)]:
    m = A(n); m = m.crop((0, 0, int(m.width * corte), m.height)) if corte else m; m = ImageOps.fit(m, (w - 4, h - 4), Image.LANCZOS); L.paste(m.resize((w, h)), (x, y)); L.paste(m, (x + 2, y + 2))
L.save(f'{D}/lamina.webp', quality=88, method=6)
for n, t in [('retrato', 1000), ('retratoclara', 1000), ('fotosbar', 1200), ('lena', 900), ('funda', 800), ('mesa', 900)]:
    m = A(n); m.thumbnail((t, t), Image.LANCZOS); m.save(f'{D}/{n}.webp', quality=84, method=6)
