// Careos: una persona, varias frases y alguna que no aguanta.
// dec: {t: lo que dice (con [color:trozo] en lo que afirma: p quién, l dónde, o qué, h cuándo), pr: al presionar, p: la pista que lo desmiente, ok: lo que pasa entonces, des: cómo queda la frase}
export const CAREOS = {
  dorian: {
    id: 'dorian', q: 'dorian', n: 'El hombre que descansa', intro: `
      ^a¿Me permite que siga tocando? ^nEs que desde la barra se oye bastante bien lo que hablamos aquí.
      ~ Hice la prueba. Oí a Rox decirle a un cliente cuánto le debía, hasta los centavos.
      ~ Podía *presionar* a Wells para que se explicara o *enseñar una pista* si le pillaba en una mentira. Cada vez que me equivocara perdería crédito.`,
    dec: [
      { t: 'He exagerado un poco con lo de las tres semanas. En realidad [h:llegué anteayer].', pr: `
        - ¿Y en dos días nos distingue a todos por los pasos?
        ^aA usted le he distinguido enseguida.
        - Me ha visto entrar.
        ^pBueno, sí. A usted le he visto entrar.`, p: 'registro', ok: `
            - El quince de septiembre firmó en el libro del hotel. Tenía razón la primera vez.
            ^p¿Ha visto usted la página entera?
            - Sólo miré la fecha.
            ^nAh, bien. ^a¿Y le importaría decirme qué más ha mirado?`, des: 'Estoy en el Lasalle desde el quince de septiembre.' },
      { t: '[l:No he puesto los pies en la cabaña] de poniente. Pude darle mi tarjeta a cualquiera.', pr: `
        - Le he dicho que la encontré en una cocina. Podía ser la del hotel.
        ^p¿Su madre vivía en el hotel?
        - Eso creía yo hasta hace poco.`, p: 'tarjeta', ok: `
            ~ Desdoblé la tarjeta y se la puse en el atril.
            - Había que agacharse mucho para verla.
            ^nSí, es que la metí debajo de la pata más corta. ^iMe estaba volviendo loco el golpeteo.`, des: 'Estuve en la cabaña. Puede comprobar que no falta nada.' },
      { t: 'El hotel me da la habitación a cambio de que [o:toque el piano]. A eso he venido.', pr: `
        - En la cabaña no hay piano.
        ^hSi quiere saber si me gano la vida con la música, señor Marsh, le diré que en julio y agosto, bastante bien.
        - Estamos en octubre.
        ^nYa.` },
      { t: 'Si le preocupa que ande haciendo averiguaciones sobre [p:su madre], puede estar tranquilo.', pr: `
        - Preferiría que las hiciera.
        ^s¿Ah, sí? ^pEn ese caso, ¿me dejaría echar un vistazo a los papeles que encontrase en la cabaña?` },
    ],
    mal: ['^pPerdone, ¿qué parte quería que leyese?', '^nSí, pero eso puedo explicárselo sin necesidad de haber estado allí.', '^hSi quiere tomarse un momento, me quedan dos páginas.'],
    cae: '^nLo dejamos para otro rato, ¿le parece? ^aTengo una petición de la mesa del fondo.\n~ En la mesa del fondo estaban recogiendo las sillas.',
    fin: `
      ^p¿Sabe si se ha ido ya la señora Abbott?
      ~ Miré hacia la barra. Negué con la cabeza y se lo tuve que aclarar.
      - No la veo.
      ^fSoy investigador de Halcyon Mutual. Nosotros asegurábamos el Perpetua. ^fSe hundió, y a los tres días estaba pagado. A una sociedad. Las familias de los cinco hombres no vieron un centavo.
      - ¿Y Nell lo sabe?
      ^tSabe que a ella no le llegó nada. Cada mañana me sirve el desayuno y me pregunta dónde he aprendido a tocar tan bien.
      ~ Sacó del bolsillo interior del abrigo una copia de la póliza.
      * pista poliza
      - La sociedad se llama «L. y B.».
      ^nLasalle y un señor cuyo nombre esperaba encontrar en la cabaña de su madre. ^pMe vendría bien un poco de ayuda, señor Marsh.
      - Puedo volver a mirar.
      ^qGracias. ^p¿Le importaría subir también al cementerio? He cotejado el libro con las lápidas y me sale una de más. Cuarenta en el libro y cuarenta y una allí arriba.`,
  },
  iris: {
    id: 'iris', q: 'iris', n: 'La hora de la muerte', intro: `
      ~ Cuando me senté, Iris retiró un peón blanco para hacer sitio a mis papeles.
      ^nSi vamos a hablar de lo que firmé, me gustaría tenerlo delante. ^p¿Me lo acerca?`,
    dec: [
      { t: 'Examiné a Lena Marlowe [h:a las seis de la mañana] del día diecinueve.', pr: `
        - ¿Quién la avisó?
        ^nMe llamaron de la comisaría. ^pCuando llegué a la emisora ya habían sacado la camilla.` },
      { t: '[h:Murió a las tres y siete], la hora en que se paró el reloj durante el forcejeo.', pr: `
        - ¿Había señales de forcejeo?
        ^pEn el cuerpo, ninguna. ^nEsa parte del informe la redactó la policía.`, p: ['silencio', 'reloj'], ok: `
            - A las tres Lena tenía que hablar por la radio. Tengo la grabación. Se oye arrastrar una silla y nada más.
            ^nEstaba de guardia. Tuve la radio puesta toda la noche. ^tA las tres no se oyó nada.
            - Y cuando le enseñaron el reloj, ¿qué pensó?
            ^fQue le sobraban siete minutos.`, des: 'A las tres Lena ya había muerto.' },
      { t: 'La temperatura que tomé a las seis permitía dar por buena [h:la hora del informe].', pr: `
        - ¿La apuntó en alguna parte?
        ^nEn la ficha de la paciente. ^pDebajo de la temperatura anoté mi cálculo. ¿Tiene la ficha?`, p: 'temperatura', ok: `
            - «Entre las dos cuarenta y las dos cincuenta y cinco.»
            ~ Puse la ficha junto al informe. Iris juntó los dos papeles hasta que se tocaban las firmas.
            ^tSí. ^nEn las dos ocasiones firmé yo.`, des: 'Por la temperatura calculé que murió hacia las tres menos diez.' },
      { t: 'Según los testigos, Ada Marsh [l:estaba en la emisora] a esa hora.', pr: `
        - ¿Cuántos la vieron?
        ^pSólo hablé con uno. ^tEl que me trajo el café. Dijo que los demás también la habían visto.`, p: 'centralita', ok: `
            - A las dos cincuenta mi madre pasó una llamada de la 101 al faro. Aquí tiene el registro de la centralita de la 307.
            ^p¿Reconoce la letra?
            - Sí. Y del hotel a la emisora hay cinco kilómetros.
            ^sDéjeme ver otra vez las horas. ^tNo. No le daba tiempo.
            * hilo inocente`, des: 'A las dos cincuenta Ada Marsh seguía en el hotel.' },
    ],
    mal: ['^nEso no me habría hecho cambiar la hora.', '^p¿Se ha fijado en la fecha?', '^nLéalo despacio. Yo espero.'],
    cae: '^nTengo pacientes en la sala de espera. ^pCuando vuelva, traiga los papeles.',
    fin: `
      ~ Dejó la ficha encima del tablero, entre dos peones.
      ^nEl médico se había ido en septiembre. Yo tenía veintiún años y en noviembre me caducaba el visado. ^iPregunté si iba a poder quedarme.
      - ¿A quién?
      ^nA Victor Lasalle. Me leyó lo que debía poner en el informe. ^pEn mitad de la frase se atascó y me pasó el papel para ver si yo entendía la letra.
      - ¿Quién lo había escrito?
      ^nÉl no. ^tCuando firmé me dio las gracias y me llamó doctora. Se lo conté a mi padre por carta.
      ~ Se puso a colocar los peones.
      ^tLo de que me habían llamado doctora.
      ? ¿Se lo contará a Vera? | a
      ? ¿Por qué dejó la ficha a la vista? | b
      =a
      ^nSí. ^p¿Puede quedarse mientras la llamo?
      - Claro.
      * rel iris 3
      =b
      ^tPara que se la llevara usted. ^nYo he ido cuatro veces a comisaría con esa ficha en el bolso y las cuatro me la he vuelto a traer.
      * rel iris 3
      ==
      ^fQuiero que vea esto también. Me mandaron quemar unos documentos de la clínica. Aparté éste porque vi el apellido de su madre.
      * pista partida
      ~ Dos de marzo de 1958. En la casilla de la madre, Ada Marsh.
      ~ Volví a mirar el nombre de la niña. Había leído Clara y me empeñaba en que ponía otra cosa.`,
  },
  victor: {
    id: 'victor', q: 'lasalle', n: 'El hombre que olvida', intro: `
      ~ Victor me ofreció su silla. En el respaldo, por el lado que daba a la pared, llevaba pegada una etiqueta que decía «la mía».
      ^aEl caballero que nos arregló el reloj. ^nTenga la bondad de ir apuntando los nombres. Si me atasco en alguno, déjeme un poquito.`,
    dec: [
      { t: 'Del seguro del Perpetua poco puedo decirle. Lo llevó todo la compañía. [p:Nosotros no vimos un centavo].', pr: `
        - Nell trabajaba aquí. ¿No le pidió que se informara?
        ^tSí. Me dejaba el desayuno en la puerta y se quedaba allí, con la bandeja vacía, a ver si tenía noticias.`, p: 'poliza', ok: `
            - Aquí abajo, donde dice «L. y B.». La ele es de Lasalle, ¿verdad?
            ^pDéjeme ver. ^tSí. Vino en un sobre, a los tres días. Yo no sabía que pagaran tan deprisa.
            - ¿Se lo dijo a Nell?
            ^iLe dije que estas cosas suelen tardar.`, des: 'El seguro del Perpetua lo cobramos nosotros. A los tres días.' },
      { t: '[o:Los partes] se los enviaban a la señorita Marlowe desde el continente. Por aquí no pasaban.', pr: `
        - ¿La veía a menudo?
        ^aA diario. Al salir de la emisora venía a cenar. ^p¿Le han puesto ya el cubierto? Es la mesa pequeña, la que cojea.`, p: 'bobinaA', ok: `
            - Tengo una cinta de Lena. Dice que leyó «mar en calma» mientras veía pasar el agua por encima del espigón.
            ^s¿La tiene aquí? ^k¿Podría oírla un momento?
            - Se oye también la risa de un hombre.
            ^pAh, ya sé qué día me dice. ^tLe presté mi pluma para que lo escribiera. Estaba sentado ahí, donde está usted.`, des: 'El parte que leyó Lena aquel día se escribió aquí, en mi despacho.' },
      { t: 'El hotel lo he llevado siempre solo. [p:Nunca he tenido socios].', pr: `
        - Me refiero al negocio de la bodega.
        ^pPara eso tenía yo un... ^nUn momento, por favor.
        ~ Se palpó el chaleco. Del bolsillo del reloj sacó una etiqueta sin nada escrito.`, p: ['poliza', 'manifiesto'], des: 'En lo de la bodega sí tenía un socio.', ok: `
            - La otra inicial, la be. ¿Era su socio?
            ^s¡La be, claro! ^aSi hasta le hice hacer una llave. Entraba por abajo para no despertar al sereno.` },
      { t: '[p:Mi hija] podría ayudarnos. Tiene una memoria estupenda.', pr: `
        ~ Me enseñó una foto de Clara de pequeña. En el cristal había pegado un papelito. «Hija».
        ^tAyer le pregunté si tenía novio. ^gPor lo visto se lo había preguntado ya durante toda la comida y me volvió a contestar.` },
    ],
    mal: ['^p¿Ha venido usted por la habitación?', '^iPerdone, he perdido el hilo. ¿Por dónde íbamos?', '^eEso ya se lo he pagado. Tengo el recibo en alguna parte.'],
    cae: '^aPase, por favor. ¿En qué puedo servirle?\n~ Llevábamos un buen rato sentados el uno enfrente del otro.',
    fin: `
      ^pLéame lo que lleva apuntado, haga el favor.
      - De su socio sólo tengo la be.
      ^k¿Todavía? ^pEs que la cara no la veo. La risa sí. Se reía en la escalera de la bodega y yo desde aquí ya sabía que había venido. ^lMe quedaba tan tranquilo, fíjese.
      * dicho victor1
      ^nLa noche de la niebla vino muy serio. Me dijo «Tú quédate en el hotel, Victor. Que te vean».
      - ¿Dónde se quedó?
      ^tEn el vestíbulo. Jugué a las cartas hasta que se hizo de día. ^pA las tres tenía que haber venido Lena. Íbamos a decírselo juntos a la niña.
      - ¿Qué iban a decirle?
      ~ Me tendió la mano para que le devolviera el lápiz.
      ^nSi es tan amable de dejarme sus señas, en cuanto nos quede una libre le escribo.`,
  },
  gus: {
    id: 'gus', q: 'gus', n: 'El hombre que no salió', intro: `
      ~ Gus recogió los pies para hacerme sitio en el muelle. Esta vez no tuve que sentarme en el bolardo de al lado.
      ^p¿Lo sabe alguien más?
      - ¿El qué?
      ^nNada.`,
    dec: [
      { t: 'Esa noche me acosté pronto. [l:No salí de casa].', pr: `
        - ¿Ni cuando se fue la luz?
        ^dDormía.
        - Entonces no vio la niebla.
        ^dSe me metió en la cocina.
        ~ Se quedó con la aguja en el aire.
        ^e…Joder.`, p: 'faro', ok: `
            - El farero apuntó su barca. Al levantarse la niebla estaba junto a las rocas.
            ^p¿Puso que iba solo?
            - No.
            ^dIba solo.`, des: 'Salí con la barca. El farero la vio junto a las rocas.' },
      { t: 'De [o:la tumba sin nombre] no sé nada.', pr: `
        - Odile se levanta a las cinco para ver quién lleva las flores.
        ^s¿A las cinco?
        ~ Se quitó un trocito de hilo de los dientes.
        ^pTodavía es de noche.`, p: 'tumba41', ok: `
            - Las ata así, ¿verdad? Con ese nudo.
            ~ Había hecho uno igual en la red. Lo deshizo y volvió a hacerlo.
            ^kSi no, se sueltan. ^nAllí arriba hace mucho aire.`, des: 'Soy yo el que lleva las flores a la cuarenta y uno. Sé quién está allí.' },
      { t: 'Tu madre se fue en una barca. [h:Al día siguiente] apareció la barca vacía.', pr: `
        - ¿Dónde apareció?
        ^nEn el puerto.
        - ¿A la deriva?
        ^ñAmarrada.` },
      { t: 'Lo que hice [p:por ella] me lo guardo.', pr: `
        - Me dijo que en este puerto el que más ayuda es el que más debe.
        ^q¿Y?
        - ¿Hablaba de usted?
        ~ Se lo pensó más de lo que yo esperaba.
        ^tOjalá.` },
    ],
    mal: ['^nNo sé.', '^eDéjalo ya.', '~ Tiró del hilo hasta que se le puso blanca la punta del dedo.'],
    cae: '^tHoy no puedo, chico. ^nVuelve mañana.',
    fin: `
      ~ Dejó la red entre los dos.
      ^kHabía ido a ponerle unas velas a Danny. A la vuelta vi una barca contra las rocas del norte. Cogí la mía y salí.
      - ¿Llegó a hablar con ella?
      ^nSí. ^tMe pidió que la enterrara sin decir dónde. Si la encontraban iban a registrar la casa. Y luego irían a por la niña.
      - La barca la trajo usted.
      ^oSí.
      ~ Sacó del bolsillo una lata de anzuelos. Cabía justo el sobre de mi madre. Hasta la mancha de óxido de la esquina coincidía.
      - La ha tenido usted todo este tiempo.
      ^tMe la dio para que la echara. ^p¿Tú qué habrías hecho si llegas a recibirla entonces?
      - Habría venido.
      ^tYa.
      ~ Me pasó la lata. En el fondo quedaba un sello pegado.
      ^oEn septiembre fui al médico, al continente. ^oMe queda poco, Leo. Y a ver quién te iba a contar lo que faltaba.
      - ¿De la carta?
      ^nDijo que le faltaba el tres. Que te lo dijera yo.
      ~ Tuve que pedirle que esperara un poco.
      - Ahora.
      ^k«Que me perdone. Pero que no se dé prisa.»
      ~ Se puso a recoger la red, aunque no la había terminado.
      ^tEstá arriba, con las demás. La cuarenta y uno. ^nYo aviso a Nell y a la chica. ^pMañana. Al caer la tarde.
      ~ Estuve un rato intentando encajar la tapa. Al final me la cerró él.`,
  },
  bell: {
    id: 'bell', q: 'bell', n: 'El hombre más simpático de la isla', intro: `
      ~ Bell abrió una carta de mareas encima de una caja de madera y me hizo sitio para que extendiera mis papeles.
      ^aTe los sujeto por este lado. ^p¿Vas a entregárselos a los que me esperan allá?
      - Antes quería que los viera usted.
      ^nPues tenemos una hora y veinte, hijo. Tú dirás.`,
    dec: [
      { t: 'El dieciocho hice el último viaje de la tarde y [l:me quedé a dormir en el continente].', pr: `
        - ¿A qué hora salió de aquí?
        ^pEn octubre, a las seis. ^nAunque aquel día, con la avería, no sé yo si… ^iEspera, que me estoy liando.`, p: 'amarre', ok: `
            - Del dieciocho al veinte, amarrado en Merrow por avería. Lo firmó usted.
            ^pA ver, acércamelo un poco. ^tSí, hijo. Esa noche me quedé aquí.`, des: 'El ferry se quedó en el muelle de Merrow y yo pasé la noche en la isla.' },
      { t: '[h:Cuando se echó la niebla] yo ya dormía. Me lo contaron por la mañana.', pr: `
        - ¿También le contaron cuánto duró?
        ^pPues seguramente. ^nA mí me preguntan mucho por la niebla, sobre todo los que vienen con coche.`, p: 'faro', ok: `
            - Cuarenta minutos justos. He tenido que subir al faro para comprobarlo. ¿Quién se tomó la molestia de cronometrarla, aparte del farero?
            ~ Bell se subió la manga para mirar el reloj.
            ^tYo. ^nMe paré a esperar a que aclarase y cada dos minutos hacía esto.
            * hilo continente`, des: 'Estaba fuera. Sé que fueron cuarenta minutos porque los pasé mirando el reloj.' },
      { t: 'A Victor le traía los encargos del hotel. Los negocios de la bodega [p:los llevaba él].', pr: `
        - Conocía usted hasta el escalón que está suelto.
        ^a¡Anda que no le habré dicho veces que lo arreglara! ^kY al final se ha quedado sin arreglar.`, p: ['manifiesto', 'poliza'], ok: `
            - «V. L.» y «A. B.». Llevaban diez años metiendo cajas en la bodega. Podían haberse saltado una noche.
            ^tSí. ^nHasta nos salía más barato dejar la barca en tierra. Con mala mar había que pagarles el doble.
            - Y a los del Perpetua, ¿no se le ocurrió avisarlos?
            ^tA Tom lo tuve aquí mismo, en el muelle. ^lMe preguntó si le traía algo a Nell de la ciudad.
            * hilo socio`, des: 'El negocio de la bodega era de los dos. Victor y yo íbamos a medias.' },
      { t: 'La última vez que vi a Victor [o:me dio las buenas noches] y me fui a casa.', pr: `
        - ¿Estaba en condiciones de levantarse?
        ^nQuiso acompañarme a la puerta. ^hLe dije que como se levantara se nos iban a caer las copas.
        ~ Alargó el brazo para sujetar una hoja que ya tenía yo bien sujeta.`, p: ['petaca', 'copas'], ok: `
            - Usted fregó su copa. En la de Victor quedaba un poco de aguardiente de ciruela.
            ~ Desenrosqué el tapón de la petaca y se la dejé abierta al lado del timón.
            ^p¿Todavía te queda?
            - Lo suficiente para que lo comparen.
            ^tNo hará falta, hijo. Lo llevé yo.`, des: 'Tomé una copa con Victor la noche en que murió.' },
    ],
    mal: ['^pEso tiene que ser de otro viaje. A ver si encuentras la fecha.', '^nNo tengas prisa, hombre. Todavía se ve el hotel desde aquí.', '^aDame los que hayas mirado ya, que te los voy guardando.'],
    cae: '^pEstás blanco, hijo. Siéntate aquí. ^qVoy a dar la vuelta. Ya hablaremos mañana.\n~ Antes de que pudiera decirle que se me iba a pasar, estábamos otra vez de cara a la isla.',
    fin: `
      - Y cuando dejó de contestarle, ¿qué hizo usted?
      ^tLe subí la manta. ^qDespués fregué mi copa y me fui.
      ~ Me devolvió los papeles. Todavía tenía yo que preguntarle por Lena.
      - Cuando llegó a la emisora, ¿estaba sola?
      ^nSí. Le pedí que me dejara explicarle lo del parte. ^tMe arrimó una silla y me puso delante el micrófono. Quería que lo explicara por la radio.
      - ¿Y usted?
      * calla 2.2
      ^qLa maté, Leo.
      * calla 2.6
      ^kY a tu madre le di la mano para subir a la barca, que resbalaba. Y luego le corté el cabo.
      ~ Me quedé mirando el agua por el cristal. Bell me puso una mano en la espalda.
      ^qAnda, hijo. Respira por la nariz, que por la boca te vas a ahogar.
      * gesto 2.4 Respirar por la nariz
      * calla 1.4
      ~ Lo había dicho con las mismas pausas. Hasta el «anda».
      - Yo le pregunté si le quedaba suelto.
      ^s¿Cómo?
      - Para el teléfono. Me daba apuro que se le acabaran las monedas por mi culpa.
      ^kTe dije que llamaba desde casa.
      - Fue usted el que me llamó.
      ^qSí, hijo. Fui yo.
      * calla 2.4`,
  },
};
