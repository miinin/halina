"""Pelien logot: pelit/<pelin nimi>.png -> apps/web/src/leiri/logot/<tunnus>.webp

Tiedoston nimi on pelin nimi ilman välejä ja ääkkösiä (kaksoisagentti.png) tai suoraan pelin tunnus (vakooja.png).
Läpinäkyvät reunat rajataan pois. Aja uudelleen aina, kun kansioon tulee uusi kuva: python apps/web/scripts/logot.py
Vain uudet ja muuttuneet kuvat tehdään. Jos skripti itse muuttuu, tee kaikki uudelleen: logot.py --kaikki
"""
import difflib, re, sys, unicodedata
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

J = Path(__file__).resolve().parents[3]
siisti = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode())
fi = (J / 'apps/web/src/i18n/fi.ts').read_text(encoding='utf8')
pelit = {k: v for k, v in re.findall(r"^    (\w+): \{ name: '([^']+)', rule:", fi, re.M)}
nimet = {siisti(v): k for k, v in pelit.items()} | {k: k for k in pelit}
nimet |= {'peitekuvat': 'koodikuvat', 'peitepari': 'koodipari', 'syvasukellus': 'syvyys'}  # tiedostojen muut nimet
# ja pelien vanhat nimet (ennen 28.12.2026)
nimet |= {'koodinimet': 'peitesanat', 'vakoojamokissa': 'vakooja', 'heitto': 'sutkaus', 'kolmentasonvisa': 'tasovisa', 'kolmekierrosta': 'kolme', 'mokinihmissusi': 'ihmissusi', 'samallaaallolla': 'aalto'}
ulos = J / 'apps/web/src/leiri/logot'
def irtopisteet_pois(i, raja=60):
    """Poistaa kuvantekijän jättämät yksittäiset pisteet tarran ulkopuolelta. Isommat irto-osat (tähdet, kuplat) jäävät."""
    a = i.getchannel('A'); kartta = a.point(lambda x: 255 if x > 8 else 0); p = kartta.load(); v = a.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x, y] != 255: continue
            osa, jono = [], [(x, y)]; p[x, y] = 1
            while jono:
                cx, cy = jono.pop(); osa.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < i.width and 0 <= ny < i.height and p[nx, ny] == 255: p[nx, ny] = 1; jono.append((nx, ny))
            if len(osa) < raja:
                for c in osa: v[c] = 0
    i.putalpha(a); return i
valmis = lambda kohde, *lahteet: '--kaikki' not in sys.argv and kohde.exists() and all(kohde.stat().st_mtime >= f.stat().st_mtime for f in lahteet)
for f in sorted((J / 'pelit').glob('*.*'), key=lambda f: f.stat().st_mtime):  # samasta pelistä jää voimaan uusin
    lahin = difflib.get_close_matches(siisti(f.stem), nimet, 1, 0.85)  # pieni kirjoitusvirhe ei haittaa
    m = nimet[lahin[0]] if lahin else None
    if not m:
        print('TUNTEMATON', f.name); continue
    kohde = ulos / f'{m}.webp'
    if valmis(kohde, f): continue
    try:
        i = Image.open(f).convert('RGBA'); i.load()
    except Exception as e:
        print('KESKEN', f.name, e); continue
    b = i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
    if b: i = i.crop(b)
    i = i.convert('RGBa'); i.thumbnail((430, 430), Image.LANCZOS); irtopisteet_pois(i.convert('RGBA')).save(kohde, quality=78, method=6)
    print(f.name, '->', kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')
print('siluetti vielä:', ', '.join(v for k, v in pelit.items() if not (ulos / f'{k}.webp').exists() and f"  {k}: [[" in fi))

# Pelien luokkien tarrat (Muksuille tehdään skriptillä luokkakuvat.py)
for luokka, lahde in {'hauskanpito': 'nauru', 'visailu': 'tietaja', 'bluffi': 'valehtelijat', 'yhteistyo': 'yhdessa'}.items():
    f, kohde = J / f'pelit/kokoelmat/{lahde}.png', ulos / f'luokka-{luokka}.webp'
    if not f.exists() or valmis(kohde, f): continue
    i = Image.open(f).convert('RGBA'); b = i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox(); i = i.crop(b).convert('RGBa'); i.thumbnail((430, 430), Image.LANCZOS)
    i.convert('RGBA').save(kohde, quality=78, method=6); print(f.name, '->', kohde.name, i.size)

def pinkki_pois(i):
    """Tasainen pinkki tausta (#FF00FF) läpinäkyväksi; reunojen pinkki sävy pois."""
    import numpy as np
    a = np.asarray(i.convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    pinkkia = np.clip(np.minimum(r, b) - g, 0, 255) / 255  # 1 = tausta, 0 = kohde
    peitto = np.clip((0.88 - pinkkia) / 0.76, 0, 1); osa = np.maximum(1 - pinkkia, 0.02)[..., None]
    vari = np.clip((a - np.array([255, 0, 255]) * pinkkia[..., None]) / osa, 0, 255)
    # violettiin vivahtavat reunat: punainen ja sininen eivät saa molemmat ylittää vihreää
    liika = np.clip(np.minimum(vari[..., 0], vari[..., 2]) - vari[..., 1], 0, None)[..., None]
    vari = np.where(pinkkia[..., None] > 0.06, vari - liika * np.array([1, 0, 1]), a)
    return Image.fromarray(np.dstack([vari, peitto * 255]).round().astype('uint8'), 'RGBA')

def kehys_pois(i):
    """Kuvatekoäly piirtää joskus taustan ympärille vaalean kehyksen ja mustan viivan: rajataan kuva niiden sisäpuolelle."""
    import numpy as np
    a = np.asarray(i.convert('RGB')).astype(int); h, w = a.shape[:2]
    if a[3, 3].min() < 160: return i
    reuna = lambda viiva: next(k for k, v in enumerate(viiva) if abs(v - viiva[3]).max() > 60)
    # neljä mittausta sivua kohti, koska viiva on käsin piirretyn epätasainen
    kohdat = (.2, .4, .6, .8); vara = round(w * .009)
    v = max(reuna(a[int(h * k)]) for k in kohdat) + vara; o = w - max(reuna(a[int(h * k)][::-1]) for k in kohdat) - vara
    y = max(reuna(a[:, int(w * k)]) for k in kohdat) + vara; al = h - max(reuna(a[:, int(w * k)][::-1]) for k in kohdat) - vara
    return i.crop((v, y, o, al))

def ilman_luumua(i):
    """Luumunvärinen seinä lämpimän vihertävän ruskeaksi: käyttäjä ei pidä violetista. Valot ja varjot säilyvät."""
    import numpy as np
    a = np.asarray(i.convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    w = (np.clip((b - .86 * g) / (.1 * g + 1), 0, 1) * np.clip((r - g) / (.12 * g + 1), 0, 1))[..., None]
    # lampun hehku on vaaleampi ja punaisempi kuin muu seinä: seinän alue lampun ympärillä, varjostin ja jalka pois lukien
    k = Image.new('L', i.size); d = ImageDraw.Draw(k); u = i.width / 960
    d.polygon([(x * u, y * u) for x, y in ((112, 60), (400, 60), (400, 420), (268, 420), (268, 372), (338, 354), (300, 345), (222, 352), (196, 362), (128, 278), (112, 284))], fill=255)
    k = k.filter(ImageFilter.GaussianBlur(3 * u)); d = ImageDraw.Draw(k)
    d.polygon([(x * u, y * u) for x, y in ((172, 181), (217, 181), (234, 243), (154, 243))], fill=0); d.rectangle([189 * u, 240 * u, 200 * u, 362 * u], fill=0); d.rectangle([209 * u, 240 * u, 212 * u, 270 * u], fill=0); d.rectangle([244 * u, 330 * u, 288 * u, 358 * u], fill=0)
    hehku = np.asarray(k)[..., None] / 255 * np.clip((r - g) / (.08 * g + 1), 0, 1)[..., None]
    w = np.maximum(w, hehku)
    valo = (.35 * r + .5 * g + .15 * b)[..., None]
    return Image.fromarray(np.clip(a * (1 - w) + valo * np.array([1.0, .98, .74]) * w, 0, 255).round().astype('uint8'))
def pienenna(i, w=1920, h=1080):
    """Täyttää 16:9-ruudun ja rajaa ylimenevän pois."""
    k = max(w / i.width, h / i.height); i = i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS)
    v, y = (i.width - w) // 2, (i.height - h) // 2
    return i.crop((v, y, v + w, y + h))

def aamu(i):
    """Susijahdin päivä: sama kylä aamun valossa."""
    import numpy as np
    a = (np.asarray(i).astype(float) / 255) ** .58; y = np.linspace(0, 1, a.shape[0])  # varjot aukeavat
    # ylhäällä vaalea sini, metsän takana persikka, alhaalla kasteinen vihreä
    savy = np.stack([np.interp(y, [0, .5, .72, 1], x) for x in ([.80, 1.42, 1.18, 1.02], [.98, 1.06, 1.08, 1.12], [1.16, .74, .74, .70])], 1)[:, None, :]
    a = np.clip(a * savy, 0, 1); harmaa = a.mean(2, keepdims=True)
    return Image.fromarray((np.clip(harmaa + (a - harmaa) * 1.25, 0, 1) * 255).round().astype('uint8'))

# Pelien taustat: pelit/taustat/<pelin nimi tai tunnus>.png tai .jpeg. mansikkaniemi = neutraali tausta: valikko ja aula
# (aula on sen vanha nimi: uudempi mansikkaniemi voittaa, koska se käsitellään viimeisenä)
for f in sorted((J / 'pelit/taustat').glob('*.*'), key=lambda f: (f.stem == 'mansikkaniemi', f.stem)):
    tunnus = f.stem if f.stem in ('aula', 'mansikkaniemi') else nimet.get(siisti(f.stem))
    if not tunnus: print('TUNTEMATON', f.name); continue
    if f.stem == 'aula' and any((J / 'pelit/taustat').glob('mansikkaniemi.*')): continue
    nimi0 = 'mansikkaniemi' if f.stem == 'aula' else tunnus
    if valmis(J / f'apps/web/src/leiri/taustat/{nimi0}.webp', f): continue
    i = pienenna(kehys_pois(Image.open(f).convert('RGB')))
    if f.stem == 'porukka': i = ilman_luumua(i)
    for nimi, k in [(nimi0, i)] + ([('ihmissusi-paiva', aamu(i))] if f.stem == 'ihmissusi' else []):
        kohde = J / f'apps/web/src/leiri/taustat/{nimi}.webp'; kohde.parent.mkdir(exist_ok=True)
        k.save(kohde, quality=74, method=6); print(f.name, '->', kohde.name, k.size, kohde.stat().st_size // 1024, 'kt')

def talvi(kuva):
    """Mansikkaniemi talvella: vihreä muuttuu huurteeksi. Viivat, rungot, taivas ja vesi säilyvät."""
    import numpy as np
    from PIL import ImageDraw, ImageFilter
    TAIVAS = [(335, 0), (1040, 0), (1008, 110), (1026, 220), (1026, 298), (960, 300), (820, 316), (700, 340), (600, 366), (525, 408), (478, 446), (335, 446)]
    VESI = [(150, 512), (475, 506), (560, 512), (1060, 518), (1072, 545), (1165, 568), (1120, 600), (1010, 640), (930, 655), (800, 720), (560, 720), (530, 660), (440, 622), (250, 606), (150, 600)]
    def alue(pisteet, pehmennys):
        m = Image.new('L', kuva.size, 0); ImageDraw.Draw(m).polygon([(x * kuva.width / 1280, y * kuva.height / 720) for x, y in pisteet], fill=255)
        return np.asarray(m.filter(ImageFilter.GaussianBlur(pehmennys))).astype(np.float32) / 255
    c = lambda x: np.clip(x, 0, 1)
    a = np.asarray(kuva).astype(np.float32) / 255; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    kirkkaus = .299 * r + .587 * g + .114 * b
    v = c((g - b) * 9) * c((g - r + .10) * 16) * c((a.max(-1) - .13) * 9) * c((.80 - kirkkaus) * 9)
    # taivaan ja veden edessä huurteen saavat vain tummat oksat ja kaislat
    v *= 1 - np.maximum(alue(TAIVAS, 3), alue(VESI, 8)) * (1 - c((.44 - kirkkaus) * 9) * c((g - r + .02) * 20))
    v = (np.asarray(Image.fromarray((v * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.9))).astype(np.float32) / 255)[..., None]
    varjo, huurre = np.array([.19, .29, .37]), np.array([.89, .935, .965])
    ulos = (a * (1 - v) + (varjo + (huurre - varjo) * (c((kirkkaus - .17) / .36) ** .85)[..., None]) * v) * np.array([.955, .985, 1.03])
    return Image.fromarray((c(ulos) * 255).astype(np.uint8))

leiri = J / 'apps/web/src/leiri/taustat/mansikkaniemi.webp'; talvella = leiri.with_name('mansikkaniemi-talvi.webp')
if leiri.exists() and not valmis(talvella, leiri):
    talvi(Image.open(leiri).convert('RGB')).save(talvella, quality=72, method=6); print('->', talvella.name, talvella.stat().st_size // 1024, 'kt')
# puhelimessa näkyy vain keskiosa: kevyt pystykuva (paikka maisemassa: PYSTYKUVA tiedostossa src/leiri/taustat.ts)
for kuva in (leiri, talvella):
    pysty = kuva.with_name(f'{kuva.stem}-pysty.webp')
    if kuva.exists() and not valmis(pysty, kuva):
        Image.open(kuva).convert('RGB').crop((630, 0, 1290, 1080)).save(pysty, quality=62, method=6); print('->', pysty.name, pysty.stat().st_size // 1024, 'kt')

def varita(kuva, vari):
    """Vaihtaa vihreän värin toiseksi. Varjot ja ääriviivat säilyvät."""
    import numpy as np
    a = np.asarray(kuva.convert('RGBA')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    v = np.clip((g - np.maximum(r, b)) / np.maximum(g, 1) * 2.2, 0, 1); v[g - np.maximum(r, b) < 14] = 0
    kirkkaus = np.clip(g / 178, 0, 1.15)[..., None]; v = v[..., None]
    ulos = np.dstack([a[..., :3] * (1 - v) + np.clip(kirkkaus * np.array(vari), 0, 255) * v, a[..., 3]])
    return Image.fromarray(ulos.round().astype('uint8'), 'RGBA')

# hahmo pelissä: tiedoston nimen alku kansiossa pelit/kuvat
VAKI = {'aino': 'aino', 'onni': 'onni', 'mikko': 'mikko', 'ritva': 'ritva', 'susanna': 'sanna'}
def vaki(nimi):
    """Esittelyn hahmo: kaikki ilmeet samaan kokoon ja kohtaan pään mukaan, vihreä paita harmaaksi ja erilliseksi maskiksi."""
    import numpy as np
    osat = []; lahteet = list((J / 'pelit/kuvat').glob(f'{VAKI[nimi]}-*.png'))
    if lahteet and valmis(J / f'apps/web/src/leiri/kuvat/{nimi}-perus.webp', *lahteet): return
    for ilme in ('perus', 'ilo', 'huoli', 'juoni'):
        f = J / f'pelit/kuvat/{VAKI[nimi]}-{ilme}.png'
        if not f.exists(): return
        a = np.asarray(Image.open(f).convert('RGBA')).astype(float); r, g, b, al = (a[..., k] for k in range(4))
        nakyy = al > 60; rivit = np.where(nakyy.sum(1) > 12)[0]; ylos = rivit[0]
        vihrea = nakyy & (g - np.maximum(r, b) > 40); kaulus = np.where(vihrea.sum(1) > 60)[0][0]
        paa = kaulus - ylos  # päälaelta paidan kaulukseen
        keski = np.median(np.where(nakyy[ylos:kaulus - paa // 5])[1])
        rinta = nakyy[kaulus:int(ylos + paa * 1.72)]; sarakkeet = np.where(rinta.sum(0) > 12)[0]
        puolikas = max(keski - sarakkeet[0], sarakkeet[-1] - keski) / paa
        osat.append((ilme, a, ylos, paa, keski, puolikas))
    puoli = max(o[5] for o in osat) + .02
    for ilme, a, ylos, paa, keski, _ in osat:
        laatikko = tuple(round(x) for x in (keski - puoli * paa, ylos - .03 * paa, keski + puoli * paa, ylos + 1.7 * paa))
        k = Image.fromarray(a.astype('uint8'), 'RGBA').crop(laatikko).convert('RGBa').resize((round(400 * puoli * 2 / 1.73), 400), Image.LANCZOS).convert('RGBA')
        x = np.asarray(k).astype(float); r, g, b = x[..., 0], x[..., 1], x[..., 2]
        v = np.clip((g - np.maximum(r, b)) / np.maximum(g, 1) * 2.2, 0, 1); v[g - np.maximum(r, b) < 14] = 0
        harmaa = np.clip(g / 178 * 235, 0, 255)[..., None].repeat(3, 2); m = v[..., None]
        ulos = np.dstack([x[..., :3] * (1 - m) + harmaa * m, x[..., 3]])
        for loppu, y in (('', ulos), ('-asu', np.dstack([np.full(x.shape[:2] + (3,), 255.), v * x[..., 3]]))):
            kohde = J / f'apps/web/src/leiri/kuvat/{nimi}-{ilme}{loppu}.webp'
            Image.fromarray(y.round().astype('uint8'), 'RGBA').save(kohde, quality=80, method=6)
        print(nimi, ilme, k.size)

def hahmot(tiedostot):
    """Vihreäasuinen hahmo kahdeksi kuvaksi: harmaa-asuinen hahmo ja asun muoto, jonka peli värjää tiimin värillä."""
    import numpy as np
    kuvat = [Image.open(f).convert('RGBA') for f in tiedostot.values()]
    laatikot = [k.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox() for k in kuvat]
    yhteinen = (min(b[0] for b in laatikot), min(b[1] for b in laatikot), max(b[2] for b in laatikot), max(b[3] for b in laatikot))
    for nimi, k in zip(tiedostot, kuvat):
        k = k.crop(yhteinen).convert('RGBa'); k.thumbnail((640, 560), Image.LANCZOS); a = np.asarray(k.convert('RGBA')).astype(float)
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        vihrea = np.clip((g - np.maximum(r, b)) / np.maximum(g, 1) * 2.2, 0, 1)
        vihrea[g - np.maximum(r, b) < 14] = 0
        harmaa = np.clip(g / 178 * 235, 0, 255)[..., None].repeat(3, 2)
        v = vihrea[..., None]; ulos = np.dstack([a[..., :3] * (1 - v) + harmaa * v, a[..., 3]])
        for loppu, x in (('', ulos), ('-asu', np.dstack([np.full(a.shape[:2] + (3,), 255.), vihrea * a[..., 3]]))):
            kohde = J / f'apps/web/src/leiri/kummitusmokki/{nimi}{loppu}.webp'
            Image.fromarray(x.round().astype('uint8'), 'RGBA').save(kohde, quality=80, method=6); print(kohde.name, k.size, kohde.stat().st_size // 1024, 'kt')
kaikki = {f.stem: f for f in (J / 'pelit/kummitus').glob('*.*')}
if 'hahmo1' in kaikki and 'hahmo2' in kaikki and not valmis(J / 'apps/web/src/leiri/kummitusmokki/hahmo.webp', kaikki['hahmo1'], kaikki['hahmo2']): hahmot({'hahmo': kaikki['hahmo1'], 'hahmo-pelkaa': kaikki['hahmo2']})

# Hahmot ja esineet: pelit/kuvat/<nimi>.png, läpinäkyvä tausta. Roolit rajataan leveydeltään, jotta kasvot ovat saman kokoiset.
for nimi in VAKI: vaki(nimi)
for f in sorted((J / 'pelit/kuvat').glob('*.*')):
    if f.stem.split('-')[0] in VAKI.values(): continue
    kohde = J / f'apps/web/src/leiri/kuvat/{f.stem}.webp'; kohde.parent.mkdir(exist_ok=True)
    if valmis({'voitto': J / 'apps/web/src/leiri/taustat/voitto.webp', 'vene': kohde.with_name('vene-sininen.webp')}.get(f.stem, kohde), f): continue
    if f.stem == 'voitto':
        kohde = J / 'apps/web/src/leiri/taustat/voitto.webp'; i = pienenna(kehys_pois(Image.open(f).convert('RGB'))); laatu = 74
    else:
        i = Image.open(f).convert('RGBA'); b = i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox(); laatu = 80
        i = i.crop(b).convert('RGBa'); i.thumbnail((480, 480), Image.LANCZOS); i = i.convert('RGBA')
    if f.stem == 'vene':  # vihreä kylki värjätään: kokeessa on keltainen ja sininen vene
        for nimi, vari in (('keltainen', (255, 185, 49)), ('sininen', (70, 160, 205))):
            varita(i, vari).save(kohde.with_name(f'vene-{nimi}.webp'), quality=laatu, method=6)
        kohde.unlink(missing_ok=True); continue
    i.save(kohde, quality=laatu, method=6); print(f.name, '->', kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')

# Hukkasanan hahmot ja vastaukset: pelit/hukkasana/<nimi>.jpeg pinkillä taustalla. Nimi pelissä ja pisin sivu:
HUKKASANA = {'susi': ('hukka', 480), 'tietaja': ('hukkatietaja', 480), 'kylalainen': ('kylalainen', 480), 'kylanvanhin': ('kylanvanhin', 480),
             'kylla': ('kylla', 240), 'ei': ('ei', 240), 'vaaka': ('ehka', 240), 'tuli': ('lahella', 240), 'lumi': ('kaukana', 240), 'kortti': ('korttiselka', 200)}
def symboli(i, kohde, koko):
    """Rajaa kuvan, josta tausta on jo poissa, ja tallentaa sen."""
    i.putalpha(i.getchannel('A').point(lambda a: a if a >= 14 else 0))
    b = i.getchannel('A').filter(ImageFilter.MinFilter(5)).point(lambda a: 255 if a > 120 else 0).getbbox()  # yksittäiset rosot eivät siirrä reunaa
    i = i.crop((max(0, b[0] - 4), max(0, b[1] - 4), min(i.width, b[2] + 4), min(i.height, b[3] + 4))).convert('RGBa')
    i.thumbnail((koko, koko), Image.LANCZOS); i = i.convert('RGBA')
    i.save(kohde, quality=82, method=6); print(kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')
for f in sorted((J / 'pelit/hukkasana').glob('*.*')):
    if f.stem not in HUKKASANA: print('TUNTEMATON', f.name); continue
    nimi, koko = HUKKASANA[f.stem]; kohde = J / f'apps/web/src/leiri/kuvat/{nimi}.webp'
    if not valmis(kohde, f): symboli(pinkki_pois(Image.open(f)), kohde, koko)

# Korttipelien symbolit: pelit/matkat/<nimi>.png. Vaalea reuna erottaa ne samanvärisestä kortista. Isoina näkyvät ovat tarkempia.
MATKAT = {n: 200 for n in ('planeetta', 'punainenkomeetta', 'tahti', 'ufo', 'kuu', 'ahven', 'rapu', 'uistin', 'lumme', 'simpukka', 'lakki', 'radiopuhelin')} | {'raketti': 440, 'sukellusvene': 440}
def reunus(i, osuus=.035):
    i = i.crop(i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()); i.thumbnail((700, 700), Image.LANCZOS)
    r = round(700 * osuus); k = Image.new('RGBA', (i.width + 4 * r, i.height + 4 * r)); k.paste(i, (2 * r, 2 * r))
    m = k.getchannel('A').point(lambda a: 255 if a > 90 else 0)
    for _ in range(r // 3): m = m.filter(ImageFilter.MaxFilter(7))
    m = m.filter(ImageFilter.GaussianBlur(r * .5)).point(lambda a: max(0, min(255, (a - 96) * 4)))  # pyöreät kulmat
    pohja = Image.new('RGBA', k.size, (255, 250, 240, 0)); pohja.putalpha(m)
    return Image.alpha_composite(pohja, k)
for f in sorted((J / 'pelit/matkat').glob('*.*')):
    if f.stem not in MATKAT: print('TUNTEMATON', f.name); continue
    kohde = J / f'apps/web/src/leiri/kuvat/matka-{f.stem}.webp'
    if valmis(kohde, f): continue
    i = Image.open(f).convert('RGBA')
    if f.stem == 'radiopuhelin':  # kallellaan ja vaaleampana laite erottuu myös pienenä
        i = Image.composite(Image.eval(i.convert('RGB'), lambda x: min(255, round(x * 1.5 + 12))), Image.new('RGB', i.size), i.getchannel('A')).convert('RGBA').copy(), i.getchannel('A')
        i[0].putalpha(i[1]); i = i[0].rotate(-32, Image.BICUBIC, expand=True)
    symboli(reunus(i, .02 if f.stem == 'radiopuhelin' else .035), kohde, MATKAT[f.stem])

# Kassakaapin koodikuvat pinkillä pohjalla: pelit/kassakaappi/<nimi>.png. Karkuri: piilopaikat samoin pelit/karkuri/<paikka>.png ja kartan pohja karttapohja.jpeg
KOODI = ('avain', 'sieni', 'kala', 'tahti', 'kuu', 'omena', 'ankkuri', 'kynttila')
for f in sorted((J / 'pelit/kassakaappi').glob('*.*')):
    nimi = siisti(f.stem)
    if nimi not in KOODI: print('TUNTEMATON', f.name); continue
    kohde = J / f'apps/web/src/leiri/kuvat/koodi-{nimi}.webp'
    if valmis(kohde, f): continue
    i = Image.open(f).convert('RGBA'); symboli(i if i.getpixel((3, 3))[3] < 40 else pinkki_pois(i), kohde, 240)  # tausta voi olla jo poistettu
KYLA = ('laavu', 'majakka', 'tuulimylly', 'lato', 'kuusikko', 'kaivo', 'mokki', 'halkopino', 'koirankoppi', 'kasvihuone', 'puumaja', 'keinu', 'sauna', 'teltta', 'laituri', 'vene', 'silta', 'asuntovaunu')
for f in sorted((J / 'pelit/karkuri').glob('*.*')):
    nimi = siisti(f.stem)
    if nimi in KYLA:
        kohde = J / f'apps/web/src/leiri/kuvat/kyla-{nimi}.webp'
        if valmis(kohde, f): continue
        i = Image.open(f).convert('RGBA'); symboli(i if i.getpixel((3, 3))[3] < 40 else pinkki_pois(i), kohde, 280); continue
    if not nimi.startswith(('kartta', 'kylakartta')): print('TUNTEMATON', f.name); continue
    kohde = J / 'apps/web/src/leiri/kuvat/kylakartta.webp'
    if valmis(kohde, f): continue
    i = Image.open(f).convert('RGB'); i.thumbnail((1920, 1080), Image.LANCZOS); i.save(kohde, quality=80, method=6); print(kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')

# Lonkeroiden yön kortit: pelit/lonkeroidenyo/<kortin nimi>.jpg, pystykuva 3:4. Alla tiedostojen muut nimet.
LONKERO = ('kultisti', 'meedio', 'tutkija', 'suojamerkki', 'unennakija', 'muukalainen', 'kirja', 'cthulhu', 'selka')
LONKERO_MUUT = {'tausta': 'selka', 'takaosa': 'selka', 'nakija': 'meedio', 'suojariimu': 'suojamerkki', 'uinuja': 'unennakija', 'necronomicon': 'kirja', 'kiellettykirja': 'kirja'}
for f in sorted((J / 'pelit/lonkeroidenyo').glob('*.*')):
    nimi = LONKERO_MUUT.get(siisti(f.stem), siisti(f.stem))
    if nimi not in LONKERO: print('TUNTEMATON', f.name); continue
    kohde = J / f'apps/web/src/leiri/kuvat/lonkero-{nimi}.webp'
    if valmis(kohde, f): continue
    i = Image.open(f).convert('RGB')
    if nimi == 'cthulhu': i = i.crop((round(i.width * .24), round(i.height * .22), round(i.width * .98), round(i.height * .96)))  # hahmo isommaksi, nimi jää sen alle
    w, h = i.size; lev = min(w, round(h * 3 / 4)); kor = min(h, round(lev * 4 / 3))
    i = i.crop(((w - lev) // 2, (h - kor) // 2, (w + lev) // 2, (h + kor) // 2)).resize((480, 640), Image.LANCZOS); i.save(kohde, quality=82, method=6); print(kohde.name, kohde.stat().st_size // 1024, 'kt')

# Vaiston varassa: neljä symbolia samassa kuvassa (tiedostolla ei ole päätettä). Osuus kuvasta: vasen, ylä, oikea, ala.
VAISTO = {'sydan': (0, .15, .5, .5), 'tahtikaari': (.5, .15, 1, .5), 'kadet': (0, .5, .5, .85), 'kuu': (.5, .5, 1, .85)}  # lisäksi pelkkä tähti nuolikehän keskeltä
f = J / 'pelit/kuvat/vaistonvarassasymbolit'
kohteet = {n: J / f'apps/web/src/leiri/kuvat/{n}.webp' for n in (*VAISTO, 'tahti')}
if f.exists() and not all(valmis(k, f) for k in kohteet.values()):
    import numpy as np
    a = np.asarray(Image.open(f).convert('RGB')).astype(float); tausta = np.median(a[:60, :60].reshape(-1, 3), 0)
    # sydän on lähes taustan sävyinen, joten peitto lasketaan etäisyydestä taustan väriin
    peitto = np.clip((np.linalg.norm(a - tausta, axis=2) - 30) / 70, 0, 1)[..., None]
    vari = np.clip((a - (1 - peitto) * tausta) / np.maximum(peitto, .05), 0, 255)
    i = Image.fromarray(np.dstack([vari, peitto * 255]).round().astype('uint8'), 'RGBA')
    osat = {n: i.crop((int(x * i.width), int(y * i.height), int(x2 * i.width), int(y2 * i.height))) for n, (x, y, x2, y2) in VAISTO.items()}
    k = osat['tahtikaari']; b = k.getchannel('A').point(lambda a: 255 if a > 120 else 0).getbbox()
    m = k.getchannel('A').point(lambda a: 255 if a > 20 else 0); ImageDraw.floodfill(m, ((b[0] + b[2]) // 2, (b[1] + b[3]) // 2), 128)  # tähti ei kosketa kehää
    osat['tahti'] = k.copy(); osat['tahti'].putalpha(Image.composite(k.getchannel('A'), Image.new('L', k.size, 0), m.point(lambda a: 255 if a == 128 else 0)))
    for n, k in osat.items(): symboli(k, kohteet[n], 160 if n in ('sydan', 'tahti') else 320)

# Kummitusmökin omat kuvat: pelit/kummitus/<nimi>.png (nimet kansion kummitusmokki README:ssä)
for f in sorted((J / 'pelit/kummitus').glob('*.*')):
    if f.stem in ('hahmo1', 'hahmo2'): continue
    if f.stem not in ('tausta', 'ovi', 'ovi-auki', 'kummitus', 'este'):
        print('TUNTEMATON', f.name); continue
    kohde = J / f'apps/web/src/leiri/kummitusmokki/{f.stem}.webp'
    if valmis(kohde, f): continue
    i = Image.open(f)
    if f.stem == 'tausta': i = i.convert('RGB'); i.thumbnail((1920, 1080), Image.LANCZOS)
    else:
        r, g, b = i.convert('RGB').getpixel((3, 3))
        i = pinkki_pois(i) if i.convert('RGBA').getpixel((3, 3))[3] == 255 and min(r, b) - g > 200 else i.convert('RGBA')
        b = i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
        if b: i = i.crop(b)
        i = i.convert('RGBa'); i.thumbnail((640, 640), Image.LANCZOS); i = i.convert('RGBA')
    i.save(kohde, quality=80, method=6); print(f.name, '->', kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')
