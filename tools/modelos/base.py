"""Cuerpo de partida: la malla humana CC0 de MakeHuman (paquete MPFB) con sus pesos de esqueleto."""
import gzip, json, os
import numpy as np
D = os.environ.get('MPFB', '/tmp/claude-0/s/013373170184/scratchpad/bl/mpfb/data') + '/'
_v, _f, _g, g = [], [], [], None
for l in open(D + '3dobjs/base.obj'):
    if l[0] == 'v' and l[1] == ' ': _v.append([float(t) for t in l.split()[1:4]])
    elif l[0] == 'g': g = l.split()[1]
    elif l[0] == 'f': _f.append([int(t.split('/')[0]) - 1 for t in l.split()[1:5]]); _g.append(g)
V0 = np.array(_v); F = np.array(_f); G = np.array(_g)
_grp = json.load(open(D + 'mesh_metadata/basemesh_vertex_groups.json'))
def group(n): return np.concatenate([np.arange(a, b + 1) for a, b in _grp[n]])
_w = json.load(open(D + 'rigs/standard/weights.game_engine.json'))['weights']
BONES = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'fingers_l', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r', 'fingers_r', 'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r', 'manga_l', 'manga_r', 'pelo_a', 'pelo_b']
B = {b: i for i, b in enumerate(BONES)}
W = np.zeros((len(V0), len(BONES)))
for b, l in _w.items():
    s = b[-2:]; t = b if b in B else 'fingers' + s if b.split('_')[0] in ('index', 'middle', 'ring', 'pinky') else 'hand' + s if b.startswith('thumb') else None
    if t:
        for i, x in l: W[i, B[t]] += x
W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
def target(name, k=1.0):
    d = np.zeros_like(V0)
    for l in gzip.open(D + 'targets/' + name + '.target.gz', 'rt'):
        if l[0] != '#' and l.strip(): p = l.split(); d[int(p[0])] = [float(t) for t in p[1:4]]
    return d * k
def body(sex='female', age='young', muscle='average', weight='average', extra=()):
    V = V0 + target(f'macrodetails/asian-{sex}-{age}') + target(f'macrodetails/universal-{sex}-{age}-{muscle}muscle-{weight}weight')
    for n, k in extra: V = V + target(n, k)
    return V
def joints(V):
    J = lambda n: V[group('joint-' + n)].mean(0); o = {'pelvis': J('pelvis'), 'spine_01': J('spine-4'), 'spine_02': J('spine-3'), 'spine_03': J('spine-2'), 'neck_01': J('neck'), 'head': J('head'), 'headtop': J('head-2')}
    for s in 'lr': o.update({f'clavicle_{s}': J(f'{s}-clavicle'), f'upperarm_{s}': J(f'{s}-shoulder'), f'lowerarm_{s}': J(f'{s}-elbow'), f'hand_{s}': J(f'{s}-hand'), f'fingers_{s}': J(f'{s}-finger-3-1'), f'tip_{s}': J(f'{s}-finger-3-4'), f'thigh_{s}': J(f'{s}-upper-leg'), f'calf_{s}': J(f'{s}-knee'), f'foot_{s}': J(f'{s}-ankle'), f'ball_{s}': J(f'{s}-foot-1'), f'toe_{s}': J(f'{s}-foot-2')})
    return o
if __name__ == '__main__':
    V = body(); print(V[:13380].min(0), V[:13380].max(0))
    for k, v in joints(V).items(): print(k, v.round(2))
