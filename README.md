# Shiokaze-jima 潮風島

A la isla le falta una hora. Todas las noches, de las tres a las cuatro. Los vecinos lo saben y, cuando se les pregunta, se ponen a barrer.

Juego 3D para navegador, en español, con teclado y ratón o pantalla táctil. Una historia adulta en ocho capítulos, contada en primera persona, con senderos, pesca, un bar de jazz y una radio que encuentra minutos perdidos. Trata el duelo, la separación, el deseo y las infidelidades sin escenas explícitas.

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
| Espacio | Saltar | | Tab | Menú |
| E | Hablar y usar | | P | Modo foto |
| B | Bicicleta | | Arrastrar ratón | Mirar |
| Rueda | Zoom | | Flechas | Tocar en el bar |

La partida se guarda sola en el navegador.

## Qué hay

- Una historia en ocho capítulos con cuaderno, decisiones y dos finales, y trece encargos de los vecinos.
- Amores entre adultos que se cruzan, se comparten o se rompen según lo que se elija, siempre sugeridos y nunca mostrados.
- Escenas que se juegan, no sólo se leen: contar hasta sesenta con todo el pueblo, subir los ciento siete escalones, tocar el fa que falta, decidir cuándo colgar.
- La hora que falta: cada noche se puede salir de tres a cuatro con la radio, seguir la señal hasta los minutos perdidos (hay sesenta, cada uno con su frase) y esquivar al sereno. Los minutos guardados mueven el reloj y desbloquean ocho mejoras.
- Minijuegos: tocar con Tadashi en el bar Cara B, contrarreloj en bicicleta, piedras que rebotan, café de filtro y pesca.
- Una isla compacta con veintiséis cosas que mirar, ocho discos, nueve sellos, diecinueve especies de peces y una barca para ir de un embarcadero a otro.
- Diez vecinos y tres visitas con horarios, amistad, regalos favoritos y conversaciones que cambian con cada capítulo, más seis gatos.
- Ciclo de día y noche, lluvia, onsen, tienda, cocina, omikuji y bancos donde dejar pasar la tarde.

## Aspecto

El mundo es 3D, pero se dibuja a unas 270 líneas y pasa por `js/pixel.js`: contornos de un píxel, tramado y una paleta cerrada con sombras que giran al violeta. Los personajes son personas modeladas en Blender a partir de láminas de diseño (`arte/referencias/`): cuerpo, cabeza, pelo y ropa se reconstruyen de las vistas de frente, perfil y espalda, y cada modelo se superpone a su lámina para medir cuánto coincide. `js/actors.js` los anima con un esqueleto de 28 huesos, poses a doce fotogramas por segundo y hojas de gestos para ojos y boca; los retratos de los diálogos son láminas de ChatGPT con nueve gestos por persona, reducidas a píxeles con `tools/retratos.py`. Iconos y mapa se pasan a la misma paleta al arrancar.

## Código

`js/main.js` lleva el bucle, el jugador y las misiones; `js/historia.js`, `js/amor.js` y `js/momentos.js` contienen los textos, y `js/data.js`, objetos, peces y vecinos; `js/escenas.js` pone en pie las escenas grandes y `js/retratos.js`, las caras de los diálogos; `js/hora.js` es la hora que falta y `js/juegos.js`, los minijuegos; `terrain`, `world`, `lugares`, `plants` y `sky` levantan la isla; `actors` y `npcs`, a sus habitantes. Gráficos, música y sonidos se generan por código.

### Rehacer los personajes

`tools/modelos/` contiene el proceso: `gente.py <id>` construye un modelo con Blender (`bpy`), `superpone.py` lo compara con su lámina, y `exporta.mjs` y `texturas.py` escriben en `gente/` lo que carga el juego. Hacen falta los datos CC0 de MakeHuman/MPFB (variable `MPFB`) y `meshoptimizer`.

## Pruebas

Con Playwright disponible:

```bash
node tests/misiones.mjs
```

```bash
node tests/caminos.mjs
```

```bash
node tests/solapes.mjs
```

La primera juega los ocho capítulos con los dos finales y todos los encargos, y recupera la partida; la segunda camina desde casa hasta cada lugar; la tercera mide que en los diálogos nada se pise, en cinco tamaños de pantalla. `python3 tools/fonts.py` regenera las fuentes si se añaden caracteres nuevos.

## Licencias de terceros

three.js (MIT, `vendor/LICENSE`). Manos, brazos y piernas parten de la malla base de MakeHuman (CC0). Las láminas de diseño y los retratos se generaron con ChatGPT. DotGothic16 (SIL Open Font License 1.1, <https://openfontlicense.org>), incluida como subconjunto.
