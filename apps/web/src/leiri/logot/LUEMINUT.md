# Pelien omat logot

Helpoin tapa: tallenna kuva projektin juureen kansioon `pelit/` pelin nimellä (esim. `pelit/kaksoisagentti.png`) ja aja `python apps/web/scripts/logot.py`. Se rajaa ja pienentää kuvan ja laittaa sen tähän kansioon.

Voit myös laittaa tähän kansioon neliön muotoinen kuva, jonka nimi on pelin tunnus, esim. `vakooja.webp` (myös png, jpg ja svg käyvät). Kuva korvaa pelin siluetin kaikissa valikoissa. Sopiva koko on 512 × 512 pikseliä. Puuttuvien tilalla näkyy siluetti.

`mittari` Saunamittari, `eniten` Kuka meistä?, `sutkaus` Sanasota, `huijari` Huijari joukossa, `peitesanat` Peiteoperaatio, `koodikuvat` Kuvaoperaatio, `koodipari` Parioperaatio, `lahin` Lähimmäs, `kummitus` Kummitusmökki, `harakka` Harakka vei!, `tasovisa` Sukupolvien visa, `suurennus` Suurennuslasi, `kartta` Kartalla, `vakooja` Kaksoisagentti, `ihmissusi` Susijahti, `potypuhe` Pötypuhetta, `puhelin` Rikkinäinen puhelin, `aalto` Ajatustenlukija, `saanto` Salainen sääntö, `sammakko` Hups, sammakko!, `hukkasana` Hukkasana, `vaisto` Vaiston varassa, `kuutamo` Kuutamokeikka, `pokka` Pokkanoppa, `kaappi` Kassakaappi, `karkuri` Karkuri, `hiiri` Missä hiiri?, `apinoi` Apinoi!, `kymppi` Täysi kymppi, `sahke` Salasähke, `lonkero` Lonkeroiden yö, `syvyys` Syvissä vesissä, `samavihje` Ykkösvihje, `pommi` Pommi saunassa, `kolme` Kierroksilla, `porukka` Meidän porukan visa.

`luokka-lapset` on luokan Muksuille tarra. Sen koostaa `scripts/luokkakuvat.py`; oman kuvan voi antaa tiedostona `pelit/luokat/lapset.png`. Muiden luokkien tarrat tuo `scripts/logot.py`.
