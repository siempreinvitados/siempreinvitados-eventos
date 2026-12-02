# Template "Cielito suave" — bautizo y presentación

**Recursos y datos por defecto:** viene con nombres inventados (Leonardo y Valeria Herrera Salazar), lugares de
ejemplo (Parroquia de San José, Salón Jardín del Sol) y **sin fotos ni música**: en lugar de las fotos de los
niños hay dos siluetas (`resources/profile/profile1.webp` y `profile2.webp`, mismo nombre para reemplazarlas), la
galería muestra tarjetas con una nube cuando no encuentra `resources/gallery/img1..8.webp` (la carpeta no existe) y
`MUSICA = null` (sin aviso de sonido ni botón; el sobre abre solo a 1 s). Para armar una invitación: copiar esta
carpeta a `borradores/<familia>/`, poner fotos, música y datos reales, y al publicarla moverla a
`public/eventos/<nombre>/` (ver el README de la raíz).

Invitación web vertical (celular primero) para el **bautizo de Leonardo y la presentación de Valeria
Herrera Salazar** (sábado 9 de enero de 2027). Se basa en un video de referencia del cliente
(Susideas, "Cielito Lindo se renueva"): azul cielo empolvado, crema, azul marino y dorado sepia, con
papel picado tonal, marcos festoneados (borde de encaje) y dos arcos grandes: una tarjeta de papel azul calado y un arco largo crema con abanicos dorados.

Ya trae **todas las secciones** de la versión anterior (`templates/bautizo-arcos/`) con el diseño nuevo.
Los dibujos son de este template; no se copió ningún dibujo del video.

Es independiente de `templates/bautizo-arcos/` (que se queda como template elegante) y de
`templates/bautizo-cielito-lindo/` (la primera versión Cielito Lindo, más colorida).

## Pantallas

1. **Entrada:** cielo con nubes que derivan, papel picado colgando (cada tira va inclinada, alternando el lado; las banderitas
   cuelgan derechas de su hilo) y un sobre azul con sello de cera (cruz e iniciales L · V). Las dos fotos (una por bebé) están escondidas dentro
   del sobre. Al tocar: el sello se parte, la solapa se voltea, las fotos suben desde adentro y arranca la música. Si nadie toca, a los 4 s abre solo y en silencio.
2. **Portada y festejados: cascada de dos arcos que se traslapan.** En el **celular** el arco 1 mide **75% del ancho** de la
   pantalla (pegado a la derecha) y el 2 mide **90%** (pegado a la izquierda); los dos se ven completos. En **escritorio** miden 125% de la columna y
   los corta el borde, como en la referencia:
   - arco 1 (tarjeta de papel azul marino calado, estirada 6.4% a lo alto en escritorio y 9.5% en el celular): la invitación dentro, en crema y dorado claro; arranca justo debajo del papel picado (la portada no lleva título visible, solo un `<h1>` oculto para lectores de pantalla);
   - arco 2, **largo** (marco crema con abanicos dorados, interior crema): Leonardo (bautizo) con su
     foto, la "y", Valeria (presentación) con su foto, y al final los papás y el padrino.
   El arco 2 tapa el pie del 1 y entra deslizándose al hacer scroll; ya dentro, cada bloque (Leonardo, la "y", Valeria,
   la familia) sube un poco al llegar a la pantalla. Su pie se difumina y se funde con la página (que pasa de cielo a crema),
   así se une con "Con el corazón agradecido".
3. **Gracias** ("Con el corazón agradecido"): la oración ("Señor, hoy venimos ante tu presencia…  Amén."), sin tarjeta y con
   los nombres Valeria y Leonardo en dorado.
4. **Fecha y lugares:** tarjeta marino con el sábado ("Sábado" en letra normal, no cursiva) 9 de enero de 2027, Ceremonia (12:00 h, Parroquia de
   San José) y Recepción (al terminar la ceremonia religiosa, Salón Jardín del Sol,
   Colonia Centro), cada una con "Cómo llegar".
5. **Cuenta regresiva** (los números van sueltos sobre la página, sin tarjeta) y "Guardar en mi calendario" (modal: recordatorio 7 días antes; Android abre Google
   Calendar y el resto descarga un `.ics`).
6. **Galería** "Nuestros momentos": 8 fotos que se apilan como polaroids sobre un tramo de cielo, con "Ver otra vez".
7. **Sugerencia de regalos:** una sola tarjeta con las tallas y medidas de cada bebé, separadas por un florón (Leonardo: ropa 18 meses, zapatos 11; Valeria:
   ropa 4 años, zapatos 15). No es mesa de regalos.
8. **Confirmación** ("¿Nos acompañas?", sin ícono ni frase de apoyo) en 3 pasos (¿asiste?, nombre y personas, resumen), con "Ya confirmaste" y "Editar
   confirmación" al volver. Sin Firebase solo se guarda en el navegador de quien confirma.
9. **Despedida** "¡Los esperamos! Familia Herrera Salazar" y el enlace "Contáctame" (modal con WhatsApp).

Además: botón de música (esquina), botón flotante "Confirmar asistencia" (aparece al pasar los arcos y se
esconde desde la confirmación hacia abajo) y el **modo "día del evento"**: ese día (la fecha de `EVENT_DAY`, según el
dispositivo) **no se muestra el sobre**: la invitación abre directo y el botón flotante, al centro y abajo, está
visible desde la portada con el texto "Ver ubicaciones" y lleva a la sección de ubicaciones (`#ubicaciones`: la
tarjeta de la Ceremonia), para que quien llega ese día encuentre fácil cómo llegar. Con `?hoy` en la dirección se
simula ese día.

## Nuestro toque (lo que lo distingue de la referencia)

- **Doble festejo en un mismo arco:** Leonardo y Valeria, cada uno con su foto, y la familia, en un solo arco largo.
- **Papel picado con 6 recortes propios:** cruz, paloma con olivo, concha bautismal, estrella, flor y Biblia.
- **Sobre con las dos fotos asomando** y sello de cera partido al abrir.
- **Nubes** suaves que derivan detrás de los arcos ("cielito").
- **Nombres en dorado metálico con destello** (el efecto de la versión anterior): los nombres de Leonardo y Valeria en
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

    python3 templates/bautizo-cielito-suave/herramientas/procesar-arte.py

El script quita el verde croma de la tarjeta azul, lleva su papel al azul del cielo, recorta y alarga el marco crema,
convierte lo demás en moldes blancos con transparencia, guarda WebP (≈ 600 KB en total) y mueve los originales a
`resources/arte/originales/` (ignorado por git: pesan varios MB y el sitio es público). Con `--reprocesar` vuelve a leer desde ahí.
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
| Ruta de la música y segundos del sobre (`MUSICA`, `INTRO_ESPERA`) | arriba de `script.js` |
| Día del evento (`EVENT_DAY`, AAAA-MM-DD): ese día no hay sobre y aparece "Ver ubicaciones" | `<script>` del `<head>` de `index.html` |
| Colores y letras | `:root` de `style.css` |
| Colores de las banderitas (marino, celestes y tonos blancos; sin dorados) | `PALETAS` en `arte.js` |
| Oración de la sección de gracias | `.oracion` en `index.html` |
| Dorado de los nombres (`--foil-claro`, `--foil-oscuro`) | `:root` de `style.css` |
| Fotos de los bebés | `resources/profile/profile1.webp` (Leonardo) y `profile2.webp` (Valeria), recortes con fondo transparente |

**Firebase:** con `id: null` (como está) no escribe en Firebase; la confirmación solo se guarda en el navegador.
Para publicar con confirmaciones y visitas: poner el id en `invitacion.js` (`INVITACION.id`) y descomentar en el
`<head>` de `index.html` los 4 `<script>` de Firebase (`/shared/firebase-config.js`, firebase-app-compat,
firebase-database-compat y `/shared/firebase-connect.js`; los scripts de la página ya llevan `defer`). Hay que crear
`invitations/<id>/{nombre,fecha,url,password}` en la consola de Firebase.
Cuando pase el evento, mover la carpeta publicada a `archivo/mi-bautizo/<familia>/`.

## Pruebas hechas

390×844, 375×667, 320×568, 412×915 y 1280×800: sin scroll horizontal ni errores de consola; el texto de
cada arco queda dentro de la abertura de su marco (≥ 47 px de margen a la pantalla en celular) y las
esquinas de las tarjetas no tocan el texto; música (se activa con el toque, pausa y continúa), apertura
sola a los 4 s en silencio, movimiento reducido (sin sobre ni animaciones, todo visible) y sin GSAP
(todo visible); cuenta regresiva corriendo, galería con las 8 fotos, modal de calendario (genera el
`.ics` con el recordatorio 7 días antes), modal de contacto, confirmación completa (3 pasos, "Ya
confirmaste" al recargar y edición), botón flotante y modo `?hoy`.
