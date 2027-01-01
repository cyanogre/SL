// Vera, Odile y Rox.
const PI = Math.PI;
export const hoy = (g, id, n = 3) => { g.S.rel[id].hoy = g.S.day; g.trato(id, n); };
export const VIDAS1 = {
  // ================= VERA =================
  vera: [
    {
      id: 'v1', n: 'La barca número cuarenta y seis', c: 1, p: 1, pts: 5, ini: `
        ^nMarsh, ¿va usted hacia la Feria?
        - Puedo ir.
        ^pBusco una barca verde. Tengo cuarenta y cinco denuncias por la misma barca.
        - ¿Cuarenta y cinco?
        ^nYa son cuarenta y seis. El señor Pruitt acaba de denunciar otro robo.
        - ¿Y dónde suele dejarla?
        ^nA la sombra, boca abajo. ^oTiene ochenta y un años. Últimamente va a buscarla donde la dejó el día anterior.
        ^pHe mirado hasta la lonja. ¿Sigue usted por el otro lado?
        ? Sí, voy a ver si la encuentro | si
        ? Hoy no voy a poder | no`,
      pasos: [
        { t: 'Buscar la barca verde de Pruitt', d: 'Buscar en la arena de la playa de la Feria', en: { it: 'barcavieja' }, run: (g) => g.di('~', '~ En la playa de la Feria, a la sombra de unos pinos, asomaba un trozo de quilla verde. Levanté la barca lo justo para meter la cabeza.\n~ Debajo había un termo y un papel sujeto con media manzana. En letras grandes, a lápiz, ponía «HE DEJADO LA BARCA AQUÍ».') },
        {
          t: 'Decírselo a Vera', en: { npc: 'vera' }, run: async (g) => {
            await g.di('vera', `
              - En la playa de la Feria. Le he traído esto. Estaba debajo.
              ~ Vera leyó la nota y le dio la vuelta. Yo no había mirado por detrás.
              ^nAquí tiene la lista de la compra. ^aÉsta se la voy a tener que devolver.
              ~ Abrió un cajón. Había un montón de papeles del mismo tamaño, sujetos con una goma.
              - ¿Hace siempre lo mismo?
              ^nSí. Lo de apuntarlo fue idea mía. ^tHe probado a darle una libreta. También la dejó debajo.
              ? ¿Quiere que vaya con él a buscarla? | a
              ? Podría enseñarle las otras notas | b
              =a
              ^s¿Tiene tiempo?
              - Sí.
              ^lPues deje que la vea él primero. ^nDe lejos ve bien.
              * rel vera 2
              =b
              ^nYa se las enseñé una vez. ^tSe pasó un mes en casa. Tuve que ir a decirle que aquí también se nos traspapelan las cosas.
              * rel vera 1
              ==
              ^nTome. Dos dólares. Los deja él para el que la encuentre.
              * money 2`); hoy(g, 'vera');
          },
        },
      ],
    },
    {
      id: 'v2', n: 'R. Q.', c: 2, p: 8, pts: 6, ini: `
        ~ Sin dejar de leer, Vera abrió el cajón de abajo y tanteó en un rincón.
        ^p¿Sabe qué estoy buscando?
        - No veo desde aquí.
        ^nUn mechero de plata que tiré al mar hace dos años. ^iCada vez que me atasco con un informe abro el dichoso cajón.
        - Le apetecerá un cigarrillo.
        ^nTambién. ^pPero el mechero me gustaría recuperarlo.
        - ¿Desde el muelle?
        ^sSí. ^nAl lado de la escalerilla. A las siete de la tarde. Había bajamar.
        ? Voy a preguntar en el muelle | si
        ? Con el tiempo que ha pasado, será difícil | no`,
      pasos: [
        { t: 'Preguntarle a Gus por un mechero de plata', en: { npc: 'gus' }, run: async (g) => { await g.di('gus', `
          - ¿Ha encontrado por aquí un mechero de plata?
          ^nNo.
          ~ Siguió cebando el anzuelo.
          ^p¿Con dos letras?
          - Puede ser.
          ^nSaqué uno de una lubina.
          - Es de la agente Quint.
          ^pYa.
          ~ Se limpió los dedos en el pantalón.
          ^nTráeme tres peces.
          - ¿Por el mechero?
          ^nPor ver qué tal te va con la caña. ^pDa igual el tamaño.`); hoy(g, 'gus', 1); } },
        { t: 'Llevarle tres peces a Gus', d: 'Tengo que pescarlos yo', en: { npc: 'gus' }, cond: (g) => g.tiene({ '*pez': 3 }), casi: '^nFaltan peces, Leo. ^p¿Te queda cebo?', run: async (g) => { for (let i = 0; i < 3; i++) g.take(Object.keys(g.S.inv).find((k) => g.trama.esPez(k))); await g.di('gus', `
          ~ Los fue pasando a su cubo. Al último le abrió la boca con el pulgar.
          ^aÉste se te ha llevado el anzuelo.
          ~ Sacó del impermeable un trapo doblado. Dentro estaba el mechero, recién pulido.
          ^nLe he cambiado la piedra. ^pDile que lo he encontrado hoy.
          * give mechero`); g.trato('gus', 2); } },
        {
          t: 'Devolverle el mechero a Vera', d: 'De noche, junto a la farola de la comisaría', en: { npc: 'vera' }, h: [20, 25], esp: 'Vera sale de noche a la puerta de la comisaría.', sitio: { vera: [47.2, 112.6, 0.3] }, run: async (g) => {
            await g.di('vera', `
              - Dice Gus que estaba dentro de una lubina.
              ^p¿Y dice desde cuándo lo tiene?
              ~ Me entretuve en quitarle una pelusa al trapo. Vera me cogió el mechero de la mano.
              * take mechero
              ^lMire. ^nAquí, debajo de la tapa. R. Q.
              - ¿La erre?
              ^nDe mi padre. Raymond Quint. También era policía. ^aLos jueves tocaba el saxo en un trío. A mí me dejaban entrar a oír el ensayo.
              ~ Pasó la uña por las dos letras.
              - ¿Y cómo fue a tirarlo?
              ^pEl día que dejé de fumar bajé aquí con el paquete. Metí el mechero dentro para que pesara y lo tiré todo junto.
              ^kEn cuanto lo solté me acordé de quién era.
              ~ Al darle a la rueda prendió enseguida. Vera acercó la cara para resguardarlo del viento. La piruleta que llevaba en la boca casi tocaba la llama.
              ? Cuidado, que se derrite | a
              ? No decir nada | b
              =a
              ^s¡Uy!
              ~ Cerró la tapa de golpe. Se quitó la piruleta y me enseñó un lado, un poco caramelizado.
              ^rMe he chamuscado hasta las pestañas. ^pA ver, míreme. ¿Se nota?
              * rel vera 1
              =b
              ~ Cambió la piruleta de lado con la lengua. Estuvimos un rato allí, hasta que cerró la tapa.
              ^aPensé que iba a preguntarme si había vuelto a fumar.
              - Pensé que a lo mejor le apetecía.
              ^kMucho.
              * rel vera 2
              ==
              ^pTengo un disco del trío. Mi padre habla un poco antes de empezar a tocar.
              ~ Volvió a abrir el mechero, sin encenderlo.
              ^iUn día se lo pongo.`); await g.juegos.disco('d4'); hoy(g, 'vera', 4);
          },
        },
      ],
    },
    {
      id: 'v3', n: 'Lo que dijo por teléfono', c: 4, p: 17, pts: 7, ini: `
        ^nA las diez hago la última ronda. Por el muelle.
        - ¿Quiere que vaya?
        ^pQuiero hablar con usted del setenta y cuatro. ^iAquí, en cuanto me siento a esa mesa, me pongo a pedirle cosas.
        ? Nos vemos en el muelle | si
        ? Esta noche no puedo | no`,
      pasos: [
        {
          t: 'Acompañar a Vera en la última ronda', d: 'A partir de las diez de la noche, en el muelle', en: { zona: [20.4, 168, 6] }, libre: 1, h: [21.6, 26], esp: 'A las diez de la noche, en el muelle.', sitio: { vera: [20.6, 168, PI / 2] }, run: (g) => g.cine.cita({ leo: { x: 21.9, z: 170.4, yaw: PI / 2, sit: 0, pose: { look: [0.2, 0.05] } }, con: { vera: { x: 21.9, z: 168.9, yaw: PI / 2, look: [-0.25, 0.05] } }, cam: [[17.6, 2.1, 167.2], [22.4, 1.35, 169.8], 0.015], fin: { x: 20, z: 168 } }, async () => {
            await g.di('vera', `
              ~ Vera alumbró con la linterna el hueco entre dos barcas. La apagó y nos quedamos apoyados en la barandilla.
              ^nLa madrugada del diecinueve de octubre yo estaba de guardia en la centralita de la policía. En la ciudad. ^pTenía dieciocho años. Me dejaban sola a ratos.
              ^nA las cuatro y diez llamó un hombre. «Llamo de Merrow. Ha habido un accidente en la radio. No hace falta que venga nadie.»
              - ¿Le dijo qué había pasado?
              ^bNo. Me dio las gracias por atenderle a esas horas. ^pYo creo que hasta le dije que para eso estábamos.
              ~ Sacó del bolsillo una hoja de papel de copia. La sujeté por las esquinas mientras ella alumbraba con la linterna.
              ^nLea la línea de abajo.
              - «Accidente en la radio. No hace falta que vaya nadie.»
              ^nY al margen, la hora.
              - Las cuatro y diez.
              ^p¿Y a qué hora fue el accidente?
              - No lo pone.
              ^iNo. No se lo pregunté.
              ~ Al soltar el papel me quedó una mancha azul en el pulgar.
              ^pHace dos años nos mandaron vaciar un archivo y encontré esto. ^nEl lunes siguiente pedí el traslado a Merrow. Mi jefe me preguntó si tenía familia aquí.
              ? ¿Qué le dijo? | a
              ? Cogerle la mano | b | labia 2
              =a
              ^nQue sí. ^iMe dio dos días más para la mudanza. De vez en cuando me escribe y me pregunta por mi tía.
              * rel vera 2
              =b
              ~ Tenía la mano fría. Al cabo de un rato me pasó la linterna para poder cogérmela bien.
              ^cUn momento más. ^nLuego tenemos que llegar hasta la punta.
              * rel vera 3
              ==
              ^pAl pedir el traslado estaba segura de que en cuanto volviera a oír la voz iba a reconocerla.
              - ¿Y la ha reconocido?
              ^oSí. ^nA cuatro hombres distintos.`); hoy(g, 'vera', 4);
          }) },
      ],
    },
    {
      id: 'v4', n: 'Vestida de calle', c: 5, p: 26, pts: 7, ini: `
        ^p¿Ha cenado alguna vez en casa de Benny?
        - No. ¿Se come bien?
        ^nRegular. ^c¿Le viene bien a las ocho?
        ~ Se sacó la piruleta de la boca.
        ^uLe estoy invitando a cenar, Marsh. Por si no ha quedado claro.
        ? A las ocho | si
        ? Mejor otro día | no`,
      pasos: [
        {
          t: 'Cenar con Vera en Benny’s', d: 'A partir de las ocho', en: { sala: 'benny' }, libre: 1, h: [19.8, 22.4], esp: 'A las ocho de la noche, en Benny’s.', sitio: { vera: 'benny:tab2', benny: 'benny:caja' }, run: (g) => { const s = g.int.S.benny, p = g.int.punto('benny', 'tab2'), x = p.x - s.cx, z = p.z - s.cz; return g.cine.cita({ sala: 'benny', leo: { x: x + 0.9, z: z + 0.1, yaw: -PI / 2, sit: 1 }, con: { vera: { x: x - 0.5, z, yaw: PI / 2, sit: 1 } }, cam: [[x + 0.6, 1.75, z + 3.1], [x + 0.2, 0.95, z], 0.012], fin: { sala: 'benny', ...{ x: 0, z: 1.4 } } }, async () => {
            await g.di('vera', `
              ~ Estaba sentada de espaldas a la puerta. Pasé de largo y tuve que volver. Llevaba un jersey azul y el pelo suelto.
              ^fMarsh. Aquí.
              @benny ^pOs he puesto aquí detrás. Desde la calle no se ve nada.
              ^nGracias, Benny. ^p¿Nos llevas las hamburguesas a la mesa de la ventana?
              @benny ^s¿A la ventana? ^iClaro. Donde queráis.
              ~ Al primer mordisco se me salió media hamburguesa por detrás. Vera me pasó su servilleta.
              ^p¿En qué está pensando?
              - En que quiere preguntarme algo.
              ^hDónde estuvo ayer de seis a ocho. ^nPero hoy libro.
              - Planchando.
              ^s¿Dos horas?
              ? Con esta humedad no hay quien seque una camisa | a
              ? Mi abuela tardaba más | b
              =a
              ^nCuélguela en el cuarto de baño. Hay un tubo caliente detrás de la puerta.
              - ¿Ha dormido en la 306?
              ^aTres meses. ^p¿Sigue el grifo del lavabo al revés?
              - Me escaldé el primer día.
              ^rYo también.
              =b
              ^p¿Cuántas camisas?
              - Una. Se sentaba a oír la novela entre manga y manga. Yo me sentaba con ella.
              ^r¿La de la familia del médico? ^cLa sigo oyendo.
              ==
              ~ Con el postre, Benny trajo una piruleta en un platillo.
              ^s¿Llevo dos horas sin ella?
              @benny ^nTe la has dejado en la otra mesa. ^pÉsa es nueva. La tuya se ha caído al suelo.
              ~ Al salir, Vera me alisó con el pulgar una punta del cuello de la camisa.
              ^aPues le ha quedado muy bien.`); g.player.st = Math.min(g.maxSt(), g.player.st + 25); g.dinero(-4); hoy(g, 'vera', 4);
          }); } },
      ],
    },
    {
      id: 'v5', n: 'Fuego', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^nHe traído el disco. ^pA las diez cierro la comisaría.
        - Puedo pasar antes.
        ^uDespués, Marsh. ^nLlame en el cristal, que voy a bajar la persiana.
        ? Pasaré después de las diez | si
        ? Vera, esta noche no puedo | no`,
      pasos: [
        {
          t: 'Pasar por la comisaría después de las diez', en: { sala: 'poli' }, libre: 1, h: [21.6, 26], esp: 'Después de las diez de la noche.', sitio: { vera: 'poli:ventana', dorian: [null] }, run: async (g) => {
            await g.conversa(() => g.di('vera', `
              ~ Llamé en el cristal. Vera abrió enseguida. Llevaba el jersey azul.
              ~ En la máquina de escribir había una declaración a nombre de Vera Quint.
              - ¿La de las cuatro y diez?
              ^nSí. He puesto también lo que contesté yo.
              - ¿Se acuerda?
              ^h«Muy bien, señor. Buenas noches.»
              ~ Sacó la hoja, la firmó y la metió en una carpeta.
              ^iHe tenido que hacerla tres veces. En las dos primeras me salía «la telefonista».
              - ¿Y en ésta?
              ^nYo.
              ~ Apartó la máquina para hacer sitio al tocadiscos.
              ^cYa lo he puesto una vez. Hacía años que no lo sacaba de la funda.
              * lamina vera
              ~ Dejó caer la aguja. Un hombre preguntó desde muy cerca si se oía bien y al fondo alguien se echó a reír.
              - ¿Es usted?
              ^s¿Cómo lo ha sabido?
              - Se rió así en casa de Benny.
              * lamina
              ~ Se sacó la piruleta de la boca y la dejó encima del mechero de su padre. Cuando volví a mirarla la tenía muy cerca.
              ^yMe daba un poco de vergüenza que lo oyera.
              ? Besarla | si
              ? Decirle que sólo puedo quedarme un rato | no`), 'vera').then(async (v) => {
              if (v !== 'si') { await g.conversa(() => g.di('vera', '^aPues antes de que se vaya le pongo la de la otra cara, que es la que me gusta.\n~ Acabamos oyendo las dos caras tres veces. A la una, cuando me fui, ya distinguía su risa hasta con los tres tocando.'), 'vera'); hoy(g, 'vera', 3); return; }
              await g.cine.noche('vera', ['Me hice daño con la esquina de la mesa. La segunda vez que me apoyé allí, Vera ya había puesto la mano.', 'Al terminar el disco se oía un golpe muy suave a cada vuelta. Fui a levantar la aguja y Vera me pidió que la dejara, que ya iba ella.', 'La vi descalzarse junto al tocadiscos. Dejó los zapatos uno al lado del otro y al volver tropezó con los míos.', 'Apagó la lámpara. «Un poco más acá», me dijo en la oscuridad.'], ['Me despertó la lluvia contra la persiana. Eran las tres y siete. Vera tenía la cabeza en mi brazo y los ojos abiertos.', '«Leo, ¿está despierto?» Me hice el dormido un momento, por oírle decir otra vez mi nombre.', 'Por la mañana me llevó el café al sofá. En el cristal de la puerta había un papel escrito a máquina que se leía al revés. «Hoy se abre a las diez.»'], { sala: 'poli', sitio: 'visita' }); hoy(g, 'vera', 5);
            });
          },
        },
      ],
    },
  ],
  // ================= ODILE =================
  odile: [
    {
      id: 'o1', n: 'Flores para los que no tienen', c: 3, p: 1, pts: 5, ini: `
        ^pLeo, ¿tú sabes cuáles son los crisantemos?
        - Creo que sí.
        ^aLos hay amarillos, por los caminos. ^nTengo once tumbas a las que nunca viene nadie y me gusta ponerles flores los domingos. ¿Me recoges unos cuantos?
        ? Sí. ¿Cuántos te traigo? | si
        ? Esta semana no voy a poder | no`,
      pasos: [
        { t: 'Recoger cinco crisantemos para Odile', d: 'Crecen en los caminos de la capilla, del cementerio y de los baños', n: 1, en: { npc: 'odile' }, cond: (g) => g.tiene({ crisantemo: 5 }), casi: (g) => `^aA ver, llevas ${g.S.inv.crisantemo || 0}. Necesito cinco.\n^nSi ves alguno con varios capullos en el mismo tallo, coge ése. Así me llega para los once.`, run: async (g) => { g.take('crisantemo', 5); await g.di('odile', `
          ~ Tenía preparados once frascos de mermelada, con dos dedos de agua en cada uno. Me enseñó por dónde cortar los tallos.
          ^gA Harold ponle ése que está un poco cerrado. Le da el sol toda la mañana.
          ~ Le fui llevando los frascos. Delante de cada lápida me presentaba por mi nombre y decía que las flores eran de mi parte.
          - Odile, que te falta una.
          ^n¿La de la tapia? ^aMira por detrás.
          ~ Detrás de la lápida de la tumba cuarenta y uno había un ramo con los tallos atados con un cordel fino.
          ^pFíjate en el nudo. ¿Tú sabrías deshacerlo?
          - No.
          ^nYo tampoco. ^pHe visto a los del muelle hacer uno igual.`); hoy(g, 'odile'); } },
      ],
    },
    {
      id: 'o2', n: 'Quién era Harold', c: 3, p: 8, pts: 6, ini: `
        ^nEl domingo hace veinte años que murió Harold. Quiero tocarle algo. ^p¿Tú crees que le gustaría bailar?
        - Sólo sé que le da el sol por la mañana.
        ^aYa sabes tanto como yo. ^tEn el libro pone «Harold Finch, 1966».
        ^pVoy a preguntar a los mayores. ¿Tú conoces a alguien de aquí que se acuerde de él?
        ? Pregunto yo también | si
        ? Tócale lo que te guste a ti | no`,
      pasos: [
        { t: 'Preguntar por Harold Finch', n: 2, d: 'Hablar con dos personas que pudieran conocerlo en 1966', en: { npcs: ['nell', 'gus', 'bell'] }, lista: (g, s) => [['nell', 'Nell'], ['gus', 'Gus'], ['bell', 'El capitán']].map(([k, t]) => [t, !!s.d[k]]), run: async (g, k) => { await g.di(k, { nell: `
          - ¿Tú te acuerdas de Harold Finch?
          ^nQuita de ahí, que voy a escurrir esto. ^a¿Ves esa mesa? Ahí se sentaba. Me pedía dos cafés y se bebía uno.
          - ¿El otro para quién era?
          ^p«Por si viene», me decía. ^kY yo, en cuanto se le enfriaba, se lo cambiaba por otro. Mira que me regañaba el dueño.`, gus: `
                - Me han dicho que usted pescaba con Harold Finch.
                ^pAl lado.
                - ¿No le gustaba ir con él?
                ^nHablaba.
                ~ Gus recogió un poco de sedal.
                ^aCon los peces. Les pedía perdón al quitarles el anzuelo. ^nLos devolvía todos.`, bell: `
                - ¿Le suena el nombre de Harold Finch?
                ^a¡Hombre, Harold! Veinte años lo tuve aquí los viernes, con su corbata, esperando a que bajara todo el pasaje.
                - ¿Y a quién esperaba?
                ^pLe pregunté una vez. «El viernes que viene, capitán, se la presento», me dijo.
                ^tMe quedé con las ganas. ^n¿Anda usted buscando a esa señora?` }[k]); g.trato(k, 1); g.S.rel[k].hoy = g.S.day; } },
        { t: 'Contarle a Odile quién era Harold', en: { npc: 'odile' }, run: async (g) => { await g.di('odile', `
          ~ Odile había estado preguntando por su cuenta. Nos sentamos junto a Harold y fuimos comparando lo que nos habían contado.
          ^p¿Y al volver del muelle también pedía dos cafés?
          - Parece que sí.
          ^kVeinte años yendo todos los viernes. ^pOye, ¿y si ella vino después del sesenta y seis?
          ~ Se volvió a mirar la entrada del cementerio.
          ^lA lo mejor hasta la conozco. ^p¿A ti qué te ha gustado más de Harold?
          - Lo de pedir perdón a los peces antes de devolverlos al agua.
          ^aA mí también. ^nMira, aquí debajo de la fecha queda sitio. ¿Qué le ponemos?
          ? «El viernes que viene» | a
          ? «Pidió dos» | b
          ? «Devolvió los peces» | c
          =a
          ^l«El viernes que viene.» ^pVoy a tener que hacer la letra un poco más pequeña. ^aSí, cabe.
          * flag harold viernes
          =b
          ^p¿Y se entenderá que eran cafés?
          - Nos lo pueden preguntar.
          ^lEs verdad. ^aA mí me gustaría que vinieran a preguntármelo.
          * flag harold dos
          =c
          ^lYo también quería ponerle eso. ^a¿Sabes dibujar un pez? Hazme uno en un papel, que yo lo copio.
          * flag harold peces
          ==
          ~ Aquella tarde le tocamos un vals. Yo pisaba el fuelle y Odile me iba diciendo cuándo tenía que aflojar.`); hoy(g, 'odile', 4); } },
      ],
    },
    {
      id: 'o3', n: 'Alguien pasa las páginas', c: 5, p: 17, pts: 7, ini: `
        ^pSi te pido que vengas a oírme tocar, ¿puedes entrar sin que se te oiga?
        - Puedo probar.
        ^nEs por el que me pasa las páginas. En cuanto entra alguien, deja de hacerlo.
        - ¿Y si me quito los zapatos?
        ^l¿Harías eso? ^aTe dejo una alfombrilla a la entrada, que el suelo está helado.
        ? Esta noche voy | si
        ? Prefiero no ir | no`,
      pasos: [
        { t: 'Ir a la capilla cuando Odile toque de noche', d: 'Entre las nueve y las doce', en: { sala: 'capilla' }, libre: 1, h: [20.8, 24], esp: 'A partir de las nueve de la noche, en Santa Cecilia.', sitio: { odile: 'capilla:organo' }, run: (g) => { const s = g.int.S.capilla, p = g.int.punto('capilla', 'organo'), x = p.x - s.cx, z = p.z - s.cz; return g.cine.cita({ sala: 'capilla', leo: { x: x + 1.15, z: z + 0.35, yaw: p.yaw - 0.5 }, con: { odile: { x, z, yaw: p.yaw, sit: 1, pose: { sit: 1, arms: [-0.75, -0.06, -0.72, 0, -0.75, -0.06, -0.72, 0, 0.3, 0.3] } } }, cam: [[x - 2.2, 1.9, z + 3], [x + 0.3, 1.1, z], 0.012], fin: { sala: 'capilla', x: 0, z: 1 } }, async () => {
              g.sfx('organo', 196); await g.di('odile', `
                ~ Me quité los zapatos en la puerta y subí los tres peldaños en calcetines. Al lado de Odile no había nadie.
                ~ Estaba acabando la página. Se levantó la esquina de abajo, volvió a caer y por fin pasó la hoja. Odile ya llevaba un compás de la siguiente.
                ^p¿Lo has visto?
                ? Sí | a
                ? Habrá sido el aire | b
                =a
                ^s¿Desde cuándo estás ahí?
                - He llegado un poco antes de que pasara la hoja.
                ^l¡Y yo que creía que te iba a tener que esconder aquí toda la noche!
                =b
                ^nPuede ser. ^pMira la llama de la vela.
                ~ Estaba derecha. Me acerqué un poco más al órgano.
                ^aDesde ahí lo vas a ver mejor.
                ==
                ^nAntes de venir a la isla estuve prometida. Se llamaba Paul. ^aSe sentaba ahí, donde estás tú, y me pasaba las hojas.
                - ¿También llegaba tarde?
                ^rSiempre. No sabía leer música. ^kYo tocaba más despacio al final de la página para avisarle.
                ~ Seguía tocando. Al llegar al último renglón me miró de reojo.
                ^pFíjate. Aquí ya empiezo a ir más despacio. ^iMe sale solo.
                ~ La página pasó un poco tarde. Esta vez vi la marca de un pulgar en la esquina.
                * susto
                ~ Me levanté tan deprisa que el banco dio contra la pared. Odile dejó de tocar.
                - ^xHay alguien aquí.
                ^nSí.
                - Espera.
                ~ Miré detrás del órgano. Pasé la mano por debajo del atril y luego por encima.
                ~ Me sequé el pulgar en el pantalón. Lo puse junto a la marca. El mío era bastante más ancho.
                ^y¿Quieres que encienda la luz de arriba?
                - Sí, por favor.
                ~ Esperé a que volviera a sentarse antes de acercarme otra vez.
                - ¿Qué le pasó a Paul?
                ^kSe cayó de la moto un día que llovía. ^nYo tenía diecinueve años. Nos íbamos a casar en junio.
                ~ Llegó al final de la página y esperó. La hoja no se movió.
                ^cLeo, ¿me la pasas tú?
                ~ Me costó separar las dos hojas. Odile esperó a que lo consiguiera y siguió tocando.
                * rel odile 2`); g.sfx('organo', 262); hoy(g, 'odile', 4);
            }); } },
      ],
    },
    {
      id: 'o4', n: 'Una tarde entre los vivos', c: 5, p: 26, pts: 7, ini: `
        ^p¿Has estado en la feria? ¿Sigue allí el tiovivo?
        - Sí, pero está tapado.
        ^aLa lona se levanta por detrás. ^iLlevo cinco años llegando hasta ahí y luego me da apuro meterme sola.
        - ¿Quieres subirte?
        ^lSí. ^c¿Me acompañas esta tarde? Antes de que anochezca, que quiero ver de qué color son los caballos.
        ? Vamos esta tarde | si
        ? Hoy no me viene bien | no`,
      pasos: [
        { t: 'Llevar a Odile al tiovivo', d: 'En la feria de poniente, por la tarde, antes de que anochezca', en: { zona: [-106.4, 84.6, 8] }, libre: 1, h: [14, 19.4], esp: 'Por la tarde, a partir de las dos.', sitio: { odile: [-103.6, 88.2, -2.4] }, run: (g) => g.cine.cita({ hora: 17.6, leo: { x: -103.2, z: 88.6, yaw: 0.65, y: 0, sit: 0, pose: { look: [0.3, 0.05] } }, con: { odile: { x: -104.5, z: 89.2, yaw: 1.05, look: [0.1, 0] } }, cam: [[-100.4, 1.7, 93.4], [-104, 1.15, 88.6], 0.02], mus: 'dusk', fin: { x: -102, z: 90 } }, async () => {
              await g.di('odile', `
                ~ Odile levantó la lona por detrás y me hizo pasar. Había una fila de caballos blancos con la crin pintada de azul.
                ^s¡Éste tiene el ojo de cristal!
                ~ Le limpió el ojo con la manga. Le faltaban las dos orejas y en el lomo tenía una silla de montar de verdad.
                ^aMe gusta éste.
                ? Súbete, que te doy una vuelta | a
                ? ¿Le ponemos nombre? | b
                =a
                ~ Se sentó de lado, recogiéndose la falda. Tuve que apoyar el hombro en la grupa del caballo de atrás para que aquello empezara a girar.
                ^r¡Leo, agacha la cabeza! ¡La lona!
                ~ La oí reírse toda la vuelta. Cuando llegamos al sitio me faltaba el aliento.
                * st -6
                * rel odile 2
                =b
                ^p¿Te importa que le ponga Leo?
                - No. Es la primera vez que le ponen mi nombre a algo.
                ^a¿De verdad? ^nPues vamos a apuntárselo aquí, donde le falta la pintura.
                * rel odile 2
                ==
                * lamina odile
                ~ Nos sentamos en el borde de la plataforma, con los pies colgando.
                - Se lo he contado a Nell.
                ^p¿Lo de Paul?
                - Lo de las hojas. Me ha preguntado si te las pasaba siempre por el mismo lado.
                ^aPor la derecha.
                - Eso le he dicho. Luego me ha preguntado si tú estabas contenta de que fuera.
                ~ Odile se quedó mirando sus zapatos.
                ^gSí. Mucho.
                - Pues la próxima vez que suba me siento a tu izquierda.
                ~ Odile acercó un poco el pie hasta tocar el mío.
                ^p¿Tú ya tienes billete de vuelta?
                - No.
                ^vEs que por las mañanas, cuando oigo salir el ferry, me quedo pensando si habrás subido. Y hasta que no te veo…
                ~ Se estaba quitando la pintura azul de la manga con la uña.
                - Mañana, cuando lo oigas, llama al hotel. Pide la 306.
                ^s¿A las ocho y media? ¿No estarás dormido?
                - Sí. Tardo un poco en cogerlo.`); hoy(g, 'odile', 4);
            }) },
      ],
    },
    {
      id: 'o5', n: 'El número siguiente', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^vEsta noche he dejado la capilla cerrada. ^nVoy a estar en casa a partir de las nueve.
        - No sé dónde vives.
        ^aEn la casa negra del camino. Llama fuerte. ^cY cuando te diga que empujes, empuja, que yo tiro desde dentro.
        ? A las nueve estoy allí | si
        ? Esta noche no puedo, Odile | no`,
      pasos: [
        { t: 'Llamar a la casa negra después de las nueve', d: 'La casa de Odile, camino de la capilla', en: { it: 'casaodile' }, libre: 1, h: [20.8, 26], esp: 'Después de las nueve de la noche.', sitio: { odile: [-32, 59.6, 2.6] }, run: async (g) => { const v = await g.conversa(() => g.di('odile', `
          ~ Al tercer empujón entré de golpe y Odile me sujetó por las solapas. Llevaba una camisa blanca que le venía grande.
          ^r¡Cuidado! ^vIba a cambiarme.
          - Me gusta la camisa.
          ^aPues me la dejo.
          ~ Junto al teléfono tenía una lista de los muertos del cementerio, por orden de sepultura. Debajo del cuarenta y uno había apuntado «306. Leo».
          - Me has puesto el último.
          ^s¡Ay! ^vEs donde apunto todo. ¿Te molesta?
          - No. Creí que se te había olvidado el número.
          ^cEs que esta mañana he pensado que si llamaba y no contestabas… ^yQué bien que estés aquí.
          ? Besarla | si
          ? Prepararle una infusión | no`), 'odile'); if (v !== 'si') { await g.conversa(() => g.di('odile', '^aHay manzanilla en la lata del té. ^nA mí ponme mucho azúcar, por favor.\n~ Nos sentamos en el escalón con las tazas. Me fue diciendo los nombres de los gatos que pasaban. Al tercero ya tuve que pedirle que volviera a empezar.'), 'odile'); hoy(g, 'odile', 3); return; } await g.cine.noche('odile', ['Al besarla le arrugué la camisa por la espalda. Por encima de su hombro vi que la pared del fondo era de un amarillo muy vivo.', '«La pinté yo —me dijo—. Ven a ver el cuarto.» El cuarto era verde. Me quedé en la puerta hasta que me cogió de la mano.', 'Había una vela en un plato al lado de la cama. Me preguntó si me molestaba la luz y le dije que me gustaba verla.'], ['En mitad de la noche sonó una nota en el órgano de la capilla. Odile levantó la cabeza de mi hombro. Estuvimos un rato escuchando por si seguía.', '—Ése es el fa sostenido —me dijo, y volvió a acomodarse.', 'A las ocho y media sonó la sirena del ferry. Odile alargó el brazo por encima de mí para cerrar la ventana y seguimos durmiendo.'], { sala: 'h306', sitio: 'cama' }); hoy(g, 'odile', 5); } },
      ],
    },
  ],
  // ================= ROX =================
  rox: [
    {
      id: 'r1', n: 'Tres maridos en una caja', c: 2, p: 1, pts: 5, ini: `
        ^nCielo, cuando salgas, ¿me tiras esto al mar? Te invito a dos copas.
        ~ Sacó una caja de debajo de la barra. Dentro había un zapato de hombre. Busqué el otro debajo de una corbata.
        ^aEl otro no está. Lo de debajo es una copa de un campeonato de bolos.
        - ¿Todo del mismo?
        ^nUna cosa de cada marido. ^oLlevo ocho años sacando la caja a la puerta y volviéndola a meter al cerrar.
        ? Dámela, la tiro yo | si
        ? Creo que deberías tirarla tú | no`,
      pasos: [
        { t: 'Llevar la caja al final del muelle', d: 'De noche, que no lo vea nadie', en: { zona: [20, 185, 5] }, h: [19, 27], esp: 'Mejor de noche. A partir de las siete.', run: async (g) => { await g.di('~', `
          ~ Al final del muelle vi que la caja se abría por abajo. Saqué una foto que asomaba por la rendija.
          ~ Rox tendría veinte años. Llevaba el velo de novia enganchado en la antena de un coche y se reía con la boca abierta.
          ? Tirarlo todo | todo
          ? Guardar la foto y tirar lo demás | foto
          ? Volver con la caja | nada
          =todo
          ~ Metí la foto debajo de la copa y lo tiré todo al agua. Al irme aún se veía flotar la corbata de rayas.
          * flag rcaja todo
          =foto
          ~ Me guardé la foto en el bolsillo. La caja se desfondó en el aire y la copa cayó al agua antes que lo demás.
          * flag rcaja foto
          =nada
          ~ Volví a meter la foto por la rendija. Tuve que hacer el camino de vuelta con la caja en brazos.
          * flag rcaja nada
          ==`); if (g.S.flags.rcaja === 'foto') g.ui.toast('Foto de Rox', 'fotorox'); } },
        { t: 'Volver a hablar con Rox', en: { npc: 'rox' }, run: async (g) => { const c = g.S.flags.rcaja; await g.di('rox', { todo: `
          ^p¿La has tirado?
          - Sí. La corbata se ha quedado flotando.
          ^s¿La de rayas?
          - Sólo había una.
          ^kYa.
          ~ Me sirvió las dos copas que me había prometido, una al lado de la otra.
          ^p¿Te importa si me tomo yo una?
          ~ Le acerqué la más llena.
          * rel rox 1`, foto: `
                ^nTe debo dos copas.
                - Espera. Había esto en el fondo.
                ~ Dejé la foto en la barra. Rox se secó las manos en la falda antes de cogerla.
                ^s¡El velo! ^rFuimos hasta la iglesia con la ventanilla bajada. No hubo manera de soltarlo.
                - Estabas muy guapa.
                ^gLa daba por perdida. ^nSujétamela aquí, cielo.
                ~ Salió de la barra para comprobar que detrás de las botellas sólo la vería ella.
                * rel rox 3`, nada: `
                ^e¿Y eso?
                - Había una foto tuya. He pensado que igual querías mirar dentro antes de que…
                ^nYa sé lo que hay dentro.
                ~ Me quitó la caja. La tuvo un rato en brazos.
                ^tQué bien que la hayas traído. ^nMétela ahí, cielo. Con cuidado, que se abre.
                * rel rox 2` }[c]); hoy(g, 'rox'); } },
      ],
    },
    {
      id: 'r2', n: 'La canción que se para', c: 3, p: 8, pts: 6, ini: `
        ~ Rox secaba la barra tarareando la canción. Cuando se calló, se me escaparon un par de notas más.
        ^sA ver, repite eso.
        - No sé qué he hecho.
        ^pHas seguido para arriba. ^nDame una servilleta.
        ~ Dibujó cinco rayas y se quedó con el lápiz en el aire.
        ^tLa noche del baile, en el setenta y cuatro, andaba yo igual, escribiendo en servilletas. ^pLuego lo pasé a limpio y lo guardé en la banqueta del piano.
        - Podrías mirar.
        ^aEn ésa no, cielo. Vendí el piano. Se les cayó del camión en el monte y allí lo dejaron, con la banqueta atada a las patas.
        ? Voy a ver si sigue allí | si
        ? Me parece que no sabría llegar | no`,
      pasos: [
        { t: 'Mirar en la banqueta de un piano perdido en el monte', d: 'Buscar el piano monte adentro, lejos del camino', en: { it: 'pianomonte' }, run: (g) => g.di('~', '~ De la cuerda que sujetaba la banqueta sólo quedaban unas hebras. Tuve que hacer palanca con una piedra para levantar la tapa.\n~ Debajo de un nido vacío había una partitura doblada en cuatro. La tinta había calado hasta el otro lado del papel.\n* give partitura\n~ El último compás estaba en blanco. Debajo, en letra pequeña, ponía «Seguir mañana».') },
        { t: 'Llevarle la partitura a Rox', d: 'Cuando el bar esté tranquilo', en: { npc: 'rox' }, run: async (g) => { await g.di('rox', `
          ~ Rox apartó las copas con el antebrazo y extendió la partitura en la barra.
          * take partitura
          ^pAquí hay dos notas, una encima de otra.
          - Se ha calcado la de la otra cara.
          ^nYa. ^p¿Y si las toco seguidas?
          ~ Se llevó el papel al piano. Al llegar a las dos notas se volvió a mirarme.
          ^s¡Eso es lo que has cantado tú! ^pA ver, ¿era así?
          ~ Me dejó sitio. Busqué las dos notas en el teclado y le toqué el final tal y como yo me lo sabía.
          ^aUn poco más arriba. ^nAhí. Sujétame esta esquina, anda.
          ^p«Seguir mañana.» ^tMe acuerdo de mirar el reloj al escribir eso. Faltaba muy poco para las tres.
          ^nVictor acababa de subir. Pagó una ronda y se tomó su copa ahí, solo. ^kMe pidió algo alegre. Le dije que en cuanto diera con la palabra que me faltaba.
          - ¿Se esperó?
          ^tAl final le canté otra.
          ? Prueba otra vez con las dos notas | a
          ? ¿Qué palabra te faltaba? | b
          =a
          ~ Las tocó despacio. Al repetirlas me apartó la mano del papel.
          ^aTrae el lápiz, que esta vez lo apunto.
          * rel rox 2
          =b
          ^pLa última. Acaba en «¿A qué hora vuelves?» y aún me queda un poco de música.
          - Puedes alargar «vuelves».
          ^nYa lo he probado. ^iMe sale un quejido que da un poco de apuro oírlo.
          * rel rox 2
          ==`); hoy(g, 'rox', 4); } },
      ],
    },
    {
      id: 'r3', n: 'El pianista ha faltado', c: 4, p: 17, pts: 7, ini: `
        ^eAhora me dice el de los seguros que le duele la muñeca. ^pOye, ¿tú te sabes «Medianoche»?
        - De oído. No sé leer música.
        ^nCon que me des la entrada me apaño. ^c¿Me acompañas a las ocho? Sólo ésa.
        ? Vale, te acompaño yo | si
        ? Con gente delante no me atrevo | no`,
      pasos: [
        { t: 'Acompañar a Rox al piano', d: 'En el Medianoche, a partir de las ocho', en: { npc: 'rox' }, h: [19.8, 26], esp: 'Por la noche, a partir de las ocho.', sitio: { rox: 'bar:micro', dorian: 'bar:res4' }, libre: 1, run: async (g) => { await g.conversa(() => g.di('rox', '^nCuando levante el hombro, entras. ^sEspera, que se me cae el tirante. ^aAhora sí.\n~ Bajaron las luces. Tenía las manos húmedas y me las sequé en el pantalón.'), 'rox'); const n = await g.juegos.sesion('d0', 'rox'); await g.conversa(() => g.di('rox', (n > 1 ? `
          ~ Aún estaban aplaudiendo cuando Rox tapó el micrófono con la mano y se inclinó hacia mí.
          ^p¿Cómo sabías que me iba a parar antes del estribillo?
          - Te ha faltado el aire.
          ^i¿Se ha oído?
          - Desde aquí, sí.
          ^gGracias por esperarme. ^aNormalmente tengo que entrar sin respirar.
          * rel rox 3` : `
                ~ Me salté media canción. Rox se echó a reír en el micrófono.
                ^r¡Perdona, cielo! ^iTe he visto ahí tan serio, esperando a que acabara yo también…
                - ¿Me voy?
                ^yNi se te ocurra.
                * rel rox 2`) + `
                ~ Rox se hizo sitio a mi lado en la banqueta.
                @dorian ^a¿Le relevo, señor Marsh? Ya puedo mover los dedos.
                ^nTráenos dos cervezas, Dorian. ^uLeo, ¿te quedas un rato?`), 'rox'); hoy(g, 'rox', 4); } },
      ],
    },
    {
      id: 'r4', n: 'La maleta de Rox', c: 5, p: 25, pts: 7, ini: `
        ~ Me dio a leer una carta. En el margen había sumado el billete y dos noches de hotel.
        ^pEl que firma es un señor que vino en verano. ^iQuiere que vaya a la ciudad a grabar un disco.
        - Rox, qué bien.
        ^aSí, ¿verdad? ^nHe bajado la maleta. Seguían dentro las medias que metí en el setenta y seis.
        - ¿Adónde ibas entonces?
        ^pA una prueba. ^tMe puse a ayudar a un señor que bajaba con una jaula de canarios y acabé acompañándolo al hotel. Perdí el barco.
        ^c¿Vendrás mañana al muelle? Sale a las ocho y media.
        ? Allí estaré | si
        ? Prefiero despedirme aquí | no`,
      pasos: [
        { t: 'Estar en el muelle antes de las ocho y media', d: 'Mañana, con el ferry de las 8:30', dia: 1, h: [6.8, 8.6], esp: 'Mañana por la mañana, antes del ferry de las ocho y media.', en: { zona: [20, 178, 7] }, libre: 1, sitio: { rox: [19.4, 181.4, -0.2] }, run: (g) => g.cine.cita({ hora: 8.2, leo: { x: 19.3, z: 179.8, yaw: 0.35 }, con: { rox: { x: 20.6, z: 180.8, yaw: -2.2 } }, cam: [[16.4, 1.9, 183.6], [20.1, 1.35, 180.2], 0.02], mus: 'dusk', fin: { x: 20, z: 178 } }, async () => { const v = await g.di('rox', `
          ~ La encontré al pie de la pasarela, con un abrigo claro y la maleta en la mano. Le ofrecí llevársela.
          ^nDéjala. ^p¿Tú crees que hago bien?
          ~ En cubierta, un marinero recogía las puntas de la lona que cubría los bancos. Rox miró el reloj de la lonja.
          ^yContéstame pronto, cielo.
          ? Sube, Rox. Quiero oír ese disco | ve
          ? Me gustaría que te quedaras | queda
          ? ¿Tú qué quieres hacer? | tu
          =ve
          ^g¿Te lo comprarías?
          - Sí.
          ^aPues te voy a guardar uno de los que me den a mí. ^cPor si luego no llega hasta aquí.
          * rel rox 2
          =queda
          ^p¿Y eso me lo dices ahora?
          - Me lo acabas de preguntar.
          ^kYa. ^kAnoche, cuando te fuiste, pensé que a lo mejor volvías a decírmelo.
          * rel rox 1
          =tu
          ^nGrabar. ^pPero quiero oír en el disco lo que oigo yo desde el piano. Hasta el ruido que hacéis en la barra.
          - Pídeselo.
          ^i¿Y si me dice que no?
          * rel rox 3
          ==
          ~ Sonó la sirena. Rox subió con la maleta. La vi hablar con el marinero y buscar algo en el bolso. Luego bajó deprisa, de medio lado por los tacones.
          ^nHe abierto un barril esta mañana. ^pSi me voy tres días, ¿quién va a…?
          ~ El marinero le enseñó un sobre blanco desde la cubierta. Rox levantó la mano.
          - Le has dado una carta.
          ^iSí. ^nLe he escrito al del disco que venga él a grabarme al bar. ^pLa llevaba en el bolso por si al llegar aquí…
          - ¿Desde cuándo?
          ^gDesde antes de hacer las cuentas. ^kAnda, llévame esto, que me voy a romper la crisma.
          ~ En la cuesta se abrió uno de los cierres de la maleta. Dentro, sujetas con las dos correas, iban las medias.`); void v; hoy(g, 'rox', 4); }) },
      ],
    },
    {
      id: 'r5', n: 'Después de cerrar', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^p¿Te pasas esta noche a la hora de cerrar?
        - ¿Hay mucho que recoger?
        ^nLo de siempre. ^uQuiero cantarte una cosa a ti solo. Si ves el letrero apagado, entra igual.
        ? Me quedo a recoger contigo | si
        ? Hoy me tendré que ir pronto | no`,
      pasos: [
        { t: 'Estar en el Medianoche a la hora de cerrar', d: 'A partir de las once', en: { sala: 'bar', hora: [22.8, 27] }, h: [22.8, 27], esp: 'Por la noche, a partir de las once.', libre: 1, sitio: { rox: 'bar:barra', dorian: [null], vera: [null], gus: [null] }, run: async (g) => { await g.conversa(() => g.di('rox', `
          ~ Rox se había quitado los zapatos y los había puesto encima de la barra, uno al lado del otro.
          ^p¿Has echado el cerrojo?
          - Sí.
          ^uPues deja la escoba un momento.
          ~ Me tendió un telegrama. «LLEGAMOS MARTES CON EQUIPO. CONFIRME SI DISPONE DE PIANO.»
          - ¿Has contestado?
          ^aSí.
          ~ Me enseñó el resguardo. Había pagado por una sola palabra.
          - «Dos».
          ^rBueno, el otro hay que bajarlo del monte.
          ~ Se echó a reír. A mitad de la risa se tapó la cara con el telegrama.
          ^zCielo, me han dicho que sí.
          ~ Esperé a que lo doblara. Lo guardó dentro de la caja registradora, debajo de los billetes grandes.
          ^nMe han mandado la música en un disco. Sin voz, para que practique. ^uSiéntate.
          ~ Lo puso en la gramola y se subió al taburete de al lado.`), 'rox'); await (await import('./vuelve.js')).vuelve(g); const v = await g.conversa(() => g.di('rox', `
          * lamina rox
          ~ Me sabía tan bien el sitio donde se paraba siempre que había cogido aire para seguir yo.
          ~ Pero lo último no lo había cantado. Me lo había preguntado.
          ^yPara el disco puedo cambiarlo. ^pSi no quieres que se sepa.
          ? Besarla | si
          ? Pedirle que vuelva a cantarla | no`), 'rox'); if (v !== 'si') { await g.conversa(() => g.di('rox', '~ La segunda vez me señaló con el dedo un poco antes del final. Entré a tiempo. A la tercera ya hacíamos cada uno una voz.\n^aBajito, cielo, que a estas horas se oye hasta en la calle. ^gVenga, otra vez.'), 'rox'); hoy(g, 'rox', 3); return; } await g.cine.noche('rox', ['Al besarla oí caer la escoba. Rox se rió un poco y me dijo al oído que ya la recogeríamos mañana.', 'En el rellano me pidió que esperase. La oí abrir la ventana de su cuarto de par en par. «Es que fumo aquí arriba», dijo.', 'Abajo se puso en marcha la gramola. Yo mismo la había desenchufado al acabar la canción. Rox reconoció el disco por el ruido del principio.'], ['Ya medio dormida me preguntó a qué hora tenía que levantarme. Le dije que a ninguna en particular. «Ah, qué bien», dijo, y me acercó un poco más a ella.', 'Por la mañana, desde su almohada, se leía el letrero del bar al revés. EHCONAIDEM.', 'Encontré a Rox en la cocina, con mi abrigo puesto, friendo huevos. Me preguntó cómo los quería y tuve que decírselo dos veces. Seguía sonando el mismo disco.'], { sala: 'bar', sitio: 'barra2' }); hoy(g, 'rox', 5); } },
      ],
    },
  ],
};
