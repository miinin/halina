"""Pelien logot: pelit/<pelin nimi>.png -> apps/web/src/leiri/logot/<tunnus>.webp

Tiedoston nimi on pelin nimi ilman välejä ja ääkkösiä (kaksoisagentti.png) tai suoraan pelin tunnus (vakooja.png).
Läpinäkyvät reunat rajataan pois. Aja uudelleen aina, kun kansioon tulee uusi kuva: python apps/web/scripts/logot.py
"""
import difflib, re, unicodedata
from pathlib import Path
from PIL import Image

J = Path(__file__).resolve().parents[3]
siisti = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode())
fi = (J / 'apps/web/src/i18n/fi.ts').read_text(encoding='utf8')
pelit = {k: v for k, v in re.findall(r"^    (\w+): \{ name: '([^']+)', rule:", fi, re.M)}
nimet = {siisti(v): k for k, v in pelit.items()} | {k: k for k in pelit}
nimet |= {'werewolf': 'ihmissusi', 'mindmeld': 'aalto', 'spyfall': 'vakooja', 'codenames': 'peitesanat', 'justone': 'samavihje'}  # esikuvien nimetkin kelpaavat
# ja pelien vanhat nimet (ennen 28.12.2026)
nimet |= {'vakoojamokissa': 'vakooja', 'heitto': 'sutkaus', 'kolmentasonvisa': 'tasovisa', 'kolmekierrosta': 'kolme', 'mokinihmissusi': 'ihmissusi', 'samallaaallolla': 'aalto'}
ulos = J / 'apps/web/src/leiri/logot'
for f in sorted((J / 'pelit').glob('*.*'), key=lambda f: f.stat().st_mtime):  # samasta pelistä jää voimaan uusin
    lahin = difflib.get_close_matches(siisti(f.stem), nimet, 1, 0.85)  # pieni kirjoitusvirhe ei haittaa
    m = nimet[lahin[0]] if lahin else None
    if not m:
        print('TUNTEMATON', f.name); continue
    kohde = ulos / f'{m}.webp'
    try:
        i = Image.open(f).convert('RGBA'); i.load()
    except Exception as e:
        print('KESKEN', f.name, e); continue
    b = i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
    if b: i = i.crop(b)
    i = i.convert('RGBa'); i.thumbnail((430, 430), Image.LANCZOS); i.convert('RGBA').save(kohde, quality=78, method=6)
    print(f.name, '->', kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')
print('siluetti vielä:', ', '.join(v for k, v in pelit.items() if not (ulos / f'{k}.webp').exists() and f"  {k}: [[" in fi))

# Kummitusmökin omat kuvat: pelit/kummitus/<nimi>.png (nimet kansion kummitusmokki README:ssä)
for f in sorted((J / 'pelit/kummitus').glob('*.*')):
    if f.stem not in ('tausta', 'ovi', 'ovi-auki', 'kummitus', 'este'):
        print('TUNTEMATON', f.name); continue
    kohde = J / f'apps/web/src/leiri/kummitusmokki/{f.stem}.webp'
    i = Image.open(f)
    if f.stem == 'tausta': i = i.convert('RGB'); i.thumbnail((1920, 1080), Image.LANCZOS)
    else:
        i = i.convert('RGBA'); b = i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
        if b: i = i.crop(b)
        i = i.convert('RGBa'); i.thumbnail((640, 640), Image.LANCZOS); i = i.convert('RGBA')
    i.save(kohde, quality=80, method=6); print(f.name, '->', kohde.name, i.size, kohde.stat().st_size // 1024, 'kt')
