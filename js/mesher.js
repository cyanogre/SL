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

const LISO = { glow: 1, luz: 1, vista: 1, sign: 1, tallado: 1, neon: 1, cristal: 1 };
// caja unidad con las aristas matadas: los mismos 24 vértices y los huecos entre caras cosidos
function romo(a, b, c) {
  const g = new THREE.BoxGeometry(1, 1, 1); if (!(a + b + c)) return g.translate(0, 0.5, 0); const p = g.attributes.position, n = g.attributes.normal, I = [...g.index.array], E = [a, b, c], V = new Map(), q = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < 24; i++) { const s = [p.getX(i), p.getY(i), p.getZ(i)].map(Math.sign), e = [n.getX(i), n.getY(i), n.getZ(i)].findIndex((t) => Math.abs(t) > 0.5); V.set(e + ':' + s, i); p.setXYZ(i, ...s.map((t, k) => t * (0.5 - (k === e ? 0 : E[k])))); }
  const tri = (i, j, k) => { u.fromBufferAttribute(p, i); v.fromBufferAttribute(p, j).sub(u); w.fromBufferAttribute(p, k).sub(u); q.fromBufferAttribute(n, i).add(w.clone().set(n.getX(j) + n.getX(k), n.getY(j) + n.getY(k), n.getZ(j) + n.getZ(k))); v.cross(w).dot(q) > 0 ? I.push(i, j, k) : I.push(i, k, j); };
  for (let e = 0; e < 3; e++) { const f = (e + 1) % 3, h = (e + 2) % 3; for (const s of [-1, 1]) for (const t of [-1, 1]) { const P = (d) => { const r = []; r[e] = d; r[f] = s; r[h] = t; return r; }, A = V.get(f + ':' + P(-1)), B = V.get(f + ':' + P(1)), C = V.get(h + ':' + P(-1)), D = V.get(h + ':' + P(1)); tri(A, B, C); tri(B, D, C); } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(...[0, 1, 2].map((e) => V.get(e + ':' + [x, y, z]))); g.setIndex(I); return g.translate(0, 0.5, 0);
}

export class Mesher {
  static total = 0;
  constructor(cell = 0) { this.cell = cell; this.stack = [new THREE.Matrix4()]; this.parts = new Map(); this.jitter = 0.05; this.mat = 'base'; this.cajas = []; }
  get top() { return this.stack[this.stack.length - 1]; }
  // apunta un asiento en la postura actual; quien construye la malla lo pasa a coordenadas del mundo
  asiento(w, h, e = null, r = 0, x = 0, z = 0, ry = 0, f = 0.21, b = -0.26) { const m = this.top.elements, a = Math.atan2(m[8], m[10]); (this.as ||= []).push({ x: m[12] + m[0] * x + m[8] * z, y: m[13], z: m[14] + m[2] * x + m[10] * z, ry: a + ry, w, h, e, r, f, b }); }
  // peldaño: lo que se dibuja también se pisa. alto = cota de la huella en la postura actual
  paso(w, alto, d, x = 0, z = 0) { const m = this.top.elements; (this.pasos ||= []).push({ x: m[12] + m[0] * x + m[8] * z, y: m[13] + alto, z: m[14] + m[2] * x + m[10] * z, ry: Math.atan2(m[8], m[10]), w, d }); }
  at(x, y, z, ry, fn, rx = 0, rz = 0, sc = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sc, sc, sc));
    if (this.stack.length === 1) this.num = ++Mesher.total; this.stack.push(this.top.clone().multiply(m)); fn(this); this.stack.pop(); if (this.stack.length === 1) this.num = 0; return this;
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
    if (globalThis.LIBRO) globalThis.LIBRO.push({ q: this, n: this.num || 0, m: M2.elements.slice(), g, c: color, mat: o.mat || this.mat }); // sólo en tests/apoyos.mjs
    return this;
  }
  // y = base de la pieza
  // los cantos van matados: cada cara se encoge y la luz gira en la arista. canto: cuánto (0 lo deja vivo)
  box(w, h, d, c, x = 0, y = 0, z = 0, o) {
    this.caja = 1; const l = Math.min(w, h, d), k = Mesher.basto ? 0 : o?.canto ?? (l < 0.02 || LISO[o?.mat] ? 0 : Math.min(this.canto ?? 0.022, l * 0.2)), q = [w, h, d].map((v) => Math.min(0.45, Math.round((k / v) * 200) / 200));
    return this.add(geo('box' + q, () => romo(...q)), c, x, y, z, { ...o, s: [w, h, d] });
  }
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
  // muro con textura repetida (ladrillo, tablón, sillar…); mira hacia +z
  pared(tx, w, h, c, x = 0, y = 0, z = 0, ry = 0, o = {}) {
    const g = geo(`par${tx},${w.toFixed(2)},${h.toFixed(2)}`, () => { const T = texturas[tx], P = [], U = [], N = [], I = []; for (let y0 = 0; y0 < h - 1e-3; y0 += T.m) for (let x0 = 0; x0 < w - 1e-3; x0 += T.m) { const x1 = Math.min(w, x0 + T.m), y1 = Math.min(h, y0 + T.m), b = P.length / 3, fu = (x1 - x0) / T.m, fv = (y1 - y0) / T.m; P.push(x0 - w / 2, y0, 0, x1 - w / 2, y0, 0, x1 - w / 2, y1, 0, x0 - w / 2, y1, 0); U.push(T.u0, T.v0, T.u0 + (T.u1 - T.u0) * fu, T.v0, T.u0 + (T.u1 - T.u0) * fu, T.v0 + (T.v1 - T.v0) * fv, T.u0, T.v0 + (T.v1 - T.v0) * fv); for (let i = 0; i < 4; i++) N.push(0, 0, 1); I.push(b, b + 1, b + 2, b, b + 2, b + 3); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); return q; });
    return this.add(g, c, x, y, z, { mat: texturas[tx].lam ? 'lamina' : 'sign', j: 0, r: [o.rx || 0, ry, o.rz || 0] });
  }
  // cuadro o foto de la lámina, centrado en x y apoyado en y; mira hacia +z
  lamina(k, w, h, x = 0, y = 0, z = 0, c = '#ffffff') {
    const [a, b, p, q, hoja] = LAMINA[k], e = 2, T = hoja ? 2048 : 1024; return this.add(geo('lam' + k, () => { const g = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (a + e + u.getX(i) * (p - 2 * e)) / T, 1 - (b + e + (1 - u.getY(i)) * (q - 2 * e)) / T); return g; }), c, x, y, z, { mat: hoja ? 'lamina2' : 'lamina', j: 0, s: [w, h, 1] });
  }
  // caja con las cuatro caras texturadas y un alma ciega que da sombra
  bloque(tx, w, h, d, c, x = 0, y = 0, z = 0, o = {}) {
    this.box(w - 0.04, h, d - 0.04, o.alma || c, x, y, z, { j: 0 }); if (!o.sinF) this.pared(tx, w, h, c, x, y, z + d / 2, 0); if (!o.sinT) this.pared(tx, w, h, c, x, y, z - d / 2, Math.PI); this.pared(tx, d, h, c, x + w / 2, y, z, Math.PI / 2); this.pared(tx, d, h, c, x - w / 2, y, z, -Math.PI / 2); return this;
  }
  // tejado a dos aguas con la cumbrera a lo largo de x
  aguas(w, d, h, c, x = 0, y = 0, z = 0, o = {}) {
    const L = Math.hypot(d / 2, h), a = Math.atan2(h, d / 2), t = o.t ?? 0.16; for (const s of [1, -1]) this.at(x, y, z, s > 0 ? 0 : Math.PI, (m) => m.at(0, h, 0, 0, (m) => { m.box(w, t, L, o.canto || c, 0, -t, L / 2, { j: 0 }); m.at(0, 0.012, L / 2, 0, (m) => m.pared(o.tx || 'tejas', w, L, c, 0, 0, L / 2, 0, { rx: -Math.PI / 2 })); }, a)); this.box(w + 0.08, 0.14, 0.3, o.cumbre || o.canto || c, x, y + h - 0.06, z, { j: 0 }); return this;
  }
  hastial(w, h, c, x, y, z, ry = 0, t = 0.1) { const g = geo(`has${w},${h}`, () => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5); }); return this.add(g, c, x, y, z, { r: [0, ry, 0], s: [1, 1, t], j: 0 }); }
  build(mats, { cast = true, receive = true } = {}) {
    const g = new THREE.Group(); separa(this.cajas); this.cajas = [];
    for (const [key, p] of this.parts) {
      const b = new THREE.BufferGeometry(), k = key.split('|')[0];
      b.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3)); b.setAttribute('normal', new THREE.Float32BufferAttribute(p.nor, 3)); b.setAttribute('color', new THREE.Float32BufferAttribute(p.col, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2)); b.setIndex(p.idx);
      const m = new THREE.Mesh(b, mats[k]); m.castShadow = cast && k !== 'glow' && k !== 'luz' && k !== 'sign' && k !== 'tallado' && k !== 'lamina' && k !== 'lamina2' && k !== 'neon' && k !== 'cristal'; m.receiveShadow = receive; m.userData.mat = k; g.add(m);
    }
    return g;
  }
}

// Atlas de carteles pintados
const AT = 2048; let actx, ax = 4, ay = 4, ah = 0;
export let signTex, lamTex, lam2Tex;
// lo pintado para las paredes (cuadros/lamina.webp): x, y, ancho, alto en una hoja de 1024
export const LAMINA = { retrato: [768, 256, 192, 252], mar1: [0, 512, 256, 186], mar2: [256, 512, 256, 183], mar3: [512, 512, 256, 183], fotosbar: [768, 512, 252, 222], retratoclara: [0, 712, 236, 256], lena: [256, 712, 204, 256], funda: [512, 712, 256, 256],
  // cuadros/decorado.webp, hoja de 2048: carteles, papeles, estanterías y escaparates
  ferry: [0, 0, 256, 340, 2], jazz: [256, 0, 256, 340, 2], feria: [512, 0, 256, 340, 2], cine: [768, 0, 256, 340, 2], faroc: [1024, 0, 256, 340, 2], boxeo: [1280, 0, 256, 340, 2], radioc: [1536, 0, 256, 340, 2], cafe: [1792, 0, 256, 340, 2], calendario: [0, 340, 256, 340, 2], optotipo: [256, 340, 256, 340, 2], menu: [512, 340, 256, 340, 2], corcho: [768, 340, 256, 340, 2], anatomia: [1024, 340, 256, 340, 2], partitura: [1280, 340, 256, 340, 2], mareas: [1536, 340, 256, 340, 2], santa: [1792, 340, 256, 340, 2], tormenta: [0, 680, 340, 340, 2], puertoc: [340, 680, 340, 340, 2], boda: [680, 680, 340, 340, 2], tripulacion: [1020, 680, 340, 340, 2], carta: [1360, 680, 340, 340, 2], bodegon: [1700, 680, 340, 340, 2], vidriera: [0, 1020, 340, 340, 2], libros: [340, 1020, 340, 340, 2], discos: [680, 1020, 340, 340, 2], persa: [1020, 1020, 340, 340, 2], colcha: [1360, 1020, 340, 340, 2], tienda: [1700, 1020, 340, 340, 2], nacar: [0, 1360, 340, 340, 2], escaparate: [340, 1360, 340, 340, 2], sombreros: [680, 1360, 340, 340, 2], redes: [1020, 1360, 340, 340, 2], azulejo: [1360, 1360, 340, 340, 2], rasgados: [1700, 1360, 340, 340, 2] };
export function initSigns() { const c = document.createElement('canvas'); c.width = c.height = AT; actx = c.getContext('2d'); signTex = new THREE.CanvasTexture(c); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = 4; ax = ay = 4; ah = 0; for (const k in texturas) delete texturas[k]; pintaTexturas();
  lam2Tex = new THREE.TextureLoader().load(new URL('../cuadros/decorado.webp', import.meta.url).href); lam2Tex.colorSpace = THREE.SRGBColorSpace; lam2Tex.anisotropy = 4;
  lamTex = new THREE.TextureLoader().load(new URL('../cuadros/lamina.webp', import.meta.url).href); lamTex.colorSpace = THREE.SRGBColorSpace; lamTex.anisotropy = 4; for (const [k, m, a, b, l] of [['papel', 2, 0, 0, 512], ['tapiz', 0.9, 512, 0, 256], ['madera', 2.2, 768, 0, 256], ['corredor', 1.1, 512, 256, 256]]) texturas[k] = { m, lam: 1, u0: (a + 16) / 1024, u1: (a + l - 16) / 1024, v1: 1 - (b + 16) / 1024, v0: 1 - (b + l - 16) / 1024 }; }
export const texturas = {}; // fragmentos del atlas que se repiten: claros y neutros, para teñirlos con el color del vértice
function pintaTexturas() {
  const N = 256, T = (id, m, f) => { const r = rng(id.length * 31 + 7), g = drawSign(N, N, (x) => f(x, r)), u = g.attributes.uv, e = 0.6 / AT; texturas[id] = { m, u0: u.getX(0) + e, u1: u.getX(1) - e, v1: u.getY(0) - e, v0: u.getY(2) + e }; }, gr = (v) => { const k = Math.max(0, Math.min(255, v | 0)); return `rgb(${k},${k},${k})`; };
  const manchas = (x, r, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = r() < 0.6 ? `rgba(20,24,30,${a * r()})` : `rgba(255,250,235,${a * r()})`; x.beginPath(); x.ellipse(r() * N, r() * N, 8 + r() * 30, 6 + r() * 40, 0, 0, 7); x.fill(); } };
  T('ladrillo', 4, (x, r) => { x.fillStyle = gr(150); x.fillRect(0, 0, N, N); for (let j = 0; j < 16; j++) for (let i = -1; i < 7; i++) { const v = 214 + (r() - 0.5) * 62; x.fillStyle = gr(v); x.fillRect(i * 42.67 + (j % 2) * 21.3 + 1.5, j * 16 + 1.5, 39.6, 13); if (r() < 0.12) { x.fillStyle = gr(v - 45); x.fillRect(i * 42.67 + (j % 2) * 21.3 + 1.5, j * 16 + 1.5, 39.6, 13); } } manchas(x, r, 9, 0.12); });
  T('tablas', 4, (x, r) => { for (let j = 0; j < 12; j++) { const v = 226 + (r() - 0.5) * 26, y = (j * N) / 12; x.fillStyle = gr(v); x.fillRect(0, y, N, N / 12); x.fillStyle = gr(v - 78); x.fillRect(0, y + N / 12 - 3, N, 3); x.fillStyle = gr(v + 18); x.fillRect(0, y, N, 2); const q = r() * N; x.fillStyle = gr(v - 60); x.fillRect(q, y, 2, N / 12 - 2); } manchas(x, r, 7, 0.09); });
  T('tejas', 4, (x, r) => { x.fillStyle = gr(140); x.fillRect(0, 0, N, N); for (let j = 0; j < 16; j++) for (let i = -1; i < 11; i++) { const v = 208 + (r() - 0.5) * 70; x.fillStyle = gr(v); x.fillRect(i * 25.6 + (j % 2) * 12.8 + 1, j * 16, 23.6, 14); x.fillStyle = gr(v - 60); x.fillRect(i * 25.6 + (j % 2) * 12.8 + 1, j * 16 + 11.5, 23.6, 3); } });
  T('sillar', 4, (x, r) => { x.fillStyle = gr(142); x.fillRect(0, 0, N, N); for (let j = 0; j < 8; j++) { let q = -r() * 30; while (q < N) { const w = 34 + r() * 40, v = 206 + (r() - 0.5) * 56; x.fillStyle = gr(v); x.fillRect(q + 1.5, j * 32 + 1.5, w - 3, 29); x.fillStyle = gr(v + 22); x.fillRect(q + 1.5, j * 32 + 1.5, w - 3, 3); q += w; } } manchas(x, r, 10, 0.13); });
  T('revoco', 4, (x, r) => { x.fillStyle = gr(226); x.fillRect(0, 0, N, N); manchas(x, r, 34, 0.1); for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(40,40,46,.16)'; const a = r() * N; x.fillRect(a, 0, 2 + r() * 5, 30 + r() * 120); } x.strokeStyle = 'rgba(50,46,46,.35)'; for (let i = 0; i < 3; i++) { x.beginPath(); let a = r() * N, b = r() * N; x.moveTo(a, b); for (let k = 0; k < 6; k++) x.lineTo((a += (r() - 0.5) * 30), (b += r() * 18)); x.stroke(); } });
  T('chapa', 4, (x, r) => { for (let i = 0; i < 32; i++) { x.fillStyle = gr(i % 2 ? 224 : 168); x.fillRect(i * 8, 0, 8, N); } for (let j = 1; j < 3; j++) { x.fillStyle = gr(120); x.fillRect(0, j * 86, N, 3); } for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(120,70,40,${0.15 + r() * 0.3})`; x.fillRect(r() * N, r() * N, 4 + r() * 14, 8 + r() * 50); } });
  T('entarimado', 4, (x, r) => { for (let i = 0; i < 10; i++) { const v = 214 + (r() - 0.5) * 44; x.fillStyle = gr(v); x.fillRect(i * 25.6, 0, 24.4, N); x.fillStyle = gr(v - 80); x.fillRect(i * 25.6 + 24, 0, 1.8, N); for (let k = 0; k < 3; k++) { x.fillStyle = gr(v - 22); x.fillRect(i * 25.6 + 4 + r() * 16, r() * N, 1.4, 40 + r() * 60); } x.fillStyle = gr(v - 90); x.fillRect(i * 25.6, r() * N, 24, 2); } });
  T('damero', 2, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = gr((i + j) % 2 ? 236 : 86); x.fillRect(i * 64, j * 64, 64, 64); x.fillStyle = gr((i + j) % 2 ? 214 : 68); x.fillRect(i * 64, j * 64 + 61, 64, 3); } });
  T('papel', 2, (x, r) => { x.fillStyle = gr(216); x.fillRect(0, 0, N, N); for (let i = 0; i < 8; i++) { x.fillStyle = gr(i % 2 ? 226 : 200); x.fillRect(i * 32, 0, 32, N); x.fillStyle = gr(176); for (let j = 0; j < 8; j++) { x.beginPath(); x.ellipse(i * 32 + 16, j * 32 + (i % 2) * 16, 5, 9, 0, 0, 7); x.fill(); } } });
  T('alfombra', 2, (x) => { x.fillStyle = gr(196); x.fillRect(0, 0, N, N); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.save(); x.translate(i * 64 + 32, j * 64 + 32); x.rotate(0.785); x.fillStyle = gr(150); x.fillRect(-20, -20, 40, 40); x.fillStyle = gr(226); x.fillRect(-11, -11, 22, 22); x.fillStyle = gr(128); x.fillRect(-4, -4, 8, 8); x.restore(); } });
}
export function drawSign(w, h, draw) { // devuelve geometría de plano con UV del atlas
  if (ax + w + 4 > AT) { ax = 4; ay += ah + 4; ah = 0; }
  actx.save(); actx.translate(ax, ay); actx.beginPath(); actx.rect(0, 0, w, h); actx.clip(); draw(actx, w, h); actx.restore();
  const g = new THREE.PlaneGeometry(1, 1), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ax + uv.getX(i) * w) / AT, 1 - (ay + (1 - uv.getY(i)) * h) / AT);
  ax += w + 4; ah = Math.max(ah, h); return g;
}
export const LETRA = 'Special Elite';
export function rotulo(t, { fg = '#f3e3bd', bg = '#26282c', size = 60, pad = 16, w, borde, luz, font = LETRA } = {}) { // letrero de una línea con ancho medido; devuelve [geometría, proporción]
  actx.font = `${size}px "${font}", serif`; const W = Math.ceil(w || actx.measureText(t).width + pad * 2), H = Math.ceil(size + pad * 1.3); return [drawSign(W, H, (x) => { if (bg) { x.fillStyle = bg; x.fillRect(0, 0, W, H); } if (borde) { x.strokeStyle = borde; x.lineWidth = 5; x.strokeRect(5, 5, W - 10, H - 10); } x.font = `${size}px "${font}", serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; if (luz) { x.shadowColor = fg; x.shadowBlur = size * 0.3; x.fillStyle = fg; x.fillText(t, W / 2, H / 2 + size * 0.06, W - pad); x.shadowBlur = size * 0.12; } x.fillStyle = luz || fg; x.fillText(t, W / 2, H / 2 + size * 0.06, W - pad); }), W / H];
}
