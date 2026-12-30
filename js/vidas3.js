// Vivian Lasalle: cinco maletas, un nombre prestado y una póliza.
import { hoy } from './vidas1.js';
const PI = Math.PI, viuda = (g) => g.S.done.includes('c6') || g.cap() > 6;
export const VIDAS3 = {
  vivian: [
    {
      id: 'x1', n: 'Cinco maletas', c: 4, p: 1, pts: 5, ini: `
        ^nUsted tiene cara de saber guardar un secreto. ^aO de que nadie le pregunta. Para el caso es lo mismo.
        - ¿Qué secreto?
        ^pBajé del ferry con cinco maletas. He contado cuatro. ^nFalta la pequeña. Piel verde, con una hebilla que no cierra. El capitán jura que la dejó en el muelle. Jura muy bien, ese hombre.
        ~ Me puso el guante encima de la manga. El guante no pesaba nada. Me acordé de él toda la tarde.
        ^aTráigamela y le deberé una. ^nSoy una mujer que paga, señor Marsh. ^pTarde. Pero paga.
        ? La busco | si
        ? Escribo manuales, no llevo equipajes | no`,
      pasos: [
        { t: 'Buscar la maleta verde al final del pantalán', d: 'De noche, cuando no quede nadie', en: { zona: [20, 183, 6] }, h: [19, 27], esp: 'Mejor de noche. A partir de las siete.', run: (g) => g.di('~', `
              ~ Estaba detrás de unas nasas, al final del todo. No la habían perdido. La habían puesto ahí.
              ~ La hebilla no cerraba. Lo juro. Se abría sola, un dedo, como una boca que va a decir algo.
              * sfx clac
              ? Mirar dentro | mirar
              ? Atarla con el cinturón y no mirar | no
              =mirar
              ~ Unos zapatos de escenario con las suelas cosidas tres veces. Una foto de Victor con un clavel, riéndose. Y un papel doblado en tres.
              ~ «Halcyon Mutual. Seguro de vida. Asegurado: Victor Lasalle. Doscientos mil dólares. Agente: D. Wells.»
              ~ Lo doblé por donde estaba doblado. El papel se dio cuenta.
              * flag vmaleta mirar
              =no
              ~ Me quité el cinturón y le di dos vueltas.
              ~ Volví al hotel con una maleta en una mano y los pantalones en la otra. No es así como lo hacen en las películas.
              * flag vmaleta no
              ==`) },
        { t: 'Devolverle la maleta a Vivian', en: { npc: 'vivian' }, run: async (g) => { await g.di('vivian', (g.S.flags.vmaleta === 'mirar' ? `
              ~ No miró la maleta. Me miró a mí. Buscó una cosa en mi cara y la encontró enseguida.
              ^pLa ha abierto.
              - No cerraba.
              ^nNo cierra. ^aPor eso la llevo. Es la manera más rápida de saber con quién trato.
              ? ¿Qué hace el señor Wells en una póliza de su marido? | a
              ? ¿Cuánto vale Victor? | b
              =a
              ^aVender. ^pDorian vende lo que sea. A mí me vendió que volvería temprano.
              - ¿Se conocen?
              ^nDe un martes.
              * rel vivian 2
              =b
              ~ La bofetada no llegó a ser una bofetada. Se quedó en el aire, con el guante puesto, pensándoselo.
              ^pDoscientos mil. Por escrito. ^tDe palabra nunca me ha dicho un número.
              * rel vivian 1
              ==` : `
              ~ Miró el cinturón. Luego me miró los pantalones. Tardó más en lo segundo.
              ^r…Señor Marsh.
              - No cerraba.
              ^s¿Y no ha mirado?
              - No cerraba. Pero no he mirado.
              ~ Se quedó sin frase. Creo que hacía años que no le pasaba, y no sabía dónde poner la boca.
              ^nEs la primera vez que me la devuelven sin abrir. ^pNo sé si es usted un caballero o le falta curiosidad. ^aLas dos cosas me ponen nerviosa.
              * rel vivian 4`) + `
              ~ Bajó la voz. La tenía hecha para eso.
              ^nLe voy a pagar ahora mismo, con lo único que tengo de valor. ^aLas otras cuatro están vacías.
              - ¿Las maletas?
              ^pUna mujer con cinco maletas es una señora. Con una es una cantante. ^nNo se lo diga a la niña del mostrador. Me las subió ella, una a una, poniendo cara de que pesaban. ^lCreo que lo notó en la primera.`); hoy(g, 'vivian'); } },
      ],
    },
    {
      id: 'x2', n: 'Con otro nombre', c: 5, p: 8, pts: 6, si: (g) => g.S.flags.libre || g.cap() > 5, falta: 'Que pase el tiempo. Y alguna otra cosa.', ini: `
        ^aEsta noche canto. ^nRox me deja dos canciones. Una por cortesía y otra por curiosidad.
        - ¿Se llevan bien?
        ^pSomos dos mujeres en una isla con un solo micrófono. ^aNos llevamos de maravilla.
        ^nVenga. Y siéntese donde yo no le vea. ^pNo. Siéntese donde le vea.
        ? Iré | si
        ? Hoy no puedo | no`,
      pasos: [
        { t: 'Oír cantar a Vivian en el Medianoche', d: 'A partir de las ocho', en: { sala: 'bar', hora: [19.8, 26] }, h: [19.8, 26], esp: 'Por la noche, a partir de las ocho.', libre: 1, sitio: { vivian: 'bar:micro', dorian: 'bar:piano', rox: 'bar:barra2' }, run: (g) => { const s = g.int.S.bar, r = (k) => { const q = g.int.punto('bar', k); return { x: q.x - s.cx, y: q.y - 80, z: q.z - s.cz, yaw: q.yaw, sit: q.sit }; }, A = r('micro'), B = r('piano'), C = r('res3'), D = r('res4'); return g.cine.cita({ sala: 'bar', hora: Math.max(g.S.hour, 21.4), leo: { ...C, sit: 1, pose: { look: [0.5, 0.05] } }, con: { vivian: { ...A, sit: 0, pose: { arms: [-0.5, 0.1, -1.7, 0, -0.1, 0.12, -0.3, 0, 0.8, 0.1] } }, dorian: { ...B, sit: 1, look: [0, 0.15] }, rox: { ...r('barra2'), sit: 0 } }, cam: [[2.6, 1.55, 3.1], [4.3, 1.35, -1.6], 0.015], mus: 'dusk', fin: { sala: 'bar', x: 2.6, z: 0.4 } }, async (V) => {
              await g.cine.voz(['Se apagó medio bar. El otro medio se apagó solo.', 'No cantó fuerte. Cantó como si nos lo contara a cada uno por separado y a los demás les pidiera disculpas.', 'Era una canción sobre un hombre que vuelve a casa todas las noches y se equivoca de puerta. En la última estrofa se queda.', 'Dorian la acompañaba sin mirarla. Nunca le había oído tocar así: con miedo de hacer ruido.']);
              Object.assign(V.vivian, { ...g.cine.enSala('bar', D), sit: 1, pose: null }); g.cine.corta((t) => [...g.cine.sala('bar', 3.4 + t * 0.012, 1.5, 3.7), ...g.cine.sala('bar', 5.2, 1.05, 2)]);
              await g.di('vivian', `
              @rox ^pJoder. ^nPerdón. ^lOtra.
              ~ No hubo otra. Bajó del escenario y cruzó el bar, y las conversaciones se fueron apartando. Se sentó enfrente.
              ^n¿Tiene fuego?
              ~ Busqué. No fumo. Busqué igual.
              ^aNo tiene. Nadie tiene. Es lo bueno. ^nUna mujer con un cigarrillo apagado siempre tiene a un hombre a menos de un palmo.
              - ¿Usted no fuma?
              ^pEs malo para la voz.
              ~ Se guardó el cigarrillo en el guante. Olía a algo caro que se estaba acabando.
              - ¿De quién es la canción?
              ^nDe Victor. No la escribió. La hizo.
              ^pHace dos años, en un club de la ciudad. Cuatro noches seguidas en la misma mesa, con el mismo clavel. ^nLa cuarta me cogió la mano y me dijo: «Por fin, Lena. Cásate conmigo antes de que se haga tarde».
              ~ El hielo de mi vaso se movió solo.
              ^tYo no me llamo Lena.
              - ¿Qué le contestó?
              ^tQue sí.
              ^nTenía treinta y dos años, tres vestidos y un cuarto con derecho a hornillo. ^lY nadie me había mirado así en la vida. Miraba a otra, de acuerdo. ^tPero la que estaba delante era yo.
              ? ¿Sabe quién era Lena? | a
              ? ¿Y el dinero? | b
              ? Cante la otra | c
              =a
              ^nLa de la radio. Me lo han contado ya en tres versiones. ^tLlevo dos años durmiendo en la vida de una muerta, señor Marsh. La cama es cómoda. ^lLo malo es la almohada.
              * rel vivian 3
              =b
              ^aHa tardado cuatro minutos. ^nLos demás lo preguntan en el primero. ^pNo hay dinero. Hay un hotel con goteras y un señor que me trata de usted.
              * rel vivian 1
              =c
              ~ Me miró un rato largo.
              ^vÉsa no la canto delante de gente.
              * rel vivian 2
              ==` + (viuda(g) ? `
              ^nSoy viuda desde hace muy poco. ^pTodavía no sé cuánto hay que esperar para según qué cosas. ^aAvíseme si me adelanto.` : `
              ^nSoy una mujer casada, señor Marsh. ^aSe lo digo para que lo eche de menos.`)); hoy(g, 'vivian', 4); }); } },
      ],
    },
    {
      id: 'x3', n: 'Diga que estaba conmigo', c: 6, p: 17, pts: 7, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ~ Llevaba el mismo vestido rojo. «A él le gustaba —dijo antes de que yo dijera nada—. Que mire la isla.»
        ^nLa mujer de la cerilla quiere saber dónde estaba yo la noche de Victor. Entre las dos y las cuatro.
        - ¿Y dónde estaba?
        ^pEn mi cuarto. ^nSola. ^aSuena fatal, ¿verdad? Lo he ensayado delante del espejo.
        ~ Se acercó un poco. No hacía falta: hablaba bajo para que hiciera falta.
        ^nDiga que estaba con usted.
        - ¿Cómo dice?
        ^pUsted tiene cara de que le crean. ^tYo tengo cara de que me creyeran hace cinco años.
        ? Hablaré con Vera | si
        ? No me pida eso hoy | no`,
      pasos: [
        { t: 'Pasar a ver a Vera', d: 'Tengo hasta la puerta para decidir qué digo', en: { npc: 'vera' }, run: async (g) => { await g.di('vera', `
              ~ No levantó la vista del papel.
              ^nAntes de que abra la boca, Marsh: ya sé a qué viene. Huele usted a su perfume.
              ? Estaba conmigo | mentira
              ? No sé dónde estaba. Pero no en su cuarto | verdad
              =mentira
              ~ La cerilla se paró.
              ^nBien. ^pUna pregunta fácil. ¿De qué color es la colcha del Suroeste?
              ~ Dije un color. No me acuerdo de cuál.
              ^aMiente usted como quien rellena un impreso. Con muy buena letra. ^nDeme eso. Ahora tengo una viuda sin coartada y un amigo con una falsa.
              * flag vcoart mentira
              * rel vera -1
              =verdad
              ^nGracias. ^pLe habrá costado. Tiene usted la oreja izquierda roja.
              * flag vcoart verdad
              * rel vera 2
              ==
              ~ Abrió el cajón, miró dentro y lo cerró.
              ^nLa vi yo. A las dos y cuarto, en el pantalán. Con un sombrero, una maleta pequeña y todo el Atlántico cayéndole encima. Mirando un ferry que no iba a salir.
              - ¿Y por qué no la ha detenido?
              ^pPorque volvió. ^tQuien mata a alguien no vuelve a subir la escalera.
              ^nPregúntele qué oyó. A mí no me lo va a decir. A usted a lo mejor. ^aCon esa cara.`); g.S.rel.vera.hoy = g.S.day; } },
        { t: 'Preguntarle a Vivian qué hacía en el muelle', en: { npc: 'vivian' }, run: async (g) => { await g.di('vivian', (g.S.flags.vcoart === 'mentira' ? `
              ^nDicen que ha dicho usted que mi colcha es verde.
              - ¿No lo es?
              ^aGranate. ^lPero gracias. Hacía mucho que nadie mentía por mí sin pasarme la cuenta.
              * rel vivian 3` : `
              ^eMe ha vendido.
              - He dicho que no lo sabía.
              ^nEs lo mismo con mejores modales. ^p…No. No es lo mismo. ^tSiéntese.
              * rel vivian 1`) + `
              ^tMe iba. ^nTenía la maleta hecha desde el jueves. Dorian había comprado dos billetes. Eso dijo. ^pTodo lo que dice Dorian suena a sábana limpia.
              - ¿Fue al muelle?
              ^aNo. ^nEs un hombre prudente. Había oído el parte del tiempo.
              ~ Se quitó un guante. Tardó. Debajo había una mano corriente, con un anillo que le quedaba grande.
              ^tY allí, bajo el agua, me acordé de que no le había cantado.
              - ¿A Victor?
              ^lTodas las noches, la misma. Se sentaba en su butaca y me decía: «Bajito, Lena, que la niña duerme». Si no, no cogía el sueño.
              ^tSubí corriendo. Estaba cerrado por dentro. Se oían dos copas. Y una risa.
              - ¿Qué clase de risa?
              ^pDe las buenas. ^nDe esas que te quitan el abrigo.
              * dicho vivian1
              ~ Se me enfrió la nuca. No dije nada. Hay cosas que es mejor oír sentado.
              ^tPensé: «Qué bien. Tiene visita». ^nY me fui a la cama. ^tDormí de un tirón, Leo. Eso es lo que no le he dicho a la de la cerilla.
              ? No podía saberlo | a
              ? Darle la mano | b
              =a
              ^nYa. ^tLo malo de no poder saberlo es que luego se sabe.
              * rel vivian 1
              =b
              ~ La tenía helada. No la apretó. Tampoco la quitó. Estuvimos así hasta que el anillo cogió temperatura.
              * rel vivian 3
              ==
              ~ Era la primera vez que me llamaba Leo. No se lo hice notar.`); hoy(g, 'vivian', 4); } },
      ],
    },
    {
      id: 'x4', n: 'Etiquetas', c: 7, p: 25, pts: 8, si: (g) => g.S.done.includes('c6'), falta: 'Que pase el temporal.', ini: `
        ~ Tenía un papel abierto en las rodillas, como se tiene un abanico.
        ^nDoscientos mil dólares. ^aDorian lo lee mejor que yo. Hace que parezca una carta de amor.
        - ¿Va a cobrarlo?
        ^pLea la última línea. No la lee nunca nadie.
        ~ «Beneficiaria: Lena Marlowe.» La letra era de Victor. Redonda, firme, segurísima.
        - …Lo siento.
        ^nYo no. Lo sé desde el primer día. La leí en el taxi.
        - Entonces ¿a qué ha venido?
        ~ Abrió la boca para decir algo bueno. Se le notó que lo tenía preparado. No lo dijo.
        ^tA que lo dijera. Una vez. Mi nombre. ^nA la lámpara le puso una etiqueta. A la pluma. A la niña le dejó una que hace llorar. ^t¿Sabe lo que pone en la mía? Nada. No hay.
        ? Déjeme mirar en el despacho | si
        ? Quizá sea mejor no saberlo | no`,
      pasos: [
        { t: 'Buscar entre los libros de Victor', d: 'En el despacho, al fondo del vestíbulo', en: { it: 'librosvictor' }, run: (g) => g.di('~', `
              ~ Estaban por todas partes. «Libro.» «Libro (aburrido).» «Éste ya.»
              ~ Entre dos tomos de derecho marítimo había un programa de un club de la ciudad. Noviembre de 1984. «Esta noche, Miss Vivian Vale.» En la foto llevaba el mismo sombrero.
              ~ Por detrás, pegada con muchísimo cuidado, había una etiqueta.
              ~ La leí de pie. Luego me senté en la silla que ponía «silla».
              * give etiqueta
              ~ Decidí que no me tocaba a mí contárselo. Le tocaba a él.`) },
        { t: 'Llevárselo a Vivian al pantalán', d: 'Por las noches se queda mirando el sitio por el que se va la gente', en: { zona: [20.4, 172, 6] }, h: [19, 26.5], esp: 'De noche, a partir de las siete, en el pantalán.', libre: 1, sitio: { vivian: [20.8, 173.4, PI / 2] }, run: (g) => g.cine.cita({ hora: Math.max(g.S.hour, 20.4), leo: { x: 21.7, z: 172.2, yaw: 1.2, pose: { look: [0.2, 0] } }, con: { vivian: { x: 21.8, z: 173.3, yaw: PI / 2, look: [-0.3, 0.1] } }, cam: [[24.9, 1.75, 171.2], [21.7, 1.35, 172.9], 0.015], mus: 'tristeza', fin: { x: 20.4, z: 171 } }, async (V) => { V.vivian.gira = 0.35; await g.di('vivian', `
              ^aSi es una factura, llega tarde. Soy pobre otra vez desde el martes.
              - Estaba en el despacho. Entre dos libros aburridos.
              * take etiqueta
              ~ Miró la foto. Se reconoció. Casi sonrió.
              ~ Le dio la vuelta.
              ~ «Se llama Vivian. No es Lena. Que no note que lo sé.»
              ~ No voy a describir lo que hizo la cara. Diré que hasta ese momento yo creía habérsela visto.
              ^s…
              ^t«Que no note que lo sé.»
              ~ El mar hizo lo suyo durante un rato.
              ^tDos años haciéndome la muerta para que él no sufriera. ^lY él, haciéndose el loco para que no sufriera yo.
              - Es lo más educado que he leído nunca.
              ^r¡Qué par de idiotas! ^tQué par de…
              ~ Se rió con la mano en la boca. Luego dejó de ser risa. Le puse la chaqueta por los hombros y miré al mar, que es lo que se hace.
              ~ Al cabo de un rato se sacó la póliza del guante.
              ^nBueno. ^n¿Tiene fuego?
              ~ Esta vez iba en serio.
              ? Buscar en los bolsillos | si
              ? «Espere. Lea otra vez el nombre» | no
              =si
              ~ En la chaqueta había una caja de cerillas del Medianoche. Quedaba una. La encendí.
              ~ Acercó el papel. La llama iluminó la última línea y las dos cabezas a la vez.
              ^s…Un momento. ^pLena Marlowe está muerta.
              - Desde el setenta y cuatro.
              ^sY lo de una muerta es de quien la hereda.
              ~ La cerilla me quemó los dedos. Me pareció bien.
              =no
              - Lena Marlowe está muerta. Y lo de una muerta es de quien la hereda.
              ~ Se quedó quieta. El guante, el papel, el sombrero. Todo.
              ==
              ^sLa niña del mostrador.
              - Victor no se equivocaba nunca de etiqueta.
              ~ Miramos los dos hacia el hotel. En la recepción había luz. Clara apuntaba algo.
              ^lViejo zorro. ^aViejo zorro precioso. ^nMañana se lo dejo encima del mostrador. Sin firmar. ^pUna madrastra tiene que hacer una cosa buena en la vida y negarla hasta el final.
              ~ Dobló la etiqueta en cuatro. Ésa no volvió al guante. Se la guardó en el otro lado, donde no se guardan papeles.`); g.S.flags.vpoliza = 1; hoy(g, 'vivian', 5); }) },
      ],
    },
    {
      id: 'x5', n: '¿Tiene fuego?', c: 7, p: 34, pts: 8, si: (g) => g.S.flags.emitido, falta: 'Todavía queda una noche por pasar.', ini: `
        ^nMe voy mañana. En el de las ocho y media.
        - ¿Con Wells?
        ^aHa comprado dos billetes. ^pSiempre compra dos. Era lo que más me gustaba de él y lo que peor llevé.
        ~ Se ajustó el guante, dedo por dedo.
        ^nEsta noche hago la maleta. ^pUsted duerme en Poniente, ¿verdad? ^vEs curioso. Por esa pared se oye todo.
        ? Estaré despierto | si
        ? Que tenga buen viaje | no`,
      pasos: [
        { t: 'Estar en Poniente cuando se haga de noche', d: 'A partir de las diez', en: { sala: 'hpon', hora: [21.8, 27] }, h: [21.8, 27], esp: 'Por la noche, a partir de las diez.', libre: 1, sitio: { vivian: 'hpon:puerta', dorian: [null] }, run: async (g) => { const v = await g.conversa(() => g.di('vivian', `
              ~ La oí abrir cajones. La oí cerrarlos. La oí no hacer nada, que es lo que mejor se oye.
              ~ Luego, tres golpes en la puerta. Muy educados.
              ~ Llevaba el vestido, los guantes, el sombrero y la maleta verde. Parecía que viniera a inscribirse.
              ^nHe hecho la maleta. ^pLuego la he deshecho. ^nLuego me he acordado de que no cierra.
              ` + (g.S.flags.vmaleta === 'no' ? `- Quédese el cinturón.
              ^aLo llevo puesto.
              ` : '') + `~ Se sacó el cigarrillo del guante. El de siempre. Ya tenía la forma de sus dedos.
              ^v¿Tiene fuego, Leo?
              ? Quitarle el cigarrillo de la mano | si
              ? Encendérselo | no`), 'vivian'); if (v !== 'si') { await g.conversa(() => g.di('vivian', '~ Se lo encendí. Tosió como quien no ha fumado en su vida. No había fumado en su vida.\n^r¡Qué asco! ^aDos años paseándolo…\n~ Nos reímos hasta que Clara dio un golpe en la tubería. Se quedó en mi silla hasta que clareó, hablándome de sombreros. De cómo se sabe, por el ala, si alguien piensa volver.\n~ A las ocho y media sonó la sirena. No se levantó.\n^lAnda. ^nSe me ha pasado.'), 'vivian'); hoy(g, 'vivian', 3); return; } await g.cine.noche('vivian', ['Se quitó los guantes. Primero uno y luego el otro. Los dejó en el respaldo de la silla, y desde allí, el resto de la noche, pareció que alguien nos aplaudía muy despacio.', '«Dos años durmiendo con una lámpara encendida —dijo—. Apágala tú.» La apagué. La etiqueta decía «lámpara». Alguien la había traído del despacho.', 'A las tres y siete, la pared del Noroeste dio dos golpecitos. Vivian contestó con otros dos. «Está bien —dijo—. Dice que está bien.»'], ['A las ocho y media sonó la sirena y no se movió nadie. En el pantalán, me contaron luego, un hombre de gris esperó hasta el final con dos billetes en la mano. Después volvió al hotel y pidió el desayuno. Para uno.', '—Vivian —dije.', '—¿Qué?', '—Nada. Por decirlo.', 'Se tapó la cara con la sábana. «Otra vez», dijo desde dentro.'], { h: 9.2 }); hoy(g, 'vivian', 5); } },
      ],
    },
  ],
};
