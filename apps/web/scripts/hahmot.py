"""Pelaajien hahmot: pelit/hahmot/<nimi>.png -> apps/web/src/assets/hahmot/<nimi>.webp (iso) ja hahmot/pieni/<nimi>.webp.

Käyttö: python apps/web/scripts/hahmot.py   (tarvitsee Pillow- ja numpy-kirjastot)
Nimet ovat tiedostossa apps/web/src/lib/hahmot.ts (kettu, hauki, saunatonttu...). Hahmot tulevat peliin, kun jokaisella on kuva.
"""
import re
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from kuvasiistija import siisti  # noqa: E402

J = Path(__file__).resolve().parents[3]
LAHDE, ULOS = J / 'pelit/hahmot', J / 'apps/web/src/assets/hahmot'
NIMET = re.findall(r"kuva: '([a-z]+)'", (J / 'apps/web/src/lib/hahmot.ts').read_text('utf-8'))

(ULOS / 'pieni').mkdir(parents=True, exist_ok=True)
loydetyt = {f.stem.lower().replace('ö', 'o').replace('ä', 'a'): f for f in LAHDE.glob('*.*')} if LAHDE.is_dir() else {}
for n in NIMET:
    if n not in loydetyt:
        print('PUUTTUU', n)
        continue
    i = siisti(Image.open(loydetyt[n]), 360)
    i.save(ULOS / f'{n}.webp', quality=80, method=6)
    i.resize((120, 120), Image.LANCZOS).save(ULOS / 'pieni' / f'{n}.webp', quality=82, method=6)
print(sum(n in loydetyt for n in NIMET), '/', len(NIMET), 'hahmoa; ylimääräisiä:', sorted(set(loydetyt) - set(NIMET)))
