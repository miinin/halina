import type { GameMode, PhaseSpec, Rng, RoundContext, Uid } from '../../types.ts';
import { createRng } from '../../util.ts';
import { arvo as syote, hylkaa, hyvaksy, osallistujat, vaihe } from './yhteiset.ts';
import {
  voiOnnistua, arvoSyvat, maa, numero, pakka, sallitut, tehtavienTila, tikinVoittaja, VALTTI, vihjeeksi,
  type Ehto, type Lyonti, type Tehtava, type Tikki, type Vihjemerkki,
} from './tikkitehtavat.ts';

/**
 * Kuutamokeikka ja Syvissä vesissä: tikkipelejä, joissa kaikki ovat samalla puolella. Jokainen ottaa tehtäviä ja koko
 * porukka yrittää saada ne onnistumaan. Korteista ei saa puhua, mutta jokainen saa kerran matkassa näyttää yhden korttinsa.
 * Kuutamokeikassa tehtävä on aina tietty kortti, Syvissä vesissä ehdot vaihtelevat.
 */
export type TikkiPeli = 'kuutamo' | 'syvyys';
/** Pöytään mahtuu seitsemän. Isommassa porukassa vuorot kiertävät matkasta toiseen. */
export const TIKKIPOYTA = 7;
export const TIKKI_MS = 2600;

/** hiljaa = ei vihjeitä, ratina = kortin näkee, mutta ei sitä, onko se suurin vai pienin, luku = vihjeet vasta siitä tikistä alkaen */
export type Radio = 'hiljaa' | 'ratina' | number;
export interface Matka {
  nimi: string;
  /** luetaan ääneen */
  tarina: string;
  /** Kuutamokeikka: tehtävien määrä. Syvissä vesissä: vaikeuksien summa. */
  n: number;
  /** monentenako ensimmäiset tehtävät täytetään; 0 = viimeisenä */
  jarjestys?: number[];
  radio?: Radio;
  /** Kuutamokeikka: näin monta ensimmäistä tehtävää on nuolitehtäviä, jotka täytetään nuolten järjestyksessä. */
  nuolia?: number;
  /** kapteeni = kapteeni jakaa tehtävät yksitellen, yhdelle = kapteeni antaa kaikki samalle */
  jako?: 'kapteeni' | 'yhdelle';
  /** ensimmäisen tikin jälkeen jokainen nostaa sattumalta yhden kortin oikealta puoleltaan */
  vaihto?: true;
  /** yhdellä pelaajalla ei ole vihjeitä */
  mykka?: true;
  /** kortin sijaan annettava ehto. kenelle: kaikki = yhteinen, valittu = kapteeni valitsee pelaajan, ysi = punaisen ysin haltijan vasen naapuri */
  lisat?: { ehto: Ehto; kenelle: 'kaikki' | 'valittu' | 'kapteeni' | 'ysi' }[];
  /** Kuutamokeikka: yksi tehtävistä on voitettava viimeisessä tikissä */
  vikassa?: true;
  /** aikarajan pituus: sekunteja pelattavaa korttia kohti. Kello seisoo, kun tikki kerätään. */
  aika?: number;
  /** Syvissä vesissä: tehtäviä arvotaan vain näistä lajeista */
  lajit?: string[];
}

/** Syvissä vesissä: aihematkojen tehtävälajit. */
const LAJIT = {
  maara: ['nolla', 'yksi', 'kaksitikkia', 'kolmetikkia', 'nelja', 'yli', 'alle', 'samat', 'eniten', 'vahiten', 'yhteensa', 'kaksiputki', 'tasankaksi'],
  kiellot: ['eimaata', 'eikahta', 'einumeroa', 'eipienia', 'eiisoja', 'eivaltteja', 'eialkua', 'eialkuviisi', 'eiputkea', 'eialoitakahta', 'eialoitakolmea', 'nolla'],
  kortit: ['pieni', 'iso', 'kaksi', 'kolme', 'ysit', 'vitoset', 'kolmeviitosta', 'valttikortti', 'vikassa'],
  tikki: ['pienet', 'isot', 'parittomat', 'parilliset', 'summapieni', 'summaiso', 'summatasan', 'kutonen', 'pikkukortti', 'seiskalla', 'neljalla', 'kutosella', 'tikissasama'],
  varit: ['maata', 'viisivaria', 'paljonmaata', 'seitseman', 'eimaata', 'eikahta', 'vertaa', 'samaverran', 'yksivaria', 'kaksivaria', 'yksijayksi', 'tikissasama', 'jokamaata', 'eialoitakahta'],
  // nämä sopivat samalle pelaajalle yhtä aikaa
  yhdelle: ['pieni', 'iso', 'kaksi', 'eka', 'vika', 'maata', 'vitoset', 'kaksiputki', 'jokamaata', 'isot', 'kutonen'],
  // nämä eivät ole ristiriidassa tasaisen tikkimäärän kanssa
  pienet: ['pieni', 'iso', 'eka', 'einumeroa', 'eimaata', 'vertaa', 'vitoset', 'pienet', 'isot', 'eiputkea'],
} satisfies Record<string, string[]>;
/**
 * Kummassakin pelissä on viisikymmentä matkaa. Tarinat ja nimet ovat omia. Vaikeus kasvaa loppua kohti (mitattu boteilla).
 */
export const KUUTAMON_MATKAT: Matka[] = [
  { nimi: 'Lähtölaskenta', tarina: 'Savusaunasta tuli raketti. Yksi tehtävä riittää, että se irtoaa pihasta.', n: 1 },
  { nimi: 'Kuusten yli', tarina: 'Raketti nousee kuusten yli. Nyt hoidetaan kaksi asiaa yhtä aikaa.', n: 2 },
  { nimi: 'Kaksi nappia', tarina: 'Ohjaamossa on kaksi nappia ja niitä on painettava oikeassa järjestyksessä.', n: 2, jarjestys: [1, 2] },
  { nimi: 'Pilvien läpi', tarina: 'Pilvien yläpuolella kaikilla on kädet täynnä työtä.', n: 3 },
  { nimi: 'Torkut', tarina: 'Yksi teistä nukahti kesken lennon. Kapteeni valitsee nukkujan, joka ei saa voittaa yhtään tikkiä.', n: 0, jako: 'kapteeni', lisat: [{ ehto: { t: 'tasan', n: 0 }, kenelle: 'valittu' }] },
  { nimi: 'Radio rätisee', tarina: 'Radio rätisee. Kortin voi yhä näyttää, mutta sen merkitys jää arvattavaksi.', n: 2, radio: 'ratina' },
  { nimi: 'Karannut satelliitti', tarina: 'Vanha satelliitti on tiellä. Yksi tehtävä on jätettävä viimeiseksi.', n: 3, jarjestys: [0] },
  { nimi: 'Avaruuskävely', tarina: 'Joku unohti löylykauhan raketin ulkopuolelle. Se haetaan tarkassa järjestyksessä.', n: 3, jarjestys: [1, 2] },
  { nimi: 'Salamatkustaja', tarina: 'Ruokakaapista löytyi salamatkustaja, pikkuinen hiiri. Sen kunniaksi jonkun on voitettava tikki ykkösellä.', n: 0, lisat: [{ ehto: { t: 'voittokortti', n: 1, kpl: 1 }, kenelle: 'kaikki' }] },
  { nimi: 'Kuun pimeä puoli', tarina: 'Kuun pimeällä puolella radio vaikenee ja palaa vasta kolmannessa tikissä.', n: 3, radio: 3 },
  { nimi: 'Rikkinäinen mikrofoni', tarina: 'Yksi mikrofoni putosi kahviin. Sen omistaja ei voi antaa vihjeitä tällä matkalla.', n: 3, mykka: true },
  { nimi: 'Kuperkeikka', tarina: 'Raketti heittää kuperkeikan ja tavarat lentelevät. Ensimmäisen tikin jälkeen jokainen saa kortin naapurilta.', n: 3, vaihto: true },
  { nimi: 'Rakettien näytös', tarina: 'Raketit haluavat näyttää, mihin ne pystyvät. Jokaisen on voitettava tikki, mutta ykkösrakettia ei lasketa.', n: 0, lisat: [{ ehto: { t: 'valtitvoittavat', jarjestyksessa: false }, kenelle: 'kaikki' }] },
  { nimi: 'Nuolet ohjaamossa', tarina: 'Ohjaamon seinällä on nuolia. Tehtävät täytetään siinä järjestyksessä, jonka nuolet näyttävät.', n: 3, nuolia: 3 },
  { nimi: 'Kierros kuun ympäri', tarina: 'Ennen laskeutumista on vielä paljon tehtävää.', n: 4 },
  { nimi: 'Vapaapäivä', tarina: 'Yhdeksiköt ovat tehneet liikaa töitä ja pitävät vapaapäivän. Kukaan ei saa voittaa tikkiä yhdeksiköllä.', n: 0, lisat: [{ ehto: { t: 'eivoittoa', n: 9 }, kenelle: 'kaikki' }] },
  { nimi: 'Kapteenin vuoro', tarina: 'Tänään päätetään vanhaan malliin. Kapteeni jakaa kaikille tehtävät.', n: 3, jako: 'kapteeni' },
  { nimi: 'Laskeutuminen', tarina: 'Laskutelineet ensin ja moottori viimeisenä. Älkää sotkeko järjestystä!', n: 4, jarjestys: [1, 0] },
  { nimi: 'Ensimmäinen askel', tarina: 'Kuussa kävellään varovasti, askel kerrallaan.', n: 4, jarjestys: [1, 2, 3] },
  { nimi: 'Tiskivuoro', tarina: 'Tiskit ovat kasautuneet pöydälle. Kapteeni valitsee yhden, joka hoitaa kaiken.', n: 2, jako: 'yhdelle' },
  { nimi: 'Huurteinen ikkuna', tarina: 'Ikkuna on huurussa kuin saunassa. Vihjeitä saa antaa vasta toisesta tikistä alkaen.', n: 4, radio: 2 },
  { nimi: 'Kadonneet eväät', tarina: 'Eväät ovat hukassa ja radio rätisee nälästä.', n: 4, radio: 'ratina' },
  { nimi: 'Eväät tasan', tarina: 'Eväät jaetaan tasan ja niin jaetaan tikitkin. Kukaan ei saa karata muiden edelle.', n: 0, lisat: [{ ehto: { t: 'tasaisesti' }, kenelle: 'kaikki' }] },
  { nimi: 'Pitkät tikkaat', tarina: 'Tikkaat kiivetään puola kerrallaan. Seuratkaa nuolia!', n: 4, nuolia: 4 },
  { nimi: 'Isompi vaihde', tarina: 'Raketti vaihtaa isommalle vaihteelle. Nyt on voitettava kaksi tikkiä viitosilla.', n: 0, lisat: [{ ehto: { t: 'voittokortti', n: 5, kpl: 2 }, kenelle: 'kaikki' }] },
  { nimi: 'Kapteenin lista', tarina: 'Kapteenilla on pitkä lista. Siitä riittää tekemistä jokaiselle.', n: 5, jako: 'kapteeni' },
  { nimi: 'Viimeinen makkara', tarina: 'Eväslaatikossa on enää yksi makkara. Kapteeni valitsee, kuka voittaa tasan yhden tikin ilman rakettia.', n: 0, jako: 'kapteeni', lisat: [{ ehto: { t: 'yksivarilla' }, kenelle: 'valittu' }] },
  { nimi: 'Kuukivien keruu', tarina: 'Taskut täyteen kuukiviä! Kello käy koko matkan ajan.', n: 4, aika: 7 },
  { nimi: 'Vapaapäivä jatkuu', tarina: 'Yhdeksiköt eivät aio vielä palata töihin. Niillä ei saa voittaa tikkiä ja samalla hoidetaan muutakin.', n: 2, lisat: [{ ehto: { t: 'eivoittoa', n: 9 }, kenelle: 'kaikki' }] },
  { nimi: 'Syvä kraatteri', tarina: 'Kraatterin pohjalla radio on aivan hiljaa. Yksi tehtävä on jätettävä viimeiseksi.', n: 4, jarjestys: [0], radio: 'hiljaa' },
  { nimi: 'Puolukkareissu', tarina: 'Kuusta löytyi puolukoita. Yhden pelaajan on voitettava kaikki punaiset kortit.', n: 0, lisat: [{ ehto: { t: 'kaikkimaata', maa: 'p' }, kenelle: 'ysi' }] },
  { nimi: 'Löylykauha kiertää', tarina: 'Löylykauha kiertää kädestä käteen. Kortitkin vaihtavat paikkaa ensimmäisen tikin jälkeen.', n: 5, vaihto: true },
  { nimi: 'Kuusauna', tarina: 'Kuuhun rakennetaan sauna. Ensin kiuas ja sitten löylyt!', n: 5, nuolia: 2 },
  { nimi: 'Kapteenin koe', tarina: 'Kapteeni voittaa ensimmäisen ja viimeisen tikin. Muuten tikit jaetaan tasaisesti.', n: 0, lisat: [{ ehto: { t: 'ekajavika' }, kenelle: 'kapteeni' }, { ehto: { t: 'tasaisesti' }, kenelle: 'kaikki' }] },
  { nimi: 'Varjojen laakso', tarina: 'Varjojen laaksossa radio herää vasta kolmannessa tikissä.', n: 5, radio: 3 },
  { nimi: 'Ovi auki ja kiinni', tarina: 'Yksi avaa oven ja sulkee sen. Kapteeni valitsee, kuka voittaa vain ensimmäisen ja viimeisen tikin.', n: 0, jako: 'kapteeni', lisat: [{ ehto: { t: 'vainreunat' }, kenelle: 'valittu' }] },
  { nimi: 'Jäätyneet sormet', tarina: 'Muilla on sormet jäässä. Yksi teistä hoitaa nyt kaikki tehtävät.', n: 3, jako: 'yhdelle' },
  { nimi: 'Paluulento', tarina: 'Kuu jää taakse ja happi hupenee. Tehtävät on tehtävä ajoissa.', n: 5, aika: 6 },
  { nimi: 'Viimeinen niitti', tarina: 'Viimeinen niitti lyödään vasta lopussa. Yksi kortti on voitettava viimeisessä tikissä.', n: 3, vikassa: true },
  { nimi: 'Tähtisumu', tarina: 'Tähtisumussa radio rätisee, mutta nuolet näyttävät tietä.', n: 5, nuolia: 3, radio: 'ratina' },
  { nimi: 'Kapteenin päätös', tarina: 'Polttoaine hupenee. Kapteeni päättää, kuka tekee mitäkin.', n: 6, jako: 'kapteeni' },
  { nimi: 'Raketit jonossa', tarina: 'Raketit odottavat vuoroaan jonossa. Ne voittavat tikkejä pienimmästä suurimpaan, mutta ykkösrakettia ei lasketa.', n: 0, lisat: [{ ehto: { t: 'valtitvoittavat', jarjestyksessa: true }, kenelle: 'kaikki' }] },
  { nimi: 'Kotimatka', tarina: 'Maa näkyy jo ikkunasta, mutta työt eivät lopu.', n: 6, nuolia: 2 },
  { nimi: 'Kaksi sääntöä', tarina: 'Yhdeksikkö ei saa voittaa yhtään tikkiä, mutta rakettien pitää. Ykkösrakettia ei lasketa.', n: 0, lisat: [{ ehto: { t: 'eivoittoa', n: 9 }, kenelle: 'kaikki' }, { ehto: { t: 'valtitvoittavat', jarjestyksessa: false }, kenelle: 'kaikki' }] },
  { nimi: 'Ilmakehään', tarina: 'Raketti kuumenee kuin kiuas. Kaksi ensimmäistä tehtävää on hoidettava järjestyksessä.', n: 5, jarjestys: [1, 2] },
  { nimi: 'Pilvipeite', tarina: 'Pilvet peittävät näkymän. Radio toimii vasta toisesta tikistä alkaen.', n: 5, jarjestys: [1, 2], radio: 2 },
  { nimi: 'Myrsky mökkilammella', tarina: 'Mökkilammella myrskyää. Yksi radio on rikki ja kortitkin vaihtavat paikkaa.', n: 6, mykka: true, vaihto: true },
  { nimi: 'Viimeinen silmukka', tarina: 'Yksi voittaa alun tikit ja toinen vain viimeisen. Kapteeni valitsee molemmat.', n: 0, jako: 'kapteeni', lisat: [{ ehto: { t: 'alku', n: 3 }, kenelle: 'valittu' }, { ehto: { t: 'vainvika' }, kenelle: 'valittu' }] },
  { nimi: 'Laskuvarjot auki', tarina: 'Laskuvarjot on saatava auki nopeasti. Seuratkaa nuolia ja kelloa!', n: 5, nuolia: 3, aika: 5 },
  { nimi: 'Kotirantaan', tarina: 'Radio on hiljaa ja mökkilampi lähestyy. Viekää raketti kotirantaan ilman vihjeitä!', n: 6, jarjestys: [0], radio: 'hiljaa' },
];
export const SYVYYDEN_MATKAT: Matka[] = [
  { nimi: 'Laiturin alla', tarina: 'Mökkilammen pohjassa on vanha kirkonkello. Ensin harjoitellaan laiturin alla.', n: 1 },
  { nimi: 'Lumpeiden juurilla', tarina: 'Lumpeiden juurilla vesi on vielä lämmintä ja tehtävät helppoja.', n: 2 },
  { nimi: 'Kaislikko', tarina: 'Kaislikossa ei näe eteensä. Pysykää lähekkäin!', n: 3 },
  { nimi: 'Hauen kotona', tarina: 'Hauki ei pidä vieraista. Hoitakaa asianne nopeasti!', n: 4 },
  { nimi: 'Kapteenin pilli', tarina: 'Kapteeni puhaltaa pilliin ja jakaa tehtävät.', n: 3, jako: 'kapteeni' },
  { nimi: 'Kadonnut uistin', tarina: 'Ukin paras uistin kiiltää mudassa. Se otetaan mukaan.', n: 4 },
  { nimi: 'Samea vesi', tarina: 'Vesi samenee. Kortin voi yhä näyttää, mutta sen merkitys jää arvattavaksi.', n: 3, radio: 'ratina' },
  { nimi: 'Helmien laskijat', tarina: 'Nyt lasketaan tikkejä kuin helmiä. Kaikki tehtävät koskevat tikkien määrää.', n: 4, lajit: LAJIT.maara },
  { nimi: 'Uponnut soutuvene', tarina: 'Pohjassa makaa soutuvene täynnä kalaverkkoja. Siitä pitää päästä ohi.', n: 5 },
  { nimi: 'Ahvenparvi', tarina: 'Ahvenparvi sekoittaa kaiken. Ensimmäisen tikin jälkeen jokainen saa kortin naapurilta.', n: 4, vaihto: true },
  { nimi: 'Vettä korvassa', tarina: 'Yhdellä on vettä korvassa. Hän ei voi antaa vihjeitä tällä matkalla.', n: 5, mykka: true },
  { nimi: 'Kylmä virta', tarina: 'Kylmä virta vie mukanaan. Pysykää yhdessä!', n: 6 },
  { nimi: 'Vihainen rapu', tarina: 'Rapu vartioi aarteitaan. Nyt tärkeintä on se, mitä ei saa tehdä.', n: 5, lajit: LAJIT.kiellot },
  { nimi: 'Pimeä syvänne', tarina: 'Syvänteessä radio vaikenee ja palaa vasta kolmannessa tikissä.', n: 5, radio: 3 },
  { nimi: 'Vanha verkko', tarina: 'Verkko nappaa kaikki yhdeksiköt. Kukaan ei saa voittaa niillä tikkiä.', n: 2, lisat: [{ ehto: { t: 'eivoittoa', n: 9 }, kenelle: 'kaikki' }] },
  { nimi: 'Norpan reitti', tarina: 'Norppa näyttää tietä, mutta se ei odota ketään.', n: 7 },
  { nimi: 'Kapea kolo', tarina: 'Kolosta mahtuu vain yksi. Kapteeni valitsee, kuka tekee kaikki tehtävät.', n: 3, jako: 'yhdelle', lajit: LAJIT.yhdelle },
  { nimi: 'Vanha hylky', tarina: 'Hylyn ruumassa on ahdasta ja tehtäviä riittää kaikille.', n: 8 },
  { nimi: 'Happi hupenee', tarina: 'Happisäiliö vuotaa. Tehtävät on tehtävä, ennen kuin aika loppuu.', n: 6, aika: 7 },
  { nimi: 'Aarrearkku', tarina: 'Arkku on täynnä kortteja. Tietyt kortit pitää saada juuri oikealle pelaajalle.', n: 7, lajit: LAJIT.kortit },
  { nimi: 'Ruosteinen ankkuri', tarina: 'Ankkuri on juuttunut pohjaan ja radio rätisee.', n: 7, radio: 'ratina' },
  { nimi: 'Kapteenin kartta', tarina: 'Kapteeni lukee karttaa ja kertoo, kuka tekee mitäkin.', n: 8, jako: 'kapteeni' },
  { nimi: 'Köysisilta', tarina: 'Köysisilta huojuu. Kukaan ei saa karata tikeissä muiden edelle.', n: 0, lisat: [{ ehto: { t: 'tasaisesti' }, kenelle: 'kaikki' }] },
  { nimi: 'Nouseva muta', tarina: 'Muta nousee hetki hetkeltä. Pitäkää kiirettä!', n: 7, aika: 7 },
  { nimi: 'Hidas pyörre', tarina: 'Pyörre vie kortin kädestä. Ensimmäisen tikin jälkeen jokainen saa uuden naapurilta.', n: 7, vaihto: true },
  { nimi: 'Hiljaiset kalat', tarina: 'Täällä ollaan hiljaa kuin kala. Tällä matkalla ei ole vihjeitä.', n: 6, radio: 'hiljaa' },
  { nimi: 'Vesikasvien metsä', tarina: 'Vesikasvien metsässä on helppo eksyä. Auttakaa toisianne!', n: 9 },
  { nimi: 'Kirjava saalis', tarina: 'Tällä kertaa on väliä sillä, mitä kortteja samassa tikissä on.', n: 7, lajit: LAJIT.tikki },
  { nimi: 'Tukkeutunut putki', tarina: 'Yhden hengitysputki on tukossa. Siksi häneltä ei tule vihjeitä.', n: 8, mykka: true },
  { nimi: 'Musta luola', tarina: 'Luolassa on pimeää. Radio herää vasta kolmannessa tikissä.', n: 8, radio: 3 },
  { nimi: 'Kirkonkello', tarina: 'Siinä se on! Kello on painavampi kuin kukaan osasi arvata.', n: 10 },
  { nimi: 'Kellon kieli', tarina: 'Kellon kieli on kateissa. Kapteeni jakaa etsijöille tehtävät.', n: 9, jako: 'kapteeni' },
  { nimi: 'Ankeriaan mutka', tarina: 'Ankerias kiemurtelee jaloissa ja kortit vaihtavat paikkaa.', n: 9, vaihto: true },
  { nimi: 'Nosto alkaa', tarina: 'Köydet kiristyvät. Nyt jokaisen on onnistuttava.', n: 10 },
  { nimi: 'Verkko tarttuu', tarina: 'Vanha verkko tarttui kelloon. Yhdeksiköllä ei saa nytkään voittaa tikkiä.', n: 4, lisat: [{ ehto: { t: 'eivoittoa', n: 9 }, kenelle: 'kaikki' }] },
  { nimi: 'Uteliaat särjet', tarina: 'Särjet nakertavat radion johtoa. Yksi jää ilman vihjeitä.', n: 10, mykka: true },
  { nimi: 'Värien valtakunta', tarina: 'Syvällä kaikki hohtaa. Nyt tehtävissä on kyse väreistä.', n: 9, lajit: LAJIT.varit },
  { nimi: 'Jäätävä vesi', tarina: 'Vesi on niin kylmää, ettei täällä voi viipyä. Kello käy!', n: 9, aika: 6 },
  { nimi: 'Katkennut köysi', tarina: 'Köysi katkesi ja radio vaikeni. Yrittäkää ilman vihjeitä!', n: 8, radio: 'hiljaa' },
  { nimi: 'Uusi suunnitelma', tarina: 'Kapteenilla on uusi suunnitelma. Kuunnelkaa tarkasti!', n: 11, jako: 'kapteeni' },
  { nimi: 'Kaksi pyörrettä', tarina: 'Kaksi pyörrettä yhtä aikaa! Yksi radio hajoaa ja kortit vaihtavat paikkaa.', n: 10, mykka: true, vaihto: true },
  { nimi: 'Syvin kohta', tarina: 'Tämä on lammen syvin kohta. Täältä pääsee vain ylöspäin.', n: 11 },
  { nimi: 'Kello keinuu', tarina: 'Kello keinuu köysissä. Tikit on jaettava tasaisesti ja silti on hoidettava muutakin.', n: 2, lajit: LAJIT.pienet, lisat: [{ ehto: { t: 'tasaisesti' }, kenelle: 'kaikki' }] },
  { nimi: 'Paine kasvaa', tarina: 'Paine kasvaa ja radio herää vasta kolmannessa tikissä.', n: 11, radio: 3 },
  { nimi: 'Myrsky pinnalla', tarina: 'Pinnalla myrskyää ja radio on hiljaa.', n: 10, radio: 'hiljaa' },
  { nimi: 'Korkeat aallot', tarina: 'Aallot heittelevät venettä ja radio rätisee.', n: 11, radio: 'ratina' },
  { nimi: 'Viimeinen köysi', tarina: 'Yksi köysi on vielä ehjä, mutta se ei kestä kauan.', n: 11, aika: 5 },
  { nimi: 'Ukin vene', tarina: 'Ukin vene tuli apuun. Kapteeni jakaa viimeiset ohjeet.', n: 12, jako: 'kapteeni' },
  { nimi: 'Rannan valot', tarina: 'Rannan valot näkyvät jo. Radio toimii vasta toisesta tikistä alkaen.', n: 12, radio: 2 },
  { nimi: 'Takaisin laiturille', tarina: 'Kello soi jo melkein. Viekää se laiturille asti!', n: 13 },
];
export const TIKKIMATKAT: Record<TikkiPeli, Matka[]> = { kuutamo: KUUTAMON_MATKAT, syvyys: SYVYYDEN_MATKAT };
/** Viimeisen matkan jälkeen jatketaan samalla vaikeudella: aina uusi jako. */
export const matkaOf = (p: TikkiPeli, taso: number): Matka => TIKKIMATKAT[p][Math.min(taso, TIKKIMATKAT[p].length) - 1];

export const TIKKI_SANOO = {
  jatko: 'Mikä matka pelataan? Valitkaa puhelimesta!',
  valinta: 'Nyt jaetaan tehtävät. Kapteeni valitsee ensimmäisenä. Tehtävä koskee vain sitä, joka sen ottaa!',
  valmis: 'Tehtävät ovat selvillä. Katsokaa korttinne ja painakaa Valmis. Kapteeni aloittaa.',
  jako: 'Nyt kapteeni jakaa tehtävät. Kertokaa kapteenille vain, onko kätenne hyvä vai huono!',
  aika: 'Aika loppui kesken!',
  vaihto: 'Jokainen sai yhden kortin naapurilta. Katsokaa kättänne!',
  onnistui: 'Hienoa! Kaikki tehtävät onnistuivat.',
  epaonnistui: 'Voi ei, yksi tehtävä meni pieleen. Yritetään uudestaan!',
} as const;

export interface Kadesta {
  kortti: string;
  merkki: Vihjemerkki;
}
interface TikkiState {
  peli: TikkiPeli;
  stage: 'start' | 'jatko' | 'jaa' | 'valinta' | 'valmis' | 'peli' | 'tikki' | 'tulos' | 'loppu';
  /** monesko yritys menossa (0-pohjainen) ja montako niitä on */
  i: number;
  maara: number;
  taso: number;
  /** matka, jota ehdotetaan alussa: viimeksi pelattua seuraava */
  jatkotaso: number;
  /** matka on valittu: alun kysymystä ei näytetä uudestaan */
  valinnut: boolean;
  onnistui: number;
  /** saman matkan epäonnistumiset: jokaisesta saa yhden lisävihjeen */
  uusintoja: number;
  istuvat: Uid[];
  istuttu: Record<Uid, number>;
  kapteeni: Uid;
  kadet: Record<Uid, string[]>;
  tehtavat: Tehtava[];
  poyta: Lyonti[];
  tikit: Tikki[];
  tikkeja: number;
  vuoro: Uid;
  /** tehtävien valinnan ensimmäisellä kierroksella ohittaneet */
  ohittaneet: number;
  valittu: number;
  /** näytetyt kortit, jotka ovat vielä kädessä, ja jäljellä olevat vihjeet */
  vihjeet: Record<Uid, Kadesta[]>;
  vihjeita: Record<Uid, number>;
  /** kesken tikin annettu vihje: kortti näytetään heti, kun se on sallittua */
  odottaa: Record<Uid, string>;
  /** ilman vihjeitä jäänyt pelaaja */
  mykka: Uid | null;
  /** punaisen ysin haltija, jos se kerrotaan kaikille */
  ysi: Uid | null;
  /** naapurilta nostetut kortit: kuka sai minkäkin ja minkä menetti */
  vaihdetut: Record<Uid, { sai: string; antoi: string }> | null;
  /** jäljellä oleva aika ja koko aika; null = ei aikarajaa */
  aika: number | null;
  kokoAika: number | null;
  lapi: boolean;
  /** ainoa peli: matkoja pelataan niin kauan kuin halutaan. Jos ohjelmassa on monta peliä, maara kertoo, milloin on seuraavan vuoro. */
  rajaton: boolean;
  /** tuloksissa valittiin pelin vaihto */
  lopetus: boolean;
}

const seuraava = (s: TikkiState, uid: Uid): Uid => s.istuvat[(s.istuvat.indexOf(uid) + 1) % s.istuvat.length];
const tilanne = (s: TikkiState) => ({ tikit: s.tikit, jaljella: s.tikkeja - s.tikit.length, kapteeni: s.kapteeni, uids: s.istuvat });
const vapaat = (s: TikkiState) => s.tehtavat.filter((x) => !x.uid && !x.yhteinen);

/** Voiko pelaaja ottaa tehtävän. Kapteeni ei voi kilpailla itsensä kanssa eikä kukaan saa tehtävää, joka on hänen korteillaan mahdoton. */
const sopii = (s: TikkiState, x: Tehtava, uid: Uid): boolean => !x.uid && !(x.ehto.t === 'kapteeni' && uid === s.kapteeni) && voiOnnistua(s.kadet[uid], x.ehto);
/** Jakaako kapteeni tehtävät muille. */
const jakaja = (s: TikkiState) => matkaOf(s.peli, s.taso).jako;
/** Kenelle kapteeni voi antaa seuraavan tehtävän (tai kaikki). */
const saajat = (s: TikkiState): Uid[] => {
  const [x] = vapaat(s);
  const voi = s.istuvat.filter((u) => (jakaja(s) === 'yhdelle' ? vapaat(s) : [x]).every((y) => y && sopii(s, y, u)));
  // erikoistehtävät menevät eri pelaajille, koska sama ei voisi täyttää niitä kaikkia
  return x?.id.startsWith('lisa') ? voi.filter((u) => !s.tehtavat.some((y) => y.uid === u && y.id.startsWith('lisa'))) : voi;
};
/** Syvissä vesissä ensimmäisellä kierroksella saa ohittaa, jos tehtäviä jää vielä muille otettavaksi. */
function saaOhittaa(s: TikkiState): boolean {
  if (jakaja(s)) return false;
  if (!vapaat(s).some((x) => sopii(s, x, s.vuoro))) return true;
  return s.peli === 'syvyys' && s.valittu + s.ohittaneet < s.istuvat.length && vapaat(s).length <= s.istuvat.length - 1 - s.valittu - s.ohittaneet;
}

/** Ovatko vihjeet auki ennen seuraavaa tikkiä. */
function radioAuki(s: TikkiState): boolean {
  const r = matkaOf(s.peli, s.taso).radio;
  return r !== 'hiljaa' && !(typeof r === 'number' && s.tikit.length + 1 < r);
}
/** Näkyykö nyt annettu vihje heti. Muuten se jää odottamaan tikin loppua tai radiota. */
const vihjeHeti = (s: TikkiState): boolean => (s.stage === 'valmis' || s.stage === 'peli') && !s.poyta.length && radioAuki(s);
/** Kortit, jotka pelaaja voi valita vihjeeksi. Vihjeen saa antaa milloin vain, myös kesken tikin. */
const vihjeetSalli = (s: TikkiState, uid: Uid): Kadesta[] =>
  ['valmis', 'peli', 'tikki'].includes(s.stage) && matkaOf(s.peli, s.taso).radio !== 'hiljaa' && s.vihjeita[uid] > 0 && s.kadet[uid]
    ? vihjeeksi(s.kadet[uid]).filter((x) => !s.vihjeet[uid].some((y) => y.kortti === x.kortti))
    : [];
/** Päättääkö vastaus vaiheen. Kesken tikin annettu toisen vihje ei keskeytä vuorossa olevaa. */
const lopettaa = (s: TikkiState, uid: Uid | undefined, v: unknown): boolean => v !== 'ei' && (typeof v !== 'string' || v[0] !== '?' || uid === s.vuoro || (v !== '?' && vihjeHeti(s)));

/** Käsi maittain ja suurin viimeisenä, valtit lopussa. */
const paikka = (k: string) => 'spkvhx'.indexOf(maa(k)) * 10 + numero(k);
const lajittele = (kasi: string[]) => kasi.sort((a, b) => paikka(a) - paikka(b));

/** Isommalla porukalla tikkejä on vain seitsemän tai kahdeksan, joten pitkiltä matkoilta jää tehtäviä pois. */
export const matkanMaara = (peli: TikkiPeli, m: Matka, pelaajia: number): number =>
  pelaajia < 5 || m.n < 4 || (pelaajia === 5 && peli === 'syvyys') ? m.n : pelaajia === 5 ? Math.min(5, m.n) : peli === 'kuutamo' ? Math.max(3, Math.min(5, m.n - 1), m.jarjestys?.length ?? 0) : Math.ceil(m.n * 0.8);

export const onMatka = (peli: TikkiPeli, x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x >= 1 && x <= TIKKIMATKAT[peli].length;
/** Seuraavaksi jaetaan tämä matka. Kesken jäänyttä yritystä ei lasketa, ja pelin lopussa valittu matka on ylimääräinen. */
export function asetaMatka(state: unknown, taso: number) {
  const s = state as TikkiState;
  if (!onMatka(s.peli, taso)) return;
  Object.assign(s, { taso, valinnut: true, uusintoja: 0, stage: 'start', lopetus: false });
}

/** Ei enää ehdotettavaa matkaa: on seuraavan pelin vuoro tai viimeinenkin matka on tehty. */
const matkatTaynna = (s: TikkiState): boolean => (!s.rajaton && s.i >= s.maara) || s.taso > TIKKIMATKAT[s.peli].length;
/** Tulosten jälkeen vaihdetaan peliä. */
export function lopetaMatkat(state: unknown) {
  (state as TikkiState).lopetus = true;
}

function jaa(s: TikkiState, ctx: RoundContext) {
  // isossa porukassa pöytään pääsevät ne, jotka ovat pelanneet vähiten
  const kaikki = osallistujat(ctx);
  const valitut = kaikki.length <= TIKKIPOYTA ? kaikki : [...kaikki].sort((a, b) => (s.istuttu[a] ?? 0) - (s.istuttu[b] ?? 0)).slice(0, TIKKIPOYTA);
  s.istuvat = kaikki.filter((u) => valitut.includes(u));
  for (const u of s.istuvat) s.istuttu[u] = (s.istuttu[u] ?? 0) + 1;
  const n = s.istuvat.length;
  const p = ctx.rng.shuffle(pakka(n));
  s.tikkeja = Math.floor(p.length / n);
  s.kadet = Object.fromEntries(s.istuvat.map((u) => [u, [] as string[]]));
  p.forEach((k, i) => s.kadet[s.istuvat[i % n]].push(k));
  for (const u of s.istuvat) lajittele(s.kadet[u]);
  const suurin = p.filter((k) => maa(k) === VALTTI).sort((a, b) => numero(b) - numero(a))[0];
  s.kapteeni = s.istuvat.find((u) => s.kadet[u].includes(suurin))!;
  const m = matkaOf(s.peli, s.taso);
  const maara = matkanMaara(s.peli, m, n);
  // kun yhteisenä tehtävänä on jokin väri, sen kortteja ei pyydetä erikseen
  const vapaaMaa = (k: string) => maa(k) !== VALTTI && !m.lisat?.some((x) => x.ehto.t === 'kaikkimaata' && x.ehto.maa === maa(k)) && !m.lisat?.some((x) => x.ehto.t === 'eivoittoa' && x.ehto.n === numero(k));
  // jokaiselle tehtävälle on löydyttävä joku, joka voi onnistua siinä. Jos kaikki menee yhdelle, hänen on voitava tehdä ne kaikki.
  const syvat = () => {
    let x: Tehtava[] = [];
    for (let i = 0; i < 80; i++) {
      x = arvoSyvat(ctx.rng, n, maara, m.lajit);
      const voi = (u: Uid, y: Tehtava) => voiOnnistua(s.kadet[u], y.ehto) && !(y.ehto.t === 'kapteeni' && u === s.kapteeni);
      if (m.jako === 'yhdelle' ? s.istuvat.some((u) => x.every((y) => voi(u, y))) : x.every((y) => s.istuvat.some((u) => voi(u, y)))) return x;
    }
    return x.filter((y) => s.istuvat.some((u) => voiOnnistua(s.kadet[u], y.ehto)));
  };
  s.tehtavat = s.peli === 'syvyys'
    ? syvat()
    : ctx.rng.shuffle(pakka(n).filter(vapaaMaa)).slice(0, maara).map((k, i) => ({
        id: k, ehto: m.vikassa && i === maara - 1 ? { t: 'vikassa', kortti: k } : { t: 'kortit', kortit: [k] }, tila: 'auki',
        ...(m.jarjestys?.[i] !== undefined ? { jarjestys: m.jarjestys[i] } : {}), ...(i < (m.nuolia ?? 0) ? { ketju: i + 1 } : {}),
      }));
  s.ysi = s.istuvat.find((u) => s.kadet[u].includes('p9')) ?? null;
  const vasen = (u: Uid) => s.istuvat[(s.istuvat.indexOf(u) + 1) % n];
  s.tehtavat.push(...(m.lisat ?? []).map(({ ehto, kenelle }, i): Tehtava => ({
    id: `lisa${i}`, ehto, tila: 'auki', ...(kenelle === 'kaikki' ? { yhteinen: true } : kenelle === 'kapteeni' ? { uid: s.kapteeni } : kenelle === 'ysi' ? { uid: vasen(s.ysi ?? s.kapteeni) } : {}),
  })));
  if (!m.lisat?.some((x) => x.kenelle === 'ysi')) s.ysi = null;
  Object.assign(s, { poyta: [], tikit: [], vuoro: s.kapteeni, ohittaneet: 0, valittu: 0, lapi: false, vaihdetut: null, odottaa: {} });
  // jokaisesta uusinnasta saa puoli minuuttia lisää
  s.aika = s.kokoAika = m.aika ? (Math.ceil((s.tikkeja * n * m.aika) / 10) * 10 + 30 * Math.min(2, s.uusintoja)) * 1000 : null;
  s.mykka = m.mykka ? ctx.rng.pick(s.istuvat.filter((u) => u !== s.kapteeni)) : null;
  s.vihjeet = Object.fromEntries(s.istuvat.map((u) => [u, []]));
  s.vihjeita = Object.fromEntries(s.istuvat.map((u) => [u, u === s.mykka ? 0 : 1 + Math.min(2, s.uusintoja)]));
}

/** Jokainen nostaa sattumalta yhden kortin oikealta puoleltaan. Nostot tehdään yhtä aikaa. */
function vaihdaKortit(s: TikkiState, rng: Rng) {
  const annettu = Object.fromEntries(s.istuvat.filter((u) => s.kadet[u].length).map((u) => [u, rng.pick(s.kadet[u])]));
  s.vaihdetut = {};
  for (const u of Object.keys(annettu)) {
    const ottaja = seuraava(s, u);
    s.kadet[u] = s.kadet[u].filter((k) => k !== annettu[u]);
    s.vihjeet[u] = s.vihjeet[u].filter((x) => x.kortti !== annettu[u]);
    if (s.odottaa[u] === annettu[u]) delete s.odottaa[u];
    (s.vaihdetut[ottaja] ??= { sai: '', antoi: '' }).sai = annettu[u];
    (s.vaihdetut[u] ??= { sai: '', antoi: '' }).antoi = annettu[u];
  }
  for (const u of Object.keys(annettu)) s.kadet[seuraava(s, u)].push(annettu[u]);
  for (const u of s.istuvat) lajittele(s.kadet[u]);
}

/** Näyttää kortin kädestä tai jättää sen odottamaan. Tyhjä kortti peruu odottavan vihjeen. Näytettyä korttia saa pelata tavallisesti. */
function vihjaa(s: TikkiState, uid: Uid, kortti: string) {
  const v = vihjeetSalli(s, uid).find((x) => x.kortti === kortti);
  delete s.odottaa[uid];
  if (!v) return;
  if (!vihjeHeti(s)) {
    s.odottaa[uid] = kortti;
    return;
  }
  s.vihjeet[uid].push(v);
  s.vihjeita[uid]--;
}

function lyo(s: TikkiState, uid: Uid, kortti: string) {
  s.kadet[uid] = s.kadet[uid].filter((k) => k !== kortti);
  s.vihjeet[uid] = s.vihjeet[uid].filter((x) => x.kortti !== kortti);
  if (s.odottaa[uid] === kortti) delete s.odottaa[uid];
  s.poyta.push({ uid, kortti });
  s.vuoro = seuraava(s, uid);
}

// ---------- botti ----------

/** Pelaa jaon loppuun nopeasti: tehtäväkortit yritetään ohjata oikealle pelaajalle, muuten pelataan umpimähkään. */
function loppuunArvaten(s: TikkiState, rng: Rng, uid: Uid, kortti: string): number {
  const kadet: Record<Uid, string[]> = {};
  for (const u of s.istuvat) kadet[u] = [...s.kadet[u]];
  const halutut = new Map(s.tehtavat.flatMap((x) => (!x.uid ? [] : x.ehto.t === 'kortit' ? x.ehto.kortit.map((k) => [k, x.uid!] as const)
    : x.ehto.t === 'kaikkimaata' ? Array.from({ length: 9 }, (_, i) => [`${(x.ehto as { maa: string }).maa}${i + 1}`, x.uid!] as const) : [])));
  const tikit = [...s.tikit];
  let poyta = [...s.poyta];
  let vuoro = uid;
  let eka: string | null = kortti;
  const n = s.istuvat.length;
  while (tikit.length < s.tikkeja) {
    while (poyta.length < n) {
      const voi = sallitut(kadet[vuoro], poyta);
      let k = eka ?? voi[0];
      if (!eka && voi.length > 1) {
        const saaja = poyta.map((x) => halutut.get(x.kortti)).find(Boolean);
        if (saaja) {
          const jarj = [...voi].sort((a, b) => (maa(a) === VALTTI ? 20 : 0) + numero(a) - (maa(b) === VALTTI ? 20 : 0) - numero(b));
          k = saaja === vuoro ? jarj[jarj.length - 1] : jarj[0];
        } else k = voi[rng.int(voi.length)];
      }
      eka = null;
      const i = kadet[vuoro].indexOf(k);
      kadet[vuoro].splice(i, 1);
      poyta.push({ uid: vuoro, kortti: k });
      vuoro = s.istuvat[(s.istuvat.indexOf(vuoro) + 1) % n];
    }
    const voittaja = tikinVoittaja(poyta);
    tikit.push({ kortit: poyta, voittaja });
    poyta = [];
    vuoro = voittaja;
  }
  const t = tehtavienTila(s.tehtavat, { ...tilanne(s), tikit, jaljella: 0 });
  const ok = t.filter((x) => x === 'tehty').length;
  return ok / t.length + (ok === t.length ? 1.5 : 0);
}

/** Botti kokeilee jokaista sallittua korttia muutamalla arvotulla lopulla ja lyö parhaan. Se näkee kaikkien kortit, joten siitä on apua. */
function botinKortti(s: TikkiState, rng: Rng, uid: Uid, kokeita = 6): string {
  const voi = sallitut(s.kadet[uid], s.poyta);
  if (voi.length < 2) return voi[0];
  let paras = voi[0];
  let eniten = -1;
  for (const k of voi) {
    let p = 0;
    for (let i = 0; i < kokeita; i++) p += loppuunArvaten(s, rng, uid, k);
    if (p > eniten) [paras, eniten] = [k, p];
  }
  return paras;
}
/** Kuinka luontevasti tehtävä sopii käteen. */
function sopivuus(kasi: readonly string[], e: Ehto): number {
  const vahvat = kasi.filter((k) => maa(k) === VALTTI || numero(k) >= 8).length;
  const maata = (maat: readonly string[]) => kasi.filter((k) => maat.includes(maa(k))).length;
  switch (e.t) {
    case 'kortit': case 'vikassa': return (e.t === 'kortit' ? e.kortit : [e.kortti]).reduce((a, k) => a + (kasi.some((y) => maa(y) === maa(k) && numero(y) >= Math.max(numero(k), 7)) ? 3 : 0) + (kasi.includes(k) ? 1 : 0), vahvat / 4);
    case 'eimaata': return 6 - maata(e.maat) - vahvat / 3;
    case 'eialoita': return 6 - maata(e.maat);
    case 'maata': case 'kaikkimaata': return maata([e.maa]) + vahvat / 2;
    case 'vieda': return kasi.filter((k) => maa(k) !== VALTTI && numero(k) === e.milla).length * 3;
    case 'valtilla': return maata([VALTTI]) * 2 - maata([maa(e.kortti)]);
    case 'valtteja': return e.n ? 5 - Math.abs(maata([VALTTI]) - e.n) * 2 : 6 - maata([VALTTI]) * 3 - vahvat / 3;
    case 'vainvaltti': return kasi.includes(`${VALTTI}${e.n}`) ? 6 - maata([VALTTI]) : 0;
    case 'einumeroa': case 'einumeroita': case 'vahiten': case 'vainvika': case 'yksivarilla': case 'vainreunat': case 'tasanmaata': return 5 - vahvat;
    case 'tasan': return e.n < 2 ? 5 - vahvat : 5 - Math.abs(vahvat - e.n);
    case 'kapteeni': return e.suhde === 'vahemman' ? 5 - vahvat : vahvat;
    default: return vahvat;
  }
}
/** Kenelle botti jakaa kapteenina: sille, jonka käteen tehtävä sopii parhaiten. */
function botinJako(s: TikkiState, rng: Rng): string {
  const x = jakaja(s) === 'yhdelle' ? vapaat(s) : vapaat(s).slice(0, 1);
  const voi = saajat(s);
  return `>${(voi.length ? voi : s.istuvat).map((u) => ({ u, p: x.reduce((a, y) => a + sopivuus(s.kadet[u], y.ehto), 0) - (jakaja(s) === 'yhdelle' ? 0 : s.tehtavat.filter((y) => y.uid === u).length * 1.5) + rng.next() * 0.5 })).sort((a, b) => b.p - a.p)[0].u}`;
}
function botinTehtava(s: TikkiState, rng: Rng, uid: Uid): string {
  if (jakaja(s)) return botinJako(s, rng);
  const voi = vapaat(s).filter((x) => sopii(s, x, uid));
  if (!voi.length) return 'ohi';
  const paras = voi.map((x) => ({ id: x.id, p: sopivuus(s.kadet[uid], x.ehto) + rng.next() * 0.5 })).sort((a, b) => b.p - a.p)[0];
  return saaOhittaa(s) && paras.p < 1 ? 'ohi' : paras.id;
}

/** Testien ja mittausten apu: kenen käteen tehtävä sopii. */
export const tikkisopivuus = sopivuus;
/** Testien ja mittausten apu: botin kortti halutulla tarkkuudella. */
export const tikkibotti = (s: unknown, rng: Rng, kokeita: number): string => botinKortti(s as TikkiState, rng, (s as TikkiState).vuoro, kokeita);

// ---------- peli ----------

function tikkipeli(peli: TikkiPeli): GameMode<TikkiState> {
  const k = (nimi: string) => `l-tikki-${nimi}`;
  return {
    id: peli,
    minPlayers: 3,
    // kortit tulevat pöytään ripeästi peräkkäin
    viive: 200,
    init: (ctx) => ({
      peli, stage: 'start', i: 0, maara: Math.max(1, ctx.count), taso: 1, jatkotaso: Math.max(1, ctx.stats.tasot?.[peli] ?? 1), valinnut: false, onnistui: 0, uusintoja: 0, istuvat: [], istuttu: {}, kapteeni: '', kadet: {}, tehtavat: [],
      poyta: [], tikit: [], tikkeja: 0, vuoro: '', ohittaneet: 0, valittu: 0, vihjeet: {}, vihjeita: {}, odottaa: {}, mykka: null, ysi: null, vaihdetut: null, aika: null, kokoAika: null, lapi: false, rajaton: !!ctx.ainoa, lopetus: false,
    }),
    nextPhase(s, ctx) {
      const base = () => {
        const m = matkaOf(s.peli, s.taso);
        return {
          peli, taso: s.taso, nimi: m.nimi, i: s.i, maara: s.maara, onnistui: s.onnistui, radio: m.radio ?? null, uusinta: s.uusintoja > 0, istuvat: s.istuvat, kapteeni: s.kapteeni, tehtavat: s.tehtavat, poyta: s.poyta, vuoro: s.vuoro,
          tikki: s.tikit.length, tikkeja: s.tikkeja, omat: Object.fromEntries(s.istuvat.map((u) => [u, s.tikit.filter((x) => x.voittaja === u).length])), kortteja: Object.fromEntries(s.istuvat.map((u) => [u, s.kadet[u].length])),
          // rätisevä radio vie vain kortin: merkitys ei saa kulkea mukana edes piilossa
          vihjeet: m.radio === 'ratina' ? Object.fromEntries(s.istuvat.map((u) => [u, s.vihjeet[u].map((x) => ({ kortti: x.kortti, merkki: null }))])) : s.vihjeet, vihjeita: s.vihjeita, radioAuki: radioAuki(s), jako: m.jako ?? null, vaihto: !!m.vaihto, mykka: s.mykka, ysi: s.ysi, nuolia: (m.nuolia ?? 0) > 0, aika: s.aika, kokoAika: s.kokoAika,
        };
      };
      const kasiksi = () => Object.fromEntries(s.istuvat.map((u) => [u, { kortit: s.kadet[u], sallitut: s.stage === 'peli' && u === s.vuoro ? sallitut(s.kadet[u], s.poyta) : [], vihjeeksi: vihjeetSalli(s, u), ...(s.stage === 'valinta' && !jakaja(s) ? { eivoi: vapaat(s).filter((x) => !sopii(s, x, u)).map((x) => x.id) } : {}), ...(s.odottaa[u] ? { odottaa: s.odottaa[u] } : {}) }]));
      const uids = osallistujat(ctx);
      if (s.stage === 'loppu' || uids.length < 3) return 'round-end';
      if (s.stage === 'start' && !s.valinnut) {
        s.stage = 'jatko';
        return vaihe('jatko', { kind: k('jatko'), peli, taso: s.jatkotaso, nimi: matkaOf(peli, s.jatkotaso).nimi, say: TIKKI_SANOO.jatko }, { input: 'choice' });
      }
      // joku lähti kesken matkan: kortteja puuttuu, joten sama matka jaetaan uudestaan
      const kesken = ['valinta', 'valmis', 'peli', 'tikki', 'jaa'].includes(s.stage);
      if (kesken && s.istuvat.some((u) => !ctx.players[u])) s.stage = 'start';
      if (s.stage === 'start' || s.stage === 'jatko' || s.stage === 'tulos') {
        if (s.stage === 'tulos' && s.lopetus) {
          s.stage = 'loppu';
          return vaihe('loppu', { kind: k('loppu'), peli, onnistui: s.onnistui, maara: s.i, taso: s.taso, nimi: matkaOf(peli, s.taso).nimi, matkoja: TIKKIMATKAT[peli].length });
        }
        jaa(s, ctx);
        s.stage = 'jaa';
        return vaihe('matka', { kind: k('matka'), ...base(), tarina: matkaOf(peli, s.taso).tarina, say: matkaOf(peli, s.taso).tarina }, { secrets: kasiksi() });
      }
      if ((s.stage === 'jaa' || s.stage === 'valinta') && vapaat(s).length) {
        const eka = s.stage === 'jaa';
        s.stage = 'valinta';
        return vaihe('valinta', { kind: k('valinta'), ...base(), ohi: saaOhittaa(s), ...(jakaja(s) ? { saajat: saajat(s) } : {}), ...(eka && (s.i === 0 || jakaja(s)) ? { say: jakaja(s) ? TIKKI_SANOO.jako : TIKKI_SANOO.valinta } : {}) }, { input: 'choice', audience: [s.vuoro], secrets: kasiksi() });
      }
      // pelkillä yhteisillä tehtävillä ei ole mitään valittavaa
      if (s.stage === 'valinta' || s.stage === 'jaa') {
        s.stage = 'valmis';
        s.vuoro = s.kapteeni;
        return vaihe('valmis', { kind: k('valmis'), ...base(), ...(s.i === 0 ? { say: TIKKI_SANOO.valmis } : {}) }, { input: 'choice', audience: s.istuvat, secrets: kasiksi() });
      }
      if (s.stage === 'peli' && s.poyta.length === s.istuvat.length) {
        const voittaja = tikinVoittaja(s.poyta);
        const ennen = s.tehtavat.map((x) => x.tila);
        s.tikit.push({ kortit: s.poyta, voittaja });
        s.tehtavat.forEach((x, i, t) => (x.tila = tehtavienTila(t, tilanne(s))[i]));
        s.stage = 'tikki';
        const poyta = s.poyta;
        s.poyta = [];
        s.vuoro = voittaja;
        const muuttui = s.tehtavat.filter((x, i) => x.tila !== ennen[i]).map((x) => x.id);
        return vaihe('tikki', { kind: k('ohi'), ...base(), poyta, voittaja, muuttui }, { ms: muuttui.length ? TIKKI_MS + 900 : TIKKI_MS, secrets: kasiksi() });
      }
      const myohassa = s.stage === 'peli' && s.aika === 0;
      if (myohassa || (s.stage === 'tikki' && (s.tehtavat.some((x) => x.tila === 'pieleen') || s.tehtavat.every((x) => x.tila === 'tehty')))) {
        s.stage = 'tulos';
        s.lapi = !myohassa && s.tehtavat.every((x) => x.tila === 'tehty');
        const nakyma = { kind: k('tulos'), ...base(), lapi: s.lapi, myohassa, rajaton: s.rajaton, seuraava: null as { taso: number; nimi: string } | null, say: myohassa ? TIKKI_SANOO.aika : s.lapi ? TIKKI_SANOO.onnistui : TIKKI_SANOO.epaonnistui };
        s.i++;
        if (s.lapi) {
          s.onnistui++;
          s.taso++;
          s.uusintoja = 0;
        } else s.uusintoja++;
        nakyma.onnistui = s.onnistui;
        nakyma.maara = s.i;
        if (!matkatTaynna(s)) nakyma.seuraava = { taso: s.taso, nimi: matkaOf(peli, s.taso).nimi };
        (ctx.stats.tasot ??= {})[peli] = Math.min(s.taso, TIKKIMATKAT[peli].length);
        // matkan jälkeen valitaan puhelimesta: seuraava, uusi yritys, mikä tahansa muu tai pelin vaihto
        return vaihe('tulos', nakyma, { input: 'choice' });
      }
      if (s.stage === 'tikki' && s.tikit.length === 1 && !s.vaihdetut && matkaOf(peli, s.taso).vaihto) {
        vaihdaKortit(s, ctx.rng);
        return vaihe('vaihto', { kind: k('vaihto'), ...base(), say: TIKKI_SANOO.vaihto }, { secrets: Object.fromEntries(s.istuvat.map((u) => [u, { kortit: s.kadet[u], sallitut: [], vihjeeksi: [], ...s.vaihdetut![u] }])) });
      }
      s.stage = 'peli';
      // kesken tikin annetut vihjeet tulevat näkyviin ennen seuraavan ensimmäistä korttia
      if (vihjeHeti(s)) for (const [u, kortti] of Object.entries(s.odottaa)) vihjaa(s, u, kortti);
      const vihjaajat = s.istuvat.filter((u) => u !== s.vuoro && vihjeetSalli(s, u).length);
      return vaihe('peli', { kind: k('peli'), ...base(), edellinen: s.tikit.at(-1) ?? null }, { input: 'choice', audience: [s.vuoro, ...vihjaajat], secrets: kasiksi(), ...(s.aika ? { ms: s.aika } : {}) });
    },
    /** jatko: matkan numero. Valinta: tehtävän tunnus tai 'ohi'. Muuten kortti, '?kortti' eli vihje, '?' eli odottavan vihjeen peruminen tai 'valmis'. */
    validateInput(s, phase, raw, p) {
      if (phase.input !== 'choice') return hylkaa('no-input');
      if (phase.name === 'jatko') return onMatka(peli, raw) ? hyvaksy(raw) : hylkaa('invalid');
      if (phase.name === 'tulos') return raw === 'lopeta' || onMatka(peli, raw) ? hyvaksy(raw) : hylkaa('invalid');
      if (phase.name === 'valinta' && jakaja(s)) return typeof raw === 'string' && raw[0] === '>' && saajat(s).includes(raw.slice(1)) ? hyvaksy(raw) : hylkaa('invalid');
      if (phase.name === 'valinta') return (raw === 'ohi' ? saaOhittaa(s) : s.tehtavat.some((x) => x.id === raw && sopii(s, x, p.uid))) ? hyvaksy(raw) : hylkaa('invalid');
      if (phase.name === 'valmis' && raw === 'valmis') return hyvaksy(raw);
      if (typeof raw !== 'string') return hylkaa('invalid');
      // ei vihjettä tällä kertaa
      if (phase.name === 'peli' && raw === 'ei' && p.uid !== s.vuoro) return hyvaksy(raw);
      if (raw === '?') return s.odottaa[p.uid] ? hyvaksy(raw) : hylkaa('invalid');
      if (raw[0] === '?') return vihjeetSalli(s, p.uid).some((x) => x.kortti === raw.slice(1)) ? hyvaksy(raw) : hylkaa('invalid');
      return phase.name === 'peli' && p.uid === s.vuoro && sallitut(s.kadet[p.uid], s.poyta).includes(raw) ? hyvaksy(raw) : hylkaa('invalid');
    },
    ratkaisee: (s, phase, v, uid) => phase.name === 'jatko' || phase.name === 'tulos' || (phase.name === 'peli' && lopettaa(s, uid, v)),
    kesken: (s, phase, v, uid) => phase.name === 'peli' && v !== 'ei' && !lopettaa(s, uid, v),
    resolve(s, phase, inputs, ctx) {
      if (phase.name === 'jatko') {
        // ensimmäinen valinta ratkaisee. Ilman valintaa jatketaan siitä, mihin jäätiin.
        const eka = Object.values(inputs).sort((a, b) => a.ms - b.ms)[0]?.value;
        asetaMatka(s, typeof eka === 'number' ? eka : s.jatkotaso);
        return { deltas: {} };
      }
      if (phase.name === 'tulos') {
        const eka = Object.values(inputs).sort((a, b) => a.ms - b.ms)[0]?.value ?? (matkatTaynna(s) ? 'lopeta' : s.taso);
        if (eka === 'lopeta') s.lopetus = true;
        // sama matka uudestaan: lisävihjeet pysyvät
        else if (eka !== s.taso) asetaMatka(s, eka as number);
        else s.stage = 'start';
        return { deltas: {} };
      }
      if (phase.name === 'valinta') {
        const v = (syote(inputs, s.vuoro) as string | undefined) ?? botinTehtava(s, ctx.rng, s.vuoro);
        if (jakaja(s)) {
          for (const x of jakaja(s) === 'yhdelle' ? vapaat(s) : vapaat(s).slice(0, 1)) x.uid = v.slice(1);
          return { deltas: {} };
        }
        const x = s.tehtavat.find((y) => y.id === v);
        if (x) {
          x.uid = s.vuoro;
          s.valittu++;
        } else s.ohittaneet++;
        s.vuoro = seuraava(s, s.vuoro);
        return { deltas: {} };
      }
      if (phase.name !== 'valmis' && phase.name !== 'peli') return { deltas: {} };
      const teot = Object.entries(inputs).filter(([u, x]) => lopettaa(s, u, x.value)).map(([, x]) => x);
      const vihjeet = Object.entries(inputs).filter(([, x]) => typeof x.value === 'string' && x.value[0] === '?');
      for (const [u, x] of vihjeet) vihjaa(s, u, (x.value as string).slice(1));
      if (phase.name === 'valmis') return { deltas: {} };
      if (s.aika !== null) {
        // kukaan ei ehtinyt: aika loppui. Vaiheen kesto voi olla nopeutettu testejä varten.
        s.aika = teot.length ? Math.max(0, s.aika * (1 - Math.max(...teot.map((x) => x.ms)) / Math.max(1, phase.durationMs))) : 0;
        if (!s.aika) return { deltas: {} };
      }
      const kortti = syote(inputs, s.vuoro);
      if (typeof kortti === 'string' && kortti[0] !== '?') lyo(s, s.vuoro, kortti);
      // vetäjä ohitti nukkuvan puhelimen: sen puolesta lyödään järkevä kortti
      else if (!teot.length) lyo(s, s.vuoro, botinKortti(s, ctx.rng, s.vuoro));
      return { deltas: {} };
    },
    yhteistulos: (s) => ({ n: s.onnistui, max: Math.max(1, s.i) }),
    answerKey(s, phase: PhaseSpec, ctx) {
      if (phase.input !== 'choice') return null;
      const uids = Object.keys(ctx.players);
      if (phase.name === 'jatko') return { bots: Object.fromEntries(uids.map((u) => [u, s.jatkotaso])), yhdessa: true };
      // botit lopettavat valitun matkamäärän jälkeen, mutta odottavat ensin ihmisen valintaa
      if (phase.name === 'tulos') return { bots: Object.fromEntries(uids.map((u) => [u, s.i >= s.maara || s.taso > TIKKIMATKAT[peli].length ? 'lopeta' : s.taso])), yhdessa: true };
      if (phase.name === 'valinta') return { bots: { [s.vuoro]: botinTehtava(s, ctx.rng, s.vuoro) } };
      if (phase.name === 'valmis') return { bots: Object.fromEntries(s.istuvat.map((u) => {
        // botti vihjaa heti alussa, jos sillä on kerrottavaa: ainoa kortti tai yhdeksikkö
        const v = vihjeHeti(s) && vihjeetSalli(s, u).find((x) => (x.merkki === 'ainoa' || numero(x.kortti) === 9) && ctx.rng.next() < 0.5);
        return [u, v ? `?${v.kortti}` : 'valmis'];
      })) };
      return { bots: { ...Object.fromEntries(s.istuvat.map((u) => [u, 'ei'])), [s.vuoro]: botinKortti(s, createRng({ rngState: ctx.rng.int(1e9) }), s.vuoro) } };
    },
  };
}

export const kuutamo = tikkipeli('kuutamo');
export const syvyys = tikkipeli('syvyys');
