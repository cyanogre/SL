// Vivian Lasalle: cinco maletas, un nombre prestado y una póliza.
import { hoy } from './vidas1.js';
const PI = Math.PI, viuda = (g) => g.S.done.includes('c6') || g.cap() > 6;
export const VIDAS3 = {
  vivian: [
    {
      id: 'x1', n: 'Cinco maletas', c: 4, p: 1, pts: 5, ini: `
        ^aSeñor Marsh, ¿tendría usted la bondad de subir una maleta a mi cuarto?
        - Claro. ¿Dónde la tiene?
        ^iEn el muelle.
        ~ Esperó a ver si seguía pareciéndome bien.
        - La que le faltaba a Clara.
        ^nSí. El capitán dice que la dejó al final del pantalán. Es pequeña, de piel verde. ^p¿Podría ir cuando ya no quede nadie?
        - ¿Lleva algo de valor?
        ^nUnos papeles de mi marido. ^pLa hebilla está rota, así que tenga cuidado al cogerla. ^nY si se ofrece a ayudarle el señor Wells, dígale que no hace falta.
        ? Iré en cuanto oscurezca | si
        ? Preferiría que se lo pidiera a otro | no`,
      pasos: [
        { t: 'Buscar la maleta verde al final del pantalán', d: 'De noche, cuando no quede nadie', en: { zona: [20, 183, 6] }, h: [19, 27], esp: 'Mejor de noche. A partir de las siete.', run: (g) => g.di('~', `
          ~ Desde el extremo del pantalán, mirando hacia tierra, se veía el asa detrás de unas nasas. A la ida había pasado a un palmo de ella.
          ~ Se había pillado un poco de forro en la hebilla. Lo saqué con la uña y apreté.
          * sfx clac
          ~ En cuanto solté la tapa se abrió otra vez.
          ? Mirar dentro | mirar
          ? Sujetarla con el cinturón sin mirar dentro | no
          =mirar
          ~ Encima de unos zapatos de baile muy remendados había una foto de Victor riéndose, con un clavel en la solapa. La saqué para leer el impreso que había debajo.
          ~ «Halcyon Mutual. Seguro de vida. Asegurado: Victor Lasalle. Capital asegurado: doscientos mil dólares. Agente: D. Wells.»
          ~ Oí toser a alguien en el muelle. Metí la foto entre las hojas y cerré.
          * flag vmaleta mirar
          =no
          ~ Pasé el cinturón por el asa y lo abroché por debajo de la maleta.
          ~ Tuve que dejarla en el suelo dos veces de camino al hotel para subirme los pantalones.
          * flag vmaleta no
          ==`) },
        { t: 'Devolverle la maleta a Vivian', en: { npc: 'vivian' }, run: async (g) => { await g.di('vivian', (g.S.flags.vmaleta === 'mirar' ? `
          ~ Subimos a la 305. Abrió la maleta en la cama. Al sacar los papeles cayó la foto de Victor al suelo.
          ^p¿Hasta dónde ha leído, señor Marsh?
          - La primera página.
          ~ Recogí la foto. Me la dejó en la mano.
          ? ¿Por qué le hizo el seguro a su marido el señor Wells? | a
          ? ¿Cobra usted los doscientos mil si muere Victor? | b
          =a
          ^nPorque se lo pedí yo. ^pCon Dorian tenía la confianza de poder pedirle un favor un domingo a la hora de comer.
          - No sabía que fueran amigos.
          ^kVivíamos juntos. ^nCuando lo dejamos siguió viniendo a comer los domingos. Durante bastante tiempo.
          * rel vivian 2
          =b
          ^qDevuélvame la foto.
          - Perdone.
          ~ Se la di. Alisó con el pulgar una esquina que se había doblado al caer.
          ^kEstá muy guapo aquí, ¿verdad? ^nFue el día que nos casamos.
          * rel vivian 1
          ==` : `
                ^r¡Ay, señor Marsh! ^nPase, por Dios, que le van a ver desde la escalera.
                ~ Subimos a la 305. Dejó la maleta en la cama y se agachó a desabrochar el cinturón. Yo seguía con un dedo metido en la trabilla del pantalón.
                ^p¿Se le abrió?
                - Un poco.
                ^n¿Y qué ha visto?
                - El forro. Es de flores.
                ~ Levantó la tapa para verlo.
                ^sPues sí. ^iMire que he hecho veces esta maleta y nunca me había fijado.
                ~ Se sentó en la cama. Todavía tenía el cinturón en la mano.
                ^lGracias. ^pOiga, ¿me lo prestaría para el viaje de vuelta? Tengo uno negro que a usted le iría bien.
                * rel vivian 4`) + `
                ^nAntes de irse, ¿me ayuda a poner las otras encima del armario?
                ~ A la primera le di con la esquina en el techo. Las otras tres las levanté con una mano.
                - Clara ya se había dado cuenta.
                ^i¿De que estaban vacías? ^iQué vergüenza. Y yo preguntándole en cada descansillo si quería parar un rato.
                - ¿Para qué trajo tantas?
                ^nIba a conocer a la hija de mi marido. ^pQuería que viera que venía a quedarme.`); hoy(g, 'vivian'); } },
      ],
    },
    {
      id: 'x2', n: 'Con otro nombre', c: 5, p: 8, pts: 6, si: (g) => g.S.flags.libre || g.cap() > 5, falta: 'Volver a hablar con Vivian más adelante', ini: `
        ^a«Y esta noche, en el Medianoche, la señorita Vivian Vale.» ^p¿Le suena bien?
        - Sí.
        ^nPues así me va a presentar Rox. Me deja cantar dos canciones. ^c¿Vendrá usted?
        - Si quiere que vaya, sí.
        ^lQuiero. ^nY siéntese delante, por favor. Que al salir pueda verle.
        ? Allí estaré | si
        ? Hoy no puedo | no`,
      pasos: [
        { t: 'Oír cantar a Vivian en el Medianoche', d: 'A partir de las ocho', en: { sala: 'bar', hora: [19.8, 26] }, h: [19.8, 26], esp: 'Por la noche, a partir de las ocho.', libre: 1, sitio: { vivian: 'bar:micro', dorian: 'bar:piano', rox: 'bar:barra2' }, run: (g) => { const s = g.int.S.bar, r = (k) => { const q = g.int.punto('bar', k); return { x: q.x - s.cx, y: q.y - 80, z: q.z - s.cz, yaw: q.yaw, sit: q.sit }; }, A = r('micro'), B = r('piano'), C = r('res3'), D = r('res4'); return g.cine.cita({ sala: 'bar', hora: Math.max(g.S.hour, 21.4), leo: { ...C, sit: 1, pose: { look: [0.5, 0.05] } }, con: { vivian: { ...A, sit: 0, pose: { arms: [-0.5, 0.1, -1.7, 0, -0.1, 0.12, -0.3, 0, 0.8, 0.1] } }, dorian: { ...B, sit: 1, look: [0, 0.15] }, rox: { ...r('barra2'), sit: 0 } }, cam: [[2.6, 1.55, 3.1], [4.3, 1.35, -1.6], 0.015], mus: 'dusk', fin: { sala: 'bar', x: 2.6, z: 0.4 } }, async (V) => {
              await g.cine.voz(['Rox me apagó la lamparita de la mesa y presentó a Vivian tal y como habían quedado. Al verme, Vivian me hizo un saludo muy pequeño con la mano, a la altura de la falda.', 'Cantaba tan bajo que en la barra dejaron de echar hielo en los vasos.', 'Un hombre se equivocaba de puerta todas las noches. La mujer que le abría le explicaba por dónde se iba a su casa. La última noche le preguntaba si había cenado y él se quedaba.', 'A Vivian le faltó el aire justo antes de la pregunta. Dorian repitió un compás, sin volverse, y le dio tiempo a terminar.']);
              Object.assign(V.vivian, { ...g.cine.enSala('bar', D), sit: 1, pose: null }); g.cine.corta((t) => [...g.cine.sala('bar', 3.4 + t * 0.012, 1.5, 3.7), ...g.cine.sala('bar', 5.2, 1.05, 2)]);
              await g.di('vivian', `
                @rox ^gAnda, cielo, canta la otra.
                ~ Vivian negó con la cabeza. Dorian ya había empezado a tocarla y siguió él solo mientras ella venía a mi mesa.
                ^p¿Se ha notado mucho?
                - Un poco. El pianista ha estado muy bien.
                ^aSí. Siempre me dice que coja aire antes de abrir la puerta.
                ~ Me pidió un sorbo de agua. Le di la vuelta al vaso para que bebiera por el lado limpio.
                - Me ha gustado que al final le dé de cenar.
                ^nEso lo cambié cuando me casé. ^hAntes le mandaba a su casa todas las noches, hasta la última.
                ^pVictor vino a oírme cuatro noches seguidas, en un club de la ciudad. Hace dos años. ^nSe sentaba donde estaba usted hoy, con un clavel en la solapa.
                ^gLa cuarta me cogió la mano al bajar del escenario y me dijo «Por fin, Lena. Cásate conmigo antes de que se haga tarde».
                - ¿Ya entonces la llamaba Lena?
                ^nSí.
                - Y le dijo usted que sí.
                ^kLe dije que sí allí mismo. Con la mano todavía cogida.
                ~ Buscó a Dorian con la vista. Seguía al piano.
                ^pYo vivía en un quinto. Cuando Victor me acompañaba a casa, se quedaba abajo, en el portal. ^nLa luz de la escalera se apagaba en cuanto llegaba al tercero y él volvía a darle al botón.
                ^hUna noche tardé un poco más en subir, a ver cuánto se quedaba.
                ? ¿Sabía ya quién era Lena? | a
                ? ¿Y el dinero de Victor? | b
                ? Me gustaría oír la otra canción | c
                =a
                ^nNo. Me enteré después, de viaje de novios. ^tMe llevó en el coche hasta donde cogía bien la radio de la isla. Estuvimos allí toda la tarde.
                - Esperando el programa.
                ^kSí. ^iAl final le dije que a lo mejor ese día libraba.
                * rel vivian 3
                =b
                ^nSabía que tenía un hotel. ^pY me gustó, claro que me gustó. Tenía treinta y dos años y todavía fregaba los platos en el lavabo.
                * rel vivian 1
                =c
                ^iAquí no. ^pLa otra es la que me pedía Victor. Hace tiempo que sólo la canto para él.
                * rel vivian 2
                ==` + (viuda(g) ? `
                ^iIba a pedirle que me acompañara arriba y me he puesto a echar la cuenta de los días que llevo viuda.` : `
                ^a¿Me acompaña arriba? ^vHasta la escalera, quiero decir. ^nMi marido se acuesta temprano.`)); hoy(g, 'vivian', 4); }); } },
      ],
    },
    {
      id: 'x3', n: 'Diga que estaba conmigo', c: 6, p: 17, pts: 7, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ^pLa noche que murió Victor, cuando nos cruzamos en la escalera, ¿había alguien más en el rellano?
        - No. ¿Por qué?
        ~ Llevaba el mismo vestido rojo de aquella noche. Entonces apenas lo vi. Iba abrochándose el abrigo mientras bajaba.
        ^nLa agente Quint me ha preguntado dónde estuve entre las dos y las cuatro. ^pLe he dicho que en mi cuarto.
        - Eran más de las dos cuando la vi bajar.
        ^tYa lo sé. ^nQuiero que le diga que estuve con usted.
        - Vivian…
        ^mPor favor. ^kSi se entera Clara de lo que iba a hacer aquella noche…
        ? Hablaré con Vera | si
        ? No me pida eso | no`,
      pasos: [
        { t: 'Pasar a ver a Vera', d: 'Decidir qué decirle a Vera', en: { npc: 'vera' }, run: async (g) => { await g.di('vera', `
          ~ Vera apartó unos papeles de la silla para que me sentara.
          ^nAcaba de irse la señora Lasalle. ^p¿Se ha cruzado con ella?
          - No. Venía a hablarle de la noche que murió su marido.
          ~ Puso una hoja en la máquina y me esperó con los dedos en las teclas.
          ? Estuve con ella en la 305 | mentira
          ? La vi bajar del piso. No sé adónde fue | verdad
          =mentira
          ^p¿En la habitación de ella?
          - Sí. Desde las dos hasta las cuatro, más o menos.
          ^n¿De qué color es la colcha?
          - Verde.
          ~ Sacó la hoja de la máquina. Seguía en blanco.
          ^eMarsh, haga el favor de no volver a decir eso delante de un policía.
          * flag vcoart mentira
          * rel vera -1
          =verdad
          ^n¿A qué hora?
          - Las dos y diez. Acababa de mirar el reloj.
          ^p¿Llevaba algo en la mano?
          - Iba abrochándose el abrigo. No me fijé.
          ^nBien. ^aLe agradezco que haya venido.
          * flag vcoart verdad
          * rel vera 2
          ==
          ^nA las dos y cuarto la vi yo en el pantalán. Llevaba una maleta pequeña y se sujetaba el sombrero con la mano. ^pEstuvo un buen rato allí, mirando el ferry.
          - Con aquel temporal no iba a salir.
          ^nDebió de darse cuenta. Volvió al hotel y subió a ver a su marido.
          - ¿La siguió usted?
          ^nSí. ^pSe quedó escuchando a la puerta un par de minutos y se fue a la 305.
          - ¿Qué oyó?
          ^tEso quisiera saber yo. ^nPregúnteselo usted. A mí me sigue diciendo que no salió de su cuarto.`); g.S.rel.vera.hoy = g.S.day; } },
        { t: 'Preguntarle a Vivian qué hacía en el muelle', en: { npc: 'vivian' }, run: async (g) => { await g.di('vivian', (g.S.flags.vcoart === 'mentira' ? `
          - He metido la pata. Le he dicho que su colcha es verde.
          ^s¿Le ha preguntado por la colcha?
          - Sí.
          ^hEs granate. ^pEspere. ¿Entonces le ha dicho que estuvo conmigo?
          ~ Asentí.
          ^kCreí que en cuanto saliera por esa puerta se lo iba a pensar mejor.
          * rel vivian 3` : `
                ^j¡Le ha faltado tiempo para ir a contárselo!
                - Le he dicho que la vi bajar. Es lo único que sabía.
                ^eLe pedí que… ^tYa sé lo que le pedí. ^nSiéntese, por favor.
                * rel vivian 1`) + `
                ^fMe iba con Dorian. ^nEl jueves me dijo que ya tenía los dos billetes y esa misma tarde hice la maleta.
                - ¿Y por qué a las dos de la mañana?
                ^pQueríamos estar a bordo antes de que se levantara Clara. ^tYo a esa chica no me veía capaz de decirle adiós.
                - ¿Dónde estaba Wells?
                ^nNo lo sé. Al muelle no vino.
                ~ Se quitó un guante tirando de la punta de los dedos. La alianza le quedaba grande y se le salió hasta el nudillo.
                ^pAllí, esperando, me acordé de que me había ido sin cantarle a Victor.
                ^gEn cuanto me veía acercarle la manta ya empezaba. «Bajito, Lena, que la niña duerme.» ^tEl que se dormía era él. A veces con la primera estrofa.
                - Por eso volvió.
                ^nSí. Subí corriendo y me encontré la puerta cerrada por dentro. ^pOí chocar dos copas. Luego se rio un hombre.
                - ¿Su marido?
                ^nVictor apenas hacía ruido al reírse. ^pA éste le dio una de esas carcajadas tan fuertes que se te pega la risa aunque no sepas de qué se ríe.
                * dicho vivian1
                ~ Me acordé del hombre que entraba en el estudio mientras Lena grababa la cinta.
                ^tMe alegré de que tuviera visita. Pensé que así podía irme a la cama.
                ^lY dormí de un tirón, Leo. ^kHasta que vinieron a avisarme.
                ? Usted no podía saber lo que iba a pasar | a
                ? Darle la mano | b
                =a
                ^bNo, claro. ^p¿Sabe lo que hice al despertarme? ^kMe estiré en la cama pensando en lo bien que había dormido.
                * rel vivian 1
                =b
                ~ Me dio la mano que llevaba el guante. Al cabo de un rato la retiró y me dio la otra.
                * rel vivian 3
                ==
                ~ Hasta entonces siempre me había llamado señor Marsh.`); hoy(g, 'vivian', 4); } },
      ],
    },
    {
      id: 'x4', n: 'Etiquetas', c: 7, p: 25, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ~ Tenía la póliza del seguro extendida en las rodillas. Me hizo sitio a su lado.
        ^nDoscientos mil dólares. ^p¿Ve dónde ha firmado Victor? Lea un poco más arriba.
        ~ En la casilla que decía «Beneficiaria» había escrito a mano «Lena Marlowe».
        - ¿Cuándo se enteró?
        ^nEl mismo día que firmó. Lo leí en el taxi, de camino a casa.
        - ¿Vino para que lo cambiara?
        ^s¿El seguro? ^nNo.
        ~ Se quitó el sombrero y estuvo tirando de un hilo negro que le colgaba por dentro.
        ^kYo me había hecho la idea de que al verme aquí, en su casa, delante de su hija, a lo mejor me llamaba Vivian. ^kUna vez siquiera.
        ^p¿Ha visto la cantidad de etiquetas que dejó? Hasta a las gafas de cerca les puso una. ^tAnoche descosí la badana del sombrero por si había algo para mí.
        ? Déjeme buscar en el despacho | si
        ? Yo lo dejaría ya, Vivian | no`,
      pasos: [
        { t: 'Buscar entre los libros de Victor', d: 'En el despacho, al fondo del vestíbulo', en: { it: 'librosvictor' }, run: (g) => g.di('~', `
          ~ Victor apuntaba en el lomo de los libros a quién se los había prestado. En uno ponía «Nell. Devuelto el mismo día».
          ~ Entre dos tomos de derecho marítimo asomaba la esquina de un programa de un club de la ciudad. Noviembre de 1984. «Esta noche, Miss Vivian Vale.»
          ~ En la foto saludaba con la mano a la altura de la falda. Por detrás había una etiqueta escrita con la misma letra que la póliza.
          * give etiqueta
          ~ Me guardé el programa en el bolsillo de dentro del abrigo, junto a la carta de mi madre.`) },
        { t: 'Llevarle a Vivian el programa al pantalán', d: 'Por la noche suele estar en el pantalán', en: { zona: [20.4, 172, 6] }, h: [19, 26.5], esp: 'De noche, a partir de las siete, en el pantalán.', libre: 1, sitio: { vivian: [20.8, 173.4, PI / 2] }, run: (g) => g.cine.cita({ hora: Math.max(g.S.hour, 20.4), leo: { x: 21.7, z: 172.2, yaw: 1.2, pose: { look: [0.2, 0] } }, con: { vivian: { x: 21.8, z: 173.3, yaw: PI / 2, look: [-0.3, 0.1] } }, cam: [[24.9, 1.75, 171.2], [21.7, 1.35, 172.9], 0.015], mus: 'tristeza', fin: { x: 20.4, z: 171 } }, async (V) => { V.vivian.gira = 0.35; await g.di('vivian', `
          ^nYa iba a subir. ^p¿Ha encontrado algo?
          - Estaba entre dos libros de su marido.
          * take etiqueta
          ~ Se acercó a la farola del pantalán para ver la foto.
          ^aEste sombrero se lo pedí prestado a una chica del coro. ^pMe pregunto si llegué a…
          ~ Acababa de darle la vuelta al programa.
          ~ «Se llama Vivian. No es Lena. Que no note que lo sé.»
          ^s¿Que no lo note yo?
          ~ Pasó el dedo por debajo del último renglón. Al llegar al final volvió al principio.
          ^pUn día, desayunando, empezó a decir mi nombre. ^tLlegó hasta la segunda uve y ahí se quedó, mirándome, con la boca puesta para decir la i.
          - ¿Y usted?
          ^iYo le dije «Lena, cariño». ^kMe dio tanta pena pensar en la vergüenza que iba a pasar cuando se diera cuenta de que llevaba un año llamándome Lena…
          ~ Levantó la vista del papel.
          ^zY él me dijo «Gracias».
          * lamina vivian
          ~ Se le escapó un poco de risa al decirlo. Se arrimó a mí y al cabo de un rato noté que me estaba mojando la camisa a través del abrigo.
          * lamina
          ~ Cuando se apartó me secó la solapa con el guante. Luego sacó del bolso el seguro de Victor.
          ^n¿Tiene fuego?
          ~ Ya había doblado una punta del papel para que prendiera mejor.
          ? Buscar una cerilla en los bolsillos | si
          ? Espere. ¿Y si la beneficiaria ha muerto? | no
          =si
          ~ Encontré una caja de cerillas del Medianoche. Quedaba una. La encendí al abrigo de la mano de Vivian.
          ~ Al acercar la póliza a la llama, ella misma me apagó la cerilla de un soplido.
          ^sUn momento. ^pAquí detrás pone algo de los herederos.
          =no
          - Lena murió antes que Victor. En algún sitio tiene que poner a quién se lo pagan en ese caso.
          ~ Desdobló la esquina y le dio la vuelta a la hoja.
          ==
          ~ Tuvimos que volver debajo de la farola para leer la letra pequeña.
          ~ «Si la beneficiaria fallece antes que el asegurado, percibirán el capital los herederos de aquélla.»
          ^pDe aquélla. ^sDe Lena.
          - Sí.
          ^gClara.
          ~ Desde allí se veía la recepción. Clara estaba de pie en una silla, cambiando una bombilla.
          ^aMañana a primera hora le dejo esto en el mostrador, antes de que baje. ^nEn un sobre, sin firma.
          - Podría dárselo en mano.
          ^tPrefiero que lo abra a solas. ^gQue vea la letra de su padre.
          ~ Me pidió que le guardara la póliza en el bolso. Llevó el programa todo el camino cogido por las dos esquinas para que no se doblara con el viento.`); g.S.flags.vpoliza = 1; hoy(g, 'vivian', 5); }) },
      ],
    },
    {
      id: 'x5', n: '¿Tiene fuego?', c: 7, p: 34, pts: 8, si: (g) => g.S.flags.emitido, falta: 'Esperar a que pase otra noche', ini: `
        ^nMañana me voy en el de las ocho y media.
        - ¿Con el señor Wells?
        ^pHa vuelto a comprar dos billetes. ^aEsta vez le he pedido que me dé el mío.
        ~ Abrió el bolso para enseñármelo.
        ^nMe falta hacer la maleta. ^vCuando termine, ¿puedo pasar a despedirme de usted? Serán las diez o las diez y pico.
        ? A las diez estaré en mi cuarto | si
        ? Mejor nos despedimos aquí. Buen viaje, Vivian | no`,
      pasos: [
        { t: 'Estar en la 306 a partir de las diez de la noche', d: 'A partir de las diez', en: { sala: 'h306', hora: [21.8, 27] }, h: [21.8, 27], esp: 'Por la noche, a partir de las diez.', libre: 1, sitio: { vivian: 'h306:puerta', dorian: [null] }, run: async (g) => { const v = await g.conversa(() => g.di('vivian', `
          ~ Desde mi cuarto se oían los cajones que abría y cerraba en el suyo. A las diez y veinte la oí decir muy bajito «Bueno, vamos allá».
          ~ Esperé a que llamara para abrir.
          ~ Se había puesto hasta el sombrero. Traía la maleta verde.
          ~ Del asa colgaba una etiqueta nueva, sujeta con un hilo verde.
          - ¿Se la ha puesto Clara?
          ^aSí. ^pLéala, por favor.
          ~ «Vivian Lasalle. Si se pierde, devolver al Hotel Lasalle. Habitación 305.»
          - Va a tener que avisarla cuando llegue.
          ^kMe ha pedido que llame.
          ~ Le dio la vuelta a la etiqueta. Detrás estaba escrito el número del hotel.
          ^yMe lo sé de memoria. He hecho como que buscaba un lápiz para apuntármelo.
          ^vEs que si la dejo en mi cuarto, mañana tengo que volver a por ella.` + (g.S.flags.vmaleta === 'no' ? `
                - ¿Le ha servido el cinturón?
                ^aSí. ^uY ahora que le veo puesto el mío, si le parece, nos los cambiamos.` : '') + `
                ~ Se sacó del guante el cigarrillo. Estaba un poco torcido y lo enderezó entre los dedos antes de ofrecérmelo para que se lo encendiera.
                ^u¿Tiene fuego, Leo?
                ? Quitarle el cigarrillo de la mano | si
                ? Encendérselo | no`), 'vivian'); if (v !== 'si') { await g.conversa(() => g.di('vivian', '~ Estrené el mechero que había comprado esa tarde. A la primera calada le entró tal tos que tuve que quitarle el cigarrillo y apagarlo en mi taza.\n^r¡Qué asco! ^iPerdone, es la primera vez que fumo.\n~ Pasó la noche en mi silla, con los pies recogidos debajo de la falda. Me enseñó a darle forma al ala de un sombrero con el vapor de la tetera. Para cuando nos salió bien ya era de día.\n~ A las ocho y media sonó la sirena. Diez minutos antes me había pedido la hora.\n^k¿Cree que Nell me subiría a mí también el desayuno?'), 'vivian'); hoy(g, 'vivian', 3); return; } await g.cine.noche('vivian', ['Dejé el cigarrillo en el platillo de mi taza. Al volverme vi que ya se había quitado los guantes y estaba echando la llave.', '«Apaga tú, que estás más cerca.» Tardé un poco en encontrar el interruptor. Estaba pensando en aquel «tú». «Ven», le dije a oscuras.', 'A las tres y siete sonaron dos golpes en la pared de la 307. Vivian alargó el brazo por encima de mí y dio otros dos con los nudillos. «Duerme —me dijo—. Ya está.»'], ['A las ocho y media nos despertó la sirena. Me contaron después que Dorian esperó en el pantalán hasta que retiraron la pasarela. Al volver al hotel se sentó a desayunar en la mesa de siempre.', '—Vivian.', '—¿Qué?', '—Nada. Me apetecía llamarte.', 'Me puso la mano en la boca. La tuvo ahí un momento y luego la quitó. «Otra vez.»'], { h: 9.2 }); hoy(g, 'vivian', 5); } },
      ],
    },
  ],
};
