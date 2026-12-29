"""Kuvien yhteinen siistiminen: roskapisteet ja tyhjät reunat pois, neliöksi ja oikeaan kokoon."""
import numpy as np
from PIL import Image, ImageFilter

PIENIN = 14  # tätä pienempi irrallinen piste (512 pisteen kuvassa) on roskaa


def roskat(a: Image.Image) -> Image.Image:
    """Maski, josta puuttuvat irralliset pikkupisteet. Ohuet viivat (köydet, langat) ja kuplat säilyvät."""
    n = 512
    # suurin arvo jokaisesta ruudusta: ohutkin viiva pysyy yhtenäisenä
    on = np.asarray(a.filter(ImageFilter.MaxFilter(5)).resize((n, n), Image.BOX)) > 40
    maski, nahty = np.zeros((n, n), 'uint8'), ~on
    for y, x in zip(*np.nonzero(on)):
        if nahty[y, x]: continue
        nahty[y, x] = True
        alue, i = [(y, x)], 0
        while i < len(alue):
            p, q = alue[i]; i += 1
            for v in range(max(0, p - 1), min(n, p + 2)):
                for w in range(max(0, q - 1), min(n, q + 2)):
                    if not nahty[v, w]: nahty[v, w] = True; alue.append((v, w))
        if len(alue) >= PIENIN:
            for p, q in alue: maski[p, q] = 255
    return Image.fromarray(maski).filter(ImageFilter.MaxFilter(3)).resize(a.size, Image.NEAREST)


def siisti(i: Image.Image, koko: int) -> Image.Image:
    """Läpinäkyvän taustan roskapisteet pois, tyhjät reunat pois ja neliöksi."""
    i = i.convert('RGBA')
    if min(i.size) > 1500: i = i.convert('RGBa').reduce(2).convert('RGBA')
    a = i.getchannel('A')
    if a.getextrema()[0] < 40:
        n = np.asarray(a).copy(); n[(np.asarray(roskat(a)) == 0) | (n < 16)] = 0
        i.putalpha(Image.fromarray(n))
        b = i.getchannel('A').point(lambda x: 255 if x > 40 else 0).getbbox()
        if b: i = i.crop(b)
        s = max(i.size)
        nelio = Image.new('RGBA', (s, s)); nelio.paste(i, ((s - i.width) // 2, (s - i.height) // 2)); i = nelio
    else:
        s = min(i.size); i = i.crop(((i.width - s) // 2, (i.height - s) // 2, (i.width + s) // 2, (i.height + s) // 2))
    i = i.convert('RGBa'); i.thumbnail((koko, koko), Image.LANCZOS)
    return i.convert('RGBA')
