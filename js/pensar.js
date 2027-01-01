// Lo que Leo piensa por el camino: adónde debería ir y por qué. Sale en una nube sobre su cabeza, sin parar el juego.
import { claves } from './claves.js'; import { plano } from './caminos.js';
// capítulo.paso: la primera al empezar el paso; las demás, si pasa un buen rato sin avanzar. «a»: lo de antes de la espera. «w»: mientras toca esperar
const P = {
  'c1.0': ['Debería ir al hotel antes de que se haga de noche. El del rótulo rojo, al fondo de la plaza.', 'El Lasalle. Necesito una cama. Está subiendo por la plaza.'],
  'c1.1': ['La 306. Por la escalera del vestíbulo. A ver si al menos hay almohada.'],
  'c1.2': ['No me tengo en pie. Mejor subo a la 306 y duermo.'],
  'c1.3': ['Alguien cogió ese teléfono. En recepción tienen que saber quién llamó.', 'Clara lleva el libro. Si alguien ha dormido en la 307, lo tendrá apuntado.'],
  'c1.4': ['La comisaría está al lado del hotel, la del farol azul. Quiero ver el expediente de mi madre.', 'Vera Quint, ha dicho Clara. Comisaría. Y nada de ofrecerle fuego.'],
  'c1.5a': ['A Clara le prometí mirar el reloj de pie. Está en el vestíbulo, junto a la escalera.', 'El reloj del hotel. Con eso me ahorro una noche.'],
  'c1.5w': ['El reloj, mañana. Hoy que duerma ese hombre.', 'Tengo el día entero. En la lonja hay una pizarra con recados.'],
  'c1.5': ['El padre de Clara ya habrá descansado. Hoy sí, el reloj del vestíbulo.'],
  'c1.6': ['La llave estaba dentro del reloj. Tercer piso, la 307.', 'Doce años cerrada. Tendría que subir y abrir esa puerta.'],
  'c1.7': ['Despacio. Aquí dentro tiene que haber algo de mi madre.'],
  'c2.0nell': ['Clara dice que empiece por Nell. Desayunaba con mi madre todas las mañanas.', 'Nell. En la cocina del hotel.'],
  'c2.0benny': ['El padre de Benny oía la emisora aquella noche. Debería pasarme por la tienda.'],
  'c2.0rox': ['Rox y el vestido. Canta en el Medianoche a partir de las ocho.'],
  'c2.0iris': ['La doctora vio a Lena antes que nadie. Tendría que ir a la clínica.'],
  'c2.1': ['Gus Harrow. El del impermeable amarillo, al final del muelle.'],
  'c2.2': ['No va a hablar conmigo con las manos vacías. Tendría que pescar algo.'],
  'c2.3': ['La cabaña de mi madre está tapiada. Clara tendrá la llave.'],
  'c2.4': ['La cabaña. Pasado el hotel, por el camino de la cala de poniente.'],
  'c2.5': ['Doce años sin que entre nadie. Hay que mirar bien.'],
  'c2.6': ['En el libro del hotel tiene que constar quién durmió aquí aquella noche.', 'El libro de registro está en el mostrador. Sólo es cuestión de darle la vuelta.'],
  'c2.7a': ['El de la 204 no me ha contado todo. Clara sabrá a qué hora vuelve.'],
  'c2.7w': ['Wells no vuelve hasta mañana. Ya le oiré tocar.'],
  'c2.7': ['Wells toca esta noche en el Medianoche. No se va a levantar en mitad de una canción.'],
  'c3.0a': ['Una tumba de más. Odile tiene que saberlo. El cementerio está subiendo a la capilla, a la izquierda.'],
  'c3.0w': ['El cementerio sigue cerrado. Lo ponía en el cartón: dos días.'],
  'c3.0': ['Odile ya habrá abierto. Debería volver al cementerio.'],
  'c3.1': ['Una fosa a cambio de una respuesta. He cobrado peor.'],
  'c3.2': ['Una tecla que no suena. Ciento siete escalones hasta Santa Cecilia.'],
  'c3.3': ['En la 307 hay un aparato para oír esta bobina.'],
  'c3.4a': ['«A las tres. No te duermas.» Antes de quedarme en vela quiero saber qué es este transistor. Benny entiende de radios.', 'Benny, el de la tienda, entiende de radios. Que me diga él para qué sirve esto.'],
  'c3.4': ['A las tres, con el transistor. O aguanto despierto o pongo el despertador.'],
  'c3.5w': ['Me tiemblan las manos. Así la doctora me lo nota desde la puerta. Mejor dormir.'],
  'c3.5': ['La ficha buena tiene que estar en la clínica, en los libros del fondo. Cuando Iris salga.'],
  'c3.6': ['Iris escribió una hora y luego la tachó. Que me lo diga ella.'],
  'c3.7': ['Clara tiene que ver esto. Ojalá no tuviera que enseñárselo yo.'],
  'c4.0a': ['Para entrar en Radio Merrow hay que cortar un candado. En el taller junto a la lonja tendrán con qué.'],
  'c4.0w': ['La del taller vuelve en dos días. Si no ha funcionado.'],
  'c4.0': ['A ver si la del taller ya ha vuelto de probar lo suyo.'],
  'c4.1': ['Una bujía para Sunny. Algún sitio habrá donde la vendan.'],
  'c4.2': ['La verja de la emisora. Hacia el norte, pasado el estanque.'],
  'c4.3': ['Ya no hay candado. Queda entrar.'],
  'c4.4': ['Aquí se sentaba Lena. Hay que mirarlo todo antes de que se haga tarde.'],
  'c4.5': ['Hay una luz ahí fuera. No tiene sentido esconderse.'],
  'c4.6w': ['Vera dijo mañana, entre las tres y las seis. Es cuando más se acuerda.'],
  'c4.6': ['Victor, de tres a seis, en su despacho. La puerta del fondo del vestíbulo.'],
  'c5.0a': ['Alguien llamó al faro a las 2:50. Debería acercarme a Punta Merrow.'],
  'c5.0w': ['El técnico abre el faro en dos días. Y luego se va a desayunar.'],
  'c5.0': ['Hoy abren el faro. Tengo lo que dura un desayuno.'],
  'c5.1': ['El farero lo apuntaba todo. Su diario tiene que andar por aquí.'],
  'c5.2': ['Una barca de Harrow junto a las rocas. Gus me debe una conversación.'],
  'c5.3w': ['Gus dijo mañana, al caer la tarde. Allí arriba, con las demás.'],
  'c5.3': ['Al caer la tarde, en la cuarenta y uno. No quiero llegar tarde a esto.'],
  'c5.4w': ['Mañana a la clínica. Hoy no me cabe nada más.'],
  'c5.4': ['Iris quería verme. Debería pasar por la clínica.'],
  'c5.5': ['Clara sale por la tarde al banco del roble. Se lo tengo que decir allí.'],
  'c6.0': ['Se ha levantado viento. Por hoy ya está. A dormir.'],
  'c6.1': ['Ésa era la voz de Clara. Abajo.'],
  'c6.2': ['Una cerradura y ninguna llave. Rox conoce a gente que sabe de eso.'],
  'c6.3': ['El despacho de Victor. Que nadie me vea agachado delante de la puerta.'],
  'c6.4': ['No tocar nada. Mirarlo todo.'],
  'c6.5': ['Vera nos quiere a todos en el vestíbulo.'],
  'c6.6': ['La caja de la luz está en el sótano. La trampilla queda junto a la escalera.'],
  'c6.7': ['Ya que estoy aquí abajo, la bodega.'],
  'c6.8': ['Vera tiene que ver lo que había en la bodega. Comisaría.'],
  'c7.0w': ['Dos días, dijo Vera. Vida normal. A ver si me acuerdo.'],
  'c7.0': ['El libro de amarres está en la taquilla del ferry. Cuando no haya nadie mirando.'],
  'c7.1': ['Tengo todos los papeles. Falta ponerlos en orden, en la pared de la 307.'],
  'c7.2': ['Para volver a emitir hacen falta Sunny, Benny y Odile.', 'El generador, la antena y la caja B. Sunny, Benny, Odile.'],
  'c7.2w': ['Falta uno. Mañana, con calma.'],
  'c7.3': ['Radio Merrow, antes de las tres. Conviene ir cenado.'],
  'c8.0': ['El ferry. Ya va siendo hora.'],
  'c8.1': ['Ya está. A dormir.'],
};
const CADA = 150, inf = /^[A-ZÁÉÍÓÚ][a-záéíóúñ]*(?:[aeií]r)(?:me|se|le|les|lo|la|los|las|selo)?\b/, baja = (t) => t[0].toLowerCase() + t.slice(1), fin = (t) => t.replace(/[.\s]*$/, '.');
export const clave = (g, q) => { const s = g.S.q[q.id], e = g.trama.espera(q); return `${q.id}.${s.p}${g.trama.antes(q) ? 'a' : e ? 'w' : g.trama.paso(q)?.cadena ? g.trama.paso(q).en.npcs[0] : ''}`; };
// lo que toca pensar ahora: del caso o, si el caso está esperando o no ha cambiado, de lo que lleve apuntado
export function texto(g, q, k, i = 0) {
  const L = P[k]; if (L && i < L.length) return L[i]; const T = g.trama, e = T.espera(q), otra = T.seguida();
  if (q.main && e && otra && otra !== q && !T.espera(otra)) { const t = T.texto(otra).replace(/ \(\d+\/\d+\)$/, ''); if (inf.test(t)) return `Mientras tanto podría ${fin(baja(t))}`; }
  if (L) return L[i % L.length]; const p = T.paso(q), c = typeof p.t === 'string' && p.t; if (e && c && inf.test(c) && e !== p.espd) return `Tendría que ${fin(baja(c))} ${fin(e)}`; if (e) return fin(e); const t = T.texto(q).replace(/ \(\d+\/\d+\)$/, ''); return inf.test(t) ? `Tendría que ${fin(baja(t))}` : null;
}
let b = null;
export const calla = () => { b?.remove(); b = null; };
export function piensa(g, t, seg = 5.5) { calla(); b = document.createElement('div'); b.className = 'globo pensado'; b.innerHTML = `<span>${claves(t, 1)}</span>`; b.t = Math.max(seg, t.length * 0.065); g.ui.layer.append(b); }
export function pinta(g, dt, V, cam) { // la nube va con él; si empieza otra cosa, se va
  if (!b) return; b.t -= dt; if (b.t <= 0 || g.mode !== 'play' || g.ocupado || g.ui.keys.length || g.hora.on) return calla(); const p = g.player.pos; V.set(p.x, p.y + 2.02, p.z).project(cam); const w = b.offsetWidth / 2 + 8, x = Math.min(innerWidth - w, Math.max(w, (V.x * 0.5 + 0.5) * innerWidth)), y = Math.max(b.offsetHeight + 84, (-V.y * 0.5 + 0.5) * innerHeight); b.style.transform = `translate(-50%,-100%) translate(${x}px,${y}px)`; b.style.opacity = b.t > 0.35 ? 1 : 0;
}
export function tick(g, dt) { // sólo corre cuando se está jugando y no pasa nada más
  if (g.auto || g.hora.on || b) return; const S = g.S, M = (S.pen ||= {}); g.penT = (g.penT || 0) + dt; if (g.penT < 1.1) return; const T = g.trama;
  for (const q of [T.principal(), T.seguida()]) { if (!q || !T.paso(q) || (!q.main && g.trama.principal() && M.k == null)) continue; const c = q.main ? 'k' : 'o', k = clave(g, q); if (M[c] === k) continue; const t = texto(g, q, k); M[c] = k; if (q.main) { M.i = 0; M.d = S.day; } if (!t) continue; g.penT = -4; M.t = 0; return piensa(g, t + plano(g, q)); }
  M.t = (M.t || 0) + dt; const q = T.principal() || T.seguida(); if (!q || !T.paso(q)) return; if (M.d !== S.day) { M.d = S.day; M.t = Math.max(M.t, CADA - 6); } if (M.t < CADA) return; M.t = 0; M.i = (M.i || 0) + 1; const t = texto(g, q, clave(g, q), M.i); if (t) piensa(g, t + plano(g, q));
}
