// Constructor de geometría estática con colores por vértice; une todo en pocas mallas.
import * as THREE from '../vendor/three.module.min.js';
import { rng } from './util.js';

const cache = new Map(), rnd = rng(77);
const geo = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), NM = new THREE.Matrix3(), V = new THREE.Vector3(), E = new THREE.Euler(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), C = new THREE.Color();

// Dos caras en el mismo plano parpadean. Al construir, la pieza que se puso después se adelanta unos milímetros en ese lado.
const EJES = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], JUNTO = 0.0065, PASO = 0.009, hondo = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]));
function separa(cajas) {
  const G = new Map(), ve = (e, i) => [e[i * 4], e[i * 4 + 1], e[i * 4 + 2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sat = (A, B) => { for (const [e, X, Y] of [[A.u, A, B], [A.v, A, B], [B.u, B, A], [B.v, B, A]]) { const r = Math.abs(dot(X.u, e)) * X.a + Math.abs(dot(X.v, e)) * X.b + Math.abs(dot(Y.u, e)) * Y.a + Math.abs(dot(Y.v, e)) * Y.b, d = Math.abs(dot([Y.c[0] - X.c[0], Y.c[1] - X.c[1], Y.c[2] - X.c[2]], e)); if (d > r - 0.004) return false; } return true; };
  for (const q of cajas) {
    const e = q.m, L = [0, 1, 2].map((i) => Math.hypot(e[i * 4], e[i * 4 + 1], e[i * 4 + 2])); if (Math.min(...L) < 0.004) continue; const U = [0, 1, 2].map((i) => ve(e, i).map((v) => v / L[i])), c = [e[12] + e[4] / 2, e[13] + e[5] / 2, e[14] + e[6] / 2];
    for (const [i, j, k] of EJES) for (const s of [1, -1]) {
      const n = U[i].map((v) => v * s); if (n[1] < -0.9) continue; const F = { n, u: U[j], v: U[k], a: L[j] / 2, b: L[k] / 2, c: c.map((v, t) => v + (n[t] * L[i]) / 2), q, col: q.col }; let d = dot(F.c, n), mas = 0; const kn = n.map((v) => Math.round(v * 50)).join(), di = d;
      for (let w = 0; w < 9; w++) { let ch = null; const b0 = Math.floor(d / 0.05); for (const b of [b0 - 1, b0, b0 + 1]) { const l = G.get(kn + '|' + b); if (l) for (const O of l) if (Math.abs(O.d - d) < JUNTO && O.q !== q && (hondo(O.col, F.col) > 0.03 || O.q.k !== q.k) && dot(O.n, n) > 0.9995 && sat(O, F) && (!ch || O.d > ch.d)) ch = O; } if (!ch) break; d = ch.d + PASO; }
      F.d = d; mas = d - di; const kk = kn + '|' + Math.floor(d / 0.05); let l = G.get(kk); if (!l) G.set(kk, (l = [])); l.push(F);
      if (mas) for (let t = 0; t < 24; t++) { const g = i === 0 ? CAJA.x[t] : i === 1 ? CAJA.y[t] : CAJA.z[t]; if (g === s) { const o = (q.b + t) * 3; q.p.pos[o] += n[0] * mas; q.p.pos[o + 1] += n[1] * mas; q.p.pos[o + 2] += n[2] * mas; } }
    }
  }
}
const CAJA = { x: [], y: [], z: [] }; { const g = new THREE.BoxGeometry(1, 1, 1).attributes.position; for (let i = 0; i < 24; i++) { CAJA.x.push(Math.sign(g.getX(i))); CAJA.y.push(Math.sign(g.getY(i))); CAJA.z.push(Math.sign(g.getZ(i))); } }

export class Mesher {
  constructor(cell = 0) { this.cell = cell; this.stack = [new THREE.Matrix4()]; this.parts = new Map(); this.jitter = 0.05; this.mat = 'base'; this.cajas = []; }
  get top() { return this.stack[this.stack.length - 1]; }
  at(x, y, z, ry, fn, rx = 0, rz = 0, sc = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sc, sc, sc));
    this.stack.push(this.top.clone().multiply(m)); fn(this); this.stack.pop(); return this;
  }
  add(g, color, x = 0, y = 0, z = 0, o = {}) {
    const r = o.r || [0, 0, 0], s = o.s || [1, 1, 1];
    M.compose(P.set(x, y, z), Q.setFromEuler(E.set(r[0], r[1], r[2], 'YXZ')), S.set(s[0], s[1], s[2])); M2.multiplyMatrices(this.top, M); NM.getNormalMatrix(M2);
    const e = M2.elements, key = (o.mat || this.mat) + (this.cell ? `|${Math.floor(e[12] / this.cell)},${Math.floor(e[14] / this.cell)}` : '');
    let p = this.parts.get(key); if (!p) this.parts.set(key, (p = { pos: [], nor: [], col: [], uv: [], idx: [] }));
    const base = p.pos.length / 3, a = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, j = 1 + (rnd() - 0.5) * 2 * (o.j ?? this.jitter), vc = g.attributes.color;
    C.set(color); if (this.caja) { this.caja = 0; this.cajas.push({ p, b: base, m: M2.elements.slice(), col: [C.r, C.g, C.b], k: key }); }
    for (let i = 0; i < a.count; i++) {
      V.fromBufferAttribute(a, i).applyMatrix4(M2); p.pos.push(V.x, V.y, V.z);
      V.fromBufferAttribute(n, i).applyMatrix3(NM).normalize(); p.nor.push(V.x, V.y, V.z);
      const k = vc ? vc.getX(i) : 1; p.col.push(C.r * j * k, C.g * j * k, C.b * j * k);
      uv ? p.uv.push(uv.getX(i), uv.getY(i)) : p.uv.push(0, 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) p.idx.push(base + g.index.getX(i)); else for (let i = 0; i < a.count; i++) p.idx.push(base + i);
    return this;
  }
  // y = base de la pieza
  box(w, h, d, c, x = 0, y = 0, z = 0, o) { this.caja = 1; return this.add(geo('box', () => new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)), c, x, y, z, { ...o, s: [w, h, d] }); }
  tube(rb, rt, h, c, x = 0, y = 0, z = 0, o = {}) { const n = o.n || 8; return this.add(geo(`tube${rb.toFixed(3)},${rt.toFixed(3)},${n}`, () => new THREE.CylinderGeometry(rt, rb, 1, n).translate(0, 0.5, 0)), c, x, y, z, { ...o, s: [1, h, 1] }); }
  sph(r, c, x = 0, y = 0, z = 0, o = {}) { const n = o.n || 10, s = o.s || [1, 1, 1]; return this.add(geo('sph' + n, () => new THREE.SphereGeometry(1, n, Math.max(5, (n * 0.7) | 0))), c, x, y, z, { ...o, s: s.map((v) => v * r) }); }
  rock(r, c, x, y, z, o = {}) {
    const k = o.k ?? (rnd() * 6) | 0;
    return this.add(geo('rock' + k, () => { const g = new THREE.IcosahedronGeometry(1, 1), q = g.attributes.position, h = rng(k + 5), m = new Map(); for (let i = 0; i < q.count; i++) { const id = [q.getX(i), q.getY(i), q.getZ(i)].map((v) => v.toFixed(2)).join(); if (!m.has(id)) m.set(id, 0.78 + h() * 0.42); const f = m.get(id); q.setXYZ(i, q.getX(i) * f, q.getY(i) * f * 0.8, q.getZ(i) * f); } g.computeVertexNormals(); return g; }), c, x, y, z, { ...o, r: o.r || [0, rnd() * 6, 0], s: (o.s || [1, 1, 1]).map((v) => v * r) });
  }
  // cubierta japonesa: dos aguas curvas con teja acanalada
  roof(w, d, h, c, x = 0, y = 0, z = 0, o = {}) {
    const key = `roof${w},${d},${h},${o.lift ?? 0.35},${o.flat ? 1 : 0}`;
    const g = geo(key, () => {
      const pos = [], idx = [], cols = Math.round(w / 0.17), rows = 6, lift = o.lift ?? 0.35;
      for (const sd of [1, -1]) {
        const b = pos.length / 3;
        for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
          const t = j / rows, u = (i / cols) * 2 - 1, yy = h * (1 - t) * (1 - 0.32 * t) + lift * Math.pow(Math.abs(u), 5) * t * t;
          pos.push(u * (w / 2) * (1 + 0.02 * t), yy + (o.flat ? 0 : i % 2 ? 0.055 : 0), sd * t * (d / 2));
        }
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = b + j * (cols + 1) + i, k = a + cols + 1; sd > 0 ? idx.push(a, k, a + 1, a + 1, k, k + 1) : idx.push(a, a + 1, k, a + 1, k + 1, k); }
      }
      const n = pos.length / 3, m = idx.length; // cara inferior
      for (let i = 0; i < n; i++) pos.push(pos[i * 3], pos[i * 3 + 1] - 0.16, pos[i * 3 + 2]);
      for (let i = 0; i < m; i += 3) idx.push(idx[i] + n, idx[i + 2] + n, idx[i + 1] + n);
      const edge = (a, b) => idx.push(a, a + n, b, b, a + n, b + n, a, b, a + n, b, b + n, a + n);
      for (const b of [0, n / 2]) { for (let i = 0; i < cols; i++) edge(b + rows * (cols + 1) + i, b + rows * (cols + 1) + i + 1); for (let j = 0; j < rows; j++) { edge(b + j * (cols + 1), b + (j + 1) * (cols + 1)); edge(b + j * (cols + 1) + cols, b + (j + 1) * (cols + 1) + cols); } }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); const f = q.toNonIndexed(); f.computeVertexNormals(); return f;
    });
    this.add(g, c, x, y, z, { j: 0.03 });
    if (!o.noRidge) { const rc = o.ridge || '#3b4454'; this.box(w + 0.1, 0.26, 0.34, rc, x, y + h - 0.05, z); for (const s of [-1, 1]) this.box(0.22, 0.42, 0.42, rc, x + s * (w / 2 + 0.06), y + h - 0.05, z); }
    return this;
  }
  gable(w, h, t, c, x, y, z, ry = 0) { // triángulo de hastial
    const g = geo(`gab${w},${h}`, () => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.quadraticCurveTo(w * 0.2, h * 0.3, 0, h); s.quadraticCurveTo(-w * 0.2, h * 0.3, -w / 2, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }).translate(0, 0, -0.05); });
    return this.add(g, c, x, y, z, { r: [0, ry, 0], s: [1, 1, t / 0.1] });
  }
  build(mats, { cast = true, receive = true } = {}) {
    const g = new THREE.Group(); separa(this.cajas); this.cajas = [];
    for (const [key, p] of this.parts) {
      const b = new THREE.BufferGeometry(), k = key.split('|')[0];
      b.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3)); b.setAttribute('normal', new THREE.Float32BufferAttribute(p.nor, 3)); b.setAttribute('color', new THREE.Float32BufferAttribute(p.col, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2)); b.setIndex(p.idx);
      const m = new THREE.Mesh(b, mats[k]); m.castShadow = cast && k !== 'glow' && k !== 'luz' && k !== 'sign'; m.receiveShadow = receive; m.userData.mat = k; g.add(m);
    }
    return g;
  }
}

// Atlas de carteles pintados
const AT = 2048; let actx, ax = 4, ay = 4, ah = 0;
export let signTex;
export function initSigns() { const c = document.createElement('canvas'); c.width = c.height = AT; actx = c.getContext('2d'); signTex = new THREE.CanvasTexture(c); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = 4; ax = ay = 4; ah = 0; }
export function drawSign(w, h, draw) { // devuelve geometría de plano con UV del atlas
  if (ax + w + 4 > AT) { ax = 4; ay += ah + 4; ah = 0; }
  actx.save(); actx.translate(ax, ay); actx.beginPath(); actx.rect(0, 0, w, h); actx.clip(); draw(actx, w, h); actx.restore();
  const g = new THREE.PlaneGeometry(1, 1), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ax + uv.getX(i) * w) / AT, 1 - (ay + (1 - uv.getY(i)) * h) / AT);
  ax += w + 4; ah = Math.max(ah, h); return g;
}
export function textSign(text, { v = false, bg = '#f6efdc', fg = '#26324a', size = 60, font = 'DotGothic16', pad = 14, border } = {}) {
  const n = [...text].length, w = v ? size + pad * 2 : size * n + pad * 2, h = v ? size * n * 1.04 + pad * 2 : size + pad * 2;
  return drawSign(Math.ceil(w), Math.ceil(h), (x, W, H) => {
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, W, H); } if (border) { x.strokeStyle = border; x.lineWidth = 5; x.strokeRect(4, 4, W - 8, H - 8); }
    x.fillStyle = fg; x.font = `${size}px "${font}", serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    v ? [...text].forEach((c, i) => x.fillText(c, W / 2, pad + size * 1.04 * (i + 0.52))) : [...text].forEach((c, i) => x.fillText(c, pad + size * (i + 0.5), H / 2 + 2));
  });
}
