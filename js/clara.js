// Clara y Leo, antes de saberlo, mientras creen que son hermanos y después. Cada rato es uno y no se repite.
import * as audio from './audio.js';
import { aqui } from './sitios.js';
import { plano, hora } from './citas.js';
import { frio } from './roces.js';

const H = (g, k) => g.int.S.hotel && ((s, p) => ({ x: p.x - s.cx, z: p.z - s.cz, yaw: p.yaw, sit: p.sit }))(g.int.S.hotel, g.int.punto('hotel', k));
const mesa = (g) => { const a = H(g, 'mesa1'), b = H(g, 'mesa1b'); return { sala: 'hotel', leo: { ...a, pose: { look: [0, 0.06] } }, con: { clara: { ...b, look: [0, 0.06] } }, cam: [[(a.x + b.x) / 2 + 0.35, 1.3, a.z + 1.75], [(a.x + b.x) / 2, 1, a.z], 0.012], mus: 'day', fin: { sala: 'hotel', x: a.x - 0.5, z: a.z + 1 } }; };
const ya = (g, k) => !!g.S.flags['cl_' + k];
export const separados = (g) => !!g.S.flags.hermana && !g.S.flags.libre; // creen que son hermanos: ahí no hay romance que valga
const aprieta = (g) => (g.S.q.c3?.p ?? 0) >= 7; // Leo ya lleva la partida en el bolsillo: lo que falte, antes

export const RATOS = [
  { id: 'peines', c: 1, h: [18.4, 24], pista: 'Clara cena sola en el vestíbulo, después de las seis y media', si: (g) => !g.S.flags.hermana && g.S.day > 1, f: (g) => g.cine.cita(mesa(g), () => g.di('clara', `
    ~ Clara cenaba de pie, con el plato encima del libro de registro. Le aparté una silla.
    ^s¿Es para mí?
    - Hay dos.
    ~ Se sentó en el borde, como en la sala de espera del dentista. Pasó un huésped con una maleta pequeñísima y ella se inclinó hacia mí.
    ^cEl de la 112. ^p¿A qué crees que se dedica?
    ? Vende peines | a
    ? Viene a ver a alguien que no sabe que viene | b
    =a
    ^r¡Peines! ^gEn esa maleta caben doscientos.
    - Ciento noventa. Y un cepillo de dientes.
    =b
    ^lAy, no. ^iY yo le he dado la que da a la lavandería.
    - Cámbiasela.
    ^nMañana. ^gQue hoy se lo piense.
    ==
    ~ Les fuimos buscando una vida a todos. La señora de la 108 había dejado morir un canario. Los de la 203 estaban casados, pero no entre ellos.
    ^nLlevo desde los veinte años jugando sola a esto. ^aContigo me salen peores personas.
    - ¿Y el de la 306?
    ~ Me miró los puños de la camisa, los zapatos y la mancha de tinta. Se tomó su tiempo.
    ^nEscribe cartas y no las manda. ^pLe duele la espalda. ^cY se va a quedar más de lo que había dicho.
    - ¿Cuánto más?
    ^vEso no lo pone en el libro.
    ~ Se le había enfriado la cena. Se la terminó igual, sentada.
    * rel clara 2`)) },
  { id: 'cabina', c: 2, h: [8, 21], pista: 'Clara anda buscando a alguien que le coja el teléfono del hotel', si: (g) => !g.S.flags.hermana && ya(g, 'peines'), f: async (g) => {
    await g.conversa(() => g.di('clara', `
      ^nTengo que salir un momento a la plaza. ^pSi suena el teléfono, ¿lo coges tú?
      - ¿Y qué digo?
      ^aDi «Hotel Lasalle». ^iY luego escucha, que es lo difícil.`), 'clara'); const r = H(g, 'recepcion');
    await g.cine.cita({ sala: 'hotel', leo: { ...r, pose: { look: [0.2, 0.05] } }, con: { clara: { x: 30, z: 30 } }, cam: [[r.x + 1.5, 1.65, r.z + 2.9], [r.x, 1.3, r.z], 0.014], mus: 'day', fin: { sala: 'hotel', x: -1.6, z: 0.4 } }, async () => { delete g.cine.A.clara; audio.sfx('tel', 0.55); await g.cine.pausa(1.6); await g.di('clara', `
      ~ A los dos minutos sonó. Lo encontré debajo de un horario de barcos.
      - Hotel Lasalle.
      ^nHola. ^iQuería una habitación.
      ~ Era ella. La veía por la ventana, en la cabina de la plaza, tapando el auricular con la mano para que no la oyera el cartero.
      - ¿Para cuántas noches?
      ^pNo sé. ¿Qué se suele decir? ^iEs que no he dormido nunca en un hotel.
      - Usted lleva uno.
      ^tPor eso. ^n¿Tienen ventanas?
      ? Todas dan al mar | a
      ? Hay una con gotera y buena conversación | b
      =a
      ^gEso es mentira. ^aPero lo ha dicho usted muy bien.
      =b
      ^r¿Y la conversación se paga aparte?
      - Hasta las diez va incluida.
      ==
      ^p¿Y si luego no me quiero ir?
      ~ Miré el casillero. De cuarenta ganchos colgaban treinta y siete llaves.
      - Se lo apuntamos en la libreta.
      ~ Oí caer la moneda. Nos quedaba poco y ninguno de los dos decía nada. Al otro lado de la plaza, Clara apoyó la frente en el cristal.
      ^vQué raro. ^lNunca me había contestado nadie ahí.
      ~ Se cortó. Volvió con las orejas rojas de frío y quiso pagarme la llamada.
      * rel clara 2`); }); } },
  { id: 'luces', c: 2, h: [21.4, 25], pista: 'Clara apaga el hotel a partir de las nueve y media', si: (g) => !g.S.flags.hermana && ya(g, 'cabina'), f: async (g) => {
    const v = await g.conversa(() => g.di('clara', `
      ^nVoy a apagar. ^pSon diecisiete luces. ¿Me acompañas?
      ? Yo llevo la cuenta | voy
      ? Otra noche | otra`), 'clara'); if (v !== 'voy') return false; const c = H(g, 'centro');
    await g.cine.cita({ sala: 'hotel', leo: { x: c.x - 0.33, z: c.z, yaw: Math.PI / 2, pose: { look: [0, 0.08] } }, con: { clara: { x: c.x + 0.33, z: c.z, yaw: -Math.PI / 2, look: [0, -0.05] } }, cam: [[c.x - 1.9, 1.7, c.z + 2.7], [c.x, 1.25, c.z], 0.014], mus: 'day', fin: { sala: 'hotel', x: c.x, z: c.z + 0.6 } }, async () => { const puede = g.S.rel.clara.e >= 2; const q = await g.di('clara', `
      ~ Siempre iba en el mismo orden. El comedor, el pasillo, la lámpara grande. Yo decía el número y ella bajaba el interruptor.
      - Dieciséis.
      ^cLa última la dejo un ratito. ^iDespués ya no soy la directora.
      - ¿Y quién eres?
      ~ Lo pensó con el dedo puesto en la llave.
      ^gUna que no sabe dónde ha dejado los zapatos.
      ~ Los llevaba en la mano. Apagó.
      ~ Yo sólo me sabía el vestíbulo con luz. Di dos pasos y me encontré con su hombro.
      ^c¿Leo?
      - Estoy aquí.
      ^lYa. ^cPor eso lo digo.${puede ? `
      ? Besarla | si
      ? Buscar la barandilla | no` : `
      ~ Busqué la barandilla. Ella encontró mi manga.
      ^cCuidado con el tercer escalón.
      ~ No me soltó hasta el quinto.
      * rel clara 2`}`); if (!puede) return; if (q === 'si') { g.S.flags.cl_beso = g.S.day; await g.di('clara', `
      ~ No supe quién de los dos se había movido. Me di en la ceja con la montura de sus gafas. Se las quitó y volvimos a empezar.
      ~ El reloj de pie dio un cuarto. No dijo cuál.
      ^yOcho años apagando esta luz. ^hY hoy se me ha hecho corto.
      ~ Subí a tientas. Tropecé en el tercer escalón y la oí reírse abajo, tapándose la boca.
      * rel clara 4`); } else await g.di('clara', `
      ~ Encontré la barandilla. Ella encontró mi manga.
      ^cCuidado con el tercer escalón.
      ~ No me soltó hasta el quinto.
      * rel clara 2`); }); } },
  // ---- creen que son hermanos ----
  { id: 'biombo', c: 3, h: [11, 24], pista: 'Clara lleva todo el día encontrando cosas que hacer lejos de mí', si: (g) => separados(g), f: (g) => g.cine.cita({ ...mesa(g), mus: 'tristeza' }, () => g.di('clara', `
    ~ Me había puesto un solo cubierto, en la mesa más alejada del mostrador.
    - ¿Estoy castigado?
    ^nNo. ^iEs que si te pongo cerca me siento contigo.
    ~ Se sentó. Pasó un señor con una jaula vacía. Ninguno de los dos dijo a qué se dedicaba.
    ^c¿Y el de la 306?
    - Ya lo sabes.
    ^nNo. Cuéntame tú.
    - De pequeño pedía una hermana. Todos los años, por Navidad.
    ^p¿Y?
    - Se la han traído con veintiocho años. ^tY no sabe dónde mirarla.
    ~ Clara puso la libreta de pie entre los dos platos, como un biombo.
    ^kPues no la mires. ^tCome.
    ? Comer detrás de la libreta | a
    ? Bajar la libreta | b
    =a
    ~ Comimos así. Yo le veía los dedos y ella me veía el flequillo. Al rato me pasó el pan por encima, sin asomarse.
    =b
    ~ La bajé con un dedo. Tenía los ojos rojos y una miga en la barbilla.
    ^bNo me ayudas nada, Leo.
    ~ La volví a poner de pie.
    ==
    * rel clara 1`)) },
  { id: 'espejo', c: 4, h: [8, 24], pista: 'Clara me ha pedido que me acerque al espejo de recepción', si: (g) => separados(g) && ya(g, 'biombo'), f: (g) => { const r = H(g, 'centro'); return g.cine.cita({ sala: 'hotel', leo: { x: r.x - 0.3, z: r.z, yaw: 0, pose: { look: [0.25, 0.05] } }, con: { clara: { x: r.x + 0.3, z: r.z, yaw: 0, look: [-0.25, 0.05] } }, cam: [[r.x + 0.5, 1.6, r.z + 2.6], [r.x, 1.35, r.z], 0.01], mus: 'tristeza', fin: { sala: 'hotel', x: r.x, z: r.z + 0.6 } }, () => g.di('clara', `
    ~ Había descolgado el espejo de la percha. Lo apoyó en el mostrador y me puso a su lado.
    ^nNo te muevas. ^pLlevo tres días buscándonos algo igual.
    ~ Fuimos por partes. Las orejas. Las cejas. A mí se me dobla el pulgar hacia fuera y a ella no.
    ^p¿Ada tenía pecas?
    - En los hombros.
    ^iYo ni una.
    - Yo tampoco.
    ~ Se le había empañado su mitad. La limpió con la manga.
    ^tToda la vida queriendo que Ada fuera mi madre. ^kMe lo dan escrito y con sello, y lo primero que hago es buscarle la falta. ^b¿Eso en qué me convierte?
    ? Yo también se la estoy buscando | a
    ? Doblas las sábanas como ella | b
    =a
    ~ No contestó. Apoyó la cabeza en el cristal. En el espejo quedaba a la altura de mi hombro.
    =b
    ^lEso no se hereda. ^kEso me lo enseñó.
    ~ Lo dijo despacio. Se quedó mirando el espejo como si se hubiera movido algo dentro.
    ==
    * rel clara 1`)); } },
  // ---- después ----
  { id: 'limpio', c: 5, h: [8, 24], pista: 'Clara tiene abierta la libreta por la página del muelle', si: (g) => !!g.S.flags.libre && !!g.S.flags.cl_lista, f: (g) => g.cine.cita(mesa(g), () => g.di('clara', `
    ~ Clara tenía la libreta abierta por la página del muelle. Había tachado el título. Ahora había tachado también lo tachado.
    ^iNo se lee nada. ^p¿La pasamos a limpio?
    - Uno. ${UNO[g.S.flags.cl_lista] || UNO.cine}.
    ^nDos. ^gLos zapatos.
    - ¿Y el tres?
    ^cEl tres ya lo tengo.
    ~ Lo escribió tapándolo con el brazo, como en el colegio. No me dejó verlo hasta que se secó la tinta.
    ~ «Que lo próximo que lleves en el bolsillo sea bueno.»
    - Un bocadillo.
    ^rUn bocadillo. ^yPor ejemplo.
    * rel clara 3`)) },
];
const UNO = { cine: 'Una película malísima', hotel: 'Dormir en un hotel que no sea tuyo', barco: 'Coger el barco. Ida y vuelta' };

// el que toca hoy, si toca
export const toca = (g) => { const S = g.S, c = S.rel.clara; if (!c?.met || frio(g, 'clara')) return null; const r = RATOS.find((r) => !ya(g, r.id) && g.cap() >= r.c && r.si(g)); return r && (aprieta(g) && !S.flags.hermana ? r.id !== 'luces' : S.day > (S.flags.cl_dia ?? -1)) ? r : null; };
export const ahora = (g) => { const r = toca(g), h = hora(g.S); return r && aqui(g, 'hotel') && ((aprieta(g) && !g.S.flags.hermana) || (h >= r.h[0] && h < r.h[1])) ? r : null; };
export const pista = (g) => { const r = toca(g); return r ? r.pista + '.' : separados(g) ? 'Desde lo del papel no sabemos cómo tratarnos.' : ''; };
export async function vive(g, r) { const S = g.S; if ((await r.f(g)) === false) { S.flags.cl_dia = S.day; return; } S.flags['cl_' + r.id] = S.day; S.flags.cl_dia = S.day; S.rel.clara.hoy = S.day; g.avanza(0.5); g.save?.(); }

// ---------- el muelle: la lista, el abrigo y lo que llevaba en el bolsillo ----------
export async function muelle(g) {
  const S = g.S, be = !!S.flags.cl_beso;
  await g.conversa(() => g.di('clara', `
    ~ Llevaba la partida doblada en el bolsillo de dentro. Había bajado a enseñársela.
    ^p¿Tienes ahí el abrigo? ^nAcompáñame al muelle. ^cQuiero enseñarte una cosa y aquí se entera todo el mundo.
    ~ Pensé que se la enseñaría allí.`), 'clara');
  const q = plano(g, 'clara', 'muelle'), h = hora(S); q.hora = h < 18.2 ? 18.5 : S.hour; q.con.clara.z = q.leo.z - 0.42; q.fin = { x: 20, z: 168 };
  await g.cine.cita(q, async (A) => {
    const l = await g.di('clara', `
      ~ De la libreta sacó un billete de barco. Era de 1977.
      ^nTenía diecinueve años y la maleta hecha. ^tPapá me preguntó si bajaba yo a por el pan o bajaba él.
      - ¿Y qué hiciste?
      ^iBajar a por el pan.
      ~ Tiritaba sin darse cuenta, como si el frío fuera de otra. Me desabroché, la metí dentro y abroché los botones por delante. Cabíamos los dos.
      ^sAnda. ^p¿Dónde has aprendido eso?
      ~ No lo sabía. Me había salido solo, hasta lo de empezar por abajo.
      ^cNo respires tan fuerte, que me mueves.
      - Perdona.
      ^lNo, si está bien.${be ? `
      ~ Me dio un beso en la barbilla. Era hasta donde llegaba sin desabrochar nada.` : ''}
      ~ Sacó un brazo por el cuello del abrigo, con el lápiz, y buscó una página limpia. Era la primera que le veía sin averías. Escribió «Cosas que hacer cuando se acabe esto».
      ^nDi una.
      ? Ver una película malísima | cine
      ? Dormir en un hotel que no sea tuyo | hotel
      ? Coger ese barco | barco`); S.flags.cl_lista = UNO[l] ? l : 'cine';
    await g.di('clara', `
      ${{ cine: '^gMalísima. ^nUno.', hotel: '^vUno. ^iEsto lo pongo con letra pequeña.', barco: '^lUno. ^nIda y vuelta, ¿eh?' }[S.flags.cl_lista]}
      ^nDos. Unos zapatos que no sean de trabajar. ^pTe toca.
      - Tres…
      ~ Al apoyarse para escribir crujió un papel. Lo notamos los dos.
      ^g¿Qué llevas ahí? ^r¿Un bocadillo?
      ~ Podía haber dicho que sí.
      - Clara, ¿tú naciste el dos de marzo del cincuenta y ocho?
      ^nSí. ^p¿Por qué?
      ~ La leyó a la luz del farol, todavía dentro de mi abrigo. Supe en qué línea iba porque dejó de tiritar.
      ^s«Madre, Ada Marsh.» ^pTiene que haber un error. Mi madre es la del retrato del comedor.
      - Eso creía yo.
      ^nMurió cuando yo tenía unos meses. ^tMe lo ha contado mi padre desde que era pequeña.
      ~ La leyó otra vez. Yo miraba por encima de su cabeza. Un cubo golpeaba contra el pantalán.
      ^lDieciséis años con ella, Leo. La llamaba Ada hasta cuando la llamaba a gritos por la noche. ^bPodía habérmelo dicho.
      - Claro que podía. A ti te tenía allí todos los días.
      ~ Me había salido en un tono que no venía a cuento. Lo sintió en la espalda antes que en el oído.
      ^p¿Estás enfadado conmigo?
      - Un poco. Ya sé que no tienes la culpa.
      ~ Entonces lo entendimos. No a la vez. Primero ella.
      ~ Empezó a desabrochar desde arriba. Yo, desde abajo. Nos encontramos en el botón de en medio y los dos apartamos la mano.
      ^nTú.
      - No, tú.`); g.musica = 'tristeza'; A.clara.z -= 0.75; A.clara.look = [0.1, 0.25]; await g.cine.pausa(0.5);
    await g.di('clara', `
      ~ Salió al frío y se quedó a un metro. Los dos miramos ese metro.
      ^bEntonces soy tu hermana.${be ? `
      - Clara.
      ^cLo de las luces, Leo.
      - No lo sabíamos.
      ^tNo. ^kPero yo estaba tan contenta que se lo conté a Nell. Sin decirle quién.
      ? Yo no se lo conté a nadie, y también | a
      ? Lo siento | b
      =a
      ^kNo me digas eso. ^tDímelo cuando seamos viejos.
      =b
      ^bNo lo sientas. ^kQue entonces es que fue algo malo.
      ==` : `
      ? Me alegro de que seas tú | a
      ? No sé qué se hace con una hermana | b
      =a
      ^k¿Aunque estés enfadado?
      - Sí.
      ~ Quiso sonreír. Le salió a medias.
      =b
      ^iYo con un hermano, tampoco. ^tCreía que estaba haciendo otra cosa.
      ==`}
      * rel clara 2
      ~ Buscó la página de la lista. Pensé que iba a arrancarla. Tachó el título y dejó lo demás.
      ~ Volvimos por el muelle, ella por un borde y yo por el otro. Al llegar a la plaza me di cuenta de que seguía con el abrigo abierto.
      ~ ${be ? 'A las tres y siete oí sus pasos en el pasillo. Llegaron hasta mi puerta, se pararon y dieron la vuelta.' : 'A las tres y siete seguía despierto. Esa noche no se oyó nada al otro lado de la pared.'}`);
  });
  if (S.cita?.id === 'clara') S.cita = null; if (S.citas?.clara) S.citas.clara.plan = 0; S.rel.clara.hoy = S.day; S.flags.cl_dia = S.day; S.flags.hermana = 1;
}
// en el banco del roble, cuando se enteran de que no
export const alivio = (g) => `
        ~ Se quedó tan quieta que oí caer una bellota.
        ^sRepítelo.
        - No somos hermanos.
        ^kOtra vez.
        ~ Se lo dije tres veces. A la tercera se tapó la cara con la libreta. Le temblaban los hombros y no supe si se reía.${ya(g, 'espejo') ? `
        ^gTenía razón el espejo.` : ''}${g.S.flags.cl_beso ? `
        ^nAhora no me beses, ¿eh? ^tHe perdido una madre y he encontrado otra en diez minutos. Quiero saber por cuál estoy llorando.
        - No iba a hacerlo.
        ^vYa. ^yLo digo porque yo sí.` : ''}`;
