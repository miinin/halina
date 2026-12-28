"""Koodikuvat-pelin kuvat: pelit/koodikuvat/<nimi>.png -> apps/web/src/assets/koodikuvat/<nimi>.webp ja lista pelille.

Käyttö: python apps/web/scripts/koodikuvat.py   (tarvitsee Pillow- ja numpy-kirjastot; vain uudet ja muuttuneet kuvat tehdään)
Nimi saa olla mikä tahansa (1.png, 2.png...). Läpinäkyvä tausta on paras, mutta myös kuva taustoineen käy.
Peli tulee valikkoon itsestään, kun kuvia on vähintään 20.
"""
import re
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

J = Path(__file__).resolve().parents[3]
LAHDE, ULOS = J / 'pelit/koodikuvat', J / 'apps/web/src/assets/koodikuvat'
LISTA = J / 'packages/engine/src/koodikuvat.ts'
KOKO = 420
PIENIN = 14  # tätä pienempi irrallinen piste (512 pisteen kuvassa) on roskaa
tunnus = lambda s: re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()).strip('-')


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


def siisti(i: Image.Image) -> Image.Image:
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
    i = i.convert('RGBa'); i.thumbnail((KOKO, KOKO), Image.LANCZOS)
    return i.convert('RGBA')


def tee(tyo: tuple[Path, Path]) -> str | None:
    f, kohde = tyo
    try:
        siisti(Image.open(f)).save(kohde, quality=80, method=6)
    except Exception as e:  # tiedosto on vielä kopioitumassa
        return f'KESKEN {f.name} {e}'
    print(f.name, '->', kohde.name, kohde.stat().st_size // 1024, 'kt')


ULOS.mkdir(parents=True, exist_ok=True)
nimet: dict[str, Path] = {}
for f in sorted(LAHDE.glob('*.*'), key=lambda f: [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', f.stem.lower())]):
    if f.suffix.lower() not in ('.png', '.webp', '.jpg', '.jpeg'): continue
    t = tunnus(f.stem)
    if not t or t in nimet: print('OHITETTU (sama nimi)', f.name); continue
    nimet[t] = f
# muutama kuva kerrallaan: alkuperäiset ovat isoja
uudet = [(f, ULOS / f'{t}.webp') for t, f in nimet.items() if not (ULOS / f'{t}.webp').exists() or (ULOS / f'{t}.webp').stat().st_mtime < f.stat().st_mtime]
with ThreadPoolExecutor(4) as p:
    for (f, _), virhe in zip(uudet, p.map(tee, uudet)):
        if virhe: print(virhe); nimet.pop(tunnus(f.stem))
for vanha in ULOS.glob('*.webp'):
    if vanha.stem not in nimet: vanha.unlink(); print('poistettu', vanha.name)
s = LISTA.read_text(encoding='utf-8')
LISTA.write_text(re.sub(r'= \[.*?\];', '= [' + ', '.join(f"'{n}'" for n in nimet) + '];', s, flags=re.S), encoding='utf-8', newline='\n')
print(f'kuvia {len(nimet)}/20' + ('' if len(nimet) >= 20 else ': peli tulee valikkoon, kun kuvia on 20'))
