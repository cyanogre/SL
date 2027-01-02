// El tablón de Benny («La verdad»): fotos y recortes unidos con hilo rojo. Crece con el caso. Atar dos que de verdad van juntos ordena lo que se sabe, y Benny lo agradece en la tienda.
import * as THREE from '../vendor/three.module.min.js';
import { sfx } from './audio.js';
import { mano, siembra } from './taller.js';
import { claves } from './claves.js';
import { RECORTE } from './recortes.js';
const tinta = (t) => claves(t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*([^*]+)\*/g, '<em>$1</em>')), W = 1536, H = 932, ROJO = '#b5271d', pista = (k) => (S) => S.pistas.includes(k), imagen = (u) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = new URL('../' + u, import.meta.url).href; });
// x, y: el centro · w: ancho · r: giro · l: lo que escribió Benny debajo · t: lo que se ve al acercarse
export const PIEZAS = {
  leo: { x: 740, y: 475, w: 250, r: 0.03, l: 'L. MARSH', n: 'Mi foto', t: 'Yo, bajando del ferry. Estoy de espaldas y se me nota que pesa la maleta. Por la derecha entra un brazo para ayudarme con ella.' },
  ada: { x: 440, y: 480, w: 166, r: -0.05, l: 'A. MARSH. ¿DÓNDE ESTÁ?', n: 'Mi madre', t: 'Mi madre de espaldas, en un pasillo del hotel. Va pegada a la pared, para no pisar lo que acaba de fregar.' },
  ferry: { x: 1010, y: 162, w: 220, r: 0.045, l: 'TODOS LOS QUE LLEGAN', n: 'El ferry', t: 'El ferry, visto desde tierra. Hay tres personas saludando. Benny ha averiguado quiénes son dos.' },
  mapa: { x: 182, y: 175, w: 242, r: -0.04, n: 'El plano', t: 'La isla, dibujada a lápiz por alguien con prisa. Entre el hotel y la emisora Benny ha medido los pasos. Le salen distintos cada vez.' },
  luces: { x: 1300, y: 178, w: 210, r: 0.07, l: 'NO SON BARCOS', n: 'Las luces', t: 'Tres luces encima del agua. Por detrás pone «NO SON BARCOS» y, con otro bolígrafo, «preguntar si son barcos».' },
  pulpo: { x: 1310, y: 772, w: 228, r: -0.05, l: 'FALTA UNO', n: 'El pulpo', t: 'El pulpo del jueves. Siete patas, contadas y numeradas. En el sitio de la octava hay un interrogante.' },
  muelle: { x: 1020, y: 498, w: 158, r: -0.035, l: 'PANTALÁN, 1974', n: 'La foto del muelle', t: 'Cuatro hombres remiendan una red y ninguno mira a la cámara. Detrás, con la niebla, hay otro que sí.' },
  fiesta: { x: 770, y: 764, w: 128, r: 0.05, l: 'FIESTA DEL PUERTO', n: 'La fiesta', t: 'Farolillos, gente bailando y alguien a punto de tirar un vaso. En el borde, medio cortado, un señor brinda con el que hace la foto.' },
  reloj: { x: 180, y: 458, w: 234, r: 0.05, l: '¿QUIÉN ROMPE UN RELOJ?', n: 'El periódico', t: 'El periódico del lunes. Las tres y siete ocupan más sitio que el nombre de Lena.', si: pista('expediente') },
  cinta: { x: 186, y: 772, w: 218, r: -0.06, n: 'La cinta del viernes', t: 'La etiqueta de la cinta de su padre. Benny ha puesto la caja y se ha quedado la cinta en el bolsillo.', si: pista('silencio') },
  estudio: { x: 460, y: 784, w: 214, r: 0.03, l: '3:00. NADIE', n: 'El estudio', t: 'El estudio de Radio Merrow con la silla un poco apartada, como si acabaran de levantarse.', si: pista('silencio') },
  hotel: { x: 735, y: 172, w: 214, r: -0.03, l: 'LA TERCERA PLANTA', n: 'El hotel', t: 'El hotel, de noche, en temporada baja. Hay una ventana encendida en el tercero.', si: pista('centralita') },
  perpetua: { x: 450, y: 162, w: 202, r: 0.05, n: 'El «Perpetua»', t: 'El barco, en la portada. Debajo, cinco apellidos. Benny los ha copiado a mano al lado, con las edades.', si: (S) => S.pistas.includes('poliza') || S.pistas.includes('bobinaA') },
  faro: { x: 1305, y: 478, w: 208, r: -0.04, l: '40 MINUTOS', n: 'El faro', t: 'El faro, a medio tragar por la niebla. El círculo lo hizo Benny con un lápiz de los de marcar el queso.', si: pista('faro') },
  copas: { x: 1040, y: 796, w: 190, r: 0.05, l: 'UNA ESTÁ LIMPIA', n: 'Las dos copas', t: 'La mesa de Victor. Vera dejó que Benny hiciera la foto a cambio de que no dijera lo de los ovnis.', si: pista('copas') },
};
// los hilos que se pueden atar: a, b, cuándo, y lo que se saca en claro
export const UNIONES = [
  { id: 'loco', a: 'luces', b: 'pulpo', t: '~ Até las luces al pulpo. Benny dejó de colocar latas.\n^l¡Por fin alguien! ^iLlevo tres años diciéndolo y todo el mundo me cambia de tema.\n- ¿Y qué tienen que ver?\n^pNo lo sé. ^nPero ahora está el hilo.' },
  { id: 'cinta', a: 'cinta', b: 'estudio', si: pista('silencio'), t: '~ Fui de la cinta a la silla vacía. A las tres en punto Lena tenía que estar hablando y en la radio sólo se oía la habitación.\n^pMi padre decía que era la noche que mejor se oyó la emisora.' },
  { id: 'hotel', a: 'ada', b: 'hotel', si: pista('centralita'), t: '~ Até a mi madre al hotel. A las tres menos diez estaba en la centralita, con los auriculares puestos.\n^nEntonces este hilo de aquí me sobra.\n~ Quitó el que iba de mi madre al periódico. Lo enrolló y se lo guardó.' },
  { id: 'hora', a: 'reloj', b: 'hotel', si: (S) => S.hilos.includes('hora'), t: '~ Uní el periódico con la ventana encendida. Tres, cero, siete.\n^s¿Una habitación? ^tDoce años buscando quién rompió ese reloj. ^bDoce, Leo. Y era un número de habitación.' },
  { id: 'parte', a: 'perpetua', b: 'estudio', si: pista('bobinaA'), t: '~ Llevé el hilo del barco al micrófono. Por ahí habían dado «mar en calma», y cinco hombres salieron a pescar.\n~ Benny sujetó la chincheta hasta que la clavé.\n^dYo también lo oí. Dejé la ventana abierta.' },
  { id: 'niebla', a: 'faro', b: 'mapa', si: pista('faro'), t: '~ Até el faro al plano. La niebla duró cuarenta minutos y sólo la hubo aquí.\n^pO sea, que quien sepa lo que duró…\n- Estaba en la isla.\n^nLo escribo. ^i¿Con be o con uve?' },
  { id: 'copas', a: 'copas', b: 'hotel', si: pista('copas'), t: '~ Uní las copas con el hotel. Alguien había bebido con Victor y luego había fregado una. La suya.\n^nEn mi casa, si friegas, friegas las dos.' },
  { id: 'hombre', a: 'muelle', b: 'fiesta', si: (S) => S.done.includes('c7'), t: '~ Puse el hilo entre el pantalán y la fiesta. En las dos había la misma gorra blanca.\n~ Benny fue a buscar el resto de las fotos. Las extendió en el mostrador, apartó los caramelos y fue señalando.\n^dEn todas. ^pYo creía que era porque le gustaba salir.' },
  { id: 'brazo', a: 'leo', b: 'muelle', si: (S) => S.done.includes('c7'), t: '~ El último hilo salía de mi foto, del brazo que me cogía la maleta.\n~ Benny cortó un trozo demasiado largo y no quiso cortarlo otra vez.\n^nFue el primero que te ayudó.\n- Sí.\n~ Lo atamos entre los dos.' },
];
const NO = ['^n¿Ésos? ^pNo. Bueno. ^nNo.', '^iYa lo probé. En marzo. Me dio dolor de cabeza.', '~ Benny lo miró de cerca y luego de lejos.\n^nDe lejos tampoco.', '^pSi unes ésos, tienes que unirlos todos. ^iNo tengo tanto hilo.', '~ Puse el hilo y se cayó solo. Benny dijo que eso también era un dato.'];
const hay = (S, k) => !PIEZAS[k].si || PIEZAS[k].si(S), atados = (S) => S.tablon || [], toca = (S) => UNIONES.filter((u) => !atados(S).includes(u.id) && (!u.si || u.si(S)) && hay(S, u.a) && hay(S, u.b));
export const rebaja = (S) => Math.min(0.24, atados(S).length * 0.03); // lo que perdona Benny en la tienda
export const pendientes = (S) => toca(S).length;
// ---------- el dibujo ----------
let corcho = null, hojas = null, listo = null, tex = null, lona = null;
const carga = () => (listo ||= Promise.all([imagen('cuadros/corcho.webp'), imagen('cuadros/recortes.webp'), document.fonts?.load("40px 'Permanent Marker'").catch(() => 0)]).then(([a, b]) => { corcho = a; hojas = b; }));
const alto = (k) => { const q = RECORTE[k]; return (PIEZAS[k].w * q[3]) / q[2]; }, clavo = (k) => { const p = PIEZAS[k], h = alto(k) * 0.43; return [p.x + Math.sin(p.r) * h, p.y - Math.cos(p.r) * h]; };
function hilo(x, a, b, c, s = 1) { // cuelga un poco, tiene su sombra y se le ven las hebras
  const [x0, y0] = a, [x1, y1] = b, L = Math.hypot(x1 - x0, y1 - y0), cae = 8 + L * 0.035 * s, mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + cae * 2, f = (dx, dy, w, k, al) => { x.globalAlpha = al; x.strokeStyle = k; x.lineWidth = w; x.beginPath(); x.moveTo(x0 + dx, y0 + dy); x.quadraticCurveTo(mx + dx, my + dy, x1 + dx, y1 + dy); x.stroke(); };
  x.save(); x.lineCap = 'round'; f(5, 9, 6, '#000', 0.3); f(0, 0, 5.4, '#6d130e', 1); f(0, -0.6, 3.8, c, 1); x.setLineDash([3, 5]); f(0, -1.2, 1.4, '#f08a78', 0.75); x.restore();
  for (const [px, py] of [a, b]) { x.save(); x.strokeStyle = '#6d130e'; x.lineWidth = 3.4; x.beginPath(); x.ellipse(px, py + 3, 8, 5, 0.2, 0, 7); x.stroke(); x.strokeStyle = c; x.lineWidth = 2; x.stroke(); x.beginPath(); x.moveTo(px + 5, py + 5); x.quadraticCurveTo(px + 13, py + 14, px + 9, py + 25); x.stroke(); x.restore(); }
}
function chincheta(x, [px, py], c) { const g = x.createRadialGradient(px - 4, py - 5, 1, px, py, 12); g.addColorStop(0, '#fff'); g.addColorStop(0.25, c); g.addColorStop(1, '#2a1410'); x.save(); x.fillStyle = '#0006'; x.beginPath(); x.ellipse(px + 5, py + 8, 12, 8, 0.5, 0, 7); x.fill(); x.fillStyle = g; x.beginPath(); x.arc(px, py, 10.5, 0, 7); x.fill(); x.fillStyle = '#fff9'; x.beginPath(); x.ellipse(px - 3.5, py - 4.5, 3, 2, -0.6, 0, 7); x.fill(); x.restore(); }
function pinta(c, S) {
  const x = c.getContext('2d'); siembra(31); x.fillStyle = '#8a6238'; x.fillRect(0, 0, W, H); if (corcho) x.drawImage(corcho, 0, 0, W, H); const K = Object.keys(PIEZAS).filter((k) => hay(S, k));
  for (const k of K) { const p = PIEZAS[k], h = alto(k), q = RECORTE[k]; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.shadowColor = '#1a0c04cc'; x.shadowBlur = 16; x.shadowOffsetX = 6; x.shadowOffsetY = 9; if (hojas) x.drawImage(hojas, q[0], q[1], q[2], q[3], -p.w / 2, -h / 2, p.w, h); x.restore();
    if (p.l) { x.save(); x.translate(p.x + 4, p.y + Math.cos(p.r) * h / 2 + 8); x.rotate(p.r * -0.8); x.font = "24px 'Permanent Marker'"; const w = x.measureText(p.l).width + 26; x.shadowColor = '#1a0c0499'; x.shadowBlur = 7; x.shadowOffsetY = 4; x.fillStyle = ['#efe3bf', '#e9d6a0', '#e4dccb'][p.x % 3]; x.fillRect(-w / 2, -17, w, 36); x.shadowColor = 'transparent'; mano(x, p.l, 0, 10, 24, k === 'ada' ? '#4a4640' : '#26231f', { d: 1, f: 'Permanent Marker', b: 400 }); x.restore(); } }
  const L = [['leo', 'ada']]; if (hay(S, 'reloj') && !atados(S).includes('hotel')) L.push(['ada', 'reloj']); if (!atados(S).includes('loco')) L.push(['luces', 'ferry']); for (const u of UNIONES) if (atados(S).includes(u.id)) L.push([u.a, u.b]);
  for (const [a, b] of L) hilo(x, clavo(a), clavo(b), ROJO); const C = ['#c93a2b', '#d9a23a', '#3f7f86', '#e6e0d0']; K.forEach((k, i) => chincheta(x, clavo(k), C[i % 4]));
}
export async function refresca(g) { await carga(); if (!lona || !g.S) return; pinta(lona, g.S); tex.needsUpdate = true; }
// el de la pared: el marco de madera lo pone la sala
export function cuelga(G) { lona = document.createElement('canvas'); lona.width = W; lona.height = H; tex = new THREE.CanvasTexture(lona); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.7), new THREE.MeshBasicMaterial({ map: tex, color: '#f6ead8' })); m.position.set(2, 1.9, -3.315); m.userData.sinCaras = 1; G.add(m); return m; }
// ---------- de cerca ----------
export async function tablon(g) {
  const S = g.S; await carga(); const esta = () => g.vec.list.benny?.esp === 'benny' && S.rel.benny?.met; let sel = null, dice = '', tras = null, teclas = null;
  await g.ui.panel({ title: 'La verdad', cls: 'tablon', render: (b, t, a) => {
    b.innerHTML = '<div class="pared"><div class="corcho"><canvas></canvas></div></div><div class="alpie"><p class="mut"></p><div class="lee" aria-live="polite"></div></div>'; const c = b.querySelector('canvas'), D = b.querySelector('.corcho'), P = b.querySelector('.mut'), E = b.querySelector('.lee'), B = {}; c.width = W; c.height = H; pinta(c, S);
    const estado = () => { const n = toca(S).length, r = Math.round(rebaja(S) * 100), m = g.trama.principal(), d = m && g.trama.donde(m); P.innerHTML = `${n ? `<b>${n === 1 ? 'Falta un hilo por atar.' : `Faltan ${n} hilos por atar.`}</b> Toca dos recortes que vayan juntos.` : `<b>Con lo que sé, no hay nada más que unir.</b>${d ? ` Me falta una cosa. ${tinta(d)}${/[.…!?]$/.test(d) ? '' : '.'}` : ''}`}${r ? ` <i>Benny me rebaja un ${r} %.</i>` : ''}`; }, pon = (h) => { E.innerHTML = h; }, marca = () => { for (const k in B) B[k].classList.toggle('sel', k === sel); };
    const elige = (k) => {
      if (!sel || sel === k) { sel = sel === k ? null : k; sfx('hoja'); marca(); return pon(sel ? `<h4>${PIEZAS[k].n}</h4><p>${tinta(PIEZAS[k].t)}</p>` : ''); }
      const par = (u) => (u.a === sel && u.b === k) || (u.b === sel && u.a === k), u = toca(S).find(par), ya = UNIONES.some((u) => atados(S).includes(u.id) && par(u)) || [sel, k].sort().join() === 'ada,leo'; const de = PIEZAS[sel].n; sel = null; marca();
      if (ya) { sfx('no'); return pon('<p>Ésos ya estaban atados. El nudo era mío.</p>'.replace('El nudo era mío.', [k, de].includes('leo') ? 'Lo hizo Benny.' : 'Aguanta.')); } if (!u) { sfx('no'); tras = null; return pon(`<h4>${PIEZAS[k].n}</h4><p>${tinta(PIEZAS[k].t)}</p><p class="no">Lo junté con «${de}» y no me dijo nada.</p>`), void (S.tabmal = (S.tabmal || 0) + 1); }
      (S.tablon ||= []).push(u.id); sfx('pista'); pinta(c, S); void refresca(g); g.sube('ojo', 4, 'pista'); g.trato('benny', 2); S.tabav = 0; tras = u; a.cierra();
    };
    for (const k in PIEZAS) { if (!hay(S, k)) continue; const p = PIEZAS[k], h = alto(k), e = document.createElement('button'); e.type = 'button'; e.setAttribute('aria-label', p.n); e.style.cssText = `left:${((p.x - p.w / 2) / W) * 100}%;top:${((p.y - h / 2) / H) * 100}%;width:${(p.w / W) * 100}%;height:${(h / H) * 100}%;rotate:${p.r}rad`; e.onclick = () => elige(k); D.append(e); B[k] = e; }
    teclas = (k) => { const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[k]; if (k === 'esc' || k === 'menu') { a.cierra(); return true; } const K = Object.keys(B), f = K.find((q) => B[q] === document.activeElement); if (k === 'ok') { if (f) elige(f); return true; } if (!d) return true; if (!f) { B.leo.focus(); return true; } let m = null, mk = 1e9; for (const q of K) { if (q === f) continue; const dx = PIEZAS[q].x - PIEZAS[f].x, dy = PIEZAS[q].y - PIEZAS[f].y, u = dx * d[0] + dy * d[1], w = Math.abs(dx * d[1]) + Math.abs(dy * d[0]), v = u + w * 2; if (u > 20 && v < mk) { mk = v; m = q; } } if (m) B[m].focus(); return true; }; queueMicrotask(() => g.ui.push(teclas)); estado(); pon(dice); requestAnimationFrame(() => { const p = b.querySelector('.pared'); if (p) p.scrollLeft = (p.scrollWidth - p.clientWidth) / 2; });
  }, onClose: () => g.ui.pop(teclas) });
  if (!tras) { if (S.tabmal >= 3 && esta() && !g.auto) { S.tabmal = 0; S.tabno = ((S.tabno ?? -1) + 1) % NO.length; await g.di('benny', NO[S.tabno]); } return; }
  const T = esta() ? tras.t : tras.t.split('\n').filter((l, i) => !i).join('\n'), primero = S.tablon.length === 1; await g.di(esta() ? 'benny' : '~', T); g.ui.toast(primero ? 'Benny rebaja un 3 % por cada hilo bien atado' : `Hilo atado: ${S.tablon.length} de ${UNIONES.length}`); g.save?.();
  if (toca(S).length && !g.auto) return tablon(g);
}
