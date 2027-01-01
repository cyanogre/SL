// Trama principal, capítulos uno a cuatro.
const DIA = [7, 19];
export const T1 = [
  // ================= UNO =================
  {
    id: 'c1', main: 1, cap: 1, k: 'Capítulo uno', n: 'Habitación 306', sig: 'c2', pasos: [
      { t: 'Pedir habitación en el Hotel Lasalle', d: 'El edificio del rótulo rojo, al fondo de la plaza', en: { sala: 'hotel' }, libre: 1, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla', lasalle: [null] }, run: (g) => g.cine.entra('clara') },
      { t: 'Subir a la 306', d: 'La escalera del vestíbulo', en: { it: 'escalera' }, pres: 'nell', libre: 1, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla', lasalle: [null] }, run: (g) => g.cine.entra('nell') },
      { t: 'Subir a la 306 y dormir', d: 'La escalera del vestíbulo', en: { it: 'cama' }, libre: 1, sitio: { clara: 'hotel:recepcion', lasalle: [null] }, run: (g) => g.cine.primeraNoche() },
      {
        t: 'Preguntar en recepción quién ha llamado', en: { npc: 'clara' }, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla' }, run: async (g) => {
          await g.di('clara', `
            ^nBuenos días. ^p¿Ha dormido mal? ¿Es el colchón?
            - Quería saber quién llamó anoche a la 307.
            ^nUn momento, que se lo miro. ^s¿Ha dicho la 307?
            ~ Dejó la libreta abierta por la página de ayer.
            ^nEse teléfono está desconectado.
            * susto
            - ^m¿Cómo que desconectado?
            ^nDesde el setenta y cuatro. Cortaron la línea y se llevaron el cable.
            - ^eOiga, lo oí yo. Siete tonos. Lo descolgó alguien y dijo mi nombre.
            ~ Me había apoyado en el mostrador. Le había torcido el tintero y no me había dado cuenta.
            ^s¿Su nombre?
            - «Leo.» Así, preguntando. ¿Quién más tiene llave de ese cuarto?
            ^dNadie. Yo tampoco. Se perdió.
            - Pues hay alguien dentro. Tendríamos que llamar a la policía.
            ~ Clara puso el tintero derecho. Tardó más de lo que hacía falta.
            ^oYa vinieron. Dos veces. La segunda me preguntaron si dormía bien.
            - ^s¿Y usted qué oyó?
            * calla 1.8
            ^iLo suficiente para no dormir en esta planta.
            ~ Cerró la libreta.
            ^nAquí debajo hay una silla, si quiere sentarse. ^dEstá usted blanco.
            ^tSeñor Marsh, ¿qué le han contado de su madre?
            - Que se ahogó.
            - ¿Cómo sabe quién era mi madre? Ayer sólo firmé.
            ^nPorque firmó «Marsh». ^pY Nell baja a la compra a las siete. A las siete y cuarto ya lo sabía hasta el del ferry.
            - Yo no conozco a nadie aquí.
            ^nYa. Eso les da igual. ^tVaya a la comisaría. Pídale el expediente a Vera Quint. ^nY no le ofrezca fuego. ^hEso que lleva en la boca es una piruleta.
            ~ Ya en la puerta me llamó.
            ^cSi va a quedarse unos días… Son seis dólares la noche. ^nPero aquí siempre hay algo roto. Por cada cosa que me arregle le apunto una noche.
            - ¿Y si no arreglo nada y se me acaba el dinero?
            ^tPuedo esperarle dos noches. ^iA la tercera mi padre mira el libro.
            - Entendido.
            ^aDe momento, el reloj de pie. Lleva parado desde que yo tenía dieciséis años. ^nTome, es la caja del encargado.
            * tool caja
            ^nY si se queda a hacerme más cosas, le puedo pagar algo.`); g.S.flags.chapuzas = 1;
        },
      },
      { t: 'Pedir el expediente de mi madre en la comisaría', d: 'Al lado del hotel, el edificio del farol azul', en: { sala: 'poli' }, libre: 1, h: [7, 21], esp: 'La comisaría abre de día. Volver por la mañana.', sitio: { vera: 'poli:mesa', lasalle: [null] }, run: (g) => g.cine.entra('vera') },
      {
        t: 'Arreglar el reloj de pie del hotel', d: 'En el vestíbulo, junto a la escalera', dia: 1, espd: 'El reloj, mañana. El padre de Clara por fin se ha dormido', antes: {
          t: 'Arreglar el reloj de pie del hotel', d: 'En el vestíbulo, junto a la escalera', en: { it: 'relojpie' }, run: async (g) => {
            await g.di('clara', `
              ~ Abrí la caja de herramientas encima de la alfombra. Se cayó una llave inglesa y sonó en todo el vestíbulo.
              ^m¡Chist!
              ~ Clara me miraba desde el mostrador con un dedo en los labios.
              ^kPerdone. ^nEs mi padre. Lleva dos noches sin dormir y se acaba de quedar dormido.
              - ¿En el despacho?
              ^nArriba, en su cama. ^iCon los zapatos puestos. No me he atrevido a quitárselos.
              ~ Miramos los dos al techo. No se oía nada.
              - El reloj puede esperar.
              ^gLleva parado doce años. ^nVenga mañana, ¿quiere? Hoy no le voy a despertar por nada del mundo.
              ~ Recogí las herramientas de una en una. A la llave inglesa le puse el pañuelo debajo.
              ^nSi no sabe qué hacer con el día, en la lonja hay una pizarra. La gente deja dicho lo que le hace falta. ^aAsí le van conociendo.`);
          },
        }, en: { it: 'relojpie' }, libre: 1, sitio: { lasalle: [null], clara: 'hotel:recepcion' }, run: async (g) => {
          if (g.player.st < 10) { await g.piensa('~ No conseguía meter la punta del destornillador en la ranura. Me temblaba la mano. Iba a tener que comer algo.'); return false; } await g.cine.entra('lasalle');
        },
      },
      { t: 'Abrir la 307', d: 'Por la escalera del vestíbulo', en: { sala: 'h307' }, libre: 1, run: (g) => g.piensa('~ Olía a cera de suelos. Me limpié los pies en el felpudo.\n~ Tuve que levantar la maleta de cables que había detrás de la puerta para abrir del todo.') },
      {
        t: 'Registrar la 307', n: 3, en: { it: ['escucha', 'telefono307', 'papeles307'] }, sitio: { clara: [null] }, run: async (g, k) => {
          if (k === 'escucha') await g.di('~', '~ El magnetófono estaba conectado a una segunda centralita. Me puse los auriculares y metí una clavija en el agujero de la 306.\n~ Oí el tono de mi teléfono. Mi madre podía escuchar desde aquí a todos los huéspedes del hotel.\n* pista escuchas');
          if (k === 'telefono307') { if (!(await g.lupa.mira(k, ['auricular', 'agujero']))) return false; await g.di('~', '~ Lo dejé descolgado encima de la mesilla, con el auricular mirando a la pared. ^dMe puse donde pudiera verlo mientras miraba el resto del cuarto.'); }
          if (k === 'papeles307') await g.di('~', '~ En la pared estaban los partes de las llamadas. Reconocí la letra de mi madre en la ge de «urgente», abierta por arriba.\n~ El último era del 19 de octubre de 1974. A las dos y cincuenta había puesto a la 101 con el faro.\n* pista centralita\n~ Hice la resta en el margen. Para llegar a la emisora y matar a Lena le quedaban diecisiete minutos. A pie, por la carretera del norte, se tardaba más de una hora.');
          if (Object.keys(g.S.q.c1.d).length >= 2) { g.ui.cierra(); g.actores = { resto: 1, clara: () => { const p = g.int.punto('h307', 'puerta'); return { ...p, yaw: Math.atan2(g.player.pos.x - p.x, g.player.pos.z - p.z) }; } }; g.sfx('puerta'); await g.cine.pausa(0.6); g.talking = g.talkCam = 'clara'; await g.di('clara', `
            ^s¿Ha forzado la puerta?
            - He usado la llave. Estaba donde dijo su padre.
            ^p¿Dentro del reloj?
            ~ Asentí. Clara se frotó la yema del pulgar.
            ^lDoce años dándole cuerda en octubre. ^kPodía haberle hecho caso alguna vez.
            ~ Se acercó a estirar la colcha por donde me había sentado.
            - ¿La ha hecho usted?
            ^nEl jueves. ^iLa hago todos los años por estas fechas.
            - ¿Y por dónde entra?
            ^nPor la ventana. Hay una cornisa que llega hasta la suya.
            ~ Le tendí la llave. Me cerró los dedos sobre ella.
            ^gAda me hacía la cama a mí. En invierno pasaba la plancha por la sábana de abajo, para que la encontrara caliente. ^iNo sé si usted se acuerda.
            - A mí me la hacía mi abuela.
            - ¿Quién más la conocía?
            ^gNell, la de la cocina. ^nDesayunaba con ella todas las mañanas. ^tEmpiece por ella.
            ~ Clara recogió el auricular y lo puso en su sitio.
            ^pHa dicho al séptimo, ¿verdad?
            - Sí.
            ^tElla siempre dejaba que sonara seis veces. ^nSi vuelve a llamar, espere usted también.`); g.actores = null; g.trato('clara', 2); g.vec.reset(); }
        },
      },
    ], fin: async (g) => { g.S.flags.fin1 = g.S.day; },
  },
  // ================= DOS =================
  {
    id: 'c2', main: 1, cap: 2, k: 'Capítulo dos', n: 'Gente que se acuerda', sig: 'c3', pasos: [
      {
        t: 'Preguntar por Ada a quien la conoció', ini: (g) => { g.S.flags.dorian = 1; }, en: { npcs: ['nell', 'benny', 'rox', 'iris'] },
        // de uno en uno: cada cual manda al siguiente
        cadena: [['nell', 'Preguntarle a Nell por mi madre', 'En la cocina del hotel'], ['benny', 'Preguntarle a Benny qué oía su padre', 'En la tienda'], ['rox', 'Preguntarle a Rox por el vestido', 'En el Medianoche, a partir de las ocho'], ['iris', 'Hablar con la doctora Volkov', 'En la clínica']],
        con: {
          nell: `
            - Nell, ¿mi madre se peleaba mucho con Lena?
            ^nAyer mismo me peleé yo con Clara. ^j¿Tú también te has creído que la mató?
            * dicho nell1
            - Es que ni siquiera me acuerdo de la voz que ponía cuando se enfadaba.
            ~ Nell me quitó la tostada y empezó a rasparle lo negro con el cuchillo.
            ^pA ella no se le quemó una en dieciocho años. ^tQué rabia me daba.
            - ¿Se enfadaba conmigo?
            ^s¿Contigo? ^nTraía las cartas aquí y me las leía antes de mandártelas. «Nell, escucha, a ver si va a pensar que le estoy riñendo.»
            ~ Estuve a punto de contarle lo que le había escrito yo en la última.
            ^nPásate por la tienda y habla con Benny. ^pSu padre no se acostaba sin oír Radio Merrow. Aquella noche también la estaba oyendo.`,
          benny: `
            - Benny, el otro día ibas a contarme algo de tu padre.
            ^pSí. ^i¿Te importa venir aquí detrás? Es que he estado escuchándola otra vez y hay una cosa que a lo mejor me la estoy imaginando.
            ~ Sacó una casete de una caja de fideos. En la etiqueta ponía «Viernes» y debajo, a lápiz, «NO BORRAR».
            ^nMi padre grababa Radio Merrow por las noches. A la semana siguiente grababa encima. ^pÉste fue el último viernes.
            ~ Pulsó una tecla. «Son las dos. Aquí, Radio Merrow.» Una mujer anunció un disco y Benny adelantó la cinta a ratos, con el oído pegado al altavoz.
            ^pFíjate. Ahora dan las tres. Le toca a ella otra vez.
            ~ Terminó el disco. Oí un roce largo, muy cerca del micrófono. Después, durante cuatro minutos, el ruido de fondo de una habitación vacía.
            * pista silencio
            - Vuelve un poco atrás.
            ^s¿Lo has oído?
            ~ Aparté la silla para que pudiera pasar. Benny me cogió del brazo.
            ^s¡Eso! ^pHazlo otra vez.
            - ¿La silla?
            ^lSí. ^bMi padre se la llevó a la policía y le dijeron que eran interferencias. Al final ya le decía yo también que sí, para que lo dejara.
            - ¿Quién más estuvo con mi madre aquella noche?
            ^nRox, la que canta en el Medianoche. ^gLlevaba puesto un vestido que le había arreglado ella. ^aVe a partir de las ocho. Antes no está para nadie.
            ~ Metió la cinta en su caja. Antes de salir me hizo agacharme para mirar por el escaparate.
            ^pEl de la 204, el que toca el piano. Si te pregunta, tú no has oído nada. ^nMe compra el periódico todos los días y lo tira ahí mismo, en esa papelera.`,
          rox: `
            - ¿Puedo preguntarte por el vestido?
            ^pDepende, cielo. ^n¿Vas a querer que te cuente lo del baile o lo de después?
            - No sabía que había un baile.
            ^aPues allí debuté yo. Diecinueve años. Con el vestido que me arregló tu madre. ^pMe puso un imperdible aquí atrás y me dijo que a la vuelta me lo quitaba ella.
            ~ Se tocó un sitio en mitad de la espalda al que apenas llegaba con la punta del dedo.
            ^hAl final tuve que dormir con él puesto.
            - ¿Hasta qué hora estuviste en el hotel?
            ^nHasta que volvió la luz. Con aquella niebla no se podía salir. ^pVictor nos hizo pasar al bar y nos invitó a todos a una copa.
            - ¿Estaba mi madre en el bar?
            ^fNo, Leo. La busqué. ^nMe acuerdo porque fui hasta la barra y oí a Victor discutir con el camarero. Que a su cuenta no, que lo apuntara a la de su socio.
            - Creía que el hotel era de los Lasalle.
            ^pEl hotel sí. ^nYo tampoco sabía que Victor tenía un socio. Y mira que por aquí pasa gente con ganas de hablar.
            * dicho rox1
            ? ¿Llegaste a saber cómo se llamaba? | a
            ? Déjalo. ¿Cuánto te debo? | b
            =a
            ^pLo pregunté al día siguiente, aquí mismo, y se quedó todo el mundo callado. ^tNo lo he vuelto a preguntar. ^nAnda, bébete eso, que llevas un rato dándole vueltas.
            =b
            ^aÉsta te la pago yo. ^tGracias, cielo.
            ~ Me dejó la botella a mano y se fue a atender al otro extremo de la barra.
            * rel rox 1
            ==
            ~ Estaba ya en la puerta cuando me llamó desde la barra.
            ^pLeo. ^tHabla con la doctora. ^nA Lena la vio ella antes que nadie. Y nunca la he oído hablar de eso.`,
          iris: `
            - Ya sé qué quería preguntarle. Cuando llegó usted a la emisora, ¿miró su reloj?
            ^nSí.
            - ¿Y el de la pared?
            ^pTambién. ^nMe pidieron que anotara la hora que marcaba.
            - ¿En la casilla que dice «hora de la muerte»?
            ~ Puso un dedo en la casilla vacía delante del peón. Tenía el guante descosido por la punta.
            ^nSí. Las tres y siete. Copié la hora del reloj de la pared.
            * dicho iris1
            - Y si no se lo hubieran pedido, ¿qué habría puesto?
            ^bTenía veintiún años. Llevaba once días aquí. ^e¿De verdad cree que me acuerdo de lo que habría puesto?
            - Pensé que lo tendría apuntado.
            ~ Retiró el dedo. En todo ese rato no había movido el peón.
            ^p¿Usted guarda los borradores de lo que escribe, señor Marsh?
            - Sí.
            ^nYo también.`,
        }, run: async (g, k) => { await g.di(k, g.trama.map.c2.pasos[0].con[k]); g.trato(k, 2); g.S.rel[k].hoy = g.S.day; },
      },
      { t: 'Hablar con Gus Harrow, el del impermeable', d: 'Al final del muelle, con el impermeable amarillo', en: { zona: [20, 182.6, 6.5] }, pres: 'gus', libre: 1, h: [5, 20], esp: 'De noche el muelle está vacío. Volver con luz.', sitio: { gus: [19.2, 186, 0] }, pose: { gus: 'pesca' }, run: async (g) => { await g.cine.entra('gus'); g.S.rel.gus.hoy = g.S.day; } },
      {
        t: 'Pescar algo y llevárselo a Gus', en: { npc: 'gus' }, cond: (g) => g.tiene({ '*pez': 1 }), casi: '^p¿Y el pez?\n~ Saqué las manos de los bolsillos para que las viera.', d: (g) => (g.tiene({ '*pez': 1 }) ? 'Ya tengo uno' : 'Con F, desde el pantalán o cualquier sitio hondo'), run: async (g) => {
          const { FISHMAP } = await import('./data.js'), k = Object.keys(g.S.inv).find((i) => FISHMAP[i]); g.take(k);
          await g.di('gus', `
            ~ Le quité el anzuelo y se lo di. Gus lo sostuvo un momento en el agua hasta que el pez se le escapó entre las manos.
            - Pensaba que iba a quedárselo.
            ^nNo. ^pPensaba que no ibas a volver.
            ~ Se secó en el pantalón. Me senté a su lado.
            ^kDanny. Mi hijo. Iba en el Perpetua.
            - Lo siento, señor Harrow.
            ^nAquella tarde vino a por un jersey. Le dije que se quedara en tierra. ^bMe dijo que acababan de dar el parte. Mar en calma.
            ~ Me pasó el sedal para que se lo sujetara mientras hacía el nudo.
            ^pSe lo conté a tu madre. Aquí, un día que me trajo sopa. ^tEran días de mucha ayuda. Flores, comida, dinero en un sobre. ^nYo le dije que en este puerto el que más ayuda es el que más debe.
            * dicho gus1
            - ¿Y quién era el que más ayudaba?
            ~ Tiró del sedal para probar el nudo. Me hizo un corte en el dedo.
            ^sSuelta. ^kPerdona, muchacho.
            ~ Me dio un pañuelo. Esperó a que me lo atara.
            ^nVe a la cabaña de tu madre. En la cala de poniente.
            - Estará cerrada.
            ^nClara tiene la llave. ^pDile que te mando yo.`); g.trato('gus', 4); g.S.rel.gus.hoy = g.S.day;
        },
      },
      {
        t: 'Pedirle a Clara la llave de la cabaña', en: { npc: 'clara' }, run: async (g) => {
          await g.di('clara', `
            - Me manda Gus. Dice que tiene usted la llave de la cabaña de mi madre.
            ^p¿Para qué quiere entrar?
            - Quería ver dónde vivía.
            ~ Se sacó del bolsillo un llavero y empezó a separar una llave de las demás. Costaba un poco. Metí la uña para ayudarla.
            ^nSi encuentra ropa en el cuarto pequeño, déjela donde está, por favor. ^iEs mía.
            - ¿Vivía usted allí?
            ^nHasta los dieciséis. Mi padre se quedaba por las noches en el hotel y yo dormía con Ada. ^pBueno, al principio sólo iba a dormir.
            - Luego se quedó.
            ^gSí. ^nAda me crio.
            ~ Dejé de hacer fuerza con la uña y la llave volvió a su sitio.
            - En la cocina, ¿hay una mesa con un cajón a cada lado?
            ^s¿Y usted cómo sabe eso?
            - Tengo un dibujo. Me lo mandó para explicarme cómo se arregla un cajón que se atasca.
            ~ Clara me miró las manos. Luego la cara, como si me la acabaran de cambiar.
            ^sEl de las flechitas. ^gEl de la derecha lo rompí yo.
            - Al pie ponía: «Causa de la avería, una niña de trece años, de pie encima».
            ^a¡Doce! Siempre me ponía uno de más.
            ~ Se tapó la boca. Era la primera vez que la oía reírse.
            ^cPerdone. Es que llevo desde el lunes dándole toallas y es usted el de los sellos.
            - ¿El de los sellos?
            ^nYo echaba sus cartas al buzón. Las de ella. ^tIban a nombre de una señora. De usted no sabía ni el nombre. Le preguntaba quién vivía ahí, y ella decía «un chico que colecciona sellos».
            - No he coleccionado sellos en mi vida.
            ^a¿No? ^pPues yo se los guardaba.
            ~ Nos quedamos los dos mirando el llavero.
            * flag hielo_clara 1
            ^c¿Le importa si le tuteo? Se me hace raro tratar de usted a alguien a quien le he pegado con saliva tantos sobres.
            - Por favor.
            ? ¿Era buena contigo? | a
            ? Lo que me mandaba eran instrucciones. Para arreglar cajones | b
            =a
            ^lSí. ^iMe da apuro decírtelo precisamente a ti.
            - Prefiero saberlo.
            ^tMe cortaba el flequillo torcido y luego se reía ella. ^nTodos los primeros de mes.
            - Yo estuve aquí dos semanas, con siete años. Tú andarías por los dos.
            ^pPues a lo mejor te mordí. Por lo visto mordía.
            * rel clara 2
            =b
            ^tA mí me dijo que no volviera a subirme encima. ^pMe habría gustado que me enseñara a arreglarlo.
            * rel clara 2
            ==
            ~ Le di la vuelta a la anilla para empezar de nuevo. Clara me dejó el llavero entero en la mano.
            ^nToma. Es la larga. ^oCuando salgas, cierra bien la puerta. Hay que tirar un poco hacia ti.
            * give llavero`); g.S.rel.clara.hoy = g.S.day; g.S.flags.cabana = 1;
        },
      },
      { t: 'Entrar en la cabaña de Ada', d: 'Pasado el hotel, camino de la cala de poniente', en: { sala: 'cabana' }, libre: 1, run: (g) => g.piensa('~ En el pasillo había dos perchas de madera, una a la altura de mi cintura. De la más baja colgaba una bufanda de colegio.\n~ Los muebles estaban tapados con sábanas. Al levantar la de la mesa noté un olor a colonia de hombre que se me quedó en los dedos.') },
      {
        t: 'Buscar por la cabaña', n: 2, en: { it: ['cajon', 'bajomesa'] }, run: async (g, k) => {
          if (k === 'cajon') { await g.di('~', '~ Tuve que tirar dos veces del cajón de la derecha. Entre los cubiertos había una linterna y una nota de mi madre. «Por si se va la luz. Acuérdate de sacar las pilas después.»\n~ Desenrosqué el tapón. Las pilas estaban puestas. A una aún le quedaba pegado un trocito del envoltorio.\n~ La encendí. Alumbraba más que la que me había dado Clara a sujetar la noche que llegué.\n* tool linterna'); }
          if (k === 'bajomesa') { await g.di('~', '~ Al agacharme para encajar el cajón vi una tarjeta en el suelo, debajo de la mesa. La cogí por una esquina.\n~ Debajo se veía el rectángulo que había dejado en el polvo, con las letras del relieve marcadas al revés.'); g.ui.cierra(); if (!(await g.lupa.mira('tarjeta', ['nombre']))) return false; await g.di('~', '~ Si el señor Wells seguía en la isla, su nombre estaría en el libro de entradas del hotel.'); }
        },
      },
      { t: 'Mirar el libro de registro del hotel', d: 'Sobre el mostrador de recepción', en: { it: 'libro' }, run: (g) => g.lupa.mira('libro', ['wells', 'margen']) },
      {
        t: 'Tener una charla con el huésped de la 204', en: { npc: 'dorian' }, dia: 1, espd: 'El señor Wells no vuelve hasta mañana por la noche', antes: {
          t: 'Preguntarle a Clara por el huésped de la 204', d: 'En recepción', en: { npc: 'clara' }, sitio: { clara: 'hotel:recepcion', dorian: [null] }, run: (g) => g.di('clara', `
            - ¿El señor Wells está en su cuarto?
            ~ Clara miró el casillero de la 204. La llave estaba colgada, con un papel doblado detrás.
            ^nHa dejado dicho que esta noche no viene. ^p«Mañana toca.»
            - ¿Le toca qué?
            ^gEl piano. En el Medianoche.
            ~ Volvió a doblar el papel por donde estaba.
            ^nVaya por la noche. Por el día no sé dónde se mete. ^iY mire que lo intento.`),
        }, h: [19.4, 23], esp: 'De día no está en su habitación. Buscarlo por la noche en el Medianoche.', sitio: (g) => (g.S.q.c2 && g.S.day - g.S.q.c2.dia < 1 ? { dorian: [null] } : g.S.hour >= 19 || g.S.hour < 1 ? { dorian: 'bar:piano' } : null), d: 'Por la noche, al piano del Medianoche', cond: (g) => g.trama.puedeCareo('dorian'), casi: '^a¿Se le ha olvidado algo, señor Marsh? ^nPerdone que no pare. Me han pedido ésta dos veces.\n~ Me quedé un rato a oírle. De momento no tenía nada más que preguntarle.', run: async (g) => {
          const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.dorian))) return false; g.S.rel.dorian.hoy = g.S.day; g.trato('dorian', 3);
        },
      },
    ],
  },
  // ================= TRES =================
  {
    id: 'c3', main: 1, cap: 3, k: 'Capítulo tres', n: 'El fa sostenido', sig: 'c4', pasos: [
      { t: 'Preguntar en el cementerio por la tumba de más', d: 'Subiendo a la capilla, a la izquierda', dia: 2, espd: 'Odile vuelve dentro de un par de días', antes: { t: 'Preguntar en el cementerio por la tumba de más', d: 'Subiendo a la capilla, a la izquierda', en: { zona: [-10.4, 63.4, 7.5] }, run: (g) => g.di('~', '~ En la verja del cementerio habían colgado un cartón. «Cerrado dos días. Los de dentro ya lo saben. Odile.»\n~ Empujé por si acaso. Tenía la cadena puesta por dentro. Al otro lado, contra un ciprés, había una pala recién lavada.') }, esp: 'Volver al cementerio por la mañana', h: [7, 19], en: { zona: [-10.4, 63.4, 7.5] }, libre: 1, sitio: { odile: [null] }, run: async (g) => { await g.cine.entra('odile'); g.S.rel.odile.hoy = g.S.day; } },
      {
        t: 'Cavar la fosa del jueves', d: 'En el cementerio, la que está a medias', en: { it: 'fosa' }, h: DIA, esp: 'Odile prefiere que cavemos de día', sitio: { odile: [-12.4, 62.6, 2.3] }, run: async (g) => {
          if (g.player.st < 16) { await g.di('~', '~ Apoyé el pie en la pala y me mareé al hacer fuerza. Tendría que comer algo o echarme un rato.'); return false; }
          g.ui.cierra(); g.S.tools.includes('pala') || (g.pala0 = 1); const P = g.player, F = g.G.world.fosa, p0 = P.pos.clone(); await g.ui.fade(true, '', 0.5); P.pos.set(F.x, F.y - F.hondo, F.z - 0.25); P.yaw = 0; g.cut = () => [F.x - 2.3, F.y + 1.9, F.z + 2.9, F.x + 0.1, F.y - 0.1, F.z]; await g.ui.fade(false, '', 0.5); for (let i = 0; i < 3; i++) { g.hace('cava', 2); g.sfx('pala'); await g.cine.pausa(1); g.sfx('pala'); await g.cine.pausa(1); } await g.ui.fade(true, '', 0.5); F.pon(1); P.pos.copy(p0); g.cut = null; g.camara.corta(); await g.ui.fade(false, '', 0.5); g.gasta(16, 'manos'); g.sube('manos', 12, 'cava');
          await g.di('odile', `
            ^aYa puedes salir. ^s¡Uy, qué bien! ¿Has medido el fondo?
            - Con el mango de la pala.
            ^cGracias. Es que el señor Ames es larguísimo y a mí me daba apuro ir a su casa a medirlo.
            ~ Se sentó en el borde y me hizo sitio. Partió una manzana con una navajita y me dio la mitad sin pelar, después de preguntarme cómo la quería.
            * st 8
            - ¿Dónde te guardo la pala?
            ^nLlévatela. Tengo otra en la capilla. ^aCuando quieras venir a ayudarme ya sabes dónde estoy.
            * tool pala
            ~ Le devolví la navaja. Siguió sentada, balanceando los pies.
            ^p¿Tienes que irte ya?
            - No.
            ^a¿Te apetece subir conmigo a Santa Cecilia? ^nQuiero que veas una cosa. En el órgano hay una tecla que no suena, el fa sostenido. En el libro de los ensayos pone que no la toquemos.
            - ¿Desde cuándo?
            ^pOctubre del setenta y cuatro. ^nLo firma una tal A. ^iHe pensado que a lo mejor tú conocías la letra.`); g.dinero(5); g.trato('odile', 3);
        },
      },
      {
        t: 'Buscar la tecla muda del órgano', d: 'Santa Cecilia, ciento siete escalones hacia arriba', en: { it: 'organo' }, h: [8, 23], esp: 'La capilla está cerrada a estas horas.', sitio: { odile: 'capilla:altar' }, run: async (g) => {
          g.ui.cierra(); const ok = await g.juegos.organo(); if (!ok) return false; g.gasta(5, 'manos'); g.hace('trabaja', 2.2); await g.cine.pausa(2.2); await g.di('odile', `
            ~ Odile me sostuvo el tubo mientras lo soltaba. Al inclinarlo para sacarlo de su sitio noté que algo resbalaba por dentro.
            ^s¡Espera, que lo cojo!
            ~ Le cayó en el regazo un paño de cocina con las iniciales del Lasalle. Dentro había una bobina de cinta de siete pulgadas.
            * give bobina
            ^p¿Esto lo envolvió tu madre?
            - Creo que sí. La letra del libro es la suya.
            ~ Volví a colocar el tubo. Odile, desde el banco, me miraba con el dedo puesto en la tecla negra.
            - Dale.
            ~ Sonó tan fuerte que me di con la cabeza en el tubo de al lado.
            ^s¡Ay! ^cPerdona. ^a¿Te quedas un poquito? Quiero oír cómo queda en el himno.
            ~ Lo tocó dos veces. Las dos veces se saltó la nota. A la tercera tuve que señalársela yo.`); g.sfx('organo', 370); g.trato('odile', 2);
        },
      },
      {
        t: 'Oír la bobina en la 307', en: { it: 'escucha' }, sitio: { clara: [null] }, libre: 1, run: (g) => g.cine.bobina() },
      {
        t: 'Estar despierto a las tres con el transistor', antes: { t: 'Preguntarle a Benny por el transistor', d: 'En la tienda. Entiende de radios', en: { npc: 'benny' }, run: async (g) => { await g.di('benny', `
          - Benny, ¿esto tiene arreglo? No coge nada.
          ~ Puse el transistor en el mostrador. Benny no lo tocó.
          ^s¿De dónde lo has sacado?
          - De la 307. Estaba con una nota de mi madre. «A las tres. No te duermas.»
          ~ Fue a echar el cerrojo de la tienda. Se lo pensó y lo volvió a quitar.
          ^nFunciona. ^pEs que no es la hora.
          - ¿La hora de qué?
          ^tLa noche que mataron a Lena yo estaba en la cama. Me acuerdo de la niebla entrando por la ventana. ^kY lo siguiente que me acuerdo es de estar aquí abajo de pie, con el abrigo puesto y la tetera hirviendo. Habían pasado cuarenta minutos.
          - Te quedarías dormido.
          ^e¿Y mi padre también? ¿Y Nell? ¿Y los de la lonja? ^pPregunta por ahí. A todos nos falta el mismo rato. Yo lo llamo la hora perdida. Los demás cambian de tema.
          ~ Le dio la vuelta al transistor con un lápiz.
          ^nPues a las tres de la madrugada vuelve. Se paran los relojes, baja la niebla y no hay nadie por la calle. ^oY esto coge Radio Merrow, que lleva doce años cerrada.
          - ¿Y qué se oye?
          ^nA alguien contando minutos. ^pMi padre decía que están todavía por ahí, cada uno donde lo perdió su dueño. Vas girando la radio. Por donde suene más fuerte, hay uno. Si lo coges, ves lo que pasó.
          - ¿Tú has visto alguno?
          ^iYo a las tres meto la cabeza debajo de la almohada.
          ~ Se acercó tanto que se le empañaron las gafas con mi aliento.
          ^mCuidado con el del farol, el sereno. Los va recogiendo, y si te pilla te vacía los bolsillos. ^nEn el banco de la parada del autobús no puede hacerte nada. Mi padre salió una vez y volvió con eso apuntado en la mano.
          - ¿Y luego qué pasa?
          ^nSe va la niebla y te despiertas en tu cama. Vas a pensar que lo has soñado. ^hMírate los zapatos.
          ~ Me devolvió el transistor envuelto en una bolsa de papel. Había metido también dos pilas y no me las quiso cobrar.`); g.trato('benny', 3); g.S.rel.benny.hoy = g.S.day; } }, d: 'Aguantar hasta las tres, o acostarse y poner el despertador', en: { tres: 1 }, libre: 1, run: (g) => g.hora.primera() },
      {
        t: 'Encontrar la ficha original de la doctora', d: 'En la clínica, los libros del fondo. Sale a mediodía y a media tarde, y echa la llave. Habrá que colarse, o quedarse dentro cuando cierre', dia: 1, espd: 'Dormir. Me temblaban las manos e Iris se habría dado cuenta', en: { it: 'estanteria' }, cond: (g) => g.vec.list.iris.esp !== 'clinica', run: (g) => g.di('~', '~ Sin encender la luz, fui pasando el dedo por los lomos. En la estantería, entre dos tomos de patología, sobresalía una carpeta con la fecha de aquella noche.\n~ La ficha de Lena Marlowe tenía apuntadas dos temperaturas. Más abajo, en la casilla de la hora, se leía a través de una raya fina la primera estimación de la doctora.\n* pista temperatura\n~ «Entre las 2:40 y las 2:55.» Aun tomando la hora más tardía, a las tres Lena ya estaba muerta.') },
      {
        t: 'Preguntarle a Iris qué hora era de verdad', en: { npc: 'iris' }, cond: (g) => g.trama.puedeCareo('iris'), casi: '^p¿Se ha dejado algo? ^nVoy a tener consulta, señor Marsh.\n~ Había gente en la sala de espera. Volvería más tarde.', run: async (g) => { const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.iris))) return false; g.S.rel.iris.hoy = g.S.day; g.trato('iris', 5); } },
      {
        t: 'Enseñarle a Clara la partida', en: { npc: 'clara' }, libre: 1, run: async (g) => { const { muelle } = await import('./clara.js'); await muelle(g); },
      },
    ],
  },
  // ================= CUATRO =================
  {
    id: 'c4', main: 1, cap: 4, k: 'Capítulo cuatro', n: 'La caja B', sig: 'c5', pasos: [
      { t: 'Preguntar cómo se llega a Radio Merrow', d: 'En el taller junto a la lonja tendrán con qué cortar el candado', dia: 2, espd: 'Sunny vuelve al taller dentro de un par de días', antes: { t: 'Preguntar cómo se llega a Radio Merrow', d: 'En el taller junto a la lonja tendrán con qué cortar el candado', en: { zona: [61.6, 141.4, 5.5] }, run: (g) => g.di('~', '~ En la puerta del taller había una nota pegada con esparadrapo. «¡He salido a probar una cosa! ¡Si en dos días no he vuelto, es que funciona!»\n~ Debajo, en pequeño, ponía: «Si es urgente, dadle una patada a la persiana. No sirve de nada, pero a mí me va bien».') }, esp: 'Volver al taller por la mañana', h: [7, 20], en: { zona: [61.6, 141.4, 5.5] }, libre: 1, sitio: { sunny: [null] }, run: async (g) => { await g.cine.entra('sunny'); g.S.rel.sunny.hoy = g.S.day; } },
      {
        t: 'Llevarle una bujía a Sunny', en: { npc: 'sunny' }, cond: (g) => g.S.inv.bujia, casi: '^p¿Todavía no la tienes? ^nBueno, así me da tiempo a limpiarle esto. ^e¡A ti qué te pasa ahora! ^iA ti no, Leo. A ella.', d: (g) => (g.S.inv.bujia ? 'La llevo en el bolsillo' : 'Se compra en Benny’s'), run: async (g) => {
          g.take('bujia'); await g.di('sunny', `
            ^a¡Ésa es! ^nSujétame esto un momento. ¿Ves el agujerito? Pues ahí va la bujía.
            ~ Le costaba enroscarla y me iba explicando en voz baja lo que hacía. Cuando terminó le pedí que me enseñara otra vez dónde saltaba la chispa.
            ^s¿Te interesa? ^r¡Pues espera a verla en marcha! Agarra la cuerda. ^nEn cuanto quite la mano, tira.
            ~ Quitó la mano y tiré.`); g.ui.cierra(); g.hace('trabaja', 1.8); g.gasta(8, 'manos'); g.sube('manos', 10); g.sfx('motor'); await g.cine.pausa(1.9); await g.di('sunny', `
            ^s¡Ahí, ahí! ¡Sigue, bonita, que ya casi…!
            ~ El motor tosió un par de veces y arrancó. Sunny se puso de pie de golpe y por poco nos vamos los dos al agua.
            ^r¡Cuatro días, Leo! ^lEscucha qué bien va.
            ~ Lo dejó un rato al ralentí. Luego lo paró y sacó de debajo del asiento una cizalla enorme.
            ^aTe presento a la Señorita.
            * tool cizalla
            ^pOye, si vas a subir de noche… ^h¿Te sabes la sintonía de Radio Merrow?
            - No.
            ^tMi padre la silbaba. A veces la oigo desde aquí arriba, por la carretera. ^nEspera, te la hago yo, para que la conozcas.`); g.trato('sunny', 4);
        },
      },
      { t: 'Abrir la verja de Radio Merrow', d: 'Al norte, pasado el estanque. Antes hay un derrumbe', en: { ev: 'abre', k: 'valla' }, a: (g) => { const b = g.G.world.barreras; return g.S.flags.b_derrumbe ? [b.valla.e.x, b.valla.e.z] : [b.derrumbe.e.x, b.derrumbe.e.z]; }, libre: 1, run: (g) => g.piensa('~ Tuve que apoyar uno de los mangos de la cizalla en el suelo y echar todo el peso sobre el otro. El candado cayó en la hierba, entre mis zapatos.') },
      { t: 'Entrar en la emisora', en: { sala: 'radio' }, libre: 1, run: (g) => g.piensa('~ Al barrer la mesa con la linterna vi una taza con un cerco de té en el fondo. Del respaldo de la silla colgaba una rebeca. Una manga se había quedado pillada bajo una de las ruedas.\n~ Levanté el haz hasta el reloj de la pared. Las tres y siete.') },
      {
        t: 'Registrar la emisora', n: 3, en: { it: ['relojradio', 'cintas', 'micro'] }, run: async (g, k) => {
          if (k === 'relojradio') { await g.di('~', '~ Descolgué el reloj de la pared. Pesaba menos de lo que parecía.'); g.ui.cierra(); if (!(await g.lupa.mira(k, ['cristal', 'horquilla', 'hora']))) return false; }
          if (k === 'cintas') await g.di('~', '~ Habría unas trescientas cintas, en cajas ordenadas por letras. Entre la A y la C faltaba una caja.\n~ Pasé el dedo por el hueco. Apenas se manchó. A un centímetro de allí, en el canto de la balda, se me hundió la uña en el polvo.\n* pista cajaB\n~ Me agaché para mirar más de cerca. Hasta se veían las marcas de los dedos de quien había sacado la B. Tenía que haber sido este mes. Yo ya había pedido el billete.');
          if (k === 'micro') await g.di('~', '~ Me senté en la silla de Lena. No tuve que mover el micrófono. Me quedaba justo a la altura de la boca.\n* gesto 0 Decir «hola»\n~ Se movió la aguja. Comprobé el interruptor. Estaba apagado.\n* gesto 0 Decirlo otra vez, más bajo\n* calla 1.6\n~ La aguja subió un poco menos.');
        },
      },
      {
        t: 'Salir de la emisora', en: { ev: 'calle', k: 'radio' }, d: 'Se ha encendido una luz ahí fuera', libre: 1, a: (g) => [57.6, -79.3], run: (g) => g.cine.veraRadio() },
      {
        t: 'Hablar con Victor en su despacho', en: { npc: 'lasalle' }, dia: 1, espd: 'Vera me ha dicho que vaya mañana, de tres a seis', h: [14.6, 18], esp: 'Victor está en el despacho de tres a seis de la tarde', sitio: { lasalle: 'despacho:mesa' }, d: 'La puerta al fondo del vestíbulo. De tres a seis de la tarde', cond: (g) => g.trama.puedeCareo('victor'), casi: '^pDisculpe, ¿le he ofrecido ya café? ^iEs que me parece que acaba usted de irse.\n~ Me enseñó la taza que yo acababa de dejar en la mesa. Decidí volver más tarde.', run: async (g) => {
          const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.victor))) return false; g.trato('lasalle', 5); g.S.flags.fin4 = 1;
        },
      },
    ],
  },
];
