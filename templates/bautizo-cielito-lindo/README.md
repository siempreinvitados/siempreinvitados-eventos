# Template "Cielito Lindo" (bautizo y presentación, colorido)

Invitación web vertical (celular primero) para el **bautizo de un niño y la presentación de una niña**, con la
canción "Cielito Lindo" como tema: cielo que pasa de día a noche, papel picado de colores, trompetas y letras
Rye. Fue una de las primeras propuestas para un cliente (la Cielito Lindo v14); se conserva aquí como template.

Viene con datos de ejemplo de **Emiliano y Regina Vargas Ortiz** (sábado 9 de enero de 2027). Para otra familia,
cambia los textos de `index.html` y los datos de `invitacion.js`.

**Recursos por defecto:** no trae fotos ni música.

- En lugar de las fotos de portada hay dos siluetas: `resources/profile/profile1.webp` (Emiliano) y
  `profile2.webp` (Regina). Reemplázalas con las fotos reales, con el mismo nombre y de preferencia recortadas
  (WebP o PNG con fondo transparente); se encuadran en una caja fija.
- La galería no tiene carpeta de fotos: cuando no encuentra `resources/gallery/img1..8.webp`, muestra
  tarjetas con un dibujo (`arte` en `INVITACION.galeria`: paloma, estrella, nube, sol, luna). Para usar fotos,
  copia las tuyas con esos nombres (WebP de ~675 px de ancho).
- `MUSICA = null` en `script.js`: sin aviso de sonido ni control, y las nubes del inicio abren solas a 1 s.
  Para ponerle música, copia la pista a `resources/music.mp3` y cambia a `MUSICA = 'resources/music.mp3'`.
- **Firebase:** `INVITACION.id = null` y los 4 `<script>` de Firebase de `index.html` están comentados, para
  que el template no escriba en producción. Al publicar: descomenta los scripts y pon el id de la invitación.

## Dónde editar

| Qué | Dónde |
|---|---|
| Nombres, papás, padrino, horarios, lugares, mapas, textos | `index.html` |
| Fecha, título y lugar del calendario, galería, id de Firebase | `invitacion.js` (`INVITACION`) |
| Día del evento (modo `?hoy`), ruta de la música, segundos del aviso | arriba de `script.js` (`EVENT_DAY`, `MUSICA`, `INTRO_ESPERA`) |
| Colores, letras y animaciones | `style.css` y `shared/cielito.css` |
| Dibujos de la galería (paloma, estrella, nube, sol, luna) y utilidades | `shared/cielito.js` |
| Colores del papel picado | arriba de `script.js` |

`shared/` (estilos, dibujos y GSAP en `vendor/`) es una copia de `templates/cielito-lindo/shared/`: la carpeta es
autosuficiente y se puede copiar a `borradores/<familia>/` sin más (y mover a `public/eventos/<nombre>/` al publicar). Todas las rutas son relativas, salvo los
scripts de Firebase (`/shared/firebase-connect.js`), que viven en la raíz del repo.

## Probarlo

Con un servidor estático desde la raíz del repo (por ejemplo `python3 -m http.server 8123`) y abrir
`http://localhost:8123/templates/bautizo-cielito-lindo/`. Con `?hoy` se prueba el modo "día del evento".
