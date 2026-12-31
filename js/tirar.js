// Agarrar una pieza y moverla uno mismo. Cada sitio con «tira» dice por dónde se mueve la mano (pos, de 0 a 1) y qué hace la pieza (f).
// tira: {pos(k), f(L, k), queda: no vuelve, mu: fuerza del muelle, vel: lo deprisa que se deja, pasos/s: chasquidos, trinq: sólo hacia delante, suelta: cuenta al soltar, abre: sonido al empezar, d: segundos si sólo se mantiene pulsado}
import * as THREE from '../vendor/three.module.min.js';
import { clamp } from './util.js';
const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// la mano da vueltas alrededor de c, mirando hacia n: v vueltas, empezando en el ángulo a0
export function vuelta(c, n, r, v, a0 = PI / 2) { const N = V(...n).normalize(), A = (Math.abs(N.y) > 0.95 ? V(1, 0, 0) : V(0, 1, 0).cross(N)).normalize(), B = N.clone().cross(A), C = V(...c); const f = (k) => { const a = a0 - 2 * PI * v * k; return C.clone().addScaledVector(A, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r).toArray(); }; f.vueltas = Math.abs(v); f.c = c; return f; }
export const recta = (a, b) => (k) => a.map((x, i) => x + (b[i] - x) * k);
export const donde = (q) => (q.p.tira ? q.p.tira.pos(q.k || 0) : q.p.p);
const enPantalla = (L, p) => { const P = V(...p).sub(L.c).multiplyScalar(L.k).applyMatrix4(L.eje.matrixWorld).project(L.cam); return [(P.x * 0.5 + 0.5) * innerWidth, (-P.y * 0.5 + 0.5) * innerHeight]; };
export function agarra(L, q, x, y) { const h = enPantalla(L, donde(q)); q.pul = 1; q.kt = q.k; q.dx = h[0] - x; q.dy = h[1] - y; q.x = x; q.y = y; q.movio = 0; q.quieto = 0; L.sel = q; L.asido = q; }
export function mueve(L, q, x, y) {
  if (!q.pul) return; const T = q.p.tira, ex = x - q.x, ey = y - q.y; q.x = x; q.y = y; q.movio += Math.hypot(ex, ey); if (q.movio < 5) return;
  const vu = T.pos.vueltas || 0, n = Math.max(10, Math.round(vu * 12)), S = []; for (let i = 0; i <= n; i++) S.push(enPantalla(L, T.pos(i / n))); let largo = 0; for (let i = 1; i <= n; i++) largo += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); const k0 = q.kt;
  q.corto = largo < 110 && !vu; if (q.corto) { // el recorrido casi no se ve, porque viene hacia aquí: basta con tirar en su dirección
    let ux = S[n][0] - S[0][0], uy = S[n][1] - S[0][1]; const d = Math.hypot(ux, uy); if (d < 2) { ux = 0; uy = 1; } else { ux /= d; uy /= d; } q.kt = clamp(q.kt + (ex * ux + ey * uy) / 130);
  } else if (vu) { // dando vueltas cuenta el ángulo alrededor del eje, aunque el dedo vaya más abierto que la pieza
    const C = enPantalla(L, T.pos.c), a = S[0], b = enPantalla(L, T.pos(0.25 / vu)), e = [a[0] - C[0], a[1] - C[1]], f = [b[0] - C[0], b[1] - C[1]], D = e[0] * f[1] - e[1] * f[0], ang = (X, Y) => { const u = X + q.dx - C[0], w = Y + q.dy - C[1]; return Math.atan2((e[0] * w - e[1] * u) / D, (u * f[1] - w * f[0]) / D); };
    if (Math.abs(D) > 4) { let d = ang(x, y) - ang(x - ex, y - ey); d -= 2 * PI * Math.round(d / (2 * PI)); q.kt = clamp(q.kt + d / (2 * PI * vu)); } if (vu < 0.5 && q.kt > 0.84) q.kt = 1;
  } else { // el punto del recorrido más cercano al dedo
    const X = x + q.dx, Y = y + q.dy; let m = 1e9, b = q.kt; for (let i = -36; i <= 36; i++) { const k = clamp(q.kt + i / 72), h = enPantalla(L, T.pos(k)), e = Math.hypot(h[0] - X, h[1] - Y) + Math.abs(k - q.kt) * 0.4; if (e < m) { m = e; b = k; } } q.kt = b;
  }
  if (q.kt > 0.8 && (1 - q.kt) * largo < 14) q.kt = 1; // el último empujón lo da la pieza
  if (T.trinq) q.kt = Math.max(q.kt, k0);
}
export function suelta(L, q) { if (!q.pul) return; q.pul = 0; L.asido = null; if (q.movio < 5 && q.quieto < 0.45) L.enfoca(q.p.foc || donde(q), q.p.n, q.p.z); if (q.p.tira.suelta && q.k > 0.55) q.listo = 1; }
// cada fotograma: la pieza sigue a la mano con su peso
export function tick(L, q, dt, tecla) {
  const T = q.p.tira, k0 = q.k; if (tecla && !q.pul) { q.kt = clamp((q.te ? q.kt : q.k) + dt / (T.d || 1.3)); q.te = 1; } else if (q.te) { q.te = 0; if (T.suelta && q.k > 0.55) q.listo = 1; }
  if (q.pul && q.movio < 5) { q.quieto += dt; if (q.quieto > 0.45) q.kt = clamp(q.kt + dt / (T.d || 1.3)); } // también vale dejar el dedo quieto encima
  const va = q.pul || q.te; if (va) { const d = q.kt - q.k, m = (T.vel || 2.6) * dt; q.k += clamp(d * Math.min(1, dt * 16), -m, m); if (Math.abs(q.kt - q.k) < 0.004) q.k = q.kt; } else if (!T.queda && !T.trinq && !q.listo) q.k = clamp(q.k - dt * (T.mu || 1.8));
  if (va && k0 < 0.02 && q.k >= 0.02 && T.abre) L.sfx(T.abre); if (T.pasos && Math.floor(q.k * T.pasos) !== Math.floor(k0 * T.pasos)) L.sfx(T.s || 'tic'); if (q.k !== k0) T.f?.(L, q.k, q.k - k0);
  q.b.style.setProperty('--k', q.k * 100); let e = 0.03, a = enPantalla(L, T.pos(clamp(q.k - e))), b = enPantalla(L, T.pos(clamp(q.k + e))); if (!T.pos.vueltas && Math.hypot(b[0] - a[0], b[1] - a[1]) < 4) { a = enPantalla(L, T.pos(0)); b = enPantalla(L, T.pos(1)); } let g = Math.atan2(b[1] - a[1], b[0] - a[0]); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.8) g = PI / 2; q.b.style.setProperty('--g', ((g * 180) / PI).toFixed(0) + 'deg');
  if (q.listo || (!T.suelta && q.k > 0.985)) { q.listo = 0; q.pul = 0; q.te = 0; L.g.inp.hold = false; L.asido = null; if (T.queda || T.trinq) { q.k = 1; T.f?.(L, 1, 0); } if (T.cierra) L.sfx(T.cierra); if (!L.g.S.flags.tirar) { L.g.S.flags.tirar = 1; L.ay.classList.add('out'); } L.toca(q); return true; } return false;
}
