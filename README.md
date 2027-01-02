# Mansikkaniemi

Peli osoitteessa https://mansikkaniemi.web.app (vanha osoite halina-96926.web.app ohjaa sinne).

Selaimessa toimiva koko perheen seurapeli. Yksi iso näyttö pyörittää peliä ja pelaajat liittyvät puhelimillaan neljän kirjaimen koodilla ilman sovellusta tai tunnusta.

**Pelit** on jaettu viiteen luokkaan sen mukaan, mitä niissä tehdään, ja sama peli voi olla useammassa. Liittymiseen riittää nimi ja tuttu puhelin palaa yhdellä napautuksella. *Lapsi pelaa* -valinta antaa laitteelle helpotukset. Aikarajoja tai nopeuspisteitä ei ole, paitsi Suurennuslasissa (kuva loittonee ajassa), Pommissa, Kierroksilla-pelissä, Hukkasanan kyselyssä ja Kuoppajaisvisan kellarissa.

- **Hauskanpito:** Saunamittari, Kuka meistä?, Sanasota ja Rikkinäinen puhelin.
- **Muksuille:** Hups, sammakko!, Missä hiiri? (seurataan televisiosta, minkä mukin alle hiiri jää), Apinoi! (esitetään kuva ilman sanoja), Harakka vei!, Suurennuslasi ja Kartalla. Perheen pienimmätkin pärjäävät ilman lukutaitoa, ja näissä on keltainen nauha. Hups, sammakko! on tehty pienimmille: kaikki taikovat salaa yhden herkun, herkkuja otetaan vuorotellen ja taiotun herkun ottaja muuttuu sammakoksi.
- **Visailu:** Täysi kymppi (kysymys ja kymmenen kohtaa: jatka tai lopeta ajoissa), Sukupolvien visa, Lähimmäs, Kummitusmökki, Meidän porukan visa ja Kuoppajaisvisa (K-18).
- **Bluffi ja päättely:** Huijari joukossa, Pötypuhetta, Kaksoisagentti, Hukkasana (vähintään 4 pelaajaa: salaista sanaa etsitään kysymällä ja hukka johtaa harhaan), Susijahti (vähintään 6 pelaajaa), Lonkeroiden yö (korttipeli, jossa viimeinen järjissään oleva voittaa), Salasähke (vähintään 4 pelaajaa: kaksi puolta lähettää vihjeitä ja sieppaa toisen koodeja), Pokkanoppa (väitteitä kaikkien nopista, ykköset ovat jokereita), Kassakaappi (neljän kuvan koodi päätellään lampuista), Karkuri (yksi pakenee mökkikylässä ja muut etsivät jälkien perusteella), Peiteoperaatio ja Kuvaoperaatio.
- **Yhteistyö:** Parioperaatio, Vaiston varassa (numerokortit pinoon pienimmästä suurimpaan puhumatta), Kuutamokeikka ja Syvissä vesissä (tikkipelejä, joissa kaikki ovat samalla puolella ja matka jatkuu seuraavana peli-iltana siitä, mihin jäätiin), Ajatustenlukija, Salainen sääntö, Ykkösvihje, Pommi saunassa ja Kierroksilla.

Kortin väri kertoo luokan ja samanväriset ovat valikossa peräkkäin. Monen pelin voi pelata tiimeinä tai niin, että jokainen kerää omat pisteensä: tapa valitaan pelin kortista. Tiimit voi arpoa, valita itse (myös omasta puhelimesta) tai pitää samoina kuin edellisessä tiimipelissä.

Kun tavoitteena on osua lähelle (Saunamittari, Lähimmäs, Kartalla), pisteitä saa sitä enemmän, mitä lähempänä vastaus on.

**Lisäpisteet:** tehtävän yksin paras saa 50 lisää ja se, joka on parhaiden joukossa monta kertaa peräkkäin, saa kasvavan putkilisän (+20, +40, enintään +80). Tietopelien, Saunamittarin, Lähimmäksen, Kuka meistä -pelin ja Sanasodan viimeinen tehtävä on tuplana. Huijarissa on lisäpisteet mutta ei tuplaa. Nopeus ei vaikuta. Säännöt: `packages/engine/src/modes/leiri/yhteiset.ts`.

**Illan muistot:** lopputuloksissa jaetaan enintään neljä kunniamainintaa siitä, mitä pelissä oikeasti tapahtui (esimerkiksi Uskottavin satuilija tai Purkumestari). Ne eivät vaikuta pisteisiin. Laskenta: `packages/engine/src/muistot.ts`.
**Animaatiot:** paljastukset kestävät noin sekunnin ja oikea vastaus näkyy aina omassa vihreäreunaisessa kortissaan. Puhelin näyttää samalla oikean ja oman vastauksen vierekkäin. Animaatiot saa pois aulasta, television ohjauspalkista tai vetäjän puhelimesta kesken pelinkin.

**Esittelyt:** jokaisella pelillä on animaatio, joka kertoo idean, kuka näkee mitä, mitä tehdään, mitä vältetään ja mistä saa pisteitä. Se avataan pyynnöstä aulasta tai pelin alkuruudusta ja vetäjä voi selata sitä puhelimestaan. Kohtaukset: `apps/web/src/esittely/kohtaukset.tsx`.
**Vakoojan paikat:** vetäjä valitsee, mitkä paikat ovat mukana (paikalliset saa pois yhdellä napilla). Joka kierrokselle arvotaan niistä 20.
**Oma paketti:** aulan valinnalla päälle tai pois. Lisätehtäviä kaikkiin peleihin; päällä ollessaan joka toinen tehtävä tulee paketista. Paketti ei ole julkisessa koodissa: tiedosto `packages/content/src/packs/oma.ts` on vain omalla koneella ja julkaisu lukee sen salaisuudesta `OMA_PAKETTI`. Muutoksen jälkeen: `node tools/paketti.mjs --pakkaa | gh secret set OMA_PAKETTI`. Ilman pakettia peli toimii muuten samoin.

**Vain aikuisille:** aulan valinnalla päälle tai pois. Rajummat tehtävät tulevat mukaan vain, jos yhdelläkään laitteella ei pelaa lapsi. Jos lapsi liittyy kesken pelin, ne poistuvat tulevista tehtävistä. Sisältö: `packages/content/src/packs/aikuiset.ts`. Sisällön linja (Kuoppajaisvisaa lukuun ottamatta): ei seksiä, kuolemaa, vakavia sairauksia eikä avioeroja, eikä vessahuumoria. Kiusoittelu kohdistuu tekoihin ja tapoihin, ei ulkonäköön tai rahaan.
**Kuoppajaisvisa (K-18):** kauhuvisa vain aikuisille, Kummitusmökin raaempi sisar. Peli on valikossa viimeisenä ja kokonaan piilossa, jos yksikin pelaaja on lapsi. Alussa on sisältövaroitus, josta vetäjä jatkaa itse tai valitsee toisen pelin. Seitsemästä tehtävästä kolme on neljän vaihtoehdon kysymyksiä ja neljä arvotaan kuudesta muusta: järjestys, leikkauspöytä (osoita kohta ruumiista), luvun arvaus, etsintäkuulutus (kuka minä olen), röntgenkuva ja tuomio (äänestys, jossa vähemmistö häviää). Väärin vastannut joutuu motellin kellariin Isännän kokeeseen (16 erilaista), jossa voi menettää sormen tai hengen. Jokaisessa kokeessa on aikaraja: kello lähtee käymään, kun ohje on luettu, tikitys voimistuu ja kello muuttuu punaiseksi. Ajan loppuessa puhelin lähettää sen, mitä ehdittiin tehdä, ja ilman vastausta uhri kuolee. Menetetty sormi vie vaihtoehdon, vihjeen tai kaksi numeroa tai tekee tehtävästä tarkemman koko pelin ajaksi. Kuollut jatkaa aaveena ja voi loppupaossa ohittaa elävän ja viedä hänen ruumiinsa. Vain yksi pääsee ulos.

- Peli ei ala, jos yhdelläkin laitteella pelaa lapsi, eikä sitä tarjota ehdotuksissa. Kesken pelin liittynyt lapsi ei näe pelistä mitään. Ikärajan pelit: `K18` tiedostossa `packages/engine/src/game.ts`.
- Pelin kulku: `packages/engine/src/modes/leiri/verivisa.ts`, kokeet: `kellari.ts`, repliikit ja kokeiden aineisto: `veritekstit.ts`, kysymykset: `packages/content/src/packs/veri.ts`, muut tehtävät: `tehtavat.ts` ja `packages/content/src/packs/verilisa.ts`. Näkymät: `apps/web/src/leiri/verivisaStage.tsx`, `verivisaPlayer.tsx` ja `veritehtavat.tsx`.
- Kuvat on mallinnettu ja renderöity itse (`apps/web/src/leiri/verivisa/`), joten niissä ei ole ulkopuolisten oikeuksia.
- Sisällön linja: tyylitelty kauhu on sallittu. Ei sairauksia, itsemurhia, hautajaisia, seksiä eikä oikeita tuoreita tai suomalaisia rikoksia.

**Kokeile yksin:** osoitteessa /kokeile (etusivulla linkki ja pelin valinnassa nappi) jokaisen pelin voi pelata yhdellä näytöllä: televisio ja yksi puhelin rinnakkain, botit pelaavat muiden puolesta. Kokeillut tehtävät eivät kulu oikeilta illoilta.
**Ääneen lukeminen:** koneääni lukee pelien säännöt ja esittelyt sekä kysymykset. Niillä on omat, toisistaan riippumattomat kytkimensä asetuksissa (ratas) aulassa, television ohjauspalkissa ja vetäjän puhelimessa.
**Äänet:** selain päästää äänet vasta, kun ison näytön sivua on kerran napautettu. Jos napautus puuttuu, siitä kerrotaan televisiossa ja vetäjän puhelimessa.
**Vetäjä:** ensimmäisenä liittynyt ohjaa aulaa ja peliä puhelimestaan; aloitusnappi, pelaajat ja asetukset ovat aina näkyvässä alapalkissa. Isoa näyttöä voi ohjata myös suoraan. Oman nimen voi vaihtaa milloin vain puhelimen yläreunasta. Vetäjä hallitsee pelaajia aulassa ja kesken pelin (*Pelaajat*): hän voi korjata nimen, vaihtaa tiimin, antaa vetäjän tehtävän toiselle ja poistaa pelaajan. Vahingossa poistetun saa takaisin samasta luettelosta. Koodi: `src/play/Hallinta.tsx`.
**Tietosuoja:** pelaajasta tallentuu vain nimimerkki, lapsimerkintä, väri, tiimi ja vastaukset. Huoneen tiedot näkevät vain siihen liittyneet. Aulan asetuksissa *Lopeta ilta* poistaa huoneen heti ja pelaaja voi poistua itse napauttamalla nimeään. Unohtuneet huoneet ja vanhat nimettömät tunnukset siivoaa kerran päivässä `tools/siivous.mjs` (`.github/workflows/siivous.yml`). Pelaajille asia kerrotaan osoitteessa /tietosuoja (`apps/web/src/Tietosuoja.tsx`): päivitä se, kun tallennettavat tiedot muuttuvat. Sivu ei ota yhteyttä muualle kuin Firebaseen: fontit ovat omalla palvelimella ja `firebase.json` estää muut lähteet (Content-Security-Policy).
**Lapset nukkumaan:** kun mukana on lapsia ja aikuisia, vetäjä voi lähettää lapset nukkumaan yhdellä napilla puhelimestaan (*Pelaajat*) milloin vain tai television aulasta. Kesken pelin painettuna peli päättyy. Lapsen puhelin kertoo ensin, että on aika mennä unille. Lapset saavat televisioon ja puhelimeensa hyvän yön toivotuksen ja oman illan yhteenvedon, tiimit jaetaan uudelleen, aikuisten tehtävät tulevat mukaan ja valikon alkuun nousevat pelit, joissa niitä on. Lapset saa takaisin peliin samasta paikasta.

**Ilta etenee:** Mansikkaniemen maisema hämärtyy kellon mukaan, talon ikkunoihin syttyy valo ja talvella puut ovat kuurassa (`src/leiri/ilta.ts`). Mikään tästä ei liiku, joten se ei kuormita konetta.

**Huoneen ovi:** ovi avataan ja suljetaan yhdellä painalluksella vetäjän puhelimesta tai televisiosta. Illan ensimmäinen peli sulkee sen itse, kun vetäjä on tarkistanut osallistujat. Sen jälkeen uusi tulija koputtaa ja vetäjä päästää hänet sisään tai ei. Mukana olevat pääsevät aina takaisin. Oikeudet: `ovi`, `paasy` ja `koputus` tiedostossa `firebase/database.rules.json`.

**Ruudun vaihto kesken pelin:** jos kone sammuu, avaa toisella koneella etusivu, valitse *Jatka kesken olevaa peliä tällä ruudulla* ja kirjoita huonekoodi (vetäjä näkee sen puhelimensa asetuksista kohdasta *Vaihda ruutua*). Vetäjä vertaa ruudun ja puhelimen lukua ja hyväksyy vaihdon, minkä jälkeen peli odottaa tauolla samassa kohdassa. Jos vetäjän puhelin on kiinni, muut pelaajat voivat hyväksyä vaihdon. Koodi: `src/host/JatkaPelia.tsx` ja `src/play/VaihdaRuutu.tsx`, oikeudet: `siirto` tiedostossa `firebase/database.rules.json`.

**Kummitusmökki** on koko perheen peli: kummituksella on tylsää ja se haluaa leikkiä. Joka toisessa huoneessa on kysymys ja joka toisessa leikki, johon kaikki osallistuvat yhtä aikaa (16 leikkiä, `packages/engine/src/modes/leiri/kokeet.ts`; niistä 12 sopii lapsille, jotka eivät osaa lukea). Tiimi onnistuu, kun ainakin puolet sen laitteista onnistuu. Huoneissa kukaan ei joudu taaksepäin eikä rangaistukseen: raaemmat kellarikokeet ovat Kuoppajaisvisassa. Loppujuoksussa oikea valinta vie askeleen eteenpäin ja väärä askeleen taaksepäin, samoin Kuoppajaisvisan loppupaossa.

**Vaikeus seuraa osaamista:** kun visan kysymykset, Kummitusmökin leikit tai Harakan pöydät menevät toistuvasti oikein, seuraava on hieman vaikeampi ja päinvastoin. Lapsilla ja aikuisilla on oma tasonsa ja se kestää illan loppuun (`packages/engine/src/modes/leiri/taito.ts`). Peli ei kerro siitä pelaajille.
**Palkintojenjako:** pelin lopussa sijat paljastetaan kolmannesta ensimmäiseen ja voittajan paita nousee salkoon. Siihen menee viisi sekuntia. Sen voi ohittaa vetäjän puhelimesta, televisiosta tai välilyönnillä. Yhteispeleissä ja tasapelissä mennään suoraan tuloksiin.
**Pelin valinta:** valitaan luokka, peli ja kierrosmäärä. Kummitusmökissä, Kuoppajaisvisassa, Meidän porukan visassa, Kierroksilla-pelissä, Vaiston varassa -pelissä, Pokkanopassa, Karkurissa, Salasähkeessä ja Apinoi!-pelissä pituus on sovitettu valmiiksi, joten kierroksia ei kysytä (`VAKIOMITTAISET` tiedostossa `packages/engine/src/plans.ts`). Pelit, joihin pelaajat eivät riitä, ovat himmeinä ja kertovat, montako tarvitaan. Pelin jälkeen vetäjä näkee kolme ehdotusta seuraavaksi peliksi sekä napit *Sama uudestaan* ja *Kaikki pelit*; valittu peli alkaa heti.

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

## Pelaaminen

- Peli ehdottaa tiimejä (`apps/web/src/lib/joukkueet.ts`): lapset omaansa, jos niin on valittu ja muut suunnilleen yhtä suuriin. Käsin tehty siirto lukitsee jaon ja myöhässä tulleet sijoitetaan sopivaan tiimiin.
- Vastausvaihe päättyy, kun kaikki ovat vastanneet. Muuten peli etenee isännän **Jatka**-napista, välilyönnistä tai oikeasta nuolesta.
- Iso näyttö lukee tekstit ääneen valmiilla äänitteillä (`docs/PUHE.md`), joten selaimella tai laitteen omilla äänillä ei ole väliä. Lasten laitteissa on lisäksi **Kuuntele**-nappi. Kuoppajaisvisassa puhuu kertojan tilalla motellin Isäntä, eikä kysymyksiä lueta.
- Sisältö on tiedostoissa `packages/content/src/packs/leiri.ts`, `leiri-lisaa.ts` ja `uudet.ts` (sanapelit, Pötypuhe ja Salaisen säännön säännöt) sekä `packages/content/src/paikat.ts` (Vakoojan paikat). Yksi rivi on yksi tehtävä. Host muistaa selaimessaan, mitä on jo näytetty ja tarjoaa uudet tehtävät ensin.
- Samalla laitteella voi pelata kaksi: nimi "Anni+Eetu" näkyy Kuka meistä? -pelissä kahtena henkilönä.
- Joulutehtävät (`teema: 'joulu'`) ovat mukana vain, kun jouluteema valitaan aulassa.
- Repo on julkinen: perheen nimiä tai tarinoita ei kirjoiteta siihen.
- Kuvat ovat siluetteja game-icons.net-kirjastosta (Lorc, Delapouite ym., CC BY 3.0; maininta on etusivulla). Fontit Figtree ja Unbounded ovat avoimia (SIL Open Font License 1.1). Uudet kuvat poimitaan komennolla `node apps/web/scripts/ikonit.mjs`. Maisemat piirretään koodilla tiedostossa `apps/web/src/leiri/maisema.tsx` ja pelien omat näyttämöt ovat tiedostossa `nayttamot.tsx`.
- Suurennuslasin valokuvat ovat kansiossa `apps/web/src/assets/lahikuvat` (neliö, enintään 900 px, webp) ja niiden vaihtoehdot tiedostossa `packages/content/src/packs/lahikuvat.ts`. Vain CC0- tai public domain -kuvia; lähde kirjataan tiedostoon [LAHTEET.md](apps/web/src/assets/lahikuvat/LAHTEET.md). Testi tarkistaa, että kuva, rivi ja lähde löytyvät.
- Vakoojan paikkojen ja vakoojan oman kortin kuvat laitetaan kansioon `apps/web/src/assets/paikat`. Alkuperäiset pienennetään komennolla `python apps/web/scripts/paikat.py`. Tiedostonimet ja ohje: [LUEMINUT.md](apps/web/src/assets/paikat/LUEMINUT.md). Puuttuvan kuvan tilalla näkyy siluetti.
- Kuvaoperaatio-pelin kuvat tuodaan kansiosta `pelit/koodikuvat/` komennolla `python apps/web/scripts/koodikuvat.py`. Peli tulee valikkoon itsestään, kun kuvia on 20. Ohje: [LUEMINUT.md](apps/web/src/assets/koodikuvat/LUEMINUT.md).
- Pelaajien hahmot tuodaan kansiosta `pelit/hahmot/` komennolla `python apps/web/scripts/hahmot.py`. Nimet ovat tiedostossa `apps/web/src/lib/hahmot.ts`. Hahmot ja niiden valinta tulevat näkyviin, kun kaikilla 20 hahmolla on kuva. Siihen asti pelaajan merkkinä on nimikirjain.
- Karttadata (`packages/content/src/maps.json`) on tehty Natural Earthin vapaasta aineistosta (world-atlas 2.0.2).
- Puhelin lataa vain ne kuvat, joita se näyttää: siluetit tulevat yksitellen (`scripts/ikonipalat.ts`, `src/leiri/kuvavarasto.ts`) ja kartat vasta karttapelissä. Hitaan verkon varalta kuvat voi ladata valmiiksi aulasta tai ohjeesta (`src/lib/esilataus.ts`). Televisio hakee aulassa vain valitun pelin maiseman.
- Kaikkia pelejä voi kokeilla yhdellä koneella osoitteessa /kokeile. Sama näkymä on myös erillisenä tiedostona: `npm run build:demo` → `apps/web/dist-demo/halina-demo.html`.
- Lähimmäs-pelin luvut ovat arvioitavia (korkeuksia, painoja, matkoja), eivät ulkoa opeteltavia faktoja.

## Testit

| Taso | Komento |
| --- | --- |
| Pelimoottori (Vitest + fast-check) ja kysymyspaketit | `npm test` |
| Tietokannan tietoturvasäännöt emulaattoria vasten | `npm run test:rules` |
| Päästä päähän: Kymmenottelu ja muut pelit (4 laitetta), vetäjä, lapset nukkumaan, häiriöt (10 laitetta), tietojen poisto, saavutettavuus (axe ja näppäimistö) ja jokainen peli Kokeile yksin -tilassa | `npm run test:e2e` |
| Tyypit | `npm run typecheck` |

## Rakenne

```text
apps/web/            React + Vite + TS: /host, /play, /kokeile, /tietosuoja
packages/engine/     pelimoottori ja pelimuodot (puhdas TS, ei Firebase-riippuvuutta)
packages/content/    pelien sisältö riveinä (yleinen, joulu ja oma paketti)
tools/bots/          bottipelaajat
tools/siivous.mjs    vanhentuneiden huoneiden ja tunnusten poisto
firebase/            database.rules.json + sääntötestit
```

Hostin selain on pelin ainoa tuomari: se ajaa moottoria ja Firebase Realtime Database vain välittää tilan. Oikeat vastaukset ovat vain `hostOnly`-puussa, jota pelaajat eivät voi lukea. Uusi peli lisätään yhtenä moduulina `packages/engine/src/modes/leiri/` ja rekisteröidään `MODES`-tauluun.

## Julkaisu Firebaseen

Käyttöönotto (kerran):

1. Luo Firebase-projekti. Ota käyttöön **Realtime Database** (alue `europe-west1`) ja **Authentication → Anonymous**.
2. Lisää projektiin Web-sovellus ja kopioi sen asetukset.
3. Lisää GitHub-repoon:
   - **Variables:** `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_DATABASE_URL`, `VITE_FIREBASE_APP_ID`
   - **Secret:** `FIREBASE_SERVICE_ACCOUNT` (palvelutilin JSON; roolit Firebase Hosting Admin + Firebase Realtime Database Admin + siivousta varten Firebase Authentication Admin)
4. Push `main`-haaraan → testit → `firebase deploy --only hosting,database`. Jokainen PR saa esikatseluosoitteen.

Käsin: `npx firebase login`, täytä `apps/web/.env.local` (mallina `.env.example`) ja aja `npx firebase deploy --project <projekti-id>` (`npm run build` ensin).
