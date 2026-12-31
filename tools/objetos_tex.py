# Texturas de los objetos: 512 px y webp. python3 tools/objetos_tex.py <carpeta de modelos> <destino>
import json, sys, glob, os
from PIL import Image
src, out = sys.argv[1:3]; tot = 0
for f in glob.glob(src + '/*.tex.json'):
    d = json.load(open(f))
    for t in sorted(set(d['usa'])):
        im = Image.open(f"{src}/{d['de']}/textures/{t}").convert('RGB'); q = 512
        im = im.resize((q, q), Image.LANCZOS); o = f"{out}/{os.path.splitext(t)[0].replace('_1k', '')}.webp"; im.save(o, quality=84 if 'nor' in t else 80, method=6); tot += os.path.getsize(o)
print(tot // 1024, 'KB')
