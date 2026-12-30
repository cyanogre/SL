// Presentaciones, conversaciones del día, saludos al pasar y ratos juntos.
// CHARLA: t guion · e/e2 etapa mínima/máxima · c/c2 capítulo mínimo/máximo · si condición · pri antes que nada · rep se puede repetir

// plano de entrada de cada cual: lo que se ve antes de que nadie hable
export const ENTRADA = {
  vera: 'Lo primero que se ve de Vera Quint es la cerilla.', odile: 'Había una chica vestida de negro hablando con alguien. No había nadie más.', rox: 'Primero la voz. El resto llegó un poco después, sin prisa, como quien sabe que la esperan.', clara: 'Una libreta verde. Un lápiz en la oreja. Una mujer que lo miraba todo como si fuera a romperse.', iris: 'Guantes blancos. Movió una pieza, giró el tablero y se miró a sí misma con desconfianza.', sunny: 'Un pañuelo amarillo, una llave del doce y una discusión con un motor. Iba ganando el motor.',
  bell: 'Se reía como se abre una puerta.', gus: 'Un impermeable amarillo. Dentro, un hombre que miraba el agua como si le debiera algo.', nell: 'Una mujer pequeña. La cuchara era grande.', benny: 'El hombre del mostrador me miró por encima de unas gafas de sol. Estábamos dentro.', lasalle: 'Chaleco, bastón y la mirada de quien ha perdido algo en una habitación muy grande.', dorian: 'Traje gris. Tocaba el piano como quien se lava las manos.', vivian: 'Primero los tacones. Luego, el sombrero. Luego, un rato después, ella.',
};
export const PRESENTA = {
  vera: `
    Usted es el del ferry de ayer.
    - Leo Marsh.
    ~ La cerilla cambió de lado. No dijo nada más durante un tiempo que me pareció intencionado.
    ^nVera Quint. Policía. Si busca la comisaría, soy yo. Si busca otra cosa, también me lo van a contar a mí.`,
  odile: `
    ^aNo pises ahí. Es Harold.
    ~ Miré al suelo. Hierba.
    - Perdón, Harold.
    ^sTe ha salido natural. ^aA casi nadie le sale. Odile Crane. Entierro por la mañana y toco el órgano por la tarde.
    - Leo Marsh.
    ^p¿Marsh de Marsh? ^nHm. No, nada. Es que hay apellidos que suenan mejor en piedra.`,
  rox: `
    ~ Siguió secando el vaso. Llevaba un rato seco.
    ^nEl que se sienta en la barra bebe. El que se queda de pie, o se va o pregunta. ^a¿Cuál eres tú, forastero?
    - Leo.
    ^aRox Doyle. El Medianoche es mío. El piano también. Los clientes, a ratos.
    ~ Me miró como se mira una etiqueta para ver el año.
    ^pTreinta y tres. Mala añada. ^rLuego mejora.`,
  clara: `
    ^nClara Lasalle. Llevo el hotel.
    - Leo Marsh. Me alojo en él.
    ^aYa. Lo apunté.`,
  iris: `
    ~ No levantó la vista del tablero.
    ^nSi se está muriendo, siéntese. Si no, espere a que mueva.
    - No me estoy muriendo.
    ^pEso lo diré yo.
    ~ Movió un peón. Giró el tablero. Suspiró desde el otro lado.
    ^nIris Volkov. Soy la doctora. También hago autopsias. Se lo digo para que cuide usted los horarios.
    - Leo Marsh.
    ~ El guante se quedó quieto encima del alfil.
    ^p…Encantada. Creo.`,
  sunny: `
    ^s¡Ay! ¡Que no te había visto! ¿Llevas mucho ahí? ¿Me has oído cantarle?
    - Un poco.
    ^vBueno. ^aSe lo cantaba a ella.
    ~ Señaló un motor con la barbilla. El motor goteó.
    ^rSunny Baptiste. Te daría la mano, pero no sé cuál es la limpia.
    - Leo.
    ^a¡Leo! Cortito. Me gusta. No se atasca.`,
  bell: `
    ^a¡Muchacho! August Bell. Ya nos conocemos, pero a mí me gusta empezar bien los días.`,
  gus: `
    - Buenos días.
    No.
    ~ Miraba el agua. Esperé. El agua también.
    ^p…Harrow. ^nY no estoy de humor.
    - Leo Marsh.
    ~ Se le movió un poco el impermeable. No había viento.`,
  nell: `
    ^sPero si eres piel y gabardina.
    - Leo. Leo Marsh.
    ^nNell Abbott. Cocino en el hotel desde antes de que se inventara el hambre. ^aSiéntate. No era una pregunta.`,
  benny: `
    ^pNo te muevas. ^n¿Eres de los de los impuestos?
    - No.
    ^p¿De los otros?
    - ¿Qué otros?
    ^aBuena respuesta. Benny Cho. Vendo de todo. Menos información: ésa la regalo.
    - Leo Marsh.
    ^s…Marsh. ^p¿Tú sabes que hay un hilo entero con tu apellido?`,
  lasalle: `
    ^a¡Ah! Usted viene por lo de la caldera.
    - Me alojo aquí. Leo Marsh.
    ^nVictor Lasalle. Este hotel es mío. O lo fue. Pregúntele a mi hija, lo tiene apuntado.`,
  dorian: `
    ^aSeñor Marsh, ¿verdad? Dorian Wells. Duermo en Levante, en la otra punta de la casa. ^nAun así: ronca usted con mucha dignidad.
    - ¿Y usted qué hace en la isla?
    ^nDescansar. Es agotador.`,
  vivian: `
    ^n¿Tiene fuego?
    ~ Busqué. No fumo.
    ^aQué hombre tan amable. ^nVivian Lasalle.
    - Leo Marsh.`,
};
export const SALUDO = {
  vera: ['Marsh.', 'Siga andando.', 'Está usted dentro de la ley. Por ahora.', 'Hoy no he detenido a nadie. Ayer tampoco.', 'Lleva un cordón desatado.'],
  odile: ['Tienes buena cara. Qué lástima.', 'Hoy hace un día precioso para estar debajo.', 'Harold te manda recuerdos.', 'No corras. Nadie llega antes.', 'Huele a lluvia. Y a Harold.'],
  rox: ['Cielo.', 'Tú otra vez. Menos mal.', 'No me mires así, que estoy sin café.', 'Si vas a pensar, piensa sentado.', 'Esta noche canto. O no.'],
  clara: ['Se ha roto otra cosa.', '¿Has desayunado? Lo apunto.', 'El tercer escalón cruje. No es nada personal.', 'Tienes tinta en la nariz.', 'Un momento, que estoy contando.'],
  iris: ['Camina usted mal. Pero con constancia.', 'Respire.', 'Le quedan muchos años. No los desperdicie aquí de pie.', 'Mueven negras.', 'Coma verdura.'],
  sunny: ['¡Hola hola hola!', '¿Oyes eso? ¡Es un pistón contento!', '¡No toques, que está recién pintado! …Vale.', '¡Qué buen día para desmontar algo!', '¡Se me ha caído una tuerca y la quiero mucho!'],
  bell: ['¡Muchacho!', '¿Necesitas algo? Lo que sea.', 'Buena mar hoy. Hay que decirlo cuando toca.', '¿Has comido? Te subo algo.', 'Aquí me tienes. Siempre.'],
  gus: ['No.', '…', 'Ya.', 'Pica poco.', 'Hm.'], nell: ['Abrígate.', 'Come.', 'Esa espalda.', 'Luego te guardo un plato.', 'Más despacio, que te vas a caer.'],
  benny: ['Baja la voz.', 'Tú no has visto nada.', 'Hoy hay siete gaviotas. Ayer, seis.', 'La hamburguesa está de oferta. No preguntes.', '¿Has oído el zumbido? Yo tampoco. Eso es lo raro.'],
  lasalle: ['Buenas noches. ¿O días?', '¿Ha llegado ya la orquesta?', 'Ese jersey era mío, creo.', 'Salude a Ada.', 'Qué joven está usted hoy.'], vivian: ['¿Tiene fuego?', 'Señor Marsh. Qué casualidad. Otra vez.', 'No me mire los zapatos. Míreme a la cara, que cuesta más.', 'Hoy no llueve. Qué falta de ambiente.', 'Camina usted como si se disculpara.', 'Ayer le oí escribir. Escribe despacio.'], dorian: ['Señor Marsh.', 'Descansando, como ve.', 'Bonita tarde para no hacer nada.', 'Le falta un botón.', '¿Sigue usted preguntando?'],
};
const R = (t) => ({ t, rep: 1 });
export const CHARLA = {
  vera: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^pLa nueva me ha pedido fuego.
      ~ La cerilla cambió de lado.
      - ¿Y se lo ha dado?
      ^nLe he dicho que no tenía. ^pSe ha quedado mirándome la boca un rato. ^aHa dicho: «Ya».
      ^nCompruebe esa pared suya, Marsh. Y no le guarde nada que no haya abierto.` },
    { t: `- ¿No se aburre?
      ^nMucho. ^aEs el mejor indicador de que estoy haciendo bien mi trabajo.
      - ¿Y cuando no se aburre?
      ^pEntonces miro el mar hasta que se me pasa.` },
    { t: `Le voy a dar un consejo, Marsh. ^nNo pregunte «quién». La gente se pone en guardia. Pregunte «a qué hora».
      - ¿Por qué?
      ^aPorque nadie se inventa bien las horas. Se inventan redondas.
      ~ Lo apunté. Eran las cinco y cuarto. Me pareció redonda.
      * attr labia 3` },
    { c: 2, t: `^p¿Sabe cuál es el delito más común de la isla?
      - ¿Las barcas?
      ^nDevolver las cosas tarde. ^aLe he puesto una multa al cura. Cuando había cura.` },
    { e: 2, t: `Antes trabajaba en la ciudad. Homicidios. ^nHabía uno al día. Una deja de preguntarse por qué y empieza a preguntarse dónde aparcar.
      - ¿Y aquí?
      ^pAquí hay uno. Uno solo. De hace doce años. ^lNo me deja aparcar en ningún sitio.` },
    { e: 2, t: `~ Se le cayó la cerilla. Nos agachamos los dos. La cogí yo.
      - ¿Siempre es la misma?
      ^v…No. ^nUna al mes. Se gastan de no usarlas.
      ? Es lo más triste que he oído hoy | a
      ? Es muy buena frase | b
      =a
      ^aEs martes. Queda mucha semana.
      =b
      ^vNo la use en un manual.
      * rel vera 1
      ==` },
    { e: 2, c: 4, t: `^nHe estado leyendo su expediente.
      - ¿Tengo expediente?
      ^aDesde el primer día. «Varón, treinta y tres, abrigo insuficiente.» ^vHe añadido alguna cosa.
      - ¿Qué cosa?
      ^nEs información reservada.` },
    { e: 3, t: `~ Me puso el cuello del abrigo derecho. Sin decir nada. Luego se metió la mano en el bolsillo, como si la mano hubiera actuado por su cuenta.
      ^vTenía una hoja.
      ~ No tenía ninguna hoja.` },
    { e: 4, t: `^p¿Sabe lo que me fastidia, Marsh?
      - Leo.
      ^pEso. ^vQue por las mañanas me sale. Y luego viene alguien y tengo que volver a guardarlo.` },
    R(`Todo tranquilo.
      ~ Lo dijo como quien toca madera.`), R(`^nHe hecho la ronda. ^aTodo sigue mal cerrado, como debe ser.`), R(`^p¿Ha dormido?
      - Algo.
      ^nEso es lo que dicen los culpables. Y los que tienen vecinos.`),
  ],
  odile: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^aHa subido una mujer a ver las tumbas. Con tacones. ^sNo se le ha hundido ni uno. ^nEso sólo pasa con la gente que ha llorado aquí antes o con la que no pesa.
      ^pMe ha preguntado cuál era la de Lena. Se ha quedado un rato. ^lLe ha dicho: «Perdona, que es un momento».` },
    { t: `- ¿No te da miedo?
      ^a¿Esto? Los de aquí ya han hecho lo peor que iban a hacer. ^nLos que dan miedo son los que todavía pueden mejorar.` },
    { t: `¿Sabes por qué visto de negro?
      - ¿Luto?
      ^aManchas. ^nLa gente quiere que todo sea poesía. A veces es barro.` },
    { t: `^nLe he puesto a Harold música alegre y se le ha caído una flor. ^pNo sé si es un sí o un no.
      ? Es un sí | a
      ? Es el viento | b
      =a
      ^rEso pensaba yo. Eres muy bueno con los muertos. ¿Lo sabías?
      * rel odile 1
      =b
      ^aEl viento también tiene derecho a opinar.
      ==` },
    { e: 2, t: `De pequeña tenía un cementerio de insectos. ^aCon su música y todo. Mi madre me llevó a un médico.
      - ¿Y qué dijo?
      ^nQue la hormiga estaba bien enterrada.` },
    { e: 2, c: 4, t: `^pCuando toco sola, alguien pasa las páginas. Un poco tarde. ^nAntes me daba rabia. Ahora ralentizo, para que llegue.
      ~ Me gustó más que cualquier definición de amor que hubiera leído. Lo pensé y no lo dije. Creo que se me notó.` },
    { e: 3, t: `~ Me cogió la mano y le dio la vuelta. Pensé que iba a leerme el futuro.
      ^aTienes un callo nuevo. ^lEs mío. Es de mi pala.
      ~ No me la devolvió enseguida.` },
    { e: 3, t: `¿Tú has pensado cómo te gustaría que fuera el tuyo?
      - ¿El mío?
      ^nEl entierro. ^aEs mi manera de preguntar si vas a quedarte.` },
    { e: 4, t: `^vHe soñado que vivíamos muchísimo tiempo.
      - ¿Y era malo?
      ^lEra larguísimo. Había que comprar cortinas. ^rHoy he mirado cortinas.` },
    R(`^aNadie nuevo. ^nNo es una queja.`), R(`~ Tarareaba algo en menor. Al verme pasó a mayor, y luego volvió, como quien se cambia de acera.`), R(`^nHoy la tierra está blanda. ^aSi necesitas decidir algo, decídelo hoy.`),
  ],
  rox: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^nHe conocido a la señora de Lasalle. ^pHa entrado, ha mirado mi escenario y ha dicho: «Qué bajito». ^e¡Bajito!
      - ¿Lo es?
      ^aEs bajísimo. ^nLe he puesto una copa. Que nadie diga que no sé reconocer a una profesional. ^pMira los zapatos: están cosidos. Ésa ha cantado con hambre.` },
    { t: `- ¿Por qué «Medianoche»?
      ^nPorque era la hora a la que se iba el primero. ^aLuego se fue el segundo a las cuatro y no iba a cambiar el neón.` },
    { t: `^pTe voy a decir una cosa que he aprendido detrás de esto. ^nLa gente no miente cuando bebe. Miente cuando pide.` },
    { t: `~ Cantaba por lo bajo mientras fregaba. Se dio cuenta de que la oía y siguió, pero desafinando a propósito.
      ^aSi vas a escuchar gratis, que sea malo.` },
    { e: 2, t: `Tres maridos. ^aEl primero me enseñó a abrir cerraduras. El segundo, por qué se cierran. ^nEl tercero está vivo y me manda felicitaciones en marzo. Yo cumplo en julio.` },
    { e: 2, c: 3, t: `^nMe ofrecieron grabar un disco. En la ciudad. En el setenta y seis.
      - ¿Y?
      ^pHice la maleta. Fui al muelle. ^tVi llegar el ferry. Bajó un hombre con un canario y me preguntó si había algún sitio abierto. Y le abrí.` },
    { e: 2, t: `Cuando no hay nadie, le bajo la tapa al piano. ^p¿Sabes por qué?
      - ¿El polvo?
      ^aPorque se le ven los dientes, cielo. Y parece que espera algo.` },
    { e: 3, t: `~ Me puso la copa delante y no la soltó. Yo tampoco. Estuvimos un rato así, bebiéndonos el vaso sin levantarlo.
      ^vHay cola, forastero.
      ~ No había nadie.` },
    { e: 4, t: `^nAnoche te oí roncar.
      - Lo siento.
      ^aNo. ^lLlevaba el compás. Hacía años que no me acompañaba nadie que llevara el compás.` },
    { e: 3, c: 5, t: `^pVictor pagó una ronda aquella noche. ^tYo canté encima. Me aplaudieron. ^eHay aplausos que una querría devolver.` },
    R(`^aLo de siempre es lo de siempre porque funciona.`), R(`^nHoy tengo la voz como un cajón. ^aPero abre.`), R(`~ Me guiñó un ojo. Podía ser el humo. Ella no fuma.`),
  ],
  clara: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 6, t: `^nHe puesto a Vivian en el Suroeste. ^pEs el que tiene la gotera.
      - ¿A propósito?
      ^eNo. ^v…Un poco.
      ~ Pasó una página.
      ^tCanta. Anoche la oí desde abajo. Le canta a mi padre y él se duerme. ^nYo llevo cuatro años dándole pastillas.` },
    { c2: 2, t: `^nSe ha roto un grifo, dos bombillas y una silla.
      - ¿En un día?
      ^pEn un martes. Los lunes se rompen cosas más grandes.` },
    { t: `~ Contaba toallas. Al llegar a sesenta se paró y volvió a empezar.
      - ¿Se ha equivocado?
      ^n…No. ^vEs que a los sesenta paro. Es una costumbre. Ada decía que nada malo dura más de sesenta. Que si dura más, es que ya es otra cosa.` },
    { t: `Mi padre ha preguntado hoy si la orquesta cena antes o después.
      - ¿Y qué le ha dicho?
      ^aQue antes. ^lSe ha quedado tan tranquilo. Lleva doce años viniendo esa orquesta. Ya les tengo cariño.` },
    { c: 2, e: 2, t: `¿A ti también te numeraba las cosas?
      - Todo. Los calcetines.
      ^r¡Los calcetines! ^lYo tenía del uno al catorce. El nueve se perdió y lo dejó en blanco. Decía: «El nueve ya volverá».` },
    { c: 3, c2: 4, si: (g) => g.S.flags.hermana, t: `^pHe estado pensando en lo de ser hermanos.
      - ¿Y?
      ^nQue tendríamos que habernos peleado por algo. De pequeños. ^aTe debo un mapa roto.
      - Yo a ti una muñeca.
      ^rTrato hecho.` },
    { c: 5, si: (g) => g.S.flags.libre, t: `~ Antes me ponía el café delante. Ahora lo dejaba a medio camino y miraba cómo iba a buscarlo.
      ^vNo sé cómo se hace esto.
      - ¿El café?
      ^v…Sí. El café.` },
    { e: 3, c: 5, si: (g) => g.S.flags.libre, t: `^nHe tachado una cosa en la libreta.
      ~ Me la enseñó. Ponía «Hermano». Una raya, muy recta. No había escrito nada encima.
      ^v…Estoy pensando la palabra.` },
    { e: 4, t: `^lSe ha roto el despertador.
      - Lo arreglo.
      ^vNo. ^aLo he roto yo.` },
    { c: 6, pri: 1, si: (g) => g.S.done.includes('c6'), t: `^tHe seguido poniéndole el plato.
      - Es normal.
      ^nLo pone Nell. Yo lo quito. No nos decimos nada. ^lHoy lo ha rebañado el gato. Nos hemos reído las dos. Y luego ya no.` },
    R(`^nTodo en orden. ^pLo digo bajito, para que no se entere.`), R(`^aHoy no se ha roto nada. Estoy muy preocupada.`), R(`~ Escribía sin mirar el papel. Las eses le salían rectas igual.`),
  ],
  iris: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^nHe visto a la señora Lasalle. La viva. ^pPulso perfecto, tensión perfecta. Miente de maravilla: ni una décima.
      - ¿Sobre qué?
      ^aMe ha dicho que duerme bien.` },
    { t: `^n¿Fuma?
      - No.
      ^n¿Bebe?
      - A veces.
      ^n¿Quiere a alguien?
      ~ No supe qué contestar.
      ^pEse silencio es malo para el corazón. Lo apunto.` },
    { t: `- ¿Por qué juega contra usted misma?
      ^nPorque es la única persona de la isla que no me deja ganar por lástima. ^pY porque una de las dos siempre pierde. Es muy realista.` },
    { t: `Los muertos dicen la verdad, señor Marsh. ^aPero contestan sólo a lo que se les pregunta. ^nComo los vivos bien educados.` },
    { e: 2, c: 3, t: `^nVine porque pedí el sitio más tranquilo del mapa. ^tA los once días tenía a una mujer en esa mesa. ^pUna no debería conseguir nunca exactamente lo que pide.` },
    { e: 2, t: `~ Me tomó el pulso sin avisar. Miraba por la ventana.
      ^p…Setenta y dos. ^nAl sentarse tenía sesenta.
      - Será la escalera.
      ^aEstamos en una planta baja, señor Marsh.` },
    { e: 3, t: `Los guantes. ^nTodo el mundo piensa que es higiene.
      - ¿Y no?
      ^vTengo las manos frías. ^aA los muertos les da igual. A los vivos les da un respingo. ^tMe cansé del respingo.
      ~ Le tendí la mano. Se quitó uno. Estaba helada. Procuré que no se me notara nada. Ella me miraba la cara como quien mira un termómetro.
      ^s…No ha dado el respingo.
      * rel iris 2` },
    { e: 3, c: 5, t: `^pHe vuelto a escribir la hora en la ficha. La buena. A pluma. ^lNo sirve para nada. Me he quedado mirándola toda la tarde.` },
    { e: 4, t: `^nHe dormido siete horas.
      - ¿Es mucho?
      ^sEs un síntoma. ^vNo pienso tratarlo.` },
    R(`^nSigue usted vivo. ^aNo es mérito mío.`), R(`^pJaque. ^nNo, a usted no. A mí.`), R(`^nSaque la lengua. ^aEra broma. Guárdela.`),
  ],
  sunny: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^s¡Me ha llamado «encanto»! ¡La del sombrero! ^vLlevaba yo una biela en la mano y me ha llamado «encanto».
      ^aAnda como si el suelo fuera suyo y nos lo estuviera prestando. ^rHe probado. ¡Me he caído al agua!` },
    { t: `¡Adivina qué es esto!
      ~ Me enseñó una pieza de metal llena de grasa.
      ? ¿Un pistón? | a
      ? ¿Una biela? | b
      ? ¿Un pendiente? | c
      =a
      ^aCasi. Es una biela. ¡Pero casi!
      =b
      ^r¡¡SÍ!! ¡Una biela! ¡Te doy un abrazo! ^vNo, que te mancho.
      * rel sunny 1
      =c
      ^r¡Pues mira, me la pongo!
      ~ Se la puso. Le quedaba bien. No sé cómo explicarlo.
      * rel sunny 1
      ==` },
    { t: `Los motores no se estropean, ¿sabes? ^nSe ofenden. ^aHay que averiguar qué les has hecho.` },
    { t: `^p¿Tú crees que se puede echar de menos una cosa que no ha pasado?
      - Todo el tiempo.
      ^sJo. ^aPues menos mal. Creía que era el gasoil.` },
    { e: 2, t: `Mi padre cantaba fatal. ^aFatal fatal. Y grabó un disco. Con nosotras haciendo los coros en el taller. ^lSi lo encuentras, avísame. No lo pongas sin mí. Hay un trozo que me río.` },
    { e: 2, c: 4, t: `^n¿Sabes que tu manual de la batidora me salvó la vida?
      - ¿Cómo?
      ^aEstaba muy triste y lo leí entero. Y al final ponía: «Con un uso razonable, durará muchos años». ^lY pensé: pues un uso razonable.` },
    { e: 3, t: `~ Me quitó una mancha de la cara con el pulgar. El pulgar estaba más sucio que mi cara.
      ^v…Ahora tienes dos. ^rEspera. Tres. ^s¡No te muevas!
      ~ No me moví. No tenía ningún plan de moverme.` },
    { e: 3, t: `^vCuando no vienes, el motor va peor.
      - ¿El motor?
      ^vEl motor. Sí. ^nEl de la lancha.
      ~ La lancha llevaba tres días funcionando como un reloj.` },
    { e: 4, t: `^r¡He cantado mientras trabajaba!
      - Siempre cantas.
      ^l¡Ya, pero antes era para no oírme!` },
    R(`^a¡Todo va! ^sToca madera. ^aEsa no, esa es metal pintado.`), R(`^r¡Tengo grasa en un sitio nuevo!`), R(`~ Hablaba con un tornillo. Le pedí perdón por interrumpir. El tornillo no dijo nada.`),
  ],
  bell: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 6, t: `^aQué señora, ¿eh? ^nLe bajé yo el equipaje. Cinco bultos. ^pPesaban poquísimo. Se lo dije: «Señora, viaja usted ligera». Se me quedó mirando. ^rCuarenta años de barco y me puse colorado.
      ^nVictor no me dijo que se hubiera casado. ^pA mí Victor me lo contaba todo.` },
    { c2: 6, t: `^aCuarenta años de ferry, muchacho. ¿Sabes qué he aprendido? ^nQue todo el que se va mira atrás a la misma altura. Justo pasado el espigón. Yo aflojo ahí un poco. No se dan cuenta. Pero me lo agradecen.` },
    { c2: 6, t: `^nMi mujer decía que yo no sabía decir que no. ^rY era verdad. Le dije que sí en la primera cita y mira. ^tDiecinueve años.` },
    { c2: 6, e: 2, t: `~ Le vi dar de comer a las gaviotas. A cada una le ponía nombre.
      ^aÉsta es Impuestos. Ésta, La Viuda. Y aquélla, que se lo lleva todo y no da las gracias, ^rAlcalde.` },
    { c: 3, c2: 6, t: `^p¿Qué tal va lo tuyo, hijo? Lo de tu madre.
      - Despacio.
      ^lNo te hagas daño. ^nA veces uno tira de un hilo y lo que se deshace es la manta. Y luego tienen frío todos.
      ~ Me puso la mano en el hombro. Pesaba y era cálida. Pensé que ojalá hubiera tenido un padre así.` },
    { c: 5, c2: 6, t: `^nMe han dicho que le habéis puesto nombre a la cuarenta y uno.
      ~ Lo dijo mirando el nudo de una cuerda.
      ^tMe habría gustado estar. ^aNo pasa nada. Tendríais prisa.` },
    { c2: 7, rep: 1, t: `^a¿Necesitas algo? ^nLo que sea. Aunque sea una tontería. Sobre todo si es una tontería.` }, { c2: 7, rep: 1, t: `^rBuena mar. ^nTú disfruta, que para preocuparse ya estoy yo.` },
  ],
  gus: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 9, t: `^n¿La has visto?
      - ¿A quién?
      ~ Me miró. Hay preguntas que ofenden.
      ^nMi mujer andaba así. ^p…No. ^rNo andaba así. Pero yo la veía así.` },
    { t: `~ Pescaba. Me senté a su lado. No dije nada en media hora. Creo que fue la primera vez que le caí bien.
      ^pHoy has estado hablador.
      * rel gus 1` },
    { t: `- ¿Qué se pesca aquí?
      ^nTiempo.
      ~ Tiró del sedal. Salió una sardina.
      ^p…Y sardinas.` },
    { c: 3, t: `^nA Danny le daban miedo los cangrejos. ^p¿Tú te crees? Pescador, y los cangrejos. ^lLos apartaba con el pie y les pedía perdón.` },
    { c: 5, e: 2, t: `^nHe dormido.
      ~ Esperé a que siguiera. No siguió. Era eso. Era toda la noticia.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.emitido, t: `^tDijo su nombre bien. Entero. ^lCon la hache.
      - Lena.
      ^nLo oyó toda la isla. ^pHoy en la lonja uno me ha dicho: «Gus, siento lo de Danny». Doce años tarde. ^aLe he dado un abadejo.` },
    R('^nNo.'), R(`^pHm.
      ~ Era un «hm» de los buenos.`), R(`~ Me hizo sitio en el bolardo. Miramos el agua. El agua no dijo nada nuevo.`),
  ],
  nell: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^nLa otra señora Lasalle me ha devuelto el plato limpio. ^sLimpio. Lo había rebañado con pan.
      ^pAsí no come una mujer rica. ^lLe he puesto un cazo más. Y como diga alguien que es mala persona, que venga y me lo diga a la cocina.` },
    { t: `^n¿Tú sabes por qué la gente se pone triste por la tarde?
      - ¿Por qué?
      ^aPorque ha comido mal. ^pNo hay más. Yo a los filósofos les daba lentejas.` },
    { t: `Tu madre probaba la sopa y no decía nada. ^nLevantaba una ceja. ^rDieciocho años cocinando para una ceja.` },
    { c: 3, t: `^nMi Tom salía a las cuatro. ^lY a las cuatro menos diez yo ya estaba despierta, haciéndome la dormida, para que no se sintiera culpable. ^tÉl se hacía el que no lo sabía. Doce años así. Qué par de tontos.` },
    { c: 5, e: 2, t: `^pHoy he pasado por la cuarenta y uno. Le he contado lo de las lentejas nuevas.
      - ¿Y qué ha dicho?
      ^rHa levantado una ceja.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.emitido, t: `^n¿Has probado la sopa?
      ~ La probé.
      - Está… distinta.
      ^lNo tiene sal. ^tDoce años echándole sal sin darme cuenta. ^rHoy me he dado cuenta.` },
    R(`^nCome. Y luego hablas.`), R(`^aHoy hay sopa. ^nAyer también, pero la de hoy es la de hoy.`), R(`~ Me puso una patata en la mano y siguió hablando con otra persona.`),
  ],
  benny: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `^p¿Has visto a la de los guantes? ^nCompra una sola cosa cada día. Una. Hoy: una aguja. Ayer: hilo.
      ^sAguja e hilo, Leo. ¿Tú sabes lo que se puede hacer con aguja e hilo?
      - ¿Coser?
      ^p…Eso es lo que quieren que pensemos.` },
    { t: `^p¿Tú sabes cuántas veces ha pasado el autobús este mes?
      - No.
      ^sExacto. ^pNadie lo sabe. Y sin embargo hay billetes.` },
    { t: `^nMi teoría es que la isla se mueve. Un poco. De noche.
      - ¿Hacia dónde?
      ^pEso es lo inquietante. ^sHacia ningún sitio en particular.` },
    { c: 2, t: `La rusa.
      - ¿La doctora?
      ^p¿Tú la has visto comprar carne? ^nCompra helado. Todas las semanas. De vainilla. ^sNadie sano compra vainilla.` },
    { e: 2, t: `Mi niña cumple doce en noviembre. ^lVive con su madre, en el continente. Me manda dibujos. ^aMira. Éste soy yo. Y esto es el tablón.
      ~ En el dibujo, el tablón era más grande que él. Pero él sonreía.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.emitido, t: `^nHe quitado el tablón.
      - ¿Y eso?
      ^tMe sobraban hilos. ^aHe hecho una bufanda.` },
    R(`^pNi una palabra. ^nPero mira esto: las latas de atún. Pesan distinto por la noche.`), R(`^nOferta de hoy: lo de ayer.`), R(`^p¿Te han seguido?
      - No.
      ^sPues eso es que son buenos.`),
  ],
  lasalle: [
    { pri: 1, si: (g) => g.S.flags.vivian && g.cap() < 6, t: `^lEsa mujer canta para mí, ¿sabe usted? ^nTodas las noches. ^pNo me atrevo a preguntarle quién es. Sería una grosería, a estas alturas.
      ~ Se inclinó un poco. El bastón también.
      ^aUsted, si se entera, no me lo diga delante de ella.` },
    { c2: 5, t: `^a¿Baila usted?
      - Mal.
      ^nEntonces siéntese con las señoras. Saben mucho más que la orquesta.` },
    { c2: 5, t: `^pHay una chica muy amable que trabaja aquí. La de la libreta. ^n¿La conoce? Me trae las zapatillas. ^lLe he dejado una propina. Me la ha devuelto llorando.
      ~ Clara estaba detrás. No levantó la vista.` },
    { c: 3, c2: 5, t: `^nA la hora de cenar, Ada dejaba caer una cucharilla si había que tener cuidado con lo que se decía. ^pHoy se han caído tres.
      ~ Miré hacia la mesa. No se había caído nada.` },
    { c2: 5, rep: 1, t: `^aUsted me suena. ^p¿Ha nacido hace poco?` }, { c2: 5, rep: 1, t: `^nLlueve. O va a llover. O llovió. ^aAlguna acierto.` },
  ],
  vivian: [
    { t: `^nEsta isla tiene un cine cerrado, un hotel vacío y un bar que se llama Medianoche. ^aMe siento como en casa. ^pNo sé si es un cumplido.` },
    { t: `~ Se sacó una horquilla y volvió a ponérsela en el mismo sitio.
      - ¿Siempre lleva sombrero?
      ^nVendía sombreros. Antes de cantar. ^pUn sombrero es una puerta, señor Marsh. Se baja un poco, y ya no hay nadie en casa.` },
    { c2: 5, t: `^n¿Sabe qué me ha preguntado hoy mi marido? ^aSi estaba casada.
      - ¿Y qué le ha dicho?
      ^lQue sí. Que con un señor encantador. ^tSe ha alegrado mucho por mí.` },
    { c2: 5, t: `^pTodas las noches le canto. A las nueve y media. ^nLa misma, muy bajito. Si me equivoco en una palabra, se da cuenta. ^tDe la canción se acuerda entera.` },
    { t: `^aLa niña del mostrador me ha puesto toallas de más. ^nEs una declaración de guerra o de paz. ^pEn el ramo de la hostelería son iguales.` },
    { t: `Los hombres me abren la puerta. ^aDespués se quedan delante.
      ~ Me aparté.
      ^r¿Ve? Usted aprende.` },
    { e: 2, t: `^nA Dorian lo conocí un martes y lo dejé otro martes. ^aEn medio hubo dos años y pico de jueves.
      - ¿Por qué lo dejó?
      ^pMe hizo un seguro. ^tContra todo. ^nYo quería que alguien corriera el riesgo.` },
    { e: 2, t: `~ Me cogió la mano y le dio la vuelta, como quien mira el precio.
      ^nTinta. ^aEs la primera vez que veo a un hombre con las manos sucias de algo limpio.` },
    { e: 2, c: 5, t: `^pDicen que me parezco a la de la radio.
      - No mucho.
      ^tNo. ^aPero gracias por mirarlo tan despacio.` },
    { e: 3, t: `^vAnoche dio usted cuarenta y dos vueltas en la cama. ^nLa pared es muy fina.
      - ¿Las contó?
      ^aNo tenía otra cosa que hacer. ^pBueno. Tenía otra. Darlas yo.` },
    { e: 3, c: 7, t: `^nHe tirado el anillo grande. ^aMentira. Lo he llevado a que lo estrechen. ^lEra mío, resulta.` },
    { c: 7, pri: 1, si: (g) => g.S.flags.vpoliza, t: `^nLa niña ha encontrado un papel en el mostrador.
      - ¿Ah, sí?
      ^aSe ha sentado en el suelo. ^lEn el suelo del vestíbulo, con el jersey ese. ^nHa venido a preguntarme si sabía algo. Le he dicho que yo de papeles no entiendo.
      ~ Se bajó un poco el ala del sombrero.
      ^tMe ha dicho «gracias, Vivian». ^vDos en una semana, Leo. No doy abasto.` },
    { e: 4, t: `~ Llevaba el cigarrillo de siempre. Se lo quité, se lo encendí por el lado que no era y se lo devolví.
      ^r¡Me lo has quemado! ^aDos años lo he tenido. ^vAhora vas a tener que hacerme compañía de otra manera.` },
    R(`^aQué tarde tan larga. ^nHay que ir a algún sitio a que se nos haga corta.`), R(`^p¿Tiene fuego? ^aNo conteste. Me gusta que lo piense.`), R(`^nHoy no soy buena compañía. ^aQuédese un poco, y así lo comprueba.`),
  ],
  dorian: [
    { pri: 1, si: (g) => g.S.flags.vivian, t: `- ¿Conoce a la señora Lasalle?
      ~ Siguió tocando. Se saltó una nota. No se la había visto saltar a nadie nunca con tanta educación.
      ^nNo. ^pLa conocí mucho. Es distinto.
      - Vendía sombreros.
      ^sSe lo ha contado ella. ^aEntonces no fue todo mentira. ^tGracias. No sabe lo que me acaba de estropear.` },
    { pri: 1, si: (g) => g.S.flags.vpoliza, t: `^r«Beneficiaria: Lena Marlowe.» ^nDoscientos mil dólares, y lo tuve delante de las narices. Yo creía que el viejo se había equivocado.
      - Todo el mundo lo creyó.
      ^aHe perdido siete expedientes en mi carrera. ^lÉste es el único que pienso enmarcar.` },
    { t: `^aEl truco del piano, señor Marsh, es no tener prisa por llegar a la nota buena. ^nLos seguros son igual.` },
    { t: `~ Me ofreció un cigarrillo de una pitillera de plata. Le dije que no.
      ^aHace bien. ^nEs de chocolate. Lo dejé hace años. Pero el gesto da mucho resultado.` },
    { c: 3, t: `^pLe voy a ser franco, que me cuesta. ^nMe gusta esta isla. Es la primera vez que vengo a un sitio a demostrar que alguien mintió y me traen sopa.` },
    { c: 4, t: `^aLe hablan mucho de usted. ^nEn la barra. En la comisaría. En la clínica. ^pTiene usted la rara virtud de no darse cuenta. Yo en su lugar pasaría más a menudo por los sitios. ^aAntes de que pase otro.
      ~ Lo dijo sonriendo. No supe si era un consejo o un parte meteorológico.` },
    R(`^aDescansando. ^nCada día me sale mejor.`), R(`^nSi oye usted tocar bien esta noche, seré yo. ^aSi oye tocar con sentimiento, será la gramola.`),
  ],
};
export const RATO = {
  vera: [['Hicimos la ronda juntos. Tres candados, dos gatos, una farola. En la farola se paró.', '—Aquí es donde me dan ganas de encenderla —dijo. No la encendió.'], ['Jugamos a adivinar a qué se dedicaba la gente por la manera de cruzar la plaza. Acertó todas. Yo acerté a Gus.']],
  odile: [['Nos tumbamos en la hierba, entre dos tumbas, a mirar pasar nubes. Dijo a quién se parecía cada una. Todas se parecían a gente de allí debajo.'], ['Me enseñó a pisar el fuelle del órgano. Es como andar sin moverte del sitio. Se me daba bien. Me preocupó un poco.']],
  rox: [['Secamos vasos. Ella lavaba y yo secaba. No es una metáfora de nada. Pero podría haberlo sido.'], ['Puso un disco, se quitó los zapatos detrás de la barra y siguió trabajando descalza. Cuando sonó la buena, la cantamos los dos en voz baja, mirando cada uno a su bayeta.']],
  clara: [['Doblamos sábanas. Ella por un lado y yo por el otro. Cada vez que juntábamos las puntas estábamos muy cerca, y luego otra vez lejos.', 'Hay cuarenta y dos sábanas en el hotel. Me habrían venido bien más.'], ['Revisamos la libreta. «Radiador, arreglado. Persiana, arreglada.» Llegó a mi nombre y pasó la página.']],
  iris: [['Jugamos una partida. Perdí en catorce movimientos. Me dijo cuál había sido el error: el segundo.', '—Los demás han sido consecuencias —dijo.'], ['Tomamos helado de vainilla en la sala de autopsias. Estaba limpísima. No había otra silla.']],
  vivian: [['Se empeñó en enseñarme a llevar sombrero. No es ponérselo, dijo. Es que se note cuándo te lo vas a quitar.', 'Probé delante del escaparate de Benny. Benny bajó la persiana.'], ['Dimos la vuelta a la plaza cogidos del brazo, despacio, como si hubiera gente. Al pasar por el cine leyó los carteles que ya no están.', '—Ésta la vi —dijo delante de un hueco—. Al final ella coge un tren. —¿Y él? —Él se queda con el sombrero.'], ['Cosió un guante. Yo sujeté el hilo. No hablamos. Al terminar lo cortó con los dientes y se quedó un momento así, muy cerca de mi mano, pensando en otra cosa. O en ésa.']],
  sunny: [['Me dejó llevar el timón, con la lancha amarrada. «¡A estribor! ¡Muy bien! ¡Un iceberg!» No nos movimos ni un metro. Llegamos muy lejos.'], ['Pintamos la quilla. Ella pintaba cantando y yo repasaba en silencio. Al acabar teníamos la quilla a medias y la ropa entera.']],
};
export const SOMBRA = {
  vera: ['Pasé por la comisaría y vi dos sombras en la persiana. Una era la de Vera. La otra llevaba sombrero.', 'Me quedé debajo de la farola sin saber qué hacer con los brazos. Al rato se apagó la luz. No fue rápido. Fue con cuidado.', 'Él salió por la mañana. Llevaba una cerilla en la boca. Estaba quemada.', 'No podía enfadarme. Llevaba días sin pasar por allí. Me enfadé igual. Vera me saludó con la cabeza, como siempre. «Marsh», dijo. No «Leo».'],
  odile: ['El órgano sonaba a cuatro manos.', 'Subí los ciento siete escalones para comprobarlo y a mitad de camino ya lo sabía. Hay cosas que se oyen: dos personas respirando al mismo compás.', 'La música paró antes de que se acabara la canción. Esperé a que siguiera. No siguió.', 'Bajé contando. Me salieron ciento seis. Odile me dijo otro día que no me preocupase. «Es que uno se ha ido contigo», dijo.'],
  rox: ['El Medianoche había cerrado temprano. Dentro sonaba el piano. Tocaba él. Cantaba ella, y no era la canción de los viernes.', 'Era la otra. La que no tenía final. Se lo estaban buscando.', 'Me fui cuando dejaron de tocar. Hay silencios que se entienden desde la acera de enfrente.', 'Al día siguiente había una corbata colgada en el perchero del bar. Nadie la reclamó. Rox la usa para atar las cortinas.'],
  clara: ['En el libro de registro, Levante llevaba dos días sin pedir toallas.', 'En recepción no había nadie. Toqué el timbre. Oí una risa arriba, cortada a medias, como cuando uno se tapa la boca. Era la risa de Lena. Es decir, la de Clara.', 'Bajó al cabo de un rato con una manga mal abrochada. Un botón más abajo.', '—Se había roto una cosa —dijo. No me miró. Lo apuntó en la libreta. Yo vi que no escribía nada.'],
  iris: ['En el tablero de la clínica había una partida empezada. Las blancas eran de ella. Las negras jugaban de una manera elegante y poco honrada. Conocía ese estilo.', 'Los guantes estaban encima de la mesa. Los dos. Doblados.', 'La puerta de dentro estaba cerrada y por debajo salía luz. Me fui sin hacer ruido. Es lo mínimo que se le puede pedir a uno.', '—Ha perdido usted por incomparecencia, señor Marsh —me dijo días después—. Es la forma más tonta.'],
  vivian: ['La pared del Suroeste es muy fina. Esa noche no se oyó nada. Ni un cajón.', 'Desde la ventana vi el pantalán. Había dos personas en la barandilla, a un palmo una de otra. Él le encendió el cigarrillo. Él sí tenía fuego.', 'No fumaron ninguno de los dos. Lo dejaron consumirse. Volvieron juntos, por la acera en sombra. La luz de Levante no llegó a encenderse, que es peor.', '—Estaba usted ocupado —me dijo por la mañana, arreglándose un guante. Lo llevaba del revés. Era un martes.'],
  sunny: ['La lancha no estaba. Las cosas de Sunny, sí. Esperé en el banco de trabajo clasificando tornillos.', 'Volvieron al anochecer. Él traía la chaqueta en el brazo y grasa en el cuello de la camisa: cuatro dedos, muy claros. Ella cantaba. Dejó de cantar al verme.', '—¡Hola! —dijo. Era un hola de los que tienen algo detrás.', 'No dije nada. Escribo manuales: «No deje el aparato desatendido durante periodos prolongados». Lo escribí yo.'],
};
