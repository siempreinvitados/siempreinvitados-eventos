#!/usr/bin/env python3
"""
Procesa las imágenes de IA de resources/arte/ para el template "Cielito suave".

Uso (desde cualquier carpeta):
    python3 borradores/ivan-aylin/herramientas/procesar-arte.py
    python3 borradores/ivan-aylin/herramientas/procesar-arte.py --reprocesar

Entradas (JPG, JPEG o PNG en resources/arte/):
    arco-talavera     tarjeta de papel azul marino calado, fuera en verde croma -> arco-talavera.webp (arco 1, el de la invitación;
                      puede venir en .webp: se coloca directo en borradores/ivan-aylin/originales/ y se corre con --reprocesar)
    arco-arabesco-2   marco crema con abanicos dorados YA con transparencia -> arco-arabesco-2.webp y arco-arabesco-2-largo.webp (arco 2)
    esquina-talavera  ornamento de esquina, blanco sobre negro              -> esquina.webp
    papel-picado      hoja de 6 banderitas (3 x 2), blanco sobre negro      -> pp-1.webp ... pp-6.webp
    iconos            8 íconos de línea (4 x 2), blanco sobre negro         -> ico-<nombre>.webp (7: el de "confirmacion" ya no se usa)

Qué hace:
  - Tarjeta azul: lleva el papel al azul rey de la página (#1F40A3) con un brillo metalizado suave, quita el verde croma (con un borde suave y sin
    tinte verde) y recorta. Imprime el hueco liso entre los adornos, para colocar el texto en style.css.
  - Marco crema: recorta a su silueta, limpia el alfa y lo alarga reflejando los lados en los ejes de los abanicos (sin
    costuras). El interior lo rellena el CSS (--fondo).
  - Esquina, papel picado e íconos: el negro se vuelve transparente y el dibujo queda en BLANCO con
    transparencia; la página lo usa como molde (CSS mask) y lo pinta del color que toque.
  - Los originales se mueven a borradores/ivan-aylin/originales/ (ignorado por git: pesan varios MB y el sitio
    es público). Con --reprocesar se vuelven a leer desde ahí (por si cambias los tamaños de abajo).

Requiere Pillow con soporte WebP:  python3 -m pip install pillow
"""
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

# Las imágenes ya procesadas se guardan en la invitación publicada; los originales (pesados, sin publicar) viven en borradores/.
ARTE = Path(__file__).resolve().parents[3] / "public" / "eventos" / "ivan-aylin" / "resources" / "arte"
ORIGINALES = Path(__file__).resolve().parent.parent / "originales"
EXTS = (".jpeg", ".jpg", ".png")

ANCHO_MARCO = 1000      # px de ancho de los marcos (se muestran hasta ~730 px; 2x en celular)
ANCHO_ESQUINA = 700
ANCHO_BANDERA = 360
LADO_ICONO = 256
NOMBRES_ICONOS = ["parroquia", "casa", "calendario", "regalo", "ropa", "zapato", "ubicacion", "confirmacion"]   # orden de la hoja (4 x 2)
SIN_USO_ICONOS = {"confirmacion"}                                                                          # no se guardan: la página ya no los usa


def abrir(nombre, reprocesar):
    # en resources/arte/ no se aceptan .webp (ahí están los resultados); en originales/ sí
    for carpeta, exts in ([(ORIGINALES, EXTS + (".webp",))] if reprocesar else [(ARTE, EXTS)]):
        for ext in exts:
            p = carpeta / (nombre + ext)
            if p.exists():
                return p
    return None


def niveles(canal, lo, hi):
    """Estira el contraste: <= lo -> 0, >= hi -> 255, lineal entre medio."""
    k = 255 / (hi - lo)
    return canal.point(lambda v: 0 if v <= lo else 255 if v >= hi else int((v - lo) * k))


def blanco_con_alfa(im, lo=60, hi=200):
    """Arte blanco sobre negro -> RGBA blanco con transparencia (la luminancia es el alfa)."""
    alfa = niveles(im.convert("L"), lo, hi)
    blanco = Image.new("L", im.size, 255)
    return Image.merge("RGBA", (blanco, blanco, blanco, alfa))


def recortar(rgba, margen=6, umbral=30):
    alfa = rgba.getchannel("A").point(lambda v: 255 if v > umbral else 0)
    caja = alfa.getbbox()
    if not caja:
        return rgba
    x0, y0, x1, y1 = caja
    return rgba.crop((max(0, x0 - margen), max(0, y0 - margen), min(rgba.width, x1 + margen), min(rgba.height, y1 + margen)))


def ancho_a(im, ancho):
    if im.width <= ancho:
        return im
    return im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)


def quitar_verde(im, lo=30, hi=80):
    """Verde croma -> transparente. exceso = g - max(r, b): el verde puro da ~220-240 (aunque tenga degradado,
    sobre ~100); el arte (azul, crema, dorado), <= 0."""
    r, g, b = im.convert("RGB").split()
    mx = ImageChops.lighter(r, b)
    exceso = ImageChops.subtract(g, mx)
    k = 255 / (hi - lo)
    alfa = exceso.point(lambda v: 255 if v <= lo else 0 if v >= hi else int((hi - v) * k))
    alfa = alfa.filter(ImageFilter.MinFilter(3))          # come 1 px del borde, que es donde se mezcla con el verde
    g2 = ImageChops.darker(g, mx)                          # quita el tinte verde que queda en los bordes
    return Image.merge("RGBA", (r, g2, b, alfa))


def guardar(im, nombre, **kw):
    destino = ARTE / (nombre + ".webp")
    im.save(destino, "WEBP", method=6, **kw)
    print(f"  {destino.name:28s} {im.width}x{im.height}  {destino.stat().st_size // 1024} KB")


def recortar_arco(im):
    """Recorta al arco (la IA a veces deja un margen verde alrededor)."""
    caja = im.getchannel("A").point(lambda v: 255 if v > 128 else 0).getbbox()
    return im.crop(caja) if caja else im


def medir(im):
    """Geometría de la abertura, en unidades del ancho del arco (para style.css)."""
    W, H = im.size
    alfa = im.getchannel("A")
    fila = [alfa.getpixel((x, int(H * 0.9))) > 128 for x in range(W)]
    cambios = [x for x in range(1, W) if fila[x] != fila[x - 1]]
    col = [alfa.getpixel((W // 2, y)) > 128 for y in range(H)]
    ys = [y for y in range(1, H) if col[y] != col[y - 1]]
    return {"x0": round(cambios[0] / W, 4), "x1": round(cambios[-1] / W, 4), "apice": round(ys[0] / W, 4) if ys else None,
            "proporcion": round(H / W, 4)}


def alargar_reflejo(im, fila_a, m, ciclos):
    """Alarga una imagen "caminando" por las filas: hacia abajo hasta la fila A, de regreso m filas (reflejo) y otra vez hacia
    abajo; eso se repite `ciclos` veces. Los giros no dejan costura (la fila se repite): si en A la imagen es simétrica de arriba
    a abajo (el eje de un abanico), el reflejo no se nota. Cada ciclo hace crecer la imagen 2*m filas."""
    W, H = im.size
    b = fila_a - m
    trozos = [im.crop((0, 0, W, fila_a + 1))]                                      # filas 0 .. A
    for _ in range(ciclos):
        trozos.append(im.crop((0, b, W, fila_a)).transpose(Image.FLIP_TOP_BOTTOM))  # filas A-1 .. B (reflejo)
        trozos.append(im.crop((0, b, W, fila_a + 1)))                              # filas B .. A
    trozos.append(im.crop((0, fila_a + 1, W, H)))                                  # filas A+1 .. fin
    largo = Image.new(im.mode, (W, sum(t.height for t in trozos)))
    y = 0
    for t in trozos:
        largo.paste(t, (0, y))
        y += t.height
    return largo


# marco crema con abanicos dorados (arco 2, largo): abierto por abajo y con lados que se repiten. Se alarga reflejando los lados
# en los ejes de dos abanicos (filas del recorte a su silueta, medidas en arco-arabesco-2.png): un abanico es simétrico de arriba
# a abajo, así que el reflejo no se nota, y esas filas no tienen puntos ni estrellas pegados (se escogieron a propósito).
# Dos largos: el de escritorio (turnos en las filas 1203 y 847, 1 ciclo -> 882 x 2226) y el del celular, donde el texto necesita más
# alto (turnos en 1350 y 1089, 2 ciclos -> 882 x 2559). Las filas 1203, 847, 1350 y 1089 son ejes de simetría (el error de reflejo
# medido en 24 filas a cada lado es de 3 a 7, el más bajo del marco).
ARABESCO2_ALARGA = [("arco-arabesco-2", 1203, 356, 1), ("arco-arabesco-2-largo", 1350, 261, 2)]


def procesar_marco_abierto(src, variantes):
    """Marco que ya trae transparencia (PNG de IA) y está abierto por abajo: recorta a su silueta, limpia el alfa, alarga los
    lados y guarda una imagen por variante. El interior lo rellena el CSS (--fondo) con la forma de semicírculo + lados rectos."""
    base = Image.open(src).convert("RGBA")
    base = base.crop(base.getchannel("A").point(lambda v: 255 if v > 128 else 0).getbbox())
    base.putalpha(niveles(base.getchannel("A"), 24, 232))         # el PNG llega a ~250 de alfa (no 255) y deja un halo tenue
    for nombre, fila_a, m, ciclos in variantes:
        im = alargar_reflejo(base, fila_a, m, ciclos) if ciclos else base
        im = ancho_a(im, ANCHO_MARCO)
        guardar(im, nombre, quality=90, alpha_quality=100)
        print("    proporción alto/ancho:", round(im.height / im.width, 4), "| geometría:", medir(im))


# tarjeta del arco 1: el papel se lleva al azul rey de la página (--marino, #1F40A3) con un brillo metalizado suave.
AZUL_REY = (31, 64, 163)
BRILLO_REY = (74, 112, 202)        # #4A70CA
SOMBRA_REY = (22, 42, 116)         # #162A74


def metalico(tam, base=AZUL_REY, brillo=BRILLO_REY, sombra=SOMBRA_REY):
    """Degradado diagonal metalizado (de arriba a la izquierda hacia abajo a la derecha): brillo en las esquinas y sombra en el
    centro, donde va el texto (así el texto crema y dorado nunca cae sobre el brillo). Se dibuja chico y se agranda: sale suave."""
    w, h = max(2, tam[0] // 10), max(2, tam[1] // 10)
    paradas = [(0, base), (.12, brillo), (.30, base), (.52, sombra), (.72, base), (.90, brillo), (1, base)]
    g = Image.new("RGB", (w, h))
    px = g.load()
    for y in range(h):
        for x in range(w):
            t = (x / w) * .6 + (y / h) * .4
            for (t0, c0), (t1, c1) in zip(paradas, paradas[1:]):
                if t <= t1:
                    k = (t - t0) / (t1 - t0)
                    px[x, y] = tuple(round(c0[i] + (c1[i] - c0[i]) * k) for i in range(3))
                    break
    return g.resize(tam, Image.BICUBIC)


def papel_liso(im, destino=None, relleno=None, tol_ini=14, tol_fin=46):
    """Deja el papel de la tarjeta de un color exacto y liso (sin el ruido de la IA); destino=None conserva el color que
    trae (la mediana del centro). Cerca del color del papel el relleno es total; entre el papel y los calados/dorados se
    mezcla poco a poco, así los bordes no se estropean. relleno: imagen (del mismo tamaño) que se usa en lugar del color liso, para
    un papel con degradado. Devuelve (imagen, color del papel)."""
    ancho, alto = im.size
    centro = im.crop((ancho * 2 // 5, alto * 2 // 5, ancho * 3 // 5, alto * 2 // 5 + 60))
    papel = tuple(sorted(c)[len(c) // 2] for c in zip(*centro.getdata()))          # mediana por canal
    destino = tuple(destino or papel)
    dif = ImageChops.lighter(ImageChops.lighter(
        ImageChops.difference(im.getchannel("R"), Image.new("L", im.size, papel[0])),
        ImageChops.difference(im.getchannel("G"), Image.new("L", im.size, papel[1]))),
        ImageChops.difference(im.getchannel("B"), Image.new("L", im.size, papel[2])))
    k = 255 / (tol_fin - tol_ini)
    peso = dif.point(lambda v: 255 if v <= tol_ini else 0 if v >= tol_fin else int((tol_fin - v) * k))
    print("    papel de la IA:", "#%02X%02X%02X" % papel, "-> #%02X%02X%02X" % destino)
    return Image.composite(relleno or Image.new("RGB", im.size, destino), im, peso), destino


def perfil_libre(im, destino):
    """Hueco para el texto: por filas, hasta dónde llegan los adornos de cada lado (x en unidades del ancho de la tarjeta).
    im debe tener el exterior en otro color que el papel. Se ignoran los abanicos del centro (arriba y abajo)."""
    W, H = im.size
    r, g, b = im.convert("RGB").split()
    lejos = lambda c: ImageChops.lighter(ImageChops.lighter(ImageChops.difference(r, Image.new("L", im.size, c[0])),
                                                            ImageChops.difference(g, Image.new("L", im.size, c[1]))),
                                         ImageChops.difference(b, Image.new("L", im.size, c[2]))).point(lambda v: 255 if v > 24 else 0)
    orn = ImageChops.multiply(lejos(destino), lejos((255, 0, 255))).load()
    izq, der = [], []
    for y in range(H):
        li = [x for x in range(0, int(W * .40)) if orn[x, y]]
        ri = [x for x in range(int(W * .60), W) if orn[x, y]]
        izq.append(max(li) / W if li else None)
        der.append(min(ri) / W if ri else None)
    def ventana(arr, f, v, w=0.03):
        vals = [x for x in arr[max(0, int((v - w) * W)):min(H, int((v + w) * W))] if x is not None]
        return round(f(vals), 3) if vals else None
    return [(round(v, 2), ventana(izq, max, v), ventana(der, min, v)) for v in [i * 0.1 for i in range(int(H / W / 0.1) + 1)]]


def procesar_papel_azul(src, nombre):
    """Tarjeta de papel azul con el exterior en verde croma: lleva el papel al azul rey con brillo metalizado, quita el verde y recorta."""
    orig = Image.open(src).convert("RGB")
    liso, papel = papel_liso(orig, AZUL_REY)                          # papel de un solo color: para medir el hueco del texto
    metal, _ = papel_liso(orig, AZUL_REY, relleno=metalico(orig.size))
    marco = ancho_a(recortar_arco(quitar_verde(metal)), ANCHO_MARCO)
    guardar(marco, nombre, quality=90, alpha_quality=100)
    print("    proporción alto/ancho:", round(marco.height / marco.width, 4))
    marco_liso = ancho_a(recortar_arco(quitar_verde(liso)), ANCHO_MARCO)
    plano = Image.new("RGB", marco_liso.size, (255, 0, 255))   # el exterior en otro color, para que el campo liso no se "conecte" con él
    plano.paste(marco_liso.convert("RGB"), (0, 0), marco_liso.getchannel("A"))
    print("    hueco del texto (v, x donde acaban los adornos de la izquierda, x donde empiezan los de la derecha), en anchos de la tarjeta:")
    for fila in perfil_libre(plano, papel):
        print("     ", fila)


def procesar_esquina(src):
    im = recortar(blanco_con_alfa(Image.open(src)))
    guardar(ancho_a(im, ANCHO_ESQUINA), "esquina", lossless=True)


def procesar_papel_picado(src):
    hoja = Image.open(src).convert("RGB")
    W, H = hoja.size
    banderas = []
    for fila in range(2):
        for col in range(3):
            celda = hoja.crop((col * W // 3, fila * H // 2, (col + 1) * W // 3, (fila + 1) * H // 2))
            banderas.append(recortar(blanco_con_alfa(celda), margen=2))
    ancho = max(b.width for b in banderas)
    alto = max(b.height for b in banderas)
    escala = ANCHO_BANDERA / ancho
    for i, b in enumerate(banderas, 1):
        lienzo = Image.new("RGBA", (ancho, alto), (255, 255, 255, 0))
        lienzo.paste(b, ((ancho - b.width) // 2, 0), b)          # colgadas de arriba y centradas
        lienzo = lienzo.resize((ANCHO_BANDERA, round(alto * escala)), Image.LANCZOS)
        guardar(lienzo, f"pp-{i}", lossless=True)


def procesar_iconos(src):
    hoja = Image.open(src).convert("RGB")
    W, H = hoja.size
    cw, ch = W // 4, H // 2
    dx, dy = round(cw * 0.04), round(ch * 0.04)               # margen para dejar fuera las líneas separadoras
    for i, nombre in enumerate(NOMBRES_ICONOS):
        fila, col = divmod(i, 4)
        celda = hoja.crop((col * cw + dx, fila * ch + dy, (col + 1) * cw - dx, (fila + 1) * ch - dy))
        if nombre in SIN_USO_ICONOS:
            continue
        ic = recortar(blanco_con_alfa(celda), margen=4)
        lado = max(ic.size)
        cuadro = Image.new("RGBA", (lado, lado), (255, 255, 255, 0))
        cuadro.paste(ic, ((lado - ic.width) // 2, (lado - ic.height) // 2), ic)
        guardar(cuadro.resize((LADO_ICONO, LADO_ICONO), Image.LANCZOS), f"ico-{nombre}", lossless=True)


def main():
    reprocesar = "--reprocesar" in sys.argv
    if not ARTE.exists():
        sys.exit(f"No existe {ARTE}")
    trabajos = [
        ("esquina-talavera", procesar_esquina),
        ("papel-picado", procesar_papel_picado),
        ("iconos", procesar_iconos),
    ]
    hechos = []
    src4 = abrir("arco-arabesco-2", reprocesar)
    if src4:
        print(f"- arco-arabesco-2 ({src4.name})")
        procesar_marco_abierto(src4, ARABESCO2_ALARGA)
        hechos.append(src4)
    src3 = abrir("arco-talavera", reprocesar)
    if src3:
        print(f"- arco-talavera ({src3.name})")
        procesar_papel_azul(src3, "arco-talavera")
        hechos.append(src3)
    for nombre, fn in trabajos:
        src = abrir(nombre, reprocesar)
        if not src:
            print(f"- {nombre}: no hay imagen (se omite)")
            continue
        print(f"- {nombre} ({src.name})")
        fn(src)
        hechos.append(src)
    if not reprocesar and hechos:
        ORIGINALES.mkdir(exist_ok=True)
        (ORIGINALES / ".gitignore").write_text("*\n!.gitignore\n")
        for src in hechos:
            shutil.move(str(src), str(ORIGINALES / src.name))
        print(f"Originales movidos a {ORIGINALES.relative_to(Path(__file__).resolve().parents[3])}/ (ignorados por git)")


if __name__ == "__main__":
    main()
