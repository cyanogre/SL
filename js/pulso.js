// El gesto lo hace quien juega: colgar, apoyar la mano, dar un golpe de cincel. Y el silencio, que también se juega.
// gesto(g, 'Colgar')              una pulsación
// gesto(g, 'Apoyar la mano', {s}) hay que mantenerlo s segundos; si se suelta, se va deshaciendo
// gesto(g, …, {deja: 6})          si en 6 segundos no se hace nada, eso también es una respuesta (devuelve false)
import { sfx } from './audio.js';

const VALE = ['KeyE', 'Enter', 'Space', 'NumpadEnter'];
const despeja = async (g) => { for (let i = 0; i < 9 && g.ui.d; i++) { await g.ui.ln; await 0; g.ui.cierra(true); } }; // la caja de diálogo, fuera antes de actuar
export async function gesto(g, txt, o = {}) {
  if (g.auto || g.rapido) { o.al?.(1); return true; } await despeja(g);
  return new Promise((listo) => {
    const d = document.createElement('div'), s = o.s || 0; d.className = 'gst' + (s ? ' mant' : ''); d.innerHTML = `<i><u></u></i><b></b><small>${s ? (g.touch ? 'mantener el dedo' : 'mantener <kbd>E</kbd>') : g.touch ? 'tocar' : '<kbd>E</kbd>'}</small>`; d.querySelector('b').textContent = txt;
    let baja = 0, k = 0, fin = 0, t0 = performance.now(), ant = t0, toco = 0; const nada = () => true, para = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
    const pulsa = (e) => { if (e.type === 'keydown' && !VALE.includes(e.code)) return; if (e.type === 'pointerdown' && e.button) return; para(e); if (e.repeat || performance.now() - t0 < 350) return; baja = toco = 1; d.classList.add('p'); if (!s) acaba(true); }, suelta = (e) => { if (e.type === 'keyup' && !VALE.includes(e.code)) return; baja = 0; d.classList.remove('p'); }, come = (e) => para(e);
    const L = [['keydown', pulsa], ['keyup', suelta], ['pointerdown', pulsa], ['pointerup', suelta], ['pointercancel', suelta], ['click', come], ['blur', () => { baja = 0; }]]; for (const [n, f] of L) window.addEventListener(n, f, { capture: true });
    const acaba = (r) => { if (fin) return; fin = 1; d.classList.add(r ? 'si' : 'no'); g.ui.pop(nada); setTimeout(() => { for (const [n, f] of L) window.removeEventListener(n, f, { capture: true }); }, 60); setTimeout(() => { d.remove(); listo(r); }, 380); };
    const tic = (t) => { if (fin) return; const dt = Math.min(0.05, (t - ant) / 1000); ant = t; if (s) { k = Math.max(0, Math.min(1, k + (baja ? dt / s : -dt * 0.7))); d.style.setProperty('--k', k); o.al?.(k); if (k >= 1) return acaba(true); } if (o.deja && !toco && t - t0 > o.deja * 1000) return acaba(false); if (o.deja && !baja && k === 0) toco = 0; requestAnimationFrame(tic); };
    g.ui.push(nada); document.body.append(d); void d.offsetWidth; d.classList.add('on'); requestAnimationFrame((t) => { ant = t; tic(t); });
  });
}
export async function calla(g, s = 2) { if (g.auto) return; const m = g.musica; await despeja(g); g.musica = 'nada'; await g.cine.pausa(s); g.musica = m; }

// ---------- la hoja de la noche: al acabar un capítulo Leo escribe el manual de lo que ha visto ----------
// p: [antes del hueco, después, [lo que puede ir], cuál es, lo que piensa si se equivoca, pista que hace falta]
export const HOJAS = {
  c1: { t: 'Habitación contigua', de: 'Aquella noche metí una hoja en la máquina. Cuando no entiendo un aparato escribo su manual. Hacia la mitad suele aparecer la pieza que falta.', p: [
    ['Antes de acusar a alguien, compruebe dónde estaba. A las tres menos diez, Ada Marsh se encontraba ', '.', ['en la emisora', 'en la centralita del hotel', 'en el muelle'], 1, 'El parte de las 2:50 está escrito con su letra.', 'centralita'],
    ['Del hotel a la emisora, a pie, calcule ', '.', ['diecisiete minutos', 'un cuarto de hora si no hay viento', 'más de una hora'], 2, 'Diecisiete minutos es lo que le quedaba. No lo que se tarda.'],
    ['Nadie ocupa la 307. Aun así, cada octubre le hace la cama ', '.', ['Clara', 'Nell', 'nadie'], 0, 'Entra por la cornisa. Me lo dijo ella.']], fin: 'Si después de seguir estos pasos el teléfono continúa sonando, déjelo sonar.', y: 'Saqué la hoja y la leí de pie. Como manual no servía. La guardé debajo de la máquina.' },
  c2: { t: 'Para oír una cinta vacía', de: 'Antes de acostarme escribí otra hoja. Al otro lado de la pared no se oía nada. Lo comprobé dos veces.', p: [
    ['A las tres en punto, donde tenía que hablar Lena Marlowe, se oye ', '.', ['un disco', 'una silla, y a nadie que hable', 'la voz de un hombre'], 1, 'Lo escuchamos tres veces. Benny lo cronometró.', 'silencio'],
    ['El huésped de la 204 se dedica a los seguros. En el libro escribió que venía a ', '.', ['ver a su hermana', 'cobrar', 'descansar'], 2, 'Está en el libro de registro. Una palabra, entre comillas.', 'registro'],
    ['El *Perpetua* se hundió un once de octubre. El seguro se cobró ', '.', ['tres días después', 'al año siguiente', 'por partes'], 0, 'Tres días. A mí la editorial tarda noventa.', 'poliza']], fin: 'Si la cinta se engancha, no tire. Casi siempre se suelta sola.', y: 'Puse el punto final y la campanilla de la máquina sonó sin que hubiera llegado al margen.' },
  c3: { t: 'Para poner en hora un reloj ajeno', de: 'Me dolían los dedos del órgano. Escribí despacio, con dos.', p: [
    ['La doctora anotó que Lena había muerto ', '. Después lo tachó.', ['al amanecer', 'a las tres y siete', 'entre las 2:40 y las 2:55'], 2, 'Eso lo pusieron encima, a máquina.', 'temperatura'],
    ['Las flores de la tumba cuarenta y uno van atadas con ', '.', ['un nudo de pescador', 'cinta de luto', 'un alambre'], 0, 'El mismo nudo con el que se amarra una barca.', 'tumba41'],
    ['En la bobina A alguien abre la puerta. Lo siguiente que se oye es ', '.', ['un portazo', 'una risa', 'un nombre'], 1, 'Subí el volumen tres veces. No había dicho ningún nombre.', 'bobinaA']], fin: 'Un reloj parado acierta dos veces al día. No por eso lo tenga por honrado.', y: 'Miré la hora. Luego me di cuenta de que la había mirado en el reloj del vestíbulo, que se oía desde arriba.' },
  c4: { t: 'Para parar un reloj', de: 'Había dejado la horquilla en el carro de la máquina. Escribí con ella delante.', p: [
    ['El reloj de la emisora no se rompió. Lo pararon por detrás con ', '.', ['un golpe', 'una horquilla del pelo', 'la llave de darle cuerda'], 1, 'La tenía delante.', 'reloj'],
    ['Falta la caja B. Por el polvo de la balda, se la llevaron ', '.', ['aquella misma noche', 'hace unos años', 'este mes'], 2, 'El hueco estaba limpio. Doce años ensucian más.', 'cajaB'],
    ['Del hombre que entraba por la bodega, Victor recuerda ', '.', ['la risa', 'la cara', 'los zapatos'], 0, 'Dijo que la cara no la veía.', null, 'victor1']], fin: 'Si al acabar le sobra una pieza, no ha acabado.', y: 'Guardé la horquilla en el sobre de la carta. Pesaba tan poco que tuve que mirar si estaba.' },
  c5: { t: 'Para conducir con niebla', de: 'No sabía qué escribir. Escribí la fecha y me quedé un rato largo mirándola.', p: [
    ['La niebla de aquella noche duró ', '.', ['hasta el amanecer', 'dos horas', 'cuarenta minutos'], 2, 'Lo apuntó el farero. Cuarenta.', 'faro'],
    ['A las 2:50 alguien llamó desde el hotel al faro. Quería saber ', '.', ['si había niebla', 'si había salido el ferry', 'si Lena estaba sola'], 0, 'Lo ponía al margen del diario.', 'faro'],
    ['Clara es hija de ', '.', ['Ada Marsh', 'Lena Marlowe', 'nadie que conste'], 1, 'Eso decía la primera partida. La otra es la buena.', 'partida2']], fin: 'No encienda las largas. Con niebla, las largas sólo alumbran la niebla.', y: 'En el cuarto de al lado se oyó cerrar un cajón. Dije «buenas noches». Me salió sin pensarlo.' },
  c6: { t: 'Para servir dos copas', de: 'Seguía lloviendo. Escribí con el abrigo puesto.', p: [
    ['En la mesa de Victor había dos copas. Una tenía un resto de bebida. La otra estaba ', '.', ['rota', 'llena', 'fregada'], 2, 'Mojada hasta el pie. Lo dijo Iris.', 'copas'],
    ['El frasco apareció en la maleta del señor Wells ', '.', ['encima de los calcetines', 'cosido al forro', 'dentro de un zapato'], 0, 'Vera estaba casi ofendida. «Ni siquiera debajo.»'],
    ['Los papeles de la bodega llevan dos firmas. Una es de Victor. La otra es ', '.', ['D. W.', 'J. O.', 'A. B.'], 2, 'Volví a mirarlo. Ojalá hubiera sido otra.', 'manifiesto']], fin: 'Friegue siempre las dos.', y: 'Me quedé mirando la última línea. No era para un manual. Era lo que había hecho mal alguien.' },
};
const el = (t, c, h = '') => { const e = document.createElement(t); e.className = c; e.innerHTML = h; return e; };
const rico = (t) => t.replace(/\*([^*]+)\*/g, '<em>$1</em>');
export async function hoja(g) {
  const S = g.S, id = S.flags.hoja, H = HOJAS[id]; if (!H) return; delete S.flags.hoja; const P = H.p.filter((p) => (!p[5] || S.pistas.includes(p[5])) && (!p[6] || S.dichos.includes(p[6]))); if (!P.length) return; const m0 = g.musica; g.musica = 'nada'; await g.ui.lee(H.de);
  const d = el('div', 'folio', `<div class="hj"><header>Instrucciones</header><h3>${H.t}</h3><ol></ol><p class="fn"></p></div><div class="ops"></div>`), ol = d.querySelector('ol'), ops = d.querySelector('.ops'); let K = null; const key = (k) => (K?.(k), true), w = (s) => new Promise((r) => setTimeout(r, g.auto ? 0 : s)); document.body.append(d); void d.offsetWidth; d.classList.add('on'); g.ui.push(key); g.sfx('hoja'); await w(700);
  const teclea = async (p, t) => { let ya = g.auto || g.rapido, n = 0; K = (k) => { if (k === 'ok') ya = 1; }; d.onclick = () => { ya = 1; }; const s = document.createTextNode(''); p.append(s); for (const c of t) { s.data += c; if (!ya) { if (n++ % 2 === 0 && c !== ' ') sfx('tecla', 0.35); await w(c === ' ' ? 20 : 34 + Math.random() * 30); } } K = null; d.onclick = null; };
  let bien = 0; for (const [a, z, O, ok, mal] of P) {
    const li = el('li', ''); ol.append(li); li.scrollIntoView({ block: 'nearest' }); const A = el('span', ''); li.append(A); await teclea(A, a.replace(/\*/g, '')); A.innerHTML = rico(a); const hu = el('span', 'hu', '<u></u>'), Z = el('span', ''); li.append(hu, Z); let quedan = O.map((_, i) => i), fallo = 0;
    for (;;) {
      const v = await new Promise((r) => { let s = 0; const B = quedan.map((i, j) => { const b = el('button', '', `<i>${j + 1}</i><span>${O[i]}</span>`); b.onclick = (e) => { e.stopPropagation(); r(i); }; return b; }), m = (i) => { s = (i + B.length) % B.length; B.forEach((b, j) => b.classList.toggle('s', j === s)); }; ops.replaceChildren(...B); m(0); K = (k) => { if (k === 'up' || k === 'left') m(s - 1); else if (k === 'down' || k === 'right') m(s + 1); else if (k === 'ok') r(quedan[s]); else if (/^\d$/.test(k) && quedan[+k - 1] != null) r(quedan[+k - 1]); }; if (g.auto) setTimeout(() => r(ok), 0); }); K = null; ops.replaceChildren();
      const e = el('span', v === ok ? 'cierto' : 'tach'); hu.before(e); await teclea(e, O[v]); if (v === ok) { hu.remove(); await teclea(Z, z); sfx('clac', 0.3); break; } await w(450); sfx('tecla', 0.6); e.classList.add('ya'); if (!fallo) li.append(el('em', 'nota', mal)); fallo = 1; await w(300); quedan = quedan.filter((i) => i !== v);
    } if (!fallo) bien++; await w(420);
  }
  const fn = d.querySelector('.fn'); fn.scrollIntoView({ block: 'nearest' }); await w(900); await teclea(fn, H.fin); d.classList.add('fin'); await new Promise((r) => { if (g.auto) return r(); const t = performance.now(), f = () => performance.now() - t > 500 && r(); K = (k) => k === 'ok' && f(); d.onclick = f; }); g.ui.pop(key); d.classList.remove('on'); setTimeout(() => d.remove(), 500); await g.ui.lee(H.y); g.sube('ojo', 2 + bien * 2, 'hoja'); S.flags['hoja_' + id] = bien + 1; g.musica = m0;
}
