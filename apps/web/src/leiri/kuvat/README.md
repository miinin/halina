# Hahmot ja esineet

`python apps/web/scripts/logot.py` tuo tänne kuvat kansiosta `pelit/kuvat/` (PNG, läpinäkyvä tausta) enintään 480 pikselin kokoisina: Susijahdin roolit, pommin kolme vaihetta ja nappaava kummitus. `voitto` on lopputulosten tausta ja menee kansioon `taustat/`.

Hukkasanan kuvat tulevat kansiosta `pelit/hukkasana/` (pinkki tausta poistetaan) ja Vaiston varassa -pelin symbolit yhdestä kuvasta `pelit/kuvat/vaistonvarassasymbolit`. Kuutamokeikan ja Syvissä vesissä -pelin symbolit tulevat kansiosta `pelit/matkat/`, ja niille tehdään vaalea reuna.

Peli käyttää kuvia komponentilla `Kuva` (`leiri/kuvat.tsx`). Jos kuvaa ei ole, tilalla on siluetti.

Kassakaapin koodikuvat tulevat kansiosta `pelit/kassakaappi/` (pinkki tausta poistetaan) ja Karkurin maasto tiedostosta `pelit/karkuri/kylakartta`. Kunnes kuvat on tuotu, peli näyttää siluetit ja piirretyn maaston.
