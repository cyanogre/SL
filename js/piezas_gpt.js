// Piezas de la lupa. Cotas en centímetros. El frente de cada objeto mira a +Z.
import * as THREE from '../vendor/three.module.min.js';
import { PI, V, liso, metal, cristal, lienzo, azar, siembra, papel, veta, madera, letra,
  malla, grupo, en, redondo, caja, plano, torno, cil, bola, perfil } from './taller.js';

const nombra = (G, o) => { G.userData.pz = { ...G.userData.pz, ...o }; return G; };
const lados = [-1, 1], vuelta = 2 * PI, recto = PI / 2;
const laton = () => metal('#d5a258', { roughness: 0.34, metalness: 0.76 });
const anillo = (R, r, m, n = 32, k = 8) => malla(new THREE.TorusGeometry(R, r, k, n), m);
const hilo = (P, r, m, n = 16, k = 6) =>
  malla(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p => V(...p))), n, r, k), m);
function barra(a, b, r, m, n = 8, R = r) {
  const v = V(...a), d = V(...b).sub(v), o = cil(R, r, d.length(), m, n);
  o.position.copy(v.addScaledVector(d, 0.5));
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return o;
}
function contorno(P) {
  return new THREE.Shape(P.map(p => new THREE.Vector2(...p)));
}
// Extrusión centrada, con coordenadas de textura en la cara y bisel corto para los herrajes.
function talla(s, d, m, b, n = 4, w = 1, h = 1) {
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelThickness: b, bevelSize: b,
    bevelSegments: 2, curveSegments: n });
  g.translate(0, 0, -d / 2 + b);
  const { position: p, uv } = g.attributes;
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / w, 0.5 + p.getY(i) / h);
  return malla(g, m);
}
const tabla = (w, h, d, m, b, e = b) => talla(redondo(w - b * 2, h - b * 2, e), d, m, b, 2, w, h);
function tornillo(r, m, n = 16) {
  const t = grupo(en(torno([[0, 0], [0.92, 0], [1, 0.1], [0.96, 0.31], [0.83, 0.4], [0, 0.4]], m, n), 0, 0, 0, recto),
    en(plano(1.48, 0.19, liso('#36241c')), 0, 0, 0.409, 0, 0, azar() * PI));
  t.scale.setScalar(r);
  return t;
}
function roces(x, w, h, n) {
  for (let i = 0; i < n; i++) {
    const a = azar() * w, b = azar() * h;
    x.strokeStyle = azar() < 0.5 ? 'rgba(55,26,14,.12)' : 'rgba(255,230,172,.18)';
    x.lineWidth = 0.4 + azar();
    x.beginPath(); x.moveTo(a, b); x.lineTo(a + azar() ** 4 * 23, b + azar() * 4 - 2); x.stroke();
  }
}
// Papel continuo en espiral, con los cantos algo desiguales y dos vueltas de hilo encerado.
function rollo(r, h) {
  const hoja = lienzo(512, 256, (x, w, h) => papel(x, w, h, '#ead7a6', 1.3), { side: THREE.DoubleSide });
  const g = new THREE.PlaneGeometry(1, 1, 160, 8), { position: p, uv } = g.attributes;
  const cantos = [[],[]];
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i), v = uv.getY(i), a = u * vuelta * 4.35, R = r * (0.39 + 0.61 * u);
    p.setXYZ(i, R * Math.sin(a), h * (v - 0.5 + 0.012 * Math.sin(19 * u) + 0.007 * u), R * Math.cos(a));
    if (v===0 || v===1) cantos[v].push([p.getX(i),p.getY(i),p.getZ(i)]);
  }
  g.computeVertexNormals();
  const M = liso('#933823'), G = grupo(malla(g, hoja));
  const filo = liso('#b38b59');
  for (const P of cantos) G.add(hilo(P,0.017*r,filo,160,5));
  for (const s of lados) G.add(en(anillo(r * 0.96, r * 0.048, M), 0, s * 0.059 * r, 0, recto + s * 0.012));
  G.add(en(bola(r * 0.135, M), 0, 0, r), hilo([[0, 0, r], [0.3*r, 0.19*r, r], [0.56*r, 0.75*r, 0.91*r]], 0.045*r, M),
    hilo([[0, 0, r], [-0.2*r, 0.09*r, r], [-0.59*r, -0.56*r, 0.9*r]], 0.045*r, M));
  return G;
}

// ---------- Reina de ébano ----------
function reina() {
  siembra(107);
  const G = new THREE.Group(), E = lienzo(768, 1024, (x, w, h) => {
    veta(x, w, h, '#211c1b', '#060508'); roces(x, w, h, 620);
    for (let i = 0; i < 110; i++) {
      x.fillStyle = 'rgba(153,99,56,.09)'; x.fillRect(azar() * w, azar() * h, 0.8, 80 * azar());
    }
  }, { roughness: 0.29 });
  const oscuro = madera('#291912', '#110905');
  // El fondo y las paredes del taladro se encuentran con el pie en el labio de la boca.
  const hueco = torno([[0, 1.86], [0.36, 1.78], [0.45, 1.75], [0.46, 1.72], [0.46, 0.055],
    [0.47, 0.022], [0.5, 0]], oscuro, 72);
  const pie = torno([[0.5, 0], [1.78, 0], [1.87, 0.015], [1.92, 0.05], [1.94, 0.1], [1.94, 0.16],
    [1.91, 0.2], [1.84, 0.22], [1.84, 0.26], [1.95, 0.31], [2, 0.37], [2.015, 0.46],
    [2, 0.55], [1.96, 0.63], [1.87, 0.72], [1.55, 0.94], [1.42, 1.08], [1.35, 1.23],
    [1.33, 1.32], [1.36, 1.36], [1.45, 1.39], [1.49, 1.44], [1.49, 1.51], [1.45, 1.56],
    [1.34, 1.59], [1.26, 1.6], [1.21, 1.64], [1.2, 1.7], [1.23, 1.74], [1.24, 1.78],
    [1.2, 1.83], [1.13, 1.85], [1.06, 1.94], [0.97, 2.15], [0.86, 2.52], [0.76, 3.01],
    [0.68, 3.54], [0.621, 4.1], [0.59, 4.68], [0.587, 5.06], [0.61, 5.42], [0.67, 5.73],
    [0.75, 5.93], [0.89, 6.13], [1.03, 6.22], [1.21, 6.27], [1.3, 6.31], [1.34, 6.37],
    [1.34, 6.44], [1.29, 6.49], [1.12, 6.52], [0.93, 6.53], [0.87, 6.56], [0.88, 6.61],
    [1.04, 6.65], [1.09, 6.7], [1.09, 6.75], [1.04, 6.8], [0.83, 6.84], [0.78, 6.9],
    [0.77, 7.04], [0.8, 7.15], [0.89, 7.18], [0.93, 7.23], [0.93, 7.28], [0.89, 7.33],
    [0.85, 7.35]], E, 112);
  G.add(pie, hueco);
  // Nueve puntas vaciadas por dentro. A la de la derecha le falta una lasca oblicua.
  const n = 288, copa = torno([[0.85, 7.35], [0.87, 7.45], [0.95, 7.68], [1.08, 7.94],
    [1.25, 8.26], [1.39, 8.5], [1.4, 8.54], [1.38, 8.58], [1.33, 8.6], [1.25, 8.59],
    [1.21, 8.55], [1.03, 8.25], [0.88, 7.99], [0.76, 7.8], [0.66, 7.75]], E, n);
  const g = copa.geometry, p = g.attributes.position, col = [];
  for (let i = 0; i < p.count; i++) {
    const a = vuelta * Math.floor(i / 15) / n, y = p.getY(i), t = Math.max(0, (y - 7.68) / 0.92);
    const valle = Math.pow((1 - Math.cos(9 * a)) / 2, 0.72);
    const corte = Math.max(0, 1 - Math.abs(a - 0.67) / 0.24);
    const roto = Math.min(0.45 + 0.13 * Math.sin(25 * a) + 0.018 * Math.cos(123 * a), corte * 3);
    const baja = Math.max(valle * 0.61, roto) * t;
    const r = Math.hypot(p.getX(i), p.getZ(i)) - 0.56 * baja;
    p.setXYZ(i, r * Math.sin(a), y - baja, r * Math.cos(a));
    const k = roto > valle * 0.61 && i % 15 >= 6 && i % 15 <= 10 ? 1 : 0;
    col.push(1 + k * 9, 1 + k * 4, 1 + k * 2);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  copa.material = E.clone(); copa.material.vertexColors = true;
  G.add(copa, torno([[0.66, 7.75], [0.64, 7.95], [0.71, 8.14], [0.8, 8.37], [0.81, 8.52],
    [0.785, 8.67], [0.72, 8.81], [0.61, 8.94], [0.47, 9.04], [0.29, 9.1], [0.19, 9.12],
    [0.17, 9.17], [0.22, 9.2], [0.27, 9.28], [0.29, 9.39], [0.27, 9.5], [0.21, 9.59],
    [0.12, 9.65], [0, 9.675]], E, 96));
  const paño = lienzo(512, 512, (x, w, h) => {
    x.fillStyle = '#225039'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 84000; i++) {
      x.fillStyle = azar() < 0.56 ? '#0f261944' : '#b4bd702b';
      x.fillRect(azar() * w, azar() * h, 1, 1 + azar() * 3);
    }
    const b = x.createRadialGradient(256, 256, 187, 256, 256, 256);
    b.addColorStop(0, '#94743500'); b.addColorStop(1, '#96763b66'); x.fillStyle = b; x.fillRect(0, 0, w, h);
  }, { roughness: 1 });
  paño.bumpMap = paño.map; paño.bumpScale = 0.025;
  const disco = torno([[0, -0.087], [1.78, -0.087], [1.81, -0.079], [1.82, -0.06],
    [1.82, -0.026], [1.79, 0], [0, 0]], paño, 112);
  const { position, uv } = disco.geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, 0.5 + position.getX(i)/3.64, 0.5 + position.getZ(i)/3.64);
  const fieltro = en(grupo(en(disco, 0, 0, 1.82)), 0, 0, -1.82);
  const nota = en(rollo(0.347, 1.54), 0.035, 0.84, -0.015, 0.1194, 0.41);
  G.add(fieltro, nota);
  return nombra(G, { fieltro, hueco, papel: nota });
}

// ---------- Metrónomo ----------
function escala() {
  return lienzo(360, 1024, (x, w, h) => {
    papel(x, w, h, '#f3e5be', 0.65);
    const tinta = '#38251a', lacre = '#973e24';
    x.strokeStyle = lacre; x.lineWidth = 3; x.strokeRect(10, 10, 340, 1004);
    x.lineWidth = 1.5; x.strokeRect(16, 16, 328, 992);
    for (const a of [99, 105, 145, 215]) x.fillRect(a, 26, 1.3, 972);
    const tempos = ['Largo', 'Adagio', 'Andante', 'Moderato', 'Allegro', 'Presto'];
    tempos.forEach((t, i) => {
      const y = 40 + i * 158;
      x.fillStyle = lacre; x.fillRect(30, y, 56, 2);
      letra(x, t, 68, y + 80, 32, lacre, 'Georgia', { r: -recto, b: 600 });
    });
    const bpm = [40,44,48,52,56,60,66,72,76,80,84,88,92,96,100,104,108,112,116,120,126,132,138,144,152,160,168,176,184,192,200,208];
    bpm.forEach((b, i) => {
      const y = 47 + i * 30;
      x.fillStyle = tinta; x.fillRect(117, y, 126, 2); x.fillRect(135, y + 15, 87, 1.3);
      letra(x, String(b), 286, y + 10, 29, i % 4 ? tinta : lacre, 'Georgia', { b: 600 });
    });
    roces(x, w, h, 300);
  }, { roughness: 0.44 });
}
function metronomo() {
  siembra(37);
  const G = new THREE.Group(), W = madera('#7d3422', '#32100e', { roughness: 0.32 }),
    W2 = madera('#54231c', '#230f0d', { roughness: 0.35 }), L = laton(), N = liso('#281c17'),
    A = metal('#45403a', { metalness: 0.69 }), haya = madera('#ad7445', '#613215');
  // Zócalo hueco, con la misma veta entre los dos costados y el falso travesaño.
  const faja = lienzo(768, 180, (x, w, h) => {
    x.save(); x.translate(0, h); x.rotate(-recto); veta(x, h, w, '#853c29', '#3f1b10'); x.restore();
    for (const y of [20, 156]) {
      x.fillStyle = '#351608'; x.fillRect(0, y, w, 5); x.fillStyle = '#c0864a'; x.fillRect(0, y, w, 2);
    }
    roces(x, w, h, 200);
  }, { roughness: 0.39 });
  for (const s of lados) for (const q of lados)
    G.add(en(torno([[0,0],[0.44,0],[0.5,0.04],[0.54,0.16],[0.61,0.24],[0.61,0.3],[0.55,0.34],[0,0.34]], N), 4*s, 0, 3.85*q));
  G.add(en(caja(11.7, 0.44, 11.2, W2, 0.1), 0, 0.56),
    en(caja(11.28, 0.12, 10.78, L, 0.035), 0, 0.84),
    en(caja(11.08, 1.44, 0.44, W, 0.05), 0, 1.62, -5.07),
    en(caja(11.4, 0.38, 10.94, W2, 0.086), 0, 2.53),
    en(caja(10.88, 0.12, 10.46, W, 0.034), 0, 2.78));
  const cajon = new THREE.Group();
  for (const s of lados) {
    G.add(en(caja(2.12, 1.44, 10.14, faja, 0.038), 4.48*s, 1.62, 0.22),
      en(tabla(0.32, 9.25, 0.04, haya, 0.011), 2.91*s, 0.92, 0.18, -recto));
    cajon.add(en(caja(0.19, 1, 8.48, haya, 0.036), s*3.16, 1.65, 0.65));
  }
  cajon.add(en(caja(6.76, 1.386, 0.4, faja, 0.038), 0, 1.62, 5.09),
    en(caja(6.51, 0.21, 8.68, haya, 0.035), 0, 1.045, 0.55),
    en(caja(6.51, 1, 0.2, haya, 0.03), 0, 1.65, -3.69),
    en(caja(6.12, 8.04, 0.04, liso('#532323'), 0.013), 0, 1.17, 0.65, -recto));
  G.add(cajon);
  // Caras convergentes. El bastidor frontal tiene su propio plano inclinado.
  const altura = 18.16, ang = Math.atan(0.19), H = altura / Math.cos(ang);
  function ahusa(o, h, k) {
    const g = o.geometry, p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - (0.5 + p.getY(i)/h) * (1 - k)));
    g.computeVertexNormals(); return o;
  }
  const cuerpo = ahusa(caja(10.52, altura, 9.18, W, 0.095), altura, 3.14/10.52);
  const g = cuerpo.geometry, p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 - 0.38 * (p.getY(i) + altura/2) / 9.18));
  g.computeVertexNormals();
  G.add(en(cuerpo, 0, 2.84 + altura/2, -0.52));
  const F = en(new THREE.Group(), 0, 2.84, 4.07, -ang), frente = new THREE.Group();
  G.add(F); F.add(frente);
  const trapecio = (a, b, y, Y) => contorno([[-a,y],[a,y],[b,Y],[-b,Y]]);
  function marco(a, b, y, Y, ancho, d, z, m, padre, bisel) {
    const s = trapecio(a,b,y,Y);
    s.holes.push(trapecio(a - ancho, b - ancho, y + ancho, Y - ancho));
    padre.add(en(talla(s, d, m, bisel, 2, 10.5, H), 0, H/2, z));
  }
  // Listones de canto, fondos y moldura de la luna desmontable.
  const B = H/2;
  marco(5.13, 1.49, -B+0.07, B-0.2, 0.29, 0.85, 0.425, W2, F, 0.04);
  marco(5.1, 1.46, -B+0.1, B-0.263, 0.64, 0.26, 0.98, W, frente, 0.052);
  marco(4.6, 0.96, -B+0.6, B-0.763, 0.085, 0.05, 1.135, L, frente, 0.012);
  const vidrio = trapecio(4.408, 0.768, -B+0.792, B-0.955);
  frente.add(en(malla(new THREE.ShapeGeometry(vidrio), cristal('#d3e9df', 0.115)), 0, B, 0.966));
  for (const s of lados) {
    frente.add(en(tornillo(0.093, L), s*4.68, 0.4, 1.11), en(tornillo(0.082, L), s*1.05, H-0.563, 1.11));
    F.add(barra([s*5.16, 0.09, 0.39], [s*1.526, H-0.22, 0.39], 0.043, L, 12));
  }
  frente.add(en(torno([[0,0],[0.245,0],[0.25,0.04],[0.22,0.09],[0.1,0.1],[0.1,0.19],
    [0.19,0.22],[0.2,0.28],[0.15,0.34],[0,0.37]], L), 0, 0.41, 1.11, recto));
  G.add(en(caja(3.52, 0.35, 3.63, W2, 0.08), 0, 21.175, 0.045),
    en(caja(3.26, 0.09, 3.38, L, 0.024), 0, 21.395, 0.045),
    en(caja(3.19, 0.26, 3.28, W, 0.082), 0, 21.57, 0.045));
  const dorsal = en(new THREE.Group(), 0, 2.84, -5.11, ang, PI);
  G.add(dorsal);
  dorsal.add(en(ahusa(caja(8.86, H-1.5, 0.08, W2, 0.027), H-1.5, 2.13/8.86), 0, B, 0.04));
  for (const s of lados) for (const y of [1.14, H-1.14]) dorsal.add(en(tornillo(0.115, L), s*(4.13-0.196*y), y, 0.08));
  for (let i = 0; i < 6; i++) dorsal.add(en(caja(3.68-i*0.19, 0.155, 0.05, N, 0.021, 0.056), 0, 4.4+i*0.38, 0.105));

  F.add(en(ahusa(caja(4.61, 14.58, 0.095, L, 0.035), 14.58, 2.75/4.61), 0, 10.02, 0.0475),
    en(ahusa(caja(4.44, 14.4, 0.07, escala(), 0.026), 14.4, 2.59/4.44), 0, 10.02, 0.13));
  for (const s of lados) F.add(en(tornillo(0.086, A), s*1.92, 3.15, 0.165));
  const pendulo = en(new THREE.Group(), 0, 2.05, 0.43), peso = en(new THREE.Group(), 0, 8.43);
  F.add(en(torno([[0,0],[0.55,0],[0.58,0.04],[0.58,0.1],[0.5,0.14],[0.27,0.17],[0.23,0.37],[0,0.37]], L), 0, 2.05, 0, recto), pendulo);
  pendulo.add(en(caja(0.179, 16.18, 0.12, A, 0.035), 0, 7.2),
    en(caja(0.39, 0.42, 0.18, L, 0.05), 0, -0.68, 0.15),
    en(cil(0.33, 0.36, 0.13, A, 40), 0, 0, 0.125, recto), en(tornillo(0.22, L), 0, 0, 0.19), peso);
  peso.add(en(perfil([[-0.86,0],[-0.46,-0.47],[0.46,-0.47],[0.86,0],[0.46,0.46],[-0.46,0.46]], 0.17, L, 0.036), 0, 0, 0.181),
    en(tabla(0.91, 0.37, 0.04, W2, 0.013), 0, 0, 0.322), en(tornillo(0.13,L), 0, 0, 0.342));
  for (const s of lados) peso.add(en(tabla(0.16, 0.82, 0.2, L, 0.027), s*0.18, 0, -0.04));
  peso.add(en(tabla(0.49, 0.82, 0.073, L, 0.021), 0, 0, -0.1765));
  // Llave calada con el origen en el eje del muelle.
  const llave = en(new THREE.Group(), 4.55, 6.34, -0.42);
  G.add(llave);
  llave.add(en(torno([[0,0],[0.22,0],[0.24,0.08],[0.24,0.19],[0.18,0.24],[0.13,0.25],
    [0.13,0.93],[0.2,1],[0.2,1.13],[0,1.13]], L), 0, 0, 0, 0, 0, -recto));
  const alas = new THREE.Shape();
  alas.moveTo(1.13,-0.21); alas.bezierCurveTo(0.74,-1.53,2.34,-1.44,1.88,-0.42);
  alas.quadraticCurveTo(1.6,0,1.88,0.42); alas.bezierCurveTo(2.34,1.44,0.74,1.53,1.13,0.21); alas.closePath();
  for (const s of lados) {
    const ojo = new THREE.Path(); ojo.absarc(1.495, 0.735*s, 0.235, 0, vuelta, true); alas.holes.push(ojo);
  }
  llave.add(talla(alas, 0.21, L, 0.034, 14)); llave.rotation.x = 0.33;
  return nombra(G, { frente, pendulo, peso, llave, cajon });
}

// ---------- Radio de bolsillo ----------
function dial() {
  return lienzo(768, 768, (x, w, h) => {
    const oro = '#f1cb83', marfil = '#fff2ce';
    x.fillStyle = '#123839'; x.fillRect(0, 0, w, h); roces(x, w, h, 1400);
    x.translate(384, 384);
    for (const r of [148, 154, 212, 343, 358]) {
      x.strokeStyle = oro; x.lineWidth = r === 343 ? 4 : 2;
      x.beginPath(); x.arc(0, 0, r, 0, vuelta); x.stroke();
    }
    for (let i = 0; i <= 100; i++) {
      x.save(); x.rotate((i/100 - 0.5)*4.94);
      x.fillStyle = i%10 === 0 ? '#ffb461' : marfil;
      x.fillRect(i%10 ? -1.2 : -3.5, -338, i%10 ? 2.4 : 7, i%10 === 0 ? 42 : i%5 ? 14 : 26);
      x.fillRect(-1.5, -210, 3, i%5 ? 10 : 28);
      x.restore();
    }
    [54,60,66,72,80,90,100,115,130,145,160].forEach((v, i) => {
      const a = (i/10 - 0.5)*4.94;
      letra(x, String(v), 255*Math.sin(a), 15-255*Math.cos(a), 41, marfil, 'Arial', { b: 700 });
    });
    x.strokeStyle = oro; x.lineWidth = 5;
    for (let i = 0; i < 3; i++) {
      x.beginPath(); x.moveTo(-65+i*15, 248+i*17); x.lineTo(65-i*15, 248+i*17); x.stroke();
    }
  }, { roughness: 0.58 });
}
function rejilla() {
  // Los huecos dejan ver el tejido oscuro detrás. El anillo claro marca el borde estampado.
  const m = lienzo(1024, 896, (x, w, h) => {
    const fondo = x.createLinearGradient(0, 0, w/3, h);
    fondo.addColorStop(0, '#bb8642'); fondo.addColorStop(0.33, '#f1cd83'); fondo.addColorStop(1, '#c59048');
    x.fillStyle = fondo; x.fillRect(0, 0, w, h); roces(x, w, h, 6800);
    for (let j = 0; j < 40; j++) for (let i = 0; i < 45; i++) {
      const a = 23 + i*22 + (j%2)*11, b = 19 + j*22;
      if (Math.hypot(Math.max(0, Math.abs(a-512)-435), Math.max(0, Math.abs(b-448)-371)) > 56) continue;
      x.beginPath(); x.arc(a,b,7.55,0,vuelta);
      x.strokeStyle = '#ffdc92'; x.lineWidth = 3; x.stroke();
      x.beginPath(); x.arc(a,b-0.8,7.2,0,vuelta);
      x.strokeStyle = '#784321'; x.lineWidth = 2.1; x.stroke();
      x.globalCompositeOperation = 'destination-out'; x.fill(); x.globalCompositeOperation = 'source-over';
    }
  }, { alphaTest: 0.48, metalness: 0.64, roughness: 0.4 });
  m.bumpMap = m.map; m.bumpScale = 0.021;
  return m;
}
function correa(L) {
  const cuero = lienzo(128, 1024, (x, w, h) => {
    veta(x,w,h,'#793c23','#32190e'); roces(x,w,h,1300);
    for (const a of [13,111]) {
      x.fillStyle = '#30170d'; x.fillRect(a-3,0,9,h);
      x.fillStyle = '#ddb578'; for (let i=0; i<h; i+=12) x.fillRect(a,i,3,8);
    }
  }, { roughness: 0.54 });
  const G = new THREE.Group();
  // La sección chata de la tira sigue la curva por ambos lados de la muñequera.
  const ruta = new THREE.CatmullRomCurve3([[0.45,0.07,0],[0.94,-0.36,0.04],[1.12,-1.79,0.1],
    [1.05,-5.1,0.31],[1.17,-8.52,0.45],[1.65,-9.64,0.47],[2.24,-9.13,0.32],
    [2.45,-6.27,0.07],[2.15,-2.99,-0.07],[1.54,-0.71,0],[0.95,-0.18,0.04],[0.48,0.19,0]].map(p => V(...p)));
  const geo = new THREE.TubeGeometry(ruta, 112, 1, 16), p = geo.attributes.position;
  for (let i = 0; i <= 112; i++) {
    const c = ruta.getPointAt(i/112), dir = ruta.getTangentAt(i/112), a = V(0,0,1).cross(dir).normalize(),
      b = dir.clone().cross(a);
    for (let j = 0; j <= 16; j++) {
      const t = j*vuelta/16, f = v => Math.sign(v)*Math.pow(Math.abs(v), 0.45);
      const v = c.clone().addScaledVector(a, -f(Math.cos(t))*0.057).addScaledVector(b, f(Math.sin(t))*0.245);
      p.setXYZ(i*17+j, v.x, v.y, v.z);
      geo.attributes.uv.setXY(i*17+j, (Math.sin(t)+1)/2, i/112);
    }
  }
  geo.computeVertexNormals();
  G.add(malla(geo, cuero), en(caja(0.18, 0.72, 0.72, L, 0.048), 0.09, 0, 0),
    en(caja(0.43, 0.33, 0.55, cuero, 0.054), 0.385, 0.08),
    en(tornillo(0.083, L), 0.36, 0.08, 0.275));
  return G;
}
function circuito(G, A, N, L) {
  // Coordenadas vistas desde atrás. El eje Z de esta bandeja apunta a la tapa.
  const B = en(new THREE.Group(), 0, 0, 0.875, 0, PI), cobre = metal('#cc703e', { metalness: 0.73 });
  G.add(B);
  const pistas = lienzo(512, 640, (x,w,h) => {
    x.fillStyle = '#325345'; x.fillRect(0,0,w,h); roces(x,w,h,750);
    for (let i=0; i<57; i++) {
      const a = 18+Math.floor(azar()*15)*30, b = 21+Math.floor(azar()*17)*32;
      x.beginPath(); x.moveTo(a,b); x.lineTo(a,b+41); x.lineTo(a+26,b+67); x.lineTo(a+60,b+67);
      x.strokeStyle = '#948149'; x.lineWidth = 5; x.stroke();
      for (const [u,v] of [[a,b],[a+60,b+67]]) {
        x.beginPath(); x.arc(u,v,8,0,vuelta); x.fillStyle = '#b8a365'; x.fill();
        x.beginPath(); x.arc(u,v,4,0,vuelta); x.fillStyle = '#303730'; x.fill();
      }
    }
  });
  B.add(en(caja(6.83, 8.43, 0.18, pistas, 0.043), 0, 1.4, 0.09),
    en(caja(6.78, 2.59, 0.21, N, 0.05), 0, -4.24, 0.105));
  for (const s of lados) for (const y of [-2.49,5.26]) B.add(en(tornillo(0.148, A), s*3.05, y, 0.18));
  // Pila seca entre dos contactos helicoidales.
  const pila = en(new THREE.Group(), 0, -4.23, 1.21, 0, 0, -recto);
  const rojo = liso('#99311f', { roughness: 0.35 }), azul = liso('#245c68', { roughness: 0.32 });
  pila.add(torno([[0,-2.35],[0.83,-2.35],[0.93,-2.32],[0.98,-2.25],[1,-2.19],[1,2.17],
    [0.96,2.28],[0.89,2.32],[0.32,2.32],[0.29,2.45],[0,2.45]], A),
    cil(1.009,1.009,4.26,rojo,48), en(cil(1.014,1.014,2.52,N,48),0,-0.78),
    en(cil(1.018,1.018,0.08,L,48),0,0.57));
  B.add(pila);
  function espiral(x1,x2,y,z,r,k,m,g) {
    const P = [];
    for (let i=0; i<=k*12; i++) {
      const a = i*PI/6;
      P.push([x1+(x2-x1)*i/(k*12),y+Math.sin(a)*r,z+Math.cos(a)*r]);
    }
    B.add(hilo(P,g,m,k*14));
  }
  for (const s of lados) {
    B.add(en(tabla(0.1,2.24,1.76,A,0.032), s*3.18,-4.23,1.09));
    espiral(s*3.13,s<0 ? -2.35 : 2.45,-4.23,1.21,s<0 ? 0.53 : 0.239,4,A,0.058);
  }
  B.add(barra([-2.83,4.16,0.89],[2.83,4.16,0.89],0.36,N,32));
  for (const s of lados) B.add(en(caja(0.43,1.13,1.32,N,0.094),s*2.32,4.16,0.84));
  espiral(-1.89,0.63,4.16,0.89,0.408,23,cobre,0.048);
  for (const x of [-1.89,0.63]) B.add(hilo([[x,4.16,1.298],[x,3.73,1.14],[x,3.35,0.18]],0.038,cobre));
  for (const [x,y,r,h,m] of [[-2.4,2.29,0.54,1.52,azul],[-1.18,2.4,0.41,1.23,N],
    [-2.35,1.02,0.48,1.38,N],[2.49,-1.61,0.54,1.72,azul],[1.3,-1.7,0.42,1.29,rojo]]) {
    B.add(en(torno([[0,0],[r*0.9,0],[r,0.06],[r,h-0.08],[r*0.9,h],[0,h]],m,24),x,y,0.18,recto),
      en(cil(r*0.79,r*0.82,0.035,A,24),x,y,0.1975+h,recto));
  }
  for (const x of [0.82,2.25]) B.add(en(caja(1.23,1.39,1.48,A,0.07),x,1.98,0.92),
    en(tornillo(0.32,N),x,1.98,1.66));
  const bandas = [rojo, N, azul, L], ocre = liso('#d8b278');
  for (const [x,y] of [[-1.78,-0.34],[-1.78,-1.03],[-1.78,-1.72],[1.95,0.41],[1.95,-0.29],[-0.68,0.79]]) {
    B.add(en(torno([[0,-0.68],[0.16,-0.68],[0.21,-0.59],[0.21,0.59],[0.16,0.68],[0,0.68]],ocre,16),x,y,0.52,0,0,recto));
    bandas.forEach((m,i) => B.add(en(cil(0.217,0.217,0.087,m,16), x-0.44+0.27*i, y, 0.52,0,0,recto)));
    for (const s of lados) B.add(hilo([[x+s*0.68,y,0.52],[x+s*0.91,y,0.49],[x+s*0.95,y,0.18]],0.035,A,6));
  }
  for (const s of lados) B.add(hilo([[3.18*s,-3.34,1.67],[3.32*s,-2.79,1.84],[2.81*s,-2.31,1.91],
    [0.4*s,-2.18,1.11],[0.32*s,-1.79,0.18]],0.062,s>0?rojo:N,28));
}

function transistor() {
  siembra(61);
  const G = new THREE.Group(), L = laton(), N = liso('#24201c', { roughness: 0.41 }),
    A = metal('#c8cbc7', { metalness: 0.82, roughness: 0.26 }), verde = liso('#103536', { roughness: 0.26 });
  const pasta = lienzo(640,1024,(x,w,h) => {
    x.fillStyle = '#fff1cc'; x.fillRect(0,0,w,h);
    for (const [u,v] of [[w,0],[0,h]]) {
      const a = x.createLinearGradient(0,0,u,v);
      a.addColorStop(0,'#b5792b96'); a.addColorStop(0.093,'#cca54200');
      a.addColorStop(0.91,'#bf893900'); a.addColorStop(1,'#aa672476'); x.fillStyle = a; x.fillRect(0,0,w,h);
    }
    roces(x,w,h,3400);
  }, { roughness: 0.3 });
  const canto = liso('#e4ca96', { roughness: 0.36 });
  G.add(en(caja(7.84,12.6,0.79,pasta,0.28,0.37),0,0,1.375),
    en(caja(7.86,12.62,0.105,L,0.032,0.6),0,0,0.9275));
  // Aro de la carcasa. La trasera entera está libre para las piezas del circuito.
  const pared = redondo(7.72,12.48,0.56);
  pared.holes.push(redondo(7.2,11.96,0.41));
  const cajaRadio = talla(pared,2.395,pasta,0.06,8,7.84,12.6);
  const { position, normal, uv } = cajaRadio.geometry.attributes;
  for (let i=0; i<position.count; i++) {
    if (Math.abs(normal.getX(i))>0.7) uv.setX(i,0.5+position.getZ(i)/2.395);
    else if (Math.abs(normal.getY(i))>0.7) uv.setY(i,0.5+position.getZ(i)/2.395);
  }
  G.add(en(cajaRadio,0,0,-0.3225));
  circuito(G,A,N,L);
  // Los nudillos alternos comparten eje, por debajo del canto de la tapa.
  const eje = -6.465, tapa = en(new THREE.Group(),0,eje,-1.74);
  const panel = en(new THREE.Group(),0,-6.3-eje,0);
  panel.add(en(caja(7.82,12.52,0.4,pasta,0.163,0.46),0,6.34,0),
    en(caja(6.67,10.72,0.047,canto,0.018,0.32),0,6.32,-0.2235));
  tapa.add(panel);
  for (const s of lados) {
    for (const y of [1.42,11.22]) panel.add(en(tornillo(0.135,L),s*2.89,y,-0.247,0,PI));
    G.add(en(cil(0.175,0.175,1.21,L,24),s*2.37,eje,-1.74,0,0,recto),
      en(tabla(1.21,0.21,0.54,L,0.048),s*2.37,-6.405,-1.36));
    tapa.add(en(cil(0.175,0.175,0.91,A,24),s*1.299,0,0,0,0,recto),
      en(tabla(0.91,0.19,0.19,A,0.034),s*1.299,0.203,0));
  }
  for (let i=0; i<7; i++) panel.add(en(tabla(4.44,0.106,0.057,canto,0.024),0,2.26+0.266*i,-0.2755));
  panel.add(en(tabla(1.62,0.38,0.18,L,0.061),0,12.43,-0.25));
  const hoja = lienzo(512,384,(x,w,h) => {
    papel(x,w,h,'#efda9e',1.6);
    for (const a of [248,253]) {
      x.fillStyle = a===248 ? '#8b5c2433' : '#ffffdd88'; x.fillRect(a,0,3,h);
    }
  });
  const nota = en(caja(4.84,3.54,0.046,hoja,0.014),0.12,7.535,0.304,0,0,-0.072);
  nota.add(en(caja(4.78,3.56,0.043,liso('#cfb57b'),0.013),0.038,-0.042,-0.0445),
    en(caja(4.72,3.51,0.038,liso('#ddc68c'),0.012),0.06,0.015,-0.085),
    en(tabla(1.73,0.47,0.024,liso('#ac7a36',{transparent:true,opacity:0.41}),0.009),-0.52,1.51,0.035,0,0,0.042));
  tapa.add(nota); G.add(tapa);

  // Rejilla, cerquillo y una estrella esmaltada en la esquina.
  const Y = -2.57;
  G.add(en(caja(7.12,6.35,0.203,L,0.09,0.54),0,Y,1.8715),
    en(caja(6.94,6.17,0.1,N,0.043,0.55),0,Y,2.023),
    en(caja(6.83,6.06,0.11,rejilla(),0.043,0.49),0,Y,2.128));
  const estrella = [];
  for (let i=0;i<8;i++) {
    const a = PI*i/4;
    estrella.push([Math.cos(a)*(i%2 ? 0.17 : 0.48),Math.sin(a)*(i%2 ? 0.17 : 0.64)]);
  }
  G.add(en(perfil(estrella,0.037,L,0.018),2.49,-4.62,2.2195), en(bola(0.126,verde),2.49,-4.62,2.257));
  const D = en(new THREE.Group(),0,3.19,1.77);
  G.add(D);
  for (const s of lados) for (let i=-2;i<=2;i++) {
    const w = 0.77-0.075*Math.abs(i);
    D.add(en(tabla(w,0.088,0.099,L,0.027),s*(2.63+w/2),i*0.23,0.0495));
  }
  D.add(en(torno([[0,0],[2.41,0],[2.51,0.064],[2.55,0.15],[2.54,0.24],
    [2.46,0.34],[2.41,0.35],[2.38,0.29],[2.38,0.19],[0,0.19]],verde,96),0,0,0,recto),
    en(torno([[2.36,0.19],[2.38,0.25],[2.37,0.39],[2.33,0.444],[2.24,0.465],
      [2.18,0.44],[2.15,0.39],[2.15,0.225],[0,0.225]],L,96),0,0,0,recto),
    en(malla(new THREE.CircleGeometry(2.15,96),dial()),0,0,0.228));
  const aguja = en(new THREE.Group(),0,0,0.284,0,0,0.78);
  aguja.add(perfil([[-0.074,-0.79],[0.074,-0.79],[0.029,1.96],[0,2.025],[-0.029,1.96]],0.032,liso('#e63821'),0.009),
    en(torno([[0,0],[0.565,0],[0.63,0.04],[0.64,0.11],[0.6,0.14],[0.53,0.14],[0.5,0.11],[0,0.11]],L,56),0,0,0.025,recto),
    en(cil(0.48,0.49,0.054,pasta,48),0,0,0.162,recto),en(tornillo(0.166,L),0,0,0.189));
  D.add(en(cil(0.069,0.069,0.031,A,20),0,0,0.2435,recto), aguja,
    en(torno([[0,0.596],[0.81,0.58],[1.56,0.502],[2.16,0.39]],cristal('#d4edff',0.14),80),0,0,0,recto));
  // Mando moleteado y antena telescópica, con el origen justo en la boca del casquillo.
  const rueda = en(new THREE.Group(),2.61,6.48,0.03);
  G.add(en(cil(0.98,0.93,0.18,L,56),2.61,6.39,0.03),rueda);
  const moleteado = [];
  for (let i=0;i<144;i++) {
    const a = vuelta*i/144, r = i%3 ? 0.866 : 0.788;
    moleteado.push([Math.cos(a)*r,Math.sin(a)*r]);
  }
  rueda.add(en(talla(contorno(moleteado),0.54,N,0.019),0,0.27,0,-recto),
    en(cil(0.691,0.734,0.072,L,48),0,0.576),en(tornillo(0.172,A),0,0.612,-0.04,-recto));
  const antena = en(new THREE.Group(),-2.89,6.73,-0.19);
  G.add(en(torno([[0,0],[0.45,0],[0.49,0.07],[0.45,0.17],[0.34,0.22],[0.34,0.39],[0.29,0.43],[0,0.43]],L),-2.89,6.3,-0.19),
    antena, en(correa(L),3.92,4.89,0.045));
  const tramos = [[0.226,1.92],[0.155,1.76],[0.106,1.7]].map(([r,h]) => cil(r,r,h,A));
  const remates = [
    grupo(torno([[0.226,0],[0.236,0.04],[0.236,0.16],[0.206,0.18],[0.155,0.18]],A),en(anillo(0.22,0.024,N),0,0.08,0,recto)),
    torno([[0.155,0],[0.168,0.04],[0.168,0.11],[0.106,0.14]],A),
    grupo(torno([[0.106,0],[0.19,0.04],[0.212,0.11],[0.212,0.42],[0.19,0.48],[0,0.52]],A),en(anillo(0.21,0.021,N),0,0.19,0,recto))];
  antena.add(...tramos,...remates);
  // Como en trapo(), nivel(0) recoge y nivel(1) extiende, sin deformar el pomo ni los topes.
  antena.userData.nivel = u => {
    let y = 0;
    tramos.forEach((t,i) => {
      t.scale.y = THREE.MathUtils.clamp(3*u-i,0,1);
      t.visible = t.scale.y>0;
      const h = t.geometry.parameters.height*t.scale.y;
      t.position.y = y+h/2;
      remates[i].position.y = y+h;
      y += h+[0.18,0.14,0][i];
    });
  };
  antena.userData.nivel(1);
  return nombra(G, { aguja, rueda, antena, tapa, nota });
}

// ---------- Perpetua ----------
function tablazon(c, vetaOscura, h, filas) {
  return lienzo(1024,h,(x,w,h) => {
    x.save(); x.translate(0,h); x.rotate(-recto); veta(x,h,w,c,vetaOscura); x.restore();
    const d = h/filas;
    for (let i=0; i<filas; i++) {
      for (let a = -azar()*157; a<w; a+=157) {
        x.fillStyle = azar()<0.5 ? 'rgba(244,213,157,.045)' : 'rgba(25,10,6,.065)';
        x.fillRect(a,i*d,157,d);
        x.strokeStyle = '#5d351e98'; x.lineWidth = 1.35;
        x.strokeRect(a,i*d,157,d);
        x.fillStyle = 'rgba(255,221,167,.17)'; x.fillRect(a,i*d+1,157,0.84);
        for (const u of [3,154]) for (const v of [3,d-3]) {
          x.fillStyle = '#341b0b72'; x.fillRect(a+u,i*d+v,1.27,1.27);
        }
      }
    }
    roces(x,w,h,1700);
  }, { roughness: 0.55 });
}
function peana(G,L) {
  const W = lienzo(1024,256,(x,w,h) => {
    x.translate(0,h); x.rotate(-recto); veta(x,h,w,'#70432e','#29150c'); roces(x,h,w,960);
  }, { roughness: 0.37 }), W2 = madera('#482518','#2a130b');
  G.add(en(caja(48.6,0.6,11.4,W2,0.17),0,-5.55),
    en(caja(48,0.17,10.89,L,0.066),0,-5.165),
    en(caja(47.9,1.55,10.74,W,0.15),0,-4.305),
    en(caja(47.36,10.32,0.39,W,0.145),0,-3.335,0,-recto));
  for (const s of lados) {
    G.add(en(torno([[0,0],[1.47,0],[1.56,0.06],[1.56,0.23],[1.46,0.32],[1.18,0.34],
      [1.16,0.48],[1.09,0.56],[0.84,0.63],[0.69,0.84],[0.6,1.08],[0.6,2.13],[0.69,2.28],
      [0.8,2.39],[0.8,2.51],[0.75,2.58],[0.89,2.69],[0.98,2.91],[0.98,3.08],[0.9,3.14],[0,3.14]],L,32),s*13, -3.14));
  }
  const grabado = lienzo(1024,160,(x,w,h) => {
    x.fillStyle = '#dcaf62'; x.fillRect(0,0,w,h); roces(x,w,h,3200);
    for (const t of [10,17]) {
      x.strokeStyle = '#633c1c'; x.lineWidth = t===10 ? 3 : 1; x.strokeRect(t,t,w-2*t,h-2*t);
    }
    for (const d of [2,0]) letra(x,'SANTA BRÍGIDA',w/2+d,108+d,80,d ? '#ffe9ae' : '#392210','Georgia',{b:600,ls:6});
  },{ metalness:0.64, roughness:0.36 });
  const placa = en(caja(10.88,1.68,0.125,grabado,0.042,0.12),0,-4.305,5.4325);
  for (const s of lados) placa.add(en(tornillo(0.167,L),4.77*s,0,0.0625));
  G.add(placa); return placa;
}
// Cuadernas de popa a proa: abscisa, semimanga, arrufo y altura de la quilla.
const secciones = [[-30,0.08,0.93,6.14],[-29.81,1.24,0.87,5.07],[-29.25,2.26,0.79,4.3],
  [-28.18,3.12,0.61,3.51],[-27,3.65,0.43,3.19],[-25.3,4.06,0.22,2.58],[-24,4.28,0.09,1.44],
  [-22.6,4.45,0,0.52],[-20,4.68,0,0.085],[-17.5,4.8,0,0],[-13,4.87,0,0],[-7,4.9,0,0],
  [8,4.9,0,0],[13,4.83,0,0],[17,4.69,0,0.04],[20,4.37,0,0.13],[21.6,4.08,0,0.2],
  [23.5,3.56,0.15,0.37],[25.4,2.82,0.43,0.64],[27.5,1.71,0.95,1.2],[29,0.8,1.47,2.57],
  [29.7,0.36,1.74,4.32],[30,0.052,1.88,7.12]];
function seccion(x) {
  let i=1;
  while (i<secciones.length-1 && x>secciones[i][0]) i++;
  const a = secciones[i-1], b = secciones[i], t = (x-a[0])/(b[0]-a[0]);
  return a.map((v,j) => v + (b[j]-v)*t);
}
// Cada paño acaba en una cuaderna para que los triángulos sigan el arrufo de la cubierta.
function entablado(teca) {
  const P = [], U = [], I = [];
  const fajas = [...secciones, seccion(-21.8), seccion(-14.2)].sort((a,b) => a[0]-b[0]);
  function cara(a,b,c,d) {
    const i = P.length/3;
    for (const v of [a,b,c,d]) { P.push(...v); U.push(0.5+v[0]/60,0.5-v[2]/9.8); }
    I.push(i,i+1,i+2,i,i+2,i+3);
  }
  for (let j=1; j<fajas.length; j++) {
    const [a,r,e] = fajas[j-1], [b,R,E] = fajas[j];
    const hueco = a>=-21.8 && b<=-14.2;
    const f = (x,y,z) => [x,7.55+(x===a ? e:E)+y,z];
    for (const s of lados) {
      const za = (r*0.99-0.027)*s, zb = (R*0.99-0.027)*s;
      const u = hueco ? 2.8*s : 0;
      const tramo = (y,z,Z,v,w,W) => {
        const quad = [f(a,y,z),f(a,v,w),f(b,v,W),f(b,y,Z)];
        cara(...(s===1 ? quad : quad.reverse()));
      };
      tramo(0,u,u,0,za,zb);
      tramo(0,za,zb,-0.034,za+0.034*s,zb+0.034*s);
      tramo(-0.034,za+0.034*s,zb+0.034*s,-0.15,za+0.034*s,zb+0.034*s);
      if (hueco) tramo(-0.15,u,u,0,u,u);
    }
    for (const [x,z] of [[-30,r*0.99],[30,R*0.99],[-21.8,2.8],[-14.2,2.8]]) {
      if (x===a || x===b) {
        if (hueco) continue;
        const quad = [f(x,0,-z),f(x,0,z),f(x,-0.15,z),f(x,-0.15,-z)];
        cara(...(x===b ? quad:quad.reverse()));
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
  g.setIndex(I); g.computeVertexNormals();
  return malla(g,teca);
}
function casco(G,L,N,marfil,teca) {
  const pintura = lienzo(1024,256,(x,w,h) => {
    // Franja de flotación junto a la obra viva. Las tracas siguen la curvatura de cada costado.
    for (const [y,alto,color,osc] of [[0,160,'#20252a','#070c14'],[160,96,'#aa3928','#552317']]) {
      x.save(); x.translate(0,y+alto); x.rotate(-recto); veta(x,alto,w,color,osc); x.restore();
    }
    for (let j=0; j<16; j++) {
      x.fillStyle = '#09080580'; x.fillRect(0,j*16,w,1.6);
      x.fillStyle = '#ffdfaa24'; x.fillRect(0,j*16+2,w,1);
      for (let i=azar()*138; i<w; i+=138) {
        x.fillStyle = '#110c0844'; x.fillRect(i,j*16,1.2,16);
      }
    }
    x.fillStyle = '#e6be79'; x.fillRect(0,13,w,4);
    x.fillStyle = '#d59d4c'; x.fillRect(0,19,w,1.6);
    x.fillStyle = '#d8b986'; x.fillRect(0,157,w,3);
    roces(x,w,h,2900);
  },{ roughness:0.42 });
  const P=[], U=[], I=[];
  // Contorno transversal continuo. El punto de flotación lleva la misma coordenada V en toda la eslora.
  const costado = [[0,0],[0.34,0],[0.56,0.055],[0.73,0.16],[0.86,0.33],[0.94,0.56],
    [0.98,0.79],[0.992,1],[1,1.22],[1.006,1.55],[1.004,1.93],[1,1.985],[0.99,2]];
  const arco = [...costado.slice(1).reverse().map(([z,y]) => [-z,y]), ...costado], K = arco.length;
  secciones.forEach(([x,r,e,k],i) => {
    const flot = Math.max(k+0.025,3.08), alto = 7.4+e;
    arco.forEach(([z,t],j) => {
      const y = t<=1 ? k+(flot-k)*t : flot+(alto-flot)*(t-1);
      P.push(x,y,z*r);
      U.push((x+30)/60,(y<=3.08 ? 96*y/3.08 : 96+160*(y-3.08)/(alto-3.08))/256);
      const a = i*K+j;
      if (i && j) I.push(a-K-1,a-1,a,a-K-1,a,a-K);
    });
  });
  for (const i of [0,(secciones.length-1)*K]) for (let j=1; j<K-1; j++) {
    if (i) I.push(i,i+j,i+j+1); else I.push(i,i+j+1,i+j);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
  g.setIndex(I); g.computeVertexNormals(); G.add(malla(g,pintura));
  G.add(entablado(teca));
  // Regala, pasamanos y candeleros.
  for (const s of lados) {
    const puntos = secciones.map(([x,r,e]) => [x,7.55+e,s*(r-0.055)]);
    G.add(hilo(puntos,0.083,marfil,72,7));
    const baranda = [];
    for (const x of [-30,-29.25,-27.6,-25,-22,-19,-16,-13,-10,-7,-4,-1,2,5,8,11,14,17,20,22.8,25.4,27.5,29,30]) {
      const [,r,e] = seccion(x), y = 7.55+e, z = s*Math.max(0,r-0.155);
      if (z!==0 || s>0) G.add(barra([x,y,z],[x,y+0.78,z],0.037,marfil,6));
      baranda.push([x,y+0.78,z]);
    }
    G.add(hilo(baranda,0.044,marfil,72), hilo(baranda.map(([x,y,z])=>[x,y-0.36,z]),0.024,L,72,5));
    for (const x of [-23,-20,-17,-14,-11,-8,-6,-4,-2,0,2,4,6,8,11,14,17,20,22.5]) {
      const [,r,e] = seccion(x), a = Math.atan((seccion(x-0.1)[1]-seccion(x+0.1)[1])*5);
      G.add(en(ojoBuey(0.217,L,N,12),x,6.39+e,s*r*1.006,0,s>0 ? a : PI-a));
    }
  }
  // Eje, hélice tripala y timón bajo la bovedilla.
  G.add(barra([-27.65,1.64,0],[-23.7,1.64,0],0.16,L,16),
    barra([-28.26,3.43,0],[-28.26,3.76,0],0.124,N,12),
    en(perfil([[-28.7,0.32],[-27.97,0.32],[-27.97,3.32],[-29.1,3.92],[-29.1,1.04]],0.18,liso('#873224'),0.06),0,0,0));
  for (let i=0; i<3; i++) {
    const pala = en(new THREE.Group(),-26.8,1.64,0,vuelta*i/3);
    pala.add(en(perfil([[-0.08,0],[0.1,0],[0.43,0.88],[0.35,1.18],[0.02,1.32],[-0.23,1.19],[-0.23,0.64]],0.06,L,0.042),0,0,0,0,1.12));
    G.add(pala);
  }
}
function ojoBuey(r,L,N,n=16) {
  const o = grupo(en(cil(r*0.84,r,0.072,N,n),0,0,0.018,recto), en(anillo(r*0.85,r*0.15,L,n,5),0,0,0.058));
  return o;
}

function escotilla(x, teca, W, L, N, movil) {
  const H = new THREE.Group();
  if (movil) {
    const trozo = tabla(7.49,5.49,0.15,teca,0.033);
    const { position: p, uv } = trozo.geometry.attributes;
    for (let i=0; i<p.count; i++) uv.setXY(i,0.5+(x+p.getX(i))/60,0.5+p.getY(i)/9.8);
    H.add(en(trozo,0,-0.075,0,-recto));
  }
  H.add(en(tabla(6.69,4.91,0.23,N,0.07),0,0.115,0,-recto),
    en(tabla(6.54,4.77,0.45,W,0.084),0,0.455,0,-recto),
    en(tabla(6.64,4.84,0.18,tablazon('#af7044','#502911',512,10),0.044),0,0.77,0,-recto));
  for (const s of lados) {
    H.add(en(tabla(0.215,4.72,0.057,L,0.023),2.31*s,0.8885,0,-recto));
    for (const q of lados) H.add(en(tornillo(0.071,N,10),s*2.31,0.917,q*2.14,-recto));
    H.add(hilo([[s*0.58,0.86,-0.44],[s*0.58,1.06,-0.34],[s*0.58,1.06,0.34],[s*0.58,0.86,0.44]],0.058,L,10));
  }
  return en(H,x,7.55,0);
}
function bodega(G,teca,W,L,N) {
  const cubierta = escotilla(-18,teca,W,L,N,true), nogal = madera('#4a2b20','#1d110d');
  G.add(cubierta,escotilla(17.72,teca,W,L,N,false),
    en(tabla(7.94,5.93,0.19,nogal,0.045),-18,5.045,0,-recto));
  for (const s of lados) {
    G.add(en(tabla(7.94,2.26,0.34,nogal,0.033),-18,6.27,s*2.794),
      en(tabla(0.34,2.26,5.24,nogal,0.034),-18+s*3.8,6.27,0));
  }
  const nota = en(rollo(0.815,5.96),-18.1,5.98,-0.1,-0.04,0.186,-recto);
  G.add(nota); return { cubierta, papel: nota };
}

// Paños de ventanas encastrados en la caseta. El contraluz cambia de un cristal a otro.
function ventanas(n, madera) {
  return lienzo(96*n,128,(x,w,h) => {
    x.fillStyle = madera ? '#774128' : '#e2d1ad'; x.fillRect(0,0,w,h);
    for (let i=0; i<n; i++) {
      const u = i*96;
      x.fillStyle = '#62381e'; x.fillRect(u+6,5,84,117);
      x.fillStyle = '#ce9854'; x.fillRect(u+9,9,78,109);
      const v = x.createLinearGradient(0,13,0,111);
      v.addColorStop(0,'#131d21'); v.addColorStop(0.58,azar()<0.4 ? '#324346':'#405457'); v.addColorStop(1,'#182120');
      x.fillStyle = v; x.fillRect(u+13,13,70,101);
      x.fillStyle = '#fff2cd38'; x.fillRect(u+18,18,5,80);
      x.fillStyle = '#d6a566'; x.fillRect(u+12,43,72,5);
    }
    roces(x,w,h,180);
  },{ roughness:0.33, metalness:0.17 });
}
function bote(G,s,marfil,W,L,N) {
  const B = en(new THREE.Group(),-1.94,10.44,s*3.39);
  G.add(B);
  // Casco fino, borda de madera y cuatro bancos de través.
  const fondo = torno([[0,0],[0.36,0.025],[0.57,0.12],[0.8,0.32],[0.96,0.62],[1,0.81],
    [0.94,0.81],[0.91,0.62],[0.73,0.34],[0.54,0.19],[0,0.13]],marfil,32);
  const borde = torno([[0.94,0.81],[1,0.81],[1.014,0.87],[0.99,0.91],[0.93,0.91],[0.92,0.85],[0.94,0.81]],W,32);
  for (const o of [fondo,borde]) {
    const p = o.geometry.attributes.position;
    for (let i=0; i<p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setXYZ(i,x*3.04,p.getY(i)+x*x*0.27,z*0.8*(1-0.32*x*x));
    }
    o.geometry.computeVertexNormals(); B.add(o);
  }
  for (const x of [-1.97,-0.73,0.73,1.97])
    B.add(en(tabla(0.31,Math.abs(x)>1 ? 0.81:1.34,0.085,W,0.02),x,0.71+0.026*x*x,0,-recto));
  for (const q of lados) {
    B.add(en(tabla(0.28,1.31,0.54,W,0.047),q*1.39,-0.17,0,-recto));
    B.add(hilo([[q*2.43,-0.44,-s*0.67],[q*2.43,1.25,-s*0.67],
      [q*2.43,1.71,-s*0.57],[q*2.43,1.99,0]],0.068,marfil,14,7),
      barra([q*2.43,2.01,0],[q*2.43,0.45,0],0.027,N,6),
      en(cil(0.084,0.084,0.22,L,10),q*2.43,1.73,0));
  }
}
function casetas(G,L,N,W,marfil,teca) {
  const granate = liso('#a83623'), ocre = liso('#cc822f',{roughness:0.45});
  // Dos cubiertas corridas y la timonera avanzada.
  const pisos = [[0,7.55,14.36,6.68,2.14],[-0.25,10,12.91,4.25,1.86],[4.22,12.17,3.4,5.68,1.83]];
  pisos.forEach(([x,y,w,d,h],i) => {
    const m = i===2 ? W : marfil, a = w+(i===1 ? 0.58:0.74), b = i===0 ? 8.62 : i===1 ? 5.12:6.32;
    G.add(en(caja(w,h,d,m,0.095,0.15),x,y+h/2),
      en(tabla(a,b,0.18,marfil,0.046,0.19),x,y+h+0.09,0,-recto),
      en(tabla(a-0.07,b-0.07,0.13,teca,0.042,0.21),x,y+h+0.245,0,-recto));
    for (const s of lados) {
      const vent = (u,z,l,t,n) => G.add(en(tabla(l,1.04,0.084,ventanas(n,i===2),0.024),u,y+h-0.78,z,0,t));
      vent(x+s*w/2,0,d-0.65,s*recto, i===0 ? 6 : i===1 ? 4:5);
      if (i===2) vent(x,s*d/2,w-0.62,s===1 ? 0:PI,3);
      else {
        for (const q of lados) vent(x+q*w*0.253,s*d/2,w*0.392,s===1 ? 0:PI,5);
        G.add(en(tabla(0.96,h-0.13,0.096,W,0.024,0.095),x,y+h/2,s*d/2,0,s===1 ? 0:PI),
          en(ojoBuey(0.24,L,N),x,y+h-0.62,s*(d/2+0.048),0,s===1?0:PI));
      }
      if (i===0) for (const u of [-6.9,-4.5,-1.95,0.38,2.88,5.01,6.9])
        G.add(barra([u,y,4.1*s],[u,y+h,4.1*s],0.056,marfil));
    }
  });
  // Alerones del puente y luces de posición.
  for (const s of lados) {
    G.add(en(tabla(4.42,1.94,0.21,marfil,0.06),4.14,12.065,s*3.53,-recto),
      en(tabla(3.89,0.64,0.14,marfil,0.063),4.18,12.49,s*4.38),
      en(tabla(3.96,0.09,0.18,W,0.032),4.18,12.855,s*4.38),
      en(cil(0.15,0.17,0.29,s>0 ? liso('#1d7058'):granate,12),5.66,13.045,s*4.38));
    for (const u of [2.42,5.9]) G.add(barra([u,10,4.09*s],[u,11.96,4.09*s],0.053,marfil));
    // Salvavidas con cuatro ligaduras claras.
    const aro = en(anillo(0.432,0.103,granate,32),3.55,12.53,s*4.56);
    for (let i=0; i<4; i++) {
      const a = (i+0.5)*recto;
      aro.add(en(malla(new THREE.TorusGeometry(0.432,0.11,8,4,0.32),marfil),0,0,0,0,0,a-0.16));
    }
    G.add(aro);
    bote(G,s,marfil,W,L,N);
  }
  // Balcón sobre la timonera.
  for (const s of lados) {
    for (const x of [2.34,4.22,6.1]) G.add(barra([x,14.31,s*2.91],[x,14.92,s*2.91],0.04,marfil));
    G.add(barra([2.34,14.92,s*2.91],[6.1,14.92,s*2.91],0.049,L),
      barra([4.22+s*1.88,14.92,-2.91],[4.22+s*1.88,14.92,2.91],0.049,L));
    for (const z of [-0.97,0.97]) G.add(barra([4.22+s*1.88,14.31,z],[4.22+s*1.88,14.92,z],0.04,marfil));
  }
  G.add(en(torno([[0,0],[0.48,0],[0.52,0.12],[0.31,0.19],[0.24,0.29],[0.24,0.76],
    [0.43,0.85],[0.44,0.98],[0.36,1.19],[0.24,1.31],[0,1.38]],L,24),4.35,14.31,0));
  // Chimenea ligeramente caída a popa, con boca abierta y dos zunchos.
  const C = en(new THREE.Group(),-1.45,12.17,0,0,0,0.109);
  G.add(C);
  C.add(torno([[0,-0.17],[1.44,-0.17],[1.47,0.18],[1.31,0.29],[1.2,0.38],[1.18,1],[1.18,3.35],[0,3.35]],ocre,40),
    en(cil(1.18,1.18,1.04,granate,40),0,3.87),
    torno([[1.18,4.39],[1.18,5.82],[1.24,5.86],[1.25,5.97],[1.19,6.04],[1.048,6.04],
      [1.01,5.99],[1.01,4.39],[0,4.39]],N,40));
  for (const y of [0.72,3.35,4.39]) C.add(en(anillo(1.18,0.056,L,36,6),0,y,0,recto));
  for (const s of lados) {
    C.add(barra([-0.96,0.19,s*0.95],[-0.96,4.78,s*0.95],0.107,L,12),
      en(cil(0.155,0.156,0.16,N,12),-0.96,4.86,s*0.95));
    // Manguerotes con interior rojo.
    const toma = en(new THREE.Group(),-4.81,12.17,s*1.59,0,recto*s);
    G.add(toma);
    toma.add(hilo([[0,0,0],[0,1.36,0],[0,1.87,0.12],[0,2,0.48]],0.245,marfil,12,12),
      en(cil(0.51,0.243,0.42,marfil,20),0,2,0.68,recto),
      en(cil(0.435,0.44,0.031,granate,20),0,2,0.905,recto));
  }
}

function arboladura(G,L,N,W,marfil) {
  const cabo = liso('#423328',{roughness:0.94}), lona = liso('#af3021',{side:THREE.DoubleSide});
  const estay = (a,b,r=0.027,f=0.09) => {
    const c = a.map((v,i)=>(v+b[i])/2); c[1]-=f;
    G.add(hilo([a,c,b],r,cabo,10,5));
  };
  for (const s of lados) {
    const x = 11*s, y = s>0 ? 25.64 : 24.45;
    G.add(barra([x,7.55,0],[x,y,0],0.243,W,16,0.128),
      en(torno([[0,0],[0.53,0],[0.57,0.11],[0.47,0.22],[0.36,0.32],[0.31,0.68],[0,0.68]],N,16),x,7.55,0),
      en(cil(0.19,0.26,0.21,L,14),x,y+0.105,0));
    for (const Y of [9.34,15.95,y-3.35]) G.add(en(cil(0.255,0.255,0.23,L,14),x,Y,0));
    G.add(barra([x+0.2,15.95,-3.73],[x+0.2,15.95,3.73],0.101,marfil,10),
      barra([x+0.167,y-3.35,-2.27],[x+0.167,y-3.35,2.27],0.08,W,10));
    for (const q of lados) {
      estay([x,y-0.28,0],[x+0.167,y-3.35,q*2.14],0.019,0.02);
      estay([x,y-3.38,0],[x+0.2,15.95,3.56*q],0.022,0.05);
      for (const d of [-1.84,0,1.84]) estay([x,15.95,0],[x+d,7.55,q*4.34],0.025,0.015);
      // Puntales de carga abiertos a ambas bandas, fuera del rectángulo de la escotilla.
      const extremo = [x+s*(q>0 ? 5.95:5.26),q>0 ? 13.9 : 15.14,q*5.65];
      G.add(barra([x,9.34,q*0.18],extremo,0.152,W,10,0.101));
      estay([x,18.84,0],extremo,0.032);
      estay(extremo,[x+s*9.91,7.55,q*3.82],0.022);
      estay([x+0.2,15.95,q*3.56],[s*25,7.55+seccion(s*25)[2],q*2.82],0.021);
    }
    // Flechastes en el obenque de estribor.
    for (let i=1; i<=13; i++) {
      const t = i/16, d = 1.84*(1-t), z = 4.34*(1-t), h = 7.55+t*8.4;
      G.add(barra([x-d,h,z],[x+d,h,z],0.019,cabo,5));
    }
    estay([x,y-0.23,0],[s*28.2,7.55+seccion(s*28.2)[2],0],0.029,0.23);
    G.add(en(torno([[0,0],[0.6,0],[0.64,0.11],[0.49,0.21],[0.4,0.26],[0.4,0.81],
      [0.51,0.88],[0.51,1.02],[0,1.02]],N,20),24.1*s,7.55+seccion(s*24.1)[2],0));
  }
  estay([-11,24.28,0],[11,25.47,0],0.032,0.8);
  estay([-11,21.09,0],[11,22.28,0],0.02,0.39);
  const bandera = new THREE.PlaneGeometry(1,1,14,2), p = bandera.attributes.position;
  for (let i=0; i<p.count; i++) {
    const u = 0.5-p.getX(i);
    p.setXYZ(i,-11-3.83*u,23.48+1.44*p.getY(i)*(1-u*0.94)-0.49*u,0.34*Math.sin(8*u)*u);
  }
  bandera.computeVertexNormals(); G.add(malla(bandera,lona));
}
function anclaDeProa(G,L,N) {
  const hierro = metal('#70665b',{metalness:0.72,roughness:0.46}), A = new THREE.Group();
  const x = 25.4, a = 0.443;
  G.add(en(ojoBuey(0.414,L,N,24),x,7.22,2.835,0,a),
    en(anillo(0.164,0.049,hierro,16,6),x+0.065,7.22,2.972,0,a+recto));
  en(A,x+0.115,7.22,3.07,0,a);
  A.add(en(anillo(0.229,0.071,hierro,18,6),0,-0.21,0),
    barra([0,-0.41,0],[0,-2.36,0],0.094,hierro,10,0.145),
    barra([-0.72,-0.74,0],[0.72,-0.74,0],0.089,hierro,10),
    hilo([[-0.99,-1.68,0],[-0.65,-2.14,0],[0,-2.39,0],[0.65,-2.14,0],[0.99,-1.68,0]],0.125,hierro,18,8));
  for (const s of lados) A.add(perfil([[s*1.13,-1.32],[s*0.65,-1.74],[s*1.12,-1.89]],0.18,hierro,0.032));
  G.add(A); return A;
}
function perpetua() {
  siembra(22);
  const G = new THREE.Group(), L = laton(), N = liso('#161b1f',{roughness:0.42}),
    W = madera('#915433','#462615'), marfil = liso('#ebdfbf',{roughness:0.49}),
    teca = tablazon('#d29b65','#834827',256,17);
  const placa = peana(G,L);
  casco(G,L,N,marfil,teca);
  const { cubierta, papel } = bodega(G,teca,W,L,N);
  casetas(G,L,N,W,marfil,teca);
  arboladura(G,L,N,W,marfil);
  const ancla = anclaDeProa(G,L,N);
  return nombra(G,{ cubierta, papel, ancla, placa });
}

export const MODELOS = { perpetua, transistor, metronomo, reina };
