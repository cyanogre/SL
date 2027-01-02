# Las tres y siete

Octubre de 1986. Una isla fuera de temporada, un hotel, una emisora que cerró hace doce años y un crimen con una hora equivocada.

Juego 3D para navegador, en español, con teclado y ratón o pantalla táctil. Leo, treinta y tres años, baja de un ferry con una carta sin remite y una sola noche pagada. Una novela negra a color, contada en primera persona, en ocho capítulos. Los romances son sólo entre personajes adultos, y lo que pasa entre ellos se cuenta y no se enseña.

## Jugar

No hay que instalar ni compilar nada; sólo hace falta servir la carpeta por HTTP (los módulos de JavaScript no cargan desde `file://`).

```bash
node tests/server.mjs 8080
```

Abre `http://localhost:8080`. También sirve cualquier alojamiento estático, como GitHub Pages.

| Tecla | Acción | | Tecla | Acción |
|---|---|---|---|---|
| WASD / flechas | Caminar | | F | Pescar |
| Mayús | Correr | | M | Mapa |
| Espacio | Saltar | | Tab / Esc | Cuaderno |
| E / Intro | Hablar y usar | | I | Bolsa |
| B | Bicicleta | | P | Modo foto |
| Rueda | Zoom | | Arrastrar ratón | Mirar |

La partida se guarda sola en el navegador.

## Qué hay

- **Un crimen de verdad.** Veinte pistas, cinco hilos que atar en el cuaderno y careos en los que se presiona a alguien, frase a frase, hasta que una no aguanta.
- **Trece vecinos con vida propia.** Cada uno tiene su rutina según la hora, el día de la semana, la lluvia y lo que haya pasado en la historia. Nadie te conoce al llegar: cada cual entra en escena a su manera y por un motivo.
- **Cuarenta y cuatro historias personales.** La confianza se gana con ratos y favores, no con un menú de regalos. Siete mujeres con las que puede haber algo más, y consecuencias si hay más de una.
- **Progresión lenta.** Al principio Leo se cansa enseguida. Piernas, manos, ojo y labia crecen con el uso, y trece herramientas van abriendo la isla: la pala, el hacha, la cizalla, la bicicleta, la barca.
- **Una casa que levantar.** La cabaña de Ada lleva doce años cerrada. Seis obras, una vitrina que se va llenando y catorce recuerdos que deja la gente.
- **Opening.** Noventa segundos de dibujos animados al compás de la canción antes de empezar; se salta y se puede volver a ver desde el menú.
- **La hora de las tres.** De noche, con la radio, se buscan los cuarenta minutos que faltan mientras hace su ronda un sereno. Cada minuto encontrado se aparece: su gente y sus cosas, a la luz de la niebla.
- **Coches y costa norte.** Los vecinos circulan por la carretera. El coche de Ada se arregla con Sunny, se conduce y gasta gasolina. Al otro lado de la isla está La Curva: fonda, surtidores y conservera, con comidas, turnos y repartos.
- **Cosas que hacer sin prisa.** Dieciséis peces, siete discos, nueve postales, seis gatos, ajedrez, piedras que rebotan, contrarreloj en bicicleta, cocina y una barca.

## Aspecto

El mundo es 3D, pero se dibuja a unas 270 líneas y pasa por `js/pixel.js`: contornos de un píxel, tramado y una paleta cerrada de otoño y neón. Los personajes son figuras de proporción humana con esqueleto, y los retratos de las conversaciones son dibujos a lápiz de color con veintisiete gestos cada uno: nueve de diario, nueve matices y nueve extremos que se guardan para momentos contados. Los momentos tiernos de cada historia tienen además su ilustración a toda pantalla.

## Código

Módulos de JavaScript sin compilación, con three.js en `vendor/`.

| Qué | Dónde |
|---|---|
| Bucle, estado y guardado | `js/main.js` |
| Movimiento, cansancio y cámara | `js/mover.js`, `js/camara.js` |
| Terreno, edificios, lugares e interiores | `js/terrain.js`, `js/world.js`, `js/arquitectura.js`, `js/lugares.js`, `js/interiores.js`, `js/casa.js` |
| Motor de la historia y su formato de guion | `js/guion.js` |
| Trama principal | `js/trama1.js`, `js/trama2.js`, `js/caso.js`, `js/careos.js`, `js/final.js` |
| Historias personales y charla | `js/vidas1.js` a `js/vidas4.js`, `js/charla.js`, `js/entradas.js` |
| Escenas filmadas | `js/cine.js` |
| Rutinas de los vecinos | `js/rutinas.js`, `js/vecinos.js` |
| Cuerpos, caras y animación | `js/actors.js`, `js/retratos.js`; qué hace cada uno con las manos cuando está de pie, `js/reposo.js` |
| Citas, gustos de cada una y topes por capítulo | `js/citas.js` |
| Baños, bañadores y ropa doblada | `js/banadores.js`; los modelos, con `tools/modelos/banador.py` |
| Lo roto que se ve roto y sus partículas | `js/averias.js` |
| Muebles con formas de verdad | `js/muebles.js` |
| Entrar y salir andando por las puertas | `js/puertas.js` |
| Encargos de la lonja, nasa, bancos e invitaciones | `js/encargos.js` |
| La cuenta del hotel, las noches a cambio de arreglos y perder la partida | `js/pension.js` |
| La vida del bar: gente, camarero, Rox de fondo, rumores y rondas | `js/bar.js` |
| Lo que le pesa a Leo de lo que averigua: a quién se lo cuenta y qué le escribe a su madre | `js/peso.js` |
| Planes con cada vecino según dónde esté | `js/planes.js` |
| Frases al mejorar, según lo que se acaba de hacer | `js/frases.js` |
| Para qué sirve cada local | `js/locales.js` |
| Pesca, minijuegos y la noche | `js/fishing.js`, `js/juegos.js`, `js/ajedrez.js`, `js/faenas.js`, `js/hora.js`, `js/minutos.js`, `js/visiones.js` (las apariciones) |
| Opening | `js/opening.js` (planos, letra, lluvia y montaje), `js/opening_gl.js` (gotas sobre el cristal, cortinas, agua y hierba), `opening/` (dibujos clave, encargados y recortados con `tools/encargo/opening.py`; el andar de Ada se monta por piezas con `tools/encargo/anda.py`, y los letreros con `tools/encargo/letras.py`) |
| Objetos que se miran de cerca | `js/lupa.js` (visor), `js/piezas.js` (qué hay y qué esconde), `js/piezas_gpt.js` (maqueta, transistor, metrónomo y reina), `js/taller.js` (materiales) |
| Tema principal | `musica/tema.mp3`: título, ferry, créditos y una vez al día al aire libre, al caer la tarde. El resto del tiempo improvisa el trío. Cuándo suena se decide en `js/main.js`; cómo, en `principal` de `js/audio.js` |
| La nana | `musica/nana.mp3` y su escena en `js/nana.js`: letra, boca y planos van con el reloj de la grabación. Salta sola al entrar de noche en el hotel después de registrar la 307 |
| La canción de Rox | `musica/cena.mp3` y `js/cena.js`: así se la conoce, cantando «Have You Eaten?» con el bar lleno. Letra, boca y planos van con el reloj de la grabación. El público vive en `js/vecinos.js` y vuelve los viernes |
| «Medianoche» | `musica/medianoche.mp3` y `js/medianoche.js` («Your Usual, Midnight»): la acompaña Leo al piano en la misión de Rox, suena en la gramola y es lo que más canta ella de fondo en el bar |
| Careos y escenas tristes | `musica/careo.mp3` suena mientras dura un careo y `musica/triste.mp3` cuando la escena pide `g.musica = 'tristeza'`. `giraPista` en `js/audio.js` |
| Las tres partidas | `js/partidas.js`: cada hueco con su llave en el navegador. Desde el cuaderno se puede copiar la que se juega a otro hueco. `js/despierta.js` evita que se apague la pantalla durante el opening |
| Opening | `musica/opening.mp3`: «Missing Hour», hasta el silencio del minuto y medio |
| La hora que falta | `musica/hora.mp3`: entre las 3:00 y las 4:00, con el final atenuado y unos segundos de niebla entre vuelta y vuelta |
| «What Time Will You Be Home» | `musica/vuelve.mp3` y `js/vuelve.js`: Rox se la canta a Leo con el bar cerrado, en «Después de cerrar». La última frase es hablada |
| «Whatever You Need, Boss» | `musica/eddie.mp3`, `js/partitura.js` (letra, bocas y compás), `js/baile.js` (los pasos) y `js/numero.js` (el teatro): el número de Eddie, en «Adonde quiera ir». Después se repite desde el taxi, de noche |
| «Nine Miles» | `musica/millas.mp3` y `js/millas.js`: el disco que el padre de Sunny grabó con sus hijas. Se oye entero, con la letra, en la historia «Baptiste e hijas», y luego en la gramola |
| El paseo de la mañana | `musica/dia.mp3` («Autumn Island Walk»): en la calle, de seis a dos, si no llueve; entre vuelta y vuelta toca el trío |
| La lluvia | `musica/lluvia.mp3`: suena cuando llueve, y entre vuelta y vuelta toca el trío. `giraPista` en `js/audio.js` |
| Efectos de sonido | `sonidos/`, grabados con ElevenLabs a través de ChatGPT; qué trozo es cada uno, en `CINTA` de `js/audio.js`. Los que no están ahí se sintetizan |
| Voces | `sonidos/voces.mp3`: saludos, risas, suspiros, toses y frases enteras del guion, una voz de ElevenLabs por persona. En `js/voces.js`: `VOCES` son los ruidos y `FRASES`, las frases (el texto tiene que ser igual, letra por letra, al del guion; cada una suena una vez por partida abierta); `DIARIO` son los saludos y muletillas, que se repiten con un descanso. Los maullidos van en `gente.gato`. El sonidito al hablar es `silaba` de `js/audio.js`; `sonidos/bar.mp3` es el murmullo del bar lleno |
| Decorado de salas y fachadas | `js/decorado/`, hecho por ChatGPT; `js/decorado.js` lo reparte. La cuarta pared y el techo sólo se dibujan cuando la cámara está dentro |
| Caras extra | Encargo en `tools/encargo/caras2.txt` y `caras3.txt`; cómo expresa cada persona cada emoción, en `actua.json`. `caras2.sh` pide las hojas y `monta_caras.py` las deja en `retratos/`. La lista de gestos está al principio de `js/retratos.js` |
| Objetos y texturas de los menús | `menus/`, con `tools/encargo/menus.py`; lo que aún no tiene dibujo usa el icono a tinta de `js/icons.js` |
| Ilustraciones | `momentos/`, con `tools/encargo/laminas.py`; en los guiones, `* lamina rox` la pone y `* lamina` la quita |
| Cuadros, fotos y texturas pintadas | `cuadros/`, montados con `tools/encargo/lamina.py` a partir de los encargos de `tools/encargo/`; carteles, escaparates y estanterías, con `hoja_decorado.py` |
| Comer y beber | `js/mesa.js` |
| Interfaz y palabras en color | `js/ui.js`, `js/claves.js`, `css/style.css` |
| Que los bocadillos no tapen nada | `js/aparta.js`, `tests/pantalla.mjs` |

En los guiones, `- ` habla Leo, `~ ` piensa, `@alguien` cambia de voz, `^x` cambia el gesto, `? Texto | valor` ofrece una opción y `* orden` mueve la escena.

### La gata y la nana

En la hora perdida, Carbonilla habla y explica dónde está Leo (`js/gata.js`). Junto a la cabaña de Ada hay una luz sin agujas; al cogerla empieza la nana (`js/arrullo.js`): `VERSOS` lleva la letra con su segundo, `CANTO` la boca sílaba a sílaba, `node tools/modelos/junta.mjs` reúne los cinco modelos del recuerdo en `gente/recuerdo.js`, `SITIOS` los muebles y la luz de cada recuerdo y `PLANOS` desde dónde se mira en cada momento. La letra entera está en `musica/letra_nana.txt`.

### Rehacer los personajes

Leo piensa por el camino adónde ir (`js/pensar.js`): una nube sobre su cabeza al empezar cada paso, otra si pasa un rato sin avanzar. Un paso con `antes` no empieza a esperar hasta que se llega al sitio y alguien, o un cartel, dice por qué hay que volver otro día. `js/caminos.js` guarda qué sitios conoce Leo (`S.sab`): quien le manda a uno nuevo le explica cómo se va, y hasta entonces no salen ni la flecha ni el alfiler del mapa.

`tools/modelos/` contiene el proceso: `noir.py <id>` construye un modelo con Blender (`bpy`), `superpone.py` lo compara con su lámina, y `exporta.mjs` y `texturas.py` lo dejan listo en `gente/`. `publico.py` pinta las texturas de partida del público del bar y `mezcla.py` hace con ellas a cada parroquiano: su cráneo, su pelo, su ropa y su talla. `moldea.py` retoca a mano la malla de Nell. `labios.py <id>` saca todas las bocas del modelo de la boca cerrada de su propia cara, para que no se mezclen estilos. `tools/lapiz.py` prepara los retratos. `tools/bocas.py <id>` monta encima la boca y los párpados que ChatGPT dibujó en una segunda hoja (`<id>-habla.webp`): localiza la boca y los ojos de cada gesto, y donde no acierta manda `tools/bocas.json`.

## Pruebas

Con Playwright disponible. Cada una se reparte sola en varios procesos.

| Prueba | Qué comprueba |
|---|---|
| `node tests/misiones.mjs` | Juega la historia entera y todas las historias personales hasta el final |
| `node tests/andares.mjs` | Ningún vecino anda a través de coches, bancos, farolas ni agua, en toda la semana y con los dos climas |
| `node tests/tablon.mjs` | El tablón de Benny: los hilos se atan sólo con lo que ya se sabe, y sirven de algo |
| `node tests/arrullo.mjs` | La nana de Ada segundo a segundo: nadie se cruza con los muebles equivocados, se puede saltar y todo vuelve a su sitio; la gata habla y la luz se queda para volver a oírla |
| `node tests/numero.mjs` | La carrera del número de Eddie no atraviesa nada, la cámara no se mete en el suelo y al saltarlo todo vuelve a su sitio; Leo despierta en la clínica y allí no se queda nada |
| `node tests/mesas.mjs` | Juega con los controles de verdad los minijuegos de manos: barra, cerradura, piedra, piano y órgano |
| `node tests/caminos.mjs` | Va corriendo desde la plaza hasta cada lugar sin atascarse |
| `node tests/cosas.mjs` | Usa todo lo que se puede usar, diciendo que sí y que no |
| `node tests/rutinas.mjs` | Que nadie ocupe el sitio de otro, una semana entera |
| `node tests/solapes.mjs` | Que nada se pise en las conversaciones, en cinco pantallas |
| `node tests/caras.mjs` | Que no haya dos superficies peleándose por el mismo sitio |
| `node tests/cimientos.mjs` | Que ningún edificio flote ni asome por debajo |
| `node tests/objetos.mjs` | Abre cada objeto de cerca, pulsa todos sus sitios y arrastra sus piezas (puertas, tapas, manivelas), con ratón y con el dedo |
| `node tests/textos.mjs` | Que ningún texto salga en blanco: todas las puertas a todas las horas y todo lo que se mira |
| `node tests/clinica.mjs` | La clínica se cierra cuando sale la doctora, y nadie duerme en el trabajo |
| `node tests/huecos.mjs` | Que las tres partidas no se mezclen y que la pantalla no se apague con el opening |
| `node tests/encargos.mjs` | Que el pescado, el dinero, los bancos y cada local sirvan para algo, y que las dos canciones no suenen seguidas |
| `node tests/vida.mjs` | El tiempo que cuesta cada cosa, la cuenta del hotel hasta perder, la ronda, las frases y lo que pesa |
| `node tests/puertas.mjs` | Que pegado a una puerta se siga pudiendo entrar o salir |
| `node tests/presencia.mjs` | Que nadie aparezca ni desaparezca a la vista, y que se baje a la piscina y se salga |
| `node tests/citas.mjs` | Todas las citas, el plantón, el bañador, los topes por capítulo y lo roto |
| `node tests/retratos.mjs` | Que cada gesto y cada ilustración existan y que nadie se ruborice con un susto |
| `node tests/apoyos.mjs` | Que nada flote ni se hunda: cada objeto del exterior apoya en el suelo, en el agua o en otra cosa |
| `node tests/atasco.mjs` | Que el tráfico salga solo de un atasco, con Leo en medio y su coche mal aparcado |
| `node tests/coches.mjs` | El tráfico, arreglar y conducir el coche de Ada, los surtidores, la fonda, la conservera y los repartos |
| `node tests/visiones.mjs` | Las cuarenta apariciones de la hora perdida: se forman, se cuentan y no dejan rastro |
| `node tests/opening.mjs` | Cada plano del opening, que vaya al compás de la canción, que se salte y que lleve a la partida |
| `node tests/controles.mjs` | Izquierda y derecha, cámara, asientos y obstáculos |
| `node tests/roces.mjs` | Que cada mujer empiece fría, tenga su roce y haya que arreglarlo antes de quererse |
| `node tests/gestos.mjs` | Las escenas grandes con el teclado: los gestos que hace el jugador, los silencios y la hoja de la noche |
| `node tests/grabacion.mjs [carpeta]` | Graba lo que suena hablando junto al mar, canal por canal, y busca chasquidos, saturación y tirones del tema |

## Licencias de terceros

three.js (MIT, `vendor/LICENSE`). Manos, brazos y piernas parten de la malla base de MakeHuman (CC0). El mechero, el reloj de pared y los marcos de `objetos/` son de Poly Haven (CC0), reducidos con `tools/objetos.mjs`; el resto de objetos que se miran de cerca están hechos a mano en `js/piezas.js` y `js/relojpie.js` (cómo se mueven sus piezas, en `js/maniobras.js` y `js/tirar.js`), menos los cuatro de `js/piezas_gpt.js` y el decorado de `js/decorado/`, que modeló ChatGPT. Los efectos y las voces de `sonidos/` se generaron con ElevenLabs, menos la lluvia, que son tres grabaciones CC0 de OpenGameArt: `lluvia.mp3` (AMB Rain Loop 1), `canalon.mp3` (Rain in the Gutter Loop) y `cristal.mp3` (Rain on Window Loop). Los cuatro caracteres japoneses del rótulo del opening son trazos de Noto Serif JP (SIL OFL 1.1). Los dibujos del opening se ampliaron con el modelo realesr-animevideov3 de Real-ESRGAN (BSD-3), que no va incluido. Las láminas de diseño, los dibujos del opening, los retratos, los cuadros y las texturas de papel, madera y alfombra se generaron con ChatGPT para este juego. Tipografías de Google Fonts: Special Elite y Permanent Marker (Apache 2.0); Courier Prime, Caveat, Playfair Display y Yellowtail (SIL Open Font License 1.1). `python3 tools/fonts.py` regenera las del texto si hacen falta caracteres nuevos.
