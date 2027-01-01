// Citas: se proponen a partir de cierta confianza, se elige sitio, y al día siguiente hay que estar allí. Cada una tiene sus gustos, su manera de pasarlo bien y su manera de tomarse un plantón.
import { frio } from './roces.js';
import { NPCS, AMORES } from './data.js';
import { HISTORIAS } from './vidas.js';
import { clamp } from './util.js';
const PI = Math.PI;
export const LUGARES = {
  benny: { n: 'Cenar en Benny’s', s: 'A las ocho. Con mantel de papel', h: 20, $: 6, en: 'benny:res2', d: 'en Benny’s', sala: 'benny' },
  bar: { n: 'Una copa en el Medianoche', s: 'A las nueve. Con música', h: 21, $: 4, en: 'bar:res3', d: 'en el Medianoche', sala: 'bar' },
  feria: { n: 'El tiovivo de la feria', s: 'A las cinco, con luz', h: 17, en: [-103.6, 88.2, -2.4], z: [-103.6, 88.2], d: 'en la feria de poniente' },
  estanque: { n: 'El pantalán del estanque', s: 'A las seis, cuando se hace de noche', h: 18, en: [66.4, -5.6, PI], z: [66.4, -5.6], d: 'en el estanque' },
  pico: { n: 'Las estrellas desde el Pico', s: 'A las nueve. Hay cuesta', h: 21, en: [-22.4, -43.4, 2.6], z: [-22.4, -43.4], d: 'en lo alto del Pico' },
  muelle: { n: 'Andar hasta el final del muelle', s: 'A las siete', h: 19, en: [20.6, 168, PI / 2], z: [20.6, 168], d: 'en el muelle' },
  poza: { n: 'La poza caliente de los baños', s: 'A las siete. Con bañador', h: 19, en: [-53.4, -85.4, -2.4], z: [-53.4, -85.4], d: 'en los baños', e: 3 },
};
// gusta · no: lo que prefiere no hacer · ve: lo que dice al llegar a un sitio que ni fu ni fa · la respuesta que empieza por «si» es la que le llega
export const CITAS = {
  vera: {
    gusta: ['muelle', 'benny', 'pico'], no: ['bar'], dice: '^nMañana. ^pSi no vengo es que ha pasado algo. Si ha pasado algo, tampoco venga usted.', noes: '^nEn el bar no. Allí todo el mundo me habla como si fuera a multarle.',
    planton: '^nAyer estuve de ocho a nueve y cuarto en un sitio. ^hLo he puesto en el parte como vigilancia. ^tNo hubo novedad.',
    pista: 'La agente Quint se pasa por el muelle cuando acaba el turno. Va sin linterna, para no tener que mirar nada.',
    muelle: `
      ~ Vera iba por el lado del agua, con las manos en la espalda. Al llegar al tercer amarre se paró.
      ^nAquí suelo dar la vuelta.
      - ¿Por qué aquí?
      ^pPorque desde este punto todavía veo la puerta de la comisaría.
      ~ La puerta estaba cerrada y la luz, apagada. No había nadie esperando.
      ? Pues hoy vamos hasta el final | si
      ? Entonces damos la vuelta | no
      =si
      ~ Miró la puerta una vez más. Luego se puso a mi lado y seguimos.
      ^hSon cuarenta y dos pasos más. ^nLos he contado muchas veces desde allí, pero nunca los había dado.
      ~ Al final del muelle nos sentamos con las piernas colgando. Vera se quitó la gorra y la dejó en medio. Al rato la cogió y la puso al otro lado.
      =no
      ~ Volvimos despacio. Delante de la comisaría sacó las llaves, las miró y se las guardó otra vez.
      ^nBuenas noches, Marsh. ^pGracias por no insistir. ^hCreo.
      ==`,
    benny: `
      ~ Vera leyó la carta entera, incluido el teléfono de la imprenta.
      ^nPóngame lo de siempre.
      ~ Benny miró la libreta, la pasó hacia atrás y levantó la cabeza. «Agente, usted nunca ha cenado aquí.»
      ^i…
      ^nSiempre me lo llevo. ^pEs verdad.
      ? ¿Y dónde se lo come? | si
      ? Yo le recomiendo la tarta | no
      =si
      ^nDe pie. En la mesa de los objetos perdidos, que es la única que está vacía. ^cNo me mire así. Es una mesa muy buena.
      ~ Le acerqué el salero. Vera se quitó el cinturón con la porra y la radio, y lo colgó en el respaldo. Fue como ver a alguien quitarse los zapatos.
      ^aTarta también. ^nY dos tenedores.
      =no
      ^nNo me gusta lo dulce.
      ~ Cuando trajeron la mía se comió la punta, el borde y casi todo el centro. Lo fue haciendo sin mirar, como quien registra un bolsillo.
      ==`,
    pico: `
      ~ Desde el Pico se veían todas las luces. Vera las fue señalando con la barbilla.
      ^nLa de Nell. La de la clínica. Gus. ^pÉsa lleva encendida desde el martes. Mañana me paso.
      - ¿Siempre sube a esto?
      ^nA comprobar que están todas.
      ? ¿Y quién comprueba la suya? | si
      ? Falta la de la feria | no
      =si
      ~ Tardó tanto en contestar que se apagó una.
      ^pNadie. ^cBueno. ^nYa sabe usted cuál es. La segunda por la derecha, encima de la farmacia que cerró.
      ~ La busqué. Se la había dejado encendida.
      ^gAsí, si sube otro día, me cuenta.
      =no
      ^nLa feria está cerrada.
      ~ Miré mejor. Había una luz pequeña, junto a la noria. Vera ya estaba apuntando la hora.
      ==` },
  odile: {
    gusta: ['feria', 'estanque', 'bar'], no: ['benny'], dice: '^a¡Vale! ^nAviso a los míos de que mañana cierro antes.', noes: '^i¿En Benny’s? Es que la última vez me guardó la pala en la nevera. ^nMejor en otro sitio.',
    planton: '^tAyer te esperé un rato, Leo. ^nLuego me puse a hablar con una señora que también esperaba. ^pA la hora me di cuenta de que había muerto en el sesenta y uno.',
    pista: 'A la chica del cementerio le gusta la feria vacía. Dice que allí por lo menos se nota que falta alguien.',
    feria: `
      ~ Odile había traído un trapo y le estaba limpiando los ojos a un caballo.
      ^nÉste es Bruno. Aquél, no lo sé. Le he puesto «Señor».
      ~ Me senté en Señor. Crujió. Ella se subió de lado a Bruno, con las dos manos en la barra.
      ^p¿Oyes la música?
      - No hay corriente desde hace años.
      ^nYa. ^p¿La oyes?
      ? Un vals. Va un poco rápido | si
      ? Sólo oigo el viento | no
      =si
      ^r¡Porque lo lleva un chico nuevo!
      ~ Me eché hacia delante para que el caballo no se quedara atrás. Odile se agarró a la barra y cerró los ojos en la curva.
      ~ Cuando nos bajamos, el suelo del tiovivo estaba un palmo más allá de donde lo habíamos dejado. ^dNo lo había empujado nadie. ^nOdile dejó dos monedas en la taquilla.
      =no
      ^nNo pasa nada. ^gA mí el primer día tampoco me salía.
      ~ Estuvo tarareándolo bajito para que yo lo cogiera. Al acabar me preguntó si no me había mareado.
      ==`,
    estanque: `
      ~ Odile llevaba un bote de cristal con una vela dentro. La puso en el agua y le dio un empujoncito.
      ^nEs por los que no salen en la lista. ^pHay que decir un nombre que nadie haya dicho hoy.
      ? Lena | si
      ? Ahora mismo no se me ocurre ninguno | no
      =si
      ~ Odile lo repitió. La vela dio una vuelta entera y se fue derecha al centro del estanque, aunque no soplaba nada.
      - ¿Eso es normal?
      ^p…
      ^dNo. ^nNormalmente se apagan en la orilla.
      ~ Nos quedamos hasta que dejó de verse. Me había cogido la manga, no la mano. La tenía bien agarrada.
      =no
      ^aEntonces di el tuyo, que es lo que hace la gente cuando no sabe.
      ~ Lo dije. Me sentí raro, como al oír mi voz en una cinta. Odile me dio unos golpecitos en la espalda.
      ==`,
    bar: `
      ~ Odile pidió un vaso de leche y se lo sirvieron en copa de champán.
      ^nEs que Rox sabe que es mi día libre.
      ~ Cada vez que entraba alguien lo miraba de arriba abajo y movía los labios.
      - ¿Qué haces?
      ^iCalcular. ^nEs sin querer. Uno noventa. Uno sesenta y cinco, con sombrero.
      ? ¿Y yo? | si
      ? Eso da un poco de miedo | no
      =si
      ^hUno ochenta y uno. ^gPero a ti no te he hecho sitio. ^nMe quedan dos, y se los tengo guardados a gente que me cae peor.
      ~ Es lo más bonito que me han dicho en un bar. Brindamos, ella con la leche.
      =no
      ~ Se tapó los ojos con la mano y miró por entre los dedos.
      ^nYa está. Hoy no mido a nadie. ^i…Uno setenta. Perdón.
      ==` },
  rox: {
    gusta: ['muelle', 'poza', 'benny'], no: ['bar'], dice: '^aUna cita de las de quedar. ^oLa última acabó en boda, cielo. ^nVale.', noes: '^h¿En el Medianoche? Cielo, eso no es una cita, eso es mi turno.',
    planton: '^hMe arreglé, ¿sabes? ^nCon medias. ^tA las once me las quité, las lavé y las tendí. ^pHoy no canto lo que me pidas.',
    pista: 'A Rox no la invites a un bar, que se levanta a secar los vasos. Le gusta el agua caliente y que no le pidan canciones.',
    muelle: `
      ~ Rox se descalzó al llegar a las tablas y me dio los zapatos para que los llevara yo.
      ^nMi primer marido se fue desde aquí. El segundo llegó aquí. ^hEl tercero se cayó, pero volvió a subir.
      ~ Las olas pegaban debajo de las tablas. Uno, dos. Uno, dos.
      ^pLlevo todo el día sin cantar y se me ha metido una. ^nNo me la pidas.
      ? No he dicho nada | si
      ? Venga, un trocito | no
      =si
      ~ Seguimos andando. A la mitad empezó a tararear. Yo miré al agua, como si no lo hubiera notado. Se sabía sólo una estrofa y la cantó tres veces.
      ^lLos demás siempre aplauden, ¿sabes? ^gTú te has quedado ahí, con mis zapatos.
      =no
      ~ Cantó un trocito. Le salió muy bien. Le salió como en el bar, con los ojos puestos en la última mesa.
      ^nDos dólares, cielo. ^hEs broma. ^o…Casi.
      ==`,
    poza: `
      ~ Rox se había recogido el pelo con un lápiz del bar. Metió un pie, soltó una palabrota y luego se metió entera, hasta la barbilla.
      ^aAy, Señor. ^nNueve años fregando con agua fría al lado de esto.
      ~ El vapor le fue quitando el maquillaje. Tenía pecas. No se las había visto nunca.
      ^i¿Qué miras?
      ? Que tienes pecas | si
      ? Nada, nada | no
      =si
      ~ Se llevó la mano a la nariz para taparlas. Luego la bajó.
      ^cSon del norte. Con los focos no se ven, y mi madre decía que parecía que me habían salpicado.
      ~ Nos quedamos callados, con el agua por el cuello. Se oía gotear la ruina. ^gRox apoyó la cabeza en la piedra y se durmió tres minutos. Los conté.
      =no
      ^hMal. ^nCuando un hombre dice «nada, nada», o se ha corrido el rímel o hay una culebra.
      ~ Era el rímel. Lo limpiamos con la punta de mi toalla y nos reímos bastante.
      ==`,
    benny: `
      ~ Rox se sentó y al momento se levantó a por las servilletas. La senté otra vez.
      ^iEs la costumbre.
      ~ Benny trajo los platos. Ella los giró un cuarto de vuelta, primero el suyo y luego el mío, para que la carne quedara delante.
      ^pNadie me había puesto nunca la mesa. ^nEn casa la ponía yo. Con los tres.
      ? Hoy no se levanta ni a por sal | si
      ? Ya estás acostumbrada | no
      =si
      ~ Aguantó toda la cena. Cuando se acabó el agua me miró a mí, miró la jarra y se sentó encima de las manos.
      ^r¡Trae la jarra, que me va a dar algo!
      ~ Al salir me cogió del brazo. ^lIba muy despacio, como si se hubiera puesto unos zapatos nuevos.
      =no
      ^nYa. ^pEso decía el segundo.
      ~ Recogió la mesa ella. Benny quiso pagarle.
      ==` },
  clara: {
    gusta: ['estanque', 'muelle', 'pico'], no: ['bar'], dice: '^iEspera, que lo apunto. ^nYa está. ^cLo he puesto en la página de las averías. No tengo otra.', noes: '^iEn el bar me van a preguntar si ya funciona la caldera. ^n¿Puede ser otro sitio?',
    planton: '^nNo pasa nada, Leo. ^tDejé la recepción sola por primera vez en ocho años y cuando volví no había llamado nadie. ^pEso también está bien saberlo.',
    pista: 'La hija de Lasalle sólo descansa donde no se oiga el teléfono. En el estanque no se oye.',
    estanque: `
      ~ Clara puso el reloj encima de las tablas, boca abajo.
      ^n¿Oyes?
      - No.
      ^aNo suena nada. ^lSon las seis y no suena nada.
      ~ Un pez saltó a lo lejos. Ella se puso de pie. Se volvió a sentar.
      ^iCreía que era la tres. La luz de la tres.
      ? El hotel sigue ahí. Se ve el tejado | si
      ? ¿Quieres que volvamos? | no
      =si
      ~ Miró el tejado, entre los abedules, y lo midió con dos dedos.
      ^hQué pequeño. ^gDesde dentro parece que no cabe en ninguna parte.
      ~ Se echó hacia atrás y se quedó tumbada en las tablas. La trenza le colgaba sobre el agua. Cuando se levantó tenía la punta mojada, y no la escurrió.
      =no
      ~ Lo pensó de verdad. Vi cómo echaba la cuenta.
      ^nDiez minutos más. ^pY luego otros diez. Pero tú no me los digas.
      ==`,
    muelle: `
      ~ Clara saludó al ferry, que no estaba.
      ^nDe pequeña venía todos los días. Me sabía los nombres de los que se bajaban antes de que se bajaran.
      - ¿Cómo?
      ^aPor las maletas. ^pLa tuya no la reconocí.
      ~ Se había levantado viento. Se le empañaban las gafas y no veía dónde acababan las tablas.
      ? Ofrecerle el brazo | si
      ? Avisarle del escalón | no
      =si
      ~ Se quitó las gafas, las guardó y se agarró.
      ^cAsí veo menos todavía. ^nPero tú ves bien, ¿no?
      ~ Fuimos hasta el final contándole yo lo que había. Una boya. Un cormorán. Nadie. Le gustó sobre todo lo de «nadie».
      =no
      ^nEse escalón lo arreglé yo.
      ~ Tropecé yo.
      ==`,
    pico: `
      ~ Clara subió la cuesta contando los escalones del hotel. «Cuarenta y ocho… Aquí estaría la tercera planta.»
      ~ Arriba sacó un termo, dos tazas de las buenas y un trapo para no rayar la piedra.
      ^nLas he sacado sin apuntarlo.
      ? No se lo diré a nadie | si
      ? Mañana las apuntas | no
      =si
      ^r¡Son las tazas de las bodas! ^aNo hemos tenido una boda desde el setenta y nueve.
      ~ Nos bebimos el café mirando hacia abajo. Se le movían los labios. Estaba contando ventanas.
      ^lHay una encendida en el tercero. ^pTe la has dejado tú.
      ~ Yo la había apagado. ^dMe acordaba del clic.
      =no
      ~ Sacó la libreta. La tuve que sujetar yo para que no se la llevara el viento. Apuntó «2 tazas, aire».
      ==` },
  iris: {
    gusta: ['poza', 'bar', 'estanque'], no: ['feria'], dice: '^nMañana, entonces. ^hVenga usted cenado. No pienso fijarme en lo que come, pero me fijaría.', noes: '^nLa feria, no. ^hHe cosido a demasiados niños de ese tiovivo.',
    planton: '^nLe esperé cuarenta minutos. ^pEs lo que se espera a un anestesista. ^eNo vuelva a hacerlo.',
    pista: 'La doctora receta los baños a todo el mundo y ella nunca va. Dice que no ha encontrado a nadie con quien no hablar.',
    poza: `
      ~ Iris entró en el agua como se entra en un quirófano. Llevaba los guantes puestos.
      ^nCuarenta y uno con dos. Quince minutos. Ni uno más.
      - Lleva los guantes, doctora.
      ^i…
      ^nSí.
      ~ Los miró un momento, debajo del agua. Parecían las manos de otra persona.
      ? No dejar de mirar hacia los árboles | si
      ? Ofrecerme a quitárselos | no
      =si
      ~ Oí cómo se soltaba el primero, y luego el segundo. Cuando me volví los había dejado en el borde, uno encima del otro.
      ^lHace mucho que no notaba el agua con las manos. ^nResulta que está caliente por todas partes.
      ~ A los quince minutos no dijo nada. A los treinta tampoco.
      =no
      ^nPuedo sola, gracias.
      ~ No pudo. Se le habían pegado. Acabamos tirando cada uno de un dedo y salieron con un ruido espantoso. ^hIris pidió que aquello no constara.
      ==`,
    bar: `
      ~ Iris escuchó la primera canción con los ojos cerrados y dos dedos en la muñeca.
      ^nSetenta y dos. ^pCuando modula sube a ochenta.
      - ¿Se toma el pulso con la música?
      ^nAlguien tendrá que hacerlo.
      ? Alargarle la muñeca | si
      ? Invitarla a bailar | no
      =si
      ~ Me puso los dedos. Eran muy fríos. Siguió mirando al escenario.
      ^hNoventa y seis. ^cEstá usted sentado, Marsh. ^pNo hay ninguna razón para eso.
      ~ Hasta que acabó la canción no me devolvió la mano.
      =no
      ^nNo bailo. ^pTengo mal el oído interno. ^iEs mentira. No sé bailar.
      ~ Le marqué el compás en la mesa, con dos dedos. Al rato lo llevaba ella con el pie.
      ==`,
    estanque: `
      ~ Iris había traído el tablero magnético y lo puso entre los dos.
      ^nLe doy la torre. ^hCon la luz que hay, se la doy entera.
      ~ Jugamos hasta que no se distinguían las blancas de las negras. Seguimos de memoria.
      ^pAlfil a cinco.
      - Ahí tiene un peón.
      ^i¿Mío?
      ? Suyo. Mueva otra vez | si
      ? Lo siento. Pieza tocada | no
      =si
      ^gEs usted el primero que me deja hacer trampa.
      ~ Movió. Fue peor que lo de antes. Perdió por primera vez desde que la conozco, y se quedó mirando el rey tumbado con una sonrisa que no le había visto.
      =no
      ^nTiene usted razón. ^eNo soporto que tenga razón.
      ~ Me ganó en seis jugadas, a oscuras.
      ==` },
  sunny: {
    gusta: ['poza', 'pico', 'feria'], no: ['bar'], dice: '^s¡¿Una cita?! ¡Vale! ^i¿Hay que llevar algo? ^nYo llevo la llave inglesa, por si acaso.', noes: '^nUf, en el bar me duermo. ^i¡Me dormí encima de un señor!',
    planton: '^eTe estuve esperando una hora, ¿sabes? ^nLuego vi que había una tuerca floja y la apreté. ^tY luego ya no había nada más que apretar.',
    pista: 'Sunny no sabe estarse quieta, pero en la poza flota boca arriba y no dice ni palabra. Lo ha visto el del correo.',
    poza: `
      ~ Sunny entró de un salto. Nos quedamos con la mitad del agua.
      ^r¡Perdón! ¡Perdón! ^a¡Qué maravilla!
      ~ Se puso a buscar por el fondo con el pie y de dónde salía el chorro. Encontró una tubería de 1887. La acarició.
      ^nSi te pones aquí, te da en la espalda. ^p¿Te la doy?
      ? Que se quede ella con el chorro | si
      ? Pedirle que me deje un rato | no
      =si
      ~ Se puso de espaldas al chorro. Se le fueron bajando los hombros, primero uno y luego el otro. Creo que era la primera vez que los veía abajo.
      ^lOye, Leo. ^nMañana tengo que entregar dos motores. ^pY ahora mismo me da igual. ^i¿Eso es malo?
      - No.
      ^g¡Pues otro rato!
      =no
      ~ Me lo dejó. Estuvo dándome instrucciones. «Más a la izquierda. No tanto. Ahí. ¿A que sí?»
      ~ Tenía razón.
      ==`,
    pico: `
      ~ Sunny subió corriendo, bajó a buscarme y volvió a subir.
      ^n¡Ésa se mueve!
      - Es un avión.
      ^n¿Y aquélla?
      - También se mueve. Es el mismo.
      ~ Se tumbó en la hierba con los brazos en cruz. Olía a gasolina y a jabón de naranja.
      ^pMi padre decía que las estrellas son remaches. ^nQue si falta uno, se entera todo el casco.
      ? ¿Y falta alguno? | si
      ? No son remaches, son soles | no
      =si
      ~ Levantó el dedo y lo fue moviendo muy despacio. Se paró en un hueco negro, encima del mar.
      ^tAhí. ^gLo he mirado muchas veces. ^nPero aguanta, ¿eh? Que lleva doce años y aguanta.
      ~ Me tumbé a su lado. Al rato me dio con el pie. Había encontrado otro avión.
      =no
      ^nYa lo sé, tonto. Lo pone en los libros.
      ~ Lo dijo sin enfadarse. Pero dejó de señalar.
      ==`,
    feria: `
      ~ Cuando llegué, Sunny estaba dentro del motor del tiovivo. Sólo le asomaban las botas.
      ^s¡Dale a la palanca cuando yo te diga! ^n¡Cuando te diga! ^e¡Todavía no he dicho nada!
      ? Esperar | si
      ? Darle ya | no
      =si
      ^aAhora.
      ~ Se encendieron cuatro bombillas. El tiovivo dio una vuelta y media, echando humo, con dos notas de un vals. Luego se paró. Sunny salió con la cara negra.
      ^z¡¿Has visto?! ¡¿Lo has visto?! ¡Una y media!
      ~ Me dio un abrazo. Tengo la huella de la llave inglesa en la gabardina. No la he cepillado.
      =no
      ~ Se oyó un golpe, un «¡ay!» y una risa. Saltó un caballo de su barra y se quedó mirando al mar.
      ^r¡Casi me quedo sin cejas!
      ==` },
  vivian: {
    gusta: ['bar', 'poza', 'muelle'], no: ['estanque'], dice: '^nEncantada. ^hLlegaré nueve minutos tarde. Siempre son nueve.', noes: '^nEl barro y yo no nos tratamos, señor Marsh.',
    planton: '^nNo se disculpe. ^pMe han dejado plantada en hoteles mucho mejores que éste. ^tPero en ninguno me había hecho ilusión.',
    pista: 'A la señora Lasalle le gusta que la inviten a lo que no pediría ella. Y no le pregunte por el marido. Que le pregunte por los sombreros.',
    bar: `
      ~ Vivian llegó nueve minutos tarde y eligió la silla desde la que se veían las dos puertas.
      ^aPídame algo que no pediría mi marido.
      ? Una cerveza | si
      ? Champán | no
      =si
      ~ La miró como se mira a un perro que se acerca demasiado. Luego dio un trago largo. Le quedó espuma en el labio.
      ^r¡Está horrible! ^n¿Puedo tomarme otra?
      ~ A la segunda se quitó un guante. A la tercera me contó cómo se coloca un sombrero para que no te vean llorar. ^lMe lo explicó con una servilleta. Se le daba muy bien.
      =no
      ^nAh. ^pÉl siempre pedía champán.
      ~ Se lo bebió a sorbos muy pequeños. Dejó la mitad, con el borde limpio.
      ==`,
    poza: `
      ~ Vivian llevaba un gorro de baño con flores de goma. Me retó con la mirada a que dijera algo.
      ^n1961. Cannes. ^hEra de mi suegra.
      ~ Bajó los escalones con una mano en el aire, como si alguien se la sujetara.
      ? Darle la mano | si
      ? Alabarle el gorro | no
      =si
      ~ La apoyó sin mirarme. Al llegar abajo no la soltó enseguida.
      ^pNo sé nadar, señor Marsh. ^nLlevo toda la vida diciendo que no me apetece.
      - Aquí se hace pie.
      ^lYa. ^gPor eso he venido.
      ~ Anduvo de un lado a otro de la poza, muy seria, moviendo los brazos. «¿Parece que nado?» Le dije que sí.
      =no
      ^aEs usted un embustero encantador.
      ~ Se le soltó una margarita. Estuvo toda la tarde dando vueltas entre los dos.
      ==`,
    muelle: `
      ~ Vivian me dio el brazo antes de que yo se lo ofreciera.
      ^nAndemos como si fuéramos a alguna parte.
      ~ Sus tacones se metían entre las tablas. Cada pocos pasos tenía que parar y sacarlos, y lo hacía como si fuera parte del paseo.
      ^p¿Sabe lo que echo de menos? ^nQue me lleven la contraria.
      ? No me lo creo | si
      ? Como usted diga | no
      =si
      ^s¿Cómo dice?
      - Que no me lo creo. Lo que echa de menos es ganar.
      ~ Se paró en seco. Se echó a reír de una forma distinta a la de siempre, más fea, con un ronquido en medio. Se tapó la boca.
      ^cNo ha oído usted eso.
      =no
      ^h…
      ^nEs usted un caballero, señor Marsh. ^oQué lástima.
      ==` },
};
const TIBIO = {
  benny: ['~ Cenamos sin prisa. Benny había puesto una vela en una lata de tomate y pasó tres veces a ver si seguía encendida.', '~ Cuando trajo la cuenta había apuntado la vela: «0 $, pero que conste».'], bar: ['~ Nos sentamos al fondo. Se hablaba mal, con la música, así que acabamos escribiéndonos cosas en los posavasos.', '~ Me guardé uno. Ponía «¿Qué?».'],
  feria: ['~ Dimos una vuelta entre las casetas. En la de tiro quedaba un oso de peluche, colgado por una oreja.', '~ Lo enderezamos entre los dos y seguimos.'], estanque: ['~ Estuvimos en el pantalán hasta que empezó a levantarse la niebla. No pasó nada. Un pez, creo.', '~ A la vuelta íbamos hablando más bajo que a la ida.'],
  pico: ['~ Arriba hacía más viento del que esperábamos. Nos pusimos detrás de la piedra grande y compartimos mi bufanda, una punta cada uno.', '~ Las estrellas las vimos a la vuelta, desde el camino.'], muelle: ['~ Fuimos y volvimos dos veces. A la segunda, el farol del final se apagó al pasar y se encendió otra vez detrás de nosotros.', '~ «Será la bombilla», dije. ^dLa bombilla la había visto yo en el suelo, rota.'],
  poza: ['~ Con el vapor no nos veíamos la cara, y se hablaba mejor así.', '~ Cuando salimos, la ropa estaba doblada de otra manera. ^dNinguno de los dos había salido del agua.'],
};
const MAL = ['~ Aquello no fue una buena idea. Se le notó desde el principio, y yo se lo noté, y lo notó.', '~ A la media hora dijo que mañana madrugaba. Yo dije que también.'];

// ---------- que no ----------
// pedírselo antes de tiempo se puede. Otra cosa es que diga que sí. frio: no le cae bien · pronto: todavía no hay confianza · roto: está dolida · pesado: a la tercera
const NO = {
  vera: { frio: '^e¿Me está invitando a salir un sospechoso?\n- ¿Soy sospechoso?\n^nHace un minuto era sólo un forastero.\n~ Lo apuntó. Con la hora.', pronto: '^nNo.\n~ Esperé por si había más.\n^nEs una frase completa, Marsh.', roto: '^dSalga, sí. ^nPor esa puerta.', pesado: '^nVan tres. ^pA la cuarta tengo un impreso.' },
  odile: { frio: '^sUy. ^aYo sólo salgo con gente que se queda.\n~ Miró hacia las tumbas para que no hubiera dudas.', pronto: '^p¿Como una cita? ^iNo, no. Si ni siquiera sabes cómo me llamo de segundo.\n- ¿Cómo?\n^hEso es de la segunda cita.', roto: '^tHoy no me apetece ni que me traigas flores. ^nY fíjate dónde trabajo.', pesado: '^aHarold lo pidió cuatro veces. ^nLa quinta ya no pudo.' },
  rox: { frio: '^hCielo, me lo pregunta uno cada noche. ^nAl de ayer le cobré la copa doble.\n~ Me llenó el vaso de agua hasta arriba.', pronto: '^aQué mono. ^nNo.\n~ Ya estaba sirviendo al de al lado.', roto: '^eDilo más alto, que los del fondo no te han oído. ^nComo la otra vez.', pesado: '^nA la tercera invita la casa. ^hA que te vayas.' },
  clara: { frio: '^nLa habitación incluye toallas, desayuno y llave. ^pEso no.\n~ Giró el libro de registro hacia su lado.', pronto: '^i¿Mañana? Mañana tengo… ^nsábanas.\n~ Ninguno de los dos hizo nada por ayudar a la frase.', roto: '^nSi es por la factura, se la preparo.', pesado: '^nLe voy a poner un cartel de «No molestar». ^hA mí.' },
  iris: { frio: '^nEso que nota se llama insomnio, señor Marsh. ^pLe receto que se vaya.', pronto: '^nNo salgo con pacientes.\n- No soy su paciente.\n^pTodavía no le he dado el alta de eso.', roto: '^nNo.\n~ Ni siquiera me tomó el pulso.', pesado: '^nRepetir la misma dosis esperando otro efecto. ^pEso también tiene nombre.' },
  sunny: { frio: '^e¿Una cita? ¡Si me has hecho perder una tarde entera buscando la página doce!\n~ Subió el motor para no oír la respuesta.', pronto: '^s¡Ay! ^iNo sé. Es que aún no sé si me caes bien o si es que me gusta cómo suenas.\n- ¿Cómo sueno?\n^nComo un carburador frío.', roto: '^nEstoy ocupada.\n~ Estaba apretando un tornillo que ya no daba más vueltas.', pesado: '^r¡Otra vez! ^nHe puesto una raya en la pared. Pregunta cuántas, anda.' },
  vivian: { frio: '^hQué rápido. ^nLos hombres que corren tanto suelen estar huyendo, señor Marsh.\n~ Me arregló la corbata y me dio la vuelta hacia la puerta.', pronto: '^aPodría decirle que sí y no aparecer. ^nLe digo que no porque me cae usted un poco bien.', roto: '^aQué detalle. ^nCuando sepa usted con quién quiere cenar, avíseme.', pesado: '^nInsistir es un arte. ^pEn usted se queda en costumbre.' },
};
const nivel = (g, id) => { const f = frio(g, id), r = g.S.rel[id]; return !CITAS[id] || !r?.met ? null : f === 'hielo' ? 'frio' : f === 'roto' ? 'roto' : r.e < 2 ? 'pronto' : null; };
// ¿se le puede pedir, aunque vaya a decir que no? Una vez al día, y no mientras la historia pone otra cosa por medio
export const tienta = (g, id) => !!nivel(g, id) && !g.S.cita && g.S.flags['nc_' + id] !== g.S.day && !g.hora.on && (id !== 'clara' || !g.S.flags.hermana || !!g.S.flags.libre);
export async function niega(g, id) { const S = g.S, k = nivel(g, id), n = (S.flags['ncs_' + id] = (S.flags['ncs_' + id] || 0) + 1); S.flags['nc_' + id] = S.day; await g.di(id, n % 3 === 0 && k !== 'roto' ? NO[id].pesado : NO[id][k]); S.rel[id].p = Math.max(0, S.rel[id].p - 1); g.ui.cierra(); g.ui.toast(k === 'pronto' ? `${NPCS[id].c} todavía no me conoce lo bastante` : k === 'roto' ? `Con ${NPCS[id].c} primero hay que arreglar lo otro` : `A ${NPCS[id].c} ni siquiera le caigo bien aún`); }

// ---------- para qué sirve que salga bien ----------
// a la mañana siguiente se nota: cada una ayuda con lo suyo
const FAVOR = {
  vera: { t: ['Al despedirnos, Vera me dijo por dónde empezaría ella.', '«Cuando alguien le mienta, cállese. Cuente hasta cinco. Lo demás lo hacen solos.»'], s: 'Consejo de Vera: un fallo más en los próximos tres careos', f: (g) => { g.S.flags.consejo = 3; } },
  odile: { t: ['Odile me llenó los bolsillos de lo que había ido cogiendo por el camino. No la había visto agacharse.'], s: 'Odile me ha enseñado a mirar el suelo', f: (g) => { g.give('crisantemo', 2); g.give('castanas', 2); g.sube('ojo', 12, 'cita', 'odile'); } },
  rox: { t: ['Rox me dio un beso en la mejilla y un billete doblado. «Lo del billete es del bar. Que barres muy bien.»'], s: 'Rox me ha adelantado la paga', f: (g) => { g.dinero(9); } },
  clara: { t: ['A la mañana siguiente, en el libro de cuentas, la casilla de la 306 tenía dos noches tachadas. Con regla.'], s: 'Clara: dos noches pagadas en el hotel', f: (g) => { g.S.flags.noches = (g.S.flags.noches || 0) + 2; } },
  iris: { t: ['Iris me miró el fondo de los ojos en el portal. «Hoy va a dormir», dijo. Y dormí.'], s: 'Iris: tres días aguantando mejor el cansancio', f: (g) => { g.S.flags.alta = g.S.day + 3; } },
  sunny: { t: ['Sunny me metió una bolsa de papel por la ventanilla de la noche. Dentro había tornillos, una tabla y una nota: «Para lo que se te rompa».'], s: 'Sunny me ha enseñado dos trucos', f: (g) => { g.give('chatarra', 3); g.give('tabla', 1); g.sube('manos', 12, 'cita', 'sunny'); } },
  vivian: { t: ['Vivian me enseñó a decir que no con una sonrisa. Practicamos hasta la puerta. Me lo dijo ella once veces.'], s: 'Vivian me ha enseñado a hablar', f: (g) => { g.sube('labia', 14, 'cita', 'vivian'); } },
};
export const buena = (g, id) => !AMORES.includes(id) || (g.auto && !g.sitios) || (g.S.citas?.[id]?.bien || 0) > 0 || g.S.rel[id]?.e >= 3;

// ---------- hasta dónde deja llegar la historia ----------
const TOPE = [0, 8, 14, 19, 25, 33, 60, 999, 999], ETAPA = [0, 1, 2, 2, 3, 3, 4, 4, 4];
export const tope = (g, id) => (AMORES.includes(id) ? Math.max(TOPE[g.cap()], ...(HISTORIAS[id] || []).filter((h) => (h.c || 1) <= g.cap()).map((h) => h.p || 0)) : 1e9);
export const etapaMax = (g, id) => (AMORES.includes(id) ? ETAPA[g.cap()] : 4);
export const frenado = (g, id) => AMORES.includes(id) && g.S.rel[id]?.met && g.S.rel[id].p >= tope(g, id) && g.cap() < 7;
const FRENO = ['Con {n}, de momento, hasta aquí. En la isla había un muerto y los dos pensábamos en él más de lo que decíamos.', '{n} y yo nos habíamos quedado en un punto del que no se pasaba hablando. Tendría que ocurrir algo. Algo de lo otro.', 'Cuanto más sabía de {n}, más pesaba lo que no sabía de la isla. Había que seguir por ahí.'];
export const freno = (g, id) => { const f = g.S.flags, k = 'tope_' + id; if (f[k] === g.cap() || !g.started) return; f[k] = g.cap(); (g.avisos ||= []).push(() => g.piensa('~ ' + FRENO[(g.cap() + id.length) % 3].replace('{n}', NPCS[id].c))); };

// ---------- quedar ----------
export const hora = (S) => (S.hour < 5 ? S.hour + 24 : S.hour), H = (h) => `a las ${['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once'][h > 12 ? h - 12 : h]}`;
export const puede = (g, id) => { const S = g.S, r = S.rel[id]; return !!CITAS[id] && !frio(g, id) && r?.e >= 2 && g.cap() >= 2 && !S.cita && !S.q[(HISTORIAS[id] || []).find((h) => S.q[h.id])?.id] && (id !== 'clara' || !S.flags.hermana || !!S.flags.libre) && S.day - (S.citas?.[id]?.dia ?? -9) >= 3; };
export async function propone(g, id) { // ya hablando con ella
  const S = g.S, C = CITAS[id], sabe = S.citas?.[id]?.sabe || [], L = Object.entries(LUGARES).filter(([, l]) => !l.e || S.rel[id].e >= l.e).map(([k, l]) => ({ t: l.n, s: l.s + (sabe.includes(k) ? (C.gusta.includes(k) ? ' · Le gusta' : ' · No le hizo gracia') : ''), e: l.$ ? `$${l.$}` : '', no: l.$ && S.money < l.$ ? 'No me llega el dinero' : 0, v: k }));
  const k = await g.ui.lista(`¿Adónde le digo a ${NPCS[id].c}?`, L); if (!k) return; const o = ((S.citas ||= {})[id] ||= { n: 0, dia: -9, sabe: [] });
  if (C.no.includes(k)) { if (!o.sabe.includes(k)) o.sabe.push(k); return g.di(id, C.noes); }
  S.cita = { id, l: k, dia: S.day + 1, h: LUGARES[k].h }; await g.di(id, C.dice); g.ui.cierra(); g.sfx('apunte'); g.ui.toast(`Apuntado: mañana ${H(LUGARES[k].h)}, con ${NPCS[id].c}, ${LUGARES[k].d}`); g.save?.();
}
export const sitio = (g, id) => { const c = g.S.cita; return c && c.id === id && c.dia === g.S.day && hora(g.S) >= c.h - 0.5 && hora(g.S) < c.h + 1.8 ? LUGARES[c.l].en : undefined; };
export const lista = (g, id) => { const c = g.S.cita; return !!c && c.id === id && c.dia === g.S.day && hora(g.S) >= c.h - 0.5 && hora(g.S) < c.h + 1.8; };
export const texto = (g) => { const c = g.S.cita; if (!c) return ''; return `${c.dia === g.S.day ? 'Hoy' : 'Mañana'} ${H(c.h)}, con ${NPCS[c.id].c}, ${LUGARES[c.l].d}.`; };
export const marca = (g) => { const c = g.S.cita, l = c && LUGARES[c.l]; if (!l) return null; if (l.z) return l.z; const q = g.vec.puertaDe(l.sala); return [q.x, q.z]; };
export function vigila(g) { // cada hora: avisa de la cita y cobra los plantones
  const S = g.S, c = S.cita; if (!c || g.hora.on || g.ocupado || g.actores) return; const h = hora(S), d = S.day - (S.hour < 5 ? 1 : 0);
  if (d > c.dia || (d === c.dia && h >= c.h + 1.8)) { S.cita = null; const ot = g.trama.sitio(c.id); if (ot !== undefined) return; const r = S.rel[c.id]; r.p = Math.max(0, r.p - 3); ((S.citas ||= {})[c.id] ||= { n: 0, sabe: [] }).dia = S.day; S.citas[c.id].plan = 1; (g.avisos ||= []).push(() => g.piensa(`~ Me acordé de golpe. Había quedado con ${NPCS[c.id].c} ${LUGARES[c.l].d}. Miré la hora y luego miré la hora otra vez.`)); return; }
  if (d === c.dia && !c.av && h >= c.h - 1.6) { c.av = 1; g.sfx('apunte'); g.ui.toast(`${H(c.h)[0].toUpperCase() + H(c.h).slice(1)} he quedado con ${NPCS[c.id].c} ${LUGARES[c.l].d}`); }
}
export const reproche = (g, id) => g.S.citas?.[id]?.plan; export async function oyeReproche(g, id) { g.S.citas[id].plan = 0; g.S.rel[id].hoy = g.S.day; await g.di(id, CITAS[id].planton); }

// ---------- la cita ----------
export const plano = (g, id, k) => {
  const r = (s, q) => { const S = g.int.S[s], p = g.int.punto(s, q); return { x: p.x - S.cx, y: p.y - 80, z: p.z - S.cz, yaw: p.yaw, sit: 1 }; };
  if (k === 'benny') { const a = r('benny', 'res1'), b = r('benny', 'res2'); return { sala: 'benny', leo: { ...a, pose: { look: [0, 0.08] } }, con: { [id]: { ...b, look: [0, 0.05] } }, cam: [[-2.7, 1.55, 1.45], [-5.05, 0.98, 1.7], 0.01], fin: { sala: 'benny', x: -3.4, z: 1.7 } }; }
  if (k === 'bar') { const a = r('bar', 'res3'), m = { ...a, x: a.x + 0.02 }; return { sala: 'bar', leo: { ...m, z: a.z - 0.27, pose: { look: [-0.3, 0.05] } }, con: { [id]: { ...m, z: a.z + 0.27, look: [0.3, 0.05] } }, cam: [[a.x + 2.5, 1.5, a.z + 1.7], [a.x + 0.25, 0.98, a.z], 0.012], fin: { sala: 'bar', x: 2.6, z: 0.4 } }; }
  if (k === 'feria') return { leo: { x: -103.55, z: 88.85, yaw: 0.9, y: 0, pose: { look: [-0.35, 0] } }, con: { [id]: { x: -104.1, z: 89.25, yaw: 0.9, look: [0.35, 0] } }, cam: [[-101.2, 1.6, 92.2], [-103.9, 1.15, 89], 0.02], mus: 'dusk', fin: { x: -102, z: 90 } };
  if (k === 'estanque') { const e = g.G.world.inter.find((q) => q.id === 'pantalan'), s = (dx) => ({ x: e.sx + dx, y: e.y + e.sy, z: e.sz, abs: 1, yaw: PI, sit: 1 }); return { leo: { ...s(0.27), pose: { look: [0.3, 0.1] } }, con: { [id]: { ...s(-0.27), look: [-0.3, 0.1] } }, cam: [[63.6, 1.5, -10.2], [66, 0.75, -7.1], 0.02], mus: 'dusk', fin: { x: 66, z: -2 } }; }
  if (k === 'pico') return { leo: { x: -21.55, z: -41.75, yaw: PI + 0.5, pose: { look: [0.2, -0.2] } }, con: { [id]: { x: -22.15, z: -42.05, yaw: PI + 0.4, pose: { look: [-0.2, -0.2] } } }, cam: [[-19, 1.8, -44.6], [-21.9, 1.3, -41.9], 0.02], fin: { x: -21, z: -41 } };
  if (k === 'muelle') return { leo: { x: 21.4, z: 170.05, yaw: PI / 2, pose: { look: [0.2, 0.05] } }, con: { [id]: { x: 21.4, z: 169.42, yaw: PI / 2, look: [-0.25, 0.05] } }, cam: [[18.3, 2, 167.5], [21.7, 1.2, 169.75], 0.015], fin: { x: 20, z: 168 } };
  const o = g.G.world.onsen, y = o.y - 0.72; return { leo: { x: o.x - 0.38, y, z: o.z - 0.6, abs: 1, yaw: 0.45, sit: 1, pose: { bath: 1, look: [0.2, 0] } }, con: { [id]: { x: o.x + 0.38, y, z: o.z - 0.55, abs: 1, yaw: -0.45, sit: 1, pose: { bath: 1, sit: 1 } } }, cam: [[o.x + 0.7, 1.4, o.z + 1.6], [o.x, 0.98, o.z - 0.6], 0.01], mus: 'dusk', fin: { x: o.x + 0.4, z: o.z + 4.6 } };
};
export async function cita(g, id) {
  const S = g.S, c = S.cita, k = c.l, C = CITAS[id], l = LUGARES[k], o = ((S.citas ||= {})[id] ||= { n: 0, sabe: [] }), esp = C[k], B = k === 'poza'; S.cita = null; if (l.$) g.dinero(-Math.min(l.$, S.money)); const ve = esp && (o.vio ||= []).includes(k) ? 0 : 1; let v = null;
  if (B) await g.banadores.carga(['leo', id]); const q = plano(g, id, k); q.hora = Math.max(hora(S), c.h);
  await g.cine.cita(q, async () => { if (B) g.sfx('splash'); v = esp && ve ? await g.di(id, esp) : await g.di('~', (C.no.includes(k) ? MAL : TIBIO[k]).join('\n')); }, B ? { antes: () => { g.banadores.pon('leo', 1); g.banadores.pon(id, 1); }, luego: () => { g.banadores.pon('leo', 0); g.banadores.pon(id, 0); } } : undefined);
  if (esp && ve) o.vio.push(k); if (!o.sabe.includes(k)) o.sabe.push(k); o.n++; o.dia = S.day; S.rel[id].hoy = S.day; g.trato(id, (C.gusta.includes(k) ? 4 : 2) + (v === 'si' ? 2 : 0)); if (v === 'si') g.sube('labia', 4, 'cita', id); g.avanza(1.5); g.player.st = clamp(g.player.st + 14, 1, g.maxSt()); if (B) S.flags.bano = S.day; S.flags.citas = (S.flags.citas || 0) + 1;
  const bien = C.gusta.includes(k) && (v === 'si' || !esp || !ve); if (bien) { o.bien = (o.bien || 0) + 1; const F = FAVOR[id]; await g.ui.fade(true, '', 0.5); await g.ui.lee(F.t); await g.ui.fade(false, '', 0.5); F.f(g); g.ui.toast(F.s); g.trama.toca('cita', id); g.sync(); return void g.save?.(); }
  if (C.no.includes(k) || (esp && ve && v === 'no')) { o.mal = (o.mal || 0) + 1; g.ui.toast(esp ? `El sitio le gustaba a ${NPCS[id].c}. Lo que dije, menos` : `A ${NPCS[id].c} no le ha gustado`); g.trama.toca('cita', id); return void g.save?.(); }
  g.ui.toast(C.gusta.includes(k) ? `A ${NPCS[id].c} le gusta este sitio. Me lo he apuntado` : `Estuvo bien. Pero a ${NPCS[id].c} le gustan más otras cosas`); g.trama.toca('cita', id); g.save?.();
}
export const pistas = (g) => AMORES.filter((id) => g.S.rel[id]?.met && CITAS[id]).map((id) => CITAS[id].pista);
export const gustos = (g, id) => { const s = g.S.citas?.[id]?.sabe || [], n = (k) => LUGARES[k].n.toLowerCase().replace('benny', 'Benny').replace('medianoche', 'Medianoche').replace('pico', 'Pico'), si = s.filter((k) => CITAS[id].gusta.includes(k)), no = s.filter((k) => CITAS[id].no.includes(k)); return `${si.length ? `Le gusta ${si.map(n).join(', ')}.` : ''} ${no.length ? `Mejor no: ${no.map(n).join(', ')}.` : ''}`; };
