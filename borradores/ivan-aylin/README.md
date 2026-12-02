# Invitación "Cielito suave" — bautizo y presentación

> **Publicada** en `public/eventos/ivan-aylin/` (id de Firebase `7ehgw`). Este README, `PROMPTS.md` y
> `herramientas/` viven en `borradores/ivan-aylin/` para que no se sirvan en línea. Las rutas de este
> documento (`index.html`, `style.css`, `resources/`…) son relativas a la carpeta publicada.

Invitación web vertical (celular primero) para el **bautizo de Iván Jesús y la presentación de Aylin
Gómez Calderón** (sábado 9 de enero de 2027). Se basa en un video de referencia del cliente
(Susideas, "Cielito Lindo se renueva"): azul cielo empolvado, crema, azul marino y dorado sepia, con
papel picado tonal, marcos festoneados (borde de encaje) y dos arcos grandes: una tarjeta de papel azul calado y un arco largo crema con abanicos dorados.

Ya trae **todas las secciones** de la versión anterior (`templates/bautizo-arcos/`) con el diseño nuevo.
Los dibujos son de este template; no se copió ningún dibujo del video.

Es independiente de `templates/bautizo-arcos/` (que se queda como template elegante) y de
`templates/bautizo-cielito-lindo/` (la primera versión Cielito Lindo, más colorida).

## Pantallas

1. **Entrada:** cielo con nubes que derivan, papel picado colgando (cada tira va inclinada, alternando el lado; las banderitas
   cuelgan derechas de su hilo) y un sobre azul con sello de cera (cruz e iniciales I · A). Las dos fotos (una por bebé) están escondidas dentro
   del sobre. Al tocar: el sello se parte, la solapa se voltea, las fotos suben desde adentro y arranca la música. Si nadie toca, a los 4 s abre solo y en silencio.
2. **Portada y festejados: cascada de dos arcos que se traslapan.** En el **celular** el arco 1 mide **75% del ancho** de la
   pantalla (pegado a la derecha) y el 2 mide **90%** (pegado a la izquierda); los dos se ven completos. En **escritorio** miden 125% de la columna y
   los corta el borde, como en la referencia:
   - arco 1 (tarjeta de papel azul marino calado, estirada 6.4% a lo alto en escritorio y 9.5% en el celular): la invitación dentro, en crema y dorado claro; arranca justo debajo del papel picado (la portada no lleva título visible, solo un `<h1>` oculto para lectores de pantalla);
   - arco 2, **largo** (marco crema con abanicos dorados, interior crema): Iván Jesús (bautizo) con su
     foto, la "y", Aylin (presentación) con su foto, y al final los papás y el padrino.
   El arco 2 tapa el pie del 1 y entra deslizándose al hacer scroll; ya dentro, cada bloque (Iván Jesús, la "y", Aylin,
   la familia) sube un poco al llegar a la pantalla. Su pie se difumina y se funde con la página (que pasa de cielo a crema),
   así se une con "Con el corazón agradecido".
3. **Gracias** ("Con el corazón agradecido"): la oración ("Señor, hoy venimos ante tu presencia…  Amén."), sin tarjeta y con
   los nombres Aylin e Iván Jesús en dorado.
4. **Fecha y lugares:** tarjeta marino con el sábado ("Sábado" en letra normal, no cursiva) 9 de enero de 2027, Ceremonia (12:00 h, Parroquia de
   Nuestra Señora del Rosario) y Recepción (al terminar la ceremonia religiosa, Casa de nuestros abuelitos,
   San Pedro Huixotitla), cada una con "Cómo llegar".
5. **Cuenta regresiva** (los números van sueltos sobre la página, sin tarjeta) y "Guardar en mi calendario" (modal: recordatorio 7 días antes; Android abre Google
   Calendar y el resto descarga un `.ics`).
6. **Galería** "Nuestros momentos": 8 fotos que se apilan como polaroids sobre un tramo de cielo, con "Ver otra vez".
7. **Sugerencia de regalos:** una sola tarjeta con las tallas y medidas de cada bebé, separadas por un florón (Iván Jesús: ropa 18 meses, zapatos 11; Aylin:
   ropa 4 años, zapatos 15). No es mesa de regalos.
8. **Confirmación** ("¿Nos acompañas?", sin ícono ni frase de apoyo) en 3 pasos (¿asiste?, nombre y personas, resumen), con "Ya confirmaste" y "Editar
   confirmación" al volver. Sin Firebase solo se guarda en el navegador de quien confirma.
9. **Despedida** "¡Los esperamos! Familia Gómez Calderón" y el enlace "Contáctame" (modal con WhatsApp).

Además: botón de música (esquina), botón flotante "Confirmar asistencia" (aparece al pasar los arcos y se
esconde desde la confirmación hacia abajo) y el modo `?hoy` (el día del evento, o con `?hoy` en la dirección:
el botón flotante pasa a "Ver horarios y ubicaciones").

## Nuestro toque (lo que lo distingue de la referencia)

- **Doble festejo en un mismo arco:** Iván Jesús y Aylin, cada uno con su foto, y la familia, en un solo arco largo.
- **Papel picado con 6 recortes propios:** cruz, paloma con olivo, concha bautismal, estrella, flor y Biblia.
- **Sobre con las dos fotos asomando** y sello de cera partido al abrir.
- **Nubes** suaves que derivan detrás de los arcos ("cielito").
- **Nombres en dorado metálico con destello** (el efecto de la versión anterior): los nombres de Iván Jesús y Aylin en
  los arcos y en las tallas llevan un degradado dorado y un haz de luz que los cruza cada pocos segundos. Hay dos
  variantes en `style.css`: `.oro` (dorado claro, sobre el azul marino del arco 1) y `.oro-osc` (sobre crema y papel).
  El destello se pausa fuera de la pantalla (`script.js`) y con
  movimiento reducido se queda quieto.

## Imágenes y dibujos

| Qué | Origen |
|---|---|
| Arco 1 (`arco-talavera.webp`) | tarjeta de papel azul marino calado de IA (fuera en verde croma; el original llega como `.webp` de 768 x 1377). El script lleva el papel al azul rey `#1F40A3` con un brillo metalizado suave (degradado diagonal con brillo en las esquinas y sombra al centro, donde va el texto), quita el verde y recorta a 739 x 1317; es una sola imagen (el papel ya es parte de ella), sin relleno en CSS, y su texto va en crema y dorado claro |
| Arco 2 (`arco-arabesco-2.webp` y `arco-arabesco-2-largo.webp`) | PNG de IA con transparencia (marco crema con abanicos dorados, abierto por abajo). El script lo recorta y lo alarga reflejando los lados en los ejes de dos abanicos (sin costuras): 882 x 2226 para escritorio y 882 x 2559 para el celular (`<picture>`). El interior lo rellena el CSS (`--fondo`) |
| Florón separador (`floron.webp`) | el de la versión anterior (`templates/bautizo-arcos`), molde pintado de sepia |
| Papel picado (`pp-1..6.webp`), esquinas (`esquina.webp`), íconos (`ico-*.webp`, 7) | imagen de IA como molde blanco (CSS mask), pintada del color que toque |
| Sobre, sello de cera, nubes, marcos festoneados de las tarjetas, adornos de texto | código (SVG y CSS) |

Las imágenes se generan con los prompts de [`PROMPTS.md`](PROMPTS.md), se dejan en
`resources/arte/` (JPG, JPEG o PNG con el nombre del prompt) y se convierten con:

    python3 borradores/ivan-aylin/herramientas/procesar-arte.py

El script quita el verde croma de la tarjeta azul, lleva su papel al azul del cielo, recorta y alarga el marco crema,
convierte lo demás en moldes blancos con transparencia, guarda WebP (≈ 600 KB en total) y mueve los originales a
`borradores/ivan-aylin/originales/` (ignorado por git: pesan varios MB y el sitio es público). Con `--reprocesar` vuelve a leer desde ahí.
Necesita Pillow con WebP (`python3 -m pip install pillow`).

## Cómo funciona la cascada (para ajustarla)

Todo está en `style.css`, sección "Portada y festejados". Las medidas salen de las imágenes (el script las imprime al
procesarlas): entre los adornos del arco 1 queda un hueco liso de ~28% a ~72% del ancho (más angosto, 28% a 76%, donde
asoman sus margaritas) y la abertura del arco 2 va de 15.3% a 84.7% del ancho (ápice a 24.9%). Si se cambian las imágenes hay
que reajustar `--tx-*`, los anchos, el traslape y, para el arco 2, `ARABESCO2_ALARGA` en `procesar-arte.py` (filas de los ejes
de los abanicos donde se refleja el lado).

- `.cascada`: escena de `min(100%, 560px)`. **Escritorio:** cada `.arco-g` mide `125%` (arco 1 con `left: 0`, arco 2 con
  `left: -25%`). **Celular (`max-width: 600px`):** el arco 1 mide `75%` con `left: 25%` (pegado a la derecha) y el 2 mide `90%` con
  `left: 0` (pegado a la izquierda).
- Traslape: `margin-top` del arco 2 en % del ancho de la escena (`-82.9%` en escritorio, `-33.7%` en el celular).
- Arco 1: una sola imagen + `.arco-texto`. Arco 2: `.arco-fondo` (relleno; `--rv` es su radio vertical) → `.arco-marco` →
  `.arco-texto` (las fotos van dentro, como `.fest-foto`). El pie de `.arco-marco`/`.arco-fondo` del arco 2 se difumina con una
  máscara y `.portada` termina en crema (así se funde con la sección de gracias).
- Caja del texto de cada arco: variables `--tx-l/-r/-t/-b` en `.g1` y `.g2` (en % del arco; arriba y abajo son % del
  alto). En escritorio las letras del arco 2 escalan con la caja (`cqw`); en el celular (y en el arco 1 siempre) las letras
  miden en `cqw` del ARCO. En el arco 2 los bloques se reparten el alto con `justify-content: space-between`; si se agrega o
  quita texto, se ajusta `--tx-t`/`--tx-b` o el largo de la imagen del celular.

## Colores y lectura

Cada color tiene un solo oficio (contrastes calculados, todos ≥ 4.5:1 en texto chico):

| Color | Valor | Uso |
|---|---|---|
| Cielo | `#9DB9E3` | papel del arco 1 y fondo de la entrada |
| Bronce | `#5C400E` | texto dorado sobre el cielo (4.6:1; el sepia oscuro daría 2.7:1) |
| Azul rey ("marino") | `#1F40A3` | texto sobre crema y papel (7.8:1; sobre el cielo ≈ 4.4:1, solo en letra grande); fondo de la fecha |
| Azul rey profundo | `#162A74` | texto sobre botones dorados y estado al pasar el cursor por los botones azules |
| Crema / papel | `#F6EEDD` / `#FBF6EA` | fondo de la página, tarjetas e interior del arco 2 |
| Sepia oscuro | `#8A6428` | texto dorado sobre crema o papel (≥ 4.6:1) |
| Sepia claro | `#E2C28A` | texto dorado sobre marino (6.3:1) |
| Sepia medio | `#B8893F` | solo líneas y adornos, nunca texto |

Letras: **Cormorant Garamond** (todo el texto, cifras alineadas) y **Pinyon Script** solo en palabras
cortas ("Estás invitado", "¡Los esperamos!"). La fecha ("Sábado") va en letra normal, derecha, para que se lea bien. Los nombres van en serif itálica grande para que siempre
se lean.

## Dónde editar

| Qué | Dónde |
|---|---|
| Nombres, papás, padrino (van dentro del arco largo), horarios, lugares, mapas, tallas, textos | `index.html` |
| Fecha, título y lugar del calendario, fotos de la galería, id de Firebase | arriba de `invitacion.js` (`INVITACION`) |
| Fotos de la galería | `resources/gallery/img1..8.webp` (WebP de ~675 px de ancho) |
| Tamaño de las letras | `html { font-size }` en `style.css` (130%; la sugerencia de regalos lleva tamaños propios, más chicos) y, dentro de los arcos, los `cqw` de `.t-peq`, `.t-cap`, `.t-nom` y `.nom-2` |
| Inclinación de las tiras de papel picado | `CAIDA` en `arte.js` (cuántos px baja el extremo de cada tira) |
| Ruta de la música, segundos del sobre y día del evento (`MUSICA`, `INTRO_ESPERA`, `EVENT_DAY`) | arriba de `script.js` |
| Colores y letras | `:root` de `style.css` |
| Colores de las banderitas (marino, celestes y tonos blancos; sin dorados) | `PALETAS` en `arte.js` |
| Oración de la sección de gracias | `.oracion` en `index.html` |
| Dorado de los nombres (`--foil-claro`, `--foil-oscuro`) | `:root` de `style.css` |
| Fotos de los bebés | `resources/profile/profile1.webp` (Iván Jesús) y `profile2.webp` (Aylin), recortes con fondo transparente |

**Firebase:** ya está conectada: `INVITACION.id = '7ehgw'` y los 4 `<script>` de Firebase están en el `<head>`
de `index.html` (`/shared/firebase-config.js`, firebase-app-compat, firebase-database-compat y
`/shared/firebase-connect.js`); todos los scripts de la página llevan `defer` para correr después del conector.
En la consola de Firebase debe existir `invitations/7ehgw/{nombre,fecha,url,password}` (con `url` =
`/eventos/ivan-aylin/`). Sin Firebase (por ejemplo, en local) la confirmación solo se guarda en el navegador.
Cuando pase el evento, mover `public/eventos/ivan-aylin/` a `archivo/eventos/ivan-aylin/`.

## Pruebas hechas

390×844, 375×667, 320×568, 412×915 y 1280×800: sin scroll horizontal ni errores de consola; el texto de
cada arco queda dentro de la abertura de su marco (≥ 47 px de margen a la pantalla en celular) y las
esquinas de las tarjetas no tocan el texto; música (se activa con el toque, pausa y continúa), apertura
sola a los 4 s en silencio, movimiento reducido (sin sobre ni animaciones, todo visible) y sin GSAP
(todo visible); cuenta regresiva corriendo, galería con las 8 fotos, modal de calendario (genera el
`.ics` con el recordatorio 7 días antes), modal de contacto, confirmación completa (3 pasos, "Ya
confirmaste" al recargar y edición), botón flotante y modo `?hoy`.
