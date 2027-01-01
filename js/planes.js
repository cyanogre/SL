// Hacer algo con la gente donde esté. Ya se ha hablado ese día; volver a acercarse sirve para echar un rato con cada cual en lo suyo. Una vez al día con cada uno, gasta tiempo y deja algo.
// en: sitio de la rutina que empieza así ('bar', 'hotel:ventanilla') o el gesto que hace fuera ('pesca', 'cava', 'trabaja') · 'calle': al aire libre
const mas = (g, n) => { g.player.st = Math.min(g.maxSt(), g.player.st + n); };
export const PLANES = {
  gus: [
    { en: 'pesca', t: 'Pescar a su lado', h: 1.5, st: 4, f: (g) => { g.give(['sardina', 'jurel', 'lubina'][g.S.day % 3]); g.sube('manos', 4, 'pesca'); }, l: ['Gus me corrigió el codo con dos dedos. Saqué uno. Él sacó cuatro y no miró ninguno.', 'Le pregunté si iba a picar algo. «Si te callas», dijo. Me callé y picó.', 'Me pasó su termo sin quitar la vista del corcho. Dentro había caldo de Nell.'] },
    { en: 'bar', t: 'Sentarme a su lado y no decir nada', h: 0.7, f: (g) => { mas(g, 6); g.trato('gus', 1); }, l: ['Nos tomamos dos cervezas. Al levantarse me dio un golpecito en el hombro. Rox dijo que era un récord.', 'Un hombre se acercó a preguntarme por mi madre. Gus movió el taburete, sin levantarse, y el hombre se acordó de que tenía prisa.'] },
    { en: 'capilla', t: 'Escuchar el órgano con él', h: 0.7, f: (g) => mas(g, 7), l: ['Se sentó en la tercera fila con la gorra en las rodillas. Cuando acabó la pieza siguió allí, por si había otra.'] },
  ],
  nell: [
    { en: 'hotel:ventanilla', t: 'Pelar patatas con ella', h: 1, st: 3, f: (g) => { mas(g, 22); }, l: ['Pelé once patatas. «A este paso se las comen las gallinas», dijo Nell, y me puso un plato antes que a nadie.', 'Me enseñó a sacar la piel de una sola tira. La mía se rompió tres veces. Me guardó la que salió entera.', 'Mientras pelábamos me contó de quién era cada taza del estante. La de mi madre tenía el asa pegada.'] },
    { en: 'capilla', t: 'Ayudarle con las velas', h: 0.6, f: (g) => { g.trato('nell', 1); mas(g, 4); }, l: ['Nell encendía una y yo protegía la llama con la mano. Eran cinco. Encendió la sexta sin decir nombre.'] },
    { en: 'calle', t: 'Llevarle la cesta', h: 0.5, st: 2, f: (g) => { g.give('manzana', 2); }, l: ['La cesta pesaba más que yo el primer día. «Es que llevo piedras», dijo. Me dio dos manzanas.'] },
    { en: 'hotel:mesa', t: 'Ayudarle con el crucigrama', h: 0.6, f: (g) => { g.sube('labia', 2, 'habla', 'nell'); mas(g, 4); }, l: ['«Seis letras, lo que no se dice.» Yo propuse «perdón». Nell contó con los dedos y lo escribió a lápiz, por si acaso.'] },
  ],
  vera: [
    { en: 'calle', t: 'Hacer la ronda con ella', h: 1.2, st: 4, f: (g) => { if (g.S.day % 2) g.dinero(2); else g.give('castanas', 2); g.sube('ojo', 3, 'mira'); }, l: ['Vera iba probando los picaportes. En el tercero me dejó a mí. «No, así parece que quiere entrar.»', 'Multamos a un coche que estaba bien aparcado. Era el suyo. Se había dejado las llaves puestas y quería que le sirviera de escarmiento.', 'Encontramos una cartera. Dentro había una lista de la compra y dos dólares de recompensa por devolverla.'] },
    { en: 'bar', t: 'Invitarle a un café', h: 0.6, f: (g) => { g.trato('vera', 1); mas(g, 4); }, l: ['Se sentó de cara a la puerta. Al rato me di cuenta de que había girado la silla un poco hacia mí.'] },
    { en: 'benny', t: 'Comer con ella', h: 0.7, f: (g) => { mas(g, 14); g.trato('vera', 1); }, l: ['Me partió el bocadillo con la regla de medir huellas. «Está limpia», dijo. Luego lo pensó y me dio la otra mitad.'] },
  ],
  clara: [
    { en: 'hotel:recepcion', t: 'Ordenar el casillero con ella', h: 1, st: 3, f: (g) => { const f = g.S.flags; f.casillero = (f.casillero || 0) + 1; if (f.casillero % 2 === 0) { g.pension.salda(g, 1); g.ui.toast('Clara me apunta una noche'); } else g.ui.toast('Clara me apunta media noche. Otro rato y es entera'); }, l: ['Había cuarenta ganchos y treinta y siete llaves. Clara me dictaba y yo colgaba. «La 307 déjala ahí, en el hueco.»', 'Encontramos una carta sin entregar de 1969. Clara la metió en su casillero, por si volvía el señor.', 'Le fui leyendo los números y ella contestaba quién había dormido mal en cada uno.'] },
    { en: 'calle', t: 'Acompañarla un rato', h: 0.7, f: (g) => { g.trato('clara', 1); mas(g, 5); }, l: ['Clara andaba por el borde de la acera, con un pie delante del otro. Cuando vio que la miraba se bajó. Luego volvió a subirse.'] },
    { en: 'hotel', t: 'Sentarme con ella', h: 0.6, f: (g) => { g.trato('clara', 1); mas(g, 6); }, l: ['Estaba haciendo cuentas. Le fui pasando recibos hasta que apoyó la cabeza en la mano y se le fue quedando quieto el lápiz.'] },
  ],
  rox: [
    { en: 'bar', t: 'Secar vasos con ella', h: 0.8, st: 3, f: (g) => { g.dinero(1.5); g.trato('rox', 1); }, l: ['Rox lavaba y yo secaba. Llevaba el compás con el estropajo. Sólo se rompió uno, y fue en la última nota.', '«Ese del fondo lleva tres meses queriendo irse», me dijo de un cliente. El hombre pidió otra.'] },
    { en: 'calle', t: 'Fumar el aire con ella', h: 0.5, f: (g) => { g.trato('rox', 1); mas(g, 5); }, l: ['Salía al callejón a fumar desde que lo había dejado. Nos apoyamos en la pared y estuvimos un rato sin fumar los dos.'] },
    { en: 'benny', t: 'Desayunar con ella', h: 0.6, f: (g) => mas(g, 14), l: ['Era la una y media y pidió el desayuno. Me robó el beicon mirando hacia otro lado.'] },
  ],
  odile: [
    { en: 'cava', t: 'Cavar con ella', h: 1, st: 7, f: (g) => { g.dinero(2.5); g.sube('manos', 4, 'cava'); }, l: ['Cavábamos a la vez, cada uno desde una punta. Nos encontramos en el medio. «Hola», me dijo.'] },
    { en: 'capilla', t: 'Pasarle las páginas', h: 0.8, f: (g) => { mas(g, 6); g.trato('odile', 1); }, l: ['Le pasé la página demasiado pronto y siguió tocando de memoria, mirándome a mí.', 'Había alguien más pasando las páginas. Aparté la mano y dejé que lo hiciera quien fuese. ^dNo sé cómo acabé de oír la pieza.'] },
    { en: 'calle', t: 'Saludar a los de la fila de abajo', h: 0.6, f: (g) => { g.sube('ojo', 2, 'mira'); mas(g, 4); }, l: ['Odile me presentó a once. De cada uno sabía qué le gustaba desayunar. Al final me preguntó a mí y lo apuntó.'] },
    { en: 'bar', t: 'Brindar con ella', h: 0.6, f: (g) => { g.trato('odile', 1); mas(g, 5); }, l: ['Brindó por el señor Ames, que era larguísimo. Yo brindé por el mango de la pala.'] },
  ],
  iris: [
    { en: 'clinica', t: 'Ayudarle a ordenar fichas', h: 1, st: 2, f: (g) => { mas(g, 12); g.trato('iris', 1); }, l: ['Ordenamos por apellido. En la eme me quitó una ficha de las manos, despacio, y la archivó ella.', 'Me hizo leer en voz alta mientras esterilizaba. «Tiene usted voz de prospecto», me dijo. Luego me mandó sentarme y me tomó la tensión.'] },
    { en: 'calle', t: 'Pasear con ella', h: 0.8, st: 2, f: (g) => { g.trato('iris', 1); g.sube('ojo', 2, 'mira'); }, l: ['Iris iba diciendo lo que tenía cada persona que pasaba. «Cadera. Hígado. Mal de amores.» Del último no quiso darme detalles.'] },
    { en: 'bar', t: 'Sentarme con ella', h: 0.6, f: (g) => { g.trato('iris', 1); mas(g, 5); }, l: ['Había colocado las aceitunas como si fueran peones. Me comí un alfil sin darme cuenta. «Tablas», dijo.'] },
  ],
  sunny: [
    { en: 'trabaja', t: 'Sujetarle la linterna', h: 1, st: 4, f: (g) => { g.give('chatarra', 1); g.sube('manos', 4, 'motor'); }, l: ['«¡Más a la izquierda! ¡La otra izquierda!» Terminamos los dos dentro del motor. Me regaló la pieza que sobraba.'] },
    { en: 'bar', t: 'Echarle un pulso', h: 0.5, f: (g) => { g.trato('sunny', 1); mas(g, 5); }, l: ['Perdí con la derecha. Me dio la revancha con la izquierda. También perdí, pero dijo que había tardado más.'] },
    { en: 'calle', t: 'Mirar barcos con ella', h: 0.7, f: (g) => { g.trato('sunny', 1); mas(g, 6); }, l: ['Con los ojos cerrados me iba diciendo cuántos cilindros tenía cada uno. En el último se equivocó. Era un tractor.'] },
    { en: 'benny', t: 'Comer con ella', h: 0.6, f: (g) => mas(g, 14), l: ['Se comió dos hamburguesas y media. La mitad que faltaba la desarmó para enseñarme una junta.'] },
  ],
  benny: [
    { en: 'benny:radio', t: 'Escuchar la radio con él', h: 1, f: (g) => { g.sube('ojo', 3, 'mira'); g.trato('benny', 1); }, l: ['Oímos a dos barcos hablar de tuberías. Benny apuntó «tuberías» y lo subrayó.', 'Entre dos emisoras se oyó respirar. Nos miramos. Benny bajó el volumen muy despacio y no volvimos a hablar del tema.'] },
    { en: 'benny', t: 'Reponer estantes con él', h: 1, st: 3, f: (g) => { g.dinero(2.5); g.give('chocolate'); }, l: ['Colocamos las latas con la etiqueta hacia dentro, «para ver quién le da la vuelta». Le dio la vuelta él, al rato.'] },
    { en: 'calle', t: 'Vigilar el cielo con él', h: 1, f: (g) => { mas(g, 4); g.trato('benny', 2); }, l: ['Estuvimos una hora mirando hacia arriba. Pasó un satélite. Benny lo saludó con la gorra, por educación.'] },
  ],
  bell: [
    { en: 'benny', t: 'Tomar café con él', h: 0.6, f: (g) => { mas(g, 12); g.trato('bell', 1); }, l: ['Pagó él. Le sobraron cincuenta centavos y los dejó debajo de mi taza, «para la cabina, que tendrá usted una abuela». Yo no le había hablado de mi abuela.', 'Me contó la vez que llevó un piano en la cubierta. Lo fue tocando una señora todo el viaje. Se marearon menos.'] },
    { en: 'bar', t: 'Sentarme con él', h: 0.7, f: (g) => { mas(g, 6); g.trato('bell', 1); }, l: ['Cuando sonó el teléfono de la barra todo el mundo se calló. El capitán siguió contando las monedas. Las contó dos veces.'] },
    { en: 'calle', t: 'Ayudarle con los cabos', h: 0.8, st: 4, f: (g) => { g.dinero(2); g.sube('manos', 3, 'nasa'); }, l: ['Me enseñó un nudo que se aprieta cuanto más se tira. «Éste es para lo que no quiere uno volver a ver.» Se rió. Yo también.'] },
    { en: 'hotel', t: 'Comer con él', h: 0.7, f: (g) => mas(g, 14), l: ['Se guardó el pan que había sobrado para las gaviotas. A la salida se lo echó todo a la más vieja.'] },
  ],
  dorian: [
    { en: 'bar:piano', t: 'Sentarme a su izquierda', h: 0.8, f: (g) => { g.sube('manos', 3, 'piano'); mas(g, 5); }, l: ['Me dejó las notas graves. «Sólo ésta, y cuando yo la mire.» La miró cuatro veces.', 'Tocó una canción que no conocía nadie. Cuando acabó aplaudió un señor del fondo. Dorian buscó de dónde venía el aplauso y no había señor.'] },
    { en: 'hotel', t: 'Jugar a las cartas con él', h: 0.8, f: (g) => { if (g.S.day % 2) g.dinero(1.5); g.sube('labia', 3, 'habla', 'dorian'); }, l: ['Hacía trampas a mi favor. Cuando se lo dije empezó a hacerlas en contra, con el mismo cuidado.'] },
    { en: 'benny', t: 'Comer con él', h: 0.6, f: (g) => mas(g, 13), l: ['Dobló la servilleta en forma de barco y la dejó flotando en la sopa. Se hundió por la popa. No volvió a hacer otro.'] },
    { en: 'calle', t: 'Andar con él', h: 0.7, f: (g) => { g.sube('ojo', 3, 'mira'); }, l: ['Leía las placas de las casas y calculaba en voz baja por cuánto estaban aseguradas.'] },
  ],
  lasalle: [
    { en: 'despacho', t: 'Ordenarle los libros', h: 0.9, st: 2, f: (g) => { g.trato('lasalle', 2); }, l: ['Me dictó el orden con mucha seguridad. Era el orden en que los había leído. En la última balda había uno sin abrir. «Ése es para después.»'] },
    { en: 'hotel', t: 'Hacerle compañía', h: 0.8, f: (g) => { g.trato('lasalle', 1); mas(g, 6); }, l: ['Jugamos al dominó sin contar los puntos. Cuando me levanté me dio propina. Veinticinco centavos, con las dos manos.', 'Me preguntó tres veces si esperaba a alguien. A la tercera le dije que sí. «Ah, yo también. Entonces esperamos juntos.»'] },
    { en: 'calle', t: 'Darle el brazo', h: 0.6, f: (g) => { g.trato('lasalle', 2); }, l: ['Dimos la vuelta a la plaza. Se quitó el sombrero delante de la comisaría, del roble y de un buzón.'] },
  ],
  vivian: [
    { en: 'hotel', t: 'Sujetarle la lana', h: 0.7, f: (g) => { g.trato('vivian', 1); mas(g, 5); }, l: ['Estuve una hora con los brazos abiertos. «No sé tejer», me confesó cuando acabamos el ovillo. «Pero así la gente se queda.»'] },
    { en: 'bar', t: 'Encenderle la conversación', h: 0.6, f: (g) => { g.trato('vivian', 1); mas(g, 5); }, l: ['Me contó una mentira muy buena sobre Lisboa. Le pedí otra. «Uy, qué caro me va a salir usted.»'] },
    { en: 'calle', t: 'Llevarle el abrigo', h: 0.6, f: (g) => { g.trato('vivian', 1); }, l: ['Andaba tres pasos por delante, para que la viera llegar a los sitios. En la esquina se paró y me esperó.'] },
  ],
};
export function plan(g, id) { const S = g.S, n = g.vec.list[id], t = g.vec.toca(id), w = t[1], ps = t[2], L = PLANES[id]; if (!L || g.hora.on || S.hour < 5 || S.hour > 23.2 || g.cosas.hecho('pl_' + id) || !S.rel[id]?.met || g.vec.list[id].legs.length) return null; if (typeof w === 'string' ? n.esp !== w.split(':')[0] : n.esp) return null; return (typeof w !== 'string' && L.find((p) => p.en === ps)) || L.find((p) => (typeof w === 'string' ? w.startsWith(p.en) : p.en === 'calle')) || null; }
export async function hazPlan(g, id, p) {
  const S = g.S, k = 'plv_' + id, v = await g.di(id, `? ${p.t} (${p.h >= 1 ? (p.h === 1 ? '1 hora' : p.h === 1.5 ? 'hora y media' : 'algo más de una hora') : p.h >= 0.7 ? 'casi una hora' : 'media hora'}${p.st ? `, cansa ${p.st}` : ''}) | si\n? Seguir con lo mío | no`); if (v !== 'si') return; if (p.st && g.player.st < p.st) { await g.di('~', '~ No me tenía en pie. Le dije que mejor otro día.'); return; }
  g.ui.cierra(); g.cosas.marca('pl_' + id); await g.ui.fade(true, '', 0.5); if (p.st) g.gasta(p.st); g.avanza(p.h); g.trato(id, 1); const n = (S.flags[k] = (S.flags[k] ?? -1) + 1); await g.ui.lee([p.l[n % p.l.length].replace(/\^[a-zñ]/g, '')]); await g.ui.fade(false, '', 0.5); p.f?.(g); g.sync();
}
