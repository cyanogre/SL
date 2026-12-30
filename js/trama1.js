// Trama principal, capítulos uno a cuatro.
const DIA = [7, 19];
export const T1 = [
  // ================= UNO =================
  {
    id: 'c1', main: 1, cap: 1, k: 'Capítulo uno', n: 'Poniente', sig: 'c2', pasos: [
      {
        t: 'Pedir un cuarto en La Rosa de los Vientos', d: 'La casa de huéspedes del rótulo rojo, al fondo de la plaza', en: { npc: 'clara' }, pres: 1, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla', lasalle: [null] }, run: async (g) => {
          await g.di('clara', `
            Buenas noches. Está cerrado.
            - La puerta estaba abierta.
            El hotel está abierto. La temporada está cerrada. Son dos cosas distintas y sólo una se nota en la factura.
            ~ Tenía una libreta verde, un lápiz detrás de la oreja y la expresión de quien acaba de arreglar algo y sospecha que volverá a romperse.
            ^p¿Cuántas noches?
            ? Las que hagan falta | f
            ? Una. A lo mejor dos | u
            ? Quisiera el Noroeste | 7
            =f
            Eso no es una cifra. Pero lo apunto, porque es más honrado que una cifra.
            =u
            La gente que dice «una, a lo mejor dos» se queda un mes. Lo tengo comprobado. Lo apunto todo.
            =7
            ^sEl Noroeste no.
            - ¿Está ocupado?
            ^pEstá cerrado. Desde antes de que hubiera que explicar por qué.
            ==
            ^aFirme aquí. Con letra clara, que luego vienen a preguntar.
            ~ Firmé. Leo Marsh. Giró el libro para leerlo y el lápiz se le cayó de la oreja.
            ^s…Marsh.
            - Marsh.
            ^nAquí hubo una Marsh.
            - Era mi madre.
            ~ No dijo que lo sentía. Recogió el lápiz del suelo y comprobó la punta. Me pareció una manera muy decente de sentirlo.
            Me llamo Clara. Llevo esto. ^nLe doy Poniente. La cama es buena, la ventana cierra y la pared del fondo es más fina de lo que debería.
            - ¿No tienen número?
            ^aTienen viento. ^nLa casa la hizo el abuelo de mi padre, que era ballenero y en tierra se perdía. Ocho cuartos, ocho vientos. Cada uno mira al suyo. ^pAsí, si se levanta a oscuras, por lo menos sabe hacia dónde se ha dado con el pie.
            - ¿Y qué hay al otro lado de la pared?
            ^pEl Noroeste. ^nQue está cerrado desde 1974. No hay llave.
            * dicho clara1
            Seis dólares. El desayuno es una sopa. No es negociable, lo de la sopa. ^aLo de los seis dólares, según lo que sepa usted hacer con un destornillador.
            - Escribo manuales de electrodomésticos.
            ^r¿Los escribe? Entonces es culpa suya.
          `); g.presenta('clara'); g.dinero(-6); g.give('llavepon');
        },
      },
      {
        t: 'Cenar algo antes de subir', d: 'La ventanilla de la cocina, en el vestíbulo', en: { npc: 'nell' }, pres: 1, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla', lasalle: [null] }, run: async (g) => {
          await g.di('nell', `
            Siéntate donde te vea. No, ahí no. Ahí.
            - Sólo quería…
            Sopa. Lo que querías era sopa.
            ~ Era una mujer pequeña con un delantal limpio y unas manos que no lo estaban por muy poco. Me miró las orejas. Mucho rato, para ser unas orejas.
            ^sVirgen santa.
            - ¿Pasa algo?
            ^nQue se te enfría. ^pTienes las orejas de Ada.
            ~ Nadie me había dicho nunca que tuviera las orejas de nadie. Me las toqué. Estaban frías y seguían donde siempre.
            - ¿La conocía?
            ^tCompartimos cocina dieciocho años. Una no conoce a nadie en una cocina. Una sabe cómo corta la cebolla, que es más.
            Me llamo Nell. Y esto se come caliente. Los días en esta isla se gastan, hijo. Se gastan de verdad: subes una cuesta y se te ha ido medio martes. ^aO comes, o te sientas un rato, o te metes en la cama. No hay más remedios. He mirado.
          `); g.presenta('nell'); g.give('sopa'); g.player.st = Math.min(g.player.st, g.maxSt() - 30);
        },
      },
      { t: 'Comerme la sopa', d: 'Cuaderno, Bolsillos, Comer. Y la barra de abajo es lo que me queda de día', cond: (g) => !g.S.inv.sopa, en: { ya: 1 }, libre: 1, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla', lasalle: [null] }, run: (g) => g.piensa('~ Estaba buena. Me molestó un poco. Uno no viene a una isla así a que la sopa esté buena.') },
      { t: 'Subir a Poniente y dormir', d: 'La escalera del vestíbulo', en: { it: 'cama' }, libre: 1, sitio: { clara: 'hotel:recepcion', lasalle: [null] }, run: (g) => g.cine.primeraNoche() },
      {
        t: 'Preguntar en recepción quién ha llamado', en: { npc: 'clara' }, sitio: { clara: 'hotel:recepcion', nell: 'hotel:ventanilla' }, run: async (g) => {
          await g.di('clara', `
            Buenos días. Tiene cara de haber dormido encima de algo.
            - Anoche sonó un teléfono. En el Noroeste.
            ~ Pasó una página de la libreta. No había nada escrito en la siguiente.
            En el Noroeste no hay teléfono.
            - Sonó siete veces.
            ^eEn el Noroeste no hay teléfono, no hay luz y no hay nadie. Hay una cama y doce años.
            - ¿Y la radio?
            ^s¿Qué radio?
            ~ Lo dijo demasiado deprisa. Hay preguntas que salen corriendo antes que la persona.
            ^pMire. ^nSi ha venido por su madre, no soy yo quien tiene que contárselo. Hay un expediente. Está en la comisaría, y la comisaría es una mujer. Pregunte por Vera Quint. No le ofrezca fuego.
            - ¿Fuego?
            ^aYa lo verá. Y tome. ^nEsto era del encargado de mantenimiento. Se fue en 1979 a por tabaco. Si va arreglando cosas por aquí, la habitación le sale gratis y algún dólar le cae.
            * tool caja
            Lo de hoy es el reloj de pie. No anda desde que yo tenía dieciséis. ^pNo hay prisa. Se ve que tampoco la tiene él.
          `); g.S.flags.chapuzas = 1;
        },
      },
      {
        t: 'Pedir el expediente de mi madre en la comisaría', d: 'Al lado del hotel, el edificio del farol azul', en: { npc: 'vera' }, pres: 1, h: [8, 20], esp: 'La comisaría abre de día. Volver por la mañana.', sitio: { vera: 'poli:mesa' }, run: async (g) => {
          await g.di('vera', `
            ~ Tenía una cerilla en la boca. Sin encender. No la mordía, la llevaba.
            Cierre la puerta. Se va el calor.
            - Me han dicho que no le ofrezca fuego.
            ^aLe han dicho bien. Lo dejé hace dos años. La cerilla es para tener algo que no hacer.
            ^nVera Quint. Soy la policía. Toda. ¿Y usted es el que se quedó mirando el horizonte en cubierta como si le debiera dinero?
            - ¿Me vio llegar?
            Estaba en el muelle. Veo llegar a todo el mundo. En octubre es un pasatiempo barato.
            - Leo Marsh.
            ~ La cerilla cambió de lado.
            ^pAh.
            Marsh. ^nEntonces no viene usted por el aire puro.
            - Vengo por mi madre.
            Ya. ^tEste armario tiene cuarenta y seis expedientes. Cuarenta y cinco son de barcas robadas, y siempre es la misma barca. El otro lo heredé. Léalo aquí. No me lo doble.
            ~ Era delgado. Una vida entera, o el final de dos, y no llegaba al grosor de un manual de tostadora.
            * pista expediente
            - Aquí pone que mi madre mató a una mujer.
            Ahí pone que alguien escribió que su madre mató a una mujer. ^nYo entonces ni siquiera era policía. No me gustan los casos cerrados que cierran tan bien. Las puertas de verdad rozan.
            - Entonces ayúdeme.
            ^nNo. ^pNo puedo reabrirlo por unas orejas. Tráigame algo que roce.
            ? Lo haré | s
            ? ¿Y si lo que encuentro no le gusta a nadie? | n
            =s
            ^aCasi lo ha dicho convencido.
            =n
            ^aEntonces es que lo ha encontrado.
            * rel vera 1
            ==
            Y Marsh. ^nEn esta isla son cuarenta y tantos y todos lo saludarán. No confunda eso con otra cosa.
          `); g.presenta('vera');
        },
      },
      {
        t: 'Arreglar el reloj de pie del hotel', d: 'En el vestíbulo, junto a la escalera', en: { it: 'relojpie' }, sitio: { lasalle: 'hotel:sofa', clara: 'hotel:recepcion' }, run: async (g) => {
          if (g.player.st < 10) { await g.di('~', 'Para esto hacen falta manos. Hoy las mías estaban de visita. Mejor después de comer algo.'); return false; }
          await g.di('lasalle', `
            ~ En el sofá, un hombre con bastón y chaleco me observaba como se observa a un empleado.
            Llega usted tarde. Le esperábamos en octubre.
            - Es octubre.
            ^s¿Todavía?
            ~ Me lo preguntó de verdad. Miró por la ventana para comprobarlo.
            ^pAda dice que no lo toque. Que la llave le quita el hambre al reloj. ^aYo no discuto con Ada. Es ella la que sabe dónde está todo.
            - ¿Ada Marsh?
            ^r¿Hay otra?
            @clara ^tPapá. ^nEs el huésped de Poniente. ^vDisculpe. Mi padre hay días que vive en otro año. Suele ser un año bueno.
          `); g.presenta('lasalle'); g.ui.cierra(); g.hace('trabaja', 2.6); g.gasta(10, 'manos'); g.sube('manos', 8); g.ui.toast('Arreglar cansa'); await g.cine.pausa(2.7); await g.di('~', `
            ~ No estaba roto. Estaba atascado. En la caja del péndulo, envuelto en un trapo de cocina, había un llavero de latón.
            ~ «NO», ponía.
            ~ Lo miré un buen rato. Luego caí en que no era una negativa. Era un punto cardinal.
            * give llavenor
            ~ Quité el trapo, empujé el péndulo con un dedo y el reloj dio la hora como quien retoma una frase.
          `); g.S.flags.reloj = 1; g.sfx('bell');
        },
      },
      { t: 'Abrir el Noroeste', d: 'Por la escalera del vestíbulo', en: { sala: 'hnor' }, libre: 1, run: (g) => g.piensa('~ Olía a cera y a jabón. Eso fue lo primero. Doce años cerrado y olía a sábado por la mañana.\n~ Lo segundo fue que aquello no era un dormitorio.') },
      {
        t: 'Registrar el Noroeste', n: 3, en: { it: ['escucha', 'telefononor', 'papelesnor'] }, sitio: { clara: [null] }, run: async (g, k) => {
          if (k === 'escucha') await g.di('~', '~ Un magnetófono, unos auriculares, un cenicero lavado. Las clavijas iban por detrás del zócalo hasta la centralita, tres pisos más abajo.\n~ Mi madre limpiaba cuartos. Eso ponía en las cartas. No ponía que además las escuchaba.\n* pista escuchas');
          if (k === 'telefononor') await g.di('~', '~ El teléfono no tenía cable. Lo levanté de todos modos.\n~ No daba señal. Pero tampoco daba silencio. Daba algo parecido a una habitación donde alguien acaba de dejar de hablar.\n~ Colgué con cuidado.');
          if (k === 'papelesnor') await g.di('~', '~ Cientos de partes de llamadas, clavados en fila. Hora, viento, destino. La letra de las cartas. La misma ge, que parece un pez.\n~ El último era del 19 de octubre de 1974.\n* pista centralita\n~ El expediente decía que a las tres y siete estaba matando a alguien en la otra punta de la isla. A las tres menos diez estaba aquí, conectando el Norte con el faro. Por la carretera del norte hay una hora larga a pie.');
          if (Object.keys(g.S.q.c1.d).length >= 2) { g.ui.cierra(); g.actores = { resto: 1, clara: () => { const p = g.int.punto('hnor', 'puerta'); return { ...p, yaw: Math.atan2(g.player.pos.x - p.x, g.player.pos.z - p.z) }; } }; g.sfx('puerta'); await g.cine.pausa(0.6); g.talking = g.talkCam = 'clara'; await g.di('clara', `
            ^sEsa puerta estaba cerrada.
            - Había una llave.
            ^t¿Dónde?
            - En el reloj.
            ~ Miró el suelo. Se rió una sola vez, sin sonido, como quien encuentra unas gafas que llevaba puestas.
            ^lDoce años dándole cuerda cada lunes por si acaso.
            - La cama está hecha.
            ^nLa hago yo. Cada octubre. Entro por la ventana.
            - Estamos en un tercer piso.
            ^aHay una cornisa. No se lo recomiendo con falda.
            - ¿Por qué?
            ~ Se sentó en el borde. No arrugó nada.
            ^tPorque ella me hacía la mía. ^nVáyase a dormir, Marsh. Mañana le va a preguntar a todo el mundo por ella, se lo noto. Empiece por los que más hablan. Los que más saben tardan más.
            ~ En la puerta se volvió.
            ^vY si vuelve a sonar… no conteste antes de la séptima. Es lo que hacía ella.
          `); g.actores = null; g.trato('clara', 2); g.vec.reset(); }
        },
      },
    ], fin: async (g) => { g.S.flags.fin1 = g.S.day; },
  },
  // ================= DOS =================
  {
    id: 'c2', main: 1, cap: 2, k: 'Capítulo dos', n: 'Gente que se acuerda', sig: 'c3', pasos: [
      {
        t: 'Preguntar por Ada a quien la conoció', n: 4, ini: (g) => { g.S.flags.dorian = 1; }, d: 'De uno en uno. Cada cual tiene sus horas y sus sitios',
        en: { npcs: ['nell', 'benny', 'rox', 'iris'] }, lista: (g, s) => [['nell', 'Nell, en la cocina del hotel'], ['benny', 'Benny, el de la tienda'], ['rox', 'Rox, la dueña del Medianoche'], ['iris', 'La doctora Volkov']].map(([k, t]) => [t, !!s.d[k]]),
        con: {
          nell: `
            - Nell. ¿Cómo era mi madre?
            ~ Siguió pelando. La piel de la patata salió entera, en una sola tira. La dejó en la mesa como una firma.
            Puntual. ^aY no quemaba una tostada. Dieciocho años y ni una. ¿Tú sabes lo que es eso? Eso no es cocinar, eso es carácter.
            ^e¿Cómo iba a matar a nadie? Para matar a alguien hay que distraerse un momento.
            * dicho nell1
            - En las cartas nunca me dijo nada de esto.
            ^t¿Las cartas numeradas? Las escribía ahí, donde estás tú. Una hora por frase. ^lY luego las leía en voz alta, para ver si sonaban a madre.
            ~ No supe qué hacer con las manos. Nell me dio una patata.`,
          benny: `
            - ¿Conociste a Ada Marsh?
            Baja la voz. ^p…No hay nadie. Da igual, baja la voz.
            ^nYo tenía veintiún años y estaba en este mostrador. Todo el mundo tenía una teoría. Que se fugó con un marino. Que era rusa. Que era dos mujeres. ^sEsa la llevo yo, tengo un hilo entero para esa.
            - ¿Y algo que no sea una teoría?
            ^p…Mi padre grababa la radio. Todas las noches. Decía que si nadie la grababa, no había pasado. Esa noche la dejó puesta. Tengo la cinta.
            ~ La tenía entre los fideos y las pilas. Me la puso en un aparato que olía a cebolla.
            ~ Una sintonía. Una voz de mujer: «Son las dos. Aquí Radio Merrow». Música. Música. Y a las tres en punto, cuando tenía que volver a hablar, nada.
            ~ No era un fallo. Se oía la sala. Una silla. Cuatro minutos de una habitación en la que nadie decía nada.
            * pista silencio
            ^t¿Ves? La policía dijo que era electricidad estática. ^eLa estática no arrastra una silla.
            ^pY otra cosa. El de Levante. El del piano. Compra periódicos y no los lee. Yo sólo lo digo.`,
          rox: `
            - Busco a alguien que se acuerde de Ada Marsh.
            Cielo, aquí viene la gente a olvidarse de cosas. Te has equivocado de ventanilla.
            ~ Sirvió dos dedos de algo ámbar, me los puso delante y se quedó con la botella.
            ^nYo tenía veinticuatro años y cantaba en el baile del hotel con un vestido prestado. Tu madre me lo cosió por detrás diez minutos antes de salir, conmigo dentro. Me dijo: «Respira poco y canta mucho». ^aEs el mejor consejo profesional que me han dado.
            - ¿Y aquella noche?
            ^pAquella noche se fue la luz. Hubo niebla. A la vuelta faltaba gente y el viejo Lasalle pagó una ronda a todo el mundo. ^eEl viejo Lasalle no pagaba ni las suyas.
            - ¿Por qué?
            Porque se lo podía permitir. Tenía un socio. ^nTodo el mundo lo sabía y nadie decía el nombre. Ni yo, que soy muy de decir nombres.
            * dicho rox1
            ? ¿Me lo dirás a mí? | a
            ? Entonces dime cuánto te debo | b
            =a
            ^aCuando dejes de mirar la copa y te la bebas.
            =b
            ^rMira, uno que paga antes de que se lo digan. Invita la casa. Que no se entere la casa.
            * rel rox 1
            ==`,
          iris: `
            - Doctora Volkov. Usted examinó a Lena Marlowe.
            ~ Movió un peón negro. Giró el tablero. Lo pensó desde el otro lado con la misma cara.
            Fue mi primer cadáver en esta isla. Llevaba once días aquí. ^nNo tenía cortinas todavía.
            - En el informe pone las tres y siete.
            La hora la ponía el reloj. Yo puse la firma.
            * dicho iris1
            - ¿Y usted qué hora habría puesto?
            ~ Se quitó un guante. Se lo volvió a poner.
            ^e¿Juega usted al ajedrez, señor Marsh?
            - Mal.
            ^pEntonces sabrá que cuando alguien mira tanto una pieza es porque está a punto de mover otra. ^nBuenas tardes.`,
        }, run: async (g, k) => { await g.di(k, g.trama.map.c2.pasos[0].con[k]); g.trato(k, 2); g.S.rel[k].hoy = g.S.day; },
      },
      {
        t: 'Hablar con Gus Harrow, el del impermeable', en: { npc: 'gus' }, pres: 1, run: async (g) => {
          await g.di('gus', `
            - ¿Gus Harrow?
            No.
            - Me han dicho que usted…
            No.
            ~ Era grande, amarillo y olía a red. Miraba el agua como quien espera que le devuelva algo.
            - Soy el hijo de Ada Marsh.
            ~ El sedal se quedó quieto. Creo que hasta el agua se quedó quieta, por educación.
            ^p…Ya.
            ^n¿Sabes pescar?
            - No.
            Entonces no sabes callarte. ^eY yo no hablo con gente que no sabe callarse. Toma.
            * tool cana
            No es buena. Tú tampoco. Vais a llevaros bien. ^nTe pones donde esté hondo, la tiras y esperas. Cuando el corcho se hunda, tiras. Si tira él, aflojas. No es difícil. Es largo.
            Tráeme uno. Me da igual cuál. Y luego ya veremos si hablo.
          `); g.presenta('gus'); g.S.rel.gus.hoy = g.S.day;
        },
      },
      {
        t: 'Pescar algo y llevárselo a Gus', en: { npc: 'gus' }, cond: (g) => g.tiene({ '*pez': 1 }), casi: '¿Y el pez?\n~ Me miró las manos vacías con bastante detenimiento.', d: (g) => (g.tiene({ '*pez': 1 }) ? 'Ya tengo uno' : 'Con F, desde el pantalán o cualquier sitio hondo'), run: async (g) => {
          const { FISHMAP } = await import('./data.js'), k = Object.keys(g.S.inv).find((i) => FISHMAP[i]); g.take(k);
          await g.di('gus', `
            ~ Lo sopesó. Lo miró a los ojos. Luego lo devolvió al agua.
            - ¿Lo suelta?
            No era para comer. Era para ver si volvías.
            ~ Se hizo un rato de mar entre los dos.
            ^nTu madre se sentaba ahí. En ese bolardo. Me traía sopa y no preguntaba nada, y por eso le conté yo todo. ^tMi chico iba en el Perpetua. Danny. Dijeron por la radio que había mar en calma.
            - Lo siento.
            ^eNo lo sientas. Tú no leíste el parte. ^pEn este puerto, el que más ayuda es el que más debe. Apúntatelo, que tienes cara de apuntar.
            * dicho gus1
            - ¿Quién ayuda más?
            ~ Recogió el sedal. Estaba vacío. No parecía importarle.
            ^nMira en su casa antes que en las ajenas. La cabaña, en la cala de poniente. Pídele la llave a la chica del hotel. ^aTe la dará. Le costará, pero te la dará.
          `); g.trato('gus', 4); g.S.rel.gus.hoy = g.S.day;
        },
      },
      {
        t: 'Pedirle a Clara la llave de la cabaña', en: { npc: 'clara' }, run: async (g) => {
          await g.di('clara', `
            - Necesito la llave de la cabaña de mi madre.
            ~ La tenía en el bolsillo. No en el tablero, con las demás. En el bolsillo.
            ^nEs que yo también vivía allí.
            - ¿Dónde?
            En la cabaña. Hasta los dieciséis. ^tMi padre llevaba el hotel y no sabía qué se hacía con una niña. Ada sí sabía. ^aMe enseñó a doblar sábanas, a leer y a no contestar antes de la séptima.
            ~ Yo tenía a mi abuela, un colegio con goteras y ciento seis cartas. Hice la cuenta. Las cartas las había escrito en la mesa donde cenaba con ella.
            - Entonces tú eres…
            ^pY tú eres el de los sellos. ^nYo las echaba al buzón. Todas. A veces te tenía envidia. Me parecía que eras el único al que le explicaba las cosas.
            ? A mí me parecía que eras tú la que la tenía | a
            ? No me explicaba nada. Me daba instrucciones | b
            =a
            ~ No contestó. Pero me tuteaba. Nos dimos cuenta los dos a la vez y ninguno lo arregló.
            * rel clara 2
            =b
            ^rEso es lo que hacía cuando quería a alguien. A los demás les decía que hiciesen lo que les diera la gana.
            * rel clara 2
            ==
            ^lToma. No la abro desde el entierro sin caja. ^vSi falta algo, no fui yo. Si hay algo de más, tampoco.
            * give llavero
          `); g.S.rel.clara.hoy = g.S.day; g.S.flags.cabana = 1;
        },
      },
      { t: 'Entrar en la cabaña de Ada', d: 'Pasado el hotel, camino de la cala de poniente', en: { sala: 'cabana' }, libre: 1, run: (g) => g.piensa('~ Los muebles estaban tapados con sábanas. Parecían gente esperando a que dijera algo.\n~ Olía a cerrado, a sal y, muy al fondo, a una colonia de hombre cara. Mi madre no conocía a nadie que oliese así. Creo.') },
      {
        t: 'Buscar por la cabaña', n: 2, en: { it: ['cajon', 'bajomesa'] }, run: async (g, k) => {
          if (k === 'cajon') { await g.di('~', '~ En el cajón de los cubiertos había una linterna. Al lado, una nota: «108. Para cuando se vaya la luz. Las pilas son nuevas».\n~ Las pilas eran nuevas.\n~ Lo pensé un momento y decidí no pensarlo.\n* tool linterna'); }
          if (k === 'bajomesa') await g.di('~', '~ Debajo de la mesa había una tarjeta. Limpia. En una casa en la que hasta el polvo tenía polvo.\n* pista tarjeta\n~ Alguien había estado allí hacía poco, con zapatos buenos y sin barrer después. Un seguro marítimo. La única clase de hombre que registra una casa y deja la tarjeta.\n~ Si dormía en la isla, dormía en el hotel. Y Clara lo apunta todo.');
        },
      },
      { t: 'Mirar el libro de registro del hotel', d: 'Sobre el mostrador de recepción', en: { it: 'libro' }, run: (g) => g.di('~', '~ Las eses de Clara son muy rectas. «Levante. D. Wells. Motivo de la visita: descanso.»\n* pista registro\n~ Tres semanas descansando. En una isla donde no hay nada de lo que cansarse, salvo las cuestas.\n~ Por la noche toca el piano en el Medianoche. Lo hace bien. Eso me predispuso en contra.') },
      {
        t: 'Tener una charla con el huésped de Levante', en: { npc: 'dorian' }, pres: 1, h: [8.6, 24], esp: 'A estas horas el de Levante duerme. Como descansa tanto…', d: 'Por la noche, al piano del Medianoche', cond: (g) => g.trama.puedeCareo('dorian'), casi: 'Señor Marsh. Dos veces en una noche. La gente va a hablar.\n~ No tenía nada nuevo. Mejor dejarlo un par de horas.', run: async (g) => {
          const { CAREOS } = await import('./careos.js'); if (!g.S.rel.dorian?.met) { await g.di('dorian', `
            ~ Dejó de tocar en mitad de un compás, con mucha educación, como quien sujeta una puerta.
            Señor Marsh. Dorian Wells. ^aPensaba presentarme, pero tiene usted una manera de cruzar las habitaciones que no invita.
            - ¿A qué se dedica, señor Wells?
            ^nA descansar. Es agotador.
          `); g.presenta('dorian'); } if (!(await g.trama.careo(CAREOS.dorian))) return false; g.S.rel.dorian.hoy = g.S.day; g.trato('dorian', 3);
        },
      },
    ],
  },
  // ================= TRES =================
  {
    id: 'c3', main: 1, cap: 3, k: 'Capítulo tres', n: 'El fa sostenido', sig: 'c4', pasos: [
      {
        t: 'Preguntar en el cementerio por la tumba de más', dia: 1, esp: 'Dormir. El cementerio no se va a ir a ninguna parte.', h: [7, 19], en: { npc: 'odile' }, pres: 1, sitio: { odile: [-12.4, 62.6, 2.3] }, pose: { odile: 'cava' }, run: async (g) => {
          const met = g.S.rel.odile?.met; await g.di('odile', (met ? '' : `
            ~ Estaba dentro de un agujero, de negro, con la pala al hombro. Tenía tierra en la mejilla y los labios pintados de un color que no viene en las cajas normales.
            ^aNo te asomes tanto. Me haces sombra y me da por pensar que eres un cliente.
            - Leo Marsh.
            ^nOdile Crane. Entierro por la mañana y toco el órgano por la tarde. Es el mismo oficio: hay que dejar las cosas en su sitio y que no suenen de más.
            `) + `
            - Me han dicho que aquí hay una tumba de más.
            ^s¿Quién lo ha contado?
            - Un hombre de seguros.
            ^r¡Alguien ha contado mis muertos! ^lNadie cuenta nunca mis muertos.
            ~ Salió del agujero de un salto. Se limpió la mano en el vestido antes de dármela y así me la manchó del todo.
            ^nTengo cuarenta y una tumbas y cuarenta nombres. Llegué en el ochenta y uno y ya estaba así. En el libro no pone nada. En la tierra, sí: la tierra es del setenta y cuatro. ^pLa tierra no sabe mentir. Le falta imaginación.
            - ¿Y las flores?
            ^aLas trae alguien. Cada semana. No lo he visto nunca, y eso que yo aquí veo a gente que ni siquiera está. Están atadas con un nudo muy raro.
            * pista tumba41
            ^nTe cambio una cosa por otra. Necesito una fosa para el jueves.
            - ¿Quién se ha muerto?
            ^pTodavía nadie. Por eso es para el jueves.
          `); if (!met) g.presenta('odile'); g.S.rel.odile.hoy = g.S.day;
        },
      },
      {
        t: 'Cavar la fosa del jueves', d: 'En el cementerio, la que está a medias', en: { it: 'fosa' }, h: DIA, esp: 'No se cava de noche. Odile dice que es de mala educación.', sitio: { odile: [-12.4, 62.6, 2.3] }, run: async (g) => {
          if (g.player.st < 16) { await g.di('~', '~ Cogí la pala. La pala me cogió a mí. No iba a poder: antes tenía que comer algo o dormir.'); return false; }
          g.ui.cierra(); g.S.tools.includes('pala') || (g.pala0 = 1); for (let i = 0; i < 3; i++) { g.hace('cava', 2); g.sfx('pala'); await g.cine.pausa(1); g.sfx('pala'); await g.cine.pausa(1); } g.gasta(16, 'manos'); g.sube('manos', 12);
          await g.di('odile', `
            ^aMira qué esquinas. ^rA la gente le salen redondas. Tú tienes esquinas.
            - Escribo manuales.
            ^nSe nota. Hay gente que se tumbaría ahí sólo por lo recto que está.
            ~ Se sentó en el borde con las piernas colgando y me hizo sitio. Compartimos una manzana. Fue, creo, la merienda más tranquila de mi vida.
            * st 8
            ^nQuédate la pala. Devuélvemela limpia o no me la devuelvas. ^pEn esta isla hay mucha tierra removida, y yo sólo respondo de la mía.
            * tool pala
            ^pOye, ¿tú entiendes de máquinas? El órgano tiene una tecla muda. El fa sostenido. Lleva así desde octubre del setenta y cuatro, está apuntado: «No toquéis el fa sostenido. A.».
            - ¿A?
            ^aYo siempre pensé que era de Alguien.
            ~ Yo no.
          `); g.dinero(5); g.trato('odile', 3);
        },
      },
      {
        t: 'Buscar la tecla muda del órgano', d: 'Santa Cecilia, ciento siete escalones hacia arriba', en: { it: 'organo' }, h: [8, 23], esp: 'La capilla está cerrada a estas horas.', sitio: { odile: 'capilla:altar' }, run: async (g) => {
          g.ui.cierra(); const ok = await g.juegos.organo(); if (!ok) return false; g.gasta(5, 'manos'); g.hace('trabaja', 2.2); await g.cine.pausa(2.2); await g.di('odile', `
            ~ Desmonté el tubo con la caja de herramientas del hotel. Pesaba más de lo que pesa el aire.
            ^s¿Qué hay?
            ~ Dentro, envuelta en un paño de cocina con las iniciales del hotel, una bobina de cinta. Siete pulgadas.
            * give bobina
            ^lDoce años tocando alrededor de esto. ^pYo creía que era un defecto. Hasta me había acostumbrado. Hay himnos que ya sólo me gustan sin esa nota.
            - Tócalo ahora.
            ~ Se sentó. Pisó el fuelle. El fa sostenido salió ronco, como alguien que lleva mucho sin hablar y no recuerda a qué volumen se hace.
            ~ Se quedó un rato en la bóveda. Los dos miramos arriba, a ver si bajaba.
          `); g.sfx('organo', 370); g.trato('odile', 2);
        },
      },
      {
        t: 'Oír la bobina en el Noroeste', en: { it: 'escucha' }, sitio: { clara: [null] }, libre: 1, run: (g) => g.cine.bobina() },
      {
        t: 'Estar despierto a las tres con el transistor', d: 'Aguantar hasta las tres, o acostarse y poner el despertador', en: { tres: 1 }, libre: 1, run: (g) => g.hora.primera() },
      {
        t: 'Encontrar la ficha original de la doctora', d: 'En la clínica, los libros del fondo. Cuando ella no esté', dia: 0, en: { it: 'estanteria' }, cond: (g) => g.vec.list.iris.esp !== 'clinica', run: (g) => g.di('~', '~ La clínica estaba abierta. En esta isla cierran las temporadas, no las puertas.\n~ Entre dos tomos de patología había una carpeta con la fecha. No estaba escondida. Estaba puesta a la altura de los ojos, como se dejan las cosas que uno espera que encuentre otro.\n* pista temperatura\n~ Las tres menos veinte. Las tres menos cinco. Alguien había tachado eso con una regla.') },
      {
        t: 'Preguntarle a Iris qué hora era de verdad', en: { npc: 'iris' }, cond: (g) => g.trama.puedeCareo('iris'), casi: 'Le toca mover a usted, señor Marsh. Y no tiene con qué.\n~ Mejor volver dentro de un rato.', run: async (g) => { const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.iris))) return false; g.S.rel.iris.hoy = g.S.day; g.trato('iris', 5); } },
      {
        t: 'Enseñarle a Clara la partida', en: { npc: 'clara' }, run: async (g) => {
          await g.di('clara', `
            - Clara. ¿Cuándo es tu cumpleaños?
            El dos de marzo. ^a¿Por qué? ¿Vas a regalarme un grifo?
            ~ Le di el papel. Lo leyó de pie. Luego se sentó. Luego volvió a leerlo, por si sentada decía otra cosa.
            ^s«Madre: Ada Marsh.»
            ~ El reloj de pie dio la media. Lo había arreglado yo. En aquel momento no me sentí orgulloso.
            ^tDieciséis años llamándola Ada. ^lNo me corrigió nunca. Una vez me dijo: «Llámame como quieras, pero no me llames tarde».
            - A mí tampoco me dijo que tuviera una hermana.
            ^p…Hermana.
            ~ Probamos la palabra. Era como un abrigo de otro: abrigaba, pero las mangas no.
            ? Me alegro de que seas tú | a
            ? No sé qué se hace con una hermana | b
            =a
            ^l…No me digas esas cosas en el turno de noche. No tengo a nadie que me sustituya.
            * rel clara 2
            =b
            ^aCreo que se le pelan las naranjas y se le discuten los mapas. No tengo experiencia.
            * rel clara 2
            ==
            ~ Aquella noche me puso una manta de más. Encima había una naranja, pelada.
            ~ En la pared fina, a las tres y siete, no sonó nada. Me quedé despierto escuchando cómo no sonaba.
          `); g.S.rel.clara.hoy = g.S.day; g.S.flags.hermana = 1;
        },
      },
    ],
  },
  // ================= CUATRO =================
  {
    id: 'c4', main: 1, cap: 4, k: 'Capítulo cuatro', n: 'La caja B', sig: 'c5', pasos: [
      {
        t: 'Preguntar cómo se llega a Radio Merrow', dia: 1, esp: 'Dormir. La emisora lleva doce años esperando.', en: { npc: 'sunny' }, pres: 1, d: 'Alguien que tenga con qué cortar una verja. Hay un taller junto a la lonja', run: async (g) => {
          const met = g.S.rel.sunny?.met; await g.di('sunny', (met ? '' : `
            ~ Debajo de una lancha asomaban unas botas y una conversación. La conversación era con el motor.
            …y no me mires así, que la junta te la cambié yo con estas manos. ^s¡Ay! ¿Hay alguien? ¡Dame la del doce! ¡La del doce! ¡Esa no, esa es la del diez, se le nota en la cara!
            ~ Le di la del doce. Salió rodando, con un pañuelo amarillo y grasa hasta en las pestañas.
            ^rSunny Baptiste. Motores, cascos y lo que flote. Perdona, estábamos discutiendo. Ella y yo. La lancha. Se llama Perdón, venía ya con el nombre, imagínate el dueño anterior.
            - Leo.
            ^a¡Ya sé quién eres! El de los manuales. ^rTengo uno tuyo. El de la batidora. Página once: «Si el aparato persiste». ¡Si el aparato persiste, dice! Me lo leo cuando estoy triste.
            `) + `
            - Quiero subir a Radio Merrow.
            ^s¿A la emisora? Uy. ^pLa carretera del norte está cortada. Hay un derrumbe, que con una pala se pasa. Y luego está la verja, que con una pala no.
            - ¿Y con qué?
            ^aCon la Señorita. ^rLa cizalla. Se llama así porque es fina y no perdona. ^nTe la presto. Pero la Perdón lleva doce… bueno, cuatro días sin arrancar y me falta una bujía. Benny tiene. Yo a Benny le debo dinero y paso por delante agachada.
            Tráemela y la Señorita es tuya hasta que se te olvide devolverla.
          `); if (!met) g.presenta('sunny'); g.S.rel.sunny.hoy = g.S.day;
        },
      },
      {
        t: 'Llevarle una bujía a Sunny', en: { npc: 'sunny' }, cond: (g) => g.S.inv.bujia, casi: '¿La bujía? ^a¿No? ^n…No pasa nada. Le digo que estás de camino. Se lo digo a ella, que es la que se pone nerviosa.', d: (g) => (g.S.inv.bujia ? 'La llevo en el bolsillo' : 'Se compra en Benny’s'), run: async (g) => {
          g.take('bujia'); await g.di('sunny', `
            ^r¡Mírala qué limpia! ^nVen. Sujeta aquí. No, con cariño. Eso.
            ~ La sujeté con cariño. Me explicó el motor entero sin preguntarme si quería. A los diez minutos quería.
            ^aCuando te diga, tiras. No mires la cuerda, mírame a mí.
            ~ La miré a ella. Tiré.
          `); g.ui.cierra(); g.hace('trabaja', 1.8); g.gasta(8, 'manos'); g.sube('manos', 10); g.sfx('motor'); await g.cine.pausa(1.9); await g.di('sunny', `
            ^l¡Tose! ¿La oyes? ¡Está tosiendo! ^r¡Eso es que quiere vivir!
            ~ Se puso a saltar en una lancha. No es un sitio pensado para eso. Tuve que sujetar la lancha, y luego a ella.
            ^v…Gracias. Ya puedes soltar. ^aLa cuerda, digo.
            * tool cizalla
            ^pOye. ^n¿Tú a la emisora vas solo? Hay quien dice que de noche se oye una sintonía. Yo no lo digo. Yo lo oigo y no lo digo.
          `); g.trato('sunny', 4);
        },
      },
      { t: 'Abrir la verja de Radio Merrow', d: 'Al norte, pasado el estanque. Antes hay un derrumbe', en: { ev: 'abre', k: 'valla' }, a: (g) => { const b = g.G.world.barreras; return g.S.flags.b_derrumbe ? [b.valla.e.x, b.valla.e.z] : [b.derrumbe.e.x, b.derrumbe.e.z]; }, libre: 1, run: (g) => g.piensa('~ El candado cayó en la hierba sin hacer ruido. Me decepcionó un poco. Uno espera que doce años suenen.') },
      { t: 'Entrar en la emisora', en: { sala: 'radio' }, libre: 1, run: (g) => g.piensa('~ Encendí la linterna. Había una taza en la mesa, una rebeca en el respaldo y una silla retirada, como si alguien hubiera ido un momento a la puerta.\n~ El reloj de la pared marcaba las tres y siete. Marcaba, digo. No es lo mismo que estar parado.') },
      {
        t: 'Registrar la emisora', n: 3, en: { it: ['relojradio', 'cintas', 'micro'] }, run: async (g, k) => {
          if (k === 'relojradio') { await g.di('~', '~ Lo descolgué. El cristal estaba entero. En el informe decía «roto en el forcejeo».\n~ Por detrás, alguien había metido una horquilla del pelo entre dos ruedas dentadas. Con cuidado, para no hacerle daño.\n* pista reloj\n~ No se paró a las tres y siete. Lo pararon. Alguien movió las agujas hasta ahí y las dejó clavadas, como quien pone una nota en la nevera.\n~ Tres y siete. Tres, cero, siete.\n~ Al lado del clavo colgaba una carta náutica, con su rosa y sus grados. La misma rosa que hay detrás del mostrador de Clara.\n~ Trescientos siete. Puse el dedo en el centro y seguí la raya. Noroeste.\n~ En tierra es una hora. En el mar es un rumbo. Mi madre me había dejado dicho a qué puerta llamar, en el único idioma que aquí entiende todo el mundo menos la policía.\n~ Tuve que sentarme.\n* hilo hora'); }
          if (k === 'cintas') await g.di('~', '~ Trescientas cintas por orden alfabético. La mano que las ordenó no tenía prisa. Entre la A y la C había un hueco del tamaño de una caja de zapatos.\n~ El hueco estaba limpio. El resto de la estantería tenía un dedo de polvo.\n* pista cajaB\n~ Doce años allí, y se la habían llevado este mes. Es decir: después de que yo comprara el billete.');
          if (k === 'micro') await g.di('~', '~ Me senté donde se sentaba ella. El micrófono quedaba a la altura exacta de la boca. Lo habían puesto para alguien de mi estatura, o ella y yo éramos iguales sentados.\n~ Dije: «Hola». No estaba encendido. Pero la aguja se movió. Poco. Lo que se mueve una persona cuando la llamas y está dormida.');
        },
      },
      {
        t: 'Salir de la emisora', en: { ev: 'calle', k: 'radio' }, d: 'Se ha encendido una luz ahí fuera', libre: 1, a: (g) => [57.6, -79.3], run: (g) => g.cine.veraRadio() },
      {
        t: 'Hablar con Victor en su despacho', en: { npc: 'lasalle' }, h: [14.6, 18], esp: 'Por la tarde Victor baja al despacho y a veces se acuerda de para qué. De tres a seis.', sitio: { lasalle: 'despacho:mesa' }, d: 'La puerta al fondo del vestíbulo. De tres a seis de la tarde', cond: (g) => g.trama.puedeCareo('victor'), casi: '¿Nos conocemos? ^pTiene usted cara de haber estado aquí hace un rato.\n~ Estaba en otro año. Convenía esperar a que volviera.', run: async (g) => {
          const { CAREOS } = await import('./careos.js'); if (!(await g.trama.careo(CAREOS.victor))) return false; g.trato('lasalle', 5); g.S.flags.fin4 = 1;
        },
      },
    ],
  },
];
