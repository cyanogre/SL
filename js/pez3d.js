// El pez en 3D sale de su propio dibujo (menus/<id>.webp): la silueta se infla como un globo, con el lomo gordo y las aletas finas, y el dibujo va por los dos lados.
import * as THREE from '../vendor/three.module.min.js';
import { PINTADOS } from './pintados.js';
import { clamp } from './util.js';

const W = 100, H = 57, LARGO = 0.84, GROSOR = { lenguado: 0.035, fletan: 0.045, calamar: 0.055, pulpo: 0.06, anguila: 0.05, congrio: 0.055 }, HECHO = {};
// distancia de cada celda al borde, en dos pasadas
function dentro(A) { const D = new Float32Array(W * H), g = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : D[y * W + x]); for (let i = 0; i < D.length; i++) D[i] = A[i] > 110 ? 1e3 : 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (D[i]) D[i] = Math.min(D[i], g(x - 1, y) + 1, g(x, y - 1) + 1, g(x - 1, y - 1) + 1.41, g(x + 1, y - 1) + 1.41); } for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const i = y * W + x; if (D[i]) D[i] = Math.min(D[i], g(x + 1, y) + 1, g(x, y + 1) + 1, g(x + 1, y + 1) + 1.41, g(x - 1, y + 1) + 1.41); } return D; }
function suaviza(D, n) { let a = D; for (let k = 0; k < n; k++) { const b = new Float32Array(a.length); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (D[i]) b[i] = (a[i] * 2 + a[i - 1] + a[i + 1] + a[i - W] + a[i + W]) / 6; } a = b; } return a; }
async function arma(id) {
  const im = new Image(); im.src = new URL(`../menus/${id}.webp`, import.meta.url).href; await im.decode();
  const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(im, 0, 0, W, H); const px = q.getImageData(0, 0, W, H).data, A = new Uint8Array(W * H); let x0 = W, x1 = 0, y0 = H, y1 = 0; for (let i = 0; i < A.length; i++) { A[i] = px[i * 4 + 3]; if (A[i] > 110) { const x = i % W, y = (i / W) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
  const D = suaviza(dentro(A).map((d) => Math.max(0, d - 1.5)), 4), mx = Math.max(...D), G = GROSOR[id] ?? 0.082, e = LARGO / (x1 - x0), P = [], U = [], I = [], V = {}, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const v = (x, y, s) => (V[`${x},${y},${s}`] ??= (() => { const d = clamp((D[y * W + x] || 0) / mx), h = G * Math.sqrt(1 - (1 - d) ** 2) + 0.002; P.push(s * h, (cy - y) * e, (cx - x) * e); U.push((x + 0.5) / W, 1 - (y + 0.5) / H); return P.length / 3 - 1; })());
  const hay = (x, y) => A[y * W + x] > 20; for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) if (hay(x, y) || hay(x + 1, y) || hay(x, y + 1) || hay(x + 1, y + 1)) for (const s of [1, -1]) { const a = v(x, y, s), b = v(x + 1, y, s), d = v(x, y + 1, s), f = v(x + 1, y + 1, s); s > 0 ? I.push(a, d, b, b, d, f) : I.push(a, b, d, b, f, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); g.userData.p0 = new Float32Array(P);
  const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return { g, m: new THREE.MeshLambertMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.3, alphaTest: 0.5, side: THREE.DoubleSide }) };
}
export const tiene = (id) => PINTADOS.has(id);
// devuelve ya el grupo; la malla entra en cuanto el dibujo está leído, y si no se puede, entra la de repuesto
export function pez3d(id, repuesto) {
  const G = new THREE.Group(); G.userData.sinCaras = 1; (HECHO[id] ??= arma(id)).then(({ g, m }) => { const q = new THREE.Mesh(g.clone(), m); q.geometry.userData.p0 = g.userData.p0; q.castShadow = true; q.userData.sinCaras = 1; G.add(q); G.userData.malla = q; }).catch(() => { delete HECHO[id]; if (repuesto) G.add(repuesto()); }); return G;
}
// colea: el cuerpo se dobla más cuanto más cerca de la cola
export function colea(G, t, k = 1) { const q = G.userData.malla; if (!q) return; const a = q.geometry.attributes.position, p = q.geometry.userData.p0; for (let i = 0; i < a.count; i++) { const z = p[i * 3 + 2], u = clamp((LARGO * 0.32 - z) / LARGO); a.array[i * 3] = p[i * 3] + Math.sin(t * 9 - u * 3.2) * u * u * 0.16 * k; } a.needsUpdate = true; }
