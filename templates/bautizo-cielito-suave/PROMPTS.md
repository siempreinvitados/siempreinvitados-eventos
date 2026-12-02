# Prompts de imágenes · template "Cielito suave"

> **Estado (2026-12-01):** estas son las imágenes de IA que usa la página y los prompts con que se hicieron (o se harían de
> nuevo). Se procesan con `herramientas/procesar-arte.py`. Las 3 primeras (esquina, papel picado, íconos) salieron de los
> prompts de abajo; la tarjeta azul marino del arco 1 (`arco-talavera`) la trajo el cliente (sin prompt guardado; el prompt "v3" de abajo, pidiendo el papel en el azul que toque, sirve de base para rehacerla); el marco crema del arco 2
> (`arco-arabesco-2`) lo hizo el cliente por su cuenta (PNG con transparencia, sin prompt guardado). Los prompts de los marcos
> anteriores (talavera azul marino y arabesco dorado, v1 y v2) se borraron porque esos marcos ya no se usan.

Las imágenes de IA son **dos arcos, la esquina, el papel picado y los íconos**. El sobre, el sello, las nubes, los marcos
festoneados y el resto se dibujan en código.

## Cómo están pensadas (para que yo las pueda usar)

- **Arcos:** la tarjeta azul (arco 1) trae el exterior en **verde croma #00FF00**, que se quita al procesarla; el marco crema
  (arco 2) ya trae transparencia. El interior del arco 2 lo rellena el CSS con el color que toque.
- **Esquina, papel picado e íconos (3 imágenes):** **blanco puro sobre negro puro**. Yo las convierto en
  moldes y las pinto del color que toque (sepia sobre crema, dorado claro sobre marino, azul, crema…).
  Por eso no hay que pedir colores en estas tres.
- Pide siempre 4 variantes y elige la más simétrica y limpia. Resolución mínima: 2048 px del lado largo.
- Guarda los archivos con el nombre indicado en `resources/arte/` y avísame: yo los proceso y los integro.

## Reglas para pegar al final de todos los prompts

> Ilustración vectorial plana, contornos limpios y nítidos, perfectamente simétrica, sin degradados, sin
> sombras, sin texturas, sin efecto 3D, sin fotorrealismo, sin texto, sin letras, sin números, sin marcas de agua.

---

## 1 · `esquina-talavera.png` (blanco sobre negro, cuadrada 1:1)

```
Ornamento de esquina para una tarjeta de invitación, estilo talavera poblana, dibujado en BLANCO PURO
(#FFFFFF) sobre fondo NEGRO PURO (#000000), sin grises ni degradados. Lienzo cuadrado 1:1.

Colócalo en la esquina superior izquierda del lienzo. En la esquina, un grupo floral: una flor grande de 8
pétalos con centro circular, dos flores pequeñas de 6 pétalos, cuatro o cinco hojas alargadas, dos
volutas (espirales) y varios puntos. De ese grupo salen dos ramas finas: una sigue el borde superior y otra
el borde izquierdo del lienzo, cada una de aproximadamente el 70% del lado del lienzo; las ramas se
adelgazan, llevan hojitas y puntos alternados y terminan en un rombo pequeño. Los pétalos son rellenos
blancos con detalles internos recortados en negro (líneas y puntos). El ornamento es simétrico respecto
a la diagonal de la esquina, para poder voltearlo y usarlo en las otras tres esquinas. El resto del
lienzo es negro y está vacío. Sin marco, sin texto.
```

**Revisa:** fondo negro parejo, ramas que no se salgan del lienzo, simetría respecto a la diagonal.

## 2 · `papel-picado.png` (blanco sobre negro, horizontal 3:2)

Una sola hoja con 6 banderitas distintas: yo las corto y armo las tiras (cuerda, caída y vaivén en
código), pintando cada banderita con los colores de la paleta.

```
Hoja de muestras de 6 banderitas de papel picado mexicano, vista de frente, dibujadas en BLANCO PURO
(#FFFFFF) sobre fondo NEGRO PURO (#000000), sin grises, sin sombras, sin hilo ni cuerda. Lienzo horizontal
3:2 con una cuadrícula de 3 columnas por 2 filas; las 6 banderitas tienen exactamente el mismo tamaño,
son verticales (proporción 3:4), están centradas en su celda y con amplio margen negro entre ellas, sin
tocarse.

Cada banderita es un rectángulo de papel blanco con: el borde inferior en fleco de dientes triangulares
pequeños; en la parte de arriba una franja con una fila de 7 agujeros circulares pequeños; un marco
interior de rombos y puntos recortados cerca de los bordes; y un motivo central grande recortado (lo
recortado se ve negro) con trazos finos tipo encaje y simetría izquierda-derecha. Deja puentes de papel
entre los recortes para que parezca papel real. Los 6 motivos centrales, uno por banderita:
1) cruz latina con rayos y adornos florales en los brazos;
2) paloma de frente con las alas abiertas y una ramita de olivo en el pico;
3) concha de vieira (concha bautismal) con tres gotas de agua;
4) estrella de ocho puntas rodeada de pétalos;
5) flor de talavera de 8 pétalos con hojas;
6) nube con tres estrellas pequeñas y rayos (cielito lindo).
Estilo de artesanía tradicional mexicana, elegante y delicado.
```

**Revisa:** que las 6 estén separadas por negro, del mismo tamaño y alineadas en cuadrícula.

## 3 · `iconos.png` (blanco sobre negro, horizontal 2:1)

```
Set de 8 íconos de línea en BLANCO PURO (#FFFFFF) sobre fondo NEGRO PURO (#000000), sin grises ni
degradados. Lienzo horizontal 2:1 con una cuadrícula de 4 columnas por 2 filas; cada ícono centrado en su
celda cuadrada, con margen amplio, del mismo tamaño visual y sin tocar a los demás. Todos con el mismo
estilo: línea continua de grosor uniforme (aproximadamente 2.5% del tamaño del ícono), terminaciones y
esquinas redondeadas, solo contornos sin rellenos sólidos, aire de grabado elegante y delicado.

Los 8 íconos, de izquierda a derecha y de arriba abajo:
1) parroquia: fachada de iglesia con campanario, cruz arriba, puerta en arco y un rosetón redondo;
2) casa: casa de campo con techo a dos aguas, puerta y un pequeño corazón sobre la puerta;
3) calendario: hoja de calendario con dos argollas arriba y un corazón pequeño en una casilla;
4) regalo: caja con tapa, listón y moño;
5) ropa de bebé: mameluco de manga corta con tres botones al frente;
6) zapato de bebé: botita con agujeta y un moñito;
7) ubicación: pin de mapa con un círculo adentro;
8) confirmación: círculo con una palomita (check) en el centro.
```

**Revisa:** mismo grosor de línea en los 8 y que ninguno se salga de su celda.

---

## Qué hago yo al recibirlas

1. Arcos: quito el verde croma (tarjeta azul) o recorto a la silueta (marco crema), llevo el papel azul a `#9DB9E3`, alargo el
   marco crema reflejando sus lados y exporto WebP con transparencia.
2. Esquina, papel picado e íconos: convierto el blanco a molde y lo pinto con los colores de la paleta
   (ver README); corto las 6 banderitas de la hoja y armo las tiras. De la hoja de íconos se usan 7 (el de la paloma de
   "confirmación" ya no).

---

## v3 · tarjeta de papel azul calado (versión en azul cielo, ya no se usa en el arco 1; sirve de base)

Se pasa a Gemini junto con la imagen de referencia (tarjeta de papel azul en arco con calados de flores). La tarjeta lleva el papel
en el azul del interior del arco 1 (`#9DB9E3`) y el exterior va en verde croma, para recortarla.

```
Usa la imagen adjunta SOLO como referencia del diseño del adorno: una tarjeta de papel azul en forma de
arco con calados en forma de abanicos, ramas con volutas y gotas, margaritas y puntitos, con pequeños
acentos dorados. Recrea esa tarjeta como una ilustración limpia y plana, vista exactamente de frente,
sin perspectiva, y entrégala sola sobre un fondo verde croma.

FORMATO: lienzo vertical 9:16. La tarjeta es un arco ALARGADO: arriba es un semicírculo completo y los
lados bajan rectos hasta abajo. Ocupa toda la altura del lienzo (1% de margen arriba y abajo) y solo el
80% del ancho, centrada. Su alto debe ser unas 2.2 veces su ancho. El borde inferior es recto, con las
esquinas de abajo apenas redondeadas, como en la referencia.

COLOR: todo el papel de la tarjeta, incluido el campo central, es un azul cielo empolvado liso y uniforme
#9DB9E3: sin textura de papel, sin sombras, sin degradados, sin manchas ni vetas. Los calados son color
crema #FBF6EA y llevan pequeños acentos dorados #B8893F (gotas, hojas y puntitos), como en la referencia.

ADORNO (perfectamente simétrico, el lado izquierdo es el espejo del derecho): un abanico de pétalos en la
cúspide del arco; ramas con volutas, gotas y puntitos que suben por los dos lados siguiendo el contorno;
tres margaritas grandes por lado, repartidas a lo largo (a ~22%, ~50% y ~78% de la altura); un abanico
pequeño centrado abajo y una flor pequeña en cada esquina inferior. Los adornos ocupan una franja de
máximo 18% del ancho de la tarjeta por lado y siguen el borde: no se acercan al centro.

CAMPO CENTRAL: entre los dos adornos laterales, el papel debe quedar completamente liso y vacío (sin
ornamentos, sin líneas, sin marcas), con un ancho de al menos 58% del ancho de la tarjeta.

FUERA DE LA TARJETA (las esquinas y los costados del lienzo): verde croma liso #00FF00, sin sombra
proyectada, sin mesa, sin papel de fondo. No uses verde en la tarjeta.

Estilo: ilustración vectorial plana, contornos limpios y nítidos, sin degradados, sin sombras, sin
texturas, sin efecto 3D, sin fotorrealismo, sin texto, sin letras, sin números, sin marcas de agua.
```

**Revisa:** azul liso en toda la tarjeta (sin textura ni sombra), centro vacío, ramas que no invaden el texto, fondo verde liso.
Salió de ~1.8 de alto por 1 de ancho y se usó tal cual: en el arco 1 el arco largo tapa su parte de abajo.
