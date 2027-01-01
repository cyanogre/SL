// Manos: cada dedo con sus tres falanges y el pulgar con dos, la muñeca que gira y palmas que se apoyan donde toca (muslo, mesa o mostrador).
import * as THREE from '../vendor/three.module.min.js';
import { clamp, damp, lerp } from './util.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q4 = () => new THREE.Quaternion(), PI = Math.PI, suave = (u) => { const x = clamp(u); return x * x * (3 - 2 * x); };
// índice, corazón, anular y meñique (a, b, c por falange) y pulgar (p, q); primero la izquierda
const DE = [0, 1, 2, 3].flatMap((i) => ['a' + i, 'b' + i, 'c' + i]).concat('p', 'q');
export const HUESOS = ['L', 'R'].flatMap((k) => DE.map((n) => n + k)); // van detrás de los 28 del cuerpo
export const padres = (base) => [[9, 0], [14, 14]].flatMap(([h, o]) => DE.map((n, i) => (n === 'q' ? base + o + i - 1 : n === 'p' || i % 3 === 0 ? h : base + o + i - 1)));
export const giroMano = (J, h, m) => Q4().setFromUnitVectors(J[h + 1].clone().sub(J[h]).normalize(), V3(m * 0.04, -1, 0.1).normalize()).premultiply(Q4().setFromAxisAngle(V3(0, 1, 0), m * 0.15));

// En la malla los dedos salen de la palma ya separados: se reconoce cada uno por su isla y se reparten los pesos. Devuelve ejes de cada mano en reposo
export function dedos(g, J) {
  const { position: P, skinIndex: SI, skinWeight: SW } = g.attributes, I = g.index.array, A = SI.array, W = SW.array, a = P.array, out = {};
  for (const [h, k, m, base] of [[9, 'L', 1, 28], [14, 'R', -1, 42]]) {
    const O = J[h], d = J[h + 1].clone().sub(O), L = d.length(); d.divideScalar(L); const Rh = giroMano(J, h, m), vs = [], T = new Map(), pt = (i) => V3(a[i * 3], a[i * 3 + 1], a[i * 3 + 2]), key = (i) => a[i * 3] + ',' + a[i * 3 + 1] + ',' + a[i * 3 + 2];
    for (let i = 0; i < P.count; i++) { let w = 0; for (let s = 0; s < 4; s++) if (A[i * 4 + s] === h || A[i * 4 + s] === h + 1) w += W[i * 4 + s]; if (w > 12) { vs.push(i); T.set(i, pt(i).sub(O).dot(d) / L); } }
    const islas = (corte) => { const par = new Map(), f = (x) => { while (par.get(x) !== x) x = par.get(x); return x; }; for (const i of vs) if (T.get(i) > corte) par.set(key(i), key(i)); for (let t = 0; t < I.length; t += 3) { const q = [0, 1, 2].map((s) => key(I[t + s])); if (q.every((x) => par.has(x))) for (const s of [1, 2]) { const x = f(q[0]), y = f(q[s]); if (x !== y) par.set(x, y); } } const G = new Map(); for (const i of vs) if (T.get(i) > corte) { const r = f(key(i)); (G.get(r) || G.set(r, []).get(r)).push(i); } return [...G.values()].sort((x, y) => y.length - x.length); };
    const cen = (S) => S.reduce((c, i) => c.add(pt(i)), V3()).divideScalar(S.length), F = islas(1.2).slice(0, 4), th = islas(0.8)[1], cs = F.map(cen), tc = cen(th); // cuatro dedos y, más abajo, el pulgar
    const orden = [0, 1, 2, 3].sort((x, y) => cs[x].distanceTo(tc) - cs[y].distanceTo(tc)), D = orden.map((i) => ({ S: F[i], c: cs[i] })), lat = D[3].c.clone().sub(D[0].c); lat.addScaledVector(d, -lat.dot(d)).normalize();
    let pn = d.clone().cross(lat).normalize(); if (pn.clone().applyQuaternion(Rh).x * -m < 0) pn.negate(); // hacia donde mira la palma
    D.forEach((f) => { f.l = f.c.clone().sub(O).dot(lat); f.t = Math.max(...f.S.map((i) => T.get(i))); f.set = new Set(f.S); const n = f.c.clone().sub(O).dot(pn); f.at = (u) => O.clone().addScaledVector(d, L * u).addScaledVector(lat, f.l).addScaledVector(pn, n * clamp((u - 0.6) / 0.7)); f.j = [0.98, lerp(0.98, f.t, 0.46), lerp(0.98, f.t, 0.75)]; });
    // pulgar: de su raíz a la punta
    let punta = pt(th[0]); for (const i of th) if (pt(i).distanceTo(O) > punta.distanceTo(O)) punta = pt(i); const lej = Math.max(...th.map((i) => pt(i).distanceTo(punta))), raiz = cen(th.filter((i) => pt(i).distanceTo(punta) > lej * 0.72)); const td = punta.clone().sub(raiz), tl = td.length(); td.divideScalar(tl); const rad = Math.max(...th.map((i) => { const q = pt(i).sub(raiz); return q.addScaledVector(td, -q.dot(td)).length(); })) * 1.15, tset = new Set(th);
    for (const i of vs) {
      const v = pt(i), t = T.get(i), w = []; let tot = 0, otros = 0; for (let s = 0; s < 4; s++) { const b = A[i * 4 + s]; if (b === h || b === h + 1) tot += W[i * 4 + s]; else if (W[i * 4 + s]) { w.push([b, W[i * 4 + s]]); otros += W[i * 4 + s]; } }
      const q = v.clone().sub(raiz), s = q.dot(td) / tl, r = q.addScaledVector(td, -s * tl).length(), suyo = tset.has(i) || (t < 0.82 && s > 0.25 && r < rad * 1.5), tw = suyo || (t < 0.95 && r < rad) ? suave((s + 0.42) / 0.5) * (suyo ? 1 : clamp((rad - r) / (rad * 0.4))) : 0;
      if (tw > 0.02) { const e = suave((s - 0.3) / 0.26); w.push([h, tot * (1 - tw)], [base + 12, tot * tw * (1 - e)], [base + 13, tot * tw * e]); } else {
        const x = v.clone().sub(O).dot(lat); let n = D.findIndex((f) => f.set.has(i)); if (n < 0) n = D.reduce((b, f, q) => (Math.abs(f.l - x) < Math.abs(D[b].l - x) ? q : b), 0); const f = D[n], e = suave((t - 0.84) / 0.3), y = suave((t - f.j[1]) / 0.2 + 0.5), z = suave((t - f.j[2]) / 0.16 + 0.5); w.push([h, tot * (1 - e)], [base + n * 3, tot * e * (1 - y)], [base + n * 3 + 1, tot * e * y * (1 - z)], [base + n * 3 + 2, tot * e * y * z]); }
      w.sort((x, y) => y[1] - x[1]); w.length = Math.min(4, w.length); const sum = w.reduce((c, x) => c + x[1], 0); let resto = 255; w.forEach((x, s) => { const n = s ? Math.round(x[1] * 255 / sum) : 0; if (s) resto -= n; A[i * 4 + s] = x[0]; W[i * 4 + s] = n; }); W[i * 4] = resto; for (let s = w.length; s < 4; s++) { A[i * 4 + s] = 0; W[i * 4 + s] = 0; }
    }
    for (const f of D) for (const u of f.j) J.push(f.at(u)); J.push(raiz.clone().addScaledVector(td, -tl * 0.2), raiz.clone().addScaledVector(td, tl * 0.42));
    const R = (v) => v.clone().applyQuaternion(Rh).normalize(), eje = R(lat); let sg = 1; { const p = V3(0, -1, 0).applyAxisAngle(eje, 0.4); if (p.dot(R(pn)) < 0) sg = -1; } // hacia qué lado cierran
    const meta = D[1].at(1.25).addScaledVector(pn, L * 0.5).sub(raiz).normalize(), at_ = R(td), am = R(meta), et = at_.clone().cross(am).normalize(), ro = R(td).cross(R(D[0].c.clone().sub(raiz))).normalize();
    out[k] = { eje: eje.multiplyScalar(sg), pn: R(pn), et, ta: at_.angleTo(am), ro, L, gordo: 0.016 };
  }
  return out;
}

// ---------- la mano a lo largo del tiempo ----------
const q_ = Q4(), q2_ = Q4();
// c: cuánto se cierra (0 abierta, 1.5 puño); ab: dedos separados; vida: cuánto se mueven solos
export function cierra(p, k, c, ab, vida, pul) { // pul: el pulgar por su cuenta (pinzar una hoja)
  const M = p.D.M[k], t = p.t, F = p.B, punos = clamp((c - 0.9) / 0.5), set = (n, q) => F[n + k].quaternion.copy(p.inv[n + k]).multiply(q).multiply(p.rest[n + k]), fase = k === 'L' ? 1.7 : 0;
  for (let i = 0; i < 4; i++) {
    const casc = lerp([0.72, 0.95, 1.12, 1.22][i], 1, punos), s = Math.sin(t * (0.62 + i * 0.09) + i * 0.8 + fase) * 0.09 * vida + (vida > 0 ? Math.max(0, Math.sin(t * 0.43 + fase * 2)) ** 14 * Math.max(0, Math.sin(t * 7 - i * 0.7)) * 0.3 * vida : 0), v = Math.max(-0.05, c * casc + s);
    q_.setFromAxisAngle(M.pn, (i - 1.4) * (k === 'L' ? 1 : -1) * -ab); q2_.setFromAxisAngle(M.eje, Math.min(1.45, v * 0.66)); set('a' + i, q2_.multiply(q_)); set('b' + i, q2_.setFromAxisAngle(M.eje, Math.min(1.65, v * 0.98))); set('c' + i, q2_.setFromAxisAngle(M.eje, Math.min(1.1, v * 0.6)));
  }
  const g = pul ?? clamp(c / 1.5), m = Math.sin(t * 0.55 + 2 + fase) * 0.05 * vida; set('p', q2_.setFromAxisAngle(M.et, M.ta * lerp(0.1, 0.72, g) + m)); set('q', q2_.setFromAxisAngle(M.et, lerp(0.12, 0.85, g) + m));
}

const base = (x, y) => { const z = x.clone().cross(y).normalize(), w = z.clone().cross(x); return Q4().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, w, z)); };
// apoya la palma en T, con «up» saliendo de la superficie y los dedos hacia «dir». k: cuánto; suelo: altura que el codo no debe bajar
export function posa(p, l, T, up, dir, k = 1, suelo = null) {
  const B = p.B, R = p.rest, m = l === 'L' ? 1 : -1, J = p.D.J, i = l === 'L' ? 8 : 13, ab = p.H.ab, M = p.D.M[l], ar = B['arm' + l], fo = B['fore' + l]; p.root.updateMatrixWorld(true); up = up.clone().normalize(); dir = dir.clone().addScaledVector(up, -dir.dot(up)).normalize();
  const S = ar.getWorldPosition(V3()), L1 = S.distanceTo(fo.getWorldPosition(V3())), L2 = J[i].distanceTo(J[i + 1]) * p.s, W = T.clone().addScaledVector(dir, -M.L * 0.8 * p.s).addScaledVector(up, 0.03 * p.s), d = W.sub(S), D = clamp(d.length(), Math.abs(L1 - L2) + 0.02, (L1 + L2) * 0.995); d.normalize();
  const A = (L1 * L1 - L2 * L2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, L1 * L1 - A * A)), Qr = p.root.getWorldQuaternion(Q4()); let u;
  for (const co of [0.45, 0.8, 1.3, 2.2, 4]) { const po = V3(m * co, -1, -0.35).applyQuaternion(Qr); po.addScaledVector(d, -po.dot(d)).normalize(); u = d.clone().multiplyScalar(A).addScaledVector(po, hh); if (suelo == null || S.y + u.y > suelo + 0.035) break; }
  const f = d.clone().multiplyScalar(D).sub(u).normalize(); u.normalize(); const n = u.clone().cross(f); if (n.lengthSq() < 1e-6) return; n.normalize(); const n0 = V3(-1, 0, 0), rf = V3(m * Math.sin(ab * 0.45), -1, 0.16).normalize();
  const Va = base(u, n).multiply(base(V3(m * Math.sin(ab), -Math.cos(ab), -0.02).normalize(), n0).invert()), Vf = base(f, n).multiply(base(rf, n0).invert()), Vp = B['clav' + l].getWorldQuaternion(Q4()).multiply(R['clav' + l].clone().invert());
  const Qh = base(dir, up.negate()).multiply(base(V3(m * 0.04, -1, 0.1).normalize(), M.pn).invert()), rel = Vf.clone().invert().multiply(Qh); if (rel.w < 0) rel.set(-rel.x, -rel.y, -rel.z, -rel.w); // el giro de la palma se reparte entre antebrazo y muñeca
  const gi = 2 * Math.atan2(rel.x * rf.x + rel.y * rf.y + rel.z * rf.z, rel.w); Vf.multiply(Q4().setFromAxisAngle(rf, gi * 0.6)); const pon = (b, q) => B[b + l].quaternion.slerp(p.inv[b + l].clone().multiply(q).multiply(R[b + l]), k); pon('arm', Vp.invert().multiply(Va)); pon('fore', Va.clone().invert().multiply(Vf)); pon('hand', Vf.clone().invert().multiply(Qh));
}

// ---------- superficies ----------
// alturas de lo que hay delante del cuerpo, leídas de la propia geometría de la sala. Sólo se mira al cambiar de sitio
const pv = V3(), pq = V3(), pr = V3(), sf = new THREE.Sphere();
export function superficie(p, raices) {
  const r = p.root, o = r.position, c = p.sup; if (c && Math.abs(c.x - o.x) + Math.abs(c.z - o.z) + Math.abs(c.y - o.y) < 0.02 && c.n === raices.length && c.r0 === raices[0]) return c; const s = (p.sup = { x: o.x, y: o.y, z: o.z, n: raices.length, r0: raices[0], T: [] });
  const RR = 0.95, mesh = (g) => { if (!g.visible || g.userData.sinCaras === 2) return; if (g.isMesh && !g.isSkinnedMesh && g.geometry.attributes.position && !g.material.transparent) { const G = g.geometry; if (!G.boundingSphere) G.computeBoundingSphere(); sf.copy(G.boundingSphere).applyMatrix4(g.matrixWorld); if (sf.center.distanceTo(o) < sf.radius + 1.6) { const P = G.attributes.position, I = G.index?.array, N = I ? I.length : P.count, M = g.matrixWorld; for (let i = 0; i < N; i += 3) { const a = I ? I[i] : i, b = I ? I[i + 1] : i + 1, d = I ? I[i + 2] : i + 2; pv.fromBufferAttribute(P, a).applyMatrix4(M); if (Math.abs(pv.x - o.x) > 6 || Math.abs(pv.z - o.z) > 6) continue; pq.fromBufferAttribute(P, b).applyMatrix4(M); pr.fromBufferAttribute(P, d).applyMatrix4(M); const y = Math.max(pv.y, pq.y, pr.y); if (y - o.y < 0.5 || y - o.y > 1.45 || y - Math.min(pv.y, pq.y, pr.y) > 0.02) continue; if (Math.min(pv.x, pq.x, pr.x) > o.x + RR || Math.max(pv.x, pq.x, pr.x) < o.x - RR || Math.min(pv.z, pq.z, pr.z) > o.z + RR || Math.max(pv.z, pq.z, pr.z) < o.z - RR) continue; s.T.push([pv.x, pv.z, pq.x, pq.z, pr.x, pr.z, y]); } } } for (const h of g.children) mesh(h); };
  for (const g of raices) mesh(g); return s;
}
export function altura(s, x, z) { let h = -1e9; for (const [ax, az, bx, bz, cx, cz, y] of s.T) { if (y <= h) continue; const p = (bx - ax) * (z - az) - (bz - az) * (x - ax), q = (cx - bx) * (z - bz) - (cz - bz) * (x - bx), r = (ax - cx) * (z - cz) - (az - cz) * (x - cx); if ((p >= 0 && q >= 0 && r >= 0) || (p <= 0 && q <= 0 && r <= 0)) h = y; } return h; }

// ---------- dónde descansan las manos ----------
// sin mesa: [avance por el muslo, hacia dentro, giro hacia dentro, cierre, altura de más]; una costumbre por persona, y una segunda para cuando se cansa
const REGAZO = {
  muslos: { R: [0.6, 0, 0.22, 0.34, 0], L: [0.5, 0, 0.3, 0.3, 0] }, juntas: { L: [0.46, 0.078, 0.95, 0.42, 0.004], R: [0.5, 0.062, 1.05, 0.55, 0.036] }, rodilla: { R: [0.88, 0, 0.15, 0.75, 0], L: [0.42, 0.02, 0.55, 0.3, 0] }, una: { L: [0.7, 0.03, 0.5, 0.45, 0], R: [0.36, 0.05, 0.9, 0.35, 0] },
};
// con mesa: [a un lado, desde el borde, giro hacia dentro, cierre, altura de más]; null, esa mano se queda en el muslo
const MESA = { juntas: { L: [0.05, 0.13, 1.1, 0.35, 0], R: [0.0, 0.15, 1.15, 0.5, 0.034] }, abiertas: { R: [0.2, 0.12, 0.55, 0.25, 0], L: [0.17, 0.16, 0.75, 0.3, 0] }, una: { R: [0.13, 0.14, 0.85, 0.4, 0], L: null }, otra: { L: [0.12, 0.13, 0.8, 0.3, 0], R: null } };
const COSTUMBRE = { leo: ['muslos', 'una', 'abiertas', 'una'], clara: ['juntas', 'muslos', 'juntas', 'abiertas'], vera: ['rodilla', 'muslos', 'abiertas', 'una'], odile: ['juntas', 'una', 'una', 'juntas'], rox: ['una', 'rodilla', 'una', 'abiertas'], iris: ['juntas', 'una', 'otra', 'juntas'], sunny: ['muslos', 'juntas', 'abiertas', 'otra'], lena: ['juntas', 'una', 'juntas', 'otra'], bell: ['rodilla', 'muslos', 'abiertas', 'una'], gus: ['muslos', 'rodilla', 'una', 'abiertas'], nell: ['juntas', 'muslos', 'juntas', 'abiertas'], benny: ['rodilla', 'una', 'abiertas', 'otra'], lasalle: ['juntas', 'rodilla', 'juntas', 'una'], dorian: ['una', 'muslos', 'otra', 'abiertas'], vivian: ['una', 'juntas', 'otra', 'juntas'] };

// grosor del muslo por arriba, con su ropa
function muslo(D) { if (D.mus) return D.mus; const P = D.body.attributes.position, h = D.J[16], r = D.J[17], Z = []; for (let i = 0; i < P.count; i++) { const y = P.getY(i), u = (h.y - y) / (h.y - r.y); if (u < 0.3 || u > 0.75) continue; if (Math.abs(P.getX(i) - lerp(h.x, r.x, u)) < 0.055) Z.push(P.getZ(i) - lerp(h.z, r.z, u)); } Z.sort((a, b) => a - b); return (D.mus = clamp(Z[Math.floor(Z.length * 0.9)] ?? 0.08, 0.06, 0.13)); }

// sitio de cada mano para quien está sentado. Devuelve {R, L} con {T, up, dir, c, suelo}
export function descanso(p, N, raices) {
  const D = p.D, C = COSTUMBRE[p.o.id] || COSTUMBRE.leo, r = p.root, ciclo = Math.floor((p.t + p.faseM) / 17) % 3 === 2 ? 1 : 0, Y = r.rotation.y, f = V3(Math.sin(Y), 0, Math.cos(Y)), l = V3(Math.cos(Y), 0, -Math.sin(Y)), out = {}, S = raices ? superficie(p, raices) : null; r.updateMatrixWorld(true);
  const pel = p.B.pelvis.getWorldPosition(V3()); let borde = null, H = 0;
  if (S?.T.length) { const k = `${Y.toFixed(2)}`; if (S.k !== k) { S.k = k; S.m = null; for (let z = 0.2; z < 0.57 && !S.m; z += 0.02) { const hs = [-0.14, 0, 0.14].map((x) => altura(S, pel.x + f.x * z + l.x * x, pel.z + f.z * z + l.z * x)); const h = Math.min(...hs); if (h > pel.y + 0.02 && h < pel.y + 0.62 && Math.max(...hs) - h < 0.3) S.m = [z, h]; } S.lib = {}; } if (S.m) [borde, H] = S.m; }
  p.echa = borde == null ? 0 : clamp((borde - 0.22) / 0.26) * 0.62; // si la mesa queda lejos, se echa uno hacia delante
  for (const k of ['R', 'L']) {
    const m = k === 'L' ? 1 : -1, n = N.find((x) => x.k === k), modo = borde > 0.36 && C[2 + ciclo] === 'abiertas' ? 'juntas' : C[2 + ciclo], e = borde != null ? MESA[modo][k] : null;
    if (e) { const id = modo + k; let q = S.lib[id]; if (!q) { q = [e[0], e[1]]; busca: for (const dx of [0, 0.05, 0.1, -0.05, 0.16]) for (const dz of [0, 0.05, -0.04]) { const X = e[0] + dx, Z = borde + e[1] + dz; let ok = 1; for (const [a, b] of [[0, 0], [0.05, 0], [-0.05, 0], [0, 0.07], [0, -0.05]]) if (Math.abs(altura(S, pel.x + f.x * (Z + b) + l.x * (m * X + a), pel.z + f.z * (Z + b) + l.z * (m * X + a)) - H) > 0.012) ok = 0; if (ok) { q = [X, e[1] + dz]; break busca; } } S.lib[id] = q; }
      const z = borde + Math.min(q[1], Math.max(0.055, 0.5 - borde)), T = V3(pel.x + f.x * z + l.x * m * q[0], H + e[4] * p.s, pel.z + f.z * z + l.z * m * q[0]); out[k] = { T, up: V3(0, 1, 0), dir: f.clone().multiplyScalar(Math.cos(e[2])).addScaledVector(l, -m * Math.sin(e[2])), c: e[3], suelo: H }; continue; }
    const g = REGAZO[C[ciclo]][k], u = n.u.clone().applyQuaternion(n.q), th = u.clone().normalize(), up = V3(0, 1, 0).addScaledVector(th, -th.y).normalize(), P = n.h.clone().addScaledVector(u, g[0]).addScaledVector(up, muslo(D) + g[4]); P.x -= m * g[1]; const Q = r.getWorldQuaternion(Q4()), la = V3(-m, 0, 0);
    out[k] = { T: r.localToWorld(P), up: up.applyQuaternion(Q), dir: th.multiplyScalar(Math.cos(g[2])).addScaledVector(la, Math.sin(g[2])).applyQuaternion(Q), c: g[3], suelo: null };
  }
  return out;
}
