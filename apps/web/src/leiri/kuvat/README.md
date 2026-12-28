# Hahmot ja esineet

`python apps/web/scripts/logot.py` tuo tänne kuvat kansiosta `pelit/kuvat/` (PNG, läpinäkyvä tausta) enintään 480 pikselin kokoisina: Susijahdin roolit, pommin kolme vaihetta ja nappaava kummitus. `voitto` on lopputulosten tausta ja menee kansioon `taustat/`.

Peli käyttää kuvia komponentilla `Kuva` (`leiri/kuvat.tsx`). Jos kuvaa ei ole, tilalla on siluetti.
