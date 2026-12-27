# Vakooja mökissä: paikkojen kuvat

Peli käyttää tämän kansion kuvia. Puuttuvan kuvan tilalla näkyy siluetti, joten kuvia voi lisätä yksi kerrallaan.

1. Laita alkuperäinen kuva repon juureen kansioon `vakooja/` alla olevalla nimellä (`.jpeg`, `.jpg`, `.png` tai `.webp`).
   Kansio ei mene GitHubiin, koska alkuperäiset ovat isoja.
2. Aja `python apps/web/scripts/paikat.py`. Se pienentää kuvat tähän kansioon. Yhden kuvan voi tehdä antamalla sen nimen: `paikat.py vakooja`.
3. Uusi paikka tarvitsee myös rivin listaan `PAIKAT_RIVIT` (`packages/content/src/paikat.ts`). Rivin lopussa `|*` merkitsee paikallisen paikan.
4. Julkaise muutos.

- Muoto: pystykuva 3:4
- Kuva näkyy pelissä kokonaan, joten paikan nimi luetaan kuvaan piirretystä kyltistä. Skripti poistaa vain valkoisen reunuksen.
- Kyltin ylimääräisen sanan voi peittää lisäämällä sen alueen skriptin `PEITA`-taulukkoon.
- Kyltissä ei ole pikkukuvia nimen vieressä. Jos uudessa kuvassa on, lisää niiden alueet skriptin `PIKKUKUVAT`-taulukkoon.
- Repo on julkinen: käytä vain kuvia, jotka saa julkaista

| Tiedosto | Paikka |
| --- | --- |
| `mansikkaniemi.jpeg` | Mansikkaniemi |
| `ruokolahti.jpeg` | Ruokolahti |
| `satama.jpeg` | Lappeenrannan satama |
| `imatrankoski.jpeg` | Imatrankoski |
| `kummakivi.jpeg` | Kummakivi |
| `ruotsinlaivanyokerho.jpeg` | Ruotsinlaivan yökerho |
| `taloyhtiontalkoot.jpeg` | Taloyhtiön talkoot |
| `yleinensauna.jpeg` | Yleinen sauna |
| `kesafestarit.jpeg` | Kesäfestarit |
| `kirpputori.jpeg` | Kirpputori |
| `pilkkikilpailut.jpeg` | Pilkkikilpailut |
| `kylakauppa.jpeg` | Kyläkauppa |
| `huoltoasemankahvio.jpeg` | Huoltoaseman kahvio |
| `pakohuone.jpeg` | Pakohuone |
| `elokuvankuvauspaikka.jpeg` | Elokuvan kuvauspaikka |
| `hylattyhuvipuisto.jpeg` | Hylätty huvipuisto |
| `keskiaikaisetmarkkinat.jpeg` | Keskiaikaiset markkinat |
| `maanalainenbunkkeri.jpeg` | Maanalainen bunkkeri |
| `tositv.jpeg` | Tosi-tv:n kuvaukset |
| `antiikkihuutokauppa.jpeg` | Antiikkihuutokauppa |
| `salainenagenttikoulu.jpeg` | Salainen agenttikoulu |
| `aikakoneenlaboratorio.jpeg` | Aikakoneen laboratorio |
| `sukellusvene.jpeg` | Sukellusvene |
| `kummitustalo.jpeg` | Kummitustalo |
| `elaintarha.jpeg` | Eläintarha |
| `hiihtokeskus.jpeg` | Hiihtokeskus |
| `lentokentta.jpeg` | Lentokenttä |
| `sairaala.jpeg` | Sairaala |
| `taidemuseo.jpeg` | Taidemuseo |
| `ravintola.jpeg` | Ravintola |
| `uimahalli.jpeg` | Uimahalli |
| `teatteri.jpeg` | Teatteri |
| `paloasema.jpeg` | Paloasema |
| `rautatieasema.jpeg` | Rautatieasema |
| `vakooja.jpeg` | Vakoojan oma kortti (ei paikka, näkyy vain vakoojan puhelimessa) |
