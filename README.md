# Mansikkaniemi

Peli osoitteessa https://mansikkaniemi.web.app (vanha osoite halina-96926.web.app ohjaa sinne).

Selaimessa toimiva koko perheen seurapeli. Yksi iso näyttö pyörittää peliä, ja pelaajat liittyvät puhelimillaan neljän kirjaimen koodilla ilman sovellusta tai tunnusta.

**Pelit** (liittymiseen riittää nimi, ja tuttu puhelin palaa yhdellä napautuksella. Peli antaa jokaiselle oman värin. *Lapsi pelaa* -valinta antaa laitteelle helpotukset. Leirejä on vain leirien kisoissa ja Peitesanoissa: peli jakaa ne valmiiksi, ja vetäjä voi muuttaa jakoa. Leirissä yksi tai useampi laite, jokainen laite pääsee vastaamaan. Ei aikarajoja eikä nopeuspisteitä, paitsi Suurennuslasissa, jossa kuva loittonee ajassa, Pommissa ja Kolmessa kierroksessa):

*Uudet pelit* (ei leiripisteitä: jokainen kerää omat pisteensä, tai tulos on kaikkien yhteinen)

- Huijaa ja paljasta: Vakooja mökissä, Mökin ihmissusi (vähintään 6 laitetta) ja Pötypuhetta
- Kaikki samalla puolella: Salainen sääntö, Pommi saunassa, Sama vihje ja Kolme kierrosta
- Sanoja ja piirroksia: Rikkinäinen puhelin, Samalla aallolla (aina pareittain; parittomalla määrällä yksi vuorollaan tauolla) ja Peitesanat (leirit muodostavat kaksi puolta)

*Leirien kisat* (leirit keräävät yhteisiä pisteitä)

- Esitä, keksi ja äänestä: Saunamittari, Kuka meistä?, Heitto ja Huijari joukossa
- Tieto ja tarkkuus: Lähimmäs, Harakka vei!, Kolmen tason visa, Suurennuslasi, Kartalla ja Kummitusmökki

**Oma paketti:** aulan valinnalla päälle tai pois. Lisätehtäviä kaikkiin peleihin; päällä ollessaan joka toinen tehtävä tulee paketista. Sisältö: `packages/content/src/packs/oma.ts`.
**Kokeile yksin:** osoitteessa /kokeile (etusivulla linkki ja pelin valinnassa nappi) jokaisen pelin voi pelata yhdellä näytöllä: televisio ja yksi puhelin rinnakkain, botit pelaavat muiden puolesta. Kokeillut tehtävät eivät kulu oikeilta illoilta.
**Ääneen lukeminen:** koneääni lukee kysymykset ja halutessa pelien säännöt. Kytkimet ovat aulassa, television ohjauspalkissa ja vetäjän puhelimessa.
**Äänet:** selain päästää äänet vasta, kun ison näytön sivua on kerran napautettu. Jos napautus puuttuu, siitä kerrotaan televisiossa ja vetäjän puhelimessa.
**Vetäjä:** ensimmäisenä liittynyt ohjaa aulaa ja peliä puhelimestaan; aloitusnappi, pelaajat ja asetukset ovat aina näkyvässä alapalkissa. Isoa näyttöä voi ohjata myös suoraan. Oman nimen voi vaihtaa milloin vain puhelimen yläreunasta, ja vetäjä voi korjata muidenkin nimet.
**Pelin valinta:** oletuksena valitaan yksi peli ja sen kierrosmäärä. Pelin jälkeen vetäjä näkee kolme ehdotusta seuraavaksi peliksi sekä napit *Sama uudestaan* ja *Kaikki pelit*; valittu peli alkaa heti. Toinen tapa on **kokoelma**: uusista peleistä Kaikki uudet, Huijarien ilta ja Yhteispelien ilta, leirien kisoista Leiri-ilta (kaikki kisat), Lyhyt leiri-ilta, Naurupaketti, Tietäjien ilta ja Pikkuväen ilta. Kokoelman voi myös koota itse, arpoa tai tallentaa selaimeen.

## Paikallinen testaus

Vaatimukset: Node.js 22 ja Java 21 (Firebase-emulaattorit tarvitsevat Javan).

```bash
npm install
npm run dev        # Auth- ja Database-emulaattorit + Vite samaan aikaan
```

| Osoite | Mitä |
| --- | --- |
| http://localhost:5173/host | Hostin iso näyttö |
| http://localhost:5173/play?devPlayer=1 | Pelaaja 1 (`devPlayer=2`, `3`… = eri pelaajat samassa selaimessa) |
| http://localhost:4000 | Emulator UI – tietokannan tila livenä |

- **Pelaa yksin botteja vastaan:** `npm run bots -- --room ABCD --count 8 --accuracy 0.6`
- **Nopeampi testipeli:** hostin aulassa on dev-tilassa valinta "Nopeus (dev)" (×2…×10).
- **Oikeat puhelimet samassa Wi-Fissä:** `npm run dev:lan`, jolloin QR-koodi osoittaa koneen LAN-IP:hen.

## Leiri-ilta

- Peli jakaa leirit (`apps/web/src/lib/joukkueet.ts`): lapset omaansa ja aikuiset suunnilleen yhtä suuriin. Käsin tehty siirto lukitsee jaon, ja myöhässä tulleet sijoitetaan sopivaan leiriin. *Jaa leirit uudelleen* arpoo uuden jaon.
- Vastausvaihe päättyy, kun kaikki ovat vastanneet. Muuten peli etenee isännän **Jatka**-napista, välilyönnistä tai oikeasta nuolesta.
- Iso näyttö lukee tekstit ääneen, jos selaimessa on suomenkielinen ääni (Windowsissa varmin on Edge). Lasten laitteissa on lisäksi **Kuuntele**-nappi.
- Sisältö on tiedostoissa `packages/content/src/packs/leiri.ts`, `leiri-lisaa.ts` ja `uudet.ts` (sanapelit, Vakoojan paikat, Pötypuhe ja Salaisen säännön säännöt) (yksi rivi = yksi tehtävä). Host muistaa selaimessaan, mitä on jo näytetty, ja tarjoaa uudet tehtävät ensin.
- Samalla laitteella voi pelata kaksi: nimi "Anni+Eetu" näkyy Kuka meistä? -pelissä kahtena henkilönä.
- Joulutehtävät (`teema: 'joulu'`) ovat mukana vain, kun jouluteema valitaan aulassa.
- Repo on julkinen: perheen nimiä tai tarinoita ei kirjoiteta siihen.
- Kuvat ovat siluetteja game-icons.net-kirjastosta (Lorc, Delapouite ym., CC BY 3.0; maininta on etusivulla). Uudet kuvat poimitaan komennolla `node apps/web/scripts/ikonit.mjs`. Maisemat piirretään koodilla tiedostossa `apps/web/src/leiri/maisema.tsx`.
- Vakoojan paikkojen ja vakoojan oman kortin kuvat laitetaan kansioon `apps/web/src/assets/paikat`. Alkuperäiset pienennetään komennolla `python apps/web/scripts/paikat.py`. Tiedostonimet ja ohje: [LUEMINUT.md](apps/web/src/assets/paikat/LUEMINUT.md). Puuttuvan kuvan tilalla näkyy siluetti.
- Karttadata (`packages/content/src/maps.json`) on tehty Natural Earthin vapaasta aineistosta (world-atlas 2.0.2).
- Kaikkia pelejä voi kokeilla yhdellä koneella osoitteessa /kokeile. Sama näkymä on myös erillisenä tiedostona: `npm run build:demo` → `apps/web/dist-demo/halina-demo.html`.
- Lähimmäs-pelin luvut ovat arvioitavia (korkeuksia, painoja, matkoja), eivät ulkoa opeteltavia faktoja.

## Testit

| Taso | Komento |
| --- | --- |
| Pelimoottori (Vitest + fast-check) ja kysymyspaketit | `npm test` |
| Tietokannan tietoturvasäännöt emulaattoria vasten | `npm run test:rules` |
| Päästä päähän: Leiri-ilta (4 laitetta), vetäjä ja jokainen peli Kokeile yksin -tilassa | `npm run test:e2e` |
| Tyypit | `npm run typecheck` |

## Rakenne

```text
apps/web/            React + Vite + TS: /host, /play, /kokeile
packages/engine/     pelimoottori ja pelimuodot (puhdas TS, ei Firebase-riippuvuutta)
packages/content/    pelien sisältö riveinä (yleinen, joulu ja oma paketti)
tools/bots/          bottipelaajat
firebase/            database.rules.json + sääntötestit
```

Hostin selain on pelin ainoa tuomari: se ajaa moottoria, ja Firebase Realtime Database vain välittää tilan. Oikeat vastaukset ovat vain `hostOnly`-puussa, jota pelaajat eivät voi lukea. Uusi peli lisätään yhtenä moduulina `packages/engine/src/modes/leiri/` ja rekisteröidään `MODES`-tauluun.

## Julkaisu Firebaseen

Käyttöönotto (kerran):

1. Luo Firebase-projekti. Ota käyttöön **Realtime Database** (alue `europe-west1`) ja **Authentication → Anonymous**.
2. Lisää projektiin Web-sovellus ja kopioi sen asetukset.
3. Lisää GitHub-repoon:
   - **Variables:** `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_DATABASE_URL`, `VITE_FIREBASE_APP_ID`
   - **Secret:** `FIREBASE_SERVICE_ACCOUNT` (palvelutilin JSON; roolit Firebase Hosting Admin + Firebase Realtime Database Admin)
4. Push `main`-haaraan → testit → `firebase deploy --only hosting,database`. Jokainen PR saa esikatseluosoitteen.

Käsin: `npx firebase login`, täytä `apps/web/.env.local` (mallina `.env.example`) ja aja `npx firebase deploy --project <projekti-id>` (`npm run build` ensin).
