/**
 * Meidän porukan visa. Pelaajat vastaavat ensin kysymyksiin itsestään, ja vastauksista tehdään visa.
 *
 * Taso: L = sopii myös lapsen vastattavaksi, A = aikuiselle, R = vain kun lapsia ei ole mukana.
 */

/** taso|kysymys|vaihtoehdot: jokainen vaihtoehto on pieni tunnustus */
export const VALINTA_RIVIT = `
L|Mitä tekisit ensimmäisenä, jos olisit näkymätön?|Söisin kaikki herkut;Säikyttäisin jonkun;Kuuntelisin salaisuuksia;Kävelisin elokuviin ilmaiseksi
L|Mistä sinut todennäköisimmin yllätetään keskellä yötä?|Jääkaapilta;Puhelimen ääreltä;Kävelemästä unissani;Sängystä, minä nukun
L|Mikä saa sinut suuttumaan nopeimmin?|Nälkä;Häviäminen;Odottaminen;Se, että joku käskee rauhoittua
L|Mitä teet, kun häviät pelissä?|Vaadin uusinnan;Syytän sääntöjä;Väitän, ettei kiinnosta;Onnittelen hampaat irvessä
L|Mikä sinusta tulisi sirkuksessa?|Pelle;Tulennielijä;Leijonankesyttäjä;Popcornin syöjä
L|Mitä pelkäät salaa eniten?|Hämähäkkejä;Pimeää kellaria;Esiintymistä;En mitään, ja se oli valhe
L|Mitä et ikinä jakaisi kenenkään kanssa?|Viimeistä suklaapalaa;Hammasharjaa;Tyynyä;Salaisinta salaisuutta
L|Mitä tekisit, jos saisit päättää kaikesta yhden päivän?|Karkkia joka aterialla;Kukaan ei saisi komennella;Siivouskielto kaikille;Kaikki nukkumaan kahdeksalta
L|Mitä löytyy, jos taskusi tyhjennetään juuri nyt?|Roskia;Puhelin ja murusia;Jotain, mitä etsin eilen;Ei mitään, ei ole taskuja
L|Millainen olet aamulla?|Karhu;Aurinko;Zombi;En tiedä, nukun vielä
L|Mitä teet, kun lautasella on pahaa ruokaa?|Siirtelen sitä paikasta toiseen;Syötän sen jollekin muulle;Sanon suoraan, että pahaa;Syön ja kärsin hiljaa
L|Minkä supervoiman ottaisit?|Lentämisen;Ajatusten lukemisen;Ajan pysäyttämisen;Loputtoman eväsrepun
L|Mitä sanot, kun rikot jotain?|En se minä ollut;Se oli jo rikki;Hups;En mitään, piilotan palat
L|Mitä ottaisit mukaan autiolle saarelle?|Puhelimen ilman laturia;Jonkun, joka osaa kokata;Säkillisen karkkia;Parhaan ystävän
L|Kenen kanssa vaihtaisit elämää viikoksi?|Kissan;Kuninkaan;Jalkapallotähden;Tubettajan
L|Mikä on pahin ääni maailmassa?|Herätyskello;Porakone;Toisen maiskutus;Oma laulu
L|Mitä tekisit, jos karhu kävelisi vastaan?|Juoksisin kiljuen;Esittäisin puuta;Työntäisin kaverin eteen;Ottaisin kuvan
L|Mitä teet, kun sinua pyydetään siivoamaan?|Siivoan heti;Sanon "ihan kohta";Odotan kolmatta pyyntöä;Odotan, että joku muu tekee sen
L|Mikä on salainen heikkoutesi?|Herkut;Eläinvideot;Kutittaminen;Kehuminen
L|Mitä teet saunassa ensimmäisenä?|Heitän kunnon löylyt;Valitan kuumuudesta;Varaan parhaan paikan;Kysyn, milloin saa lähteä
L|Mikä eläin olet luonteeltasi?|Laiskiainen;Apina;Kissa;Papukaija
L|Missä olet tämän porukan paras?|Syömisessä;Selittämisessä;Nukkumisessa;Voittamisessa
L|Mitä huutaisit vuoren huipulta?|Oman nimeni;Tulkaa hakemaan minut pois;Onko täällä kahvilaa;En mitään, en kiipeä sinne
L|Mitä tekisit omalla lohikäärmeellä?|Lentäisin sillä joka paikkaan;Grillaisin makkaraa;Säikyttäisin naapurit;Nukkuisin sen kyljessä
L|Mitä teet, kun lautasella on yksi pulla jäljellä?|Otan sen heti;Katson muita merkitsevästi;Puolitan ja otan isomman;Kysyn ja toivon, ettei kukaan halua
L|Mikä on paras tekosyysi?|Unohdin;En kuullut;Luulin, että joku muu tekee;Koira söi sen
L|Mikä sinusta paljastuu piilosilla?|Hihitän piilossa;Piiloudun aina samaan paikkaan;Kurkin etsiessäni;Kyllästyn ja lähden syömään
L|Mitä teet, kun joku kertoo huonon vitsin?|Nauran kohteliaasti;Kerron vielä huonomman;Tuijotan hiljaa;Varastan sen omaksi vitsikseni

A|Mitä teet, kun puhelin soi ja numero on tuntematon?|Annan soida ja etsin numeron netistä;Vastaan virallisella äänellä;Suljen ja esitän kadonnutta;Vastaan ja hengitän hiljaa
A|Mitä tekisit ensimmäisenä päivänä lottovoiton jälkeen?|Irtisanoutuisin komeasti;Ostaisin jotain naurettavaa;En kertoisi kenellekään;Laskisin numerot kymmenen kertaa
A|Mikä on huonoin tapasi?|Myöhästyn;Keskeytän muut;Olen aina oikeassa;Lupaan ja unohdan
A|Minkä laitteen kanssa olet huonoissa väleissä?|Tulostimen;Auton;Robotti-imurin;Kaikkien, joissa on johto
A|Mitä teet, kun vieraat eivät ymmärrä lähteä?|Haukottelen näyttävästi;Alan tiskata;Sanon suoraan;Menen itse nukkumaan
A|Mitä teet, kun saat hirveän lahjan?|Kehun liikaa;Kyselen kuittia;Annan sen joskus eteenpäin;Naamani paljastaa kaiken
A|Mistä sinut tunnistaa lentokentällä?|Kolme laukkua liikaa;Paikalla neljä tuntia etuajassa;Juoksen portille;Riitelen turvatarkastuksessa
A|Mitä tekisit, jos löytäisit satasen kadulta?|Taskuun ja ripeästi pois;Huutelisin omistajaa kuiskaten;Veisin poliisille;Tarjoaisin kaikille kahvit
A|Mikä on oikea syy, kun myöhästyt?|En päässyt sängystä;Vaihdoin vaatteet viidesti;Lähdin silloin, kun piti olla perillä;En myöhästy, ja siitä muistutan
A|Mitä ajattelet, kun joku sanoo "pitäisi nähdä useammin"?|Niin pitäisi;Emme tule näkemään;Järjestä sinä;Juurihan me nähtiin
A|Mitä sinulle tapahtuu Ikeassa?|Eksyn;Riitelen;Ostan kaksisataa kynttilää;Olen jo lihapullilla
A|Mitä teet, kun kukaan ei näe?|Tanssin;Puhun itsekseni;Syön suoraan paketista;Nukahdan sohvalle
A|Mikä lause kuvaa ajotyyliäsi?|Muut eivät osaa ajaa;Olemme kohta perillä;Kartturi syyttäköön itseään;En aja, minä neuvon
A|Mitä sanoisit parikymppiselle itsellesi?|Älä leikkaa sitä otsatukkaa;Osta bitcoinia;Hän ei ole sen arvoinen;Olit oikeassa, jatka samaan malliin
A|Mikä on pahin tyylimokasi?|Hiukset;Liian pienet housut;Ne kengät;Tyylini on aina ollut virheetön
A|Mikä sinua ärsyttää muissa ihmisissä eniten?|Hitaus;Äänekäs syöminen;Neuvominen;Se, että heitä on niin paljon
A|Millainen potilas olet?|Nuhasta tulee näytelmä;Kiellän olevani kipeä;Tilaan keiton sänkyyn;Katoan kolmeksi päiväksi
A|Miten riitelet?|Kovaa ja lyhyesti;Mykkäkoululla;Todistusaineiston kanssa;Palaan aiheeseen kolmen viikon päästä
A|Mikä on vakiovalheesi?|Olen ihan kohta siellä;Luin käyttöehdot;Ei haittaa yhtään;Tämä oli alennuksessa
A|Mitä hakuhistoriasi paljastaisi?|Etsin oireitani netistä;Vakoilen vanhoja luokkakavereita;Katselen taloja, joihin ei ole varaa;Luen saukoista kolmelta yöllä
A|Mitä teet, kun joku etuilee jonossa?|Huomautan heti;Huokaan koko kaupan kuullen;Annan katseen, joka muistetaan;Se etuilija olen minä
A|Mitä jääkaapistasi löytyy aina?|Vanhentunut kastike;Valoa ja toivoa;Herkkuja vihannesten takana;Ruokaa kolmeksi kriisiksi
A|Mihin ammattiin sinua ei saa päästää?|Lentäjäksi;Kirurgiksi;Diplomaatiksi;Lastentarhaan
A|Mistä rikoksesta sinut tuomittaisiin?|Törkeästä neuvomisesta;Törkeästä kuorsauksesta;Keksien salakuljetuksesta;Hotelliaamiaisen ryöstöstä
A|Mitä hotellista lähtee mukaasi?|Shampoot;Aamiaissämpylät;Aamutossut;Ei mitään, olen kunniallinen
A|Missä asiassa olet tekopyhä?|Kierrätyksessä;Ruokavaliossa;Ruutuajassa;En missään, kuten aina sanon
A|Miten lähdet juhlista?|Hyvästelen tunnin ajan;Katoan sanomatta mitään;Lähden, kun ruoka loppuu;Sammutan valot viimeisenä
A|Mitä teet ryhmäviesteissä?|Luen enkä vastaa;Vastaan kolmen päivän päästä;Lähetän liikaa kuvia;Mykistän koko ryhmän
A|Millainen on suhteesi kuntosaliin?|Maksan mutta en käy;Käyn ja kerron siitä kaikille;Eksyin sinne kerran;Kannan kauppakassit, se riittää
A|Mitä tapahtuu, kun remontoit?|Syntyy taidetta;Soitan ammattilaiselle;Seinään tulee neljätoista reikää;Se on ollut kesken vuosia
A|Mitä ostat aina, vaikka ei pitäisi?|Kasveja, jotka kuivuvat;Työkaluja, joita en käytä;Kirjoja, joita en lue;Herkkuja, jotka katoavat matkalla
A|Mitä tekisit, jos entinen ihastuksesi tulisi vastaan kaupassa?|Kyykistyisin hyllyn taakse;Esittäisin menestynyttä;Juttelisin tunnin;En tunnistaisi koko ihmistä
A|Miten kokkaat?|Reseptin mukaan grammalleen;Kaikki mausteet kerralla;Palovaroitin kertoo, kun on valmista;Soitan pizzerian
A|Mikä sinusta tulee pitkässä peli-illassa?|Tyranni;Huijari;Unelias;Väärinymmärretty nero
A|Kenen syy se yleensä on?|Minun, myönnän;Sään;Lasten;Jonkun, joka ei ole paikalla
A|Mitä teet, kun sinulle lauletaan onnittelulaulua?|Tuijotan kakkua;Laulan mukana;Johdan kuoroa;Toivon, että lattia aukeaa
A|Mitä teet, kun et muista vastaantulijan nimeä?|Sanon "no moi, sinä";Esittelen vieruskaverin ensin;Kysyn suoraan;Vaihdan kadun puolta
A|Mitä teet, kun olet väärässä?|En tiedä, ei ole sattunut;Vaihdan puheenaihetta;Myönnän viikon päästä;Väitän tarkoittaneeni juuri sitä
A|Miten säästät rahaa?|Ostan alennuksesta turhaa;En avaa pankin sovellusta;Vien joka paikkaan omat eväät;Annan muiden maksaa

R|Mitä viestiä kadut eniten?|Kolmelta yöllä lähetettyä;Väärälle ihmiselle mennyttä;Sitä, jota en lähettänyt;En mitään, siinä se ongelma onkin
R|Millainen olet kolmannen lasillisen jälkeen?|Filosofi;Karaoketähti;Rakastan kaikkia;Nukun takkikasassa
R|Mikä on pahin treffimokasi?|Nauroin väärässä kohdassa;Puhuin entisestäni koko illan;Karkasin takaovesta;Menin yhteen sen tyypin kanssa
R|Mitä tekisit, jos kumppanisi entinen istuisi viereiseen pöytään?|Tilaisin laskun;Liittyisin seuraan;Kuiskaisin arvostelun;Esittäisin hulluna onnellista
R|Mikä on huonoin baaripäätöksesi?|Karaoke;Kierros kaikille;Se kuuluisa vielä yksi;Kotiin väärä takki päällä
R|Mitä teet pikkujouluissa?|Johdan letkajenkkaa;Kerron pomolle totuuden;Lähden ennen kuin alkaa hävettää;Minusta puhutaan maanantaina
R|Mitä tekisit tonnista?|Juoksisin alasti järveen;Söisin koiranruokaa;Soittaisin entiselleni;Kaiken edellisen, alennuksella
R|Mikä deittiprofiilissasi olisi valhetta?|Pituus;Ikä;Rakkaus vaeltamiseen;Kuva, joka on vuodelta 2011
R|Mitä olet sanonut anopille tai appiukolle?|Liian suoraan totuuden;Väärän nimen;Että meillä tämä tehdään paremmin;En uskalla kertoa tässä seurassa
R|Mitä teet, kun naapuri metelöi?|Soitan ovikelloa kalsareissa;Vastaan kovemmalla musiikilla;Kirjoitan lapun;Kuuntelen lasi seinää vasten
R|Mikä on nolointa, mihin olet nukahtanut?|Juhlien eteiseen;Palaveriin;Treffeille;Anoppilan sohvalle kesken lauseen
R|Miksi sinut poistettaisiin lentokoneesta?|Vitsin takia;Juomisen;Väittelyn;Paljaiden varpaiden
R|Mitä puhelimestasi ei saa nähdä kukaan?|Kuvia;Hakuhistoriaa;Viestejä, jotka koskevat teitä;Ruutuaikaa
R|Mitä krapula saa sinut tekemään?|Vannomaan, etten enää ikinä;Tilaamaan kaksi pizzaa;Perumaan koko viikon;Valehtelemaan, että on flunssa
R|Miten irtisanoutuisit, jos rahasta ei olisi puutetta?|Kakulla ja kiitoksella;Kahden sivun listalla;En kertoisi, lakkaisin vain käymästä;Ostaisin firman ja antaisin potkut
R|Mikä sinussa on ensin hurmaavaa ja sitten rasittavaa?|Puhun koko ajan;Teen kaiken itse;Olen täysin huoleton;Muistan ihan kaiken
`;

/** taso|sinulle: Oletko …|kaikista: Kuinka moni teistä on …  Nimiä ei näytetä koskaan. */
export const MONI_RIVIT = `
L|leikkinyt nukkuvaa, jotta ei tarvitse tehdä mitään
L|syönyt lattialle pudonneen herkun
L|itkenyt elokuvan takia
L|voittanut pelin huijaamalla
L|piilottanut herkkuja muilta
L|esittänyt kipeää, jotta saisit jäädä kotiin|esittänyt kipeää, jotta saisi jäädä kotiin
L|säikähtänyt omaa varjoasi|säikähtänyt omaa varjoaan
L|rikkonut jotain etkä ole kertonut siitä vieläkään|rikkonut jotain eikä ole kertonut siitä vieläkään
L|jäänyt kiinni valheesta
L|syyttänyt toista omasta mokastasi|syyttänyt toista omasta mokastaan
L|nauranut niin, että juoma tuli nenästä
L|syönyt karkkia aamupalaksi
L|eksynyt kaupassa
L|unohtanut hyvän ystävän syntymäpäivän
L|sitä mieltä, että laulat tosi hyvin|sitä mieltä, että laulaa tosi hyvin
L|sitä mieltä, että joku tässä porukassa huijaa peleissä
L|valmis syömään etanan, jos siitä saa tonnin
L|toivonut tänään, että joku tässä huoneessa olisi hetken hiljaa
A|antanut saamasi lahjan eteenpäin|antanut saamansa lahjan eteenpäin
A|väittänyt olevasi jo matkalla, vaikka olit vielä suihkussa|väittänyt olevansa jo matkalla, vaikka oli vielä suihkussa
A|etsinyt itseäsi netistä|etsinyt itseään netistä
A|puhunut pahaa jostakusta, joka on nyt tässä huoneessa
A|esittänyt puhuvasi puhelimessa, jotta välttäisit jonkun|esittänyt puhuvansa puhelimessa, jotta välttäisi jonkun
A|lähettänyt viestin juuri sille ihmiselle, josta se kertoi
A|valehdellut ikäsi|valehdellut ikänsä
A|unohtanut, mihin jätit auton|unohtanut, mihin jätti auton
A|ajanut väärään kaupunkiin tai väärälle mökille
A|kehunut kirjaa, jota et ole avannutkaan|kehunut kirjaa, jota ei ole avannutkaan
A|syönyt työkaverin eväät
A|vilkuttanut ihmiselle, joka tervehtikin jotakuta muuta
A|riidellyt lautapelistä niin, että joku lähti huoneesta
A|kehunut ruokaa, jonka syötit salaa koiralle tai roskikselle|kehunut ruokaa, jonka syötti salaa koiralle tai roskikselle
A|katsonut yhteisen sarjan jakson salaa etukäteen
A|ostanut jotain ja piilottanut sen kotiväeltä
A|sitä mieltä, että olet tämän porukan fiksuin|sitä mieltä, että on tämän porukan fiksuin
A|unohtanut tässä huoneessa olevan ihmisen nimen
A|laittanut tyhjän maitopurkin takaisin jääkaappiin
A|käyttänyt samoja vaatteita kolme päivää, koska kukaan ei nähnyt
A|saanut porttikiellon jonnekin
A|tykännyt vahingossa jonkun vuosia vanhasta kuvasta
A|juossut bussiin, joka ei ollutkaan sinun|juossut bussiin, joka ei ollutkaan oma
A|jäänyt lukkojen taakse omasta kodistasi|jäänyt lukkojen taakse omasta kodistaan
A|poistunut kaupasta ostamatta mitään ja tuntenut olosi rikolliseksi|poistunut kaupasta ostamatta mitään ja tuntenut olonsa rikolliseksi
A|laskenut, kuka on maksanut kahvit useammin
A|katsonut itseäsi kesken videopuhelun enemmän kuin muita|katsonut itseään kesken videopuhelun enemmän kuin muita
A|toivonut salaa, että meno peruuntuisi
R|soittanut entisellesi yöllä|soittanut entiselleen yöllä
R|herännyt paikasta, jota et tunnistanut|herännyt paikasta, jota ei tunnistanut
R|karannut treffeiltä
R|uinut alasti
R|valehdellut poliisille
R|saanut sakot ja salannut ne
R|suudellut ihmistä, jonka nimeä et tiennyt|suudellut ihmistä, jonka nimeä ei tiennyt
R|mennyt töihin suoraan juhlista
R|laulanut karaokea ja katunut heti
R|ihastunut kaverin kumppaniin
R|lukenut kumppanin viestejä salaa
R|hävinnyt rahaa niin nolosti, ettet ole kertonut kenellekään|hävinnyt rahaa niin nolosti, ettei ole kertonut kenellekään
R|lähettänyt humalassa viestin, jota häpeät yhä|lähettänyt humalassa viestin, jota häpeää yhä
R|esittänyt sairasta krapulan takia
`;

/** taso|kysymys: vastaus kirjoitetaan omin sanoin, ja muut arvaavat kirjoittajan */
export const OMIN_SANOIN_RIVIT = `
A|Mikä biisi soi päässäsi, vaikka et kehtaa myöntää sitä?
A|Mitä et suostuisi syömään edes tonnilla?
A|Minkä asian osaat paremmin kuin kukaan muu tässä huoneessa?
A|Mikä on noloin asia, jonka olet ostanut?
A|Mitä hoet niin usein, että muut ovat jo kyllästyneet?
A|Mikä olisi elämäkertasi nimi?
A|Mikä oli hölmöin haaveammattisi lapsena?
A|Mitä herkkua syöt vain, kun kukaan ei näe?
A|Mikä on huonoin neuvo, jonka olet antanut?
A|Mikä sinusta on totta, vaikka kukaan ei usko sitä?
A|Minkä asian kieltäisit, jos pääsisit presidentiksi?
A|Mikä kodissasi pitäisi heittää pois, mutta et suostu siihen?
A|Mitä pelkäät, vaikka siinä ei ole mitään järkeä?
A|Missä turhassa lajissa olisit maailmanmestari?
A|Mitä lempinimeä et halua takaisin?
A|Mitä sanot, kun huomaat olevasi väärässä?
A|Mikä on turhin asia, josta olet riidellyt tosissasi?
A|Mitä kehuttua elokuvaa et jaksanut katsoa loppuun?
A|Millä nimellä perustaisit bändin?
A|Mitä teet heti, kun muut ovat lähteneet kotoa?
A|Mikä helppo asia on sinulle ylivoimaisen vaikea?
A|Mistä aiheesta pitäisit tunnin puheen valmistautumatta?
A|Mikä on oudoin paikka, jossa olet nukkunut?
A|Mitä toivot, ettei kukaan kysy sinulta tänään?
A|Mitä sääntöä rikot joka viikko?
A|Mitä T-paidassasi lukisi, jos kaikkien olisi pakko lukea se?
A|Mistä jekusta tai huijauksesta et jäänyt kiinni?
A|Kenen julkkiksen kanssa jäisit hissiin jumiin?
A|Mikä on oudoin lahja, jonka olet saanut?
A|Mitä sanoisit avaruusolennolle ensimmäisenä?
A|Mitä olet rikkonut kylässä ja jättänyt kertomatta?
A|Mistä sinut muistetaan vielä sadan vuoden päästä?
A|Mikä oli elämäsi turhin ostos yli satasella?
A|Mistä pienestä asiasta suutut suhteettoman paljon?
A|Mitä valehtelet hammaslääkärille?
A|Mikä olisi sinun nimeäsi kantava ruokalaji?
R|Mitä teet humalassa, mitä et selvin päin tekisi?
R|Mikä on huonoin iskurepliikki, jonka olet sanonut tai kuullut?
R|Mikä viesti sinun olisi pitänyt jättää lähettämättä?
R|Millä sanalla entisesi kuvailisi sinua?
R|Mikä pieni lainrikkomus ei paina omaatuntoasi yhtään?
R|Mikä on törkein valhe, jonka olet kertonut pomolle?
R|Mitä tekisit, jos kukaan ei saisi ikinä tietää?
R|Minkä takia sinut heitettäisiin ulos häistä?
R|Mikä tapasi ajaa kumppanin hulluksi?
R|Mikä on huonoin syy, jonka takia olet jättänyt jonkun?
`;
