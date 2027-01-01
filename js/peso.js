// Lo que pesa. Cuando Leo se entera de algo de su madre o del asesinato no pasa página: se para, le vuelve a la cabeza donde menos falta hace,
// se lo cuenta a alguien y, si quiere, se lo escribe a ella. Las cartas que escribe vuelven a salir al final.
// tras: paso de la historia que lo provoca · ya: lo que hace nada más saberlo · eco: dónde le vuelve · con: a quién se lo puede contar · carta: lo que le escribe
import { sfx } from './audio.js';

export const PESO = {
  tel: {
    tras: 'c1:3', n: 'La voz de la 307',
    ya: ['Antes de salir volví a subir. Me arrodillé en el pasillo y miré por debajo de la puerta de la 307. Había polvo hasta el umbral. Ni una pisada.', 'En mis manuales hay una lista para los ruidos. La repasé en voz alta. Las tuberías. La radio de otro huésped. Un sueño. Cuando llegué al final me di cuenta de que estaba hablando en susurros, para que no me oyeran desde dentro.', 'Bajé la escalera de dos en dos. En la acera se me doblaron las rodillas y tuve que agarrarme al farol.'],
    eco: { poli: '~ ^pDesde la comisaría se veía la ventana de la 307. Me cambié de sitio para no tenerla delante.', bar: '~ Detrás de la barra había un teléfono. Estuve todo el rato pendiente de que no sonara.', benny: '~ En la tienda había un expositor de teléfonos de juguete. Uno tenía el auricular descolgado. ^dLo colgué.' },
    con: {
      nell: `
        - Nell, usted no cree en esas cosas, ¿verdad?
        ^p¿En cuáles?
        - Anoche me llamaron por mi nombre desde la 307. Y ese teléfono no tiene cable.
        ~ Siguió picando cebolla. Picaba cada vez más fino.
        ^n¿Y cómo te llamaron?
        - ^iLeo.
        ^n¿Largo o corto?
        ~ Se lo dije como lo había oído. Dejó el cuchillo en la tabla.
        ^tAsí te llamaba ella cuando me leía tus cartas.
        - ^s¿Me está diciendo que es mi madre?
        ^nTe estoy diciendo que esta noche cenas aquí conmigo. ^gY que si te da miedo subir, te acompaño hasta el rellano. A mí también me lo da, no te creas.`,
      vera: `
        - Quiero denunciar una cosa y no sé cómo se llama.
        ^nDígala y ya le pongo yo el nombre.
        - Alguien habla por un teléfono que no está conectado.
        ~ Empezó a escribir. Se paró a la mitad del renglón.
        ^p¿Le ha amenazado?
        - Me ha llamado por mi nombre.
        - ^eNo me lo estoy inventando.
        ^nYo no he dicho eso. ^tHay tres denuncias como la suya en ese cajón, Marsh. La última es mía. ^iNo la cursé.`,
      benny: `
        - Benny, ¿un teléfono puede sonar sin línea?
        ^s¡Ven aquí!
        ~ Me metió detrás del expositor y bajó la persiana hasta la mitad.
        ^p¿Cuántos tonos?
        - Siete.
        ^d¿Y se te pusieron los pelos de punta? ^n¿Aquí, o aquí?
        - ^mAquí. Y me temblaban las piernas. No sé cómo volví a la cama.
        ~ Me dio una chocolatina sin cobrármela.
        ^lMenos mal. Pensaba que era yo solo.`,
      bell: `
        - Capitán, ¿usted ha oído alguna vez algo raro en el hotel?
        ^aLas cañerías, hijo. Llevan quejándose desde la guerra.
        - Esto hablaba. Dijo mi nombre.
        ~ Se le quedó la mano quieta encima del cabo que estaba enrollando.
        ^p¿Y qué más dijo?
        - Nada más.
        ^aPues eso es que se acostó usted cansado. ^nEl primer día de barco se oye de todo.
        ~ Volvió a enrollar el cabo. Le salió una vuelta al revés.`,
    },
    carta: { q: 'Puse la hoja y me quedé con los dedos encima de las teclas.', op: [['¿Eres tú?', 'Mamá: Si la de anoche eras tú, no me des otro susto así. Si no eras tú, perdone.'], ['Quien sea, que me deje en paz', 'A quien corresponda: En el capítulo de averías no viene usted. Le ruego que no vuelva a llamar.'], ['Me ha gustado oírlo', 'Mamá: Hacía tiempo que no me llamaba nadie así. He dormido en el suelo, pero me ha gustado oírlo.']] },
  },
  expediente: {
    tras: 'c1:4', n: 'Dicen que mi madre mató a Lena',
    ya: ['Salí de la comisaría sin despedirme y me dejé el abrigo en la silla. Tuve que volver a por él. Vera me lo tendió desde la puerta y no dijo nada.', 'Me senté en el bordillo. Cuando llamaron para decirme que mi madre se había ahogado yo tenía veintiún años. Le pregunté a la telefonista si la conferencia la pagaba yo.', '«Ada Marsh mató». Probé a decirlo entero, en voz baja. No me salía el final de la frase. Vomité detrás de un seto y me limpié con el sobre de la editorial.'],
    eco: { hotel: '~ ^dDos huéspedes dejaron de hablar cuando entré. Hasta ayer habría pensado que era por los zapatos.', bar: '~ En el espejo de la barra vi que tenía la misma arruga que ella entre las cejas. ^iMe la aplasté con el dedo.', benny: '~ Benny vendía el plano de la isla con la emisora marcada con una cruz. ^tHabía creído que era un adorno.' },
    con: {
      nell: `
        - He leído el expediente.
        ~ Nell apagó el fuego antes de volverse.
        ^tYa. ^p¿Has comido?
        - ^jPone que la mató, Nell. Lo pone con la hora. ¿Por qué no me lo dijo nadie? ¿Por qué no me lo dijo usted anoche, cuando me sentó ahí a cenar?
        ^tPorque cogiste la cuchara igual que ella. ^nY no me atreví.
        ~ Me había puesto de pie y no sabía para qué. Nell me empujó por el hombro hasta que volví a sentarme.
        ^jTu madre no mató a nadie. ^fEso te lo digo yo, y se lo dije a aquel guardia, y no lo apuntó.
        - ¿Está segura?
        ^lEstoy segura de que sacó un pan del horno a las diez para que te lo llevaran el lunes. ^tSe quedó ahí encima hasta que se puso verde.`,
      vera: `
        - Lleva usted dos años leyendo esos folios.
        ^nSí.
        - ^e¿Y nunca se le ocurrió escribirme?
        ~ Aguantó la mirada. Luego abrió un cajón y puso encima de la mesa una carta con mi dirección. Estaba sin echar.
        ^tLa empecé once veces. ^nNo se me ocurría ninguna manera de preguntarle si su madre era capaz.
        - No lo sé. ^tÉsa es la verdad. Hace una semana le habría dicho que no la conocía tanto.
        ^nPues empecemos por ahí. ^gSiéntese un rato. No hace falta que hable.`,
      benny: `
        ~ Benny me vio la cara y le dio la vuelta al cartel de la puerta.
        ^tTe lo han enseñado.
        - ^jTú también lo sabías. Lo sabía toda la isla menos yo.
        ^iEl día que bajaste del barco iba a decírtelo. Te hice la foto y luego no me salió.
        - ¿Tú qué crees que pasó?
        ^nQue mi padre tenía una cinta y nadie quiso oírla. ^fYo no creo que fuera ella, Leo. Y yo soy de los que se lo creen todo.`,
      rox: `
        - ¿En el bar se habla de mi madre?
        ^nCuando entra alguien nuevo. ^iLes gusta contarlo.
        - ^e¿Y usted qué hace?
        ^nSubo el piano, cielo.
        ~ Me puso delante un vaso de agua. Lo cogí con las dos manos, porque con una se movía.
        ^fA mí me cosió un vestido la noche que dicen que mató a alguien. Le temblaba menos el pulso que a ti ahora.`,
      bell: `
        - Acabo de leer lo de mi madre, capitán.
        ~ Se quitó la gorra.
        ^kLo siento de veras, hijo. ^nYo me enteré al llegar con el pan. ^lCosas así no tendrían que escribirse.
        - Alguien tuvo que ver algo.
        ^pCon aquella niebla, nadie. ^qHágame caso. Le llevo yo mismo en el primer barco, sin billete. Hay cosas que duelen menos desde lejos.
        ~ Me dejó la mano en el hombro un buen rato. Se lo agradecí.`,
    },
    carta: { q: 'Escribí «Mamá» y dos puntos. Estuve media hora mirando los dos puntos.', op: [['No me lo creo', 'Mamá: Dicen que mataste a tu amiga. No me lo creo, y no sé si no me lo creo porque te conozco o porque no te conozco.'], ['Dime si fuiste tú', 'Mamá: Dime si fuiste tú. No me voy a enfadar. Eso es lo que me decías tú a mí, y luego te enfadabas.'], ['¿Por qué no me avisaste?', 'Mamá: Tenías billete para el lunes. Si estabas metida en algo, podías haberme llamado el domingo. Yo estaba en casa. Estaba siempre en casa.']] },
  },
  temperatura: {
    tras: 'c3:5', n: 'A las tres, Lena ya estaba muerta',
    ya: ['Lo leí tres veces. Luego me senté en el suelo de la clínica, entre la camilla y los libros, con la carpeta encima de las rodillas.', 'No había sido ella. Lo dije en voz alta y me salió una risa muy fea, que no era mía. Me tapé la boca por si entraba Iris.', 'Doce años. En doce años yo no había preguntado ni una vez. Me apreté los ojos con las muñecas hasta que vi luces.'],
    eco: { hotel: '~ ^lEn el vestíbulo me dieron las buenas tardes y por poco les digo que no había sido ella.', bar: '~ ^aPedí un café y dejé de propina todo lo que llevaba suelto. Rox contó las monedas y no preguntó.', capilla: '~ ^tMe senté en el último banco. Le debía una disculpa y no sabía en qué postura se pedía.' },
    con: {
      nell: `
        - Nell. No fue ella.
        ~ Estaba de espaldas. Se agarró al borde del fregadero.
        - Está escrito. Lena murió antes. ^sMi madre no pudo ser.
        ^bDoce años diciéndolo. ^wDoce años, Leo, y me traían a casa porque gritaba en la plaza.
        ~ Se sentó en el suelo de la cocina, con el delantal y todo. Me senté con ella. Estuvimos allí hasta que se pegó el guiso.
        ^gQue se pegue.`,
      vera: `
        - Lea esto. No se siente todavía.
        ~ Vera leyó la ficha de pie. Después se quitó la piruleta de la boca y la dejó en el cenicero, con mucho cuidado.
        ^s«Entre las 2:40 y las 2:55.»
        - ^jAlguien lo tachó. Alguien cogió una pluma y tachó a mi madre.
        ^nBaje la voz, Marsh, que están las ventanas abiertas. ^fY déjeme que le dé la mano. Hace dos años que quería dársela a alguien por esto.`,
      odile: `
        - Odile, ¿a los muertos se les puede pedir perdón?
        ^dClaro. ^iEs casi lo único que se puede hacer con ellos.
        - Creí lo que ponía en un papel. ^kDos semanas enteras.
        ^g¿Y antes?
        - Antes no creía nada. Eso es peor.
        ~ Arrancó una margarita que había salido torcida y me la metió en el ojal.
        ^aA mí me dijo una vez que los jueves no te echaba de menos. Que los otros seis días, sí. ^iBueno, lo puso en el libro de los ensayos.`,
      clara: `
        - Clara, Ada no fue. Tengo el papel.
        ~ Se le cayó el llavero. Las llaves se abrieron en abanico por el suelo y ninguno de los dos se agachó.
        ^s¿Seguro?
        - Seguro.
        ^tYo le tenía puesta una vela, por si acaso. ^iUna por si no había sido y otra por si sí.`,
    },
    carta: { q: 'Esta vez empecé a teclear antes de sentarme del todo.', op: [['Perdona', 'Mamá: Perdona. He tardado doce años en preguntar y medio minuto en creérmelo cuando me lo dijeron.'], ['Voy a encontrar a quien lo hizo', 'Mamá: No fuiste tú. Ahora quiero saber quién ha dejado que lo pareciera. No sé qué haré cuando lo tenga delante. En eso no he salido a ti, creo.'], ['Se lo voy a contar a todos', 'Mamá: Se lo voy a contar a todos, uno por uno, aunque no me pregunten.']] },
  },
  partida: {
    tras: 'c3:7', n: 'Una niña en la cabaña',
    ya: ['Saqué todas las cartas de mi madre y las puse por orden encima de la cama. Busqué la del invierno del cincuenta y ocho.', '«Por aquí todo igual. Abrígate.» Ocho años me había tenido preocupado que no contara nada. No contaba nada porque había algo que contar.', 'Le di un puñetazo al colchón. Rebotaron las cartas y volvieron a caer desordenadas. Tuve que empezar otra vez por la primera.'],
    eco: { cabana: '~ ^tEn el marco de la puerta había unas rayas hechas a lápiz, con fechas. Me puse de espaldas contra ellas. Ninguna era mía.', benny: '~ Una mujer le ataba los cordones a una niña en la puerta de la tienda. ^iEsperé a que terminasen para entrar.', bar: '~ ^pMe preguntaron si tenía familia. Dije que no, luego que sí, y acabé pidiendo otra cosa.' },
    con: {
      nell: `
        - ^eUsted sabía que mi madre crio a una niña.
        ^tSí.
        - ^bAnoche me preguntó qué cenaba de pequeño. ¿Y ella qué cenaba? ¿Lo mismo que le ponía a la otra?
        ~ Nell dejó que terminara. Luego me acercó el plato del pan.
        ^nTe ponía a ti primero. ^lPreparaba la cena y antes de servir decía: «Ahora Leo estará cenando». Y miraba el reloj. ^kTodas las noches, hijo. La niña aprendió a esperar.`,
      rox: `
        - ¿Alguna vez ha tenido celos de alguien que no tiene la culpa?
        ^aDe casi todos mis maridos, cielo.
        ~ No me reí. Rox dejó el trapo.
        ^t¿Es por Clara?
        - Yo tenía un cajón de cartas. Ella tenía a mi madre.
        ^gElla tenía a una mujer que se levantaba de la mesa cada vez que llegaba el correo. ^nPregúntale quién iba a mirar el buzón.`,
      odile: `
        - ¿Has enterrado a alguien con dos familias?
        ^nMuchas veces. ^iSe ponen cada una a un lado y no se miran.
        - ¿Y qué haces tú?
        ^aMe equivoco a propósito con las sillas. Así tienen que sentarse mezclados.`,
      gus: `
        - Gus, ¿tú sabías lo de la niña?
        ^nLe hice la cuna.
        ~ Me lo dijo mirando el sedal.
        - ^j¿Y no pensaste que en otro sitio había un niño?
        ^iSí.
        ~ Tardó tanto en seguir que creí que ya estaba.
        ^iPor eso no cobré.`,
    },
    carta: { q: 'Metí la hoja torcida y la dejé torcida.', op: [['Estoy enfadado contigo', 'Mamá: Estoy enfadado. Es la primera vez que te lo digo. En las cartas ponía siempre «estoy bien» porque costaba lo mismo de sello.'], ['¿Me echabas de menos?', 'Mamá: ¿Me echabas de menos cuando la acostabas a ella? No hace falta que contestes. Nell dice que mirabas el reloj.'], ['La has criado bien', 'Mamá: La has criado bien. Me ha costado media botella escribir esta línea.']] },
  },
  gus: {
    tras: 'c5:2', n: 'Sé dónde está mi madre',
    ya: ['Le di las gracias a Gus. Creo que se las di. Eché a andar y no paré hasta que se acabó el camino.', 'La cuarenta y una. Había pasado por delante la segunda semana. Le había preguntado a Odile de quién era, y mientras me contestaba me había apoyado encima para sacarme una piedra del zapato.', 'Me dejé caer de rodillas en la hierba y me agarré a ella con las dos manos, como si la isla se moviera. Lloré con la boca abierta. Cuando llegué al hotel Clara me miró los pantalones y no apuntó nada.'],
    eco: { hotel: '~ ^tEn la cocina habían puesto un cubierto de más. Nell lo ponía todas las noches. Hasta hoy no había preguntado para quién.', capilla: '~ ^tDesde la puerta de la capilla se veía el cementerio. Conté hasta cuarenta y una y me di la vuelta.', bar: '~ Alguien pidió «La nana de Ada» para hacer una gracia. ^eMe levanté. Rox le retiró la copa antes de que yo llegase.' },
    con: {
      odile: `
        - Hace dos semanas me apoyé en la lápida de mi madre para quitarme un zapato.
        ~ Odile no se rió. Se sentó a mi lado en la tapia.
        ^tYo le decía todos los días «y a usted también». ^iSi llego a saber que eras tú el que venía, te habría avisado de que estabas hablando delante de ella.
        - ^k¿Qué dije?
        ^gQue el sitio era bonito.`,
      vera: `
        - ¿Va a detener a Gus por enterrarla?
        ^pHabría que abrir un expediente. ^nSe me ha acabado el papel.
        ~ Tenía un paquete entero en la balda, a su espalda. Le puso la gorra encima.
        - ^wNo sé qué hacer con las manos, Vera. Me las miro y no sé qué hacer.
        ~ Me dio a pelar un lápiz. Luego otro. Afilé la caja entera.`,
      nell: `
        ~ Entré en la cocina y Nell supo que lo sabía. Nos quedamos los dos de pie, uno a cada lado de la mesa.
        ^w¿Está entera?
        - Gus dice que parecía dormida.
        ^wDoce años poniéndole el plato. ^t¿Tú sabes la de veces que he tirado sopa por el fregadero?
        - ^gEsta noche nos la comemos nosotros.
        ~ Sacó el tercer plato del escurridor, lo secó por los dos lados y lo guardó en el armario.`,
      clara: `
        - Clara, está arriba. Ha estado siempre arriba.
        ^sYo paso por ahí todos los domingos.
        - Ya.
        ~ Se tapó la cara con la libreta verde. Le puse la mano en la espalda y noté cómo intentaba respirar sin hacer ruido.
        ^tLe llevaba flores a la de al lado porque a ésa no le llevaba nadie. Me sobraban dos o tres y se las dejaba a ella. ^iLas que me sobraban, Leo.`,
    },
    carta: { q: 'Escribí la fecha. Escribí el sitio. Era el mismo sitio.', op: [['Ya sé dónde estás', 'Mamá: Ya sé dónde estás. Son ciento siete escalones. He contado mal mucho rato.'], ['No fui a tu entierro', 'Mamá: No fui a tu entierro porque no hubo. Me dijeron que no había cuerpo y pensé, menos mal, así no tengo que ir. Te lo cuento a ti porque no se lo puedo contar a nadie.'], ['¿Tuviste frío?', 'Mamá: Gus dice que te envolvió en su abrigo. No tiene otro, por eso va siempre con el impermeable. Quería que supieras que me lo ha contado.']] },
  },
  cuna: {
    tras: 'c5:4', n: '¿De quién es la cuna?',
    ya: ['Siempre había contado aquel verano de la misma manera. Que me porté mal y mi madre se cansó de mí. Lo conté en el colegio, lo conté en la mili y se lo conté a una mujer con la que estuve a punto de casarme.', 'Había hecho una pregunta. Nada más. Y para que no volviera a hacerla me metieron en un barco con una bolsa de ciruelas.', 'Se me fue el calor de la cara. Estuve un rato en la escalera de la clínica, agarrado a la barandilla, mirándome los zapatos. Me seguían pareciendo pequeños.'],
    eco: { hotel: '~ ^tEn la cocina del hotel había una silla más baja que las demás. Me senté en ella. Me acordaba del dibujo del hule.', cabana: '~ ^tMedí con las manos el hueco que quedaba entre la cama y la pared. Sí. Ahí cabía.', benny: '~ ^iBenny vendía cubos rojos, de playa. Compré… no, no lo compré. Lo volví a poner en la pila.' },
    con: {
      nell: `
        - Nell, usted estaba en la cocina aquel día.
        ~ No me preguntó qué día.
        ^kEstaba pelando guisantes.
        - ^bY al siguiente me mandaron a casa. Tenía siete años. ¿Nadie pudo decirme que no era por mí?
        ^kYo te di un bollo.
        - Me acuerdo del bollo.
        ~ Se le llenaron los ojos. Se los secó con el codo, porque tenía las manos mojadas.
        ^tTendría que haberte dicho algo. ^lLo pensé cuando ya no se veía el barco.`,
      rox: `
        - ¿Tú me perdonarías una tontería de cuando tenía siete años?
        ^a¿Cuál?
        - Hice una pregunta.
        ~ Rox dio la vuelta a la barra, me agarró la cara con las dos manos y me miró como si buscara dónde estaba la avería.
        ^gNo hay nada que perdonarte, cielo. ^gY ahora dilo tú.
        - No hay nada que…
        ~ No pude acabar la frase. Rox la terminó por mí.`,
      vera: `
        - ¿Un niño de siete años puede estropear una cosa así?
        ^nUn niño de siete años puede ser testigo. ^tY los mayores le tuvieron miedo, Marsh. Eso es lo que pasó.
        - Nunca lo había pensado al revés.
        ^gPues lleve usted la cuenta. De momento es la única persona de este caso que preguntó lo que había que preguntar.`,
    },
    carta: { q: 'Me costó encontrar la eme.', op: [['Creí que te habías cansado de mí', 'Mamá: Creí que te habías cansado de mí. Llevo veintiséis años procurando no cansar a nadie.'], ['Podías habérmelo explicado', 'Mamá: Podías habérmelo explicado. Yo sabía guardar secretos. Te guardé el de que fumabas.'], ['Ya lo entiendo', 'Mamá: Ya lo entiendo. No digo que me guste. Digo que lo entiendo.']] },
  },
  victor: {
    tras: 'c6:8', n: 'La butaca de Victor',
    ya: ['Aquella noche me senté en el vestíbulo y oí dos golpes y un paso. Me levanté para abrirle la puerta. Era la persiana.', 'Le había dado la mano el día anterior. Estaba tibia y él me había preguntado, muy educado, si me quedaba a comer.', 'Había leído «asesinato» en cuatro folios, y era una palabra. Esta vez había sujetado yo la puerta mientras su hija lo miraba.'],
    eco: { hotel: '~ ^kEn el sofá del vestíbulo seguía hundido el lado de la derecha. Nadie se sentaba. Yo tampoco.', bar: '~ ^kHabía una copa servida y nadie delante. Rox me vio mirarla y la vació en la pila.', benny: '~ Debajo del mostrador Benny guardaba una bolsa con el nombre de Victor. Eran etiquetas nuevas. ^iLas pagué yo.' },
    con: {
      clara: (g) => (g.S.done.includes('z2') ? `
        ~ Clara estaba sentada en el sofá del vestíbulo, en el lado izquierdo. Tenía en las rodillas el cuadernillo que le habíamos escrito a su padre.
        ^k«Manual de uso de Victor Lasalle.» ^pNo sabía que lo había subrayado.
        ~ Me lo enseñó. En la página tres, donde ponía «Clara es su hija», había una raya doble. Al margen, con letra muy pequeña: «Sí».
        - Lo sabía.
        ^lLo sabía muchas veces. ^k¿Me lees lo de cómo se hace el café? Con tu voz de manual.
        ~ Se lo leí. Se quedó dormida en «espere a que deje de sonar».` : `
        ~ Clara estaba sentada en el sofá del vestíbulo, en el lado izquierdo.
        ^k¿Te importa no sentarte ahí todavía?
        ~ Me senté en el suelo, a sus pies. Me puso la mano en la cabeza como si fuera un mueble, y la dejó allí.
        ^kLleva todo el día sonándome en los oídos. Dos golpes y un paso.
        - A mí también.
        ^l¿Sí? ^cCreía que era yo.`),
      nell: `
        - Le oigo andar, Nell.
        ^kYo le he puesto el desayuno. ^wDos tostadas, con la corteza quitada. Las he tenido que tirar.
        - ^qQuien lo haya hecho se sentó con él. Brindó con él.
        ^nCállate un momento, hijo. ^kAhora cállate y ponme la mano aquí, que se me pase.`,
      rox: `
        - ¿Cuánta gente tiene una copa como las de Victor?
        ^nEsta noche no te voy a contestar a eso. ^tEsta noche se bebe por él y mañana preguntas.
        ~ Sacó una botella sin etiqueta. Le había puesto una ella misma: «Whisky. Es tuyo».
        ^lSe la escribí yo, cielo. Me lo pidió con una vergüenza…`,
      iris: `
        - ¿Sufrió?
        ^fNo.
        ~ Lo dijo demasiado deprisa. Se quitó los guantes y volvió a empezar.
        ^tUn poco. Al principio. ^nLe he prometido a usted no volver a escribir una hora falsa, así que tampoco le voy a decir una mentira pequeña.
        - Gracias.
        ^gNo me las dé. Siéntese conmigo.`,
    },
    carta: { q: 'Me sudaban los dedos. Me los sequé en el pantalón.', op: [['Ha vuelto a pasar', 'Mamá: Ha vuelto a pasar. Y esta vez estaba yo.'], ['Cuida de él', 'Mamá: Va para allá un señor con chaleco. Si no se acuerda de ti, dile que mire en el bolsillo.'], ['Tengo miedo', 'Mamá: Tengo miedo. No se lo he dicho a nadie, y eso que aquí me preguntan mucho.']] },
  },
  bell: {
    tras: 'c7:1', n: 'August Bell',
    ya: ['Me lavé las manos. Me las lavé otra vez. Me había llevado la maleta. Me había dado ciruelas, y yo me había comido las más grandes.', 'Había traído en su barco la corona de mi madre, a la sombra, para que llegara fresca. Me lo contó él, y yo me había emocionado.', 'Rompí una silla de la 307. No fue queriendo; quise apartarla. Luego recogí los trozos y los fui encajando en el suelo, hasta que volvieron a parecer una silla.'],
    eco: { hotel: '~ ^qEn el perchero del vestíbulo estaba colgada la gorra del capitán. Había entrado a tomar café. Dije «buenos días». Me salió igual que siempre, y eso fue lo peor.', bar: '~ ^tEl segundo taburete. Ahí se sentaba todas las noches. ^qMe había invitado tres veces.', benny: '~ ^dBenny me preguntó si había visto al capitán. «Hoy no», le dije. Me temblaba un párpado.' },
    con: {
      vera: `
        - Esta mañana me lo he cruzado. ^qMe ha preguntado por el reuma de Nell.
        ^p¿Y usted qué ha hecho?
        - Le he dicho que mejor. ^qVera, he tenido que meterme las manos en los bolsillos.
        ~ Cerró la puerta de la comisaría y echó el cerrojo.
        ^qYo me bebí su café. ^qGrite si quiere. Las paredes de esta casa son gordas.
        ~ No grité. Le di una patada al archivador. Vera esperó un poco y le dio otra.`,
      nell: `
        ~ Nell me sirvió y se quedó mirándome.
        ^pTú tienes algo atravesado.
        - ^oNo he dormido bien.
        ~ Abrí la boca. «Tom», pensé. Se me quedó ahí, entre los dientes y la sopa.
        ^nYa me lo contarás.
        - Sí. ^fPronto, Nell.
        ~ Me echó otro cazo. Comí mirando el plato, porque si la miraba a ella se lo decía.`,
    },
    carta: { q: 'Escribí su nombre y apellido. Luego le di a la equis hasta que no se leía.', op: [['Quiero hacerle daño', 'Mamá: Quiero hacerle daño. Te lo escribo para no ir.'], ['Me cae bien', 'Mamá: Lo peor es que me cae bien. Me ha cuidado. Te juro que me ha cuidado.'], ['Lo van a oír todos', 'Mamá: Voy a hacer que lo oigan todos, a las tres, con la voz de Lena. Ponte algo para salir.']] },
  },
};
const TRAS = Object.fromEntries(Object.entries(PESO).map(([k, p]) => [p.tras, k]));
const lista = (S) => (S.pesos ||= []);
export const pesa = (g) => lista(g.S)[lista(g.S).length - 1] || null;

// al cumplirse un paso de la historia, si es de los que duelen, se para todo un momento
export function golpea(g, paso) { const k = TRAS[paso], S = g.S; if (!k || S.flags['g_' + k]) return; S.flags['g_' + k] = S.day; lista(S).push(k); (g.avisos ||= []).push(() => cae(g, k)); }
async function cae(g, k) {
  const P = PESO[k], S = g.S; g.ocupado = 1; try { await g.conversa(async () => { g.musica = k === 'tel' ? 'nada' : 'tristeza'; g.susto(1); await g.ui.fade(true, '', 1.1); await g.ui.lee(P.ya); if (S.hour > 5 && S.hour < 22.5) g.avanza(0.5); g.vec.reset(); await g.ui.fade(false, '', 1); }); } finally { g.musica = null; g.ocupado = 0; } g.sfx('apunte');
  g.ui.toast(Object.keys(S.cartas || {}).length ? 'Otra cosa que pesa. Puedo contársela a alguien o escribírsela a ella' : 'Esto pesa. Puedo contárselo a alguien, o escribírselo a ella en la máquina de la 306'); g.save();
}
function alivia(g, k) { const L = lista(g.S), i = L.indexOf(k); if (i >= 0) L.splice(i, 1); }
// le vuelve a la cabeza al entrar en los sitios: una vez por sitio, y no dos seguidas
export function eco(g) { const S = g.S, k = pesa(g); if (!k || !g.sala || g.mode !== 'play' || g.hora.on || g.ecoT > g.time) return false; const t = PESO[k].eco[g.sala], f = `e_${k}_${g.sala}`; if (!t || S.flags[f] || S.flags['g_' + k] == null) return false; S.flags[f] = S.day; g.ecoT = g.time + 90; void g.trama.escena(() => g.piensa(t)); return true; }
// contárselo a alguien
export function desahogo(g, id) { const S = g.S, L = lista(S); for (let i = L.length - 1; i >= 0; i--) { const k = L[i], t = PESO[k].con[id]; if (t && !S.flags[`d_${k}_${id}`]) return { k, t }; } return null; }
export async function cuenta(g, id, { k, t }) { const S = g.S, r = S.rel[id]; S.flags[`d_${k}_${id}`] = S.day; await g.di(id, typeof t === 'function' ? t(g) : t); r.hoy = S.day; g.trato(id, 4); const n = (S.flags['dn_' + k] = (S.flags['dn_' + k] || 0) + 1); if (n === 2) { alivia(g, k); g.ui.toast('Contado dos veces, pesa un poco menos'); } }
// escribírselo a ella
export async function carta(g) {
  const S = g.S, k = pesa(g); if (!k || (S.cartas ||= {})[k] != null) return false; const C = PESO[k].carta, v = await g.conversa(() => g.di('~', `~ ${C.q}\n${C.op.map(([t], i) => `? ${t} | ${i}`).join('\n')}\n? Hoy no | no`)); if (!v || v === 'no') return true; g.ui.cierra();
  for (let i = 0; i < 9; i++) { sfx('tecla'); await g.cine.pausa(0.13); } await g.conversa(() => g.ui.lee([C.op[+v][1]], { papel: 1 })); S.cartas[k] = +v; alivia(g, k); g.avanza(0.5); g.sube('labia', 3, 'carta'); g.player.st = Math.min(g.maxSt(), g.player.st + 8); const n = Object.keys(S.cartas).length; await g.piensa(n === 1 ? '~ ^tDoblé la hoja en tres. No tenía adónde mandarla. La guardé en el bolsillo de dentro del abrigo, con la suya.' : `~ ^tLa guardé con las otras. Ya eran ${['', '', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'][n]}. Al abrocharme el abrigo se notaba el bulto.`); g.save(); return true;
}
// dónde acaban: una parte en la tumba, y al final del todo
export const cuantas = (S) => Object.keys(S.cartas || {}).length;
export const enTumba = (S) => { const n = cuantas(S); return n ? [n === 1 ? 'Saqué la carta que le había escrito. La metí debajo de la piedra, doblada en tres.' : `Saqué las ${['', '', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'][n]} cartas que le había escrito. Las metí debajo de la piedra, por orden.`, 'Gus me vio. Apartó la vista y puso un canto encima, para que no se las llevara el viento.'] : []; };
export const alFinal = (S) => { const n = cuantas(S); return n ? `${n === 1 ? 'La carta que le escribí' : 'Las cartas que le escribí'} a mi madre ya no ${n === 1 ? 'está' : 'están'} debajo de la piedra. Odile jura que no ha sido ella. El lunes siguiente encontré en el casillero de la 306 un sobre con mi nombre, vacío, usado por los dos lados. La solapa estaba todavía húmeda.` : ''; };
