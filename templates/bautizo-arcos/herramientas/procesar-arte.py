#!/usr/bin/env python3
"""
Procesa las imágenes de resources/arte/ para el template Arcos.

Uso (desde cualquier carpeta):
    python3 templates/bautizo-arcos/herramientas/procesar-arte.py

Qué hace:
  - Busca en resources/arte/ archivos PNG o JPG con el nombre de cada adorno:
        paloma  olivo  esquina  floron  cruz  concha  nubes  rayos
        arco-roseton  arco-encaje  angelito  espiritu  vela  biblia  manos
        regalo  ropa  zapato
    (y las texturas a color:  papel  foil)
  - Adornos (arte blanco sobre fondo negro): el negro se vuelve transparente, se
    recortan los márgenes vacíos y se guarda <nombre>.webp en blanco con
    transparencia. La página lo pinta después del color que toque (oro metálico
    o hueso). Si la imagen viene negra sobre fondo blanco, se invierte sola.
  - Texturas (papel, foil): se reducen y se guardan como <nombre>.webp.
  - Animaciones (paloma.gif: arte blanco sobre negro, aleteando): se convierten en una
    hoja de 30 cuadros con transparencia, resources/arte/paloma-vuelo.webp (6 columnas x
    5 filas). La página la recorre cuadro por cuadro y la pinta del color que toque, igual
    que los demás adornos. Si el GIF trae otro número de cuadros, se remuestrea a 30.
  - Los originales se mueven a resources/arte/originales/.
  - Con --reprocesar también se vuelven a procesar los de originales/ (por si
    cambias los tamaños de abajo).

Requiere Pillow:  python3 -m pip install pillow
"""
import math
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageOps, ImageSequence

ARTE = Path(__file__).resolve().parent.parent / "resources" / "arte"
ORIGINALES = ARTE / "originales"

ADORNOS = ["paloma", "olivo", "esquina", "floron", "cruz", "concha", "nubes", "rayos",
           "arco-roseton", "arco-encaje", "angelito", "espiritu", "vela", "biblia", "manos",
           "regalo", "ropa", "zapato"]
TEXTURAS = ["papel", "foil"]
SUAVES = {"nubes", "rayos"}          # con degradados suaves: no se recortan los márgenes
TAMANO = {"esquina": 560, "floron": 800, "concha": 420, "olivo": 800, "rayos": 720,
          "arco-roseton": 720, "arco-encaje": 720, "papel": 1024, "foil": 1024}   # el resto: 800
EXTENSIONES = (".png", ".jpg", ".jpeg")
ANIMADOS = {"paloma": "paloma-vuelo"}      # <nombre>.gif -> <destino>.webp (hoja de cuadros)
FRAMES, COLUMNAS, ANCHO_CUADRO = 30, 6, 200   # la hoja y el CSS (aletea) deben coincidir


def encuentra(nombre, carpetas, extensiones=EXTENSIONES):
    for carpeta in carpetas:
        for ext in extensiones:
            for cand in (carpeta / f"{nombre}{ext}", carpeta / f"{nombre}{ext.upper()}"):
                if cand.exists():
                    return cand
    return None


def a_transparente(im, nombre):
    """Blanco sobre negro -> blanco con transparencia (la luminosidad pasa a ser el alfa)."""
    gris = im.convert("L")
    w, h = gris.size
    esquinas = [gris.getpixel(p) for p in ((2, 2), (w - 3, 2), (2, h - 3), (w - 3, h - 3))]
    if sum(esquinas) / 4 > 128:                      # negro sobre blanco: se invierte
        gris = ImageOps.invert(gris)
    gris = ImageOps.autocontrast(gris, cutoff=(0, 0.3))
    alfa = gris.point(lambda v: 0 if v < 12 else min(255, int((v - 12) * 255 / 243 * 1.06)))
    if nombre not in SUAVES:
        caja = alfa.point(lambda v: 255 if v > 24 else 0).getbbox()
        if caja:
            m = int(max(caja[2] - caja[0], caja[3] - caja[1]) * 0.02)
            caja = (max(0, caja[0] - m), max(0, caja[1] - m), min(w, caja[2] + m), min(h, caja[3] + m))
            alfa = alfa.crop(caja)
    blanco = Image.new("L", alfa.size, 255)
    return Image.merge("RGBA", (blanco, blanco, blanco, alfa))


def gif_a_hoja(origen):
    """GIF blanco sobre negro -> hoja de FRAMES cuadros (blanco con transparencia)."""
    gif = Image.open(origen)
    cuadros = [f.convert("L").copy() for f in ImageSequence.Iterator(gif)]
    if sum(cuadros[0].getpixel(p) for p in ((2, 2), (cuadros[0].width - 3, 2))) / 2 > 128:
        cuadros = [ImageOps.invert(c) for c in cuadros]                  # negro sobre blanco
    n = len(cuadros)
    cuadros = [cuadros[round(i * (n - 1) / (FRAMES - 1))] for i in range(FRAMES)]
    # un corte alto de luminosidad deja fuera las manchas oscuras que deja la IA entre cuadros
    alfas = [c.point(lambda v: 0 if v < 40 else min(255, int((v - 40) * 255 / 150))) for c in cuadros]
    cajas = [a.point(lambda v: 255 if v > 30 else 0).getbbox() for a in alfas]
    cajas = [c for c in cajas if c]
    x0, y0 = min(c[0] for c in cajas), min(c[1] for c in cajas)
    x1, y1 = max(c[2] for c in cajas), max(c[3] for c in cajas)
    m = int(max(x1 - x0, y1 - y0) * 0.015)
    caja = (max(0, x0 - m), max(0, y0 - m), min(gif.width, x1 + m), min(gif.height, y1 + m))
    ancho = ANCHO_CUADRO
    alto = round(ancho * (caja[3] - caja[1]) / (caja[2] - caja[0]))
    filas = math.ceil(FRAMES / COLUMNAS)
    hoja = Image.new("RGBA", (COLUMNAS * ancho, filas * alto), (255, 255, 255, 0))
    blanco = Image.new("L", (ancho, alto), 255)
    for i, a in enumerate(alfas):
        a = a.crop(caja).resize((ancho, alto), Image.LANCZOS)
        hoja.paste(Image.merge("RGBA", (blanco, blanco, blanco, a)), ((i % COLUMNAS) * ancho, (i // COLUMNAS) * alto))
    return hoja, (ancho, alto)


def reduce(im, maximo):
    if max(im.size) > maximo:
        k = maximo / max(im.size)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    return im


def main():
    if not ARTE.exists():
        sys.exit(f"No existe {ARTE}")
    ORIGINALES.mkdir(exist_ok=True)
    carpetas = [ARTE] + ([ORIGINALES] if "--reprocesar" in sys.argv else [])
    hechos = []
    for nombre in ADORNOS + TEXTURAS:
        origen = encuentra(nombre, carpetas)
        if not origen:
            continue
        im = Image.open(origen)
        salida = ARTE / f"{nombre}.webp"
        if nombre in TEXTURAS:
            im = reduce(im.convert("RGB"), TAMANO.get(nombre, 1024))
            im.save(salida, "WEBP", quality=82, method=6)
        else:
            im = reduce(a_transparente(im, nombre), TAMANO.get(nombre, 800))
            im.save(salida, "WEBP", quality=80, alpha_quality=65 if nombre in SUAVES else 82, method=6)
        if origen.parent == ARTE:
            shutil.move(str(origen), str(ORIGINALES / origen.name))
        hechos.append((nombre, im.size, salida.stat().st_size // 1024))
    for nombre, destino in ANIMADOS.items():
        origen = encuentra(nombre, carpetas, (".gif",))
        if not origen:
            continue
        hoja, cuadro = gif_a_hoja(origen)
        salida = ARTE / f"{destino}.webp"
        hoja.save(salida, "WEBP", quality=80, alpha_quality=70, method=6)
        if origen.parent == ARTE:
            shutil.move(str(origen), str(ORIGINALES / origen.name))
        hechos.append((destino, hoja.size, salida.stat().st_size // 1024))
        print(f"  ({destino}: {FRAMES} cuadros de {cuadro[0]}x{cuadro[1]}, {COLUMNAS} columnas)")
    if not hechos:
        print("No encontré imágenes nuevas (PNG, JPG o GIF con el nombre del adorno) en", ARTE)
        return
    for nombre, tam, kb in hechos:
        print(f"  {nombre:14} {tam[0]}x{tam[1]}  {kb} KB")
    print(f"Listo: {len(hechos)} imagen(es). Los originales quedaron en {ORIGINALES}")


if __name__ == "__main__":
    main()
