// Clara, Iris, Sunny y los que no buscan nada de eso.
import { millas } from './millas.js';
import { hoy } from './vidas1.js';
const PI = Math.PI;
export const VIDAS2 = {
  // ================= CLARA =================
  clara: [
    {
      id: 'l1', n: 'El tomo nueve', c: 2, p: 1, pts: 5, ini: `
        ~ Clara me pasó un montón de libretas verdes para mirar detrás del estante.
        ^pNada. Sigue faltando la del setenta y cuatro. La nueve.
        - ¿Y en la cocina?
        ^nNell dice que allí no está. ^tCuando Ada y yo nos enfadábamos nos dejábamos recados en la libreta. Me gustaría saber si me contestó.
        ? Puedo preguntarle yo a Nell | si
        ? Entonces será mejor dejarlo | no`,
      pasos: [
        { t: 'Preguntarle a Nell por una libreta verde', d: 'En la cocina no se tira nada', en: { npc: 'nell' }, run: async (g) => { await g.di('nell', `
          - Nell, vengo por la libreta de Clara.
          ^e¿Te ha mandado ella?
          - Me he ofrecido yo.
          ~ Sacó la cuña que sujetaba la puerta del horno. Debajo del trapo asomaban unas tapas verdes.
          ^nMe la dejó tu madre por la tarde, para que se la diera a la niña en el desayuno.
          - ¿Y qué pasó?
          ^kQue por la mañana ya se sabía lo de tu madre, hijo. ^nTen. Y arrímame esa silla, que se abre el horno.
          * give libreta`); hoy(g, 'nell', 1); } },
        { t: 'Darle a Clara el tomo nueve', en: { npc: 'clara' }, run: async (g) => { await g.di('clara', `
          ^s¿Y esa quemadura?
          - La tenía Nell debajo del horno.
          ~ Clara se limpió los dedos en la falda antes de cogerla.
          * take libreta
          ^pDieciocho de octubre. A ver… ^nAquí. Esto lo puse yo.
          ~ Debajo de «Grifo de la 112», en letra muy pequeña, ponía «¿Puedo ir a dormir contigo aunque estemos enfadadas?».
          ~ En el margen, con la letra de mi madre, «Claro que puedes, boba. Si estoy en medio me empujas. A.».
          ^tEsa noche me quedé en el hotel. ^pHasta las dos o así estuve pensando si bajar.
          ~ Le dio con la uña a una miga de pan que se había quedado pegada en la última palabra.
          ^l¿A que parece que se está riendo?
          - Sí.
          ^p¿Podríamos leerlo en voz alta?
          ~ La primera vez lo leí sin más. La segunda alargué un poco la o de «boba» y Clara me apretó el brazo.
          * rel clara 1`); hoy(g, 'clara'); } },
      ],
    },
    {
      id: 'l2', n: 'Dos averías y un huésped', c: 3, p: 8, pts: 6, ini: `
        ^pLeo, ¿y si mañana cambiamos la 306 por la 112?
        - ¿Qué le pasa a la mía?
        ^iNada. Es la única que me atrevo a enseñarle al de la guía. ^pViene mañana. El año pasado nos puso «Cerrado por reformas».
        - ¿Qué hay que arreglar?
        ^s¿Hay tiempo? ^nTengo tres cosas urgentes. Lo demás puedo disimularlo.
        ? Vamos a ver la lista | si
        ? Hoy no puedo, Clara | no`,
      pasos: [
        { t: 'Arreglar tres averías del hotel', n: 3, d: 'En el vestíbulo y en los cuartos. Cada día hay un par', en: { ev: 'averia' }, libre: 1, run: (g) => g.piensa('~ Al terminar la tercera reparación fui a lavarme a la cocina. Nell me dio un estropajo y me sujetó las mangas.') },
        { t: 'Ver a Clara cuando acabe el día', d: 'A partir de las diez de la noche, en el vestíbulo', en: { npc: 'clara' }, h: [21.4, 24], esp: 'Clara no para hasta las diez de la noche.', libre: 1, sitio: { clara: 'hotel:mesa1' }, run: (g) => { const s = g.int.S.hotel, p = g.int.punto('hotel', 'escalera'), x = p.x - s.cx, z = p.z - s.cz; void x; void z; return g.conversa(async () => { await g.di('clara', `
          ~ Clara se había descalzado en la escalera. Apartó los zapatos para que me sentara.
          ^pHa pedido que le enseñara la habitación más barata.
          - ¿Y bien?
          ^nHa tirado de la cadena dos veces. ^aYo también lo habría hecho.
          ~ Me pasó un plato con dos trozos de tarta y un tenedor.
          ^nLuego ha sacado una ficha. He tenido que leerlo del revés.
          - ¿Qué ponía?
          ^l«Hotel Lasalle. Abierto todo el año.»
          ~ Me quedé con el tenedor en la boca.
          ^iYa ves. ^kEn febrero me iba a la cabina a llamar aquí por si se había estropeado el teléfono. Todos los días.
          * st 18
          ? Menos mal que seguiste abriendo | a
          ? Este febrero te llamo yo | b
          =a
          ^oPor mí habría cerrado. Nell se empeñó en que aguantáramos hasta Semana Santa.
          ^pOye, cuando salga la guía, si la ves en algún quiosco…
          - Te mando un ejemplar.
          ^lDos. Uno para Nell.
          * rel clara 2
          =b
          ^aBueno. ^pSi llamas a la hora de comer, deja que suene. Desde la cocina tardo un poco.
          * rel clara 1
          ==`); hoy(g, 'clara'); }, 'clara'); } },
      ],
    },
    {
      id: 'l3', n: 'La cama de la 307', c: 5, p: 17, pts: 7, si: (g) => g.S.flags.libre, falta: 'Volver a hablar con Clara más adelante.', ini: `
        ~ Clara llevaba un juego de sábanas debajo del brazo.
        ^nVoy a la 307. ^iEs la primera vez en doce años que voy a entrar por la puerta con las sábanas.
        - ¿Quieres que te abra?
        ^gPara algo te dejé la llave. ^nAnda, ven a ayudarme, que llevo media hora aquí abajo.
        ? Vamos, dame eso | si
        ? Ahora no puedo subir | no`,
      pasos: [
        { t: 'Hacer la cama de la 307 con Clara', d: 'Arriba, cuando ella acabe. Por la tarde o por la noche', en: { it: 'cama307' }, h: [15, 24], esp: 'Clara sube por la tarde, a partir de las tres.', libre: 1, run: (g) => { const s = g.int.S.h307, p = g.int.punto('h307', 'cama'), x = p.x - s.cx, z = p.z - s.cz; return g.cine.cita({ sala: 'h307', leo: { x: x, z: z + 0.1, yaw: p.yaw, pose: { bow: 0.12 } }, con: { clara: { x: x + 0.95, z: z + 0.75, yaw: p.yaw - 0.5, look: [0, 0.25] } }, cam: [[0.4, 1.8, 2.3], [x + 0.2, 0.9, z - 0.4], 0.012], fin: { sala: 'h307', x: 0, z: 1.2 } }, async () => { await g.di('clara', `
          ^nTira un poco de tu lado. ^pEspera. ¿Dónde has aprendido a hacer eso?
          - ¿Está mal?
          ^nEstá muy bien. A ver, deshaz esa esquina.
          ~ Volví a levantar el pico de la sábana. Clara se sentó en el suelo para ver cómo lo metía debajo del colchón.
          ^sHasta lo de sujetarla con la barbilla. ^kEso lo hacía Ada.
          - Me mandó un dibujo. Le salían tres manos y me tuvo que mandar otro.
          ^aA mí me lo enseñó en esta cama. ^pDebía de tener diez años.
          ~ Seguí remetiendo la sábana hasta que me di cuenta de que llevaba un buen rato en el mismo sitio.
          ^t¿Todavía te pasa?
          - A veces.
          ^pEs que empiezo a contarte algo de cuando era pequeña y enseguida te pones a hacer otra cosa.
          ~ Me senté a su lado. Desde allí se veía lo mal que había quedado su esquina.
          ? Cuéntame lo de la cama | a
          ? A ti no te enseñó muy bien | b
          =a
          ^gPues al principio yo me quedaba dentro y ella hacía la cama conmigo dentro. ^aLuego llamaba a Nell para que viniera a ver qué bulto más raro.
          * rel clara 3
          =b
          ^s¿El qué…? ^r¡Ah! Es que tú has tirado mucho de tu lado.
          - Ya.
          ^gQue sí, hombre. Anda, levanta, que vas a ver.
          * rel clara 3
          ==
          ~ Al bajar, Clara me dijo que ya se podía alquilar la 307. Le pregunté si quería que me cambiara yo y me dijo que de momento no.`); hoy(g, 'clara', 4); }); } },
      ],
    },
    {
      id: 'l4', n: 'Que toque la orquesta', c: 7, p: 26, pts: 7, si: (g) => g.S.flags.libre && g.S.done.includes('c6'), falta: 'Volver a hablar con Clara más adelante.', ini: `
        ~ Clara había arrimado un tocadiscos al enchufe del vestíbulo.
        ^p¿Se oye bien desde el sofá?
        - Se oye un zumbido.
        ^nEs que me falta el disco. ^tMi padre me preguntaba todas las noches cuándo iba a tocar la orquesta. Y yo, que mañana.
        ^pHay una grabación del sesenta y uno en su biblioteca. Orquesta Lasalle. ^i¿Entras tú a buscarla? Yo he llegado hasta la puerta.
        ? Sí, voy yo | si
        ? Podemos dejarlo para otro día | no`,
      pasos: [
        { t: 'Buscar el disco en la biblioteca de Victor', en: { it: 'librosvictor' }, run: async (g) => { await g.di('~', '~ Saqué unos cuantos libros de la balda de abajo y encontré el disco apoyado contra la pared. *Fuera de temporada*. Orquesta Lasalle, 1961.\n~ En la foto de la funda, Victor dirigía a once músicos en la escalinata del hotel. Me costó reconocerlo de espaldas. Llevaba muchísimo pelo.'); await g.juegos.disco('d1'); } },
        { t: 'Que toque la orquesta', d: 'Esta noche, en el vestíbulo, a partir de las diez', en: { sala: 'hotel', hora: [21.6, 25] }, h: [21.6, 25], esp: 'Por la noche, a partir de las diez, en el vestíbulo.', libre: 1, sitio: { clara: 'hotel:centro', nell: [null], dorian: [null], lasalle: [null] }, run: (g) => { const s = g.int.S.hotel, p = g.int.punto('hotel', 'centro'), x = p.x - s.cx, z = p.z - s.cz, B = { arms: [-1.15, 0.35, -0.5, 0, -0.95, -0.2, -0.9, 0, 0.3, 0.3] }; g.S.suena = 'd1'; return g.cine.cita({ sala: 'hotel', leo: { x: x - 0.3, z, yaw: PI / 2, pose: { ...B, look: [0, 0.12] } }, con: { clara: { x: x + 0.3, z, yaw: -PI / 2, pose: { ...B, look: [0, -0.05] } } }, cam: [[x - 2.4, 1.75, z + 3.3], [x, 1.2, z], 0.03], mus: 'day', fin: { sala: 'hotel', x, z: z + 0.6 } }, async (A) => { let v = 0; g.pposa = () => { v = g.time * 0.35; const a = A.clara, r = 0.3, cx = s.cx + x, cz = s.cz + z; a.x = cx + Math.sin(v) * r; a.z = cz + Math.cos(v) * r; a.yaw = v + PI; g.player.pos.x = cx - Math.sin(v) * r; g.player.pos.z = cz - Math.cos(v) * r; g.player.yaw = g.player.p.yaw = v; return { ...B, look: [0, 0.12] }; }; await g.di('clara', `
          ~ Al principio sólo se oía a la gente hablar. Alguien pidió dos cafés muy cerca del micrófono. Luego entraron los violines.
          ^sMe he equivocado de cara. La que le gustaba a papá era la otra.
          - Deja ésta un rato.
          ~ Le ofrecí la mano. Llevaba el vestido verde de la señora del retrato y se había cogido el bajo con alfileres.
          ^nCuidado al dar la vuelta, que te pinchas.
          - No sé dar la vuelta.
          * lamina baile
          ^aPues vamos hasta el ascensor y allí cambiamos.
          ~ Olía a naftalina y a jabón. Iba contando los pasos en voz baja y se perdía siempre en el mismo.
          * lamina
          ~ A medio camino me apretó el brazo.
          ^lLeo, en el sofá. Está papá.
          * susto
          ~ Di un paso atrás y le pisé un pie.
          - ^xPerdona.
          ~ En el sofá había un hombre con las manos apoyadas en un bastón. Cerré los ojos. Al abrirlos seguía allí.
          - Clara, dime cómo va vestido.
          ^pCon la chaqueta gris. La tiene mal abrochada.
          ~ Le conté los botones desde arriba. Le sobraba uno abajo.
          - ^mYo también lo veo.
          ~ Clara me cogió por la cintura. Hasta entonces llevaba yo el paso.
          - ¿Paramos?
          ^nNo. ^lNos está marcando el paso con el bastón. Mira.
          ~ Vi la punta de goma en la alfombra. La levantaba muy poco. Cuando acabó la pieza se oyeron aplausos en el disco y Clara se volvió a saludarlo.
          ^iYa se ha ido.
          ~ Seguía con la mano en alto. Se la cogí.
          ~ Fui hasta el sofá. En la alfombra quedaban cuatro redondeles del bastón.
          - ¿Tú lo habías visto antes?
          ^tNo. Le había oído andar.
          - Yo también.
          ^s¿Y por qué no me lo dijiste?
          - Porque me daba miedo que me preguntaras por dónde.
          ~ Aparté la mesita para que se viera bien el sofá desde la pista.
          - ¿Le doy la vuelta al disco?
          ^gEspera. ^y¿Te importa que bailemos ésta otra vez?`); hoy(g, 'clara', 4); }); } },
      ],
    },
    {
      id: 'l5', n: 'La palabra', c: 7, p: 34, pts: 8, si: (g) => g.S.flags.libre && g.S.flags.emitido, falta: 'Todavía queda una noche por pasar.', ini: `
        ^p¿A ti te apetecería que nos viéramos un rato fuera de aquí?
        - Sí. ¿Cuándo?
        ~ Tenía el lápiz preparado para apuntarlo.
        ^vEsta noche. Salgo a las once. ^nPodías ir tú delante a la cabaña, con tu llave. ^cSi veo luz desde el camino ya sé que estás.
        ? Te dejo encendida la de la cocina | si
        ? Mejor otra noche, Clara | no`,
      pasos: [
        { t: 'Esperar a Clara en la cabaña', d: 'A partir de las once de la noche', en: { sala: 'cabana', hora: [22.6, 27] }, h: [22.6, 27], esp: 'A partir de las once de la noche, en la cabaña.', libre: 1, sitio: { clara: 'cabana:centro' }, run: async (g) => { const v = await g.conversa(() => g.di('clara', `
          ~ Entró sin llamar y se quedó con el abrigo puesto, mirando la mesa.
          ^p¿De dónde has sacado ese mantel?
          - Del cajón de abajo.
          ^lLo hice yo en el colegio. ^aLas flores tenían que quedar en las esquinas.
          ~ Había tres juntas en una punta. Pasó el dedo por el bordado.
          ~ Yo había puesto dos tazas. Empecé a moverlas para que se vieran las flores.
          ^pLeo, ¿qué te pasa?
          - Quería preguntarte una cosa.
          ^nDime.
          - La noche del baile, si te hubiera besado${g.S.flags.cl_beso ? ' otra vez' : ''}, ¿te habría molestado?
          ^y¿Al acabar la pieza?
          - Sí.
          ^kEstaba tan segura de que ibas a hacerlo que cerré los ojos.
          - No me di cuenta.
          ^hYa. Cuando los abrí estabas de espaldas, leyendo la funda del disco.
          ~ Esta vez se quedó mirándome.
          ? Besarla | si
          ? ¿Nos sentamos un rato junto al fuego? | no`), 'clara'); if (v !== 'si') { await g.conversa(() => g.di('clara', '^gSí, vamos. ^nTrae la manta del sofá, que por abajo entra mucho frío.\n~ Hablamos hasta que sólo quedaron las brasas. Clara se durmió con los pies en mi regazo. Tenía un agujero en la media, justo en el talón.'), 'clara'); hoy(g, 'clara', 4); return; } await g.cine.noche('clara', ['Le di un beso. Al separarnos se me quedó un botón del abrigo de Clara enganchado en el jersey.', '«Espera, que te voy a hacer un siete.» Me sujetó la lana con dos dedos hasta que pudo sacarlo. Luego me besó ella.', 'En la puerta del dormitorio me preguntó si estaba seguro. Le dije que sí. «Yo también», dijo, antes de que me diera tiempo a preguntárselo.', 'Volví a la cocina a apagar la luz. Clara había puesto las dos tazas juntas, al otro extremo de la mesa.'], ['De madrugada sonó un teléfono. Un timbrazo nada más. En la cabaña no hay teléfono.', '—Es Ada —murmuró Clara—. Me hacía llamar así cuando llegaba a algún sitio. Una vez y cuelgas. Ya sé que estás bien.', 'Por la mañana me despertó el ruido del lápiz al caerse. Clara estaba consultando la libreta, apoyada en mi hombro. «Hoy abre Nell», me dijo. Y volvió a taparnos.'], { sala: 'cabana', sitio: 'centro' }); hoy(g, 'clara', 5); } },
      ],
    },
  ],
  // ================= IRIS =================
  iris: [
    {
      id: 'i1', n: 'La dama que saltó', c: 2, p: 1, pts: 5, ini: `
        ~ La doctora me vio mirando el tapón de corcho que acababa de mover.
        ^nEs la dama negra. ^pLa de verdad se me cayó al mar desde el paseo.
        - En cuanto baje la marea se verá.
        ^iNo creo. ^nEstaba bastante enfadada cuando la tiré.
        ? Voy a ver si la encuentro | si
        ? Yo dejaría el tapón | no`,
      pasos: [
        { t: 'Buscar la reina negra en la orilla', d: 'Mirar entre las algas de la playa de la Feria', en: { zona: [-118, 90, 9] }, libre: 1, run: async (g) => { g.hace('coge', 0.8); await g.piensa('~ Vi un trozo de fieltro verde entre las algas. Al tirar de él salió la reina negra, enterrada de cabeza en la arena. Le faltaba la corona.\n* give reina'); } },
        { t: 'Devolverle la reina a la doctora', en: { npc: 'iris' }, run: async (g) => { await g.di('iris', `
          ~ La doctora se quitó un guante para pasarle el pulgar por la parte rota.
          * take reina
          ^pSe puede lijar. ^n¿Había mucha gente en la playa?
          - Me ha ayudado un señor.
          ^s¿Le ha dicho de quién era?
          - No.
          ^gGracias.
          ~ Quitó el tapón y puso la reina en su sitio. Ya iba a girar el tablero cuando se paró.
          ^sUn momento. Si doy jaque aquí… ^pSí. Mate en cuatro. ^nLlevo tres meses con esta partida.
          ? Enhorabuena | a
          ? ¿Estaba usted jugando con blancas? | b
          =a
          ^aGracias. ^p¿Quiere que le enseñe cómo? Acerque la silla.
          * rel iris 1
          =b
          ^r¡Sí!
          ~ Se le escapó una carcajada. En la sala de espera alguien preguntó si podía pasar ya.
          ^a¡Enseguida! ^pAntes de irse, señor Marsh, apúnteme la jugada, que luego no la veo.
          * rel iris 2
          ==`); hoy(g, 'iris'); } },
      ],
    },
    {
      id: 'i2', n: 'Autopsia de una gaviota', c: 3, p: 8, pts: 6, ini: `
        ^p¿Le impresiona la sangre, señor Marsh?
        - ¿Se ha hecho daño?
        ^nNo. He encontrado muerta a la gaviota que venía a mi ventana. ^tEsta mañana ha comido aquí. ^nQuiero examinarla y la lámpara no se tiene en pie.
        ? Se la sujeto yo | si
        ? Me mareo con la sangre | no`,
      pasos: [
        { t: 'Sujetar la lámpara en la clínica', d: 'Por la noche, a partir de las ocho', en: { npc: 'iris' }, h: [19.6, 24], esp: 'Por la noche, a partir de las ocho.', sitio: { iris: 'clinica:camaras' }, run: async (g) => { await g.di('iris', `
          ^nUn poco más abajo. Ahí.
          ~ Le había extendido un ala sobre un paño. Bajo las plumas se veía un bulto del tamaño de una aceituna.
          - ¿Ha sido eso?
          ^nUna fractura antigua. ^pMire qué mal soldó.
          - Volaba bien.
          ^lYa lo creo. Me quitaba el pan de los dedos sin llegar a posarse.
          ~ Cubrió la gaviota con la otra mitad del paño. Seguí sujetando la lámpara.
          - Entonces, ¿de qué ha muerto?
          ^tNo lo sé. ^nPuede apagar ya.
          ~ Mientras buscaba a tientas el interruptor la oí decir que, cuando ella llegó a la isla, la gaviota ya venía.
          ? ¿Cómo sabía que era siempre la misma? | a
          ? Puedo ayudarla a enterrarla | b
          =a
          ^nPor la anilla. ^iUn invierno faltó once días. Llegué a llamar a la lonja para preguntar si la habían visto.
          * rel iris 3
          =b
          ^kGracias. Odile va a venir a buscarla. ^pSi no tiene prisa, quédese hasta que llegue.
          * rel iris 2
          ==
          ~ Abrió un cuaderno por una página llena de fechas. Junto a la de aquel día escribió a lápiz «Causa desconocida».`); hoy(g, 'iris'); } },
      ],
    },
    {
      id: 'i3', n: 'La carta al Colegio de Médicos', c: 4, p: 17, pts: 7, ini: `
        ~ Había un sobre con sello entre las dos filas de peones. Iba dirigido al Colegio de Médicos.
        ^nAquí explico lo que hice con la hora de la muerte de Lena. ^pEn cuanto reciban esto tendré que dejar la consulta.
        - ¿Se lo han dicho ellos?
        ^tNo. ^nHe ido dos veces a Correos. Las dos he vuelto con la carta. ^i¿Podría echarla usted?
        ? Sí, démela | si
        ? Creo que debería ir usted | no`,
      pasos: [
        { t: 'Decidir qué hacer con la carta de Iris', d: 'Ir al buzón de Ada, camino de la cabaña', en: { it: 'correo' }, run: async (g) => { await g.di('~', `
          ~ Levanté la tapa del buzón de mi madre. Había una telaraña de lado a lado de la ranura.
          ? Echar la carta | echar
          ? Guardármela en el bolsillo | guardar
          ? Abrir el sobre y leerla | leer
          =echar
          ~ El sobre dio en el fondo. Metí los dedos por la ranura y apenas llegué a rozarlo.
          ~ Hacía doce años que nadie recogía el correo de allí. La telaraña la había visto antes de soltar la carta.
          * flag icarta echar
          =guardar
          ~ Volví a guardármela con la ciento siete. Al abrocharme el abrigo doblé sin querer una esquina del sobre de la doctora.
          * flag icarta guardar
          =leer
          ~ Despegué la solapa con la uña. Había dos horas subrayadas. Al pie de la hoja, una pregunta. «¿A quién debo dirigirme para que se rectifique el certificado?»
          ~ Humedecí la goma con la lengua y apreté un rato.
          * flag icarta leer
          ==`); } },
        { t: 'Volver a la clínica', en: { npc: 'iris' }, run: async (g) => { const k = g.S.flags.icarta; await g.di('iris', { echar: `
          ^p¿A qué hora recogen el correo?
          - Donde la he echado, nunca. Es el buzón de mi madre.
          ^s¿Y por qué ha hecho eso?
          - No sé. En cuanto la solté intenté sacarla.
          ^t¿Y no pudo?
          - No.
          ~ Se quedó mirando el cajón de la mesa.
          ^nTengo unas pinzas largas. ^p¿Vendría conmigo?
          * rel iris 3`, guardar: `
                ^p¿La ha echado?
                - No. Si le quitan la consulta, el médico más cercano está a noventa kilómetros.
                ^eEso ya lo sé. Deme la carta.
                ~ Alisé la esquina doblada y se la tendí.
                - Perdone. Me pidió usted un favor.
                ^tY ahora le voy a pedir otro. ^nGuárdemela hasta mañana. En casa tengo la estufa encendida y sé lo que voy a hacer en cuanto llegue.
                * rel iris 3`, leer: `
                ~ Le devolví la carta. Pasó un dedo por la solapa.
                ^p¿La ha leído?
                - Sí. Lo siento.
                ^eLe pedí que la echara.
                - Se la he traído por lo de las dos horas.
                ^nLas tres menos veinte y las tres menos cinco. ^kMurió entre esas dos horas. Yo lo supe a las seis y cuarto.
                - Eso último no lo pone.
                ~ Volvió a leerla.
                ^sEs verdad. ^pSiéntese, por favor. Voy a escribirla otra vez.
                * rel iris 3` }[k]); await g.di('iris', '~ Aquella noche, al despedirnos, me dio la mano sin guante. Tenía una pequeña mancha de tinta en la yema del índice.'); hoy(g, 'iris', 4); } },
      ],
    },
    {
      id: 'i4', n: 'El estanque sin fondo', c: 5, p: 26, pts: 7, ini: `
        ^p¿Ha ido alguna vez al estanque?
        - Hasta el cartel de «Sin fondo».
        ^nAyer llevé un plomo y cien metros de hilo. ^iHabía gente pescando y me dio un poco de apuro.
        - Ya.
        ^p¿Le importaría venir conmigo y anotar las medidas?
        ? Esta tarde estoy libre | si
        ? A mí me gusta pensar que no tiene fondo | no`,
      pasos: [
        { t: 'Medir el estanque con Iris', d: 'En el pantalán del estanque, al caer la tarde', en: { zona: [66, -2, 6] }, libre: 1, h: [15.6, 20.6], esp: 'Al caer la tarde, a partir de las cuatro.', sitio: { iris: [66.4, -5.6, PI] }, run: (g) => g.cine.cita({ hora: 18.2, leo: { x: 65.55, z: -6.6, yaw: PI, sit: 0, pose: { crouch: 0.35, look: [-0.2, 0.3] } }, con: { iris: { x: 66.55, z: -6.7, yaw: PI, look: [0.1, 0.35], pose: { crouch: 0.35, look: [0.1, 0.35] } } }, cam: [[62.4, 2.2, -10.6], [66.1, 0.7, -6.2], 0.02], mus: 'dusk', fin: { x: 66, z: -2 } }, async () => { await g.di('iris', `
          ~ En el pantalán sólo estábamos ella y yo. Me dio el cuaderno abierto por la primera página y se quitó los guantes.
          ^nHay una marca roja cada cinco metros. Avíseme cuando pase la tercera.
          ~ El hilo mojado se le pegaba a los dedos. Vi pasar la marca.
          - Ya.
          ^pDieciséis… ^nAhora va más despacio.
          ~ Se inclinó tanto que le tendí el brazo. Se agarró a mi muñeca justo cuando se aflojó el hilo.
          ^nDiecinueve metros y cuarenta centímetros.
          ~ Me soltó. Hizo subir el plomo un poco y volvió a dejarlo caer.
          ^tEn mi pueblo había uno igual. Me pasaba horas asomada, pensando a qué país se saldría por el otro lado.
          - Podemos medir en otro sitio.
          ^hNo, gracias. ^pA ver qué ha puesto.
          ? Escribir «Sin fondo» | a
          ? Anotar «19,40 m» | b
          =a
          ~ Se lo enseñé. Le dio la risa y tuvo que agarrar el carrete con las dos manos.
          ^hNo se lo enseñe a los de la lonja, que a mí me conocen.
          * flag fondo sin
          * rel iris 3
          =b
          ^pFalta la fecha. ^nY ponga su nombre al lado del mío.
          ~ Había escrito «Iris Volkov y» en la primera línea. La letra estaba seca.
          * flag fondo diecinueve
          * rel iris 3
          ==
          * lamina iris
          ~ Le costaba doblar los dedos. Le cogí las manos entre las mías para calentárselas.
          ^cCiento diez.
          - ¿Yo?
          ^gSí. ^vPerdone. A veces lo hago sin darme cuenta.`); hoy(g, 'iris', 4); }) },
      ],
    },
    {
      id: 'i5', n: 'Tablas', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^nEsta noche termino a las nueve. Si le apetece jugar, tengo el tablero puesto.
        ~ Sacó del bolsillo de la bata un resguardo de Correos.
        ^nAl Colegio de Médicos. Certificada. He escrito otra, de mi puño y letra.
        - ¿Ha ido usted sola?
        ^iHasta la puerta. Luego he tenido que pedirle a la chica que saliera.
        - ¿Para qué?
        ^tPara que me cogiera el sobre. Si llego a entrar con él en la mano me vuelvo a casa.
        ~ En el resguardo había un sello violeta. Iris lo alisó sobre mi rodilla.
        ^nMe ha preguntado si quería acuse de recibo.
        - ¿Y qué le ha dicho?
        ^fQue sí. Quiero saber cuándo la lean.
        - Le advierto que juego bastante mal.
        ^aEntonces acabaremos pronto. ^v¿Se quedaría un rato después?
        ? A las nueve estoy aquí | si
        ? Esta noche no me puedo quedar | no`,
      pasos: [
        { t: 'Jugar la partida con Iris', d: 'En la clínica, a partir de las nueve de la noche', en: { sala: 'clinica' }, libre: 1, h: [20.6, 26], esp: 'A las nueve de la noche, en la clínica.', sitio: { iris: 'clinica:mesa' }, run: async (g) => { const v = await g.conversa(() => g.di('iris', `
          ~ Al cabo de hora y media me quedaba un peón. Iris tenía la mano sobre la reina negra. Vi que podía darme mate en dos jugadas.
          ^pLe ofrezco tablas.
          - Mueva usted la reina y acabamos.
          ^nYa sé que puedo acabar.
          ~ Retiró la mano.
          ^iEn cuanto le he comido la torre ha cogido usted el abrigo.
          - Se estaba cayendo del respaldo.
          ~ Vino a recogerlo. Al abrir la puerta para colgarlo en el pasillo, vi que había puesto la mesa para dos en el cuarto de al lado.
          - Iris, pensaba quedarme.
          ^gAh, bien. ^yEs que había comprado pescado y se me ha ocurrido ahora que a lo mejor no le gusta.
          ~ Seguía a mi lado, con el abrigo en los brazos.
          ? Besarla | si
          ? Darle la mano y aceptar las tablas | no`), 'iris'); if (v !== 'si') { await g.conversa(() => g.di('iris', '^aTablas.\n~ Colgó el abrigo y me estrechó la mano. Al pasar al comedor me preguntó si los jueves tenía algún compromiso fijo.\n^cEs el día que cierro antes.'), 'iris'); hoy(g, 'iris', 3); return; } await g.cine.noche('iris', ['Dejó el abrigo en el respaldo y se inclinó a besarme. Al levantarme yo, le di al tablero. Oí caer una pieza y los dos nos agachamos a buscarla.', '«Deja, que ya la encontraré mañana.» Me quedé mirándola. Todavía tenía una mano debajo del armario.', '«¿Qué pasa?» Le dije que era la primera vez que me hablaba de tú. Se sentó en la alfombra, junto a mí. «¿Y tú cuándo vas a empezar?»', 'Le pregunté qué había hecho de cena. Me salió «qué has hecho» a la primera. Cenamos tarde.'], ['Por la noche me desperté con dos dedos suyos en la muñeca. A la luz que entraba del pasillo le vi mover los labios. Estaba contando.', 'Por la mañana se recogió el pelo delante del espejo del dormitorio. Se puso la bata y salió sin los guantes. En la puerta se volvió.', '—Señor Marsh… —Empezó a reírse—. Perdona. Leo. ¿Sabes que en ruso te llamarías Lev? —Probó a decirlo un par de veces antes de salir a la consulta.'], { sala: 'clinica', sitio: 'visita' }); hoy(g, 'iris', 5); } },
      ],
    },
  ],
  // ================= SUNNY =================
  sunny: [
    {
      id: 's1', n: 'Dos ruedas y un timbre', c: 4, p: 1, pts: 5, ini: `
        ^s¡Leo! ¡Para, para! ^aA ti te lo digo, hombre, ¿no ves que el motor está apagado?
        ~ Me puso el extremo de una cinta métrica en la cadera.
        - ¿Qué haces?
        ^nEstoy montando una bici. El dueño mide más o menos lo que tú. ^s¡Oye! Si ves trozos de chatarra por ahí, ¿me los traes?
        ? ¿Cuántos te hacen falta? | si
        ? Hoy voy con prisa | no`,
      pasos: [
        { t: 'Llevarle a Sunny cuatro trozos de chatarra', d: 'En el barrio, junto a los caminos del norte, en la playa', en: { npc: 'sunny' }, cond: (g) => g.tiene({ chatarra: 4 }), casi: (g) => `^p¡A ver qué llevas! ^nTrozos de chatarra, ${g.S.inv.chatarra || 0}. ^a¡Con cuatro me apaño!`, run: async (g) => { g.take('chatarra', 4); g.ui.cierra(); await g.ui.fade(true, '', 0.6); g.avanza(1.5); for (let i = 0; i < 4; i++) { g.sfx('clac'); await g.cine.pausa(0.4); } await g.ui.fade(false, '', 0.6); await g.di('sunny', `
          ~ Sacó una bici verde con un timbre de hotel en el manillar.
          ^a¡Sube! ¿Llegas al suelo?
          - Con las puntas.
          ^n¡Uy, no! Para esa cuesta, el pie entero. ^pBaja un segundo.
          ~ Aflojó la tuerca del sillín.
          - Al dueño le va a quedar baja.
          ^s¿Pero todavía no sabes para quién es?
          - Sunny, yo no puedo pagártela.
          ^c¡Pero si es un regalo! Es que te veo subir la cuesta y cada día paras a descansar un poco antes.
          * tool bici
          ? Hacía años que no me hacían un regalo así | a
          ? ¿Y cómo se llama? | b
          =a
          ^l¿Sí? ^vPues espera, que te he hecho una cesta para la compra y me daba corte ponértela.
          * rel sunny 2
          =b
          ^r¡Persiste! ^aA ver si te acuerdas de dónde lo he sacado.
          - Página once.
          ^l¡Eso es!
          * rel sunny 2
          ==`); hoy(g, 'sunny'); } },
      ],
    },
    {
      id: 's2', n: 'Baptiste e hijas', c: 5, p: 8, pts: 6, ini: `
        ^pOye, tú te acuerdas de la voz de tu madre, ¿verdad?
        - Si leo una carta suya, sí.
        ^kEs que mi hermana June me ha escrito. Dice que ya no se acuerda de la de papá. ^n¡Y yo tengo un disco que grabamos los tres en el taller! Del verano del setenta y cuatro.
        - Pues mándaselo.
        ^iYa le he dicho que se lo mando. ^pLo malo es que cuando murió papá lo escondí y ahora sólo me acuerdo del olor a paja. ¡Ah, y de la astilla que me clavé aquí!
        ? Voy a mirar en el granero | si
        ? Déjame que lo piense | no`,
      pasos: [
        { t: 'Buscar el disco donde huele a paja', d: 'Hay un granero en los campos de los Harrow', en: { it: 'granero' }, run: async (g) => { await g.di('~', '~ Por un hueco entre dos vigas asomaba la punta de una toalla azul. Tiré de ella y se me vino encima una lata de aceite de motor.\n~ Dentro, envuelto en la toalla, había un disco. A lápiz, en el centro, ponía «Nueve millas. Joseph Okafor y sus hijas».\n~ Al ir a tapar la lata vi que me había hecho sangre en el pulgar.\n* give cuentakm\n~ Debajo de la toalla había un cuentakilómetros de latón. Marcaba nueve.'); await g.juegos.disco('d5'); } },
        { t: 'Llevárselo a Sunny', d: 'En el taller, a última hora de la tarde', en: { npc: 'sunny' }, run: async (g) => { await g.di('sunny', `
          ^s¡La toalla del baño! ^i¡Y yo echándole la culpa a mi hermana!
          ~ Destapó el tocadiscos y me hizo sitio a su lado en el banco.
          ^pEspera, que empieza muy al borde.
          ~ Se oyó el roce de la aguja. Luego un hombre que tomaba aire.`); await millas(g); await g.di('sunny', `
          - ¿Y quién se dejó los bocadillos?
          ^s¡June! ^pBueno. ^aLa bolsa la llevaba yo.
          ~ Levantó la aguja y la puso un poquito más atrás. El hombre volvió a preguntar si querían un huevo frito.
          - ¿Y os lo hizo?
          ^rDos a cada una. A las cuatro de la mañana.
          ^kEsto. ^kEsto es lo que quería que oyera mi hermana.
          ~ Le enseñé lo otro que había en la lata.
          * take cuentakm
          ^s¡Anda! ^nEs de la *Perdón*. Iba descontando las millas que nos faltaban para llegar a casa.
          - Nueve.
          ^aSí. Ahí se nos paró el motor. ¡Lo que tardamos en volver a remo! Le dio tiempo a inventarse la canción entera. ^kY ese día me iba a dejar llevarla a mí.
          ? Guárdalo con el disco | a
          ? Puedo acompañarte a hacer esas nueve millas | b
          =a
          ^nSí. ^lSe lo voy a enseñar a mi hermana cuando venga.
          * rel sunny 2
          =b
          ^s¿Vendrías? ^vDéjame que le mire una cosa al motor.
          * rel sunny 3
          ==
          ~ Al irme la oí al teléfono. «Calla un momento, que te pongo a papá.»`); hoy(g, 'sunny', 4); } },
      ],
    },
    {
      id: 's3', n: 'La vuelta entera', c: 6, p: 17, pts: 7, si: (g) => g.S.tools.includes('inglesa'), falta: 'Hace falta una llave que abra hasta los cuarenta y seis milímetros.', ini: `
        ^s¡A ver esa llave! ^pÁbrela del todo. Un poco más. ^r¡Llega al cuarenta y seis!
        - Si la necesitas, llévatela.
        ^cEs que me hacen falta tus dos manos también. ^n¿Te acuerdas de la noria de la feria? Ya sé lo que le pasa.
        ^aDe pequeña me acostaba al revés para verla por la ventana. Contaba las vueltas. ^tLa noche que se paró iba por la ciento seis. Me dieron las tantas esperando la siguiente.
        ? Vamos a dar esa vuelta | si
        ? Hoy no puedo, Sunny | no`,
      pasos: [
        { t: 'Arreglar la noria de la feria', d: 'Una tuerca del tamaño de un puño', en: { ya: 1 }, cond: (g) => g.S.flags.noria, libre: 1, a: [-119, 66], run: () => {} },
        { t: 'Volver a la noria con Sunny, de noche', d: 'En la feria, cuando ya estén las luces encendidas', en: { zona: [-117, 68, 9] }, libre: 1, h: [19, 24.5], esp: 'De noche, a partir de las siete, cuando se enciendan las luces.', sitio: { sunny: [-116.6, 69, -1] }, run: async (g) => { await g.conversa(() => g.di('sunny', `
          ^s¡Está dando la vuelta entera! ^r¡Mira, Leo, ya viene la nuestra!
          ~ Tuve que parar la noria. Sunny seguía fuera, agarrada a la portezuela.
          ^dOye, una vez arriba, si me quiero bajar, ¿qué hacemos?
          ? A mí también me da un poco de miedo | a
          ? Damos una y nos bajamos. Yo llevo la cuenta | b
          =a
          ^s¿A ti también? ^aPues entra tú primero, que yo te sujeto.
          =b
          ^aVale. ^pPero la de ahora es la ciento siete, ¿eh?
          ==`), 'sunny'); await g.cosas.gira(['Al arrancar dimos un bandazo y Sunny me agarró del cuello de la chaqueta. Me quedé quieto para que no me soltara.', { lam: 'sunny' }, 'Arriba se paró sola. Se veían las barcas amarradas de dos en dos hasta el fondo del puerto. Sunny se inclinó por encima de mí.', '—Ésa es mi ventana, la de la colcha amarilla. ¿Ves dónde tengo la almohada?', 'Tuve que pegar la cara a la suya para ver por dónde señalaba. Al enderezarnos me dio un beso en la mejilla. Bajamos hasta el suelo sin decir nada.', { lam: '' }, '—Ciento siete —dije, y le abrí la puerta.']); await g.conversa(() => g.di('sunny', '^vOye, eso negro del cuello te lo he hecho yo. ^pVen, que te lo quito. ^vBueno, te vas a tener que lavar.\n~ Me dio la llave inglesa. Ya se iba cuando volvió a darme un beso, esta vez en la otra mejilla.'), 'sunny'); hoy(g, 'sunny', 5); } },
      ],
    },
    {
      id: 's4', n: 'Las nueve que faltaban', c: 7, p: 26, pts: 7, si: (g) => g.S.done.includes('c6'), falta: 'Con este mar no se sale.', ini: `
        ^nVamos allá, bonita. Esta vez sí. ^s¡Ah, Leo! ^iEs que voy a salir.
        - Me aparto.
        ^kNo, quédate. Llevo toda la tarde soltando amarras y volviéndolas a atar. ^p¿Tú has salido alguna vez solo al mar?
        - Solo no.
        ^lYo tampoco. Antes venía papá.
        ? Voy a por los chalecos | si
        ? Podemos dejarlo para otro día | no`,
      pasos: [
        { t: 'Salir al mar con Sunny', d: 'En el embarcadero, por la tarde', en: { zona: [54.4, 158, 6] }, libre: 1, h: [13, 19], esp: 'Por la tarde, a partir de la una.', sitio: { sunny: [54.4, 160, PI / 2] }, run: async (g) => { await g.conversa(() => g.di('sunny', '^e¡No tires, que me ahogo! ^s¡Ay, espera! ^r¡Que te he abrochado mi chaleco al tuyo!\n~ Ya sueltos, encajó el cuentakilómetros en el hueco del tablero. Seguía marcando nueve.'), 'sunny'); await g.ui.fade(true, '', 0.8); g.sfx('motor'); await g.ui.lee(['A la ida el contador no se movió. Sunny le iba diciendo al motor que muy bien, que así, despacito.', 'Tardamos casi una hora en llegar a una boya blanca. Allí se había parado el motor aquella tarde. Sunny dio la vuelta y apretó un botón en el tablero.', 'En cuanto el nueve pasó al ocho empezó a cantar. Yo la acompañé dando golpes en el fondo de un cubo.', 'El uno tardó tanto en pasar que me agaché a darle un golpecito al cristal.', '—¡Quieto, que ya está!', 'Cero. Paró el motor. Con el impulso que llevábamos pasamos entre los dos postes de la entrada del puerto.', '—Mira, papá. Hasta dentro.', 'Se secó la cara en mi hombro. Para coger yo el timón tuve que ir soltándole los dedos.']); g.avanza(2.5); await g.ui.fade(false, '', 0.9); await g.conversa(() => g.di('sunny', `
          ^nPara parar, tiras de aquí. ^aTe dejo las llaves, así puedes ir a la playa cuando quieras. Al faro también.
          * tool lancha
          - Me tendrás que enseñar a atracar.
          ^cSí, bueno, yo contaba con que me ibas a llevar.`), 'sunny'); hoy(g, 'sunny', 5); } },
      ],
    },
    {
      id: 's5', n: 'Página once', c: 7, p: 34, pts: 8, si: (g) => g.S.flags.emitido, falta: 'Todavía queda una noche por pasar.', ini: `
        ^pOye, ¿tú a las nueve has cenado ya?
        - Generalmente.
        ^nAh. ^vEs que iba a decirte que vinieras a cenar al taller. Bueno, da igual, podemos bailar.
        - ¿Con los motores en medio?
        ^s¡Los quito! ^vSi me dices que vienes, los quito.
        ? A las nueve estoy aquí. Y traigo la cena | si
        ? Esta noche no voy a poder | no`,
      pasos: [
        { t: 'Ir al taller cuando anochezca', d: 'A partir de las nueve', en: { zona: [60, 138.4, 6] }, libre: 1, h: [20.6, 26], esp: 'A partir de las nueve de la noche, en el taller.', sitio: { sunny: [60, 139.4, 0.4] }, run: async (g) => { const v = await g.conversa(() => g.di('sunny', `
          ~ Había arrimado los motores a la pared. Del techo colgaban las bombillas de repuesto de la noria, encendidas todas. Sunny llevaba un vestido amarillo y las botas de trabajo.
          ~ Se apagaron todas a la vez.
          - Sunny.
          ^cEstoy aquí. ^nTú quédate ahí, que hay un motor a tu derecha.
          ~ Oí abrirse un cajón. Luego otro.
          - Tengo la linterna.
          ^vEspera un poquito.
          ~ Estuve a punto de encenderla dos veces. A la tercera volvió la luz.
          ~ Sunny seguía junto al interruptor, con una mano agarrada al marco de la puerta.
          ^a¡Ocho segundos!
          - Nueve.
          ^r¡Pues nueve! ^hEn el hotel no pude ni soltarle la manga a Nell.
          ^vSe me sale el talón de los zapatos de mi hermana. ^p¿Te importa que baile con éstas?
          - Con que me dejes quitarme el abrigo…
          ^s¡Ay, sí! ¡Dame!
          ~ Colgó el abrigo y dejó la cena encima del banco. Sonaba un disco lento. Cuando le tendí la mano se quedó mirándome la boca.
          ^yOye, antes de que empecemos… ^p¿Tú has venido a bailar o…?
          ? Me gustaría darte un beso | si
          ? A bailar. ¿Todavía te apetece? | no`), 'sunny'); if (v !== 'si') { await g.conversa(() => g.di('sunny', '^s¡Claro! ^cAnda, coge la otra mano, que con ésta te voy a llenar de grasa.\n~ Bailamos hasta que saltó un fusible. Mientras yo le alumbraba con la linterna me enseñó a cambiarlo.'), 'sunny'); hoy(g, 'sunny', 3); return; } await g.cine.noche('sunny', ['—A mí también —dijo. Se quitó las botas para darme el beso y tuvo que ponerse de puntillas.', 'Bailamos un buen rato después de que se acabara el disco. Al pasar junto a la puerta echó el pestillo.', 'Desde la cama se veía una tira de bombillas encendidas. Sunny me aseguró que las había desenchufado todas. Al rato se apagaron solas.'], ['A las seis me despertó Sunny cantando entre dientes. Tenía el despertador desmontado encima de la manta y se había puesto mi camisa.', '—¿Te tienes que ir en seguida? —me preguntó.', 'Le dije que no. Me dio un muelle para que se lo sujetara y volvió a meterse los pies fríos entre los míos.'], { sala: 'h306', sitio: 'cama' }); hoy(g, 'sunny', 5); } },
      ],
    },
  ],
  // ================= LOS DEMÁS =================
  bell: [
    {
      id: 'b1', n: 'Un favor del capitán', c: 1, p: 1, pts: 5, si: (g) => g.cap() < 7, ini: `
        ^aLeo, ¿va usted por casualidad hacia la capilla?
        - Puedo ir.
        ^nEs por dejarle esto a mi mujer. Los jueves subo yo, pero llevo un par de días con la rodilla hinchada y son ciento siete escalones. ^lMargaret Bell, en la tercera fila. ¿Me hace ese favor?
        ? Claro. Deme las flores | si
        ? Hoy no voy a poder, capitán | no`,
      pasos: [
        { t: 'Subir las flores del capitán al cementerio', d: 'Junto a la capilla, ciento siete escalones', en: { zona: [-15, 57, 7] }, run: (g) => g.di('~', '~ «Margaret Bell. 1925–1971. Siempre llegaba a la hora.»\n~ En las letras quedaban restos de un polvo blanco de sacar brillo al metal. Hasta los dos tornillos de la placa estaban relucientes.\n~ Quise soltar un poco las flores para que llenaran el jarrón. Llevaban un nudo muy bonito, de dos vueltas. Cuanto más tiraba del cabo suelto, más se apretaba.') },
        { t: 'Decírselo al capitán', en: { npc: 'bell' }, run: async (g) => { await g.di('bell', `
          ^p¿Quitó las del jueves pasado? Se me olvidó decírselo.
          - No había otras. Estaba todo muy limpio.
          ^gHabrá subido mi cuñada. ^aEstamos un poco reñidos, pero los jueves nos vemos allí. La voy a llamar, que estará preocupada.
          ~ Sacó del bolsillo dos ciruelas. Les pasó la manga por encima y me dio la más grande.
          * st 12
          ^p¿Conocía usted ya el cementerio?
          - En el setenta y cuatro no vine. Mandé una corona.
          ^lDe claveles blancos. ^nLa traje yo en el barco. Llegó muy bien, Leo. La llevé en el puente, a la sombra.
          ~ Quise darle las gracias y no me salió la voz. Se quedó conmigo hasta que pude.`); hoy(g, 'bell'); g.dinero(3); } },
      ],
    },
  ],
  gus: [
    {
      id: 'g1', n: 'El otro par', c: 3, p: 3, pts: 6, ini: `
        ^p¿Te has metido en el agua con los zapatos?
        - Me entra agua por la suela.
        ^nA ver por debajo.
        ~ Me levantó el pie por el talón para verle el número.
        ^p¿Has probado en el estanque?
        - Todavía no.
        ^nTráeme una trucha. O un lucio. ^pAhí hay que esperar.
        ? Iré al estanque | si
        ? Hoy tengo un poco de prisa | no`,
      pasos: [
        { t: 'Pescar una trucha o un lucio en el estanque', d: 'Trucha o lucio. Y llevar cebo', en: { npc: 'gus' }, cond: (g) => g.S.inv.trucha || g.S.inv.lucio, casi: '^nDel estanque, Leo. ^pUna trucha o un lucio. Prueba arriba, donde se ve el agua negra.', run: async (g) => { g.take(g.S.inv.trucha ? 'trucha' : 'lucio'); await g.di('gus', `
          ^p¿Cuánto has tardado?
          - Bastante. He estado a punto de dejarlo.
          ^aDanny a los cinco minutos ya estaba silbando. ^nLe decía que espantaba a los peces.
          - ¿Y paraba?
          ^kSilbaba más flojo.
          ~ Dejó el pescado en un cubo y entró en la choza. Por la puerta abierta vi que se agachaba a sacar algo de debajo de la cama.
          ^nPruébate éstas.
          ~ Eran unas botas de goma. Llevaban escrito por dentro, con tinta blanca, el nombre de su hijo.
          ^pTe va a sobrar un número. ^nPonte dos pares de calcetines.
          ? Gus, no puedo quedarme con ellas | a
          ? Gracias. Las cuidaré | b
          =a
          ^e¿Y con qué vas a andar mañana? ^nAnda, mete el pie.
          * rel gus 1
          =b
          ^nCon que les pases un agua al volver… ^kÉl me las dejaba siempre llenas de barro.
          * rel gus 2
          ==
          * tool botas
          ~ En la punta de una de las botas había un calcetín de lana hecho una bola. Lo saqué. Gus me tendió el otro.`); hoy(g, 'gus', 4); } },
      ],
    },
    {
      id: 'g2', n: 'La barca de Harrow', c: 6, p: 14, pts: 6, si: (g) => g.S.done.includes('c5'), falta: 'Volver a ver a Gus más adelante.', ini: `
        ^pOye.
        ~ Era la primera vez que me llamaba él.
        ^nVoy a echar la barca al agua. ^tLleva en seco desde aquella noche.
        - Se te han abierto las tablas.
        ^nTres hay que cambiar. ^pSi me las traes tú y me ayudas a sujetarlas…
        ? Te traigo las tres | si
        ? Ahora no puedo, Gus | no`,
      pasos: [
        { t: 'Llevarle tres tablas a Gus', d: 'Las trae el mar. O Benny, por dos dólares', en: { npc: 'gus' }, cond: (g) => g.tiene({ tabla: 3 }), casi: '^nNecesito tres tablas. ^pMira en la playa.', run: async (g) => { g.take('tabla', 3); g.ui.cierra(); await g.ui.fade(true, '', 0.6); g.gasta(8, 'manos'); g.avanza(2); for (let i = 0; i < 4; i++) { g.sfx('golpe'); await g.cine.pausa(0.5); } await g.ui.fade(false, '', 0.6); await g.di('gus', `
          ~ Para sujetar la última tabla me tuve que tumbar en la arena. Gus me metió su jersey doblado debajo de la cabeza y siguió clavando.
          ~ Entre los dos bajamos la barca al agua. Se subió y estuvo un rato mirando el fondo, a ver si entraba agua por alguna junta.
          ^n¿Vienes?
          ~ Apartó los pies para hacerme sitio en el banco de enfrente. Salimos a la bahía. A la altura de la boya empezó a silbar entre dientes.
          - Vas a espantar a los peces.
          ~ Se le escapó la risa. Siguió silbando, más flojo.`); hoy(g, 'gus', 4); } },
      ],
    },
  ],
  nell: [
    {
      id: 'n1', n: 'La receta tiene un hueco', c: 2, p: 2, pts: 5, ini: `
        ^pY tú en tu casa, ¿qué cenas?
        - Pan con algo. Queso, normalmente.
        ^e¿Todas las noches? ^nAnda, tráeme cuatro setas del Pico y te enseño a hacer un revuelto. ^pDel Pico, ¿eh? Las de lata de Benny no me valen.
        ? Voy a por las setas | si
        ? Es que no distingo las buenas | no`,
      pasos: [
        { t: 'Llevarle cuatro setas a Nell', d: 'En los caminos del Pico y del abedular', en: { npc: 'nell' }, cond: (g) => g.tiene({ setas: 4 }), casi: (g) => `^nA ver, llevas ${g.S.inv.setas || 0}. Hacen falta cuatro, hijo. ^p¿Has mirado debajo de los abedules?`, run: async (g) => { g.take('setas', 4); await g.di('nell', `
          ^aÉstas son las que me traía Tom. ^nLos miércoles libraba y se iba al Pico con una cesta grande, de las de la ropa.
          - Yo sólo he traído cuatro.
          ^r¡Si él volvía con dos! ^gY a veces ni eso. Pero los miércoles cenábamos juntos.
          ~ Me ató un delantal y puso la sartén al fuego. Cuando eché los huevos me cogió por la muñeca para que los moviera más despacio.
          ^nFuera ya. Al plato, deprisa.
          - Está un poco crudo.
          ^s¿Crudo? ^pA ver, dame a probar.
          ~ Probó del tenedor que yo le tendía. Se quedó un momento con la mano debajo por si goteaba.
          ^iEs verdad. Al que le gustaba así era a Tom. ^nPonlo otro poquito, anda. A mí también me gusta más hecho.
          * give revuelto`); hoy(g, 'nell'); } },
      ],
    },
    {
      id: 'n2', n: 'El hacha de Tom', c: 4, p: 10, pts: 6, ini: `
        ^p¿Te ha dicho algo Gus del hombro?
        - A mí no.
        ^nLleva días sin venir a cortarme la leña. Dice que le duele. ^kEl otro día sacó el hacha de Tom y la volvió a guardar.
        ^nDe momento me apaño con cinco ramas gordas. ¿Me las traes?
        ? Sí, yo me encargo | si
        ? Tendrá que ser otro día | no`,
      pasos: [
        { t: 'Llevarle cinco ramas a Nell', d: 'Ramas de abedul, para empezar. Se cogen con la mano', en: { npc: 'nell' }, cond: (g) => g.tiene({ lena: 5 }), casi: (g) => `^nAhí llevas ${g.S.inv.lena || 0}. Tráeme cinco en total, que me duren hasta el jueves.`, run: async (g) => { g.take('lena', 5); await g.di('nell', `
          ^aAhí, al lado de la cocina. ^nEspera, que te voy a dar una cosa.
          ~ Volvió del cuarto de las escobas con un hacha envuelta en un delantal. Me la dio por el mango, sin quitarle el trapo a la hoja.
          ^tGus me ha pedido que le compre otra. ^pY he pensado que a lo mejor tú podías quedarte con ésta. A ti no te importa que lleve el nombre, ¿verdad?
          * tool hacha
          ~ En la madera, justo donde me caía el pulgar, estaban grabadas a fuego las iniciales de Tom Abbott.
          ? En cuanto la necesites te la devuelvo | a
          ? Los miércoles puedo venir yo a cortarte la leña | b
          =a
          ^nNo, hijo, quédatela. ^gY de vez en cuando me traes unos troncos.
          * rel nell 1
          =b
          ^s¿Los miércoles? ^gBueno. ^nPues ya sabes lo que hay de cena.
          * rel nell 2
          ==`); hoy(g, 'nell', 4); } },
      ],
    },
  ],
  benny: [
    {
      id: 'y1', n: 'Luces en el Pico', c: 2, p: 2, pts: 5, ini: `
        ^pAcércate. ¿Has subido al Pico de noche?
        - De noche no.
        ^pLos sábados veo tres luces verdes desde aquí. Mi mujer decía que era el reflejo del rótulo en las gafas. ^i¿Subirías tú a comprobarlo? Me da vértigo hasta la escalera de la tienda.
        ? Echaré un vistazo | si
        ? Serán barcos | no`,
      pasos: [
        { t: 'Observar las luces desde el Pico de noche', d: 'Usar los prismáticos que hay en lo alto del Pico', en: { zona: [-23, -45, 7] }, h: [19.6, 28], esp: 'De noche. Las luces no salen antes de las ocho.', run: (g) => g.di('~', '~ Enfoqué los prismáticos hacia el mar. Encontré las tres luces verdes algo más arriba, a media altura de la torre del faro.\n~ Iban en fila hacia el pueblo. La de atrás se quedó parada encima de la tienda de Benny.\n~ Las otras dos dieron la vuelta y fueron a buscarla.\n~ Aparté los ojos de los prismáticos. A simple vista, las tres juntas parecían una sola.') },
        { t: 'Contárselo a Benny', en: { npc: 'benny' }, run: async (g) => { await g.di('benny', `
          - Las he visto, Benny. Tres luces verdes, en fila.
          ^p¿Me lo dices para que me quede tranquilo?
          - Las vi pasar por delante del faro.
          ^lEs que una vez oí a mi mujer enseñarle a la niña a darme la razón.
          ? Una se quedó aquí encima. Las otras volvieron a por ella | a
          ? No tengo ni idea de lo que eran | b
          =a
          ^s¿Aquí? ^p¿Crees que saben que las miro?
          - No lo sé.
          ^aEl sábado voy a apagar el rótulo.
          * rel benny 2
          =b
          ^nYo tampoco. ^iTengo una teoría. Un día que no haya nadie en la calle te la cuento.
          * rel benny 2
          ==
          ~ Sacó la cámara con que me había hecho la foto al bajar del barco.
          ^nLlévatela. Las fotos salen por aquí. ^p¿Me prometes un favor?
          - Según lo que sea.
          ^iDeja que lo piense un poco, que igual no te lo pido.
          * tool camara
          ^nVe probando con las postales del expositor. Ponte donde se puso el fotógrafo y repite la foto. ^pFíjate en lo que falta.`); hoy(g, 'benny'); } },
      ],
    },
    {
      id: 'y2', n: 'La promesa', c: 5, p: 12, pts: 6, ini: `
        ^pLo del favor. ^i¿Tienes un minuto?
        - Sí.
        ^gMi niña cumple doce años. Cuando se fue con su madre se llevó cuatro postales de aquí. Quería mandarle las mismas vistas, de ahora.
        ^p¿Me las haces tú? ^cEn una se ve la tienda y a lo mejor puedo salir yo.
        ? Te hago las cuatro | si
        ? No se me da muy bien | no`,
      pasos: [
        { t: 'Repetir cuatro postales de la isla', d: 'Buscar el sitio exacto desde donde se hizo cada postal vieja', en: { ya: 1 }, cond: (g) => g.S.post.length >= 4, libre: 1, run: () => {} },
        { t: 'Darle las fotos a Benny', en: { npc: 'benny' }, run: async (g) => { await g.di('benny', `
          ~ Fue poniendo cada foto encima de su postal, dejando al aire la franja de abajo, donde venía el nombre del sitio.
          ^nAquí han quitado un banco. ^pY aquí, en la puerta de la tienda… ^c¿Se me reconoce?
          - Hombre, Benny. Si estás saludando.
          ^l¿Te parece que se me ve bien la mano?
          - Sí. Hasta el anillo.
          ~ Benny se miró la alianza. Intentó sacársela, llegó hasta el nudillo y la volvió a poner en su sitio.
          ~ En el sobre, donde va el remite, escribió «Papá». Debajo puso su nombre y la dirección de la tienda.
          ^pÉsta va la primera. ^aGracias, Leo. Quédate la cámara. ^nAl autobús procura no hacerle fotos.`); hoy(g, 'benny', 4); g.give('hamburguesa', 2); } },
      ],
    },
  ],
  lasalle: [
    {
      id: 'z1', n: 'Las etiquetas', c: 2, p: 2, pts: 5, si: (g) => g.S.flags.cabana && g.cap() < 6, ini: `
        ^pDisculpe, ¿cómo se llama esto?
        ~ Levantó un poco el bastón.
        - Bastón.
        ^nSí, claro. ^iLlevo toda la mañana diciéndole a la gente que me acerque el paraguas. ^p¿Ve ahí la marca?
        ~ Debajo de la empuñadura quedaba un rectángulo de papel húmedo.
        ^oMi hija me pone los nombres, pero se caen. Me da apuro volver a pedírselo.
        ? Hablaré yo con ella. Probaremos con cola | si
        ? A lo mejor con dejarlo secar basta | no`,
      pasos: [
        { t: 'Pedirle a Clara las etiquetas de Victor', en: { npc: 'clara' }, run: async (g) => { await g.di('clara', `
          - Tu padre dice que se le caen las etiquetas.
          ^s¿Te ha dicho cuáles? ^nDa igual, tengo copias.
          ~ Abrió un cajón lleno de tiras de papel escritas a máquina. Apartó una y puso el dedo encima.
          ^pÉsta la hice el día que me preguntó si yo era la chica que le subía el desayuno. ^kNo sé si ponérmela.
          ~ Levantó el dedo. «Clara. Es tu hija.»
          ? Prueba a ponértela un día | a
          ? Hoy no le hace falta | b
          =a
          ^pAquí, en la solapa. ^cA ver qué cara pone cuando me vea bajar así.
          * rel clara 1
          =b
          ^p¿Cómo lo sabes?
          - Me ha dicho que las etiquetas se las hace su hija. Y me ha mandado a ti.
          * rel clara 2
          ==`); hoy(g, 'clara', 1); } },
        { t: 'Volver con Victor', d: 'Por la tarde suele estar en el despacho o en el sofá', en: { npc: 'lasalle' }, run: async (g) => { await g.di('lasalle', `
          ~ Yo daba la cola con un pincel y él alisaba el papel con la uña.
          ^n«Lámpara.» ^pÉsta en el pie, por favor. Desde la butaca la leeré mejor.
          ~ Entre las dos últimas se había colado la de Clara.
          ^s«Clara. Es tu hija.» ^p¿Dónde pensaba poner esto?
          - En la solapa. No está muy segura.
          ^e¡De ninguna manera! ^tCon la cantidad de gente que entra aquí…
          ~ Dobló el papel por la mitad y se lo guardó en el bolsillo del chaleco.
          ^nSi alguna vez ve usted que no me acuerdo, me dice que mire aquí. ^p¿Me hará ese favor?
          - Sí, señor Lasalle.
          ^lMuy amable. ^nAcérqueme el paraguas, que voy a bajar a verla.
          ~ Le di el bastón.`); hoy(g, 'lasalle', 4); } },
      ],
    },
  ],
  dorian: [
    {
      id: 'd1', n: 'Un hombre que descansa', c: 4, p: 3, pts: 5, si: (g) => g.S.done.includes('c3'), ini: `
        ^aSeñor Marsh, ¿se le da bien hacer cabrillas?
        - Me defiendo.
        ^nPues ayúdeme. Esta mañana en la playa me ha ganado un niño que ha tenido la atención de tirar con la izquierda.
        - Tendría usted que soltar la piedra más abajo.
        ^aA ver si mejora usted mi marca. Si me gana, le contesto a lo que me pregunte.
        ? De acuerdo | si
        ? Con usted prefiero no apostar | no`,
      pasos: [
        { t: 'Hacer cabrillas y ganar al señor Wells', d: 'Hay un sitio para tirar piedras en la playa y otro en el estanque', en: { ev: 'botes', k: ['bien', 'siete'] }, libre: 1, run: (g) => g.piensa('~ La piedra dio un último saltito cuando ya la daba por hundida. Con ése le ganaba a Wells. Miré a mi alrededor por si alguien lo había visto.') },
        { t: 'Hacerle una pregunta a Dorian', en: { npc: 'dorian' }, run: async (g) => { await g.di('dorian', `
          ^a¿Ha contado el último salto?
          - Sí.
          ^nYo también. ^aPregunte.
          ? ¿Ha estado usted enamorado? | a
          ? ¿Qué lleva en la maleta? | b
          ? ¿Qué busca cuando va a verlas a ellas? | c
          =a
          ^pSí. Vivíamos encima de un cine. Abríamos las ventanas y ella hacía todas las voces de la película.
          - ¿Y ahora?
          ^tSigo en el piso. ^nMe cambié al cuarto de atrás.
          =b
          ^nEl informe del *Perpetua*. Al final hay cinco recibos en blanco. ^iLos que tenían que firmar las familias al cobrar.
          - ¿Y quién cobró?
          ^tOtro. ^pY ahora me toca a mí ir a verlas.
          =c
          ^p¿Le preocupa alguna en particular?
          - Le toca contestar a usted.
          ^hMe gusta que me hagan caso. ^nAyer una me pidió que tocara más bajo. Creía haberle oído entrar a usted.
          ==
          ~ Sacó del bolsillo una piedra plana y se agachó un poco.
          ^p¿A esta altura la suelta usted?
          - Un poco más abajo.`); hoy(g, 'dorian', 4); } },
      ],
    },
  ],
};
