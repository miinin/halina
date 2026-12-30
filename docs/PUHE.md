# Kertojan äänet

Televisio lukee kysymykset ja ohjeet valmiiksi tehdyillä äänitteillä. Pelissä on vain yksi kertoja: laitteen omaa puhesynteesiä ei käytetä. Ainoa poikkeus on Kuoppajaisvisa, jossa puhuu motellin Isäntä omalla äänellään. Siinä kysymyksiä ei lueta, koska kaikki pelaajat ovat aikuisia. Pelaajien nimistä ja vastauksista ei ole äänitteitä, joten ne näkyvät ruudulla, ja kertoja ohjaa katsomaan sitä. Testi `apps/web/src/lib/puhutaan.test.ts` tarkistaa, että jokaisella television lauseella on teksti äänitettäväksi.

## Miten äänite löytyy

Äänitteen nimi on tunniste, joka lasketaan lauseen tekstistä (`apps/web/src/lib/valmiitAanet.ts`). Kun teksti muuttuu, vanha äänite ei enää osu, ja lause jää lukematta (kertoja sanoo "Katsokaa ruutua!"), kunnes siitä tehdään uusi äänite. Mikään ei siis lue väärää tekstiä.

`/puhe/avaimet.json` luettelee äänitteet, jotka ovat olemassa. Itse äänet ovat osoitteessa `/puhe/<tunniste>.mp3`.

## Miten puhe alkaa ajoissa

- Äänite haetaan kokonaan muistiin ennen soittoa ja tärkeänä (`apps/web/src/lib/aanivarasto.ts`). Tavallinen äänielementin lataus jäi jonoon kymmenien valikkokuvien taakse, ja esittelyn ensimmäinen lause saattoi jäädä kokonaan kuulumatta.
- Esittely hakee avattaessa kaikkien kohtaustensa äänet, ja kohtauksen aika käy vasta, kun ääni on alkanut.
- Ensimmäisen äänitteen edessä on kolmasosasekunti lähes äänetöntä kohinaa, joka herättää television tai Bluetooth-kaiuttimen.

## Missä äänet ovat

Ne eivät ole gitissä. Ne ovat GitHubin julkaisussa `puhe` pakettina `aanet.tar`, jonka `.github/workflows/deploy.yml` purkaa sivuston mukaan. Jos julkaisua ei ole, sivusto toimii ilman kertojaa.

## Isännän ääni

Luettelossa Isännän rivit on merkitty kentällä `pahis` ja ne, joiden perään kuuluu nauru, kentällä `nauru`. Puhe tehdään samalla mallilla kuin kertojan, mutta matalalla ja kiireettömällä näyteäänellä. Kenenkään oikean ihmisen ääntä ei ole matkittu.

- Selkeys on tärkeintä. Jokaisesta virkkeestä tehdään monta ottoa, litterointi mittaa ne ja paras jää talteen.
- Tehosteita on vain vähän: hieman murinaa ja kellarin kaikua. Puhetta ei madalleta jälkikäteen, sillä se teki sanoista epäselviä.
- Rivit eivät saa olla samoja kuin kertojalla, sillä samalla tekstillä on vain yksi äänite.
- Isäntä puhuu, kun jompikumpi ääneen lukemisen kytkimistä on päällä.

## Kauhuäänet

Kuoppajaisvisan kellot, narinat, kirkaisut ja kuiskaukset ovat samassa paketissa nimellä `t-<nimi>.mp3`, ja niiden tunnisteet ovat luettelossa `avaimet.json`. Luettelo ja se, missä vaiheessa mikäkin soi, on tiedostossa `apps/web/src/lib/tehosteet.ts`. Ääni soi kerran vaiheen alussa, ja Isäntä odottaa sen ajan. Mikään ei soi taustalla koko ajan. Jos äänitettä ei ole, peli käyttää laskettua ääntä.

| Ääni | Lähde |
| --- | --- |
| `kello`, `kellot` | dADDoiT, freesound 56926 ja 57191, CC0 |
| `ovi` | stijnjobse, freesound 103401, CC0 |
| `askeleet` | RutgerMuller, freesound 155858, CC0 |
| `ukkonen` | daveincamas, freesound 161519, CC0 |
| `varis` | Bansemer, freesound 117293, CC0 |
| `pollo` | Joseph Sardin, Chouette hulotte 2, Wikimedia Commons, CC0 |
| `koputus` | Knocking on wood or door, Wikimedia Commons, public domain |
| `aave` | Nick121087, Demonic Woman Scream, Wikimedia Commons, CC0 |
| `kirkaisu2`, `kirkaisu3` | USC:n huutoäänitykset (VOXScrm), Wikimedia Commons, CC0 |
| `kirkaisu1`, `kirves`, `sydan`, `urut` | laskettu itse |
| `kuiskaus1`–`kuiskaus4` | puhemallin lauseet, joiden sävel on korvattu kohinalla |

## Muiden pelien äänet

Jokainen peli alkaa omalla äänellään: Saunamittarissa sihahtaa löyly, koodipeleissä kuuluu morsetusta ja Kartalla tuuttaa laiva tai kulkee juna. Lisäksi ääni kuuluu yhdessä tai kahdessa pelin kohdassa. Äänet ovat vaimeampia kuin puhe, ja kertoja odottaa niiden ajan.

- Pelottavat äänet kuuluvat vain Kuoppajaisvisaan ja Susijahtiin. Kummitusmökissä on vain kevyitä ääniä. Testi `tehosteet.test.ts` vahtii tätä.
- Pelin tavalliset merkkiäänet (oikein, väärin, tulos) soivat aina, myös teemaäänen kanssa.
- Peli hakee oman äänensä ja seuraavan pelin alun muistiin etukäteen.

| Ääni | Lähde |
| --- | --- |
| `taputus` | snakebarney, freesound 138114, CC0 |
| `aallot` | Carlvus, freesound 182613, CC0 |
| `juna` | felix.blume, freesound 159445, CC0 |
| `kukko` | signorvaso, freesound 154957, CC0 |
| `sirkat` | ianjuby, freesound 134802, CC0 |
| `kaato` | Swoboman87, freesound 108451, CC0 |
| `natina` | stijnjobse, freesound 103401, CC0 |
| `nappaimet` | keweldog, freesound 181708, CC0 |
| `nauru` | Eneasz, freesound 119459, CC0 |
| `harakka` | nigelcoop, freesound 75162, CC0 (variksen raakunnasta leikattu) |
| `loyly`, `hiipii`, `hiipii2`, `morse1`–`morse4`, `rummut`, `kolikot`, `koulukello`, `kamera`, `laiva`, `susi`, `boing`, `puhelin`, `harppu`, `lukko`, `gong`, `sytytys`, `pilli` | laskettu itse |

Nauhoitteet ovat ESC-50-kokoelmasta (github.com/karolpiczak/ESC-50), josta on käytetty vain CC0-lisensoituja leikkeitä.

## Kun sama teksti äänitetään uudelleen

Selain pitää äänitteen muistissa viikon. Nosta silloin lukua `VERSIO` tiedostossa `apps/web/src/lib/valmiitAanet.ts`, jolloin osoite vaihtuu ja kaikki kuulevat uuden äänitteen.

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
