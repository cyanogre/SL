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

El mundo es 3D, pero se dibuja a unas 270 líneas y pasa por `js/pixel.js`: contornos de un píxel, tramado y una paleta cerrada con sombras que giran al violeta. Los habitantes son animales antropomórficos construidos y animados por código en `js/actors.js`, con poses a doce fotogramas por segundo; sus retratos salen del mismo modelo. Iconos y mapa se pasan a la misma paleta al arrancar.

## Código

`js/main.js` lleva el bucle, el jugador y las misiones; `js/data.js` contiene todos los textos y el contenido; `terrain`, `world`, `plants` y `sky` levantan la isla; `actors` y `npcs`, a sus habitantes. Gráficos, música y sonidos se generan por código.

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

three.js (MIT, `vendor/LICENSE`). DotGothic16 (SIL Open Font License 1.1, <https://openfontlicense.org>), incluida como subconjunto.
