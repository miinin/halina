"""Pienentää Vakoojan paikkojen kuvat: vakooja/<tunnus>.jpeg -> apps/web/src/assets/paikat/<tunnus>.webp

Käyttö: python apps/web/scripts/paikat.py [tunnus ...]   (tarvitsee Pillow- ja numpy-kirjastot; ilman tunnuksia kaikki kuvat)
Tunnukset ja ohje: apps/web/src/assets/paikat/LUEMINUT.md
"""
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

JUURI = Path(__file__).resolve().parents[3]
ULOS = JUURI / 'apps/web/src/assets/paikat'
RIVIT = (JUURI / 'packages/content/src/paikat.ts').read_text(encoding='utf-8').split('PAIKAT_RIVIT = `')[1].split('`;')[0]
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


def q(x0, y0, a0, x1, y1, a1):
    """Kaareva kyltti: alueen vasen reuna y0–a0 ja oikea reuna y1–a1. Väljyys on tarpeen: katso poista_alue."""
    return [(x0 - 5, y0 - 5), (x1 + 5, y1 - 5), (x1 + 5, a1 + 5), (x0 - 5, a0 + 5)]


def tarkka(*pisteet):
    """Kuva koskettaa kyltin omia viivoja: alue rajataan tarkasti sen ympäri ja kaikki alueen sisältä poistetaan."""
    return tuple(pisteet)


# Nimikylttien pikkukuvat, jotka poistetaan: monikulmiot valmiin 900 x 1200 -kuvan pisteinä.
PIKKUKUVAT = {
    'antiikkihuutokauppa': [q(122, 84, 152, 203, 78, 148), tarkka((705, 80), (770, 84), (770, 166), (703, 156))],
    'elaintarha': [q(163, 66, 150, 243, 60, 146), q(638, 58, 143, 746, 68, 150)],
    'elokuvankuvauspaikka': [tarkka((136, 68), (190, 62), (226, 84), (233, 122), (233, 132), (150, 142), (136, 120))],
    'hiihtokeskus': [tarkka((184, 98), (205, 82), (238, 75), (252, 80), (254, 132), (212, 149), (184, 146)), tarkka((650, 84), (690, 84), (706, 92), (709, 140), (650, 140))],
    'huoltoasemankahvio': [q(250, 98, 170, 320, 98, 168), q(584, 100, 168, 650, 102, 168)],
    'hylattyhuvipuisto': [q(131, 78, 160, 207, 72, 156), q(688, 74, 158, 773, 78, 164)],
    'imatrankoski': [q(628, 64, 140, 738, 72, 148)],
    'kesafestarit': [q(609, 70, 150, 733, 76, 160)],
    'keskiaikaisetmarkkinat': [q(132, 74, 143, 194, 66, 140), q(710, 80, 140, 766, 84, 144)],
    'kirpputori': [tarkka((616, 30), (665, 28), (700, 50), (728, 66), (722, 108), (668, 118), (616, 113))],
    'kummakivi': [q(600, 76, 150, 708, 82, 158)],
    'kummitustalo': [tarkka((157, 112), (174, 96), (183, 86), (198, 82), (232, 80), (234, 166), (158, 176)), q(664, 88, 164, 758, 94, 172)],
    'kylakauppa': [q(640, 16, 116, 764, 26, 126)],
    'lentokentta': [q(164, 70, 136, 230, 66, 132), q(668, 74, 134, 738, 80, 138)],
    'maanalainenbunkkeri': [q(124, 66, 134, 184, 62, 130), q(716, 68, 130, 782, 72, 134)],
    'mansikkaniemi': [q(648, 78, 146, 710, 82, 150)],
    'pakohuone': [q(132, 56, 158, 222, 48, 150), q(686, 52, 146, 762, 58, 150)],
    'paloasema': [q(153, 78, 154, 257, 72, 148), q(646, 76, 144, 745, 86, 152)],
    'pilkkikilpailut': [tarkka((167, 98), (180, 85), (190, 82), (193, 100), (228, 152), (228, 163), (212, 164), (180, 122), (167, 110)), q(664, 86, 158, 741, 90, 164), tarkka((663, 112), (672, 110), (690, 128), (726, 132), (726, 163), (655, 160), (655, 139), (662, 136))],
    'rautatieasema': [tarkka((125, 112), (160, 94), (205, 92), (233, 108), (233, 153), (127, 166)), q(686, 88, 162, 761, 92, 172)],
    'ravintola': [q(188, 82, 162, 242, 80, 158), q(664, 88, 158, 714, 90, 162)],
    'ruokolahti': [q(180, 80, 172, 253, 78, 166), q(646, 84, 158, 722, 88, 166)],
    'ruotsinlaivanyokerho': [tarkka((110, 98), (132, 74), (142, 71), (170, 78), (172, 140), (150, 146), (110, 150)), q(728, 74, 146, 790, 80, 152)],
    'sairaala': [q(188, 72, 142, 262, 68, 136), q(608, 66, 136, 720, 72, 144)],
    'salainenagenttikoulu': [q(368, 118, 170, 540, 120, 170)],
    'satama': [q(278, 92, 134, 360, 90, 132), q(540, 94, 132, 604, 96, 136)],
    'sukellusvene': [tarkka((172, 104), (205, 92), (226, 92), (228, 120), (240, 142), (242, 152), (234, 156), (226, 164), (172, 172)), q(661, 98, 162, 728, 102, 168), tarkka((103, 160), (116, 151), (128, 151), (152, 180), (152, 204), (128, 215), (103, 206)), tarkka((750, 180), (764, 160), (778, 159), (796, 196), (795, 210), (750, 200))],
    'taidemuseo': [q(158, 86, 166, 234, 82, 160), q(676, 78, 162, 724, 82, 168)],
    'taloyhtiontalkoot': [tarkka((711, 76), (724, 76), (738, 80), (776, 86), (776, 128), (762, 164), (722, 163), (699, 158), (698, 142), (712, 118))],
    'teatteri': [q(204, 84, 144, 290, 78, 138), q(614, 70, 142, 705, 78, 152)],
    'tositv': [q(128, 80, 144, 202, 74, 138), q(704, 78, 138, 764, 84, 144)],
    'vakooja': [q(182, 72, 172, 308, 70, 172), q(612, 102, 162, 728, 108, 168)],
}


def tayta(a: np.ndarray, m: np.ndarray, puhdas: np.ndarray, kierroksia: int = 1500) -> np.ndarray:
    """Täyttää maskin tasaisesti jatkaen väriä sen puhtailta reunoilta: ääriviivat ja kirjaimet eivät leviä täyttöön."""
    a = a.copy()
    a[m] = np.median(a[puhdas & ~m], axis=0)
    paino = np.pad((m | puhdas).astype(float), 1)[..., None]
    siirrot = ((0, 1), (2, 1), (1, 0), (1, 2))
    h, w = m.shape
    summa = sum(paino[dy:dy + h, dx:dx + w] for dy, dx in siirrot).clip(1)
    for _ in range(kierroksia):
        t = np.pad(a, ((1, 1), (1, 1), (0, 0))) * paino
        a[m] = (sum(t[dy:dy + h, dx:dx + w] for dy, dx in siirrot) / summa)[m]
    return a


def maskina(koko: tuple[int, int], alue: list, x0: int, y0: int) -> np.ndarray:
    m = Image.new('L', koko)
    ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in alue], fill=255)
    return np.asarray(m) > 0


def suodin(m: np.ndarray, *suotimet) -> np.ndarray:
    k = Image.fromarray((m * 255).astype('uint8'))
    for x in suotimet:
        k = k.filter(x)
    return np.asarray(k) > 0


def reunassa(ero: np.ndarray, sisa: np.ndarray) -> np.ndarray:
    """Ne alueen sisällön osat, jotka jatkuvat alueen reunan yli: kyltin ääriviiva, kirjaimet ja lumi."""
    osa = ero & ~suodin(sisa, ImageFilter.MinFilter(3))
    while True:
        uusi = suodin(osa, ImageFilter.MaxFilter(3)) & ero
        if (uusi == osa).all():
            return osa
        osa = uusi


def poista_alue(k: Image.Image, alue: list | tuple, kynnys: float = 16, sieto: float = 55, kaikki: bool = False, vari=None, lisaksi: list | None = None) -> None:
    """
    Poistaa kuvan alueelta: pohjan väri jatkuu ympäriltä ja oma rakeisuus palautetaan täytön päälle. Alueen reunaa
    koskettavat osat jätetään, joten alue saa ulottua kirjainten ja kyltin reunan päälle, kunhan kuva on kokonaan sen sisällä.
    kaikki = koko alue täytetään. lisaksi = alue, jolta poistetaan sinertävä vesi, vaikka se koskee reunaa.
    """
    xs, ys = [p[0] for p in [*alue, *(lisaksi or [])]], [p[1] for p in [*alue, *(lisaksi or [])]]
    x0, y0, x1, y1 = min(xs) - 7, min(ys) - 7, max(xs) + 8, max(ys) + 8
    pala = np.asarray(k.crop((x0, y0, x1, y1))).astype(float)
    koko = (x1 - x0, y1 - y0)
    sisa = maskina(koko, alue, x0, y0)
    sini = np.zeros_like(sisa)
    if lisaksi:
        sini = suodin(maskina(koko, lisaksi, x0, y0) & (pala[..., 2] > pala[..., 0] - 12), ImageFilter.MedianFilter(3), ImageFilter.MaxFilter(5))
    if kaikki or isinstance(alue, tuple):
        vari = np.median(pala[suodin(sisa, ImageFilter.MaxFilter(9)) & ~sisa], axis=0)
    if vari is None:
        # pohjan väri on alueen yleisin vaalea sävy
        valo = pala[sisa & ~sini].sum(axis=1)
        vari = np.median(pala[sisa & ~sini][(valo > np.percentile(valo, 50)) & (valo < np.percentile(valo, 92))], axis=0)
    puhdas = np.abs(pala - vari).max(axis=2) < sieto
    pohja = tayta(pala, sisa | sini, puhdas & ~sini, 600)
    if kaikki:
        maski = sisa
    else:
        ero = sisa & (np.abs(pala - pohja).max(axis=2) > kynnys)
        jaa = np.zeros_like(sisa) if lisaksi or isinstance(alue, tuple) else reunassa(sisa & (np.abs(pala - pohja).max(axis=2) > 34), sisa)
        # umpinainen kuva laajennettuna muutamalla pisteellä; ohuet puunsyyt jäävät ennalleen
        kuva = Image.fromarray((suodin(ero & ~suodin(jaa, ImageFilter.MaxFilter(5)), ImageFilter.MedianFilter(3), ImageFilter.MaxFilter(15), ImageFilter.MinFilter(7)) * 255).astype('uint8'))
        # kuvan sisään jäävät pohjan väriset kohdat kuuluvat kuvaan
        ulko = Image.new('L', (kuva.width + 2, kuva.height + 2))
        ulko.paste(kuva, (1, 1))
        ImageDraw.floodfill(ulko, (0, 0), 128)
        maski = (np.asarray(ulko)[1:-1, 1:-1] != 128) & sisa & ~suodin(jaa, ImageFilter.MaxFilter(5))
    maski |= sini
    uusi = tayta(pala, maski, puhdas & ~sini)
    rae = np.asarray(Image.fromarray(np.random.default_rng(1).normal(128, 26, maski.shape).clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.9))).astype(float) - 128
    uusi[maski] += rae[maski][:, None] * 0.3
    # pehmeä sauma
    raja = Image.fromarray((maski * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8))
    k.paste(Image.fromarray(uusi.clip(0, 255).astype('uint8')), (x0, y0), raja)


def ilman_pikkukuvia(k: Image.Image, t: str) -> Image.Image:
    for alue in PIKKUKUVAT.get(t, []):
        poista_alue(k, alue)
    if t == 'uimahalli':
        # hyppytorni, roiskeet ja koko kyltin levyinen vesiraita: kirjaimet ovat samaa sinistä, joten ne jäävät alueen ulkopuolelle
        yla = [(158, 88), (170, 80), (232, 76), (258, 114), (264, 134), (312, 137), (380, 128), (460, 127), (540, 128), (580, 135), (637, 140), (643, 112), (676, 74), (738, 82), (749, 124)]
        ala = [(740, 178), (720, 170), (660, 156), (580, 146), (460, 139), (340, 143), (260, 157), (200, 168), (156, 180), (154, 160)]
        poista_alue(k, yla + ala, sieto=48, lisaksi=yla[4:11] + [(745, 122), (754, 154), (752, 188), (660, 164), (460, 146), (260, 164), (148, 188), (150, 158), (170, 140)])
    if t == 'yleinensauna':
        # höyry nousi kyltin yläreunan yli: taivas täytetään ja reuna jatkuu viereisestä kohdasta
        poista_alue(k, [(438, 22), (500, 22), (500, 51), (438, 50)], sieto=30, kaikki=True)
        for i in range(58):
            k.paste(k.crop((380 + i, 45, 381 + i, 60)), (440 + i, 45 - round(1.6 * (1 - i / 58))))
        poista_alue(k, tarkka((416, 59), (524, 59), (522, 144), (412, 144)), sieto=45)
    if t == 'aikakoneenlaboratorio':
        poista_alue(k, [(796, 74), (846, 74), (842, 132), (796, 136)], sieto=40, kaikki=True)
    return k


# Kyltit, joissa pikkukuva oli vain toisella puolella: teksti siirretään keskelle. Kaari on kyltin yläreuna
# (korkeus keskellä ja kaarevuus) ja alareuna keskellä; sanat ovat (vasen, oikea, siirto sivulle, siirto alas[, väljyys
# yläreunaan]).
SIIRROT = {
    'elokuvankuvauspaikka': (40, 2.6e-4, 133, [(228, 768, -42, 0)]),
    'imatrankoski': (38, 3.8e-4, 133, [(172, 628, 50, 0)]),
    'kesafestarit': (47, 3.5e-4, 150, [(170, 613, 59, 0)]),
    'kirpputori': (8, 3.8e-4, 110, [(188, 604, 54, 0)]),
    'kummakivi': (55, 4e-4, 146, [(208, 604, 44, 0)]),
    'kylakauppa': (0, 2.5e-4, 114, [(148, 289, 62, 0, 12), (288, 420, 62, 0, 2), (419, 630, 62, 0)]),
    'mansikkaniemi': (48, 4.1e-4, 130, [(196, 647, 29, 0)]),
    'satama': (38, 4.1e-4, 127, [(240, 660, 0, 14)]),
    'taloyhtiontalkoot': (45, 3.1e-4, 139, [(140, 712, 25, 0)]),
    'yleinensauna': (52, 3.3e-4, 146, [(148, 399, 59, 0), (522, 732, -39, 0)]),
}


def keskita(k: Image.Image, yla: float, kaari: float, ala: float, sanat: list) -> Image.Image:
    """Siirtää kyltin sanoja kaarta pitkin: teksti kiertyy kaaren keskipisteen ympäri, joten se pysyy kyltin suuntaisena."""
    a = np.asarray(k).astype(float)
    h = 260
    pala = a[:h]
    yy, xx = np.mgrid[0:h, 0:k.width]
    reuna = kaari * (xx - 450) ** 2
    uusi, lisat = pala.copy(), np.zeros_like(pala)
    for x0, x1, dx, dy, *vara in sanat:
        alue = (xx > x0) & (xx < x1) & (yy > yla + reuna + (vara[0] if vara else 7)) & (yy < ala + reuna - 7)
        paperi = np.median(pala[alue][pala[alue].sum(axis=1) > np.percentile(pala[alue].sum(axis=1), 45)], axis=0)
        teksti = suodin(alue & ((paperi - pala).max(axis=2) > 52), ImageFilter.MedianFilter(3))
        # kirjainten sisus ja pehmeä reuna mukaan, puunsyyt eivät
        teksti = suodin(teksti, ImageFilter.MaxFilter(11), ImageFilter.MinFilter(3)) & alue
        pohja = tayta(uusi, teksti, alue & ~teksti, 900)
        rae = np.asarray(Image.fromarray(np.random.default_rng(2).normal(128, 26, teksti.shape).clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.9))).astype(float) - 128
        pohja[teksti] += rae[teksti][:, None] * 0.3
        ero = np.where(teksti[..., None], uusi - pohja, 0)
        uusi = pohja
        # kierto kaaren keskipisteen ympäri
        sade = 1 / (2 * kaari)
        kulma = np.degrees(dx / sade)
        for c in range(3):
            v = Image.fromarray(ero[..., c].astype('float32'), mode='F').rotate(-kulma, Image.BICUBIC, center=(450, yla + sade), translate=(0, dy))
            lisat[..., c] += np.asarray(v)
    a[:h] = (uusi + lisat).clip(0, 255)
    return Image.fromarray(a.astype('uint8'))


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
    k = ilman_pikkukuvia(k, t)
    if t in SIIRROT:
        k = keskita(k, *SIIRROT[t])
    k.save(ULOS / f'{t}.webp', quality=76, method=6)
    print(f'{t}.webp', k.size, (ULOS / f'{t}.webp').stat().st_size // 1024, 'kt')
# luetteloihin ja television kuvanauhaan riittää pienempi kuva
(ULOS / 'pieni').mkdir(exist_ok=True)
for iso in ULOS.glob('*.webp'):
    pieni = ULOS / 'pieni' / iso.name
    if not pieni.exists() or pieni.stat().st_mtime < iso.stat().st_mtime:
        Image.open(iso).convert('RGB').resize((432, 576), Image.LANCZOS).save(pieni, quality=68, method=6)
puuttuu = [t for t in TUNNUKSET if not (ULOS / f'{t}.webp').exists()]
print(len(TUNNUKSET) - len(puuttuu), '/', len(TUNNUKSET), 'kuvaa. Puuttuu:', ', '.join(puuttuu) or 'ei mitään')
