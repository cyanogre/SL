// Trama principal, capítulos cinco a ocho.
import { gesto } from './pulso.js';
export const T2 = [
  // ================= CINCO =================
  {
    id: 'c5', main: 1, cap: 5, k: 'Capítulo cinco', n: 'Cuarenta minutos de niebla', sig: 'c6', pasos: [
      { t: 'Subir al faro de Punta Merrow', dia: 2, espd: 'El técnico del faro viene dentro de un par de días', antes: { t: 'Ir al faro de Punta Merrow', d: 'La llamada de las 2:50 era de la 101 al faro', en: { zona: [148, 18, 6] }, run: (g) => g.di('~', '~ La puerta del faro estaba cerrada con llave. En el cristal habían pegado una hoja con el sello del servicio de costas.\n~ «Cambio de lámpara dentro de dos días. El técnico abre a primera hora.» Alguien había añadido a lápiz: «Y luego se va una hora a desayunar. Aprovechad para ver las vistas».') }, d: 'La llamada de las 2:50 era de la 101 al faro', en: { sala: 'faro' }, libre: 1, run: (g) => g.piensa('~ El faro es automático desde el setenta y nueve. El último farero se dejó la gorra en el perchero y un tarro de café a medias.\n~ Mi madre había apuntado la llamada de las 2:50. Quería saber si el farero hacía lo mismo. Del teléfono colgaba un lápiz atado con un cordel.') },
      {
        t: 'Leer el diario del faro', en: { it: 'diariofaro' }, run: async (g) => { if (!(await g.lupa.mira('diariofaro', ['niebla', 'margen']))) return false; await g.di('~', '~ Copié el renglón de la barca para enseñárselo a Gus. En la isla sólo hay una barca de Harrow.'); } },
      {
        t: 'Hablar con Gus de aquella noche', en: { npc: 'gus' }, cond: (g) => g.trama.puedeCareo('gus'), casi: '^dNo.\n~ Lo dijo antes de que yo abriera la boca. Necesitaba algo que enseñarle.', run: async (g) => { const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.gus))) return false; g.S.rel.gus.hoy = g.S.day; g.trato('gus', 6); } },
      { t: 'Ir a la tumba cuarenta y uno al caer la tarde', d: 'En el cementerio. Gus ha dicho que avisaría', h: [16.4, 20], esp: 'Gus me ha pedido que espere a que caiga la tarde. A partir de las cuatro y media.', dia: 1, espd: 'Gus ha quedado conmigo mañana, al caer la tarde', en: { zona: [-22.6, 50, 6] }, libre: 1, sitio: { gus: [-20.6, 49.6, -2.2], odile: [-24.4, 49.4, 2.2], nell: [-20.2, 51.6, -2.4], clara: [-24.8, 51.8, 2.4] }, run: (g) => g.cine.nombre() },
      {
        t: 'Pasar por la clínica. Iris quiere verme', dia: 1, esp: 'Dormir. Mañana, a la clínica', en: { npc: 'iris' }, run: async (g) => {
          await g.di('iris', `
            ^nSiéntese. ^pNo, ahí no. Aquí, a mi lado.
            ~ En lugar del tablero había una partida de nacimiento.
            - Ya tengo una.
            ^nÉsta es del registro del continente. ^tLa que le di lleva nuestro sello, pero la rellenó su madre. Reconocí la letra demasiado tarde.
            * pista partida2
            - Lena y Victor.
            ^nÉl estaba casado. A ella, soltera y con una niña, la habrían echado de la radio. ^pAda dijo que la niña era suya.
            - Y la creyeron.
            ^tLimpiaba habitaciones y ya tenía un hijo en otra parte. No creo que les costara mucho.
            ~ Dos de marzo de 1958. Aquel verano del cubo rojo, Clara tenía dos años.
            - Había una cuna.
            ^p¿En el hotel?
            - En la cabaña. Desde el colchón metía la mano entre los barrotes. Le saqué un hilo larguísimo a la sábana.
            ^p¿Estaba Clara en la cuna?
            - No. Por eso pregunté.
            - «Mamá, ¿de quién es la cuna?»
            ~ Llevaba veintiséis años intentando acordarme.
            ^p¿Quién lo oyó?
            - Todos. Comíamos en la cocina del hotel.
            ^p¿Y qué le contestó?
            - Nada. Al día siguiente me metió en el barco.
            - En febrero del cincuenta y ocho vino a vernos dos domingos. Me sentaba en sus rodillas y nos abrochaba a los dos dentro de su abrigo.
            ^pEn febrero habría estado de ocho meses.
            - Yo podía contar lo del abrigo en cualquier momento.
            ~ Iris se quitó los guantes y me puso dos dedos en la muñeca. Esta vez no miró el reloj.
            ^nQuédese el rato que quiera. No tengo a nadie hasta las doce.
            ~ Me quedé hasta las doce menos diez.
            ^pSeñor Marsh. ^nUsted y Clara Lasalle no son parientes. ^iPor si no había caído en eso.
            ~ Había caído. Le dije que no.`); g.trato('iris', 3); g.S.rel.iris.hoy = g.S.day; g.ui.cierra(); await g.trama.orden('hilo clara');
        },
      },
      { t: 'Contárselo a Clara', d: 'En el banco del roble, por la tarde', h: [17, 23], esp: 'Clara sale un rato por la tarde. A partir de las cinco, en el banco del roble.', en: { zona: [8.6, 129, 5] }, libre: 1, sitio: { clara: [8.8, 129.2, 0.6] }, run: (g) => g.cine.bancoClara() },
    ],
  },
  // ================= SEIS =================
  {
    id: 'c6', main: 1, cap: 6, k: 'Capítulo seis', n: 'Dos copas', sig: 'c7', pasos: [
      { t: 'Dormir. Se ha levantado viento', en: { manana: 1 }, libre: 1, d: 'Vera ha dicho que mañana no sale ningún ferry', run: (g) => g.piensa('~ Me despertó la persiana dando golpes. Llovía de lado. Desde la ventana no se veía el mar.\n~ Reconocí los pasos de Clara en el pasillo. Pasó de largo. A la vuelta se paró delante de mi puerta y, cuando ya tenía yo la mano en el picaporte, se fue.') },
      {
        t: 'Bajar a ver qué le pasa a Clara', lluvia: 1, en: { npc: 'clara' }, sitio: { clara: 'hotel:recepcion', lasalle: [null] }, run: async (g) => {
          await g.di('clara', `
            ^sMi padre no ha bajado.
            - ¿Has llamado?
            ^oSiete veces. ^tHasta las nueve no he querido llamarle, por si estaba dormido.
            ~ Probé el picaporte. Estaba cerrado con llave.
            - ¿Y la copia?
            ^kSe la hice el martes. Le puse una etiqueta de las suyas. «Por si pierdo la otra.»
            ~ Clara dejó de buscar en el llavero.
            ^wSe la di a él, Leo. Le di las dos.
            - Voy a buscar algo para abrir.
            ^nVe a ver a Rox. Me abrió una vez el cuarto de la ropa blanca. ^mCorre, por favor.
            ~ Desde la escalera la oí decirle a su padre que iba a entrar yo.`);
        },
      },
      {
        t: 'Pedirle a Rox algo para abrir una cerradura', lluvia: 1, en: { npc: 'rox' }, sitio: { lasalle: [null] }, h: [7, 26], run: async (g) => {
          await g.di('rox', `
            ~ Rox abrió en calcetines, con un jersey de hombre y la cara lavada.
            ^nEstá cerrado, cielo.
            - Es por Victor. No contesta y tiene las dos llaves del despacho dentro.
            ~ Me dejó pasar. De debajo de la barra sacó un estuche de cuero, de los de manicura.
            ^nEran de mi primer marido. ^pDame la mano. No, la derecha.
            ~ Me colocó las ganzúas entre los dedos.
            ^nLa recta, quieta. Con la otra vas probando, sin hacer fuerza. ^pCuando cede lo notas aquí.
            * tool ganzuas
            ~ Me apretó la yema del índice.
            - Gracias.
            ^p¿Dónde está Clara?
            - En la puerta.
            ^xPues métete tú delante, Leo. En cuanto abras.`); g.trato('rox', 2);
        },
      },
      { t: 'Abrir el despacho de Victor', lluvia: 1, en: { sala: 'despacho' }, libre: 1, sitio: { clara: 'hotel:sofa', lasalle: [null] }, run: (g) => g.cine.victor() },
      {
        t: 'Mirar bien el despacho', lluvia: 1, n: 3, en: { it: ['mesavictor', 'caja', 'retratoclara'] }, sitio: { vera: 'despacho:puerta', iris: 'despacho:mesa', clara: [null], lasalle: [null] }, run: async (g, k) => {
          if (k === 'mesavictor' && !(await g.lupa.mira(k, ['copa1', 'copa2', 'gotas']))) return false;
          if (k === 'caja') await g.di('~', '~ La caja fuerte estaba abierta, sin forzar. En el polvo del estante se veía un rectángulo limpio del tamaño de una caja de zapatos.\n~ En el canto, una etiqueta de Victor. Había escrito «Socio» muy a la izquierda, en letra pequeña.\n@vera ^pMire la esquina. De tanto despegarla ya no se sujeta. ^dDejó sitio para el nombre.');
          if (k === 'retratoclara') { if (!(await g.lupa.mira(k, ['borde']))) return false; await g.di('~', '~ Yo conocía ese gesto. Lo había visto muchas veces al otro lado del mostrador.'); }
        },
      },
      {
        t: 'Vestíbulo. Vera ha reunido a todo el mundo', lluvia: 1, en: { sala: 'hotel' }, libre: 1, run: (g) => g.cine.apagon() },
      {
        t: 'Volver a dar la luz desde el sótano', lluvia: 1, d: 'Una trampilla detrás de la escalera del vestíbulo', en: { it: 'cuadroluz' }, cond: (g) => g.S.tools.includes('inglesa'), sitio: { lasalle: [null] }, run: async (g) => { g.ui.cierra(); const m0 = g.mode; g.mode = 'cut'; await g.ui.fade(true, '', 0.5); const pie = async (t) => { await gesto(g, t); g.sfx('step', 'wood'); await g.cine.pausa(0.6); }; await pie('Bajar un escalón'); await pie('Buscar el segundo'); g.sfx('golpes', 0.35); g.susto(0.4); await g.ui.lee(['Estaba suelto. Me lo habían avisado.']); await pie('Bajar otro'); await pie('Bajar el último'); await g.ui.lee(['Toqué algo con el pie. Me agaché. Era una bota de agua.']); await gesto(g, 'Meter la mano', { s: 1.5 }); await g.cine.pausa(1); await g.ui.lee(['Estaba mojada. Y todavía templada.']); await g.ui.fade(false, '', 0.4); g.mode = m0; g.hace('trabaja', 2.4); g.gasta(9, 'manos'); g.sube('manos', 10); await g.cine.pausa(2.4); g.sfx('palanca'); g.S.flags.apagon = 0; g.apagon = 0; await g.di('~', '~ La bombilla parpadeó un poco y se quedó encendida.\n~ Había una mesa, dos sillas y las botas. Alguien las había puesto a secar muy derechas, con las puntas hacia la pared.\n~ Arriba se oyó a todo el mundo decir «ah» a la vez.'); } },
      {
        t: 'Registrar la bodega', lluvia: 1, n: 2, en: { it: ['manifiesto', 'tunel'] }, sitio: { lasalle: [null] }, run: async (g, k) => {
          if (k === 'manifiesto' && !(await g.lupa.mira(k, ['perpetua', 'firmas']))) return false;
          if (k === 'tunel') await g.di('~', '~ Detrás de los barriles había una puerta, y detrás de la puerta un túnel de ladrillo que bajaba hasta el mar. El agua me llegó a los zapatos.\n~ Victor me lo había dicho un día, en el despacho: «Entraba por abajo para no despertar al sereno».\n~ Había un felpudo.');
        },
      },
      {
        t: 'Ver a Vera en la comisaría', lluvia: 1, en: { npc: 'vera' }, sitio: { vera: 'poli:visita', dorian: 'poli:puerta' }, run: async (g) => {
          await g.di('vera', `
            ^fCierre la puerta. ^pHe detenido al señor Wells.
            - No ha sido él.
            ^nYa lo sé.
            ~ Dorian me saludó desde el calabozo con dos dedos. Había doblado el abrigo y lo tenía en las rodillas.
            ^oDiscutió con Victor a las nueve, por el seguro del *Perpetua*. Y el frasco vacío ha aparecido en su maleta. ^eEncima de los calcetines. Ni siquiera debajo.
            - Entonces, ¿por qué lo ha detenido?
            ^qPara que quien puso ahí el frasco se vaya tranquilo a la cama. ^pY para que no le pase nada al señor Wells.
            @dorian ^hHasta me ha dado a elegir la manta. ^nMarsh, ¿tiene usted las fechas de las entregas?
            - De diez años.
            @dorian ^aCon tres o cuatro me conformo. ^nEn la compañía las cotejamos con el libro de amarres, a ver qué barco está en puerto cada vez que llega la mercancía. ¿Lo tienen aquí?
            @vera ^nEn la taquilla del ferry. Mañana le pido la llave a…
            ~ Se le cayó la piruleta de la boca. Rodó por la mesa hasta dar con un termo de café.
            - Son sus iniciales, Vera.
            ~ Apartó el termo con un dedo, despacio, hasta el otro extremo de la mesa.
            ^tMe lo ha traído esta mañana. Para que entrara en calor. ^nMe lo he bebido entero.
            ^nCon dos iniciales no puedo detener a nadie. ^tY en cuanto empiece a hacer preguntas, ¿a quién cree que van a llamar para contárselo?
            - A Lena sí la creerían.
            ^p¿Dice en la cinta quién le dio el parte?
            - En la que tengo yo, no. Habría que oír la de la caja B.
            ~ Se levantó y cerró la persiana del todo.
            ^nDéme dos días. Hasta que afloje el viento, el ferry no sale y él no se aparta de la taquilla. ^tCuando salga, mire usted el libro de amarres.
            - ¿Y mientras?
            ^nNi una palabra al capitán. ^hHaga vida normal, si se acuerda de cómo era.`); g.trato('vera', 4); g.S.rel.vera.hoy = g.S.day;
        },
      },
    ],
  },
  // ================= SIETE =================
  {
    id: 'c7', main: 1, cap: 7, k: 'Capítulo siete', n: 'Las tres y siete', sig: 'c8', pasos: [
      { t: 'Mirar el libro de amarres en la taquilla del ferry', dia: 2, espd: 'El viento tarda un par de días en aflojar', d: 'La caseta de los billetes. Cuando el capitán no esté', sitio: (g) => (g.S.q.c7 && g.S.day - g.S.q.c7.dia < 2 && g.S.hour >= 7 && g.S.hour < 20 ? { bell: [25.6, 136.6, 0.2] } : null), en: { it: 'billetes' }, cond: (g) => Math.hypot(g.vec.list.bell.pos.x - 24.6, g.vec.list.bell.pos.z - 139.4) > 9 || g.vec.list.bell.esp, casi: 1, run: async (g) => { g.ui.cierra(); g.hace('trabaja', 1.6); g.sfx('clac'); await g.cine.pausa(1.6); await g.di('~', '~ A la tercera cedió la cerradura. Lo noté en la yema del índice.'); g.ui.cierra(); if (!(await g.lupa.mira('amarres', ['averia', 'pasaje']))) return false; await g.di('~', '~ «Me pilló en el continente, durmiendo como un bendito.» Me lo dijo poco antes de darme la petaca.\n* pista petaca'); } },
      {
        t: 'Juntarlo todo en la pared de la 307', d: 'Con todos los papeles delante', en: { it: 'papeles307' }, run: async (g) => {
          await g.di('~', '~ Descolgué los partes de mi madre. Al colgar los míos procuré no hacer más agujeros en la pared.\n~ Anoté las tres preguntas que iba a hacerme Vera.');
          const P = [['¿Quién me dijo que aquella noche durmió en el continente?', 'bell', '~ El ferry estuvo tres días seguidos amarrado en Merrow. Lo apuntó el propio Bell.'], ['¿Quién me dijo cuánto duró la niebla?', 'bell', '~ «Cuarenta minutos, ni uno más.» Se lo contaron al llegar con el pan, dijo. Aquella mañana tampoco hubo viaje.', '* hilo continente'], ['¿Quién hace el único aguardiente de ciruela de la isla?', 'bell', '~ Abrí la petaca. La cerré y volví a abrirla. Era lo que había olido en la copa de Victor.', '* hilo socio']];
          for (const [q, r, t] of P) { while (true) { const v = await g.di('~', `~ ${q}\n? Dorian Wells | dorian\n? El capitán Bell | bell\n? Gus Harrow | gus\n? Iris Volkov | iris`); if (v === r) break; g.sfx('no'); g.gasta(3); await g.di('~', '~ Lo puse con chinchetas y lo miré un rato. No encajaba. Lo quité.'); } g.sfx('golpe'); await g.di('~', t); }
          await g.di('~', `
            ~ Las tres veces había escrito August Bell.
            ~ Pensé en bajar a la cocina y contárselo a Nell. Ensayé en voz baja. «Nell, el parte que leyó Lena la noche que salió Tom…» De Tom no pasé.
            ~ Nell tenía una radio en la cocina, encima de los botes de harina.
            ~ Si encontrábamos la caja B y conseguíamos volver a emitir, podría oírselo decir a Lena. Podrían oírlo todos a la vez, a las tres de la mañana.`);
        },
      },
      {
        t: 'Reunir a quien haga falta para volver a emitir', n: 3, cada: 2, espd: 'Falta uno. Mañana, con calma', en: { npcs: ['sunny', 'benny', 'odile'] }, lista: (g, s) => [['sunny', 'Sunny: el generador'], ['benny', 'Benny: la antena'], ['odile', 'Odile: la caja B']].map(([k, t]) => [t, !!s.d[k]]),
        con: {
          sunny: `
            - ¿Aguantará una hora el generador de la emisora?
            ^r¡Si es del cincuenta y ocho! ^p¿Para qué?
            - Vamos a emitir una cinta de Lena. Nombra a tu padre.
            ^s¿Cómo lo llama?
            - Joseph Okafor.
            ^l¡Joseph! ^tAquí todos le llamaban «el de los limones». ^nA Lena le subía una bolsa los viernes.
            ~ Al limpiarse la nariz se dejó una raya negra.
            ^n¿A qué hora?
            - A las tres.
            ^s¡Voy ya! ^c¿Estarás tú todo el rato?
            ? Todo el rato | a
            ? ¿Quieres que esté? | b
            =a
            ^lVale. ^cEs que si se para nos quedamos a oscuras.
            =b
            ^v¡No! O sea, sí. ¡Me da igual! ^aTráete un jersey, que hace frío.
            ==`,
          benny: `
            - Benny, necesito que me montes una antena.
            ^p¿Para escuchar o para que te escuchen?
            - Para que toda la isla oiga a Lena contar lo del *Perpetua*. Esta noche.
            ~ Bajó la persiana y pisó el borde hasta que dejó de verse la calle.
            ^z¿Tenía yo razón? ^gEspera, que voy a llamar a mi mujer.
            ~ Descolgó, se quedó con el dedo en el disco y colgó.
            ^iBueno, luego. ^p¿Quién le dio el parte?
            - Creemos que fue Bell.
            ^a¿El capitán?
            ~ Se le escapó la risa.
            ^eNo, Leo. ^fCuando nació mi niña nos quedamos sin leche. Había temporal y ese hombre cruzó a buscarme un bote. ^nUn bote, ¿eh? En el ferry.
            - Ya.
            ^e¿Cómo que ya?
            ~ Se volvió hacia el tablón de los hilos rojos.
            ^pLo tengo en todas las fotos del muelle. En la tuya también.
            ~ En la mía se le veía el brazo tendido hacia mí.
            ^t¿Tú ves algún hilo que vaya a él?
            - No.
            ^nMe hacen falta treinta metros de cable.`,
          odile: `
            - Odile, ¿ha venido el capitán por aquí estos días?
            ^aEl domingo. A ver a su mujer. ^p¿Por qué?
            - Se han llevado una caja de la emisora. Creo que la tiene él.
            ^p¿Cómo de grande?
            ~ Se lo indiqué con las manos.
            ^nVen un momento. Ten cuidado con Harold.
            ~ Al pie de la tumba de la señora Bell sobresalía un cuadrado de césped.
            ^pLa lápida baila. El domingo lo vi de rodillas y fui a ayudarlo a ponerla derecha. ^kMe pidió que los dejara solos.
            - ¿Y esto estaba así?
            ^dHabía tierra encima de la hierba. Yo nunca dejo tierra encima de la hierba.
            ~ Me dio la pala.
            ^kCava tú. Yo le voy a explicar a ella lo que estamos haciendo.
            * gesto 2.2 Cavar
            ~ A un palmo encontré una caja de zapatos. Odile seguía hablando con la señora Bell cuando levanté la tapa. Dentro había una bobina con una B a lápiz.
            ^sEstá entera.
            - Sí.
            ^p¿Y por qué no la rompió?
            * calla 1.6
            - No lo sé.
            ~ Al terminar me agaché con Odile a recoger, pellizco a pellizco, la tierra que había quedado encima de la hierba.`,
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
