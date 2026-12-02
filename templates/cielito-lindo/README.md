# Plantillas: Cielito Lindo

Invitación doble para el **bautizo de un niño** (blanco y dorado) y la
**presentación de una bebé** (azul rey), con la canción "Cielito Lindo" como
tema. Hay tres propuestas. Todas usan **datos de ejemplo** (Mateo, Valentina,
familia Hernández Ruiz, 13 de marzo de 2027).

Para verlas, abre `templates/cielito-lindo/index.html`. Funciona sin servidor.

**Recursos por defecto:** la opción 1 no trae fotos reales. En lugar de las fotos de portada hay dos siluetas
(`opcion-1-constelaciones/resources/profile/profile1.png` y `profile2.png`) y la galería muestra tarjetas con un
dibujo (paloma, estrella, nube, sol, luna) porque la carpeta `resources/gallery/` no existe. Para armar una
invitación, reemplaza las siluetas con las fotos (mismo nombre) y crea `resources/gallery/` con `img1..8.jpeg`.

| Carpeta | Idea | Momento principal |
|---|---|---|
| `opcion-1-constelaciones/` | **Versión elegida (v5).** Cada festejado a pantalla completa con sus colores (Mateo en blanco y dorado, Valentina en azul rey), con nombre, papás y padrinos; Mateo abre con "Estás cordialmente invitado" y Valentina con "También celebramos"; cada uno lleva su foto al centro (`resources/profile/profile1.png` y `profile2.png`, recortes con fondo transparente) con esquinas ligeramente redondeadas y bordes difuminados (`.scene-photo`, máscara CSS). La sección `#duo` se queda fija (ScrollTrigger `pin` + `scrub` + `snap`): el azul de Valentina sube suave desde abajo con un borde difuminado (30% de la pantalla), y su información ya se ve mientras sube. El texto de Mateo se desvanece antes de que llegue el borde, para que no se encimen. Es una máscara CSS en `.scene-valentina` que depende de la variable `--p`, la cual anima GSAP. Después vienen las secciones de `mi-bautizo/miguel-sebastian`: dedicatoria (sin estrofa: solo los agradecimientos), evento, cuenta regresiva, galería, confirmación en 3 pasos y despedida, con modales de calendario y contacto. Al abrir, ocho nubes sueltas (`#introClouds`, `CL.svg.nubeSuave` con semilla: cada una con otra silueta, sin contorno y con degradados en lugar de filtros para que no pesen en el celular) en tres planos de profundidad: las de atrás chicas y tenues, las de enfrente más grandes. Cubren la pantalla con un **aviso de sonido** ("Ajusta el volumen de tu dispositivo / Toca para ver y escuchar la invitación"): un toque (o Enter) abre las nubes y arranca la música, y cada nube se va a su lado en su momento (`data-t`): las de enfrente salen rápido y lejos, las de atrás lento y poco. Si nadie toca, a los 4 s (`INTRO_ESPERA`) abren solas y en silencio; deslizar también abre sin sonido. Los navegadores solo dejan sonar audio tras un toque o tecla (no con scroll), por eso el toque es la forma de entrar; si GSAP no carga, una animación CSS las quita a los 3 s. Abajo, **un solo cielo que cambia dos veces** (antes alternaba crema y azul en cada sección y se veía como cebra): después de la noche de Valentina amanece (`.sec-dawn`) y dedicatoria, evento y cuenta regresiva van en crema (`.sec-cream`, con nubes); en la galería anochece (`.sec-dusk`) y galería, confirmación y despedida van en azul rey (`.sec-blue`, con estrellas). Los dos cambios pasan por lila, rosa y durazno apagados, nunca por gris. Cada portada (Mateo y Valentina) lleva una sola tira de papel picado, un poco más abajo de las trompetas (`.scene-top .picado-a`); cada sección abre con otra tira como separador (`.picado-sep`, `CL.papelPicado`). **Trompetas:** dos trompetas emergen de los bordes de arriba cuando abre la invitación y **se quedan fijas, una en cada esquina** (`#tpDocks`). Si el invitado tocó el aviso de sonido, tocan sin parar mientras suena la música (cabecean, la campana pulsa, los pistones se aprietan y suben notitas). Tocar cualquiera pausa la música y se quedan quietas, sin notas; otra vez, y vuelven a tocar. Si no tocó el aviso (la invitación abre sola), también están, quietas, y tocarlas activa la música (igual con movimiento reducido o sin GSAP). Al bajar el contenido se vuelven transparentes hasta 30% (ScrollTrigger sobre `#dedicatoria`). **Un solo scroll:** en la portada, un gesto hacia abajo (rueda, deslizar, ↓ o AvPág) lleva de Mateo a Valentina y uno hacia arriba regresa; de Valentina hacia abajo el scroll es continuo (paginado en `script.js`; el snap del ScrollTrigger queda de respaldo). En la cuenta regresiva los instrumentos tocan (violín con el arco, guitarrón al bajo, guitarra rasgando, notitas) mientras se ven. Todos los textos crecieron 12.5% (`html { font-size: 112.5% }`). Del tema Cielito Lindo lleva además la fila del mariachi que se dibuja, instrumentos que se asoman, la letra en la galería, el sombrero, la luna y un pentagrama con el "¡Ay, ay, ay, ay!" (`CL.svg.pentagrama`). Botón flotante para confirmar, modo `?hoy` y botón de música si existe `resources/cielito-lindo.mp3`. Con movimiento reducido, las escenas quedan apiladas | La transición fija de Mateo a Valentina |

### Opción 1: dónde editar

- `opcion-1-constelaciones/invitacion.js` → objeto `INVITACION`: fecha, título, lugar (calendario), fotos de la galería e `id` de Firebase. Contiene la lógica portada de Miguel Sebastián: cuenta regresiva, calendario (Google Calendar o .ics), contacto, galería y RSVP.
- `opcion-1-constelaciones/index.html` → nombres, papás, padrinos, dedicatoria, horarios y direcciones.
- `opcion-1-constelaciones/script.js` → solo lo visual: papel picado, transición, apertura, música, `?hoy`. Arriba están `MUSICA` (ruta de la pista; `null` = invitación sin música: no hay aviso ni control y las nubes abren a 1 s) e `INTRO_ESPERA` (segundos que espera el aviso).
- **Firebase:** con `id: null` (la plantilla) **no escribe en Firebase**; la confirmación solo se guarda en el navegador. Para una invitación real, pon el `id` y descomenta los 4 `<script>` de Firebase en el `<head>` de `index.html`. Usa `shared/firebase-connect.js` (`SIFirebase.db` y `trackVisit`) y la misma estructura `invitations/{id}/contadores/...` que Miguel Sebastián, así el panel `admin/` la ve sola.
- **Fotos de la portada:** `resources/profile/profile1.png` (Mateo) y `profile2.png` (Valentina). Mejor recortes PNG con fondo transparente; se encuadran en una caja fija (`object-fit: cover`), así que cualquier proporción sirve.
- **Galería:** `resources/gallery/img1..8.jpeg` (la carpeta no viene en el template), listadas en `INVITACION.galeria` (`pos` = encuadre de cada foto en el marco vertical). Si una no existe, se muestra una tarjeta con un dibujo.
| `opcion-2-retablo/` | Retablo barroco: arcos con cielo de día y de noche, angelitos músicos | Las puertas del retablo que se abren |
| `opcion-3-loteria/` | Cartas de lotería: El Sol, La Estrella y El Músico | Las cartas que se reparten en la portada |

## Qué comparten (`shared/`)

- `cielito.js`: todo el arte en SVG de línea, sin imágenes (violín,
  trompeta, guitarra, guitarrón, nube, paloma, luna, sol, estrella, moño de
  charro, angelito músico, banda de mariachi en silueta y constelaciones).
  Además incluye estas funciones:
  - `CL.mount()` reemplaza cada `<span data-cl="violin">` por su SVG
    (`data-cl-arg` pasa un argumento, por ejemplo el instrumento del angelito).
  - `CL.drawOnView()` dibuja el trazo de cada `.cl-draw` cuando entra en
    pantalla.
  - `CL.peeks()` hace que un solo instrumento a la vez se asome desde su
    escondite (`.cl-peek-window > .cl-peek[data-from]`), "toque" y se esconda.
  - `CL.fanfarria(anchor, { stage, notes, phrases })` saca dos trompetas de
    los lados del `stage` a la altura de `anchor`; `.play()` o `.playOnView()`.
    (La opción 1 ya no la usa: sus trompetas viven fijas arriba.)
  - `CL.countdown(el, fechaISO)` y `CL.starfield(el, n)`.
- `cielito.css`: paleta del cliente, separador con moño de charro,
  botonadura, banda de talavera, estrellas y estilos para movimiento reducido.
- `vendor/`: GSAP 3.12.5 y ScrollTrigger, auto-hospedados como en
  `mi-bautizo/`.

Todo el arte usa `currentColor`. Para cambiar de color un dibujo, basta con
cambiar el `color` de su contenedor.

## Pendiente para la versión final

- Datos reales del cliente y mapas.
- Música: una versión instrumental de "Cielito Lindo" con licencia, en `opcion-1-constelaciones/resources/cielito-lindo.mp3`. Mientras no exista, la opción 1 corre en modo demostración (el aviso, las trompetas y el control funcionan, sin sonido).
- RSVP con Firebase: listo en la opción 1, solo falta el `id` real (ver
  arriba). Las opciones 2 y 3 no lo tienen.
- Fuentes auto-hospedadas en lugar de Google Fonts.
- Si se elige la opción 2, convendría una ilustración profesional de los
  angelitos.

> Ojo: Cloudflare publica todo el repo tal cual. Si esta carpeta llega a
> `main`, las plantillas quedan visibles en `/templates/cielito-lindo/`
> (tienen `noindex`).
