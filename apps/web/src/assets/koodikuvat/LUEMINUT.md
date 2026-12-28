# Koodikuvat-pelin kuvat

1. Tallenna kuvat projektin juureen kansioon `pelit/koodikuvat/` (esim. `1.png`, `2.png`). Nimi saa olla mikä tahansa. Neliö ja läpinäkyvä tausta sopivat parhaiten.
2. Aja `python apps/web/scripts/koodikuvat.py`. Se siistii reunat, pienentää kuvat tähän kansioon ja kirjoittaa listan `packages/engine/src/koodikuvat.ts`. Lähdekansiosta poistettu kuva poistuu myös pelistä.
3. Peli tulee valikkoon itsestään, kun kuvia on vähintään 20. Sitä ennen sitä voi kokeilla sivulla `/kokeile`, ja puuttuvien tilalla on kameran kuva.

Yhteen pöytään tulee 20 kuvaa. Peli ottaa aina ensin ne, joita ei ole vielä nähty, joten mitä enemmän kuvia, sitä harvemmin samat toistuvat.
