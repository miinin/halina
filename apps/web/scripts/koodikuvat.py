"""Kuvaoperaatio-pelin kuvat: pelit/koodikuvat/<nimi>.png -> apps/web/src/assets/koodikuvat/<nimi>.webp ja lista pelille.

Käyttö: python apps/web/scripts/koodikuvat.py   (tarvitsee Pillow- ja numpy-kirjastot; vain uudet ja muuttuneet kuvat tehdään)
Nimi saa olla mikä tahansa (1.png, 2.png...). Läpinäkyvä tausta on paras, mutta myös kuva taustoineen käy.
Peli tulee valikkoon itsestään, kun kuvia on vähintään 20.
"""
import re
import sys
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from kuvasiistija import siisti  # noqa: E402

J = Path(__file__).resolve().parents[3]
LAHDE, ULOS = J / 'pelit/koodikuvat', J / 'apps/web/src/assets/koodikuvat'
LISTA = J / 'packages/engine/src/koodikuvat.ts'
KOKO = 420
# koko ruudun kuva puhelimessa: haetaan vasta, kun pelaaja avaa kuvan isona
ISOT, ISO = ULOS / 'isot', 840
tunnus = lambda s: re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()).strip('-')


vanhentunut = lambda f, kohde: not kohde.exists() or kohde.stat().st_mtime < f.stat().st_mtime


def tee(tyo: tuple[Path, Path]) -> str | None:
    f, kohde = tyo
    try:
        iso = siisti(Image.open(f), ISO)
        iso.save(ISOT / kohde.name, quality=62, method=6)
        pieni = iso.convert('RGBa'); pieni.thumbnail((KOKO, KOKO), Image.LANCZOS)
        if vanhentunut(f, kohde): pieni.convert('RGBA').save(kohde, quality=80, method=6)
    except Exception as e:  # tiedosto on vielä kopioitumassa
        return f'KESKEN {f.name} {e}'
    print(f.name, '->', kohde.name, kohde.stat().st_size // 1024, 'kt')


ISOT.mkdir(parents=True, exist_ok=True)
nimet: dict[str, Path] = {}
for f in sorted(LAHDE.glob('*.*'), key=lambda f: [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', f.stem.lower())]):
    if f.suffix.lower() not in ('.png', '.webp', '.jpg', '.jpeg'): continue
    t = tunnus(f.stem)
    if not t or t in nimet: print('OHITETTU (sama nimi)', f.name); continue
    nimet[t] = f
# muutama kuva kerrallaan: alkuperäiset ovat isoja
uudet = [(f, ULOS / f'{t}.webp') for t, f in nimet.items() if vanhentunut(f, ULOS / f'{t}.webp') or vanhentunut(f, ISOT / f'{t}.webp')]
with ThreadPoolExecutor(4) as p:
    for (f, _), virhe in zip(uudet, p.map(tee, uudet)):
        if virhe: print(virhe); nimet.pop(tunnus(f.stem))
for vanha in [*ULOS.glob('*.webp'), *ISOT.glob('*.webp')]:
    if vanha.stem not in nimet: vanha.unlink(); print('poistettu', vanha.name)
s = LISTA.read_text(encoding='utf-8')
LISTA.write_text(re.sub(r'= \[.*?\];', '= [' + ', '.join(f"'{n}'" for n in nimet) + '];', s, flags=re.S), encoding='utf-8', newline='\n')
print(f'kuvia {len(nimet)}/20' + ('' if len(nimet) >= 20 else ': peli tulee valikkoon, kun kuvia on 20'))
