// Los caminos de la calle se planean alrededor de lo que no se mueve (coches aparcados, bancos, farolas, vallas): nadie choca primero y rodea después.
import { heightAt, splatAt } from './terrain.js';
import { waterLevel } from './fishing.js';
const C = 0.3, MARGEN = 4.5, asf = (x, z) => splatAt(x, z, 1) > 0.5;
// a qué altura se pisa en (x, z) viniendo de la altura y; null si no se cabe
export function pisa(V, x, z, y, r) {
  const col = V.g.G.col, h = heightAt(x, z), s = col.ground(x, z, Math.max(y, h) + 0.8, 0.9); if (Math.abs(s - y) > 0.75 || (s < h + 0.02 && h < waterLevel(x, z) + 0.05)) return null;
  const q = { x, y: s, z }; if (col.resolve(q, r) && Math.hypot(q.x - x, q.z - z) > 0.01) return null; const c = V.enCoche(x, z, r); return c && !(Math.abs(c.c.v) > 0.5) ? null : s;
}
function recto(V, a, b, r, sinAsf) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.12) || 1; let y = a[2]; for (let i = 1; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; y = pisa(V, x, z, y, r); if (y === null || (sinAsf && asf(x, z))) return null; } return y; }
function busca(V, a, b, r, MG) { // A* en una rejilla pequeña alrededor del estorbo
  const x0 = Math.min(a[0], b[0]) - MG, z0 = Math.min(a[1], b[1]) - MG, W = Math.ceil((Math.max(a[0], b[0]) + MG - x0) / C), H = Math.ceil((Math.max(a[1], b[1]) + MG - z0) / C), ci = (p) => Math.round((p[0] - x0) / C) + Math.round((p[1] - z0) / C) * W;
  const G = new Float32Array(W * H).fill(1e9), Y = new Float32Array(W * H), de = new Int32Array(W * H).fill(-1), ya = new Uint8Array(W * H), s = ci(a), M = [[0, s]], X = (k) => x0 + (k % W) * C, Z = (k) => z0 + ((k / W) | 0) * C, h = (k) => Math.hypot(X(k) - b[0], Z(k) - b[1]); let g = -1; G[s] = 0; Y[s] = a[2];
  const mete = (f, k) => { let i = M.length; M.push([f, k]); while (i) { const p = (i - 1) >> 1; if (M[p][0] <= M[i][0]) break; [M[p], M[i]] = [M[i], M[p]]; i = p; } }, saca = () => { const t = M[0], u = M.pop(); if (M.length) { M[0] = u; let i = 0; for (;;) { let j = 2 * i + 1; if (j >= M.length) break; if (j + 1 < M.length && M[j + 1][0] < M[j][0]) j++; if (M[i][0] <= M[j][0]) break; [M[i], M[j]] = [M[j], M[i]]; i = j; } } return t; };
  while (M.length) {
    const k = saca()[1]; if (ya[k]) continue; ya[k] = 1; if (h(k) < 0.45 && recto(V, [X(k), Z(k), Y[k]], b, r) !== null) { g = k; break; } const i = k % W, j = (k / W) | 0;
    for (let u = -1; u <= 1; u++) for (let w = -1; w <= 1; w++) { const e = i + u, f = j + w; if ((!u && !w) || e < 0 || f < 0 || e >= W || f >= H) continue; const n = e + f * W; if (ya[n]) continue; const x = X(n), z = Z(n), c = G[k] + Math.hypot(u, w) * C * (asf(x, z) ? 2.2 : 1); if (c >= G[n]) continue; const y = pisa(V, x, z, Y[k], r); if (y === null || (u && w && pisa(V, x - u * C / 2, z - w * C / 2, Y[k], r) === null)) continue; G[n] = c; Y[n] = y; de[n] = k; mete(c + h(n), n); }
  }
  if (g < 0) return null; const R = [];  for (let k = g; k >= 0; k = de[k]) R.unshift([X(k), Z(k), Y[k]]); R[0] = a; R.push([b[0], b[1], b[2]]);
  const Q = [a]; for (let i = 0; i < R.length - 1;) { let j = R.length - 1; for (; j > i + 1; j--) if (recto(V, R[i], R[j], r, !(asf(R[i][0], R[i][1]) || asf(R[j][0], R[j][1]))) !== null) break; Q.push(R[j]); i = j; } return Q; // se tensa: sólo quedan las esquinas
}
export function rodea(V, a, L) {
  // el camino entero, a pasos cortos, con la altura que se va pisando (sobre el agua se sigue a la del muelle)
  const P = [a, ...L], M = []; let y = V.g.G.col.ground(a[0], a[1], Math.max(heightAt(a[0], a[1]), 0) + 2.6, 1);
  for (let i = 0; i < P.length; i++) { const p = P[i], q = P[i - 1] || p, D = Math.hypot(p[0] - q[0], p[1] - q[1]), n = i ? Math.ceil(D / 0.15) || 1 : 1; for (let j = 1; j <= n; j++) { const x = q[0] + (p[0] - q[0]) * j / n, z = q[1] + (p[1] - q[1]) * j / n, s = pisa(V, x, z, y, 0.24); if (s !== null) y = s; else { const h = heightAt(x, z), t = V.g.G.col.ground(x, z, y + 0.8, 0.9); if (Math.abs(t - y) <= 0.75) y = t; else if (h > waterLevel(x, z) && y - h < 2) y = h; } M.push([x, z, s === null ? y : s, s !== null, j === n && i ? 1 : 0]); } }
  if (M.every((m) => m[3])) return L;
  // los tramos tapados, con aire por delante y por detrás; los que quedan cerca se rodean de una vez
  const T = []; for (let k = 1; k < M.length; k++) { if (M[k][3]) continue; let f = k; while (f < M.length - 1 && !M[f + 1][3]) f++; let i = Math.max(0, k - 18), e = Math.min(M.length - 1, f + 18); while (i < k && !M[i][3]) i++; while (e > f && !M[e][3]) e--; const t = T[T.length - 1]; if (t && i <= t[1] + 12) t[1] = Math.max(t[1], e); else T.push([i, e]); k = f; }
  const O = [], pasa = (a, b) => { for (let k = a; k <= b; k++) if (M[k][4]) O.push([M[k][0], M[k][1]]); }; let k = 0;
  for (const [i, e0] of T) { pasa(k, i - 1); let e = e0; if (e === M.length - 1) while (e > i && !M[e][3]) e--; const A = M[i], B = M[e], R = e > i && (busca(V, A, B, 0.32, MARGEN) || busca(V, A, B, 0.24, MARGEN) || busca(V, A, B, 0.24, 14)); if (R) for (const q of i ? R : R.slice(1)) O.push([q[0], q[1]]); else pasa(i, e); k = e + 1; }
  pasa(k, M.length - 1); const u = L[L.length - 1], v = O[O.length - 1]; if (!v || v[0] !== u[0] || v[1] !== u[1]) O.push([u[0], u[1]]); return O;
}
