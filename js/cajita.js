// La nana en caja de música. Las notas salen de la grabación de Clara (musica/nana.mp3): si menor, compás de tres. Ella la canta sin nada debajo; el acompañamiento es de la caja.
const T = 0.92; // lo que dura un tiempo: a 65, como la canta
// [nota, tiempo]: el tarareo y el verso, que son los mismos dos compases de siempre
const TARAREO = [[59, 0], [61, 1.67], [62, 2], [67, 3], [66, 3.67], [64, 4.33], [62, 5], [59, 6]];
const VERSO = [[59, 0], [62, 1], [66, 2], [69, 3], [71, 4], [69, 4.67], [66, 5.33], [66, 7], [67, 7.5], [66, 8.5], [62, 9], [61, 10], [61, 11], [59, 12]];
const Bm = [47, 54, 59], G = [43, 50, 59], D = [50, 57, 62], Fm = [42, 49, 57], Em = [40, 47, 55];
const BAJO = [Bm, D, Bm, Em, Fm, Bm]; // un acorde cada tres tiempos
export const PUAS = (() => { // [nota, segundo, fuerza]
  const L = [], oct = 12, pon = (m, b, g) => L.push([m + oct, b, g]), acorde = (A, b, g, n = 3) => { for (let i = 0; i < n; i++) pon(A[i], b + i, i ? g * 0.7 : g); };
  for (const [m, b] of TARAREO) pon(m, b, 1); acorde(Bm, 0, 0.26); acorde(G, 3, 0.26); acorde(Bm, 6, 0.24);
  const verso = (b0, dos) => { for (const [m, b] of VERSO) { pon(m, b0 + b, b % 3 ? 0.92 : 1.05); if (dos && !(b % 1.5)) pon(m + 12, b0 + b + 0.03, 0.3); } BAJO.slice(0, 5).forEach((A, i) => { const c = [0, 1, 2, 3, 4][i]; acorde(c === 3 ? Em : c === 4 ? Fm : A, b0 + c * 3 - (c === 3 ? 1.5 : c === 4 ? 2 : 0), 0.26, c === 2 || c === 3 ? 2 : 3); }); acorde(Bm, b0 + 12, 0.26); if (dos) for (const k of [1.5, 4, 7, 9.5]) pon([66, 74, 71, 69][[1.5, 4, 7, 9.5].indexOf(k)], b0 + k + 0.5, 0.2); };
  verso(9, 0); verso(24, 1); for (const [m, b, g] of [[59, 39.6, 0.5], [62, 40.5, 0.45], [66, 41.5, 0.4], [71, 42.7, 0.5]]) pon(m, b, g); // y se le acaba la cuerda
  const seg = (b) => b * T + (b > 36 ? (b - 36) ** 2 * 0.035 : 0); return L.map(([m, b, g]) => [m, seg(b), g]).sort((a, b) => a[1] - b[1]);
})();
export const DURA_CAJITA = PUAS[PUAS.length - 1][1] + 4;
// una púa: la barrita de acero vibra en su nota, en su octava y en dos parciales que no son armónicos y se apagan enseguida; antes se oye el clavo soltarla
function pua(C, sale, m, t, g, ruido) {
  const f = 440 * 2 ** ((m - 69) / 12), cae = Math.min(3.4, 2.6 * (523 / f) ** 0.6); // las graves duran más
  for (const [k, a, d, des] of [[1, 1, 1, 0], [1, 0.35, 0.8, 1.3], [2, 0.2, 0.5, 0], [6.27, 0.11, 0.09, 0], [3.01, 0.07, 0.3, 0]]) { if (f * k > 14000) continue; const o = C.createOscillator(), e = C.createGain(); o.type = 'sine'; o.frequency.value = f * k; o.detune.value = des * 2; e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(g * a, t + 0.003); e.gain.exponentialRampToValueAtTime(0.0001, t + cae * d + 0.03); o.connect(e); for (const s of sale) e.connect(s); o.start(t); o.stop(t + cae * d + 0.06); }
  if (ruido) { const s = C.createBufferSource(), b = C.createBiquadFilter(), e = C.createGain(); s.buffer = ruido; b.type = 'bandpass'; b.frequency.value = 4300; b.Q.value = 2.5; e.gain.setValueAtTime(g * 0.5, t); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.018); s.connect(b).connect(e); for (const q of sale) e.connect(q); s.start(t, Math.random()); s.stop(t + 0.03); }
}
// g: volumen · hasta: segundos que suena
export function toca(C, sale, g, hasta = 99, ruido = null, t0 = C.currentTime + 0.2) { for (const [m, q, a] of PUAS) if (q < hasta) pua(C, sale, m, t0 + q + Math.random() * 0.012, g * a, ruido); if (ruido) for (let q = 0; q < Math.min(hasta, DURA_CAJITA - 3); q += 0.115) { const s = C.createBufferSource(), b = C.createBiquadFilter(), e = C.createGain(); s.buffer = ruido; b.type = 'bandpass'; b.frequency.value = 2600; b.Q.value = 4; e.gain.setValueAtTime(g * 0.018, t0 + q); e.gain.exponentialRampToValueAtTime(0.0001, t0 + q + 0.012); s.connect(b).connect(e); for (const x of sale) e.connect(x); s.start(t0 + q, Math.random()); s.stop(t0 + q + 0.02); } }
