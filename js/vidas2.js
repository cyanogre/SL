// Clara, Iris, Sunny y los que no buscan nada de eso.
import { hoy } from './vidas1.js';
const PI = Math.PI;
export const VIDAS2 = {
  // ================= CLARA =================
  clara: [
    {
      id: 'l1', n: 'El tomo nueve', c: 2, p: 1, pts: 5, ini: `
        ~ Había veintidós libretas verdes en el estante, en orden. Entre la ocho y la diez, un hueco.
        ^n1974. ^pLa he buscado por todo el hotel. Cada enero hago inventario y cada enero pongo: «Tomo IX: no está».
        - ¿Qué se rompió aquel año?
        ^tEso es justo lo que no sé.
        ? La busco | si
        ? Ya aparecerá | no`,
      pasos: [
        { t: 'Preguntarle a Nell por una libreta verde', d: 'En la cocina no se tira nada', en: { npc: 'nell' }, run: async (g) => { await g.di('nell', `
              - Nell, ¿ha visto una libreta verde?
              ^nNo.
              ~ La puerta del horno estaba calzada con una libreta verde.
              ^s…Bueno, ésa. Es que si no, se abre.
              - ¿Desde cuándo está ahí?
              ^pDesde que me la dio tu madre. ^tMe dijo: «Guárdamela donde la niña no mire». Y Clara en el horno no mira nunca. ^aLe da miedo desde el suflé.
              * give libreta`); hoy(g, 'nell', 1); } },
        { t: 'Darle a Clara el tomo nueve', en: { npc: 'clara' }, run: async (g) => { await g.di('clara', `
              ^s¿Estaba en el horno?
              - Debajo.
              ~ La abrió por el final, como hacen los que tienen miedo de los finales.
              * take libreta
              ^n«Viernes, 18 de octubre. Bombilla del ascensor. Dos copas, en el baile. Grifo del Sureste.» ^pEsa es mi letra. ^sY esto no.
              ~ Debajo, con la letra de mi madre, había una línea más.
              ~ «Se ha roto una cosa que no sé en qué columna va. No la busques hasta que tengas a alguien al lado. A.»
              ~ Clara cerró la libreta. La puso en el hueco. Entraba justa.
              ^p…Ya no hay hueco.
              - No.
              ^lLlevaba doce años mirándolo. ^nNo sé qué voy a mirar ahora cuando no quiero mirar a la gente.
              ~ Me miró a mí. Fue por falta de hueco, supongo.
              * rel clara 1`); hoy(g, 'clara'); } },
      ],
    },
    {
      id: 'l2', n: 'Dos averías y un huésped', c: 3, p: 8, pts: 6, ini: `
        ^sViene un huésped. ^p¡En octubre! Uno que escribe guías de hoteles. Llega mañana y se me ha roto medio primer piso.
        - ¿Medio?
        ^nTres cuartos. ^vNo te lo pido como huésped. Te lo pido como… ^nno sé como qué. Como alguien que tiene una caja de herramientas.
        ? ¿Por dónde empiezo? | si
        ? Hoy no llego | no`,
      pasos: [
        { t: 'Arreglar tres averías del hotel', n: 3, d: 'En el vestíbulo y en los cuartos. Cada día hay un par', en: { ev: 'averia' }, libre: 1, run: (g) => g.piensa('~ Tres. Me lavé las manos en el fregadero de Nell. El agua salió negra y luego gris y luego agua.') },
        { t: 'Ver a Clara cuando acabe el día', d: 'A partir de las diez de la noche, en el vestíbulo', en: { npc: 'clara' }, h: [21.4, 24], esp: 'Clara no para hasta las diez de la noche.', libre: 1, sitio: { clara: 'hotel:mesa1' }, run: (g) => { const s = g.int.S.hotel, p = g.int.punto('hotel', 'escalera'), x = p.x - s.cx, z = p.z - s.cz; void x; void z; return g.conversa(async () => { await g.di('clara', `
              ~ Estaba sentada en el primer escalón con los zapatos quitados. Me senté en el segundo.
              ^nSe ha ido.
              - ¿El de la guía?
              ^nHa estado cuarenta minutos. Ha tocado las cortinas. Ha preguntado si el reloj hace siempre ese ruido. ^p¿Sabes lo que ha escrito? Lo he leído del revés.
              - ¿Qué?
              ^l«La Rosa de los Vientos. No falta nada.»
              ~ Se le puso la voz rara en la última palabra.
              ^tLlevo diez años apuntando lo que falta. Y viene uno en cuarenta minutos…
              ~ Nell había dejado dos trozos de tarta en la barandilla. No sé cómo lo sabía. Comimos en la escalera, a oscuras, como dos críos después de una fiesta de mayores.
              * st 18
              ? Lo has levantado tú | a
              ? El reloj sí que hace ruido | b
              =a
              ^v…Cállate. ^lDilo otra vez, pero mañana, que tenga a alguien delante.
              * rel clara 2
              =b
              ^r¡Ya! ^aTe tengo que confesar una cosa: me gusta. Cuando no lo oía, dormía peor.
              * rel clara 1
              ==`); hoy(g, 'clara'); }, 'clara'); } },
      ],
    },
    {
      id: 'l3', n: 'La cama del Noroeste', c: 5, p: 17, pts: 7, si: (g) => g.S.flags.libre, falta: 'Que pase el tiempo. Y alguna otra cosa.', ini: `
        ^vTe quería pedir una cosa. Es una tontería.
        - Dime.
        ^nLa cama del Noroeste. La hago todos los lunes desde hace doce años. ^tNo sé para quién. ^pHe pensado que hoy no la quiero hacer sola.
        ? Vamos | si
        ? Ahora no puedo | no`,
      pasos: [
        { t: 'Hacer la cama del Noroeste con Clara', d: 'Arriba, cuando ella acabe. Por la tarde o por la noche', en: { it: 'camanor' }, h: [15, 24], esp: 'Clara sube por la tarde, a partir de las tres.', libre: 1, run: (g) => { const s = g.int.S.hnor, p = g.int.punto('hnor', 'cama'), x = p.x - s.cx, z = p.z - s.cz; return g.cine.cita({ sala: 'hnor', leo: { x: x, z: z + 0.1, yaw: p.yaw, pose: { bow: 0.12 } }, con: { clara: { x: x + 0.95, z: z + 0.75, yaw: p.yaw - 0.5, look: [0, 0.25] } }, cam: [[0.4, 1.8, 2.3], [x + 0.2, 0.9, z - 0.4], 0.012], fin: { sala: 'hnor', x: 0, z: 1.2 } }, async () => { await g.di('clara', `
                ~ Ella por un lado y yo por el otro. La sábana se hinchó entre los dos y durante un segundo no nos vimos. Luego bajó.
                ^nLa esquina se dobla así. Dos veces. ^aAda decía que una cama bien hecha es una carta que no hace falta abrir.
                ~ Le salió recta. A mí me salió una cosa.
                ^r¿Qué es eso?
                - Una esquina.
                ^rEso es un sobre pisado.
                ~ Se rió con la mano delante de la boca. Conocía ese gesto de una fotografía. Ella no sabía que lo tenía.
                ^t…He estado pensando que no hay que estirarla más. Que ya la puede usar alguien.
                - ¿Quién?
                ^vUn huésped. ^nNo hoy.
                ~ Seguíamos cada uno en su lado. Era una cama individual. La distancia era ridícula.
                ^vHace un mes no te conocía. Hace dos semanas eras mi hermano. ^sNo sé en qué columna ponerte, Leo.
                ? Déjala en blanco | a
                ? «Pendiente de reparar» | b
                =a
                ^l«El nueve ya volverá.» ^vVale. En blanco.
                * rel clara 3
                =b
                ^r…Eso ya lo tengo escrito.
                * rel clara 3
                ==
                ~ Antes de salir volvió atrás, deshizo mi esquina y la dejó deshecha.`); hoy(g, 'clara', 4); }); } },
      ],
    },
    {
      id: 'l4', n: 'Que toque la orquesta', c: 7, p: 26, pts: 7, si: (g) => g.S.flags.libre && g.S.done.includes('c6'), falta: 'Que pase el tiempo. Y alguna otra cosa.', ini: `
        ^tMi padre preguntaba todas las noches por la orquesta. ^nYo le decía que venía mañana.
        ~ Tenía la libreta cerrada encima del mostrador. Cerrada no se la había visto nunca.
        ^lQuiero que venga. Una vez. ^pHubo una Orquesta Lasalle. En el sesenta y uno. Grabaron un disco. Creo que está en su biblioteca, detrás de los libros que no leía.
        ? Lo busco | si
        ? ¿Estás segura? | no`,
      pasos: [
        { t: 'Buscar el disco en la biblioteca de Victor', en: { it: 'librosvictor' }, run: async (g) => { await g.di('~', '~ Detrás de «Cómo hablar con las hijas» había una funda de cartón. En la foto, doce hombres con pajarita delante del hotel. El cuarto por la izquierda, con la batuta al revés, era Victor. Tenía mi edad.\n~ «Fuera de temporada.» Qué título. Como si lo hubieran sabido.'); await g.juegos.disco('d1'); } },
        { t: 'Que toque la orquesta', d: 'Esta noche, en el vestíbulo, a partir de las diez', en: { sala: 'hotel', hora: [21.6, 25] }, h: [21.6, 25], esp: 'Por la noche, a partir de las diez, en el vestíbulo.', libre: 1, sitio: { clara: 'hotel:centro', nell: [null], dorian: [null], lasalle: [null] }, run: (g) => { const s = g.int.S.hotel, p = g.int.punto('hotel', 'centro'), x = p.x - s.cx, z = p.z - s.cz, B = { arms: [-1.15, 0.35, -0.5, 0, -0.95, -0.2, -0.9, 0, 0.3, 0.3] }; g.S.suena = 'd1'; return g.cine.cita({ sala: 'hotel', leo: { x: x - 0.3, z, yaw: PI / 2, pose: { ...B, look: [0, 0.12] } }, con: { clara: { x: x + 0.3, z, yaw: -PI / 2, pose: { ...B, look: [0, -0.05] } } }, cam: [[x - 2.4, 1.75, z + 3.3], [x, 1.2, z], 0.03], mus: 'day', fin: { sala: 'hotel', x, z: z + 0.6 } }, async (A) => { let v = 0; g.pposa = () => { v = g.time * 0.35; const a = A.clara, r = 0.3, cx = s.cx + x, cz = s.cz + z; a.x = cx + Math.sin(v) * r; a.z = cz + Math.cos(v) * r; a.yaw = v + PI; g.player.pos.x = cx - Math.sin(v) * r; g.player.pos.z = cz - Math.cos(v) * r; g.player.yaw = g.player.p.yaw = v; return { ...B, look: [0, 0.12] }; }; await g.di('clara', `
                ~ La aguja cayó. Un crujido, y luego doce hombres muertos o jubilados empezaron a tocar como si no lo supieran.
                ~ Clara llevaba un vestido verde de su madre. De la del retrato de delante. «La otra no dejó vestidos —dijo—. Dejó una voz.»
                ^vNo sé bailar.
                - Yo tampoco.
                ^aBien. Así nadie se da cuenta de quién lo hace mal.
                ~ Lo hacíamos mal los dos. Dábamos vueltas. El reloj de pie llevaba el compás, un poco atrasado, como los de la familia.
                ^lEstá sentado en el sofá.
                ~ No miré. Le pregunté qué hacía.
                ^l…Lleva el ritmo con el bastón. ^tY no pregunta nada.
                ~ Apoyó la frente en mi hombro. Dimos otra vuelta. Y otra. Contó, muy bajo, hasta sesenta. Llegó a sesenta y siguió contando.
                ^vPasa de sesenta.
                - ¿Y qué significa?
                ^l«Si dura más, es que ya es otra cosa.»`); hoy(g, 'clara', 4); }); } },
      ],
    },
    {
      id: 'l5', n: 'La palabra', c: 7, p: 34, pts: 8, si: (g) => g.S.flags.libre && g.S.flags.emitido, falta: 'Todavía queda una noche por pasar.', ini: `
        ^vYa he encontrado la palabra.
        - ¿Cuál?
        ~ Miró a los lados. No había nadie. Bajó la voz igual.
        ^vNo pienso decirla en recepción. ^nTermino a las once. ^vLa cabaña de Ada tiene la llave donde siempre. Tú tienes la otra.
        ? Encenderé la luz | si
        ? Clara, no hay prisa | no`,
      pasos: [
        { t: 'Esperar a Clara en la cabaña', d: 'A partir de las once de la noche', en: { sala: 'cabana', hora: [22.6, 27] }, h: [22.6, 27], esp: 'A partir de las once de la noche, en la cabaña.', libre: 1, sitio: { clara: 'cabana:centro' }, run: async (g) => { const v = await g.conversa(() => g.di('clara', `
              ~ Entró sin llamar. Luego salió, llamó y volvió a entrar.
              ^vPerdona. Es que he vivido aquí.
              ~ Traía la libreta verde. Pasó las páginas hasta el final. Donde ponía «Hermano», tachado con una raya muy recta, había una palabra nueva encima. Me la enseñó tapándola a medias con el dedo.
              ~ Ponía «Leo».
              ^v…He estado un mes. Al final era ésa. ^tNo hay otra que no se te quede corta por algún sitio.
              ~ Fuera, el viento movió la puerta como si alguien quisiera entrar y lo pensara mejor.
              ^lAquí aprendí a leer. ^nAquí me dijo Ada que no contestara antes de la séptima. ^vHe llamado seis veces, ¿sabes? En estas semanas. Seis. No te has enterado.
              ? Contestar | si
              ? Encender el fuego y charlar | no`), 'clara'); if (v !== 'si') { await g.conversa(() => g.di('clara', '^lSí. Mejor. ^aHay sitio de sobra en la noche.\n~ Hablamos hasta que el fuego se quedó en brasas. Se durmió con la cabeza en mi rodilla y la libreta en la mano. No la moví. Tampoco se me ocurrió ningún sitio mejor en el que estar.'), 'clara'); hoy(g, 'clara', 4); return; } await g.cine.noche('clara', ['Nos habíamos dado los buenos días sesenta y tantas veces a través de un mostrador. Sin mostrador en medio no sabíamos dónde poner las manos. Lo fuimos averiguando.', 'Me preguntó si estaba seguro. Le dije que sí. Se lo pregunté yo. Tardó lo que se tarda en contar hasta siete.', 'Se quitó el lápiz de la oreja y lo dejó en la mesilla, muy recto, como quien deja un arma.', 'La lámpara de mi madre se apagó sola. Con mucho tacto.'], ['De madrugada sonó un teléfono. En la cabaña no hay teléfono. Sonó una vez y colgó.', '—Es ella —dijo Clara, sin abrir los ojos—. Es para decir que está bien. Sin gastar.', 'Por la mañana la nieve no había caído, pero olía como si se lo estuviera planteando. Clara tenía la libreta abierta sobre las rodillas. «Miércoles», había escrito. Y debajo, en la columna de las cosas que se han roto: «Nada».'], { sala: 'cabana', sitio: 'centro' }); hoy(g, 'clara', 5); } },
      ],
    },
  ],
  // ================= IRIS =================
  iris: [
    {
      id: 'i1', n: 'La dama que saltó', c: 2, p: 1, pts: 5, ini: `
        ~ En el tablero, en el sitio de la reina negra, había un tapón de frasco.
        - ¿Le falta una pieza?
        ^nSe tiró al mar.
        ~ Esperé.
        ^p…La tiré yo. Iba perdiendo. ^eCon las blancas también iba perdiendo. ^nEs muy desagradable perder dos veces en la misma partida.
        ? La marea lo devuelve casi todo | si
        ? El tapón tiene su gracia | no`,
      pasos: [
        { t: 'Buscar la reina negra en la orilla', d: 'Lo que cae en Merrow sale en la playa de la Feria', en: { zona: [-118, 90, 9] }, libre: 1, run: async (g) => { g.hace('coge', 0.8); await g.piensa('~ Había algas, un guante, media silla. Y de pie en la arena mojada, como si hubiera llegado andando, una reina negra.\n~ Le faltaba la corona. Se lo tomaba bien.\n* give reina'); } },
        { t: 'Devolverle la reina a la doctora', en: { npc: 'iris' }, run: async (g) => { await g.di('iris', `
              ~ La puse en su casilla. La doctora quitó el tapón sin decir nada y se lo guardó en la bata.
              * take reina
              ^sHa perdido la corona.
              - Ha estado en el mar.
              ^p…No es excusa. ^aPero le sienta bien. Parece que ha vivido.
              ~ Estudió el tablero un minuto largo. Movió la reina. Se quedó inmóvil.
              ^sMate. ^nEn cuatro. ^sLlevaba tres meses sin verlo.
              ? Gana usted | a
              ? Pierde usted | b
              =a
              ^aDepende de dónde me siente.
              * rel iris 1
              =b
              ^r¡Ja!
              ~ Fue un «ja» muy corto. Se tapó la boca con el guante, sorprendida, como si hubiera sonado un teléfono.
              * rel iris 2
              ==`); hoy(g, 'iris'); } },
      ],
    },
    {
      id: 'i2', n: 'Autopsia de una gaviota', c: 3, p: 8, pts: 6, ini: `
        ^nSeñor Marsh. ¿Se marea usted con facilidad?
        - Depende.
        ^nHa muerto una gaviota en mi puerta. ^pTodo el mundo dirá «una gaviota». ^nYo quiero saber de qué. ^vNecesito a alguien que sujete la lámpara.
        ? La sujeto | si
        ? Me mareo | no`,
      pasos: [
        { t: 'Sujetar la lámpara en la clínica', d: 'Por la noche, a partir de las ocho', en: { npc: 'iris' }, h: [19.6, 24], esp: 'Por la noche, a partir de las ocho.', sitio: { iris: 'clinica:camaras' }, run: async (g) => { await g.di('iris', `
              ~ La había puesto sobre un paño limpio, con las alas cerradas. Trabajaba despacio. Me explicaba todo en voz baja, como para no despertarla.
              ^nHembra. Unos veinte años. ^pEso es muchísimo para una gaviota.
              - ¿De qué ha muerto?
              ~ Se quedó mirando.
              ^s…De nada. ^nEl corazón es así de grande y se ha parado. ^pEsto que ve usted aquí es una fractura vieja. Voló diez años con el ala rota.
              ~ Le cerró los ojos con el pulgar. El guante hizo un ruido muy pequeño.
              ^tCon la gente también es así. Abro buscando la causa y casi siempre encuentro lo otro. ^nLo que aguantaron antes.
              ? ¿Y con usted? ¿Qué encontraría? | a
              ? Hay que enterrarla | b
              =a
              ^sNo se le ocurra. ^p…Un ala. Supongo. ^nSujete bien la lámpara.
              * rel iris 3
              =b
              ^nYa he hablado con Odile. ^aLe ha guardado un sitio con vistas.
              * rel iris 2
              ==
              ~ En el certificado, en «causa de la muerte», escribió: «Mucho uso».`); hoy(g, 'iris'); } },
      ],
    },
    {
      id: 'i3', n: 'La carta al Colegio de Médicos', c: 4, p: 17, pts: 7, ini: `
        ~ Tenía un sobre delante. Cerrado, con sello, muy bien puesto en mitad del tablero.
        ^nEs mi renuncia. ^tCambié una hora en una ficha. Hace doce años. Usted me lo hizo decir en voz alta y desde entonces no se calla.
        - ¿Va a mandarla?
        ^pEl buzón está a cuatrocientos metros. ^tLlevo dos días midiéndolo. ^nMándela usted. Tiene las piernas más largas.
        ? Démela | si
        ? No soy cartero | no`,
      pasos: [
        { t: 'Decidir qué hacer con la carta de Iris', d: 'El buzón de Ada, camino de la cabaña. O el fondo del bolsillo', en: { it: 'correo' }, run: async (g) => { await g.di('~', `
              ~ El buzón de mi madre. Abrí la tapa. El sobre no pesaba nada. Doce años no pesan nada, puestos en un papel.
              ? Echarla | echar
              ? Guardármela | guardar
              ? Leerla | leer
              =echar
              ~ Hizo un ruido seco al caer. Luego me acordé de que ese buzón no lo vacía nadie desde el setenta y cuatro.
              ~ No lo había hecho a propósito. Creo.
              * flag icarta echar
              =guardar
              ~ Me la metí en el bolsillo de dentro, con la ciento siete. Se llevarían bien.
              * flag icarta guardar
              =leer
              ~ Tenía una sola línea. «No sé dónde está el error, pero lo cometí yo.» No era una renuncia. Era una partida anotada.
              ~ La cerré con saliva.
              * flag icarta leer
              ==`); } },
        { t: 'Volver a la clínica', en: { npc: 'iris' }, run: async (g) => { const k = g.S.flags.icarta; await g.di('iris', { echar: `
              ^n¿La ha echado?
              - Sí. En el buzón de mi madre.
              ~ La vi hacer el cálculo.
              ^sEse buzón no lo recoge nadie.
              - No.
              ^pEntonces está enviada y no va a llegar nunca. ^aSeñor Marsh, eso es una jugada legal. ^lNo la había visto.
              * rel iris 3`, guardar: `
              ^n¿La ha echado?
              - No.
              ^e¿Por qué?
              - Porque es usted la única médica en noventa kilómetros. Y la única que le hace autopsias a las gaviotas.
              ~ Se quitó las gafas. Las limpió. Ya estaban limpias.
              ^t…Guárdela. ^nSi algún día vuelvo a cambiar una hora, échela.
              * rel iris 3`, leer: `
              ^nLa ha leído.
              - ¿Cómo lo sabe?
              ^aLa saliva. ^nEs usted un pésimo delincuente. ^p¿Y bien?
              - Que no es una renuncia. Es una pregunta.
              ^t…¿Y tiene respuesta?
              - Que la siguiente la apunte bien.
              ^lLas tres menos veinte. ^tY luego, las tres menos cinco. ^nLo repito todas las noches. Por si alguien me lo vuelve a preguntar.
              * rel iris 3` }[k]); await g.di('iris', '~ Aquella noche le vi los dos guantes encima de la mesa. Uno al lado del otro, con las palmas hacia arriba, como si pidieran algo.'); hoy(g, 'iris', 4); } },
      ],
    },
    {
      id: 'i4', n: 'El estanque sin fondo', c: 5, p: 26, pts: 7, ini: `
        ^nHe leído el cartel del estanque. «Sin fondo.» ^eNo existe nada sin fondo. Es una falta de rigor.
        - Es una leyenda.
        ^eUna leyenda es una medida que nadie se ha molestado en tomar. ^nTengo cien metros de hilo y un plomo. ^vMe falta alguien que apunte.
        ? Yo apunto | si
        ? Déjele la leyenda | no`,
      pasos: [
        { t: 'Medir el estanque con Iris', d: 'En el pantalán del estanque, al caer la tarde', en: { zona: [66, -2, 6] }, libre: 1, h: [15.6, 20.6], esp: 'Al caer la tarde, a partir de las cuatro.', sitio: { iris: [66.4, -5.6, PI] }, run: (g) => g.cine.cita({ hora: 18.2, leo: { x: 65.55, z: -6.6, yaw: PI, sit: 0, pose: { crouch: 0.35, look: [-0.2, 0.3] } }, con: { iris: { x: 66.55, z: -6.7, yaw: PI, look: [0.1, 0.35], pose: { crouch: 0.35, look: [0.1, 0.35] } } }, cam: [[62.4, 2.2, -10.6], [66.1, 0.7, -6.2], 0.02], mus: 'dusk', fin: { x: 66, z: -2 } }, async () => { await g.di('iris', `
                ~ Ató el plomo con un nudo de cirujano. Lo dejó caer. El hilo corría entre sus dedos sin hacer ruido.
                ^nCinco. ^nDiez. ^pQuince.
                ~ Se había quitado los guantes para notar el fondo. Tenía las manos rojas de frío.
                ^sDieciocho. ^sDiecinueve.
                ~ El hilo se aflojó.
                ^n…
                - ¿Diecinueve?
                ^n…y cuarenta centímetros. ^tTiene fondo.
                ~ Lo dijo muy bajo. Miramos el agua negra. De repente era un estanque.
                ^tQué decepción. ^pQué alivio. ^sQué raro. No sé cuál de las dos cosas me pasa.
                ? Apunto «sin fondo» | a
                ? Apunto 19,40 | b
                =a
                ~ Lo escribí y se lo enseñé. Lo leyó dos veces. Era la primera vez que la veía mentir a gusto.
                ^l…Es usted un irresponsable. ^aFírmelo.
                * flag fondo sin
                * rel iris 3
                =b
                ^nBien. Preciso. ^lDiecinueve metros y cuarenta centímetros. Ya sé hasta dónde hay que bajar. No es tanto.
                * flag fondo diecinueve
                * rel iris 3
                ==
                ~ Le cogí las manos para calentárselas. Fue un gesto técnico. Nadie dio ningún respingo.
                ^v…Ciento diez. ^nSu pulso. ^vY se lo estoy tomando sin querer.`); hoy(g, 'iris', 4); }) },
      ],
    },
    {
      id: 'i5', n: 'Tablas', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^nLe propongo una partida. Esta noche. ^pUna sola. ^vSi gano, se marcha usted a su hora.
        - ¿Y si pierde?
        ^vNo he pensado en esa posibilidad. ^sEs mentira. La he pensado bastante.
        ? A las nueve | si
        ? No sé jugar tan bien | no`,
      pasos: [
        { t: 'Jugar la partida con Iris', d: 'En la clínica, a partir de las nueve de la noche', en: { sala: 'clinica' }, libre: 1, h: [20.6, 26], esp: 'A las nueve de la noche, en la clínica.', sitio: { iris: 'clinica:mesa' }, run: async (g) => { const v = await g.conversa(() => g.di('iris', `
              ~ Jugó con negras. Me dejó salir. A la hora y media yo tenía un rey, un peón y muy pocas esperanzas.
              ~ Podía darme mate en dos. Lo vi yo, así que ella lo había visto hacía mucho.
              ~ Tenía la mano encima de la reina. La reina sin corona. No la movió.
              ^pTablas.
              - Va ganando.
              ^nLlevo veinte años ganando, señor Marsh. ^tGano, giro el tablero y me doy la mano. ^vTengo las manos frías hasta para eso.
              ~ Se levantó, dio la vuelta a la mesa y se sentó de mi lado. Desde allí el tablero era otro.
              ^sAh. ^lDesde aquí se ve la ventana.
              ? Besarla | si
              ? Darle la mano y dejarlo en tablas | no`), 'iris'); if (v !== 'si') { await g.conversa(() => g.di('iris', '^nTablas, entonces.\n~ Me dio la mano. Sin guante. Tardamos en soltarla lo que se tarda en jugar una buena apertura.\n^aVuelva el jueves. ^vLe daré la revancha.'), 'iris'); hoy(g, 'iris', 3); return; } await g.cine.noche('iris', ['Me avisó de que tenía las manos frías. Me avisó dos veces. A la tercera ya no era verdad.', 'Se soltó el pelo con un solo movimiento, como quien abre un expediente por la página buena. Le llegaba a media espalda. No lo sabía nadie en la isla.', 'Dijo algo en ruso. Le pregunté qué era. «Un término médico», dijo. No le creí. No lo desmintió.', 'En la otra habitación, el tablero se quedó como estaba. Nadie volvió a mover.'], ['Dormía de lado, con una mano debajo de la cara, como duermen los niños en los cuentos. Me tomó el pulso dormida. Contaba.', 'Por la mañana los guantes seguían en el perchero. Se puso la bata, se los miró y salió sin ellos a pasar consulta.', '—Señor Marsh —dijo desde la puerta. Se lo pensó—. Lev. En ruso serías Lev. —Se fue tan deprisa que se dejó el fonendo.'], { sala: 'clinica', sitio: 'visita' }); hoy(g, 'iris', 5); } },
      ],
    },
  ],
  // ================= SUNNY =================
  sunny: [
    {
      id: 's1', n: 'Dos ruedas y un timbre', c: 4, p: 1, pts: 5, ini: `
        ^s¡Leo! ¡Ven, corre, mira!
        ~ Me enseñó un montón de hierros.
        ^r¿A que es preciosa?
        - ¿Qué es?
        ^a¡Una bicicleta! Bueno. Va a serlo. ^pDentro hay una, lo que pasa es que todavía no se ha dado cuenta. ^nMe faltan trozos. Chatarra, de la buena. ¡Tú andas mucho, tú la ves!
        ? ¿Cuánta? | si
        ? Hoy no llevo guantes | no`,
      pasos: [
        { t: 'Llevarle a Sunny cuatro trozos de chatarra', d: 'En el barrio, junto a los caminos del norte, en la playa', en: { npc: 'sunny' }, cond: (g) => g.tiene({ chatarra: 4 }), casi: (g) => `^p¡A ver, a ver! ^nVas por ${g.S.inv.chatarra || 0}. Con cuatro la despierto. ^a¡Ánimo, que me ha movido un pedal!`, run: async (g) => { g.take('chatarra', 4); g.ui.cierra(); await g.ui.fade(true, '', 0.6); g.avanza(1.5); for (let i = 0; i < 4; i++) { g.sfx('clac'); await g.cine.pausa(0.4); } await g.ui.fade(false, '', 0.6); await g.di('sunny', `
              ~ Era verde. Tenía una cesta, un timbre de recepción de hotel y dos frenos.
              - ¿Dos?
              ^nEs que te he visto andar. ^r¡Te chocas con las farolas!
              - Una vez.
              ^r¡Dos! ^aLa del bar cuenta.
              ~ Dio una vuelta alrededor, limpiando lo que ya estaba limpio.
              ^lEs para ti. ^vNo la vendo ni nada. Es que cada vez que te veo subir esa cuesta me duelen a mí las piernas.
              * tool bici
              ? Es lo mejor que me han regalado | a
              ? ¿Cómo se llama? | b
              =a
              ^v¡Qué va! ^s¿De verdad? ^l…Pues te hago otra.
              * rel sunny 2
              =b
              ^aPersiste. ^r¡Por la página once! «Si el aparato persiste.» ¡Persiste!
              * rel sunny 2
              ==`); hoy(g, 'sunny'); } },
      ],
    },
    {
      id: 's2', n: 'Baptiste e hijas', c: 5, p: 8, pts: 6, ini: `
        ^p¿Tú sabes guardar un secreto? ^nEs de los de llorar un poco.
        - Sí.
        ^nMi padre grabó un disco. Con mi hermana y conmigo, en el taller, el verano del setenta y cuatro. Hacía de bombo un bidón. ^tCuando se murió, mi hermana se fue y yo lo escondí. Tan bien, tan bien, que no lo encuentro.
        - ¿No te acuerdas de nada?
        ^pOlía a paja. ^sY me clavé una astilla.
        ? Paja y astillas | si
        ? A lo mejor es mejor así | no`,
      pasos: [
        { t: 'Buscar el disco donde huele a paja', d: 'Hay un granero en los campos de los Harrow', en: { it: 'granero' }, run: async (g) => { await g.di('~', '~ Debajo de una viga, detrás de una horca sin dientes, había una lata de aceite de motor. Dentro, envuelto en una toalla azul, un disco sin funda.\n~ La etiqueta estaba escrita con lápiz de carpintero: «Nueve millas. Baptiste e hijas».\n~ La toalla olía a gasoil. Me clavé una astilla. Me pareció lo correcto.\n* give cuentakm\n~ En el fondo de la lata había también un cuentakilómetros arrancado. Marcaba nueve.'); await g.juegos.disco('d5'); } },
        { t: 'Llevárselo a Sunny', d: 'En el taller, a última hora de la tarde', en: { npc: 'sunny' }, run: async (g) => { await g.di('sunny', `
              ~ Le di la toalla. No la abrió. Hundió la cara en ella y se quedó allí un buen rato.
              ^t…Todavía huele.
              ~ Tenía un tocadiscos debajo de una lona. Puso la aguja con dos dedos llenos de grasa y una delicadeza de relojero.
              ~ Un hombre que desafinaba con mucha alegría. Un bidón. Dos voces de niña haciendo «uh». A la mitad, una de las dos se echó a reír y ya no pudo parar, y el hombre siguió cantando más alto para taparla.
              ^lÉsa soy yo.
              - Ya.
              ^r¿Cómo lo sabes?
              - Te ríes igual.
              ~ Le tembló la barbilla. Se la sujetó con la mano, como si fuera una pieza suelta.
              * take cuentakm
              ^t¿Y esto? ^lAy. Nueve millas. Era lo que nos quedaba de gasoil la noche que se le fundió el motor. ^aLlegamos a remo. Cantando. Papá dijo que las nueve que faltaban las guardáramos para otro día.
              ? Pues guárdalas | a
              ? ¿Y si hoy es otro día? | b
              =a
              ^lSí. ^nTodavía no las quiero gastar.
              * rel sunny 2
              =b
              ^s…
              ^vHoy todavía no. ^lPero no tires el cuentakilómetros.
              * rel sunny 3
              ==
              ~ Aquella noche no le puso la toalla al transistor. Dijo que ya no hacía frío.`); hoy(g, 'sunny', 4); } },
      ],
    },
    {
      id: 's3', n: 'La vuelta entera', c: 6, p: 17, pts: 7, si: (g) => g.S.tools.includes('inglesa'), falta: 'Haría falta una herramienta de las serias.', ini: `
        ^s¿Es verdad que tienes una llave inglesa del cuarenta y seis?
        - Eso parece.
        ^r¡¡DEL CUARENTA Y SEIS!! ^p¿Sabes qué lleva una tuerca del cuarenta y seis? ^nSólo hay una cosa en toda la isla. ^lDe pequeña la veía desde mi cama. Las luces. Contaba las vueltas para dormirme.
        ^t…La pararon una noche y ya no volvió a girar. Me quedé en la ciento seis.
        ? Vamos a por la ciento siete | si
        ? Esa tuerca estará oxidada | no`,
      pasos: [
        { t: 'Arreglar la noria de la feria', d: 'Una tuerca del tamaño de un puño', en: { ya: 1 }, cond: (g) => g.S.flags.noria, libre: 1, a: [-119, 66], run: () => {} },
        { t: 'Volver a la noria con Sunny, de noche', d: 'En la feria, cuando ya estén las luces encendidas', en: { zona: [-117, 68, 9] }, libre: 1, h: [19, 24.5], esp: 'De noche, a partir de las siete, cuando se enciendan las luces.', sitio: { sunny: [-116.6, 69, -1] }, run: async (g) => { await g.conversa(() => g.di('sunny', `
              ~ Noventa y seis bombillas. Le daban en la cara de una en una, y cada una la pillaba con una expresión distinta.
              ^sGira. ^l¡Leo, que gira!
              ^pMe da miedo subirme. ^vQué tontería, ¿no? Me subo a mástiles.
              ? Yo también tengo miedo | a
              ? Cuento yo las vueltas | b
              =a
              ^r¡Pues venga! ¡Los dos!
              =b
              ^l…Vale. Empieza en ciento siete.
              ==`), 'sunny'); await g.cosas.gira(['La cesta crujió como una silla buena. Sunny se agarró a la barra y luego a mí. La barra estaba más cerca.', 'Arriba se paró. No la había parado nadie. Se veía la isla entera con las luces puestas, pequeña, como una cosa que alguien hubiera arreglado encima de una mesa.', '—¿Ves mi ventana? —dijo—. Es aquélla. Estoy mirando desde el otro lado.', 'No dijo nada en la siguiente media vuelta. En ella, eso es un discurso. Luego me dio un beso en la mejilla, muy rápido, y me dejó cuatro dedos de grasa en el cuello.', '—Ciento siete —dije.']); await g.conversa(() => g.di('sunny', '^vHa sido sin querer. ^r¡No! ^vHa sido queriendo. ^s¡Adiós!\n~ Se fue corriendo. Volvió. Se había dejado la llave inglesa. Me la puso en la mano y se volvió a ir corriendo.'), 'sunny'); hoy(g, 'sunny', 5); } },
      ],
    },
    {
      id: 's4', n: 'Las nueve que faltaban', c: 7, p: 26, pts: 7, si: (g) => g.S.done.includes('c6'), falta: 'Con este mar no se sale.', ini: `
        ^nLa Perdón va como un reloj. ^pLa he limpiado, le he cambiado la junta y le he leído tu manual. ^vNo le falta nada. ^tEs que no me atrevo a sacarla.
        - ¿Por qué?
        ^tPorque sólo he salido con mi padre. ^lY nos quedaron nueve millas.
        ? Hoy es otro día | si
        ? Cuando estés preparada | no`,
      pasos: [
        { t: 'Salir al mar con Sunny', d: 'En el embarcadero, por la tarde', en: { zona: [54.4, 158, 6] }, libre: 1, h: [13, 19], esp: 'Por la tarde, a partir de la una.', sitio: { sunny: [54.4, 160, PI / 2] }, run: async (g) => { await g.conversa(() => g.di('sunny', '^sVale. Vale. ^n¿Llevas el chaleco? ^p¿Llevo yo el chaleco? ^r¡Llevamos los dos el mismo chaleco! ^nEspera.\n~ Puso el cuentakilómetros en su agujero. Encajó con un clic. Marcaba nueve.'), 'sunny'); await g.ui.fade(true, '', 0.8); g.sfx('motor'); await g.ui.lee(['Salimos. El motor hacía un ruido redondo. Sunny llevaba el timón con dos dedos y miraba el contador como quien mira cocer un huevo.', 'Ocho. Siete. La isla se fue quedando sin detalles. Primero las ventanas, luego las puertas, luego los colores.', 'A las tres millas empezó a cantar. Muy mal. Era de familia. Yo hice el bidón.', 'Uno.', 'Cero. Apagó el motor. No se oía nada: ni un pájaro. Alrededor todo era del mismo gris, arriba y abajo, y nosotros en medio, como un punto en una página.', '—Pues ya está —dijo—. Ya hemos llegado, papá.', 'Lloró un poco y se rió un poco, a la vez, igual que en el disco. Luego me dio el timón.', '—Vuelve tú. Yo sólo sé ir.']); g.avanza(2.5); await g.ui.fade(false, '', 0.9); await g.conversa(() => g.di('sunny', `
              ^aTe la dejo. ^nLa Perdón. Cuando quieras. Hasta la playa y hasta el faro llega sola, casi. ^lEs que creo que le gustas.
              * tool lancha
              - ¿A la lancha?
              ^v…A la lancha también.`), 'sunny'); hoy(g, 'sunny', 5); } },
      ],
    },
    {
      id: 's5', n: 'Página once', c: 7, p: 34, pts: 8, si: (g) => g.S.flags.emitido, falta: 'Todavía queda una noche por pasar.', ini: `
        ^vHe hecho una lista.
        - ¿De qué?
        ^nDe averías. ^v«Uno: cuando viene Leo, se me caen las cosas. Dos: cuando no viene Leo, también. Tres: hace ruido aquí.»
        ~ Se señaló el peto del mono, a la altura del segundo botón.
        ^v¿Qué dice el manual?
        ? «Si el aparato persiste…» | si
        ? Que hay que dejarlo reposar | no`,
      pasos: [
        { t: 'Ir al taller cuando anochezca', d: 'A partir de las nueve', en: { zona: [60, 138.4, 6] }, libre: 1, h: [20.6, 26], esp: 'A partir de las nueve de la noche, en el taller.', sitio: { sunny: [60, 139.4, 0.4] }, run: async (g) => { const v = await g.conversa(() => g.di('sunny', `
              ~ Había colgado las noventa y seis bombillas de repuesto de la noria por todo el taller. Llevaba un vestido. Amarillo. Debajo asomaban las botas.
              ^v¡No te rías!
              - No me río.
              ^vEs que no tengo otros zapatos. ^nMe he lavado las manos. ^sTres veces. ^r¡Mira! ¡Tengo dedos!
              ~ Me los enseñó. Eran unas manos pequeñas, con cicatrices antiguas y muy limpias. No sabía dónde ponerlas sin una llave.
              ^p«Si el aparato persiste…» ^v¿Cómo seguía?
              ? «…quédese con él» | si
              ? «…consulte a un técnico» | no`), 'sunny'); if (v !== 'si') { await g.conversa(() => g.di('sunny', '^r¡Pero si el técnico soy yo!\n~ Nos dio la risa. Bailamos un rato entre los motores, con las bombillas puestas, hasta que saltó un fusible. A oscuras siguió riéndose un buen rato.'), 'sunny'); hoy(g, 'sunny', 3); return; } await g.cine.noche('sunny', ['No ponía eso. Ponía «desenchúfelo». Pero la edición es antigua y pienso pedir que la corrijan.', 'Se reía. Se reía todo el tiempo, con la cara en mi cuello, y a cada rato decía «perdón», y la lancha, fuera, contestaba golpeando el muelle.', 'Las bombillas se fueron apagando de una en una. Nadie las tocó. Fue como si contaran.'], ['Me desperté porque alguien cantaba. Eran las seis. Sunny estaba desmontando el despertador encima de la manta, con mi camisa puesta y un destornillador en la boca.', '—Es que hacía un ruido raro —dijo—. A lo mejor era yo.', 'Tenía grasa hasta en la nariz. Llevaba limpia nueve horas. Batió su récord.'], { sala: 'hpon', sitio: 'cama' }); hoy(g, 'sunny', 5); } },
      ],
    },
  ],
  // ================= LOS DEMÁS =================
  bell: [
    {
      id: 'b1', n: 'Un favor del capitán', c: 1, p: 1, pts: 5, si: (g) => g.cap() < 7, ini: `
        ^aMuchacho, ¿me haces un recado? ^nMi mujer está arriba, en la capilla. Fila tres. Los jueves le subo flores, pero hoy la rodilla dice que no. ^pLos ciento siete escalones. Uno los sube con el corazón y los baja con la rodilla.
        ? Claro. Démelas | si
        ? Hoy no puedo | no`,
      pasos: [
        { t: 'Subir las flores del capitán al cementerio', d: 'Junto a la capilla, ciento siete escalones', en: { zona: [-15, 57, 7] }, run: (g) => g.di('~', '~ «Margaret Bell. 1925–1971. Siempre llegaba a la hora.»\n~ Dejé las flores. La piedra estaba limpísima. Alguien le había sacado brillo a las letras con un cepillo de dientes.\n~ Las flores iban atadas con un nudo que no había visto nunca. Muy bonito. Tiré de un cabo y no se deshizo.') },
        { t: 'Decírselo al capitán', en: { npc: 'bell' }, run: async (g) => { await g.di('bell', `
              ^l¿Estaba bien?
              - Muy limpia.
              ^aEs que es muy suya. ^nLe gustaba que todo brillara. Yo le decía: «Maggie, que es una isla, que aquí se oxida hasta la sopa».
              ~ Sacó dos ciruelas del bolsillo y me dio la más grande.
              ^nDe mi árbol. ^aEl único de la isla. ^rHago un aguardiente que resucita a los muertos. No se lo digas a Odile.
              * st 12
              ^lEres un buen chico, Leo. Tu madre estaría contenta. ^nQué digo. Lo está.
              ~ Me fui con la ciruela en la mano. Era dulcísima. Pensé que en todas partes debería haber un hombre así.`); hoy(g, 'bell'); g.dinero(3); } },
      ],
    },
  ],
  gus: [
    {
      id: 'g1', n: 'El otro par', c: 3, p: 3, pts: 6, ini: `
        ~ Miró mis zapatos. Tardó. Había mucho que mirar.
        ^n¿Con eso vas por el barro?
        - No tengo otros.
        ^pHm. ^nTráeme un pescado que valga la pena. ^pUna trucha. O un lucio. De agua dulce. ^nQuiero ver si sabes esperar.
        ? Iré al estanque | si
        ? No soy tan paciente | no`,
      pasos: [
        { t: 'Pescar en el estanque algo que valga la pena', d: 'Trucha o lucio. Con el cebo pican antes', en: { npc: 'gus' }, cond: (g) => g.S.inv.trucha || g.S.inv.lucio, casi: '^nEso es de mar. ^pO no es nada. ^nEstanque. Arriba. El agua negra.', run: async (g) => { g.take(g.S.inv.trucha ? 'trucha' : 'lucio'); await g.di('gus', `
              ~ Lo cogió, lo miró y se lo guardó en el impermeable. Allí dentro tiene que haber de todo.
              ^pHas esperado.
              - Tres horas.
              ^nDanny no esperaba. ^lTiraba el sedal y a los cinco minutos ya estaba silbando. Los asustaba a todos.
              ~ Entró en la choza. Salió con unas botas de goma. No eran las suyas. Las suyas las llevaba puestas.
              ^nLas engraso los domingos. ^tNo sé para qué. La goma no se engrasa.
              ~ Me las puso en las manos sin mirarme.
              ^nUn número más que tú. Le ponía dos calcetines.
              ? No puedo aceptarlas | a
              ? Las cuidaré | b
              =a
              ^eNo son para aceptarlas. Son para el barro.
              * rel gus 1
              =b
              ^p…
              ^nPíntate las narices de barro. Que se usen.
              * rel gus 2
              ==
              * tool botas
              ~ Dentro había un calcetín. Gris, de lana. Uno. Lo dejé donde estaba y metí el pie al lado.`); hoy(g, 'gus', 4); } },
      ],
    },
    {
      id: 'g2', n: 'La barca de Harrow', c: 6, p: 14, pts: 6, si: (g) => g.S.done.includes('c5'), falta: 'Que pase el tiempo. Y alguna otra cosa.', ini: `
        ^nTengo una barca. ^pNo la saco desde aquella noche.
        ~ Era la primera vez que empezaba él.
        ^nEstá seca. Las maderas se abren si están secas. ^tComo todo. ^pTres tablas. Las pongo yo. ^nTú las sujetas.
        ? Las traigo | si
        ? Déjela seca | no`,
      pasos: [
        { t: 'Llevarle tres tablas a Gus', d: 'Las trae el mar. O Benny, por dos dólares', en: { npc: 'gus' }, cond: (g) => g.tiene({ tabla: 3 }), casi: '^nTres. ^pLa otra vez también eran tres.', run: async (g) => { g.take('tabla', 3); g.ui.cierra(); await g.ui.fade(true, '', 0.6); g.gasta(8, 'manos'); g.avanza(2); for (let i = 0; i < 4; i++) { g.sfx('golpe'); await g.cine.pausa(0.5); } await g.ui.fade(false, '', 0.6); await g.di('gus', `
              ~ Clavó sin prisa. Yo sujetaba. En dos horas dijo cuatro palabras, y dos eran «quieto».
              ~ La echamos al agua. Flotó.
              ^pHm.
              ~ Se subió. Se sentó en el sitio del que rema. Miró el sitio de delante, el del que no rema.
              ^t¿Vienes o qué?
              ~ Me senté en el sitio de Danny. No dijimos que lo era. Dimos una vuelta por la bahía. A mitad de camino el viejo empezó a silbar. Muy mal, entre dientes.
              ~ Los peces se asustaron todos.`); hoy(g, 'gus', 4); } },
      ],
    },
  ],
  nell: [
    {
      id: 'n1', n: 'La receta tiene un hueco', c: 2, p: 2, pts: 5, ini: `
        ^eMe faltan setas. ^nY no me digas que las compre. Benny las tiene en lata. ^e¡En lata! ¡Como si fueran un secreto!
        ^nCuatro. De las del Pico, que saben a algo. ^aY te enseño a no quemar el agua.
        ? Cuatro setas del Pico | si
        ? No distingo las buenas | no`,
      pasos: [
        { t: 'Llevarle cuatro setas a Nell', d: 'En los caminos del Pico y del abedular', en: { npc: 'nell' }, cond: (g) => g.tiene({ setas: 4 }), casi: (g) => `^nLlevas ${g.S.inv.setas || 0}. ^aMira debajo de los abedules. Y no cojas las que te miren.`, run: async (g) => { g.take('setas', 4); await g.di('nell', `
              ~ Las olió una por una. A la tercera cerró los ojos.
              ^lEstas las cogía mi Tom. Los miércoles, si no había mar. ^nSiempre traía una mala. La ponía encima de todas para que yo la viera y le riñera.
              - ¿Y le reñía?
              ^aTodos los miércoles.
              ~ Me dio un cuchillo, una tabla y una cebolla. Me puso las manos encima de las mías para enseñarme a cortar. Las tenía pequeñas y mandaban mucho.
              ^nAsí. Sin prisa. ^aLa cebolla te va a hacer llorar de todas maneras: que al menos sirva para algo.
              ~ Cuando acabamos lloraba yo, lloraba ella y lloraba la ventana.
              * give revuelto`); hoy(g, 'nell'); } },
      ],
    },
    {
      id: 'n2', n: 'El hacha de Tom', c: 4, p: 10, pts: 6, ini: `
        ^nSe me acaba la leña. ^pLa cortaba Tom. Luego la cortó Gus. Ahora Gus dice que le duele el hombro. ^eNo le duele nada. Es que no le gusta el hacha: es la de Tom y dice que lo mira.
        ? A mí no me mira nadie | si
        ? No he cortado leña en mi vida | no`,
      pasos: [
        { t: 'Llevarle a Nell cinco de leña', d: 'Ramas de abedul, para empezar. Se cogen con la mano', en: { npc: 'nell' }, cond: (g) => g.tiene({ lena: 5 }), casi: (g) => `^nEso no me calienta ni la cuchara. ^aLlevas ${g.S.inv.lena || 0}. Con cinco tiro hasta el jueves.`, run: async (g) => { g.take('lena', 5); await g.di('nell', `
              ^nEsto son palillos. ^aPero son cinco.
              ~ Fue al cuarto de las escobas y volvió con un hacha envuelta en un delantal.
              ^nToma. ^tCada octubre la saco, la limpio y la vuelvo a guardar. Pienso: por si vuelve y hace falta. ^nQué cosas. Doce años guardándole la herramienta a un muerto para que no tenga excusa.
              * tool hacha
              ~ En el mango, a fuego: «T. A.». La madera estaba hundida justo donde se pone la mano.
              ? Se la devolveré cuando quiera | a
              ? Le saludo de su parte | b
              =a
              ^nNo me la devuelvas. ^lTráeme leña.
              * rel nell 1
              =b
              ^r¡Dile que las setas, los miércoles!
              * rel nell 2
              ==`); hoy(g, 'nell', 4); } },
      ],
    },
  ],
  benny: [
    {
      id: 'y1', n: 'Luces en el Pico', c: 2, p: 2, pts: 5, ini: `
        ^pTú subes al Pico, ¿no?
        - A veces.
        ^p¿Y has visto las luces? ^sTres. Verdes. Los sábados. ^nNo digo que sean ellos. Digo que podrían ser ellos. ^pNecesito pruebas y tengo vértigo.
        ? ¿Qué clase de pruebas? | si
        ? Serán barcos, Benny | no`,
      pasos: [
        { t: 'Subir al Pico de noche y mirar', d: 'De noche, hasta los prismáticos', en: { zona: [-23, -45, 7] }, h: [19.6, 28], esp: 'De noche. Las luces no salen antes de las ocho.', run: (g) => g.di('~', '~ Desde arriba se veía el pueblo, el faro y el mar, que de noche no se ve: se sabe.\n~ Tres luces verdes. Se movían despacio, en fila. No eran barcos. Los barcos llevan una verde y una roja.\n~ Una se paró. Las otras dos la esperaron. Luego siguieron.\n~ Me pareció una familia volviendo a casa. No sé qué clase de familia.') },
        { t: 'Contárselo a Benny', en: { npc: 'benny' }, run: async (g) => { await g.di('benny', `
              - Tres. Verdes. En fila.
              ~ Se sentó en una caja de cereales.
              ^s¿Lo dices para que me calle?
              - No.
              ^l…Nunca me lo había confirmado nadie. ^tMi mujer decía «sí, Benny». ¿Sabes lo que es que te digan «sí, Benny» durante nueve años?
              ? Una se paró y las otras la esperaron | a
              ? No sé lo que era | b
              =a
              ^l¿La esperaron? ^tVaya. ^nPues entonces no son malos.
              * rel benny 2
              =b
              ^aEsa es la frase más honrada que se ha dicho en esta tienda.
              * rel benny 2
              ==
              ~ Se metió debajo del mostrador y salió con una cámara de las que escupen la foto.
              ^nToma. No la vendo. Te la cambio.
              - ¿Por qué?
              ^pPor una promesa. ^nTodavía no sé cuál. Ya te la diré.
              * tool camara
              ^aEn el expositor hay postales viejas de la isla. ^nPonte donde se puso el fotógrafo y dispara. ^pVas a ver que han movido cosas.`); hoy(g, 'benny'); } },
      ],
    },
    {
      id: 'y2', n: 'La promesa', c: 5, p: 12, pts: 6, ini: `
        ^nYa sé la promesa. ^pLa de la cámara.
        - Dime.
        ^nMi niña cumple doce. ^lLe quiero mandar la isla. Entera. Para que vea que no estoy loco, que es que el sitio es así. ^tYo salgo borroso en todas las fotos. Haz tú cuatro.
        ? Cuatro postales | si
        ? No soy fotógrafo | no`,
      pasos: [
        { t: 'Repetir cuatro postales de la isla', d: 'Buscar el sitio exacto desde donde se hizo cada postal vieja', en: { ya: 1 }, cond: (g) => g.S.post.length >= 4, libre: 1, run: () => {} },
        { t: 'Darle las fotos a Benny', en: { npc: 'benny' }, run: async (g) => { await g.di('benny', `
              ~ Las puso en fila encima del mostrador. Se quitó las gafas de sol. Tenía los ojos muy cansados y muy buenos.
              ^p¿Ves? Aquí falta un banco. ^nY aquí hay un gato que no estaba. ^lY aquí… ^sAquí salgo yo.
              ~ Era verdad. Al fondo, en la puerta de la tienda, un punto con delantal. Saludaba.
              - No sales borroso.
              ^t…No.
              ~ Las metió en un sobre grande. Escribió la dirección sin mirarla. En el remite puso «Papá» y luego, por si acaso, «Benny Cho, Isla Merrow, Tierra».
              ^aEstá cumplida. ^nQuédate la cámara. ^pY no le hagas fotos al autobús.`); hoy(g, 'benny', 4); g.give('hamburguesa', 2); } },
      ],
    },
  ],
  lasalle: [
    {
      id: 'z1', n: 'Las etiquetas', c: 2, p: 2, pts: 5, si: (g) => g.cap() < 6, ini: `
        ^p¿Cómo se llama esto?
        ~ Señalaba su bastón.
        - Bastón.
        ^nEso. ^aLo tengo en la punta de la lengua y se me va a la punta del… ^pde esto. ^nLas etiquetas se despegan. Clara las pone por la mañana y por la noche están todas en el suelo, como hojas. ^tHaría falta algo que pegue de verdad.
        ? Clavos no, por favor | si
        ? Las palabras vuelven solas | no`,
      pasos: [
        { t: 'Pedirle a Clara las etiquetas de Victor', en: { npc: 'clara' }, run: async (g) => { await g.di('clara', `
              - Tu padre quiere que las etiquetas no se caigan.
              ^s¿Te lo ha dicho él?
              ~ Abrió un cajón. Había cientos, escritas a máquina, con la e un poco enganchada.
              ^t«Lámpara.» «Ventana.» «Martes.» ^nHay una que no pego nunca. No sé si hacerlo.
              ~ Me la dio. Ponía: «Clara. Es tu hija».
              ? Pégatela | a
              ? No le hace falta | b
              =a
              ^r…Se la pondría aquí, ¿no? En la solapa. Como en los congresos.
              * rel clara 1
              =b
              ^t¿Tú crees?
              - Se le olvida el nombre. No se le olvida quién eres.
              * rel clara 2
              ==`); hoy(g, 'clara', 1); } },
        { t: 'Volver con Victor', d: 'Por la tarde suele estar en el despacho o en el sofá', en: { npc: 'lasalle' }, run: async (g) => { await g.di('lasalle', `
              ~ Pegamos las etiquetas con cola de carpintero. Las leía en voz alta, con mucho cuidado, como quien da la mano a gente importante.
              ^n«Lámpara.» Encantado. ^n«Pluma.» Ah, usted.
              ~ Se me cayó una al suelo. La recogió él.
              ^p«Clara. Es tu hija.»
              ~ La leyó despacio. Me dio la risa por dentro, de los nervios.
              ^r¡Pues claro que es mi hija! ^e¡Qué tontería de etiqueta! ¿Quién ha escrito esto?
              ~ La arrugó y la tiró a la papelera, indignado. Luego se quedó un momento pensando.
              ^p¿Cómo se llama esto?
              ~ Señalaba el bastón.`); hoy(g, 'lasalle', 4); } },
      ],
    },
  ],
  dorian: [
    {
      id: 'd1', n: 'Un hombre que descansa', c: 4, p: 3, pts: 5, si: (g) => g.S.done.includes('c3'), ini: `
        ^aSeñor Marsh. ¿Juega usted a algo que no sea la verdad?
        - Depende de la apuesta.
        ^nUna cabrilla. Piedra plana, agua quieta. ^pQuien haga más, pregunta. El otro contesta sin adornos. ^aMe han dicho que los domingos lo hacen aquí los niños. Yo no he sido niño. Fui sobrino.
        ? Hecho | si
        ? No apuesto con aseguradores | no`,
      pasos: [
        { t: 'Hacer cabrillas y ganar al señor Wells', d: 'Hay un sitio para tirar piedras en la playa y otro en el estanque', en: { ev: 'botes', k: ['bien', 'siete'] }, libre: 1, run: (g) => g.piensa('~ La piedra se alejó dando saltos, como quien se va de una fiesta. Dorian habría hecho uno más, y con guantes. Pero no estaba, y eso también es ganar.') },
        { t: 'Hacerle una pregunta a Dorian', en: { npc: 'dorian' }, run: async (g) => { await g.di('dorian', `
              ^aLe vi desde la ventana. Buen brazo. ^nPregunte.
              ? ¿Ha querido a alguien? | a
              ? ¿Qué lleva en la maleta? | b
              ? ¿Qué le interesa de ellas? | c
              =a
              ^p…Esperaba la de la maleta.
              ^nUna vez. Vendía sombreros. Le hice un seguro contra todo. ^tSe fue un martes. No estaba cubierto.
              ~ Tocó una nota en el aire, con un dedo.
              =b
              ^nPartituras. Dos camisas. Un informe de cuatrocientas páginas sobre cinco hombres que no conocí. ^pMe sé los nombres. No hace falta para cobrar. Me los sé.
              =c
              ^aLo mismo que a usted. Que son mucho más interesantes que nosotros. ^nPero yo voy a verlas, señor Marsh. ^pEs toda la técnica. Uno va, y se sienta, y escucha. ^aSi usted no va, la silla está libre. No es maldad. Es una silla.
              ==
              ^nAhora déjeme descansar. ^aHe dicho dos verdades hoy y tengo agujetas.`); hoy(g, 'dorian', 4); } },
      ],
    },
  ],
};
