"""Tiimien pelipaidat: pelit/paidat/<malli>.png -> apps/web/src/leiri/paidat/<tiimin tunnus>.webp.

Käyttö: python apps/web/scripts/paidat.py   (tarvitsee Pillow- ja numpy-kirjastot)
Mallit: plain (sininen, vaalea kaulus ja hihansuut), sleeves (punainen, valkoiset hihat), stripes (puna-valkoraidat)
ja dual (punainen ja sininen puolisko).
Muut värit tehdään värjäämällä mallin pääväri (plain: sininen, stripes: punainen) ja vaaleat osat (plain: somisteet,
stripes: joka toinen raita). Varjot, laskokset ja vaakuna säilyvät.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

J = Path(__file__).resolve().parents[3]
LAHDE, ULOS = J / 'pelit/paidat', J / 'apps/web/src/leiri/paidat'
KOKO = 256
# tiimi: (malli, päävärin tilalle, vaaleiden osien tilalle); None = sellaisenaan
PAIDAT = {
    'punainen': ('sleeves', None, None),
    'sininen': ('plain', None, None),
    'raidalliset': ('stripes', None, None),
    'sinimusta': ('stripes', (24, 92, 190), (38, 40, 48)),
    'sinivalkoinen': ('stripes', (116, 184, 226), None),
    'blaugrana': ('dual', None, None),
    'keltainen': ('plain', (250, 204, 21), (34, 32, 30)),
    'valkoinen': ('plain', (232, 229, 220), (184, 148, 62)),
    'vaaleansininen': ('plain', (125, 190, 232), None),
    'pinkki': ('plain', (240, 152, 188), (40, 36, 42)),
}
# mallin pääväri (sävyt asteina)
PAAVARI = {'plain': lambda s: (s > 180) & (s < 265), 'stripes': lambda s: (s < 24) | (s > 330)}
# alue, jolta vaakuna löytyy (osuus kuvan leveydestä ja korkeudesta): itse kilpeä ei värjätä
VAAKUNA = (0.54, 0.25, 0.69, 0.43)


def sumea(x, alku, loppu):
    """0 alle alun, 1 yli lopun ja liukuma välissä."""
    return np.clip((x - alku) / (loppu - alku), 0, 1)


def kupera(pisteet):
    """Pisteiden kupera verho (Andrew'n menetelmä)."""
    def puoli(ps):
        v = []
        for p in ps:
            while len(v) > 1 and (v[-1][0] - v[-2][0]) * (p[1] - v[-2][1]) - (v[-1][1] - v[-2][1]) * (p[0] - v[-2][0]) <= 0:
                v.pop()
            v.append(p)
        return v[:-1]
    ps = sorted(set(pisteet))
    return puoli(ps) + puoli(ps[::-1])


def kilpi(savy, kyll):
    """Vaakunan muoto: kullanväristen pisteiden ympärille piirretty alue reunoineen."""
    h, w = savy.shape
    x0, y0, x1, y1 = (int(k * m) for k, m in zip(VAAKUNA, (w, h, w, h)))
    kulta = (savy[y0:y1, x0:x1] > 25) & (savy[y0:y1, x0:x1] < 60) & (kyll[y0:y1, x0:x1] > 0.35)
    y, x = np.nonzero(kulta)
    maski = Image.new('L', (w, h))
    ImageDraw.Draw(maski).polygon(kupera(list(zip((x + x0).tolist(), (y + y0).tolist()))), fill=255)
    return np.asarray(maski.filter(ImageFilter.MaxFilter(13))) > 0


def varjaa(pinta, lum, mitta, vari, peite):
    """Uusi väri samoilla valoilla ja varjoilla: mitta on kirkkaus, joka vastaa väriä sellaisenaan."""
    suhde = np.clip(lum / mitta, 0.3, 1.6)[..., None]
    v = np.array(vari, float)
    uusi = np.where(suhde <= 1, v * suhde, v + (255 - v) * (suhde - 1) * 0.6)
    return pinta + (np.clip(uusi, 0, 255) - pinta) * peite[..., None]


def tee(malli, runko, somiste):
    kuva = np.asarray(Image.open(LAHDE / f'{malli}.png').convert('RGBA'), float)
    rgb, a = kuva[..., :3].copy(), kuva[..., 3]
    hsv = np.asarray(Image.fromarray(rgb.astype('uint8')).convert('HSV'), float)
    savy, kyll, arvo = hsv[..., 0] * 360 / 255, hsv[..., 1] / 255, hsv[..., 2] / 255
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    if runko:
        muu = ~kilpi(savy, kyll)
        paa = sumea(kyll, 0.18, 0.4) * PAAVARI[malli](savy) * muu
        vaalea = (1 - sumea(kyll, 0.18, 0.4)) * sumea(arvo, 0.4, 0.65) * muu * (a > 0)
        if somiste:
            rgb = varjaa(rgb, lum, np.percentile(lum[(vaalea > 0.8) & (a > 250)], 70), somiste, vaalea)
        rgb = varjaa(rgb, lum, np.median(lum[(paa > 0.8) & (a > 250)]), runko, paa)
    i = Image.fromarray(np.dstack([rgb, a]).clip(0, 255).astype('uint8'))
    i = i.crop(i.getchannel('A').point(lambda x: 255 if x > 40 else 0).getbbox())
    s = max(i.size)
    nelio = Image.new('RGBA', (s, s))
    nelio.paste(i, ((s - i.width) // 2, (s - i.height) // 2))
    nelio = nelio.convert('RGBa')
    nelio.thumbnail((KOKO, KOKO), Image.LANCZOS)
    return nelio.convert('RGBA')


ULOS.mkdir(parents=True, exist_ok=True)


def talleta(tunnus):
    kohde = ULOS / f'{tunnus}.webp'
    tee(*PAIDAT[tunnus]).save(kohde, quality=82, method=6)
    return f'{kohde.name} {kohde.stat().st_size // 1024} kt'


with ThreadPoolExecutor(4) as p:
    print(*p.map(talleta, PAIDAT), sep='\n')
