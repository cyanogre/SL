#!/usr/bin/env python3
"""Objetos y texturas de los menús, con ChatGPT: los iconos de los bolsillos, el papel, el cuero, la caja de diálogo, el bolsillo y la tira de las respuestas.
Uso: python3 tools/encargo/menus.py <carpeta> [nombres]   pide las hojas que falten, de tres en tres
     python3 tools/encargo/menus.py --monta <carpeta>      recorta y deja menus/*.webp, js/pintados.js y menus/menus.css"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ESTILO = 'Hand-made coloured pencil and gouache on paper, visible hatching, slightly uneven dark brown ink outline, rich volume with one warm light from the upper left, muted autumn palette (walnut, ochre, bottle green, brick red, faded teal, cream), 1986, film-noir adventure game. NOT flat vector, NOT emoji, NOT glossy 3D render.'
HOJA = """Use your image generation tool to create ONE square image, 1024x1024 or larger, and save it as hoja.png in the current directory. Do not write code to draw it.
It is a sheet of sixteen inventory objects in a strict 4x4 grid on a perfectly flat pure green background (#00FF00), no shadows on the green, no grid lines, no text, no numbers. Each object is alone, centred in its own cell, fills about 75% of the cell and never touches the neighbouring cells. Nothing green of that hue inside the objects.
Style of every object: """ + ESTILO + """ Each object must be recognisable at 48 pixels: a clear silhouette, seen slightly from above at three quarters, believable worn details.
Order, left to right, top to bottom:
"""
TEX = """Use your image generation tool to create ONE image and save it as hoja.png in the current directory. Do not write code to draw it. No text, no letters, no logo, no watermark.
Style: """ + ESTILO + '\n'
H = {
 'comida': [('cafe', 'a paper cup of takeaway coffee with a lid, a little steam'), ('bocadillo', 'a tuna baguette sandwich half wrapped in paper'), ('hamburguesa', 'a diner hamburger with lettuce and melted cheese'), ('tarta', 'a slice of pumpkin pie with cream'), ('chocolate', 'a chocolate bar, wrapper torn open'), ('manzana', 'a red apple with a leaf'), ('setas', 'three wild shiitake mushrooms with brown caps'), ('moras', 'a handful of blackberries'), ('castanas', 'three chestnuts, one still in its spiky husk'), ('guiso', 'an earthenware bowl of fish stew with a spoon'), ('asado', 'a whole grilled fish on a plate with lemon'), ('revuelto', 'a small frying pan with scrambled eggs and mushrooms'), ('compota', 'a glass jar of apple compote with a cloth lid'), ('cebo', 'a rusty bait tin with earthworms and soil'), ('termo', 'a dented green-and-steel thermos flask'), ('petaca', 'a pewter hip flask engraved with an anchor')],
 'material': [('tabla', 'two rough wooden planks tied together'), ('clavos', 'a small cardboard box of nails spilling open'), ('pintura', 'a paint tin with teal drips and a brush'), ('lena', 'a small bundle of split firewood'), ('chatarra', 'scrap metal: a bent gear, a spring and a bolt'), ('tela', 'a folded piece of red curtain fabric'), ('bujia', 'an old spark plug'), ('bota', 'one soaked old leather boot'), ('sedal', 'a wooden spool of braided fishing line'), ('farol', 'a brass fishing lantern, lit'), ('nasa', 'a wicker lobster pot'), ('forro', 'a folded sheepskin coat lining'), ('vidrio', 'a piece of pale turquoise sea glass'), ('concha', 'a ribbed scallop shell'), ('moneda', 'a worn old silver coin'), ('crisantemo', 'one yellow chrysanthemum with its stem')],
 'cosas': [('carta', 'a cream envelope with a red stamp and a red wax mark'), ('llave306', 'a brass hotel key with an oval brown wooden fob'), ('llave307', 'a tarnished brass hotel key with an oval black fob, scratched'), ('transistor', 'a 1960s pocket transistor radio, leather and brass, antenna out'), ('bobina', 'an open reel of magnetic tape'), ('llavero', 'an iron cabin key on a string with a cork float'), ('mechero', 'a silver flip lighter'), ('etiqueta', 'a folded programme of a jazz club with a drawing of a trumpet, no letters'), ('partitura', 'a stained sheet of music, only staves and notes'), ('reina', 'a black chess queen'), ('cuentakm', 'a round car odometer dial'), ('metronomo', 'a wooden pyramid metronome'), ('libreta', 'a small green notebook with an elastic band and a pencil'), ('disco', 'a black vinyl record half out of a plain red sleeve'), ('postal', 'a worn seaside picture postcard, no letters'), ('papel', 'a folded handwritten note, illegible scribbles')],
 'util': [('caja', 'a red metal toolbox, open, tools inside'), ('cana', 'a bamboo fishing rod with a brass reel and a hook'), ('linterna', 'a 1970s metal torch, lit'), ('camara', 'a 1970s instant camera'), ('botas', 'a pair of dark green rubber boots'), ('pala', 'a short spade with a wooden handle'), ('hacha', 'a hand axe with a worn handle'), ('bici', 'a green bicycle with a bell'), ('ganzuas', 'a ring of lockpicks on a leather roll'), ('cizalla', 'red-handled bolt cutters'), ('inglesa', 'an adjustable spanner'), ('walkie', 'a 1970s walkie-talkie with antenna'), ('lancha', 'a small white-and-blue wooden motorboat'), ('gorra', 'a navy captain cap'), ('cinta', 'a compact cassette, no letters'), ('llavedoble', 'a bunch of old keys on an iron ring')],
 'juegos': [('b-cana', 'an old brass beer tap tower with a dark wooden handle'), ('b-bourbon', 'a bottle of amber bourbon whiskey with a blank cream label and a cork'), ('b-vino', 'a dark bottle of red wine with a blank cream label'), ('b-cafe', 'an enamel coffee pot, brick red, with a long spout'), ('b-trapo', 'a folded striped bar cloth'), ('b-campana', 'a small brass counter bell'), ('b-bote', 'a glass tip jar with coins and two rolled banknotes'), ('b-bandeja', 'a round metal waiter tray with two empty glasses'), ('j-ganzua', 'one single long steel lockpick with a curved tip and a wooden handle, lying horizontally, the tip pointing left'), ('j-tensor', 'an L-shaped steel lock tension wrench'), ('j-piedra', 'one flat oval grey skipping stone, wet'), ('j-carrete', 'a brass fishing reel with a wooden crank, seen from the side'), ('j-anzuelo', 'a fish hook with a red feather lure'), ('j-nota', 'a small brass metronome pendulum weight'), ('j-tubo', 'one tall tin church organ pipe, vertical, with its mouth near the bottom'), ('j-corcho', 'a red and white cork fishing float')],
 'peces': [(k, t + ', side view facing left, whole body, scientific but hand-drawn') for k, t in [('sardina', 'a sardine'), ('jurel', 'a horse mackerel'), ('caballa', 'an Atlantic mackerel with its stripes'), ('abadejo', 'a pollock'), ('bacalao', 'a cod with chin barbel'), ('lenguado', 'a sole, flat, from above'), ('lubina', 'a sea bass'), ('calamar', 'a squid'), ('pulpo', 'an octopus'), ('congrio', 'a conger eel, slightly curved'), ('fletan', 'a halibut, flat, from above'), ('carpa', 'a golden carp'), ('trucha', 'a spotted brown trout'), ('anguila', 'a freshwater eel, curved'), ('lucio', 'a pike'), ('alcalde', 'a huge very old scarred catfish-like lake fish with a dignified tired face')]],
 'papel': 'A seamless tileable texture, square: old cream notebook paper seen flat from above, fine fibres, a few faint foxing spots, one barely visible coffee ring, very low contrast so that dark text stays perfectly readable on top. Average colour about #e9dfc6. Edge to edge, no border, no shadow.',
 'cuero': 'A seamless tileable texture, square: worn dark bottle-green and brown leather of an old detective notebook cover seen flat from above, fine grain, soft scuffs, low contrast, average colour about #3a2f26. Edge to edge, no seams, no stitching.',
 'caja': 'A wide horizontal image, 3:1 (or the widest available, with the object filling the width), on a perfectly flat pure green background (#00FF00): a dialogue box for a game. It is one sheet of cream paper with slightly irregular deckled edges, a thin hand-inked double line frame running parallel to the edge, small art-deco corner ornaments in brown ink and a strip of worn leather binding behind the paper, visible as an even narrow rim all around. The whole inside is EMPTY clean paper, very low contrast. Perfectly frontal, straight, symmetrical, no shadow on the green.',
 'bolsillo': 'A square image on a perfectly flat pure green background (#00FF00): one inventory slot for a game. It is a square felt-lined compartment of an old leather case: a stitched brown leather rim of even width with rounded corners, and inside it an EMPTY recess of cream-beige felt with a soft inner shadow at the top. Perfectly frontal, symmetrical, fills the image almost to the edges.',
 'tira': 'A very wide horizontal image on a perfectly flat pure green background (#00FF00): one answer button for a game. It is a single long strip of cream index-card paper, slightly irregular edges, a hand-inked thin line frame inside, a small punched hole with a reinforcing ring at the left end. EMPTY, no text, very low contrast, perfectly frontal and straight.',
}


def pide(O, n):
    d = f'{O}/{n}'; os.makedirs(d, exist_ok=True)
    if os.path.exists(d + '/hoja.png'): return 'ya ' + n
    h = H[n]; t = TEX + h if isinstance(h, str) else HOJA + '\n'.join(f'{i + 1}. {x[1]}' for i, x in enumerate(h))
    with open(d + '/log.txt', 'w') as lg:
        try: subprocess.run(['codex', 'exec', '-m', os.environ.get('CODEX_M', 'gpt-6-luna'), '-c', 'model_reasoning_effort="low"', '--skip-git-repo-check', '-s', 'workspace-write', '-'], cwd=d, input=t, text=True, stdout=lg, stderr=lg, timeout=900)
        except subprocess.TimeoutExpired: pass
    return ('bien ' if os.path.exists(d + '/hoja.png') else 'MAL ') + n


def recorta(i):
    """Quita el verde: lo que es claramente más verde que rojo y azul, con el borde suavizado y sin halo."""
    a = np.asarray(i.convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; k = np.clip((g - np.maximum(r, b) - 34) / 70, 0, 1); al = 1 - k
    a[..., 1] = np.minimum(g, np.maximum(r, b) + 12 * (1 - k)); return np.dstack([a, al * 255]).clip(0, 255).astype(np.uint8)


def tesela(i):
    """Iguala la luz y cruza los bordes: la textura se repite sin que se vea la junta."""
    a = np.asarray(i).astype(float); a = a - nd.gaussian_filter(a, (70, 70, 0), mode='reflect') + a.mean((0, 1)); n = a.shape[0]; k = n // 5; r = np.linspace(0, 1, k)[:, None, None]
    for _ in range(2): b = a[:n - k].copy(); b[:k] = a[:k] * r + a[n - k:] * (1 - r); a = b.transpose(1, 0, 2)
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def objetos(f, ids, S):
    a = recorta(Image.open(f)); H_, W = a.shape[:2]; lab, n = nd.label(nd.binary_dilation(a[..., 3] > 90, iterations=max(2, W // 250))); cs = nd.center_of_mass(a[..., 3] > 90, lab, range(1, n + 1)); q = {}
    for j, (cy, cx) in enumerate(cs): q.setdefault(min(3, int(cy / H_ * 4)) * 4 + min(3, int(cx / W * 4)), []).append(j + 1)
    for c, (k, _) in enumerate(ids):
        m = np.isin(lab, q.get(c, [])); b = a.copy(); p = a.astype(int)
        if k == 'linterna': m &= ~((p[..., 1] - p[..., 0] > -8) & (p[..., 1] > 120) & (p[..., 1] - p[..., 2] > 50))  # el haz se mezcló con el verde
        b[..., 3] = np.where(m, b[..., 3], 0); ys, xs = np.where(b[..., 3] > 90)
        if len(xs) < 400: print('vacío', k); continue
        o = Image.fromarray(b).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); pez = W_[k] if k in W_ else 0; w, h = (200, 113) if pez else (144, 144); o.thumbnail((w - 8, h - 8), Image.LANCZOS); t = Image.new('RGBA', (w, h)); t.alpha_composite(o, ((w - o.width) // 2, (h - o.height) // 2)); t.save(f'{R}/menus/{k}.webp', quality=86, method=6); S.append(k)


W_ = {k: 1 for k, _ in H['peces']}
if __name__ == '__main__':
    if sys.argv[1] != '--monta':
        O = os.path.abspath(sys.argv[1])
        with ThreadPoolExecutor(3) as e:
            for r in e.map(lambda n: pide(O, n), sys.argv[2:] or H): print(r, flush=True)
        sys.exit()
    O, S, V = sys.argv[2], [], []; os.makedirs(R + '/menus', exist_ok=True)
    for n, h in H.items():
        f = f'{O}/{n}/hoja.png'
        if not os.path.exists(f): continue
        if not isinstance(h, str): objetos(f, h, S); continue
        if n in ('papel', 'cuero'): i = Image.open(f).convert('RGB'); m = min(i.size); i = tesela(i.crop((0, 0, m, m)).resize((800, 800), Image.LANCZOS))
        else: i = Image.fromarray(recorta(Image.open(f))); i = i.crop(i.getchannel('A').point(lambda v: 255 * (v > 90)).getbbox()); i.thumbnail((1200 if n != 'bolsillo' else 256, 1200), Image.LANCZOS)
        if n == 'tira': q = i.width // 9; i.paste(i.crop((i.width - q, 0, i.width, i.height)).transpose(Image.FLIP_LEFT_RIGHT), (0, 0))  # sin agujero: ahí va el número
        i.save(f'{R}/menus/t-{n}.webp', quality=84, method=6); V.append(n); print(n, i.size)
    open(R + '/js/pintados.js', 'w').write('// Objetos que ya tienen dibujo en menus/ (lo escribe tools/encargo/menus.py --monta); el resto usa el icono a tinta\nexport const PINTADOS = new Set(' + json.dumps(sorted(set(S))) + ');\n')
    open(R + '/menus/menus.css', 'w').write('/* lo escribe tools/encargo/menus.py --monta */\n:root { ' + ' '.join(f'--t-{n}: url(../menus/t-{n}.webp);' for n in V) + ' }\n'); print(len(S), 'objetos')
