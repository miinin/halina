# Kummitusmökin omat kuvat

`python apps/web/scripts/logot.py` tuo tänne kuvat kansiosta `pelit/kummitus/`. Kun kuva on olemassa, peli käyttää sitä piirroksen sijaan.

| tiedosto | mitä | koko |
| --- | --- | --- |
| `tausta.png` | mökin pimeä eteinen, ei hahmoja, keskiosa rauhallinen | 1920 × 1080 |
| `ovi.png` | suljettu ulko-ovi, läpinäkyvä tausta | korkeus 800 |
| `ovi-auki.png` | sama ovi auki, ulkona yö | korkeus 800 |
| `kummitus.png` | kummitus oikealle katsoen, läpinäkyvä tausta | korkeus 800 |
| `hahmo1.png`, `hahmo2.png` | hiiviskelijä rohkeana ja säikähtäneenä, asu kirkkaan vihreä: peli värjää sen tiimin väriseksi | korkeus 800 |
| `este.png` | laudoilla ja lukolla suljettu tie | korkeus 800 |

Läpinäkyvän taustan sijasta käy myös tasainen pinkki (#FF00FF): skripti poistaa sen.
