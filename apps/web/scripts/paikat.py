"""Pienentää Vakoojan paikkojen kuvat: vakooja/<tunnus>.jpeg -> apps/web/src/assets/paikat/<tunnus>.webp

Käyttö: python apps/web/scripts/paikat.py   (tarvitsee Pillow-kirjaston)
Tunnukset ja ohje: apps/web/src/assets/paikat/LUEMINUT.md
"""
import re
from pathlib import Path

from PIL import Image

JUURI = Path(__file__).resolve().parents[3]
ULOS = JUURI / 'apps/web/src/assets/paikat'
RIVIT = (JUURI / 'packages/content/src/packs/uudet.ts').read_text(encoding='utf-8').split('PAIKAT_RIVIT = `')[1].split('`;')[0]
TUNNUKSET = [r.split('|')[0] for r in RIVIT.strip().splitlines()]


# Nimibannerin alareuna osuutena kuvan korkeudesta. Peli kirjoittaa nimen itse, joten banneri veisi vain tilaa.
BANNERI = 0.19
BANNERIT = {'huoltoasemankahvio': 0.235}


def tunnus(nimi: str) -> str:
    return re.sub(r'[^a-z0-9]', '', nimi.lower().translate(str.maketrans('äöå', 'aoa')))


def ilman_kehysta(k: Image.Image) -> Image.Image:
    """Osassa kuvista on valkoinen reunus: leikataan se pois."""
    w, h = k.size
    reuna = [k.getpixel((3, int(h * y))) for y in (0.3, 0.5, 0.7)]
    if all(min(p) > 245 for p in reuna):
        dx, dy = int(w * 0.055), int(h * 0.042)
        k = k.crop((dx, dy, w - dx, h - dy))
    return k


for f in sorted((JUURI / 'vakooja').iterdir()):
    if f.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.webp'):
        continue
    t = tunnus(f.stem)
    if t not in TUNNUKSET:
        print('TUNTEMATON NIMI, ohitettiin:', f.name)
        continue
    k = ilman_kehysta(Image.open(f).convert('RGB'))
    k = k.crop((0, int(k.height * BANNERIT.get(t, BANNERI)), k.width, k.height))
    k.thumbnail((600, 800), Image.LANCZOS)
    k.save(ULOS / f'{t}.webp', quality=78, method=6)
    print(f'{t}.webp', k.size, (ULOS / f'{t}.webp').stat().st_size // 1024, 'kt')
puuttuu = [t for t in TUNNUKSET if not (ULOS / f'{t}.webp').exists()]
print(len(TUNNUKSET) - len(puuttuu), '/', len(TUNNUKSET), 'kuvaa. Puuttuu:', ', '.join(puuttuu) or 'ei mitään')
