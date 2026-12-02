# Template "Arcos" — bautizo y presentación, elegante

Invitación web vertical (celular primero) hecha a partir de un video de
referencia, con arcos sobrepuestos, azul rey intenso, hueso y dorado metálico.
Sin elementos folclóricos: palomas, cruz, olivo, concha, encaje y rayos de luz.

Viene con datos de ejemplo de **Santiago y Camila Ramírez Torres** (sábado 9 de
enero de 2027). Para otra familia, cambia los textos de `index.html` y los datos
de `invitacion.js`.

**Recursos por defecto:** el template no trae fotos ni música (solo los adornos de `resources/arte/`).
En lugar de las fotos de portada hay dos siluetas (`resources/profile/profile1.webp` y `profile2.webp`),
la galería muestra tarjetas con un dibujo (paloma, estrella, nube, sol, luna) cuando no encuentra la
foto, y `MUSICA = null` (sin aviso de sonido ni botón; la apertura pasa sola a 1 s). Al armar una
invitación: reemplaza las dos siluetas con las fotos (mismo nombre, mejor PNG/WebP recortado con
fondo transparente), copia las de la galería a `resources/gallery/img1..8.webp` y, si quieres música,
copia la pista a `resources/music.m4a` y pon `MUSICA = 'resources/music.m4a'` en `script.js`.

## Escenas

Los **arcos solo están en las dos portadas** (composición del video: un arco grande y
un arco de encaje con la foto). El resto son **páginas abiertas** sobre fondo hueso fijo,
con mucho aire, separadores dorados finos y esquinas de encaje; el azul rey aparece solo
en tarjetas puntuales (fecha, confirmación y despedida).

1. **Apertura:** aviso discreto de sonido ("Ajusta el volumen… Toca para ver y
   escuchar") con una Biblia abierta dorada, sus rayos de luz y la paloma encima; si nadie toca,
   abre sola a los 4 s y en silencio.
2. **Portada:** abre **Camila** (azul rey, con una Biblia abierta dorada de la que salen rayos de luz
   y destellos, para que se lea como presentación religiosa); sube después **Santiago** (hueso y dorado, con la paloma blanca aleteando y brillos dorados).
   Los brillos del arco se acomodan arriba y abajo del bloque de texto (`.chispas.arriba` y
   `.chispas.abajo`, medidos desde `--txt-t` en `style.css`), así nunca quedan sobre el nombre; se
   pausan solos cuando la portada sale de la pantalla. Con **un solo gesto** de scroll el azul se
   queda fijo y sube desde abajo, con un borde difuminado, la portada de **Santiago**
   (hueso y dorado); otro gesto hacia arriba regresa. **Un segundo gesto**, desde la portada de
   Santiago, lleva de un solo paso al inicio de la Invitación (y uno hacia arriba, desde ahí,
   regresa a la portada). Son los dos únicos lugares con salto de una pantalla (rueda, dedo,
   ↓/↑ o AvPág, en `script.js`: `siguiente()` / `anterior()`); de la Invitación hacia abajo el
   scroll es normal. La base de los arcos se difumina: no hay bordes planos ni arcos que asomen
   de la escena siguiente.
3. **Invitación**, que incluye a los **papás y al padrino** (sin pantalla propia) ·
   4. Gracias · 5. Fecha (tarjeta azul) y lugares (Ceremonia a las 12:00 h, y Recepción
   "al terminar la ceremonia religiosa", cada una con "Cómo llegar") ·
   6. Cuenta regresiva y calendario · 7. Galería ·
   8. **Sugerencia de regalos** ("Te recordamos nuestras tallas y medidas": ropa y zapatos de cada bebé; no es mesa de regalos) ·
   9. Confirmación en 3 pasos · 10. Despedida (tarjeta azul).

Los nombres se escriben letra por letra y los **títulos dorados** (nombres de las
portadas y de la Invitación, el 9 y "¡Los esperamos!") llevan un destello de oro que los cruza cada pocos segundos
(`.oro` y `.oro-osc` en `style.css`; con movimiento reducido no se mueve). Las cifras
son **alineadas** (lining) y las letras con colita (y, p, J) no se cortan: el degradado dorado
se pinta sobre una caja agrandada.

Música (el template no trae pista; ver arriba): con `MUSICA = 'resources/music.m4a'` aparece un botón dorado
en la esquina (AAC a 80 kb/s, ~76 s en bucle, ~770 KB funcionan bien).
Para preparar la canción: deja el archivo original (mp4, mp3, wav…) en `resources/` y conviértelo
con ffmpeg (no hay que instalar nada en la página; `-t` corta, el fundido de 1 s evita el golpe
al volver a empezar el bucle):

    ffmpeg -t 76 -i cancion.mp4 -vn -map_metadata -1 -af "afade=t=out:st=75:d=1" \
           -c:a aac -b:a 96k -ar 44100 -ac 2 -movflags +faststart resources/music.m4a

(en Mac, `-c:a aac_at -aac_at_mode cvbr -b:a 80k` usa el codificador de Apple, que a igual peso
suena mejor). Guarda el original en `resources/originales/` (ignorado por git: no se publica).
Botón flotante "Confirmar asistencia" (aparece al salir de la portada y se esconde desde
la sección de confirmación hacia abajo, para no tapar el enlace "Contáctame" del final).

## Dónde editar

| Qué | Dónde |
|---|---|
| Nombres, papás, padrino, horarios, lugares, mapas, tallas del regalo, textos | `index.html` |
| Fecha, título y lugar del calendario, fotos de la galería, id de Firebase | `invitacion.js` |
| Día del evento (modo `?hoy`), ruta de la música, segundos del aviso | arriba de `script.js` (`EVENT_DAY`, `MUSICA`, `INTRO_ESPERA`) |
| Colores y letras | `:root` de `style.css` |
| Fotos de portada (por defecto, siluetas) | `resources/profile/profile1.webp` (Santiago) y `profile2.webp` (Camila) |
| Galería (por defecto, tarjetas con dibujo; la carpeta no existe) | `resources/gallery/img1..8.webp` (WebP de ~675 px de ancho) |

## Colores y lectura

Pocos valores, cada uno con un solo oficio:
- **Hueso** `#F4EEDF`: fondo fijo de la página. **Hueso claro** `#FBF8F0`: arcos y tarjetas con texto.
  **Marfil** `#E9DEC3`: arco de fondo de la portada de Santiago y arco del encaje.
- **Azul rey** `#0C34B8` (un solo degradado sutil): la portada de Camila y las tarjetas azules.
- **Dorado** `#E9B93A`→`#F8D96E`→`#DBA72A` (sobre azul) y `#6B4604`→`#A67710` (nombre grande
  sobre hueso): **solo letras, líneas, adornos y el encaje**, nunca como relleno.
- Contrastes comprobados: sobre azul, dorado claro y hueso (≥ 6.7:1); sobre hueso, azul en
  nombres y títulos (8.3:1) y dorado oscuro en etiquetas chicas (≥ 4.9:1).
- Letras: Playfair Display (nombres, títulos, números) y Jost (textos). Sin script.

## Imágenes de la IA (resources/arte/)

Cada adorno tiene un **dibujo en código** de respaldo; si existe su imagen, se
usa esa. Las imágenes son arte **blanco sobre fondo negro** que se convierte en
molde y se pinta de oro metálico o de hueso (por eso un mismo archivo sirve para
los dos fondos).

1. Guarda el PNG o JPG en `resources/arte/` con el nombre del adorno:
   `paloma` `olivo` `esquina` `floron` `cruz` `concha` `nubes` `rayos`
   `arco-roseton` `arco-encaje` `angelito` `espiritu` `vela` `biblia` `manos`
   `regalo` `ropa` `zapato` (y, a color, las texturas `papel` y `foil`).
   Una animación en **GIF** (arte blanco sobre negro) también sirve: `paloma.gif` se
   convierte en `paloma-vuelo.webp`, una hoja de 30 cuadros que la página recorre.
2. Corre `python3 templates/bautizo-arcos/herramientas/procesar-arte.py`
   (necesita Pillow). Quita el negro, recorta los márgenes, reduce el tamaño y
   guarda `<nombre>.webp`; los originales se mueven a `resources/arte/originales/`.
3. Recarga la página: se usa sola. `--reprocesar` vuelve a procesar los originales.

Dónde se usa cada una: paloma-vuelo (la paloma aleteando, solo en la portada de Santiago,
en blanco con contorno dorado; si no existe se usa `paloma`) · paloma (estática, en el emblema de la invitación) ·
biblia-luz (la Biblia abierta de la portada de Camila y del aviso de volumen; ya tiene dibujo en
código; con un `biblia-luz.webp` blanco sobre negro se reemplaza) ·
regalo, ropa y zapato (escena de regalos; ya tienen dibujo en código) · olivo y cruz (solo en el
emblema de la invitación; se quitó de las tarjetas de la fecha y de la despedida y de la portada de Camila) · esquina (gracias y tarjetas azules, y en las portadas) · floron (separador
de títulos) · concha (invitación) · rayos (portadas) · arco-roseton / arco-encaje (arco
del encaje de las portadas) · angelito, espiritu, vela, biblia, manos (opcionales: no se
ven hasta que existan) · papel y foil (texturas).

## Publicar

- Copiar la carpeta a `borradores/<familia>/` para trabajarla y, al publicar, moverla a `public/eventos/<nombre>/` (ver el README de la raíz); todas las rutas son relativas.
- Firebase (confirmaciones y visitas): descomentar los 4 `<script>` del `<head>`
  y poner el id en `invitacion.js` (`INVITACION.id`). Sin eso, la confirmación
  solo se guarda en el navegador de quien confirma.
- Con movimiento reducido o sin GSAP no hay apertura ni animaciones: todo queda visible.
