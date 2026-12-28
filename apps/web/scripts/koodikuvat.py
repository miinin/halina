"""Koodikuvat-pelin kuvat: pelit/koodikuvat/<nimi>.png -> apps/web/src/assets/koodikuvat/<nimi>.webp ja lista pelille.

Käyttö: python apps/web/scripts/koodikuvat.py   (tarvitsee Pillow- ja numpy-kirjastot; vain uudet ja muuttuneet kuvat tehdään)
Nimi saa olla mikä tahansa (1.png, 2.png...). Läpinäkyvä tausta on paras, mutta myös kuva taustoineen käy.
Peli tulee valikkoon itsestään, kun kuvia on vähintään 20.
"""
import re
import unicodedata
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

J = Path(__file__).resolve().parents[3]
LAHDE, ULOS = J / 'pelit/koodikuvat', J / 'apps/web/src/assets/koodikuvat'
LISTA = J / 'packages/engine/src/koodikuvat.ts'
KOKO = 420
tunnus = lambda s: re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()).strip('-')


def siisti(i: Image.Image) -> Image.Image:
    """Läpinäkyvän taustan roskapisteet pois, tyhjät reunat pois ja neliöksi."""
    i = i.convert('RGBA')
    a = i.getchannel('A')
    if a.getextrema()[0] < 40:
        # vain riittävän isot yhtenäiset alueet jäävät: maski kutistetaan ja kasvatetaan takaisin hieman suurempana
        pieni = a.resize((512, 512), Image.BOX).point(lambda x: 255 if x > 90 else 0)
        maski = pieni.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(15)).resize(i.size, Image.BILINEAR)
        n = np.asarray(a).astype(int)
        n[(np.asarray(maski) < 128) | (n < 24)] = 0
        i.putalpha(Image.fromarray(n.astype('uint8')))
        b = i.getchannel('A').point(lambda x: 255 if x > 40 else 0).getbbox()
        if b: i = i.crop(b)
        s = max(i.size)
        nelio = Image.new('RGBA', (s, s)); nelio.paste(i, ((s - i.width) // 2, (s - i.height) // 2)); i = nelio
    else:
        s = min(i.size); i = i.crop(((i.width - s) // 2, (i.height - s) // 2, (i.width + s) // 2, (i.height + s) // 2))
    i = i.convert('RGBa'); i.thumbnail((KOKO, KOKO), Image.LANCZOS)
    return i.convert('RGBA')


ULOS.mkdir(parents=True, exist_ok=True)
nimet: dict[str, Path] = {}
for f in sorted(LAHDE.glob('*.*'), key=lambda f: [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', f.stem.lower())]):
    if f.suffix.lower() not in ('.png', '.webp', '.jpg', '.jpeg'): continue
    t = tunnus(f.stem)
    if not t or t in nimet: print('OHITETTU (sama nimi)', f.name); continue
    kohde = ULOS / f'{t}.webp'
    if not kohde.exists() or kohde.stat().st_mtime < f.stat().st_mtime:
        try:
            siisti(Image.open(f)).save(kohde, quality=80, method=6)
        except Exception as e:  # tiedosto on vielä kopioitumassa
            print('KESKEN', f.name, e); continue
        print(f.name, '->', kohde.name, kohde.stat().st_size // 1024, 'kt')
    nimet[t] = f
for vanha in ULOS.glob('*.webp'):
    if vanha.stem not in nimet: vanha.unlink(); print('poistettu', vanha.name)
s = LISTA.read_text(encoding='utf-8')
LISTA.write_text(re.sub(r'= \[.*?\];', '= [' + ', '.join(f"'{n}'" for n in nimet) + '];', s, flags=re.S), encoding='utf-8', newline='\n')
print(f'kuvia {len(nimet)}/20' + ('' if len(nimet) >= 20 else ': peli tulee valikkoon, kun kuvia on 20'))
