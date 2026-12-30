// Vera, Odile y Rox.
const PI = Math.PI;
export const hoy = (g, id, n = 3) => { g.S.rel[id].hoy = g.S.day; g.trato(id, n); };
export const VIDAS1 = {
  // ================= VERA =================
  vera: [
    {
      id: 'v1', n: 'La barca número cuarenta y seis', c: 1, p: 1, pts: 5, ini: `
        Marsh. ^pUsted camina mucho.
        - No tengo coche.
        ^nMejor. Ha vuelto a desaparecer una barca. La roba siempre el dueño. Se llama Pruitt, tiene ochenta y un años y se le olvida dónde la deja.
        - ¿Y qué hace usted?
        ^aAbrir un expediente. Buscarla. Encontrarla. No decirle que ha sido él. ^nEsta vez no la encuentro. Es verde. Boca abajo, seguramente. Le gusta dejarla a la sombra.
        ? La busco yo | si
        ? Tengo cosas que hacer | no`,
      pasos: [
        { t: 'Buscar la barca verde de Pruitt', d: 'Le gusta la arena. Por la playa de la Feria', en: { it: 'barcavieja' }, run: (g) => g.di('~', '~ Verde, boca abajo, a la sombra. Los cangrejos la habían amueblado.\n~ Debajo había un termo, media manzana y una nota: «ESTÁ AQUÍ». La letra temblaba. Se la había escrito a sí mismo y la había dejado en el único sitio donde no podía leerla.') },
        {
          t: 'Decírselo a Vera', en: { npc: 'vera' }, run: async (g) => {
            await g.di('vera', `
              - Estaba en la playa. Debajo había esto.
              ~ Leyó la nota. La cerilla se quedó quieta.
              ^l«Está aquí.»
              ~ Abrió un cajón y la guardó con otras. Había bastantes.
              ^nCuarenta y seis. Las guardo todas. ^pNo son pruebas de nada.
              ? Son pruebas de que alguien las busca | a
              ? Debería decírselo | b
              =a
              ^s…
              ^nNo diga esas cosas en una comisaría. Luego hay que ponerlas por escrito.
              * rel vera 2
              =b
              ^nSe lo dije una vez. Se pasó un mes sin salir de casa. ^tAhora, cuando desaparece la barca, sé que está bien. El día que no la robe, me preocuparé.
              * rel vera 1
              ==
              ^aTenga. Dos dólares de fondos reservados. El fondo es ése.
              * money 2`); hoy(g, 'vera');
          },
        },
      ],
    },
    {
      id: 'v2', n: 'R. Q.', c: 2, p: 8, pts: 6, ini: `
        ~ Tenía el cajón de abajo abierto y buscaba algo que no estaba. Se nota en cómo se mueven las manos.
        ^nNada.
        - No he preguntado.
        ^pUn mechero. De plata. Lo tiré al mar el día que dejé de fumar. Desde el muelle, a las siete de la tarde. ^nFue un gesto muy bueno. Lástima que no me viera nadie.
        - ¿Y ahora lo busca en un cajón?
        ^vUna busca donde hay luz, Marsh.
        ? Preguntaré por ahí | si
        ? El mar no devuelve nada | no`,
      pasos: [
        { t: 'Preguntarle a Gus por un mechero de plata', en: { npc: 'gus' }, run: async (g) => { await g.di('gus', `
              - ¿Ha sacado alguna vez un mechero del agua?
              No.
              ~ Miró el sedal. El sedal le dio la razón.
              ^p…Uno. ^nLo llevaba dentro una lubina. Hace dos otoños. La lubina fumaba, pensé.
              - ¿Lo tiene?
              ^nLo tengo. ^pTres peces. De los que quieras. Me da igual el tamaño. ^nEs por si te ahogas mañana: que hayas aprendido algo.`); hoy(g, 'gus', 1); } },
        { t: 'Llevarle tres peces a Gus', d: 'Pescados por mí. Se nota la diferencia', en: { npc: 'gus' }, cond: (g) => g.tiene({ '*pez': 3 }), casi: '^nTres. ^pSabes contar, ¿no? Escribes libros.', run: async (g) => { for (let i = 0; i < 3; i++) g.take(Object.keys(g.S.inv).find((k) => g.trama.esPez(k))); await g.di('gus', `
              ~ Los miró por los dos lados.
              ^pFeos.
              ~ Metió la mano en el impermeable y sacó algo envuelto en un trapo.
              ^nFunciona. Doce horas dentro de una lubina y funciona. ^aYo a mi edad no puedo decir lo mismo.
              * give mechero`); g.trato('gus', 2); } },
        {
          t: 'Devolverle el mechero a Vera', d: 'Mejor por la noche, cuando esté en la farola de la comisaría', en: { npc: 'vera' }, h: [20, 25], esp: 'Hay cosas que se devuelven de noche.', sitio: { vera: [47.2, 112.6, 0.3] }, run: async (g) => {
            await g.di('vera', `
              - Lo llevaba una lubina.
              ~ No lo cogió enseguida. Lo miró en mi mano como se mira a alguien que ha vuelto muy cambiado.
              * take mechero
              ^t«R. Q.» ^nRaymond Quint. Mi padre. También era policía. Tocaba el saxofón los jueves y volvía oliendo a otras personas. ^aA varias. Era un trío.
              - ¿Por qué lo tiró?
              ^pPorque me lo dejó en herencia con el vicio dentro. Quise tirar una cosa y tiré las dos.
              ~ Lo abrió. Prendió a la primera. La llama le iluminó la cara desde abajo, y por un momento tuve delante a una mujer de treinta años, y no a la policía.
              ~ La cerilla estaba a tres centímetros del fuego.
              ? Sople | a
              ? No decir nada | b
              =a
              ~ Sopló. No sé quién de los dos se rió antes.
              ^aA sus órdenes.
              * rel vera 1
              =b
              ~ La miró arder. La cerró ella sola, con un clic muy limpio.
              ^nGracias por no decir nada. Casi todo el mundo habría dicho algo.
              * rel vera 2
              ==
              ^vTengo un disco suyo. Del trío. Se lo dejo. ^nEs malísimo. No. ^lEs bueno. Por eso no lo pongo.`); await g.juegos.disco('d4'); hoy(g, 'vera', 4);
          },
        },
      ],
    },
    {
      id: 'v3', n: 'Lo que dijo por teléfono', c: 4, p: 17, pts: 7, ini: `
        ^nEsta noche hago la última ronda por el muelle. A las diez. ^pVenga, si no tiene nada mejor.
        - ¿Es una orden?
        ^vEs una frase, Marsh. Acaba en punto.
        ? Allí estaré | si
        ? Esta noche no | no`,
      pasos: [
        {
          t: 'Acompañar a Vera en la última ronda', d: 'A partir de las diez de la noche, en el muelle', en: { zona: [20.4, 168, 6] }, libre: 1, h: [21.6, 26], esp: 'A las diez de la noche, en el muelle.', sitio: { vera: [20.6, 168, PI / 2] }, run: (g) => g.cine.cita({ leo: { x: 21.9, z: 170.4, yaw: PI / 2, sit: 0, pose: { look: [0.2, 0.05] } }, con: { vera: { x: 21.9, z: 168.9, yaw: PI / 2, look: [-0.25, 0.05] } }, cam: [[17.6, 2.1, 167.2], [22.4, 1.35, 169.8], 0.015], fin: { x: 20, z: 168 } }, async () => {
            await g.di('vera', `
              ~ El agua golpeaba los pilotes con mucha paciencia. Vera apagó la linterna.
              ^nEn octubre del setenta y cuatro yo tenía veintidós años y dirigía el tráfico en la ciudad. Llevaba guantes blancos. ^aSe me daba muy bien parar autobuses.
              ^pLa madrugada del diecinueve me tocó centralita. Faltaba gente. Sonó a las cuatro y diez.
              ~ Esperé.
              Era un hombre muy amable. Dijo: «Llamo de Merrow. Ha habido un accidente en la radio. No hace falta que venga nadie». ^nY yo escribí: «Accidente. No hace falta que vaya nadie». ^tCon buena letra. Y seguí con mi noche.
              - No podía saberlo.
              ^eNo. ^nPero podía preguntar la hora. Se lo digo a todo el mundo: pregunte la hora. ^tYo no la pregunté.
              ~ En la bahía sonó una boya.
              Diez años después encontré el papel en un archivo. Mi letra. Tan redonda. ^pPedí el traslado ese mismo lunes. Nadie pide Merrow. Me dijeron: «¿Tiene usted familia allí?».
              ? ¿Y qué les dijo? | a
              ? Cogerle la mano | b | labia 2
              =a
              ^nQue sí.
              * rel vera 2
              =b
              ~ La tenía helada. No la retiró. Miró las dos manos, la suya y la mía, como si fueran objetos perdidos.
              ^v…Está usted obstruyendo una investigación.
              ~ La obstruí un rato más.
              * rel vera 3
              ==
              ^nEsa voz la oigo todos los días, Marsh. No sé de quién es. ^pUn hombre amable. ^sEn esta isla todos son amables conmigo.`); hoy(g, 'vera', 4);
          }) },
      ],
    },
    {
      id: 'v4', n: 'Vestida de calle', c: 5, p: 26, pts: 7, ini: `
        ^vTengo el jueves libre.
        - Hoy no es jueves.
        ^nYa. ^vEs que no sé qué día es, el que tengo libre. No lo había usado nunca.
        ~ Movió la cerilla de un lado a otro. Dos veces.
        ^vBenny hace hamburguesas. Son horribles. ^pA las ocho.
        ? A las ocho | si
        ? Otro día, mejor | no`,
      pasos: [
        {
          t: 'Cenar con Vera en Benny’s', d: 'A partir de las ocho', en: { sala: 'benny' }, libre: 1, h: [19.8, 22.4], esp: 'A las ocho de la noche, en Benny’s.', sitio: { vera: 'benny:tab2', benny: 'benny:caja' }, run: (g) => { const s = g.int.S.benny, p = g.int.punto('benny', 'tab2'), x = p.x - s.cx, z = p.z - s.cz; return g.cine.cita({ sala: 'benny', leo: { x: x + 0.9, z: z + 0.1, yaw: -PI / 2, sit: 1 }, con: { vera: { x: x - 0.5, z, yaw: PI / 2, sit: 1 } }, cam: [[x + 0.6, 1.75, z + 3.1], [x + 0.2, 0.95, z], 0.012], fin: { sala: 'benny', ...{ x: 0, z: 1.4 } } }, async () => {
            await g.di('vera', `
              ~ Tardé en reconocerla. Llevaba un jersey azul y el pelo suelto. Sin la gabardina tenía hombros.
              ^eNo diga nada.
              - No he dicho nada.
              ^vLo ha dicho muy alto.
              @benny ^p¿Mesa para dos? ¿Es una operación encubierta?
              ^nSí.
              @benny ^s…No he visto nada. ^aDos especiales.
              ~ Comimos. Eran, en efecto, horribles. Nos las terminamos.
              ^pEsto, ¿cómo se hace?
              - ¿El qué?
              ^vEsto. Hablar sin sacar nada en claro.
              ? Se empieza por el tiempo | a
              ? Se empieza por la infancia | b
              =a
              ^aLlueve.
              - Mucho.
              ^r…Pues es verdad que funciona.
              =b
              ^aDe pequeña detenía a mis primos. Los tenía en el garaje. ^rMi tía les llevaba la merienda y yo les tomaba declaración.
              ==
              ~ Se había dejado la cerilla en el platillo. Se dio cuenta a mitad del postre. Fue a cogerla y a medio camino la mano cambió de idea y se quedó en la mesa, al lado de la mía.
              ^vLlevo dos horas sin eso. ^sNo me he enterado.
              ~ Al salir me puso bien el cuello del abrigo. No había ninguna hoja. Esta vez no dijo que la hubiera.`); g.player.st = Math.min(g.maxSt(), g.player.st + 25); g.dinero(-4); hoy(g, 'vera', 4);
          }); } },
      ],
    },
    {
      id: 'v5', n: 'Fuego', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^nEsta noche cierro a las diez. ^pLa puerta, digo. La cierro. ^vPero una puerta cerrada no significa que no haya nadie.
        - ¿Es una declaración?
        ^vSin abogado.
        ? Iré | si
        ? Vera… hoy no | no`,
      pasos: [
        {
          t: 'Pasar por la comisaría después de las diez', en: { sala: 'poli' }, libre: 1, h: [21.6, 26], esp: 'Después de las diez de la noche.', sitio: { vera: 'poli:ventana', dorian: [null] }, run: async (g) => {
            await g.conversa(() => g.di('vera', `
              ~ Una lámpara encendida y la persiana bajada. Vera miraba la calle por una rendija. Llevaba el jersey azul.
              ^nHa venido por la acera buena. La que no se ve desde la lonja.
              - Deformación profesional.
              ^vLa mía o la suya.
              ~ Se dio la vuelta. Se quitó la cerilla de la boca, abrió el mechero de su padre y la encendió. Dos años. La miramos arder los dos. La apagó con los dedos.
              ^lYa está. Ahora no tengo nada en la boca.
              ~ Era un hecho. Lo dijo como se dicen los hechos.
              ? Besarla | si
              ? Quedarme sólo un rato | no`), 'vera').then(async (v) => {
              if (v !== 'si') { await g.conversa(() => g.di('vera', '^aTambién vale. ^nSiéntese. Le enseño el expediente más tonto que tengo.\n~ Leímos expedientes hasta la una. Fue una de las mejores noches del año. No es una forma de hablar: lo pensé con el año delante.'), 'vera'); hoy(g, 'vera', 3); return; }
              await g.cine.noche('vera', ['Sabía a madera quemada. Lo escribo aquí porque no sé en qué otro sitio se apunta eso.', 'La gabardina estaba colgada detrás de la puerta. En un momento dado la vi moverse, como si se diera la vuelta por discreción.', 'La radio de la patrulla dijo algo. Vera alargó el brazo, sin mirar, y la apagó. Creo que eso fue lo más serio que hizo aquella noche.', 'La lámpara siguió encendida un rato. Luego no.'], ['Llovió contra la persiana. A las tres y siete me desperté y ella estaba despierta, mirándome como se mira el mar cuando una está de servicio.', '—Leo —dijo. Lo probó otra vez—. Leo.', 'Por la mañana había dos tazas y un papel. «Declaro que he dormido ocho horas. V. Q.» Estaba firmado y tenía sello.'], { sala: 'poli', sitio: 'visita' }); hoy(g, 'vera', 5);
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
        ^p¿Sabes lo que me falta?
        - ¿Qué?
        ^nFlores. La gente trae flores a los suyos, y muy bien. ^tPero hay once que no son de nadie. ^aLes pongo hierba y les digo que es minimalismo. Ya no se lo creen.
        ? ¿Cuántas necesitas? | si
        ? No entiendo de flores | no`,
      pasos: [
        { t: 'Reunir crisantemos para los once de nadie', d: 'Crecen en los caminos de la capilla, del cementerio y de los baños', n: 1, en: { npc: 'odile' }, cond: (g) => g.tiene({ crisantemo: 5 }), casi: (g) => `^aLlevas ${g.S.inv.crisantemo || 0}. Con cinco me apaño. Los deshojo y parecen más.\n^nA los muertos no les importa la cantidad. Les importa si te has agachado.`, run: async (g) => { g.take('crisantemo', 5); await g.di('odile', `
              ~ Las cogió de una en una y les quitó la tierra con el pulgar.
              ^l¿Las has cogido tú? ^sTienes barro en las rodillas. ^aEso es que las has cogido tú.
              ~ Las repartimos. Ella decía un nombre delante de cada piedra. Se los había puesto ella: Harold, la Señora del Sombrero, Tres Hermanos (era uno solo, pero muy ancho).
              - ¿Cómo sabes lo del sombrero?
              ^pPor cómo crece la hierba. ^rEs mentira. Me lo invento. Pero alguien tenía que inventárselo.
              ~ Al llegar a la cuarenta y uno se paró.
              ^nA ésta ya le traen. No sé quién. Flores de las buenas, con un nudo raro. ^pDe marinero.`); hoy(g, 'odile'); } },
      ],
    },
    {
      id: 'o2', n: 'Quién era Harold', c: 3, p: 8, pts: 6, ini: `
        ^nHarold cumple veinte años de muerto el domingo. ^pY no sé nada de él. Ni si le gustaba la música que le pongo.
        - ¿No hay papeles?
        ^nUn nombre y una fecha. Harold Finch, 1966. ^tVeinte años tocándole en re menor y a lo mejor era de mayor.
        Los viejos tienen que acordarse. ^vA mí no me cuentan nada. Creen que tomo medidas.
        ? Yo les pregunto | si
        ? Déjalo descansar | no`,
      pasos: [
        { t: 'Preguntar por Harold Finch', n: 2, d: 'A los que tienen edad de acordarse. Con dos basta', en: { npcs: ['nell', 'gus', 'bell'] }, lista: (g, s) => [['nell', 'Nell'], ['gus', 'Gus'], ['bell', 'El capitán']].map(([k, t]) => [t, !!s.d[k]]), run: async (g, k) => { await g.di(k, { nell: `
              - ¿Se acuerda de un tal Harold Finch?
              ^aHarold. ^lVenía todos los días a la misma mesa y pedía dos cafés. Uno se lo tomaba y el otro no.
              - ¿Para quién era?
              ^pPara nadie. Un día se lo pregunté. Me dijo: «Por si viene». ^nVeinte años. No vino. Yo el segundo se lo hacía igual de caliente.`, gus: `
              - Harold Finch.
              ~ Se le ablandó un poco el impermeable.
              ^pPescaba fatal. ^nLos sacaba, les pedía perdón y los volvía a echar. ^aUna vez tardó tanto en pedirle perdón a uno que hubo que echárselo a cubos.`, bell: `
              - ¿Conoció a Harold Finch?
              ^r¡Harold! ¡Claro! Todos los viernes en el muelle, con corbata. A esperar el ferry. ^pBajaba todo el mundo y él se quedaba mirando la pasarela un ratito. Luego me decía: «El viernes que viene, capitán».
              ^tYo le decía que sí. ^nQué iba a decirle.` }[k]); g.trato(k, 1); g.S.rel[k].hoy = g.S.day; } },
        { t: 'Contarle a Odile quién era Harold', en: { npc: 'odile' }, run: async (g) => { await g.di('odile', `
              ~ Se lo conté. Los dos cafés, los peces, la corbata de los viernes. Escuchó sin hacer ninguna broma. No se la había visto no hacer desde que la conocía.
              ^tEsperaba a alguien.
              - Veinte años.
              ^lY yo diciéndole todas las mañanas que no viene nadie nuevo. ^sTodas las mañanas, Leo. Se lo digo todas las mañanas.
              ~ Se sentó en el suelo, al lado de la piedra. Me senté al otro lado.
              ^p…¿Qué le ponemos? Le falta una frase.
              ? «El viernes que viene» | a
              ? «Pidió dos» | b
              ? «Devolvió los peces» | c
              =a
              ^l«El viernes que viene.» ^aEs lo más optimista que hay en todo el cementerio.
              * flag harold viernes
              =b
              ^l«Pidió dos.» ^tEs perfecta. La va a leer una persona al año y se va a tener que sentar.
              * flag harold dos
              =c
              ^r«Devolvió los peces.» ^lEso es una vida entera. Yo firmaba.
              * flag harold peces
              ==
              ~ Aquella tarde, en la capilla, tocó algo que no le conocía. Estaba en mayor. Pisé el fuelle yo.`); hoy(g, 'odile', 4); } },
      ],
    },
    {
      id: 'o3', n: 'Alguien pasa las páginas', c: 5, p: 17, pts: 7, ini: `
        ^pHoy he tocado mal a propósito. ^nPara ver si se quejaba.
        - ¿Quién?
        ^aEl que me pasa las páginas. ^pLlega siempre un segundo tarde. Empezó hace años. No le he dicho nada, por si le da vergüenza. ^vVen esta noche. Quiero saber si lo ves tú o si estoy sola.
        ? Voy | si
        ? Eso prefiero no verlo | no`,
      pasos: [
        { t: 'Ir a la capilla cuando Odile toque de noche', d: 'Entre las nueve y las doce', en: { sala: 'capilla' }, libre: 1, h: [20.8, 24], esp: 'A partir de las nueve de la noche, en Santa Cecilia.', sitio: { odile: 'capilla:organo' }, run: (g) => { const s = g.int.S.capilla, p = g.int.punto('capilla', 'organo'), x = p.x - s.cx, z = p.z - s.cz; return g.cine.cita({ sala: 'capilla', leo: { x: x + 1.15, z: z + 0.35, yaw: p.yaw - 0.5 }, con: { odile: { x, z, yaw: p.yaw, sit: 1, pose: { sit: 1, arms: [-0.75, -0.06, -0.72, 0, -0.75, -0.06, -0.72, 0, 0.3, 0.3] } } }, cam: [[x - 2.2, 1.9, z + 3], [x + 0.3, 1.1, z], 0.012], fin: { sala: 'capilla', x: 0, z: 1 } }, async () => {
              g.sfx('organo', 196); await g.di('odile', `
                ~ Tocaba sin mirar el papel. La vela de encima del órgano no se movía. La página sí.
                ~ Primero se levantó una esquina. Despacio, con mucho cuidado, como la levantaría alguien que lleva años ensayándolo. Luego pasó.
                ~ Un segundo tarde.
                ^s…¿Lo has visto?
                ? Sí | a
                ? Ha sido el aire | b
                =a
                ^t¿De verdad? ^l¿No me lo dices porque soy yo?
                - Llega tarde.
                ^r¡Llega tarde! ^l¡Lo has visto!
                =b
                ~ No había aire. Lo sabíamos los dos. Lo sabía hasta la vela.
                ^aEres muy mal mentiroso. ^lGracias.
                ==
                ^nCuando tenía diecinueve años estuve prometida. Se llamaba Paul. No sabía leer música. ^aFingía. Miraba los puntos muy serio y pasaba la hoja cuando le parecía.
                ^tSiempre un segundo tarde.
                ~ No dejó de tocar mientras lo decía.
                Iba en moto. Llovía. ^nNo hay nada más. Lo de los muertos es que cabe en dos frases.
                - Por eso ralentizas.
                ^tPor eso ralentizo. ^pPero hoy te he visto ahí de pie, y por primera vez no he ralentizado. ^vY ha llegado a tiempo.
                ~ La siguiente página no se movió. Esperamos. Odile me miró. Miró la hoja.
                ^v¿Puedes tú?
                ~ La pasé. Un segundo tarde. No sé leer música.
                * rel odile 2`); g.sfx('organo', 262); hoy(g, 'odile', 4);
            }); } },
      ],
    },
    {
      id: 'o4', n: 'Una tarde entre los vivos', c: 5, p: 26, pts: 7, ini: `
        ^nLlevo cinco años en esta isla y no he ido nunca a la feria.
        - Está cerrada.
        ^aPor eso me atrevo. ^vLos sitios donde la gente se lo pasa bien me dan un poco de apuro. Me miro las manos y pienso que se me nota. ^pLlévame. Al tiovivo. Antes de que anochezca.
        ? Te llevo | si
        ? Hoy no puedo | no`,
      pasos: [
        { t: 'Llevar a Odile al tiovivo', d: 'En la feria de poniente, por la tarde, antes de que anochezca', en: { zona: [-106.4, 84.6, 8] }, libre: 1, h: [14, 19.4], esp: 'Por la tarde, a partir de las dos.', sitio: { odile: [-103.6, 88.2, -2.4] }, run: (g) => g.cine.cita({ hora: 17.6, leo: { x: -103.2, z: 88.6, yaw: 0.65, y: 0, sit: 0, pose: { look: [0.3, 0.05] } }, con: { odile: { x: -104.5, z: 89.2, yaw: 1.05, look: [0.1, 0] } }, cam: [[-100.4, 1.7, 93.4], [-104, 1.15, 88.6], 0.02], mus: 'dusk', fin: { x: -102, z: 90 } }, async () => {
              await g.di('odile', `
                ~ Levantamos la lona por una esquina. Debajo había un caballo con la boca abierta, como si lo hubiéramos pillado a media palabra.
                ^s…Hola.
                ~ Le puso la mano en el cuello, igual que se la ponía a las piedras.
                ^aEstá frío. ^pEstoy acostumbrada. ^r¡Pero éste tiene ojos!
                ? Súbete | a
                ? ¿Le ponemos nombre? | b
                =a
                ~ Se subió de lado, con el vestido negro y las botas de cavar. No giraba. Le di yo la vuelta al tiovivo, empujando, una vuelta entera. Pesaba como un año.
                ^r¡Más! ^l¡No, para, que me gusta!
                * st -6
                * rel odile 2
                =b
                ^aHarold. ^rNo. Éste se merece uno de los que no se han muerto. ^v¿Leo?
                - Ese ya está cogido.
                ^vYa lo sé.
                * rel odile 2
                ==
                ~ Se quedó mirando el sitio donde habían estado las luces.
                ^t¿Sabes qué me pasa? Que yo a los muertos sé cómo tratarlos. No se van. ^pTú sí puedes irte. Hay ferry a las ocho y media todos los días.
                - No madrugo tanto.
                ~ Tardó en reírse. Cuando lo hizo salieron dos gaviotas de debajo de la lona.
                ^vTe has manchado de negro. ^aAhora se te nota a ti también.`); hoy(g, 'odile', 4);
            }) },
      ],
    },
    {
      id: 'o5', n: 'El número siguiente', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^vEsta noche no toco.
        - ¿Estás enferma?
        ^nEstoy viva. ^vEs otra cosa. Se me nota aquí.
        ~ Se señaló un sitio cualquiera. El codo, creo.
        ^vMi casa es la negra. La puerta se atasca. Hay que empujar como si supieras lo que haces.
        ? Empujaré | si
        ? Odile… esta noche no | no`,
      pasos: [
        { t: 'Llamar a la casa negra después de las nueve', d: 'La casa de Odile, camino de la capilla', en: { it: 'casaodile' }, libre: 1, h: [20.8, 26], esp: 'Después de las nueve de la noche.', sitio: { odile: [-32, 59.6, 2.6] }, run: async (g) => { const v = await g.conversa(() => g.di('odile', `
              ~ Empujé como si supiera lo que hacía. La puerta no se dejó engañar. Odile abrió desde dentro.
              ~ No iba de negro. Llevaba una camisa blanca que le quedaba grande. Parecía el negativo de sí misma.
              ^vEra eso o el vestido de los entierros buenos.
              - Te sienta bien.
              ^p¿Sabes que tengo una lista de todos los que hay ahí fuera, numerados? ^nEl último es el ciento doce. Alguien va a ser el ciento trece. ^tAntes lo pensaba y me quedaba tranquila.
              ^lHoy lo he pensado y me ha dado prisa.
              ? Besarla | si
              ? Prepararle una infusión | no`), 'odile'); if (v !== 'si') { await g.conversa(() => g.di('odile', '^aManzanilla. ^nLo más parecido a la muerte que se puede beber. ^lGracias, Leo.\n~ Nos la tomamos en el escalón, viendo pasar a los gatos. Contó once. Los llamó a todos por su nombre.'), 'odile'); hoy(g, 'odile', 3); return; } await g.cine.noche('odile', ['La casa por dentro era de colores. Todas las paredes. Nadie lo sabía. «Es un secreto —dijo—. Tengo una reputación.»', 'Tenía callos en las palmas y no los escondió. Los míos eran más nuevos. Los comparamos. La comparación se fue alargando.', 'Apagó las velas con los dedos, una por una, contando. Al llegar a la última me preguntó si me importaba dejarla. Dije que no.'], ['Fuera, el órgano de la capilla dio una nota. Una sola, en mayor. Odile dijo, con la cara en mi hombro:', '—Es Paul. Dice que adelante.', 'A la mañana siguiente le conté los lunares de la espalda. Me pidió el total. Lo apuntó en la lista, al lado del ciento trece, y luego tachó el ciento trece.'], { sala: 'hpon', sitio: 'cama' }); hoy(g, 'odile', 5); } },
      ],
    },
  ],
  // ================= ROX =================
  rox: [
    {
      id: 'r1', n: 'Tres maridos en una caja', c: 2, p: 1, pts: 5, ini: `
        ^nTe pago dos copas si me tiras una caja al mar.
        ~ La sacó de debajo de la barra. Una caja de botellas. Dentro había una corbata, un trofeo de bolos y un zapato.
        - ¿Uno?
        ^aEl tercero se fue deprisa. ^nTres maridos. Lo que dejaron. Llevo ocho años diciendo que la tiro. ^pLlego hasta la puerta y me acuerdo de que tengo algo en el fuego.
        ? Yo la tiro | si
        ? Eso debes hacerlo tú | no`,
      pasos: [
        { t: 'Llevar la caja al final del muelle', d: 'De noche, que no lo vea nadie', en: { zona: [20, 185, 5] }, h: [19, 27], esp: 'Mejor de noche. A partir de las siete.', run: async (g) => { await g.di('~', `
              ~ El final del muelle. La caja pesaba lo que pesan tres hombres que no están.
              ~ La abrí antes. No debía. Debajo de la corbata había una foto: Rox, con veinte años y un velo torcido, muerta de risa.
              ? Tirarlo todo | todo
              ? Tirarlo y quedarme la foto | foto
              ? No tirar nada | nada
              =todo
              ~ Flotó un poco. La corbata fue la última. Se despidió con la punta, muy elegante.
              * flag rcaja todo
              =foto
              ~ Los bolos se hundieron a la primera. El zapato navegó un rato, muy digno, hacia mar abierto.
              ~ La foto me la guardé en el bolsillo de dentro.
              * flag rcaja foto
              =nada
              ~ Me senté al lado de la caja. Miramos el mar los cinco.
              ~ Luego cargué con ella de vuelta.
              * flag rcaja nada
              ==`); } },
        { t: 'Volver a hablar con Rox', en: { npc: 'rox' }, run: async (g) => { const c = g.S.flags.rcaja; await g.di('rox', { todo: `
              ^n¿Ya?
              - Ya.
              ~ Se quedó con el trapo en la mano.
              ^p¿Y… flotaba?
              - Un poco. La corbata, bastante.
              ^r¡La corbata! ^lEra lo único que flotaba de él. ^nGracias, cielo. Qué ligera me siento. Qué asco.
              * rel rox 1`, foto: `
              ^n¿Ya?
              ~ Le puse la foto encima de la barra. No la tocó.
              ^sEso estaba ahí dentro.
              - Eso no era de ningún marido.
              ~ Tardó un rato. Luego la cogió por una esquina y la pinchó detrás de las botellas, donde sólo la ve ella.
              ^l…Me reía de esa manera, ¿eh?
              - Todavía. Los martes.
              ^vHoy es la casa la que invita. ^nY mañana. Hasta que se me pase.
              * rel rox 3`, nada: `
              ~ Le puse la caja delante. Me esperaba una bronca.
              ^nLo sabía. ^aPor eso te lo pedí a ti y no a Gus. Gus la habría tirado.
              - ¿Era una prueba?
              ^pEra una pregunta. ^lDéjala ahí debajo. Hace de escalón.
              * rel rox 2` }[c]); hoy(g, 'rox'); } },
      ],
    },
    {
      id: 'r2', n: 'La canción que se para', c: 3, p: 8, pts: 6, ini: `
        ~ Tarareaba. A la mitad se paró, siempre en el mismo sitio, como quien se acuerda de que se ha dejado el gas.
        - ¿Cómo sigue?
        ^nNo sigue. ^pLa estaba escribiendo la noche del baile. En el setenta y cuatro. Tenía diecinueve años y una servilleta. ^tLuego pasó lo que pasó, y la dejé en la banqueta de un piano que ya no tengo.
        - ¿Dónde está el piano?
        ^aLo vendí. Al que se lo llevaba se le cayó del camión en mitad del monte. ^rDijo que ya volvería. Eso también lo decían mis maridos.
        ? Creo que sé cuál es | si
        ? Una canción sin final también es una canción | no`,
      pasos: [
        { t: 'Mirar en la banqueta de un piano perdido en el monte', d: 'Un piano a la intemperie. En alguna parte lejos del camino', en: { it: 'pianomonte' }, run: (g) => g.di('~', '~ La banqueta tenía doce inviernos encima. La tapa se abrió con un suspiro.\n~ Dentro había un nido, dos bellotas y una partitura doblada en cuatro. El agua había movido las notas de sitio. No mucho. Medio tono.\n* give partitura\n~ En la última página, un compás vacío. Y después, con letra pequeña: «seguir mañana».') },
        { t: 'Llevarle la partitura a Rox', d: 'Cuando el bar esté tranquilo', en: { npc: 'rox' }, run: async (g) => { await g.di('rox', `
              ~ La desdobló encima de la barra y puso un vaso en cada esquina.
              * take partitura
              ^s…Ha cambiado.
              - Es el agua. Ha corrido las notas.
              ~ La leyó moviendo los labios. En un punto levantó una ceja.
              ^pEsto no lo escribí yo. ^sEsto es mejor.
              ~ Se sentó al piano. Tocó hasta donde se paraba. Lo tocó otra vez. El bar entero se quedó con la mano a medio camino del vaso; éramos tres.
              ^tVictor pagó una ronda, aquella noche. A las tres menos algo. Yo estaba ahí, con la servilleta, buscando la palabra. ^nSubió despacio, se tomó una copa él solo y dijo: «Canta algo alegre, Rox». Y canté.
              ^t«Seguir mañana.» ^aMira qué bien se me da esperar.
              ? Ya es mañana | a
              ? ¿Qué palabra buscabas? | b
              =a
              ^r¡Qué caradura! ^l…Sí. Llevas razón. Ya es mañana desde hace un rato.
              * rel rox 2
              =b
              ^pUna que rime con «vuelve». ^nNo hay. Es un problema del idioma.
              - «Disuelve.»
              ^r…Vete a dormir, forastero.
              * rel rox 2
              ==`); hoy(g, 'rox', 4); } },
      ],
    },
    {
      id: 'r3', n: 'El pianista ha faltado', c: 4, p: 17, pts: 7, ini: `
        ^e¡El de los seguros se ha puesto fino! ^nDice que hoy no acompaña, que le duele la muñeca. ^pUna muñeca de ésas.
        ~ Me miró las manos. Luego me miró a mí, como disculpándose por el orden.
        ^aTú tocas.
        - Mal.
        ^aYo canto mal y mira qué llenazo.
        ? Está bien, toco yo | si
        ? No quiero hundirte | no`,
      pasos: [
        { t: 'Acompañar a Rox al piano', d: 'En el Medianoche, a partir de las ocho', en: { npc: 'rox' }, h: [19.8, 26], esp: 'Por la noche, a partir de las ocho.', sitio: { rox: 'bar:micro', dorian: 'bar:res4' }, libre: 1, run: async (g) => { await g.conversa(() => g.di('rox', '^nTú mira el teclado. ^aSi te pierdes, sígueme la espalda. La espalda no se equivoca.\n~ Se subió al escenario como quien sube un escalón de su casa. Alguien tosió. Se apagó medio bar.'), 'rox'); const n = await g.juegos.sesion('d0', 'rox'); await g.conversa(() => g.di('rox', (n > 1 ? `
              ~ Cuando acabó, tardaron en aplaudir. Ese segundo de más vale por todo el aplauso.
              ^lOye.
              - Qué.
              ^vHas esperado.
              - ¿Cómo?
              ^pAntes del estribillo. Yo respiro ahí. ^nNadie espera a que respire. Los pianistas se creen que es un hueco.
              * rel rox 3` : `
              ~ Hubo un aplauso. De una persona. Gus, que se iba a ir y chocó con una silla.
              ^r¡Dios mío, qué desastre! ^lMe he reído en el segundo estribillo. ¿Te has dado cuenta? ¡Cantando «Medianoche»! ^vHacía años que no me equivocaba de verdad.
              * rel rox 2`) + `
              ~ Se sentó a mi lado en la banqueta. Es estrecha. Está hecha para una persona y media.
              @dorian ^aSe me ha curado la muñeca. Es milagroso.
              ^nTú, a callar. ^vÉste se queda hasta que cierre.`), 'rox'); hoy(g, 'rox', 4); } },
      ],
    },
    {
      id: 'r4', n: 'La maleta de Rox', c: 5, p: 25, pts: 7, ini: `
        ~ Había una carta encima de la barra, abierta y vuelta a cerrar.
        ^nQuieren que grabe. En la ciudad. Un señor que me oyó el verano pasado. ^aPensé que se había dormido, y estaba escuchando.
        - Eso es bueno.
        ^pEl ferry sale a las ocho y media. ^tHe hecho la maleta. Es la misma del setenta y seis. Había dentro unas medias del setenta y seis.
        ^vVen al muelle mañana. ^nA ver si esta vez no baja ningún señor con un canario.
        ? Iré | si
        ? No se me dan bien los muelles | no`,
      pasos: [
        { t: 'Estar en el muelle antes de las ocho y media', d: 'Mañana, con el ferry de las 8:30', dia: 1, h: [6.8, 8.6], esp: 'Mañana por la mañana, antes del ferry de las ocho y media.', en: { zona: [20, 178, 7] }, libre: 1, sitio: { rox: [19.4, 181.4, -0.2] }, run: (g) => g.cine.cita({ hora: 8.2, leo: { x: 19.3, z: 179.8, yaw: 0.35 }, con: { rox: { x: 20.6, z: 180.8, yaw: -2.2 } }, cam: [[16.4, 1.9, 183.6], [20.1, 1.35, 180.2], 0.02], mus: 'dusk', fin: { x: 20, z: 178 } }, async () => { const v = await g.di('rox', `
              ~ Llevaba un abrigo claro y la maleta en la mano. No la había dejado en el suelo. Me fijé en eso.
              ^nBueno.
              - Bueno.
              ~ El ferry ronroneaba. Por la pasarela no bajó nadie. Ni señores ni canarios.
              ^t¿Ves? Ya no tengo excusa.
              ? Vete. Lo haces muy bien | ve
              ? Quédate | queda
              ? ¿Qué quieres tú? | tu
              =ve
              ^s…
              ^lEres el primero que me lo dice. ^tLos otros tres me dijeron que me quedara, y se fueron ellos.
              * rel rox 2
              =queda
              ^pEso me lo han dicho tres veces. ^nY las tres me lo creí. ^lTú lo has dicho más bajo. Se nota que te ha costado.
              * rel rox 1
              =tu
              ~ Abrió la boca. La cerró. Creo que nadie se lo había preguntado y no llevaba la respuesta preparada.
              ^t…Quiero que me lo pregunten otra vez dentro de un año.
              * rel rox 3
              ==
              ~ Sonó la sirena. Rox subió la pasarela. Llegó arriba. Se quedó mirando la cubierta vacía, los bancos mojados, el salvavidas con el nombre.
              ~ Bajó. Los tacones hacían eco. Dejó la maleta en el suelo.
              ^eHe abierto un barril esta mañana. ^nSe me va a poner malo.
              - Claro.
              ^e¡No es por ti!
              - No he dicho nada.
              ^vEs por el barril. ^lY le he escrito al señor. Que venga él. Que traiga el micrófono. ^rTengo un bar entero para grabar y una acústica de puta madre.
              ~ Me dio la maleta para que se la llevara. No pesaba nada. La abrí luego, en la cuesta. Estaba vacía. Sólo las medias.`); void v; hoy(g, 'rox', 4); }) },
      ],
    },
    {
      id: 'r5', n: 'Después de cerrar', c: 6, p: 34, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^aCierro a las dos. ^pHoy a lo mejor a la una. ^vDepende de la gente.
        ~ Miró alrededor. Éramos ella y yo.
        ^vHay gente que no se entera de cuándo cierran.
        ? Me quedaré a ayudarte a recoger | si
        ? Hoy tengo que madrugar | no`,
      pasos: [
        { t: 'Estar en el Medianoche a la hora de cerrar', d: 'A partir de las once', en: { sala: 'bar', hora: [22.8, 27] }, h: [22.8, 27], esp: 'Por la noche, a partir de las once.', libre: 1, sitio: { rox: 'bar:barra', dorian: [null], vera: [null], gus: [null] }, run: async (g) => { const v = await g.conversa(() => g.di('rox', `
              ~ Subió las sillas a las mesas. Yo barrí. Es difícil barrer mirando a otra parte.
              ~ Apagó el neón. El bar cambió de color. Todo lo que era rojo se volvió azul, y ella también.
              ^nLa he terminado.
              - ¿La canción?
              ~ La cantó allí mismo, sin piano, apoyada en la barra y descalza. Donde se paraba, no se paró. Había una palabra. No rimaba con nada.
              ~ Era mi nombre.
              ^v…Ya. Es una tontería. Queda corto, no hay donde sujetarlo.
              ? Besarla | si
              ? Pedirle que la cante otra vez | no`), 'rox'); if (v !== 'si') { await g.conversa(() => g.di('rox', '~ La cantó otra vez. Y otra. A la cuarta me la sabía. La cantamos los dos, muy bajito, hasta que se hizo de día por debajo de la puerta.\n^aEres un caso, forastero. ^lVete a la cama.'), 'rox'); hoy(g, 'rox', 3); return; } await g.cine.noche('rox', ['Sabía a lo que olía el bar: humo de otros, bourbon y una mandarina.', 'Arriba hay un cuarto que no sale en ninguna postal. La cama hace ruido, avisó. «Do menor», dijo. Tenía buen oído: era do menor.', 'La gramola se encendió sola, abajo. Nadie había echado una moneda. Puso la lenta.'], ['«No te enamores —dijo ella en algún momento—, que luego hay que devolver las llaves.» Lo dijo ya medio dormida, agarrada a mi camisa como a una barandilla.', 'Por la mañana el sol entraba por el neón apagado y hacía una palabra en la pared, al revés. EHCONAIDEM.', 'Rox freía huevos. Llevaba mi abrigo. No dijo «cielo». Dijo «¿Cómo los quieres?». Me pareció la pregunta más seria que me habían hecho nunca.'], { sala: 'bar', sitio: 'barra2' }); hoy(g, 'rox', 5); } },
      ],
    },
  ],
};
