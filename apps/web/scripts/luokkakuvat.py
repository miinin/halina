"""Muksuille-luokan tarrakuva: apps/web/src/leiri/logot/luokka-lapset.webp (muut luokat käyttävät kokoelmien logoja)

Kuva koostetaan pelin omista hahmoista samaan tarratyyliin kuin logot (tumma ääriviiva, valkoinen reuna).
Oman kuvan voi antaa tiedostona pelit/luokat/lapset.png, jolloin se korvaa koosteen.
Aja: python apps/web/scripts/luokkakuvat.py
"""
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

J = Path(__file__).resolve().parents[3]
KUVAT, LOGOT, OMAT = J / 'apps/web/src/leiri/kuvat', J / 'apps/web/src/leiri/logot', J / 'pelit/luokat'
W, H = 1000, 760  # piirtoalusta; valmis kuva rajataan sisältöön ja pienennetään
TUMMA = (20, 30, 40)
KELTA, KORAL, TURKOOSI, VIHREA = (255, 190, 60), (236, 96, 76), (66, 178, 212), (112, 190, 96)


def hahmo(nimi, ilme, vari, korkeus, peili=False):
    """Hahmo värjätyllä paidalla ja pyöristetyllä alareunalla."""
    k = Image.open(KUVAT / f'{nimi}-{ilme}.webp').convert('RGBA')
    asu = Image.open(KUVAT / f'{nimi}-{ilme}-asu.webp').convert('RGBA').getchannel('A')
    varjatty = ImageChops.multiply(k.convert('RGB'), Image.new('RGB', k.size, vari))
    ulos = Image.composite(varjatty, k.convert('RGB'), asu).convert('RGBA')
    pyorea = Image.new('L', k.size, 0)
    d = ImageDraw.Draw(pyorea)
    w, h = k.size
    d.rectangle((0, 0, w, h * .8), fill=255)
    d.ellipse((-w * .06, h * .6, w * 1.06, h - 1), fill=255)
    ulos.putalpha(ImageChops.multiply(k.getchannel('A'), pyorea))
    if peili: ulos = ulos.transpose(Image.FLIP_LEFT_RIGHT)
    b = ulos.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
    ulos = ulos.crop(b)
    return ulos.resize((round(ulos.width * korkeus / ulos.height), korkeus), Image.LANCZOS)


def viiva(a, r):
    """Maski, joka on r pistettä alkuperäistä isompi ja reunoiltaan pehmeä."""
    return a.filter(ImageFilter.GaussianBlur(r / 2)).point(lambda v: min(255, max(0, (v - 10) * 22)))


def aseta(alusta, k, x, y, reuna=9):
    """Kuva alustalle keskipisteen mukaan; oma tumma ääriviiva erottaa päällekkäiset toisistaan."""
    pala = Image.new('RGBA', alusta.size)
    pala.alpha_composite(k, (round(x - k.width / 2), round(y - k.height / 2)))
    if reuna:
        t = Image.new('RGBA', alusta.size, TUMMA + (0,))
        t.putalpha(viiva(pala.getchannel('A'), reuna))
        alusta.alpha_composite(t)
    alusta.alpha_composite(pala)


def tarraksi(alusta):
    """Sisältö tarraksi: tumma viiva ja leveä valkoinen reuna, niin kuin logoissa."""
    alusta = ImageOps.expand(alusta, 60, (0, 0, 0, 0))  # reunalle tilaa
    a = alusta.getchannel('A')
    valkoinen = Image.new('RGBA', alusta.size, (255, 255, 255, 0))
    valkoinen.putalpha(viiva(a, 34))
    tumma = Image.new('RGBA', alusta.size, TUMMA + (0,))
    tumma.putalpha(viiva(a, 9))
    valkoinen.alpha_composite(tumma)
    valkoinen.alpha_composite(alusta)
    return valkoinen


def alusta():
    return Image.new('RGBA', (W, H))


def lapset():
    a = alusta()
    aseta(a, hahmo('aino', 'ilo', KELTA, 500), 360, 420)
    aseta(a, hahmo('onni', 'ilo', TURKOOSI, 500), 650, 440)
    return a, True


for nimi, tee in (('lapset', lapset),):
    oma = OMAT / f'{nimi}.png'
    if oma.exists():
        k, reunaksi = Image.open(oma).convert('RGBA'), False
    else:
        k, reunaksi = tee()
    if reunaksi: k = tarraksi(k)
    k = k.crop(k.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()).convert('RGBa')
    k.thumbnail((360, 280), Image.LANCZOS)
    kohde = LOGOT / f'luokka-{nimi}.webp'
    k.convert('RGBA').save(kohde, quality=80, method=6)
    print(kohde.name, k.size, kohde.stat().st_size // 1024, 'kt')
