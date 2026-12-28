# Kertojan äänet

Televisio lukee kysymykset ja ohjeet valmiiksi tehdyillä äänitteillä. Pelissä on vain yksi ääni: laitteen omaa puhesynteesiä ei käytetä. Pelaajien nimistä ja vastauksista ei ole äänitteitä, joten ne näkyvät ruudulla, ja kertoja ohjaa katsomaan sitä. Testi `apps/web/src/lib/puhutaan.test.ts` tarkistaa, että jokaisella television lauseella on teksti äänitettäväksi.

## Miten äänite löytyy

Äänitteen nimi on tunniste, joka lasketaan lauseen tekstistä (`apps/web/src/lib/valmiitAanet.ts`). Kun teksti muuttuu, vanha äänite ei enää osu, ja lause jää lukematta (kertoja sanoo "Katsokaa ruutua!"), kunnes siitä tehdään uusi äänite. Mikään ei siis lue väärää tekstiä.

`/puhe/avaimet.json` luettelee äänitteet, jotka ovat olemassa. Itse äänet ovat osoitteessa `/puhe/<tunniste>.mp3`.

## Miten puhe alkaa ajoissa

- Äänite haetaan kokonaan muistiin ennen soittoa ja tärkeänä (`apps/web/src/lib/aanivarasto.ts`). Tavallinen äänielementin lataus jäi jonoon kymmenien valikkokuvien taakse, ja esittelyn ensimmäinen lause saattoi jäädä kokonaan kuulumatta.
- Esittely hakee avattaessa kaikkien kohtaustensa äänet, ja kohtauksen aika käy vasta, kun ääni on alkanut.
- Ensimmäisen äänitteen edessä on kolmasosasekunti lähes äänetöntä kohinaa, joka herättää television tai Bluetooth-kaiuttimen.


## Missä äänet ovat

Ne eivät ole gitissä. Ne ovat GitHubin julkaisussa `puhe` pakettina `aanet.tar`, jonka `.github/workflows/deploy.yml` purkaa sivuston mukaan. Jos julkaisua ei ole, sivusto toimii ilman kertojaa.

## Uudet äänitteet

1. Tee luettelo luettavista teksteistä:
   `npx vite-node --root apps/web apps/web/scripts/puhe-tekstit.ts tekstit.json`
2. Tee äänet paikallisella puhemallilla (Chatterbox, suomeksi hienosäädetty). Jokaisesta puuttuvasta tunnisteesta tehdään `<tunniste>.mp3` kentän `puhe` tekstistä. Kentässä luvut ovat jo sanoina.
3. Kuuntele tai litteroi äänet, ennen kuin julkaiset ne: malli jättää joskus sanan pois.
4. Tee samaan kansioon `avaimet.json`, joka on luettelo kaikista tunnisteista, ja pakkaa kansion sisältö (ei itse kansiota) tiedostoksi `aanet.tar`.
5. Vie paketti ja julkaise sivusto uudelleen:
   ```
   gh release upload puhe aanet.tar --clobber
   gh workflow run deploy.yml
   ```
