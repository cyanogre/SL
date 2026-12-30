// Trama principal, capítulos cinco a ocho.
export const T2 = [
  // ================= CINCO =================
  {
    id: 'c5', main: 1, cap: 5, k: 'Capítulo cinco', n: 'Cuarenta minutos de niebla', sig: 'c6', pasos: [
      { t: 'Subir al faro de Punta Merrow', dia: 1, esp: 'Dormir. Al faro se va con luz.', d: 'La llamada de las 2:50 era del Norte, el cuarto de los Lasalle, al faro', en: { sala: 'faro' }, libre: 1, run: (g) => g.piensa('~ El faro es automático desde el setenta y nueve. El último farero dejó la gorra en el perchero. Le quedaba bien al perchero.\n~ A las 2:50 alguien había llamado aquí desde el hotel. Alguien había contestado. Y un hombre que contesta el teléfono suele apuntar cosas.') },
      {
        t: 'Leer el diario del faro', en: { it: 'diariofaro' }, run: (g) => g.di('~', '~ Cuarenta años de noches, a dos líneas por noche. «Calma.» «Calma.» «Marejadilla.» «Calma.» «Ha muerto el perro.» «Calma.»\n~ 19 de octubre de 1974.\n* pista faro\n~ En el margen, con otra tinta: «2:50. Llama L. desde el hotel. Pregunta si hay niebla. Le digo que sí. Dice: bien».\n~ Cuarenta minutos. Lo leí tres veces. No sabía por qué me molestaba. Era como una canción que uno conoce y no sabe de qué bar.\n~ Lo otro sí lo sabía. Sólo hay una barca de Harrow.') },
      {
        t: 'Hablar con Gus de aquella noche', en: { npc: 'gus' }, cond: (g) => g.trama.puedeCareo('gus'), casi: '^nNo.\n~ Todavía no tenía por dónde cogerlo.', run: async (g) => { const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.gus))) return false; g.S.rel.gus.hoy = g.S.day; g.trato('gus', 6); } },
      { t: 'Ir a la tumba cuarenta y uno al caer la tarde', d: 'En el cementerio. Gus ha dicho que avisaría', h: [16.4, 20], esp: 'Gus ha dicho que al caer la tarde. A partir de las cuatro y media.', en: { zona: [-22.6, 50, 6] }, libre: 1, sitio: { gus: [-20.6, 49.6, -2.2], odile: [-24.4, 49.4, 2.2], nell: [-20.2, 51.6, -2.4], clara: [-24.8, 51.8, 2.4] }, run: (g) => g.cine.nombre() },
      {
        t: 'Pasar por la clínica. Iris quiere verme', dia: 1, esp: 'Dormir. Mañana será otro día, dicen.', en: { npc: 'iris' }, run: async (g) => {
          await g.di('iris', `
            Siéntese. ^aHoy no hay tablero. Lo he guardado en un cajón. No sabe usted lo grande que es esta mesa.
            - Dijo que era urgente.
            ^nNo. Dije que era importante. Lo urgente se olvida.
            He pedido el registro del continente. El de verdad. ^pLa partida que le di la escribió su madre a mano, con mi sello. Yo no estaba aquí en el cincuenta y ocho. Mi sello, tampoco.
            * pista partida2
            ~ La leí dos veces, como las anteriores. Esta vez la segunda lectura fue mucho más larga.
            - Lena y Victor.
            ^nUna locutora soltera y un hombre casado, en 1958, en una isla de cuarenta casas. ^tSu madre puso su nombre. Se quedó con la niña, con los comentarios y con las noches. A cambio, la otra siguió hablando por la radio. ^lDesde la radio podía darle las buenas noches a su hija sin que nadie lo supiera.
            - «Para la niña que no se duerme.»
            ^s¿Cómo dice?
            - Lo decía al cerrar el programa. Todas las noches.
            ~ Iris se quitó los guantes. Los dos. Tenía las manos más jóvenes que el resto.
            ^nEn mi opinión profesional, señor Marsh, usted y la directora del hotel no comparten ni una gota de nada. ^aMe ha parecido que era un dato que podía interesarle.
            ~ No contesté. Creo que me puse colorado. En su opinión profesional, supongo.
          `); g.trato('iris', 3); g.S.rel.iris.hoy = g.S.day; g.ui.cierra(); await g.trama.orden('hilo clara');
        },
      },
      { t: 'Contárselo a Clara', d: 'En el banco del roble, por la tarde', h: [17, 23], esp: 'Clara sale un rato por la tarde. A partir de las cinco, en el banco del roble.', en: { zona: [8.6, 129, 5] }, libre: 1, sitio: { clara: [8.8, 129.2, 0.6] }, run: (g) => g.cine.bancoClara() },
    ],
  },
  // ================= SEIS =================
  {
    id: 'c6', main: 1, cap: 6, k: 'Capítulo seis', n: 'Dos copas', sig: 'c7', pasos: [
      { t: 'Dormir. Se ha levantado viento', en: { manana: 1 }, libre: 1, d: 'El ferry de mañana no va a salir', run: (g) => g.piensa('~ Me despertó la persiana. Llovía de lado. Desde la ventana no se veía el mar, se veía donde debería estar, moviéndose mucho.\n~ En el pasillo, unos pasos iban y venían. Eran de Clara. Los de Clara nunca vuelven.') },
      {
        t: 'Bajar a ver qué le pasa a Clara', lluvia: 1, en: { npc: 'clara' }, sitio: { clara: 'hotel:recepcion', lasalle: [null] }, run: async (g) => {
          await g.di('clara', `
            ^sMi padre no ha bajado.
            - A lo mejor…
            ^tBaja a las ocho y cuarto. Todos los días. Aunque no sepa qué día es. Se le olvida todo menos bajar.
            ~ La puerta del despacho estaba cerrada por dentro. Clara había llamado siete veces. Había parado en la séptima y me estaba mirando.
            ^pNo tengo copia. Se la quité del llavero para que no la perdiera y se la di a él para que la guardara. ^e¡Quién hace eso! ¡Quién le da una llave a alguien que no se acuerda de las llaves!
            - Una hija.
            ^t…Rox. ^nRox sabe abrir cosas. No le preguntes cómo lo sé.
          `);
        },
      },
      {
        t: 'Pedirle a Rox algo para abrir una cerradura', lluvia: 1, en: { npc: 'rox' }, sitio: { lasalle: [null] }, h: [7, 26], run: async (g) => {
          await g.di('rox', `
            ~ Estaba levantada, sin pintar, con un jersey de hombre. Sin la barra delante parecía más alta o más cansada.
            ^pNo son horas, cielo. Esto a estas horas es un salón.
            - Victor se ha encerrado en el despacho. No contesta.
            ~ No preguntó nada. Se agachó detrás de la barra y salió con un estuche de cuero, de los de manicura.
            ^nEran de mi primer marido. Es lo único que me dejó que funcionara.
            * tool ganzuas
            Mete la curva y deja quieta la recta. Escucha con los dedos. ^aComo cuando desabrochas algo a oscuras.
            ^tLeo. ^nSi es lo que pienso… no la dejes entrar a ella primero.
          `); g.trato('rox', 2);
        },
      },
      { t: 'Abrir el despacho de Victor', lluvia: 1, en: { sala: 'despacho' }, libre: 1, sitio: { clara: 'hotel:sofa', lasalle: [null] }, run: (g) => g.cine.victor() },
      {
        t: 'Mirar bien el despacho', lluvia: 1, n: 3, en: { it: ['mesavictor', 'caja', 'retratoclara'] }, sitio: { vera: 'despacho:puerta', iris: 'despacho:mesa', clara: [null], lasalle: [null] }, run: async (g, k) => {
          if (k === 'mesavictor') await g.di('~', '~ Dos copas. Vera me dejó acercar la nariz.\n* pista copas\n@iris ^nLas gotas de dormir. Las suyas. El frasco entero. ^pUn hombre que olvida puede tomarlas dos veces. Puede. ^tPero no se levanta luego a fregar la copa de la visita.');
          if (k === 'caja') await g.di('~', '~ La caja fuerte estaba abierta. No forzada: abierta. Dentro había una etiqueta con la letra de Victor. Ponía «socio».\n~ Debajo, nada. Un rectángulo sin polvo, del tamaño de una caja de zapatos.\n@vera ^pLa etiqueta la había despegado y vuelto a pegar. Muchas veces. ^nSabía que alguien iba a olvidar algo y no quería ser él.');
          if (k === 'retratoclara') await g.di('~', '~ Detrás del retrato de su mujer había otro. Una mujer riéndose delante de un micrófono, tapándose la boca con la mano para no saturarlo.\n~ Conocía esa boca. La veía todas las mañanas, sujetando un lápiz.');
        },
      },
      {
        t: 'Vestíbulo. Vera ha reunido a todo el mundo', lluvia: 1, en: { sala: 'hotel' }, libre: 1, run: (g) => g.cine.apagon() },
      {
        t: 'Volver a dar la luz desde el sótano', lluvia: 1, d: 'Una trampilla detrás de la escalera del vestíbulo', en: { it: 'cuadroluz' }, cond: (g) => g.S.tools.includes('inglesa'), sitio: { lasalle: [null] }, run: async (g) => { g.ui.cierra(); g.hace('trabaja', 2.4); g.gasta(9, 'manos'); g.sube('manos', 10); await g.cine.pausa(2.4); g.sfx('palanca'); g.S.flags.apagon = 0; g.apagon = 0; await g.di('~', '~ La bombilla se lo pensó y dijo que sí.\n~ Con luz, aquello dejó de ser un sótano. Había una mesa, dos sillas y unas botas de agua puestas a secar. Las botas estaban mojadas.'); } },
      {
        t: 'Registrar la bodega', lluvia: 1, n: 2, en: { it: ['manifiesto', 'tunel'] }, sitio: { lasalle: [null] }, run: async (g, k) => {
          if (k === 'manifiesto') await g.di('~', '~ Diez años de cajas. Tabaco, licor, radios japonesas, una partida de paraguas. Todo sumado con mucha limpieza.\n* pista manifiesto\n~ V. L. y A. B. Yo había visto esa A. Redonda, con la barriga hacia delante, como un hombre satisfecho. No me acordaba de dónde.');
          if (k === 'tunel') await g.di('~', '~ Detrás de los barriles había una puerta y detrás de la puerta estaba el mar. Subía por un túnel de ladrillo y me dejaba espuma en los zapatos.\n~ «Venía por la puerta de abajo. Nunca por el vestíbulo. Se limpiaba los pies.»\n~ Había un felpudo.');
        },
      },
      {
        t: 'Ver a Vera en la comisaría', lluvia: 1, en: { npc: 'vera' }, sitio: { vera: 'poli:visita', dorian: 'poli:puerta' }, run: async (g) => {
          await g.di('vera', `
            Entre. ^nHe detenido al señor Wells.
            - No ha sido él.
            Ya. ^pDiscutió con Victor a las nueve, tenía un motivo del tamaño de una póliza y las gotas aparecen en su maleta. ^eUn frasco vacío, limpito, encima de los calcetines. Nadie es tan limpio.
            - Entonces ¿por qué?
            ^nPorque el que lo puso ahí dormirá tranquilo. Y porque ahí dentro no le va a pasar nada. ^aAdemás, tararea.
            @dorian ^aSe lo agradezco. La acústica es estupenda.
            @dorian ^nMarsh. Una cosa de oficio. En un seguro marítimo nunca hay que mirar el barco que se hunde. ^pHay que mirar dónde estaban los demás. Todos los barcos duermen en algún sitio, y alguien apunta dónde. ¿Ha visto usted el libro de amarres?
            @vera ^sEstá en la taquilla del ferry. ^pCerrada con llave. La llave la tiene…
            ~ La cerilla se le cayó de la boca. Era la primera vez.
            - ¿Quién?
            ^t…Me trajo un termo de café. Esta mañana. ^nMe lo he bebido entero.
            ~ Nos quedamos mirando el termo. Era un termo muy bonito.
            ^eNo tengo nada, Marsh. Un termo y unas iniciales. Con eso no se detiene al hombre más querido de la isla: me tiran al agua, y me tira él, con el salvavidas puesto. Necesito que lo diga alguien a quien no se pueda hacer callar.
            ~ Pensé en alguien a quien ya habían hecho callar una vez.
          `); g.trato('vera', 4); g.S.rel.vera.hoy = g.S.day;
        },
      },
    ],
  },
  // ================= SIETE =================
  {
    id: 'c7', main: 1, cap: 7, k: 'Capítulo siete', n: 'Las tres y siete', sig: 'c8', pasos: [
      { t: 'Mirar el libro de amarres en la taquilla del ferry', dia: 1, esp: 'Dormir. El viento afloja.', d: 'La caseta de los billetes. Cuando el capitán no esté', en: { it: 'billetes' }, cond: (g) => Math.hypot(g.vec.list.bell.pos.x - 24.6, g.vec.list.bell.pos.z - 139.4) > 9 || g.vec.list.bell.esp, casi: 1, run: async (g) => { g.ui.cierra(); g.hace('trabaja', 1.6); g.sfx('clac'); await g.cine.pausa(1.6); await g.di('~', '~ La cerradura se abrió como se abre una mano. Rox tenía razón en lo de los dedos.\n* pista amarre\n~ La misma A. La misma barriga satisfecha.\n~ «Aquella noche yo estaba en el continente, durmiendo como un bendito.» Me lo dijo el primer día, sin que yo preguntara. Me dio su petaca para el frío.\n* pista petaca'); } },
      {
        t: 'Juntarlo todo en la pared del Noroeste', d: 'Con todos los papeles delante', en: { it: 'papelesnor' }, run: async (g) => {
          await g.di('~', '~ Quité los partes de mi madre y puse los míos. Me salieron rectos. Es de familia.\n~ Sólo había que contestar a tres preguntas.');
          const P = [['¿Quién dijo una mentira que sólo se descubre con el libro de amarres?', 'bell', '~ «En el continente, durmiendo.» El ferry no se movió de aquí en tres días.'], ['¿Quién sabía que la niebla duró cuarenta minutos?', 'bell', '~ «Ni uno más, y al irse faltaban dos mujeres.» Eso no se oye en un bar. Eso se cuenta desde dentro.\n* hilo continente'], ['¿Quién hace el único aguardiente de ciruela de la isla?', 'bell', '~ Lo llevaba en el bolsillo desde el primer día. Le había dado las gracias.\n* hilo socio']];
          for (const [q, r, t] of P) { while (true) { const v = await g.di('~', `~ ${q}\n? Dorian Wells | dorian\n? El capitán Bell | bell\n? Gus Harrow | gus\n? Iris Volkov | iris`); if (v === r) break; g.sfx('no'); g.gasta(3); await g.di('~', '~ Moví el papel. No encajaba. Lo volví a poner donde estaba.'); } g.sfx('golpe'); await g.di('~', t); }
          await g.di('~', `
            ~ Di un paso atrás. Doce años de papeles y en medio de todos una letra redonda y simpática.
            ~ El hombre que me ayudó con la maleta.
            ~ Vera tenía razón: con papeles no bastaba. La isla entera le debía un favor. Tenían que oírlo todos a la vez, en su cocina, en la cama, sin poder mirarse unos a otros para saber qué cara poner.
            ~ Para eso se inventó la radio.`);
        },
      },
      {
        t: 'Reunir a quien haga falta para volver a emitir', n: 3, en: { npcs: ['sunny', 'benny', 'odile'] }, lista: (g, s) => [['sunny', 'Sunny: el generador'], ['benny', 'Benny: la antena'], ['odile', 'Odile: la caja B']].map(([k, t]) => [t, !!s.d[k]]),
        con: {
          sunny: `
            - Necesito que un generador de 1958 aguante una hora.
            ^r¡Una hora! ¿Sabes lo que me estás pidiendo? ^a¿Cuándo?
            - Esta noche. A las tres.
            ^sEs de noche a las tres.
            - Suele serlo.
            ^lMi padre tenía un transistor en el taller. Le ponía una toalla encima para que no cogiera frío. ^tCuando la emisora se calló, siguió poniéndole la toalla. ^nVoy. Lo arranco yo. Lo arranco a besos si hace falta. Al generador, digo.
            ? Al generador, claro | a
            ? No he dicho nada | b
            =a
            ^v…Claro.
            =b
            ^v¡Pues eso!
            ==`,
          benny: `
            - Benny. Hay una conspiración de verdad.
            ~ Se quedó muy quieto. Bajó la persiana. Puso el cartel de «Vuelvo en cinco minutos» y se sentó en el suelo.
            ^lDilo otra vez.
            - Hay una conspiración de verdad y necesito una antena.
            ^sDoce años con el tablón. ^tDoce años diciéndome mi mujer que era para no pensar en otra cosa. ^nMe dejó, ¿eh? Tenía razón.
            ^r¡Pero había una conspiración!
            - ¿Puedes hacer que se oiga en toda la isla?
            ^eMarsh, puedo hacer que se oiga en las muelas de la gente. ^p¿Quién es? ¿La rusa? ¿Las dos mujeres?
            ~ Se lo dije. Se le fue la cara poco a poco, como cuando baja la marea.
            ^t…Me trajo la leche. Cuando nació mi niña. Con temporal. ^n¿Tú estás seguro?
            - Sí.
            ^tPues entonces me hacen falta treinta metros de cable.`,
          odile: `
            - ¿Dónde esconderías tú una caja que no quieres quemar?
            ^aQué pregunta más bonita. ^nDonde nadie cave. En una tumba con nombre.
            ~ Se puso seria. Le quedaba raro, como un sombrero.
            ^pEl domingo el capitán trajo flores para su mujer. Le ayudé con la lápida, que baila. Me dio las gracias tres veces. ^sHabía tierra encima de la hierba. Yo no dejo tierra encima de la hierba.
            - ¿Por qué no me lo dijiste?
            ^tPorque cuando llegué, en el ochenta y uno, me subió él las maletas. Los ciento siete escalones. No me dejó llevar ni la pequeña. Y pensé: ese hombre es bueno. ^nVen. Trae la pala.
            ~ No tardamos mucho. Estaba a un palmo. Una caja de zapatos, y dentro, una bobina con una B.
            ~ No la había destruido. Doce años y no había podido. La había enterrado con lo que más quería.
            ^lEso es peor, ¿verdad?
            - Mucho peor.`,
        }, run: async (g, k) => { await g.di(k, g.trama.map.c7.pasos[2].con[k]); g.trato(k, 4); g.S.rel[k].hoy = g.S.day; if (k === 'odile') g.gasta(8, 'manos'); },
      },
      { t: 'Estar en Radio Merrow antes de las tres', d: 'Esta noche. Conviene llegar comido y descansado', a: [57.6, -79.3], en: { sala: 'radio', hora: [22, 27] }, h: [22, 27], esp: 'De noche, en la emisora. A partir de las diez. Conviene llegar comido y descansado.', libre: 1, sitio: { vera: 'radio:puerta', sunny: 'radio:cintas', benny: 'radio:mesa', bell: [66.5, 118.8, 0] }, run: (g) => g.cine.emision() },
    ],
  },
  // ================= OCHO =================
  {
    id: 'c8', main: 1, cap: 8, k: 'Capítulo ocho', n: 'El hombre más simpático de la isla', pasos: [
      { t: 'Coger el ferry', d: 'En el pantalán. El capitán está allí, como todas las mañanas', h: [6, 18], esp: 'Por la mañana, en el pantalán.', en: { npc: 'bell' }, sitio: { bell: [20.8, 183.4, 0.2] }, libre: 1, run: (g) => g.cine.ferry() },
      { t: 'Dormir', d: 'Ya está', en: { manana: 1 }, libre: 1, run: (g) => g.cine.epilogo() },
    ],
  },
];
