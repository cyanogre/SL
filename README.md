# Shiokaze-jima 潮風島

Un verano en una pequeña isla japonesa: senderos, pesca, vecinos con su propia rutina y un festival que lleva doce años esperando. Juego 3D para navegador, en español, con teclado y ratón o pantalla táctil.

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
| Arrastrar ratón | Mirar | | Rueda | Zoom |

La partida se guarda sola en el navegador.

## Qué hay

- Una isla continua con 12 lugares, 9 sellos de senderismo, energía, cuestas, nado y botas que ayudan.
- 19 especies de peces según zona, hora y lluvia; tres cañas, cebo, récords y una leyenda en el estanque.
- 12 misiones, con el festival de las linternas como final. Después la isla sigue abierta.
- 10 vecinos con horarios, amistad, regalos favoritos y conversaciones propias, más seis gatos.
- Ciclo de día y noche, lluvia, onsen, tienda, cocina, omikuji y bancos donde dejar pasar la tarde.

## Aspecto

El mundo es 3D, pero se dibuja a unas 270 líneas y pasa por `js/pixel.js`: contornos de un píxel, tramado y una paleta cerrada con sombras que giran al violeta. Los catorce personajes son personas modeladas en Blender a partir de láminas de diseño (`arte/referencias/`): cuerpo, cabeza, pelo y ropa se reconstruyen de las vistas de frente, perfil y espalda, y cada modelo se superpone a su lámina para medir cuánto coincide. `js/actors.js` los anima con un esqueleto de 28 huesos, poses a doce fotogramas por segundo y hojas de gestos para ojos y boca; sus retratos salen del mismo modelo. Iconos y mapa se pasan a la misma paleta al arrancar.

## Código

`js/main.js` lleva el bucle, el jugador y las misiones; `js/data.js` contiene todos los textos y el contenido; `terrain`, `world`, `plants` y `sky` levantan la isla; `actors` y `npcs`, a sus habitantes. Gráficos, música y sonidos se generan por código.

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

La primera juega las 12 misiones hasta el festival y recupera la partida; la segunda camina desde casa hasta cada lugar. `python3 tools/fonts.py` regenera las fuentes si se añaden caracteres nuevos.

## Licencias de terceros

three.js (MIT, `vendor/LICENSE`). Manos, brazos y piernas parten de la malla base de MakeHuman (CC0). Las láminas de diseño se generaron con ChatGPT. DotGothic16 (SIL Open Font License 1.1, <https://openfontlicense.org>), incluida como subconjunto.
