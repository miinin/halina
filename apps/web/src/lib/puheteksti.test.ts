import { describe, expect, it } from 'vitest';
import { BUILTIN_PACKS } from '@halina/content';
import { t } from '../i18n/fi.ts';
import { jarjestysluku, lukuna, puheeksi } from './puheteksti.ts';

describe('luvut sanoina', () => {
  it.each([
    [0, 'nolla'], [10, 'kymmenen'], [12, 'kaksitoista'], [50, 'viisikymmentä'], [100, 'sata'], [101, 'sata yksi'], [222, 'kaksisataa kaksikymmentäkaksi'],
    [1000, 'tuhat'], [1928, 'tuhat yhdeksänsataa kaksikymmentäkahdeksan'], [2006, 'kaksituhatta kuusi'], [100_000, 'sata tuhatta'], [1_000_000, 'miljoona'], [2_500_000, 'kaksi miljoonaa viisisataa tuhatta'],
  ])('%i on %s', (n, sana) => expect(lukuna(n)).toBe(sana));

  it('taipuu kaikissa osissa', () => {
    expect(lukuna(100, 'gen')).toBe('sadan');
    expect(lukuna(54, 'tra')).toBe('viideksikymmeneksineljäksi');
    expect(lukuna(24, 'ine')).toBe('kahdessakymmenessäneljässä');
    expect(lukuna(13, 'ade')).toBe('kolmellatoista');
    expect(lukuna(5, 'part')).toBe('viittä');
    expect(jarjestysluku(13)).toBe('kolmastoista');
    expect(jarjestysluku(25, 'ela')).toBe('kahdennestakymmenennestäviidennestä');
    expect(jarjestysluku(1, 'ade')).toBe('ensimmäisellä');
    expect(jarjestysluku(2, 'ine')).toBe('toisessa');
  });
});

describe('teksti puheeksi', () => {
  it.each([
    ['Vastaus on 50.', 'Vastaus on viisikymmentä.'],
    ['Se on 100 metriä pitkä.', 'Se on sata metriä pitkä.'],
    ['Se on 100 metrin päässä.', 'Se on sadan metrin päässä.'],
    ['Mistä 10 000 askeleen tavoite tuli?', 'Mistä kymmenentuhannen askeleen tavoite tuli?'],
    ['myytiin 120 000 dollarilla 2019?', 'myytiin sadalla kahdellakymmenellä tuhannella dollarilla kaksituhatta yhdeksäntoista?'],
    ['yli 100 000 euron sakon', 'yli sadan tuhannen euron sakon'],
    ['jäi kesken 54 vuodeksi', 'jäi kesken viideksikymmeneksineljäksi vuodeksi'],
    ['NASAn 125 miljoonan dollarin luotain', 'Nasan sadan kahdenkymmenenviiden miljoonan dollarin luotain'],
    ['vuoden 1984 kisat', 'vuoden tuhat yhdeksänsataa kahdeksankymmentäneljä kisat'],
    ['vuodesta 2006?', 'vuodesta kaksituhatta kuusi?'],
    ['1990-luvulla', 'tuhat yhdeksänsataa yhdeksänkymmentäluvulla'],
    ['1700-luvun', 'tuhat seitsemänsataaluvun'],
    ['vuosina 1986–2013', 'vuosina tuhat yhdeksänsataa kahdeksankymmentäkuusi viiva kaksituhatta kolmetoista'],
    ['kaudella 2022–23', 'kaudella kaksituhatta kaksikymmentäkaksi viiva kaksikymmentäkolme'],
    ['7–1 Saksalle', 'seitsemän yksi Saksalle'],
    ['Mitä juhlitaan 13. joulukuuta?', 'Mitä juhlitaan kolmastoista joulukuuta?'],
    ['joulukalenterin 25. luukusta', 'joulukalenterin kahdennestakymmenennestäviidennestä luukusta'],
    ['syöt niistä 2. Montako jää?', 'syöt niistä kaksi. Montako jää?'],
    ['Paljonko on 7 + 8?', 'Paljonko on seitsemän plus kahdeksan?'],
    ['sekä 5 000 että 10 000 metriä', 'sekä viisituhatta että kymmenentuhatta metriä'],
    ['on 0,33 litran tölkki', 'on nolla pilkku kolme kolme litran tölkki'],
    ['3,05 m', 'kolme pilkku nolla viisi metriä'],
    ['−51,5 astetta', 'miinus viisikymmentäyksi pilkku viisi astetta'],
    ['miesten 15 km perinteisen hiihdon', 'miesten viidentoista kilometrin perinteisen hiihdon'],
    ['120 km/h', 'sata kaksikymmentä kilometriä tunnissa'],
    ['Apollo 11:n kuulento', 'Apollo yhdentoista kuulento'],
    ['Formula 1:n mestari ja Formula 1 -auto', 'Formula ykkösen mestari ja Formula ykkös-auto'],
    ['6, 4, 10, 3.', 'kuusi, neljä, kymmenen, kolme.'],
    ['MM-kisat, NBA:ssa', 'äm äm-kisat, än bee aassa'],
    ['ovea, jossa lukee VEDÄ', 'ovea, jossa lukee Vedä'],
    ['Woolwichin ____ työntekijät', 'Woolwichin piip työntekijät'],
    ['kertoimen 1:____.', 'kertoimen yksi vastaan piip.'],
    ['Mikä on numero 150 ensimmäisessä sukupolvessa?', 'Mikä on numero sata viisikymmentä ensimmäisessä sukupolvessa?'],
    ['Kaarle VI luuli', 'Kaarle kuudes luuli'],
    ['kuningas Kustaa III:n kerrotaan', 'kuningas Kustaa kolmannen kerrotaan'],
    ['A4-paperi', 'aa neljä-paperi'],
    ['Vihje: ”kuuma” 🔥', 'Vihje: kuuma'],
    ['Anni+Eetu pakeni', 'Anni ja Eetu pakeni'],
  ])('%s', (ruudulla, puheena) => expect(puheeksi(ruudulla)).toBe(puheena));

  it('missään pelin luettavassa tekstissä ei jää numeroita, aukkoja eikä lyhenteitä', () => {
    const l = BUILTIN_PACKS[0].leiri!;
    const luettavat = [
      ...l.visa.flatMap((v) => [v.kids.prompt, v.kids.options.join(', '), v.adults.prompt]),
      ...l.lahin.map((x) => x.prompt),
      ...l.poty.map((x) => x.prompt),
      ...l.sutkaus.map((x) => x.prompt),
      ...l.kartta.map((x) => x.name),
      ...l.eniten.map((x) => x.prompt),
      ...l.mittari.flatMap((x) => Object.values(x).filter((y): y is string => typeof y === 'string' && !y.startsWith('m'))),
      ...Object.values(t.ohjeet).flatMap((o) => o.map((x) => x[1])),
    ];
    expect(luettavat.length).toBeGreaterThan(2000);
    const huonot = luettavat.map(puheeksi).filter((s) => /[\d_%€°+”"]|\p{Lu}{2,}/u.test(s));
    expect(huonot).toEqual([]);
  });
});
