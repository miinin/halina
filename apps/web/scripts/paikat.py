"""Pienentää Vakoojan paikkojen kuvat: vakooja/<tunnus>.jpeg -> apps/web/src/assets/paikat/<tunnus>.webp

Käyttö: python apps/web/scripts/paikat.py [tunnus ...]   (tarvitsee Pillow-kirjaston; ilman tunnuksia kaikki kuvat)
Tunnukset ja ohje: apps/web/src/assets/paikat/LUEMINUT.md
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

JUURI = Path(__file__).resolve().parents[3]
ULOS = JUURI / 'apps/web/src/assets/paikat'
RIVIT = (JUURI / 'packages/content/src/packs/uudet.ts').read_text(encoding='utf-8').split('PAIKAT_RIVIT = `')[1].split('`;')[0]
TUNNUKSET = [r.split('|')[0] for r in RIVIT.strip().splitlines()]
# vakoojan oma kortti ei ole paikka, mutta kuva tehdään samalla tavalla
TUNNUKSET.append('vakooja')
VAIN = set(sys.argv[1:])


# Kylteistä poistettavat sanat: alue osuuksina kuvasta (vasen, ylä, oikea, ala). Alue täytetään kyltin omalla värillä.
PEITA = {'satama': (0.408, 0.0745, 0.592, 0.1055)}


# Kyltti ulottuu valkoisen reunuksen päälle: reunusta ei leikata, vaan se värjätään.
REUNUS = {'ruotsinlaivanyokerho': (38, 34, 58)}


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


def peita(k: Image.Image, alue: tuple[float, float, float, float]) -> Image.Image:
    """Liukuväri alueen ylä- ja alareunan väristä: puupinta jatkuu tekstin kohdalla."""
    x0, y0, x1, y1 = (int(a * b) for a, b in zip(alue, (k.width, k.height, k.width, k.height)))
    px = k.load()
    for x in range(x0, x1):
        def reuna(ys):
            varit = sorted((px[min(k.width - 1, max(0, x + d)), y] for d in range(-14, 15, 2) for y in ys), key=sum)
            return varit[len(varit) // 2]
        a, b = reuna((y0, y0 + 2)), reuna((y1, y1 - 2))
        for y in range(y0, y1):
            t = (y - y0) / (y1 - y0)
            px[x, y] = tuple(round(p + (q - p) * t) for p, q in zip(a, b))
    return k


for f in sorted((JUURI / 'vakooja').iterdir()):
    if f.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.webp'):
        continue
    t = tunnus(f.stem)
    if t not in TUNNUKSET:
        print('TUNTEMATON NIMI, ohitettiin:', f.name)
        continue
    if VAIN and t not in VAIN:
        continue
    k = Image.open(f).convert('RGB')
    if t in REUNUS:
        k = k.crop((int(k.width * 0.012), int(k.height * 0.012), int(k.width * 0.988), int(k.height * 0.988)))
        for kulma in ((0, 0), (k.width - 1, 0), (0, k.height - 1), (k.width - 1, k.height - 1)):
            ImageDraw.floodfill(k, kulma, REUNUS[t], thresh=90)
    else:
        k = ilman_kehysta(k)
    if t in PEITA:
        k = peita(k, PEITA[t])
    # koko kuva kyltteineen, aina 3:4: puhelimessa kuva täyttää ruudun leveyden, televisiossa kaksi riviä
    k = ImageOps.fit(k, (900, 1200), Image.LANCZOS)
    k.save(ULOS / f'{t}.webp', quality=76, method=6)
    print(f'{t}.webp', k.size, (ULOS / f'{t}.webp').stat().st_size // 1024, 'kt')
puuttuu = [t for t in TUNNUKSET if not (ULOS / f'{t}.webp').exists()]
print(len(TUNNUKSET) - len(puuttuu), '/', len(TUNNUKSET), 'kuvaa. Puuttuu:', ', '.join(puuttuu) or 'ei mitään')
