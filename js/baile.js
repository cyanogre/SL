// Pasos de baile. Cada paso es una función del tiempo c (cada unidad, dos golpes de bombo) que dice dónde va cada pie, la cadera, la cintura
// y los brazos. Los pies pisan de verdad (actors.js los resuelve hacia atrás), así que nadie patina; entre paso y paso se mezcla.
const PI = Math.PI, sin = Math.sin, cos = Math.cos, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), su = (u) => ((u = cl(u)), u * u * (3 - 2 * u)), mod = (a, n) => ((a % n) + n) % n;
const base = () => ({ cx: 0, cy: -0.02, cz: 0, ti: 0, gy: 0, tw: 0, bow: 0, R: [0, 0, 0, 0], L: [0, 0, 0, 0], ar: [-0.1, -0.12, -0.5, 0.2, -0.1, 0.12, -0.5, -0.2], m: [0.4, 0.4], look: [0, 0] });
// el recorrido de un pie en bucle: [sale, llega, x, z, y al llegar, cuánto se levanta por el camino, cabeceo al llegar]
function huella(c, per, K) {
  const t = mod(c, per); let a = K[K.length - 1], o = [a[2], a[4] || 0, a[3], a[6] || 0];
  for (const k of K) { if (t < k[0]) break; const u = su((t - k[0]) / (k[1] - k[0])), q = sin(PI * cl((t - k[0]) / (k[1] - k[0]))); o = [o[0] + (k[2] - o[0]) * u, o[1] + ((k[4] || 0) - o[1]) * u + q * (k[5] ?? 0.07), o[2] + (k[3] - o[2]) * u, o[3] + ((k[6] || 0) - o[3]) * u + q * 0.25]; a = k; if (t < k[1]) break; }
  return o;
}
const pasa = (c, per, K) => { const t = mod(c, per); let v = K[K.length - 1][2]; for (const [a, b, x] of K) { if (t < a) break; v += (x - v) * su((t - a) / (b - a)); if (t < b) break; } return v; }; // un solo valor, igual
const bota = (c, n = 1) => 0.5 - 0.5 * cos(2 * PI * c * n); // 0 en el golpe, 1 a contratiempo

export const PASOS = {
  // quieto con el compás en las rodillas: el peso pasa de un pie al otro y el talón libre se levanta
  compas(c, o = {}) { const p = base(), s = sin(PI * c), k = o.k ?? 1; p.cx = 0.05 * s * k; p.cy = -0.03 - 0.035 * (1 - bota(c)) * k; p.ti = 0.05 * s * k; p.R[0] = -0.05; p.L[0] = 0.05; p.R[3] = 0.42 * su(s) * k; p.L[3] = 0.42 * su(-s) * k; p.tw = -0.1 * s * k; p.ar = [-0.28 - 0.12 * s * k, -0.14, -1.05 - 0.15 * bota(c) * k, 0.45, -0.28 + 0.12 * s * k, 0.14, -1.05 - 0.15 * bota(c) * k, -0.45]; p.m = [0.9, 0.9]; if (o.br) { p.ar = [-0.08 - 0.14 * s * k, -0.13, -0.3, 0.3, -0.08 + 0.14 * s * k, 0.13, -0.3, -0.3]; p.m = [0.7, 0.7]; } return p; },
  // un paso al lado y junta
  lado(c, o = {}) {
    const p = base(), w = o.w || 0.3; p.R = huella(c, 4, [[0, 0.5, -w, 0], [3, 3.5, 0, 0, 0, 0.05, 0.3]]); p.L = huella(c, 4, [[1, 1.5, -w + 0.04, 0.02, 0, 0.05, 0.3], [2, 2.5, 0.06, 0]]); p.cx = pasa(c, 4, [[0, 0.6, -w * 0.9], [2, 2.6, 0.02]]);
    const d = (p.cx + w * 0.45) / (w * 0.45); p.cy = -0.035 - 0.04 * (1 - bota(c)); p.ti = -0.05 * d; p.tw = 0.14 * d; const q = bota(c + 0.5); p.ar = [-0.35 - 0.2 * d, -0.3 - 0.12 * q, -1.15, 0.5, -0.35 + 0.2 * d, 0.3 + 0.12 * q, -1.15, -0.5]; p.m = [0.9, 0.9]; p.look = [-0.12 * d, 0]; return p;
  },
  // charlestón: pisa delante, patada, pisa detrás, punta atrás
  charleston(c) {
    const p = base(); p.L = huella(c, 4, [[2.5, 3, 0.03, -0.3, 0, 0.1, 0.65], [3.55, 4, 0.03, 0.12, 0, 0.1]]); p.R = huella(c, 4, [[0.45, 1, 0, 0.52, 0.34, 0.1, -0.1], [1.45, 2, -0.02, -0.12, 0, 0.06]]);
    p.cz = pasa(c, 4, [[1.3, 2, -0.09], [3.5, 4, 0.09]]); p.cy = -0.04 - 0.03 * (1 - bota(c)); const s = cos(PI * (c - 1) / 2); p.tw = -0.2 * s; p.gy = 0.1 * s; p.bow = 0.1 - 0.06 * s; p.ar = [-0.1 + 0.75 * s, -0.16, -0.75, 0.2, -0.1 - 0.75 * s, 0.16, -0.75, -0.2]; p.m = [0.6, 0.6]; return p;
  },
  // claqué: un golpe por pie y por pulso, las rodillas blandas y los brazos abiertos y bajos
  claque(c, o = {}) {
    const p = base(), b = c * 2, k = Math.floor(b), u = b - k, q = k & 1 ? p.L : p.R, z = k & 1 ? p.R : p.L, e = sin(PI * u); q[1] = 0.085 * Math.pow(e, 0.8); q[2] = 0.11 * sin(2 * PI * u) * e; q[3] = -0.28 * sin(2 * PI * u) * e; z[3] = 0.12 * e; p.R[0] -= 0.03; p.L[0] += 0.03; const s = sin(PI * (b - 0.5)); p.cx = -0.035 * s; p.cy = -0.05 - 0.02 * cos(2 * PI * u); p.ti = -0.02 * s; const v = sin(c * PI * 0.5), a = o.a ?? 0.5; p.ar = [-0.12 + 0.08 * v, -a - 0.06 * v, -0.55, 0.35, -0.12 - 0.08 * v, a - 0.06 * v, -0.55, -0.35]; p.m = [0.2, 0.2]; p.look = [0.1 * v, 0.03]; p.tw = 0.06 * v; return p;
  },
  // fila de revista: rodilla, patada, y cambia de pierna. Los brazos, sobre los hombros de los de al lado
  patada(c, o = {}) {
    const p = base(), t = mod(c, 8), iz = t >= 4, u = mod(t, 4), q = iz ? p.L : p.R, sg = iz ? 1 : -1, al = o.alto ?? 1, g = huella(u, 4, [[0.45, 1, 0, 0.26, 0.42, 0.02, 0.35], [1.1, 1.75, 0, 0, 0, 0.02], [2.3, 3, 0, 0.3 + 0.34 * al, 0.3 + 0.42 * al, 0.02, 0.3], [3.1, 3.9, 0, 0, 0, 0.02]]); for (let i = 0; i < 4; i++) q[i] = g[i]; const f = g[1] / (0.3 + 0.42 * al);
    p.cx = -sg * 0.085 * su(f * 2.5); p.cy = -0.045 * (1 - su(f * 2)) * (1 - bota(c)) - 0.015; p.bow = -0.05 * f; p.cz = -0.03 * f; p.ar = o.solo ? [-0.1, -0.95, -0.35, 0.1, -0.1, 0.95, -0.35, -0.1] : [-0.06, -1.28, -0.28, 0.1, -0.06, 1.28, -0.28, -0.1]; p.m = [0.25, 0.25]; return p;
  },
  // cruzado en cuadro: cruza, atrás, abre, junta
  cuadro(c) {
    const p = base(); p.R = huella(c, 4, [[0, 0.5, 0.12, 0.17], [2, 2.5, -0.12, 0]]); p.L = huella(c, 4, [[1, 1.5, 0.08, -0.14], [3, 3.5, 0.03, 0.05]]); p.cx = pasa(c, 4, [[0, 0.6, 0.08], [1, 1.6, 0.06], [2, 2.6, -0.05], [3, 3.6, 0]]); p.cz = pasa(c, 4, [[0, 0.6, 0.1], [1, 1.6, -0.06], [2, 2.6, 0], [3, 3.6, 0.03]]); const s = sin(PI * c / 2); p.gy = 0.22 * s; p.tw = -0.1 * s; p.cy = -0.05 - 0.03 * (1 - bota(c)); p.ar = [-0.5 * bota(c / 2), -0.55, -0.5, 0.2, -0.5 * bota(c / 2 + 0.5), 0.55, -0.5, -0.2]; p.m = [0.2, 0.2]; return p;
  },
  // de puntillas, con los brazos recogidos: la vuelta la da quien lo llama
  vuelta(c) { const p = base(); p.R[3] = p.L[3] = 0.6; p.R[0] = 0.03; p.L[0] = -0.03; p.L[2] = 0.03; p.cy = 0; p.ar = [-0.85, 0.12, -1.55, 0.75, -0.7, -0.12, -1.55, -0.75]; p.m = [0.7, 0.7]; void c; return p; },
  // ofrece: un brazo abierto hacia un lado (o.s: 1 su izquierda, -1 su derecha; o.h: altura), el otro en la cintura
  ofrece(c, o = {}) {
    const p = base(), s = o.s || 1, h = o.h ?? 0.2, r = 0.05 * sin(c * PI * 0.5), q = bota(c); p.cx = -s * 0.06; p.ti = -s * 0.05; p.tw = s * (0.28 + r * 0.5); p.cy = -0.03 - 0.02 * (1 - q); const a = s > 0 ? p.L : p.R, b = s > 0 ? p.R : p.L; a[0] = s * 0.13; a[2] = 0.13; a[3] = -0.2; b[0] = -s * 0.03;
    const ab = [-0.35 - h * 0.6, s * (1.15 + h * 0.6 + r), -0.25, -s * 0.1], ci = [0.28, -s * 0.5, -1.35, s * 0.95]; p.ar = s > 0 ? [...ci, ...ab] : [...ab, ...ci]; p.m = s > 0 ? [0.8, 0.12] : [0.12, 0.8]; p.look = [s * (o.mira ?? 0.35), -0.05 - h * 0.12]; return p;
  },
  // confidencia: se inclina hacia el otro, una mano al lado de la boca
  secreto(c, o = {}) { const p = base(), s = o.s || 1, q = bota(c); p.bow = 0.35 + 0.03 * q; p.cx = s * 0.05; p.cy = -0.05 - 0.02 * (1 - q); p.L[2] = 0.14; p.R[3] = 0.35; const a = [-1.05, -s * 0.05, -2.0, -s * 0.15], b = [0.1, s * 0.3, -1.1, -s * 0.5]; p.ar = s > 0 ? [-0.1, -0.35, -1.1, 0.5, -1.15, 0.3, -1.95, -0.25] : [-1.15, -0.3, -1.95, 0.25, -0.1, 0.35, -1.1, -0.5]; p.m = [0.15, 0.15]; p.look = [s * 0.25, 0]; void a; void b; return p; },
  // señala hacia el público, con el brazo casi tendido
  senala(c, o = {}) { const p = base(), q = bota(c); p.cz = 0.05; p.L = [0.04, 0, 0.2, 0]; p.R = [-0.03, 0, -0.08, 0.3]; p.cy = -0.05 - 0.02 * (1 - q); p.tw = 0.22; p.ar = [-1.45 - 0.08 * q - (o.h || 0), -0.06, -0.18, 0, 0.1, 0.5, -1.3, -0.95]; p.m = [0.9, 0.8]; return p; },
  // se encoge de hombros con las palmas arriba
  encoge(c, o = {}) { const p = base(), q = bota(c); p.cy = -0.04 - 0.02 * (1 - q); p.ar = [-0.5, -0.38, -1.35, -0.75, -0.5, 0.38, -1.35, 0.75]; p.m = [0.1, 0.1]; p.look = [(o.s || 1) * 0.15, 0.04]; p.ti = 0.03; p.L[0] = 0.08; p.R[0] = -0.08; return p; },
  // remate: piernas abiertas y brazos en uve
  remate(c, o = {}) { const p = base(), t = o.vi ?? 0.02, v = t * sin(c * PI * 6), a = o.a ?? 2.35; p.R = [-0.17, 0, 0, 0]; p.L = [0.17, 0, 0.05, 0]; p.cy = -0.03 - 0.02 * (1 - bota(c)) * (o.q ? 0 : 1); p.ar = [-0.12, -a + v, -0.12, 0, -0.12, a + v, -0.12, 0]; p.m = [0.02, 0.02]; p.look = [0, -0.14]; p.bow = -0.05; return p; },
  // asoma: desde detrás de otro, un paso largo a un lado, el brazo de ese lado arriba, y vuelta a esconderse (o.s: por dónde sale primero)
  asoma(c, o = {}) {
    const p = base(), s = o.s || 1, w = o.w || 0.36, t = mod(c, 4), d = (t < 2 ? 1 : -1) * s, u = mod(t, 2), a = d > 0 ? p.L : p.R, b = d > 0 ? p.R : p.L, g = huella(u, 2, [[0, 0.42, d * w, 0], [1.25, 1.75, 0, 0]]), h = huella(u, 2, [[0.2, 0.6, d * w * 0.55, 0, 0, 0.03, 0.35], [1.1, 1.6, 0, 0, 0, 0.03]]); for (let i = 0; i < 4; i++) { a[i] = g[i]; b[i] = h[i]; } const k = pasa(u, 2, [[0, 0.5, 1], [1.15, 1.7, 0]]);
    p.cx = d * w * 0.95 * k; p.ti = -d * 0.1 * k; p.cy = -0.03 - 0.03 * (1 - bota(c)) - 0.03 * k; p.tw = d * 0.1 * k; const al = [-0.3, d * (0.15 + 1.75 * k), -0.5, -d * 0.2], ba = [-0.1, -d * 0.14, -0.4, d * 0.3]; p.ar = d > 0 ? [...ba, ...al] : [...al, ...ba]; p.m = d > 0 ? [0.7, 0.05] : [0.05, 0.7]; return p;
  },
  // flor: los brazos se abren de abajo arriba y vuelven a cerrarse
  flor(c, o = {}) { const p = base(), u = 0.5 - 0.5 * cos((PI * (c + (o.d || 0))) / 2), a = 0.35 + 2.1 * u; p.ar = [-0.15, -a, -0.2, 0.1, -0.15, a, -0.2, -0.1]; p.m = [0.1, 0.1]; p.R[3] = p.L[3] = 0.3 * u; p.cy = -0.05 * (1 - u); p.look = [0, -0.45 * u]; p.bow = 0.12 * (1 - u); return p; },
  // palmas a compás
  palmas(c) { const p = base(), s = sin(PI * c), k = 0.5 + 0.5 * cos(2 * PI * (c + 0.06)); p.cx = 0.04 * s; p.cy = -0.03 - 0.03 * (1 - bota(c)); p.ti = 0.03 * s; p.R[3] = 0.3 * su(s); p.L[3] = 0.3 * su(-s); const rl = -0.14 + 0.54 * k; p.ar = [-0.62, rl, -1.3, 0.3 + 0.8 * k, -0.62, -rl, -1.3, -0.3 - 0.8 * k]; p.m = [0.1, 0.1]; return p; },
  // reverencia
  saluda(c, o = {}) { const p = base(), u = su(o.u ?? 1); p.bow = 1.15 * u; p.L = [0.03, 0, 0.16 * u, 0]; p.cz = -0.04 * u; p.ar = [-0.2, -0.35 - 0.75 * u, -0.35, 0.1, -0.5 * u - 0.1, -0.05 * u + 0.1, -1.5 * u - 0.3, -0.7 * u]; p.m = [0.15, 0.3]; return p; },
};
const mez = (a, b, k) => { const L = (x, y) => x + (y - x) * k; const o = {}; for (const q of ['cx', 'cy', 'cz', 'ti', 'gy', 'tw', 'bow']) o[q] = L(a[q], b[q]); for (const q of ['R', 'L', 'ar', 'm', 'look']) o[q] = a[q].map((v, i) => L(v, b[q][i])); return o; };
// a qué paso va cada cosa: casi todo se baila al doble, un apoyo por golpe; las palmas y los zapatos ya van solos
const VEL = { palmas: 1, claque: 2 }, paso = (n, c, o) => PASOS[n](c * (VEL[n] ?? 2), o);
// sigue una partitura [[c, paso, opciones], …] en orden. Al llegar a cada entrada el cuerpo se agacha y los brazos salen disparados, se pasan un poco y vuelven
export function sigue(P, c, d = 0.5) {
  let i = P.length - 1; while (i > 0 && P[i][0] > c) i--; const [a, n, o = {}] = P[i], q = paso(n, c, o), D = (o.d || d) * 0.9, t = i ? (c - a) / D : 9; if (t >= 2.4) return q; const [b, m, e = {}] = P[i - 1], r = paso(m, c, e), k = su(t), z = mez(r, q, k), br = t < 2.4 ? 1 - Math.exp(-3.6 * t) * cos(3.1 * t) : 1, f = br * (1 - su((t - 1.6) / 0.8)) + su((t - 1.6) / 0.8); void b;
  for (let j = 0; j < 8; j++) z.ar[j] = r.ar[j] + (q.ar[j] - r.ar[j]) * f; z.tw = r.tw + (q.tw - r.tw) * f; z.ti = r.ti + (q.ti - r.ti) * f; const alza = sin(PI * cl(t)); z.cy -= 0.035 * alza;
  for (const l of ['R', 'L']) if (t < 1 && Math.hypot(r[l][0] - q[l][0], r[l][2] - q[l][2]) > 0.05) z[l][1] += 0.06 * alza; return z; // al cambiar de paso, el pie se levanta en vez de arrastrarse
}
export const cuerpo = (p, mas = {}) => ({ bal: p, bow: p.bow, arms: [...p.ar, ...p.m], look: p.look, coge: 1, ...mas });
