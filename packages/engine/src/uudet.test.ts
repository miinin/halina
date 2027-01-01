import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import {
  rematch, naytetyt, removePlayer, syncPlayers,
  aanestykseen, advance, createGame, createRng, expectedResponders, isPhaseComplete, jaaPuolet, KOLME_MS, liianLahella, LEIRIPELIT, LUKEMATTA, onLeiriton, onYhteispeli, tarvitseeLeirit, paljastaa, PAIKKOJA, POMMI_MODUULEJA, ratkaisu, YHTA_AIKAA_MS, muistot, teko, ihmissusiRoolit, kolmeArvatut, SAANTO_LAPSELLE, SAANTO_VAIHTOEHTOJA, samaSana, susia, VAKOOJAN_ARVAUS, validateInput,
  type GameState, type Level, type RoundContext,
} from './index.ts';
import { asti, botit, laita, loppuun, pack, pelaajat, peli } from './testiapu.ts';

const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const julkinen = (g: GameState) => JSON.stringify(g.phase!.view);
const leirinOf = (u: string) => u.slice(0, -1);

describe('sanojen vertailu', () => {
  it('taivutus ja yksi kirjoitusvirhe ovat sama sana, eri sanat eivät', () => {
    for (const [a, b] of [['Koira', 'koirat'], ['Banaani', 'banani'], ['PÖLLÖ!', 'pöllö'], ['jää karhu', 'Jääkarhu']]) expect(samaSana(a, b), `${a} ${b}`).toBe(true);
    for (const [a, b] of [['Kuu', 'Kuusi'], ['Sata', 'Satama'], ['Kissa', 'Kassa'], ['Koira', 'Hiiri'], ['', 'Koira']]) expect(samaSana(a, b), `${a} ${b}`).toBe(false);
  });
});

describe('Kaksoisagentti', () => {
  it('paikat näkyvät ruudulla joka vaiheessa, eikä näkymä kerro oikeaa ennen loppua', () => {
    const { nahty } = loppuun(peli([{ mode: 'vakooja', count: 2 }]));
    const vaiheet = nahty.filter((x) => String(x.phase!.view.kind).startsWith('l-vakooja'));
    expect(vaiheet.map((x) => x.phase!.name)).toEqual(['read', 'ask', 'vote', 'guess', 'reveal', 'read', 'ask', 'vote', 'guess', 'reveal']);
    for (const x of vaiheet) {
      expect(nakyma(x).paikat).toHaveLength(PAIKKOJA);
      expect(nakyma(x).paikat.map((p: any) => p.id)).toContain(tila(x).paikka.id);
      if (x.phase!.name !== 'reveal') expect(nakyma(x)).not.toHaveProperty('paikka');
      if (['read', 'ask', 'vote'].includes(x.phase!.name)) {
        expect(nakyma(x)).not.toHaveProperty('vakooja');
        const kortit = Object.values(x.phase!.secrets!);
        expect(kortit.filter((k) => k.vakooja)).toEqual([{ vakooja: true }]);
        expect(kortit.filter((k) => k.paikka)).toHaveLength(5);
      }
    }
  });
  it('joka kierrokselle arvotaan 20 paikkaa niistä, jotka vetäjä on valinnut', () => {
    const kaikki = pack.leiri!.paikat;
    const paikalliset = kaikki.filter((x) => x.paikallinen).map((x) => x.id);
    expect(paikalliset).toHaveLength(5);
    const nahdyt = (paikatPois: string[]) => {
      const nahty = new Set<string>();
      const koot = new Set<number>();
      for (let seed = 1; seed <= 12; seed++) {
        let g = asti(createGame({ seed, plan: [{ mode: 'vakooja', count: 1 }], pack, players: pelaajat(), paikatPois }), 'l-vakooja-read');
        if (seed === 1) g = asti(rematch(g, pack), 'l-vakooja-read');
        const p = nakyma(g).paikat.map((x: any) => x.id);
        koot.add(new Set(p).size);
        for (const x of p) nahty.add(x);
      }
      return { nahty, koot: [...koot] };
    };
    expect(nahdyt([]).koot).toEqual([20]);
    expect(paikalliset.every((x) => nahdyt([]).nahty.has(x))).toBe(true);
    expect(nahdyt(paikalliset).koot).toEqual([20]);
    expect(paikalliset.some((x) => nahdyt(paikalliset).nahty.has(x))).toBe(false);
    // alle 20 valittua: kaikki valitut ovat mukana; liian pientä valintaa ei noudateta
    const kahdeksan = kaikki.slice(0, 8).map((x) => x.id);
    expect([...nahdyt(kaikki.slice(8).map((x) => x.id)).nahty].sort()).toEqual([...kahdeksan].sort());
    expect(nahdyt(kaikki.slice(2).map((x) => x.id)).koot).toEqual([20]);
  });
  it('kiinni jäänyt vakooja saa pisteitä vain paikan arvaamisesta', () => {
    const g = asti(peli([{ mode: 'vakooja', count: 1 }]), 'l-vakooja-vote');
    const v = tila(g).vakooja as string;
    const muu = Object.keys(g.players).find((u) => u !== v)!;
    const kiinni = laita(g, (u) => (u === v ? muu : v));
    expect(nakyma(kiinni)).toMatchObject({ kind: 'l-vakooja-guess', kiinni: true, vakooja: v });
    expect(expectedResponders(kiinni)).toEqual([v]);
    const oikea = tila(g).paikka.id;
    const muut = Object.keys(g.players).filter((u) => u !== v);
    const osui = laita(kiinni, () => oikea);
    expect(osui.omat).toEqual(Object.fromEntries([...muut, v].map((u) => [u, 100])));
    // yksinpeli ei muuta leirien pisteitä
    expect(osui.teamScores).toEqual({ lapset: 0, miehet: 0, naiset: 0 });
    const pako = laita(g, (u) => (u === muu ? v : muu));
    expect(nakyma(pako).kiinni).toBe(false);
    const vaara = nakyma(pako).paikat.find((p: any) => p.id !== oikea).id;
    // yksi osui oikeaan ja pakoon päässyt vakooja saa omat pisteensä
    expect(laita(pako, () => vaara).omat).toEqual({ [muu]: 100, [v]: 100 });
  });
  it('vakooja voi keskeyttää ja arvata paikan joka vaiheessa, eikä kukaan muu voi', () => {
    for (const vaihe of ['read', 'ask', 'vote']) {
      const g = asti(peli([{ mode: 'vakooja', count: 2 }]), `l-vakooja-${vaihe}`);
      const v = tila(g).vakooja as string;
      const muut = Object.keys(g.players).filter((u) => u !== v);
      const oikea = tila(g).paikka.id as string;
      const vaara = nakyma(g).paikat.find((p: any) => p.id !== oikea).id as string;
      expect(validateInput(g, muut[0], { arvaus: oikea }).ok).toBe(false);
      expect(validateInput(g, v, { arvaus: 'ei-ole' }).ok).toBe(false);
      // tavallinen vastaus ei päätä vaihetta, mutta vakoojan arvaus päättää sen heti
      expect(isPhaseComplete(g, { [v]: vaihe === 'vote' ? muut[0] : true })).toBe(false);
      expect(isPhaseComplete(g, { [muut[0]]: { arvaus: oikea } })).toBe(false);
      expect(isPhaseComplete(g, { [v]: { arvaus: oikea } })).toBe(true);
      const osui = advance(g, { [v]: { value: { arvaus: oikea }, ms: 0 } });
      expect(nakyma(osui)).toMatchObject({ kind: 'l-vakooja-reveal', kesken: true, arvaus: oikea, paikka: oikea, say: VAKOOJAN_ARVAUS.oikein });
      expect(osui.omat).toEqual({ [v]: 200 });
      const ohi = advance(g, { [v]: { value: { arvaus: vaara }, ms: 0 } });
      expect(nakyma(ohi).say).toBe(VAKOOJAN_ARVAUS.vaarin);
      expect(ohi.omat).toEqual(Object.fromEntries(muut.map((u) => [u, 100])));
      // seuraava kierros alkaa puhtaalta pöydältä
      const uusi = advance(ohi);
      expect(nakyma(uusi).kind).toBe('l-vakooja-read');
      expect(tila(uusi)).toMatchObject({ kesken: false, arvaus: null, pisteet: {} });
    }
  });
  it('aloittaja arvotaan ja kysymyksiä jatketaan puhumalla, kunnes yli puolet haluaa äänestää', () => {
    const g = asti(peli([{ mode: 'vakooja', count: 1 }]), 'l-vakooja-ask');
    const uids = Object.keys(g.players);
    const a = nakyma(g).aloittaa as string;
    expect(uids).toContain(a);
    // vuoroa ei merkitä puhelimeen
    expect(validateInput(g, a, { kysyn: uids.find((u) => u !== a) }).ok).toBe(false);
    const valmiita = (peli: GameState, n: number) => isPhaseComplete(peli, Object.fromEntries(expectedResponders(peli).slice(0, n).map((u) => [u, true])));
    expect([1, 3, 4, 6].map((n) => valmiita(g, n))).toEqual([false, false, true, true]);
    // yhteyden katkaisseita ei lasketa: viidestä riittää kolme
    const viisi = { ...g, players: { ...g.players, [uids[0]]: { ...g.players[uids[0]], connected: false } } };
    expect([2, 3].map((n) => valmiita(viisi, n))).toEqual([false, true]);
    expect([3, 4, 5].map(aanestykseen)).toEqual([2, 3, 3]);
    // korttia katsotaan ja vakoojaa äänestetään edelleen rauhassa: kaikkia odotetaan
    for (const kind of ['l-vakooja-read', 'l-vakooja-vote']) {
      const x = asti(peli([{ mode: 'vakooja', count: 1 }]), kind);
      expect(isPhaseComplete(x, Object.fromEntries(uids.slice(1).map((u) => [u, kind.endsWith('read') ? true : uids.find((y) => y !== u)])))).toBe(false);
    }
    expect(nakyma(advance(g, Object.fromEntries(uids.map((u) => [u, { value: true, ms: 0 }])))).kind).toBe('l-vakooja-vote');
  });
  it('on yksinpeli: leirejä ei tarvita ja lopussa on pelaajien tulokset', () => {
    const { g } = loppuun(peli([{ mode: 'vakooja', count: 2 }], 3, [4]));
    expect(g.skipped).toEqual([]);
    expect(nakyma(g)).not.toHaveProperty('teams');
    expect(nakyma(g).henkilot).toHaveLength(4);
    expect(nakyma(g).henkilot[0]).toMatchObject({ rank: 1, score: Math.max(...Object.values(g.omat!)) });
  });
  it('illan keskellä leirien tilanne säilyy ennallaan', () => {
    const { g, nahty } = loppuun(peli([{ mode: 'harakka', count: 2 }, { mode: 'vakooja', count: 1 }, { mode: 'harakka', count: 1 }]));
    const tilanteet = nahty.filter((x) => x.phase!.view.kind === 'scoreboard');
    expect(tilanteet.map((x) => ['teams', 'henkilot'].filter((k) => k in nakyma(x)))).toEqual([['teams'], ['henkilot']]);
    expect(tilanteet[1].teamScores).toEqual(tilanteet[0].teamScores);
    expect(nakyma(g).teams).toHaveLength(3);
  });
});

describe('Pötypuhetta', () => {
  it('oikeaa vastausta ei voi kirjoittaa valheeksi', () => {
    expect(liianLahella('sen aivot', 'Aivot')).toBe(true);
    expect(liianLahella('Kolme kuukautta', 'Kolme vuotta')).toBe(false);
    const g = asti(peli([{ mode: 'potypuhe', count: 1 }]), 'l-valhe-write');
    expect(validateInput(g, 'miehet0', tila(g).q[0].truth)).toEqual({ ok: false, reason: 'too-close' });
    expect(JSON.stringify(g.phase)).not.toContain(tila(g).q[0].truth);
  });
  it('pisteitä saa totuudesta ja huijaamisesta; sama valhe on yksi vaihtoehto', () => {
    let g = asti(peli([{ mode: 'potypuhe', count: 1 }]), 'l-valhe-write');
    g = laita(g, (u) => (u.startsWith('lapset') ? 'vihreä hernekeitto' : u.startsWith('miehet') ? 'VIHREÄ hernekeitto.' : `naisten juttu ${u.endsWith('0') ? 'yksi' : 'kaksi'}`));
    const o = nakyma(g).options as { id: string; text: string }[];
    expect(o.filter((x) => x.text === 'Vihreä hernekeitto')).toHaveLength(1);
    expect(julkinen(g)).not.toMatch(/truth|uids|talo"/);
    const valhe = o.find((x) => x.text === 'Vihreä hernekeitto')!.id;
    const totuus = tila(g).options.find((x: any) => x.truth).id;
    expect(validateInput(g, 'lapset0', valhe)).toEqual({ ok: false, reason: 'own-lie' });
    const r = laita(g, (u) => (u.startsWith('naiset') ? valhe : totuus));
    // naiset lankesivat: kaksi ääntä viidestä muusta
    expect(r.omat).toEqual({ lapset0: 140, lapset1: 140, miehet0: 140, miehet1: 140, naiset0: 0, naiset1: 0 });
    expect(nakyma(r).saivat).toEqual(r.omat);
  });
  it('vaihtoehtoja on tarpeeksi, vaikka kukaan ei kirjoita', () => {
    for (let seed = 1; seed < 15; seed++) {
      const g = advance(asti(peli([{ mode: 'potypuhe', count: 1 }], seed), 'l-valhe-write'));
      expect(nakyma(g).options.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('Rikkinäinen puhelin', () => {
  it('jokainen tekee ketjuun enintään yhden kohdan ja lause ja kuva vuorottelevat', () => {
    for (const l of [[1, 1, 1], [2, 1, 1], [2, 2, 2], [4, 2, 4]]) {
      const { nahty } = loppuun(peli([{ mode: 'puhelin', count: 1 }], 3, l));
      const n = l.reduce((a, b) => a + b);
      const loput = nahty.filter((x) => x.phase!.view.kind === 'l-puhelin-reveal');
      expect(loput).toHaveLength(n);
      for (const x of loput) {
        const k = nakyma(x).ketju as { laji: string; uid: string }[];
        expect(k).toHaveLength(Math.min(5, n));
        expect(new Set(k.map((y) => y.uid)).size).toBe(k.length);
        k.forEach((y, i) => expect(y.laji).toBe(i % 2 ? 'kuva' : 'lause'));
      }
      const avaukset = nahty.filter((y) => ['l-puhelin-avaus', 'l-puhelin-esitys'].includes(y.phase!.view.kind));
      for (const x of avaukset) expect(julkinen(x)).not.toContain('"uid"');
      // ketju aukeaa kohta kerrallaan ja äänestää pääsee vasta, kun kaikki on nähty
      expect(avaukset.slice(0, Math.min(5, n)).map((x) => nakyma(x).ketju.length)).toEqual(Array.from({ length: Math.min(5, n) }, (_, i) => i + 1));
      expect(avaukset.every((x) => !!x.phase!.input === (nakyma(x).ketju.length === nakyma(x).pituus))).toBe(true);
    }
  });
  it('puuttuva piirros ei katkaise ketjua', () => {
    let g = asti(peli([{ mode: 'puhelin', count: 1 }]), 'l-puhelin-piirra');
    g = advance(g);
    expect(g.phase!.view.kind).toBe('l-puhelin-kuvaile');
    expect(Object.values(g.phase!.secrets!).every((s) => s.kuva === null)).toBe(true);
    expect(loppuun(g).g.stage).toBe('podium');
  });
});

describe('Peiteoperaatio', () => {
  const alku = (seed = 1, l?: number[]) => asti(peli([{ mode: 'peitesanat', count: 1 }], seed, l), 'l-peite-vihje');
  it('värit näkee vain vihjeen antaja', () => {
    const g = alku();
    expect(expectedResponders(g)).toEqual([tila(g).antaja]);
    expect(Object.keys(g.phase!.secrets!)).toEqual(Object.values(tila(g).antajat));
    expect(nakyma(g).lauta.every((k: any) => k.vari === null)).toBe(true);
    const a = laita(g, () => ({ s: 'hankala juttu', n: 2 }));
    expect(nakyma(a)).toMatchObject({ kind: 'l-peite-arvaa', vihje: { s: 'Hankala juttu', n: 2 }, arvauksia: 3 });
    expect(nakyma(a).lauta.every((k: any) => k.vari === null)).toBe(true);
    // kartta on antajilla koko ajan, eikä sitä koskaan pyydetä arvaajalta
    expect(Object.keys(a.phase!.secrets!)).toEqual(Object.values(tila(a).antajat));
    for (const u of Object.values(tila(a).antajat)) expect(expectedResponders(a)).not.toContain(u);
  });
  it.each(['peitesanat', 'koodikuvat'] as const)('%s: kortit, paikat, värit ja vihjeen antajat pysyvät samoina koko kierroksen', (mode) => {
    let vuoroja = 0;
    for (let seed = 1; seed <= 25; seed++) {
      let g = asti(peli([{ mode, count: 2 }], seed), 'l-peite-vihje');
      const erat: Record<number, Set<string>> = {};
      const antajat: Record<number, Record<string, Set<string>>> = {};
      for (let i = 0; i < 200 && g.stage !== 'podium'; i++) {
        if (String(nakyma(g).kind).startsWith('l-peite')) {
          const s = tila(g);
          (erat[s.i] ??= new Set()).add(JSON.stringify([s.lauta.map((k: any) => [k.text, k.vari]), s.puolet, s.antajat]));
          ((antajat[s.i] ??= {})[s.vuoro] ??= new Set()).add(s.antaja);
          if (nakyma(g).kind === 'l-peite-vihje') vuoroja++;
        }
        // välillä antajan puhelin sammuu hetkeksi: rooli ei saa siirtyä toiselle
        const nukkuu = i % 5 === 2 ? tila(g)?.antaja : '';
        g = syncPlayers(g, Object.fromEntries(Object.values(g.players).map((p) => [p.uid, { ...p, connected: p.uid !== nukkuu }])));
        g = advance(g, i % 7 === 3 ? {} : botit(g));
      }
      for (const x of Object.values(erat)) expect(x.size, `siemen ${seed}`).toBe(1);
      for (const x of Object.values(antajat)) for (const y of Object.values(x)) expect(y.size).toBe(1);
      // seuraavassa erässä vihjeitä antavat muut
      if (antajat[1]) expect([...Object.values(antajat[1])].flatMap((x) => [...x]).some((u) => Object.values(antajat[0]).some((x) => x.has(u)))).toBe(false);
    }
    expect(vuoroja).toBeGreaterThan(100);
  });
  it('pelistä lähteneen antajan tilalle tulee toinen samalta puolelta', () => {
    const g = alku();
    const { antaja, vuoro, puolet } = tila(g);
    let h = removePlayer(g, antaja);
    for (let i = 0; i < 30 && !(nakyma(h).kind === 'l-peite-vihje' && tila(h).vuoro === vuoro && tila(h).antaja !== antaja); i++) h = advance(h, {});
    expect(puolet[vuoro]).toContain(leirinOf(tila(h).antaja));
  });
  it('laudalla olevaa sanaa ei voi antaa vihjeeksi', () => {
    const g = alku();
    expect(validateInput(g, tila(g).antaja, { s: tila(g).lauta[0].text, n: 1 })).toEqual({ ok: false, reason: 'used' });
    expect(validateInput(g, tila(g).antaja, { s: '', n: 1 }).ok).toBe(true);
    expect(validateInput(g, tila(g).antaja, { s: 'x', n: 0 }).ok).toBe(false);
  });
  it('kaikki omat löytänyt puoli voittaa ja musta sana antaa voiton toiselle', () => {
    let g = laita(alku(), () => ({ s: '', n: 9 }));
    const vuoro = tila(g).vuoro as 'a' | 'b';
    const omat = tila(g).lauta.map((k: any, i: number) => [k.vari, i]).filter(([v]: any) => v === vuoro).map(([, i]: any) => String(i)) as string[];
    const musta = String(tila(g).lauta.findIndex((k: any) => k.vari === 'musta'));
    const toinen = vuoro === 'a' ? 'b' : 'a';
    expect(nakyma(laita(g, () => musta))).toMatchObject({ kind: 'l-peite-reveal', voittaja: toinen });
    for (const i of omat) g = laita(g, () => i);
    expect(nakyma(g)).toMatchObject({ kind: 'l-peite-reveal', voittaja: vuoro });
    // voitto tuo pisteet jokaiselle voittajalle, ei leirille
    for (const u of Object.keys(g.players)) expect(g.omat![u]).toBe(tila(g).puolet[vuoro].includes(leirinOf(u)) ? 100 : 0);
  });
  it('väärä sana vaihtaa vuoron', () => {
    const g = laita(alku(), () => ({ s: '', n: 3 }));
    const ohi = String(tila(g).lauta.findIndex((k: any) => k.vari === 'ei'));
    const r = laita(g, () => ohi);
    expect(r.phase!.view.kind).toBe('l-peite-vihje');
    expect(tila(r).vuoro).not.toBe(tila(g).vuoro);
  });
  it('leirit pysyvät koossa ja lasten puoli saa vähemmän sanoja', () => {
    const jaa = (koot: [Level, number][]) => {
      const teams = koot.map(([level], i) => ({ id: `t${i}`, name: `T${i}`, color: '#fff', level }));
      const players = Object.fromEntries(koot.flatMap(([, n], i) => Array.from({ length: n }, (_, k) => [`t${i}-${k}`, { uid: `t${i}-${k}`, name: 'x', avatar: '', score: 0, alive: true, connected: true, team: `t${i}` }])));
      return jaaPuolet({ teams, players, rng: createRng({ rngState: 1 }), stats: { roundStartScores: {} }, round: 0 } as RoundContext, 0);
    };
    expect(jaa([['kids', 4], ['adults', 2], ['adults', 2]])).toEqual({ a: ['t0'], b: ['t1', 't2'] });
    expect(jaa([['kids', 1], ['adults', 2], ['adults', 1]])).toEqual({ a: ['t0', 't2'], b: ['t1'] });
    const g = alku(1, [4, 2, 2]);
    const lasten = tila(g).puolet.a.includes('lapset') ? 'a' : 'b';
    expect(tila(g).vuoro).toBe(lasten);
    expect(tila(g).sanoja[lasten]).toBeLessThan(tila(g).sanoja[lasten === 'a' ? 'b' : 'a']);
  });
});

describe('ilman lukutaitoa pelattavat pelit', () => {
  it('vastaus valitaan aina kuvasta, kartalta tai asteikolta, eikä kukaan saa luettavaa salaista tehtävää', () => {
    for (const mode of LUKEMATTA) {
      const { nahty } = loppuun(peli([{ mode, count: 4 }], 3, [2, 2, 2]));
      for (const g of nahty.filter((x) => x.phase?.input)) {
        const v = nakyma(g);
        expect(['mc', 'number', 'combo', 'choice', 'point', 'text', 'ready'], `${mode} ${v.kind}`).toContain(g.phase!.input);
        // vihjeen voi aina sanoa ääneen; muuta kirjoitettavaa ei ole
        if (g.phase!.input === 'text') expect(v.kind).toBe('l-mittari-clue');
        if (Array.isArray(v.options)) for (const o of v.options) expect(o.e, `${mode} ${JSON.stringify(o)}`).toBeTruthy();
        for (const x of Object.values(g.phase!.secrets ?? {})) for (const k of ['task', 'text', 'sanat', 'palat']) expect(x, mode).not.toHaveProperty(k);
      }
    }
    for (const m of ['huijari', 'kolme', 'eniten', 'tasovisa', 'kummitus'] as const) expect(LUKEMATTA).not.toContain(m);
  });
});

describe('Kuvaoperaatio', () => {
  const kuvat = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `kk-${i}`, text: `Kuva ${i}`, pic: 'photo-camera', kuva: String(i) }));
  const alku = (n: number, count = 1, nahdyt: string[] = [], seed = 3) => createGame({ seed, plan: [{ mode: 'koodikuvat', count }], pack: { ...pack, leiri: { ...pack.leiri!, koodikuvat: kuvat(n) } }, players: pelaajat(), nahdyt });
  const idt = (g: GameState) => (nakyma(g).lauta as { kuva: string }[]).map((k) => k.kuva);
  it('pöydällä on 20 eri kuvaa ja puolet näkee vain vihjeen antaja', () => {
    const g = asti(alku(30), 'l-peite-vihje');
    expect(new Set(idt(g)).size).toBe(20);
    expect(nakyma(g).kuvina).toBe(true);
    expect(nakyma(g).lauta.every((k: any) => k.vari === null)).toBe(true);
    expect(Object.keys(g.phase!.secrets!)).toEqual(Object.values(tila(g).antajat));
  });
  it('kuvan nimi ei rajoita vihjettä', () => {
    const g = asti(alku(20), 'l-peite-vihje');
    expect(validateInput(g, tila(g).antaja, { s: 'kuva', n: 1 }).ok).toBe(true);
  });
  it('kahdellekymmenelle kuvalle riittää monta kierrosta', () => {
    expect(loppuun(alku(20, 3)).g.stage).toBe('podium');
  });
  it('pöydän 20 kuvaa arvotaan joka peliin kaikista, vaikka kaikki olisi jo nähty', () => {
    const nahty = kuvat(100).map((x) => x.id);
    const pelit = Array.from({ length: 200 }, (_, seed) => idt(asti(alku(100, 1, nahty, seed), 'l-peite-vihje')));
    for (const p of pelit) expect(new Set(p).size).toBe(20);
    // kahdessa pelissä on keskimäärin neljä samaa kuvaa, ja jokainen kuva tulee joskus
    const samoja = pelit.slice(1).map((p, i) => p.filter((x) => pelit[i].includes(x)).length);
    expect(Math.max(...samoja)).toBeLessThan(13);
    expect(samoja.reduce((a, b) => a + b) / samoja.length).toBeCloseTo(4, 0);
    expect(new Set(pelit.flat()).size).toBe(100);
    // jokainen kuva osuu myös eri paikkoihin
    expect(new Set(pelit.map((p) => p.indexOf('7')).filter((i) => i >= 0)).size).toBeGreaterThan(8);
  });
  it('kuvat puuttuvat vielä: paketissa on silti täysi pöytä', () => {
    expect(pack.leiri!.koodikuvat.length).toBeGreaterThanOrEqual(20);
    expect(new Set(pack.leiri!.koodikuvat.map((x) => x.id)).size).toBe(pack.leiri!.koodikuvat.length);
  });
});

describe('Parioperaatio', () => {
  const kuvat = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `kk-${i}`, text: `Kuva ${i}`, pic: 'photo-camera', kuva: String(i) }));
  const luo = (l = [2, 2, 2], seed = 1, count = 1, kuvia = 30) => createGame({ seed, plan: [{ mode: 'koodipari', count }], pack: { ...pack, leiri: { ...pack.leiri!, koodikuvat: kuvat(kuvia) } }, players: pelaajat(l), yksin: true });
  const alku = (valinta = 'sanat', l?: number[], seed?: number, count?: number) => asti(laita(asti(luo(l, seed, count), 'l-pari-valinta'), () => valinta), 'l-pari-vihje');
  const vihjaa = (g: GameState) => laita(g, () => ({ s: 'hankala juttu', n: 2 }));
  /** ensimmäinen kortti, jolla on vuorossa olevan puolen kartalla annettu laji */
  const kortti = (g: GameState, laji: string, ehto: (k: any) => boolean = () => true) => String(tila(g).lauta.findIndex((k: any) => k[tila(g).vuoro] === laji && !k.loydetty && ehto(k)));
  it('pelaajat valitsevat sanat tai kuvat; tasatilanteessa ja ilman ääniä tulevat kuvat', () => {
    const g = asti(luo(), 'l-pari-valinta');
    expect(expectedResponders(g)).toHaveLength(6);
    const uids = Object.keys(g.players);
    const kuvina = (f: (u: string) => string) => !!nakyma(laita(g, f)).kuvina;
    expect(kuvina(() => 'sanat')).toBe(false);
    expect(kuvina(() => 'kuvat')).toBe(true);
    expect(kuvina((u) => (uids.indexOf(u) < 4 ? 'sanat' : 'kuvat'))).toBe(false);
    expect(kuvina((u) => (uids.indexOf(u) < 3 ? 'sanat' : 'kuvat'))).toBe(true);
    expect(nakyma(advance(g, {})).kuvina).toBe(true);
    expect(nakyma(laita(g, () => 'kuvat')).lauta.every((k: any) => k.kuva)).toBe(true);
    expect(nakyma(laita(g, () => 'sanat')).lauta.some((k: any) => k.kuva)).toBe(false);
    // ilman kuvia ei kysytä turhaan
    expect(nakyma(asti(luo(undefined, 1, 1, 0), 'l-pari-vihje')).kuvina).toBeUndefined();
  });
  it('kartat: 7 vihreää ja 2 mustaa kummallekin, 12 löydettävää, eikä julkinen näkymä kerro niistä', () => {
    for (let seed = 1; seed < 9; seed++) {
      const g = alku('sanat', undefined, seed);
      const { lauta, puolet } = tila(g);
      expect(lauta).toHaveLength(20);
      for (const p of ['a', 'b']) {
        expect(lauta.filter((k: any) => k[p] === 'oma')).toHaveLength(7);
        expect(lauta.filter((k: any) => k[p] === 'musta')).toHaveLength(2);
        for (const u of puolet[p]) expect(g.phase!.secrets![u]).toEqual({ kartta: lauta.map((k: any) => k[p]) });
      }
      expect(lauta.filter((k: any) => k.a === 'oma' || k.b === 'oma')).toHaveLength(12);
      expect(Math.abs(puolet.a.length - puolet.b.length)).toBeLessThan(2);
      for (const h of [g, vihjaa(g)]) for (const k of nakyma(h).lauta) for (const x of ['a', 'b', 'laji']) expect(k).not.toHaveProperty(x);
    }
  });
  it('vihjeen antaa toinen puoli ja toinen arvaa vihjeen antajan kartasta', () => {
    const g = vihjaa(alku());
    const { vuoro, puolet } = tila(g);
    const arvaaja = vuoro === 'a' ? 'b' : 'a';
    expect([...expectedResponders(g)].sort()).toEqual([...puolet[arvaaja]].sort());
    const u = puolet[arvaaja][0];
    expect(validateInput(g, u, 'ohi').ok).toBe(false);
    const h = laita(g, () => kortti(g, 'oma'));
    expect(nakyma(h)).toMatchObject({ kind: 'l-pari-arvaa', loydetty: 1, vuoroja: 8, viime: { laji: 'oma' } });
    expect(validateInput(h, u, 'ohi').ok).toBe(true);
    const seuraava = laita(h, () => 'ohi');
    expect(nakyma(seuraava)).toMatchObject({ kind: 'l-pari-vihje', vuoroja: 7, vuoro: arvaaja });
  });
  it('ohi mennyt kortti lukittuu vain arvanneelta puolelta', () => {
    const g = vihjaa(alku());
    const vuoro = tila(g).vuoro as 'a' | 'b';
    const arvaaja = vuoro === 'a' ? 'b' : 'a';
    // sivullinen vihjeen antajalle, vihreä arvaajan omalla kartalla
    const i = kortti(g, 'ei', (k) => k[arvaaja] === 'oma');
    let h = laita(g, () => i);
    expect(nakyma(h)).toMatchObject({ kind: 'l-pari-vihje', vuoro: arvaaja, vuoroja: 7 });
    expect(nakyma(h).lauta[Number(i)].ohi).toEqual({ [arvaaja]: true, [vuoro]: false });
    h = vihjaa(h);
    expect(validateInput(h, tila(h).puolet[vuoro][0], i).ok).toBe(true);
    h = laita(h, () => i);
    expect(nakyma(h).loydetty).toBe(1);
    // lukittu kortti ei kelpaa ensimmäisen puolen arvaukseksi
    const k2 = vihjaa(laita(vihjaa(laita(h, () => 'ohi')), () => kortti(h, 'ei', () => true)));
    expect(validateInput(k2, tila(k2).puolet[arvaaja][0], i).ok).toBe(false);
  });
  it('musta kortti päättää pelin heti ja lopussa näytetään kaikki', () => {
    const g = vihjaa(alku());
    const h = laita(g, () => kortti(g, 'musta'));
    expect(nakyma(h)).toMatchObject({ kind: 'l-pari-reveal', loppu: 'musta' });
    expect(nakyma(h).lauta.filter((k: any) => k.laji === 'oma')).toHaveLength(12);
  });
  it('kaikki vihreät löytämällä voittaa ja valmis puoli ei enää anna vihjeitä', () => {
    let g = alku();
    const antajat: string[] = [];
    for (let i = 0; i < 60 && nakyma(g).kind !== 'l-pari-reveal'; i++) {
      if (nakyma(g).kind === 'l-pari-vihje') {
        antajat.push(tila(g).vuoro);
        expect(nakyma(g).valmis[tila(g).vuoro]).toBe(false);
        g = vihjaa(g);
      } else {
        const x = kortti(g, 'oma');
        g = laita(g, () => x);
      }
    }
    expect(antajat).toHaveLength(2);
    expect(nakyma(g)).toMatchObject({ kind: 'l-pari-reveal', loppu: 'voitto', loydetty: 12 });
    expect(nakyma(advance(g, {})).yhteiset).toEqual([{ mode: 'koodipari', n: 12, max: 12 }]);
  });
  it('vuorojen loputtua arvataan ilman vihjeitä ja yksikin virhe päättää pelin', () => {
    let g = alku();
    for (let i = 0; i < 40 && !nakyma(g).rutistus; i++) {
      if (nakyma(g).kind === 'l-pari-vihje') g = vihjaa(g);
      else {
        // yksi oikea ja lopetus: 8 vuorolla löytyy 8
        const x = tila(g).osumia ? 'ohi' : kortti(g, 'oma');
        g = laita(g, () => x);
      }
    }
    expect(nakyma(g)).toMatchObject({ kind: 'l-pari-arvaa', rutistus: true, vihje: null, vuoroja: 0, loydetty: 8 });
    expect(nakyma(g).say).toContain('Vuorot loppuivat');
    expect(validateInput(g, expectedResponders(g)[0], 'ohi').ok).toBe(false);
    const virhe = laita(g, () => kortti(g, 'ei'));
    expect(nakyma(virhe)).toMatchObject({ kind: 'l-pari-reveal', loppu: 'virhe' });
    let h = g;
    for (let i = 0; i < 4; i++) {
      const x = kortti(h, 'oma');
      h = laita(h, () => x);
      if (i < 3) expect(nakyma(h).say).toBeFalsy();
    }
    expect(nakyma(h)).toMatchObject({ kind: 'l-pari-reveal', loppu: 'voitto' });
  });
  it('kortit, kartat ja vihjeen antajat pysyvät samoina koko kierroksen, vaikka puhelimia sammuu', () => {
    for (let seed = 1; seed <= 20; seed++) {
      let g = asti(luo([2, 2, 1], seed, 2), 'l-pari-vihje');
      const erat: Record<number, Set<string>> = {};
      for (let i = 0; i < 200 && g.stage !== 'podium'; i++) {
        const s = tila(g);
        if (/^l-pari-(vihje|arvaa)/.test(nakyma(g).kind)) (erat[s.i] ??= new Set()).add(JSON.stringify([s.lauta.map((k: any) => [k.text, k.a, k.b]), s.puolet, s.antajat]));
        const nukkuu = i % 5 === 2 ? s?.antajat?.a : '';
        g = syncPlayers(g, Object.fromEntries(Object.values(g.players).map((p) => [p.uid, { ...p, connected: p.uid !== nukkuu }])));
        g = advance(g, i % 7 === 3 ? {} : botit(g));
      }
      expect(g.stage).toBe('podium');
      for (const x of Object.values(erat)) expect(x.size, `siemen ${seed}`).toBe(1);
    }
  });
  it('kahdestaan kumpikin antaa vihjeitä ja lähteneen puolelle siirtyy toinen pelaaja', () => {
    const g = alku('kuvat', [1, 1, 0]);
    expect(Object.values(tila(g).puolet).map((x: any) => x.length)).toEqual([1, 1]);
    expect(loppuun(g).g.stage).toBe('podium');
    let h = alku('sanat', [1, 1, 1]);
    const yksin = tila(h).puolet.b[0];
    h = vihjaa(removePlayer(h, yksin));
    for (let i = 0; i < 6 && nakyma(h).kind !== 'l-pari-vihje'; i++) h = advance(h, {});
    expect(tila(h).puolet.a).toHaveLength(1);
    expect(tila(h).puolet.b).toHaveLength(1);
  });
});

describe('Ykkösvihje', () => {
  it('samat vihjeet poistuvat, sana ei näy arvaajalle eikä telkkarissa', () => {
    const g = asti(peli([{ mode: 'samavihje', count: 1 }]), 'l-samavihje-clue');
    const { arvaaja } = tila(g);
    const sana = tila(g).q[0].text;
    expect(expectedResponders(g)).toHaveLength(5);
    expect(expectedResponders(g)).not.toContain(arvaaja);
    expect(g.phase!.secrets![arvaaja]).toBeUndefined();
    expect(julkinen(g)).not.toContain(sana);
    const [a, b, ...muut] = expectedResponders(g);
    expect(validateInput(g, a, sana).ok).toBe(false);
    const r = laita(g, (u) => (u === a ? 'Zeppelini' : u === b ? 'zeppeliniä' : `Xyz${'qwerty'[muut.indexOf(u)].repeat(4)}`));
    expect(nakyma(r).vihjeet).toHaveLength(3);
    expect(nakyma(r).poistui).toBe(2);
    expect(julkinen(r)).not.toContain('Zeppelini');
    // yhteispeli: oikea arvaus kasvattaa yhteistä tulosta, eikä kukaan saa pisteitä
    const oikein = laita(r, () => sana.toUpperCase());
    expect(nakyma(oikein)).toMatchObject({ oikein: true, yhteensa: 1 });
    expect(nakyma(advance(oikein))).toMatchObject({ kind: 'podium', yhteiset: [{ mode: 'samavihje', n: 1, max: 1 }] });
    expect(nakyma(advance(oikein))).not.toHaveProperty('henkilot');
    // muu arvaus menee tuomarille
    const t = laita(r, () => 'jotain ihan muuta');
    expect(nakyma(t).kind).toBe('l-samavihje-judge');
    expect(tila(t).tuomari).not.toBe(arvaaja);
    expect(nakyma(laita(t, () => 1)).yhteensa).toBe(1);
    expect(nakyma(laita(t, () => 0)).yhteensa).toBe(0);
    expect(nakyma(laita(r, () => false))).toMatchObject({ kind: 'l-samavihje-reveal', oikein: false });
    expect(paljastaa('hammaspeikko', 'Peikko')).toBe(true);
  });
});

describe('Susijahti', () => {
  const alku = (seed = 1, l?: number[]) => asti(peli([{ mode: 'ihmissusi', count: 1 }], seed, l), 'l-susi-yo');
  const kuka = (g: GameState, r: string) => Object.keys(tila(g).roolit).filter((u) => tila(g).roolit[u] === r);
  it('roolit ovat salaisia ja niitä on oikea määrä', () => {
    expect([6, 7, 10, 11].map(susia)).toEqual([1, 2, 2, 3]);
    const g = alku(2, [3, 3, 2]);
    expect(['susi', 'tietaja', 'tonttu'].map((r) => kuka(g, r).length)).toEqual([2, 1, 1]);
    expect(julkinen(g)).not.toMatch(/susi"|tietaja|tonttu/);
    const [a, b] = kuka(g, 'susi');
    expect(g.phase!.secrets![a]).toEqual({ rooli: 'susi', kaverit: [b] });
  });
  it('ensimmäisenä yönä kukaan ei katoa, tietäjä näkee yhden ja vain hän', () => {
    const g = alku();
    const [susi] = kuka(g, 'susi');
    const [tietaja] = kuka(g, 'tietaja');
    const uhri = kuka(g, 'mokkilainen')[0];
    const aamu = laita(g, (u) => (u === susi ? uhri : u === tietaja ? susi : u === uhri ? susi : uhri));
    expect(nakyma(aamu)).toMatchObject({ kind: 'l-susi-aamu', uhri: null });
    expect(nakyma(aamu).elossa).toHaveLength(6);
    expect(aamu.phase!.secrets![tietaja].naky).toEqual({ uid: susi, susi: true });
    expect(Object.entries(aamu.phase!.secrets!).filter(([, s]) => 'naky' in s)).toHaveLength(1);
  });
  it('isossa porukassa on kaksoset, narri ja naapuri, mutta tavallisia mökkiläisiäkin', () => {
    const montako = (n: number, r: string) => ihmissusiRoolit(n).filter((x) => x === r).length;
    for (let n = 6; n <= 16; n++) {
      expect(ihmissusiRoolit(n)).toHaveLength(n);
      expect(montako(n, 'susi')).toBe(susia(n));
      expect(montako(n, 'kaksonen')).toBe(n >= 7 ? 2 : 0);
      expect(montako(n, 'narri')).toBe(n >= 8 ? 1 : 0);
      expect(montako(n, 'naapuri')).toBe(n >= 9 ? 1 : 0);
      expect(montako(n, 'mokkilainen')).toBeGreaterThan(0);
    }
    const g = alku(3, [3, 3, 4]);
    const [a, b] = kuka(g, 'kaksonen');
    expect(g.phase!.secrets![a]).toEqual({ rooli: 'kaksonen', kaverit: [b] });
    const [naapuri] = kuka(g, 'naapuri');
    const [tietaja] = kuka(g, 'tietaja');
    const vahtii = (kohde: string) => laita(g, (u) => (u === naapuri ? kohde : u === kohde ? a : u === a ? b : a)).phase!.secrets![naapuri].vahti;
    expect(vahtii(tietaja)).toEqual({ uid: tietaja, liikkui: true });
    expect(vahtii(a)).toEqual({ uid: a, liikkui: false });
  });
  it('narri voittaa vain, jos hänet äänestetään saunan taakse', () => {
    let g = laitaYo(alku(3, [3, 3, 2]));
    const [narri] = kuka(g, 'narri');
    g = laita(advance(g), (u) => (u === narri ? 'ohi' : narri));
    expect(nakyma(g)).toMatchObject({ kind: 'l-susi-tuomio', tuomittu: narri, rooli: 'narri' });
    const sudet = kuka(g, 'susi');
    for (let i = 0; i < 30 && g.phase!.view.kind !== 'l-susi-loppu'; i++) {
      const nyt = g;
      const kohde = tila(nyt).elossa.find((u: string) => sudet.includes(u));
      const muu = (u: string) => tila(nyt).elossa.find((x: string) => x !== u && !sudet.includes(x));
      g = g.phase!.input ? laita(g, (u) => (g.phase!.name === 'paiva' ? (u === kohde ? 'ohi' : kohde) : muu(u))) : advance(g);
    }
    expect(nakyma(g)).toMatchObject({ voitto: 'mokki', narriVoitti: true });
    expect(g.omat![narri]).toBe(200);
  });
  it('mökki voittaa löytäessään suden ja pisteet tulevat vasta tuomion jälkeen', () => {
    let g = laitaYo(alku());
    const [susi] = kuka(g, 'susi');
    g = laita(advance(g), (u) => (u === susi ? 'ohi' : susi));
    expect(nakyma(g)).toMatchObject({ kind: 'l-susi-tuomio', tuomittu: susi, rooli: 'susi' });
    expect(nakyma(g).pisteet).toEqual({});
    g = advance(g);
    expect(nakyma(g)).toMatchObject({ kind: 'l-susi-loppu', voitto: 'mokki' });
    for (const u of Object.keys(g.players)) expect(g.omat![u]).toBe(u === susi ? 0 : 250);
  });
  it('tonttu pelastaa ja sudet voittavat, kun mökki ei löydä niitä', () => {
    let g = laitaYo(alku());
    const [susi] = kuka(g, 'susi');
    const [tonttu] = kuka(g, 'tonttu');
    // päivä ilman tuomiota ja toinen yö
    const paivaOhi = (x: GameState) => advance(laita(x, () => 'ohi'));
    g = paivaOhi(advance(g));
    expect(g.phase!.view.kind).toBe('l-susi-yo');
    const kohde = kuka(g, 'mokkilainen')[0];
    const muu = (u: string) => tila(g).elossa.find((x: string) => x !== u && x !== susi)!;
    const suojattu = laita(g, (u) => (u === susi || u === tonttu ? kohde : muu(u)));
    expect(nakyma(suojattu)).toMatchObject({ uhri: null, pelastui: true });
    for (let i = 0; i < 10 && tila(g).voitto === null; i++) {
      const uhri = tila(g).elossa.find((u: string) => u !== susi)!;
      g = laita(g, (u) => (u === susi ? uhri : u === tonttu ? tonttu : muu(u) ?? susi));
      if (tila(g).voitto === null) {
        expect(expectedResponders(advance(g))).toHaveLength(6); // saunassa olevatkin veikkaavat
        g = paivaOhi(advance(g));
      }
    }
    expect(tila(g).voitto).toBe('sudet');
    g = advance(g);
    expect(g.phase!.view.kind).toBe('l-susi-loppu');
    expect(g.omat![susi]).toBe(300);
  });
  function laitaYo(g: GameState) {
    const susi = kuka(g, 'susi');
    return laita(g, (u) => tila(g).elossa.find((x: string) => x !== u && !susi.includes(x)));
  }
});

describe('Pommi saunassa', () => {
  const alku = (seed = 1, l?: number[]) => asti(peli([{ mode: 'pommi', count: 1 }], seed, l), 'l-pommi-purku');
  /** kaikkien oikeat vastaukset; järjestystehtävässä oikeassa järjestyksessä */
  const oikeat = (g: GameState, ms = 10_000): Record<string, { value: unknown; ms: number }> => {
    const s = tila(g);
    if (s.laji === 'laite') return Object.fromEntries(s.ryhmat.filter((r: any) => !r.ok).map((r: any) => [r.purkaja, { value: ratkaisu(r.moduuli, s.sivut), ms }]));
    return Object.fromEntries(Object.keys(s.palat).map((u) => [u, { value: s.oikeat[u][0], ms: s.laji === 'jarjestys' ? ms + 1 - s.jono.length + s.jono.indexOf(u) : ms }]));
  };
  const askel = (g: GameState) => advance(g, oikeat(g));
  /** ensimmäinen vaihe, jossa on tämä tehtävä */
  const etsi = (laji: string, l?: number[]) => {
    for (let seed = 1; seed < 80; seed++) {
      let g = alku(seed, l);
      for (; nakyma(g).kind === 'l-pommi-purku'; g = askel(g)) if (nakyma(g).laji === laji) return g;
    }
    throw new Error(`ei löytynyt: ${laji}`);
  };
  it('ei ala kahdestaan: silloin toinen vain lukisi ohjeen toiselle', () => {
    expect(loppuun(peli([{ mode: 'pommi', count: 1 }], 1, [1, 1, 0])).g.skipped).toEqual([0]);
    expect(loppuun(peli([{ mode: 'pommi', count: 1 }], 1, [1, 1, 1])).g.skipped).toEqual([]);
  });
  it('jokaisessa vaiheessa jokaisella on jotain tehtävää, eikä televisio paljasta mitään', () => {
    for (const l of [[1, 1, 1], [2, 1, 1], [2, 2, 2], [4, 3, 3]]) {
      let g = alku(2, l);
      const uids = Object.keys(g.players).sort();
      const vuorot = new Set<string>();
      for (let k = 0; k < POMMI_MODUULEJA; k++) {
        expect(Object.keys(g.phase!.secrets!).sort()).toEqual(uids);
        expect(julkinen(g)).not.toMatch(/moduuli"|sivut|"pala|oikeat|jono/);
        if (nakyma(g).laji === 'laite') {
          for (const r of nakyma(g).ryhmat) {
            const muut = r.jasenet.filter((u: string) => u !== r.purkaja).map((u: string) => g.phase!.secrets![u] as any);
            expect(Object.keys(g.phase!.secrets![r.purkaja])).toEqual(['moduuli']);
            // parin ohjeissa on kaikki neljä sivua, kukin kerran
            expect(muut.flatMap((x: any) => x.sivut.map((y: any) => y.laji)).sort()).toEqual(['johdot', 'kuvat', 'koodi', 'taulukko'].sort());
            vuorot.add(r.purkaja);
          }
        } else expect(expectedResponders(g).sort()).toEqual(uids);
        g = askel(g);
      }
      expect(nakyma(g)).toMatchObject({ kind: 'l-pommi-reveal', purettu: true });
      // kolmen laitevaiheen aikana jokainen on ollut purkajana
      expect([...vuorot].sort()).toEqual(uids);
    }
  });
  it('kaikki oikein: pommi on purettu yhdessä ja aika kuluu vaiheesta toiseen', () => {
    let g = alku();
    const aika = g.phase!.durationMs;
    for (let k = 0; k < POMMI_MODUULEJA; k++) {
      expect(nakyma(g).k).toBe(k);
      expect(Math.abs(g.phase!.durationMs - (aika - k * 10_000))).toBeLessThan(5);
      g = askel(g);
    }
    expect(nakyma(advance(g)).yhteiset).toEqual([{ mode: 'pommi', n: 1, max: 1 }]);
    expect(g.omat).toEqual({});
  });
  it('kolmesta virheestä tai ajan loppumisesta pamahtaa', () => {
    let g = alku();
    for (let k = 0; k < 3; k++) {
      expect(nakyma(g).virheet).toBe(k);
      // yksikin väärä riittää virheeseen
      const o = oikeat(g);
      const [u] = Object.keys(o);
      const s = tila(g);
      const vaara = { vivut: ['0', '1'], lamput: s.luvut.map(String), parit: Object.keys(g.players).filter((x) => x !== u) }[s.laji as 'vivut'];
      if (vaara) o[u].value = vaara.find((x: string) => !s.oikeat[u].includes(x));
      else if (s.laji === 'jarjestys') o[s.jono[0]].ms = 20_000;
      else o[u].ms = 1;
      g = advance(g, o);
    }
    expect(nakyma(g)).toMatchObject({ kind: 'l-pommi-reveal', purettu: false, k: 0 });
    expect(nakyma(advance(askel(alku())))).toMatchObject({ kind: 'l-pommi-reveal', purettu: false, k: 1 });
  });
  it('laitteet: valmis pari odottaa ja vain väärin mennyt yrittää uudelleen', () => {
    const g = etsi('laite', [2, 2, 2]);
    const o = oikeat(g);
    const [vaara, ...muut] = Object.keys(o);
    const laji = tila(g).ryhmat.find((r: any) => r.purkaja === vaara).moduuli.laji;
    o[vaara].value = (laji === 'koodi' ? ['000', '111'] : laji === 'taulukko' ? ['1', '2'] : ['0', '1']).find((x) => x !== o[vaara].value)!;
    const uusi = advance(g, o);
    expect(nakyma(uusi)).toMatchObject({ laji: 'laite', k: nakyma(g).k, virheet: 1 });
    expect(expectedResponders(uusi)).toEqual([vaara]);
    expect(nakyma(uusi).ryhmat.filter((r: any) => r.ok)).toHaveLength(muut.length);
    expect(nakyma(askel(uusi)).k).toBe(nakyma(g).k + 1);
  });
  it('yhteiset tehtävät: vihjeet riittävät ratkaisuun', () => {
    const jarj = etsi('jarjestys', [2, 2, 1]);
    const palat = Object.entries(tila(jarj).palat) as [string, any][];
    const kenella = (e: string) => palat.find(([, x]) => x.oma.e === e)![0];
    let nyt = palat.find(([, x]) => !x.ennen)![1].jalkeen.e;
    const jono = [kenella(nyt)];
    for (let k = 1; k < palat.length; k++) jono.push(kenella((nyt = palat.find(([, x]) => x.ennen?.e === nyt)![1].jalkeen.e)));
    expect(jono).toEqual(tila(jarj).jono);
    for (const [, x] of palat) expect([x.ennen?.e, x.jalkeen.e]).not.toContain(x.oma.e);
    const lamput = etsi('lamput', [3, 3, 4]);
    const n = Object.values(tila(lamput).palat).flatMap((x: any) => x.lamput).filter((x) => x === nakyma(lamput).vari).length;
    expect(Object.values(tila(lamput).oikeat)).toEqual(Array(10).fill([String(n)]));
    expect(nakyma(lamput).luvut).toContain(n);
    const parit = etsi('parit', [2, 2, 1]);
    for (const [u, x] of Object.entries(tila(parit).palat) as [string, any][]) {
      const samat = Object.keys(tila(parit).palat).filter((y) => y !== u && tila(parit).palat[y].oma.e === x.oma.e);
      expect([...tila(parit).oikeat[u]].sort()).toEqual(samat.sort());
      expect(samat.length).toBeGreaterThan(0);
    }
    const vivut = etsi('vivut');
    for (const [u, x] of Object.entries(tila(vivut).palat) as [string, any][]) {
      expect(x.uid).not.toBe(u);
      expect(tila(vivut).oikeat[x.uid]).toEqual([String(x.vari)]);
    }
    const yhdessa = etsi('yhdessa');
    const o = oikeat(yhdessa);
    o[Object.keys(o)[0]].ms -= YHTA_AIKAA_MS;
    expect(nakyma(advance(yhdessa, o)).viime).toBe('oikein');
    o[Object.keys(o)[0]].ms -= 1;
    expect(nakyma(advance(yhdessa, o)).viime).toBe('vaarin');
  });
  it('lapsi saa parikseen aikuisen, kun aikuisia riittää', () => {
    for (let seed = 1; seed < 20; seed++)
      for (const r of tila(alku(seed, [3, 2, 2])).ryhmat) expect(r.jasenet.some((u: string) => leirinOf(u) !== 'lapset')).toBe(true);
  });
  it('kaikki vastaukset kelpaavat ja oikeat vievät aina loppuun asti', () => {
    fc.assert(fc.property(fc.integer(), (seed) => {
      let g = alku(seed);
      for (let k = 0; k < POMMI_MODUULEJA; k++) {
        for (const [u, x] of Object.entries(oikeat(g))) expect(validateInput(g, u, x.value).ok).toBe(true);
        g = askel(g);
      }
      expect(nakyma(g).purettu).toBe(true);
    }), { numRuns: 60 });
  });
});

describe('illan muistot', () => {
  const pelaajia = Object.fromEntries(['a', 'b', 'c', 'd'].map((uid) => [uid, { uid } as any]));
  it('paras saa muiston, tasoissa olevia on enintään kaksi ja muistoja riittää eri pelaajille', () => {
    const stats = { roundStartScores: {} };
    const ctx = { stats };
    teko(ctx, 'vitsiniekka', 'a', 2, 'Norsu saunassa');
    teko(ctx, 'vitsiniekka', 'a', 4, 'Kiuas karkasi');
    teko(ctx, 'vitsiniekka', 'b', 3, 'Lokki');
    teko(ctx, 'haukansilma', 'a', 5);
    teko(ctx, 'tietopankki', 'c', 4);
    for (const u of ['a', 'b', 'c']) teko(ctx, 'saunavaisto', u, 3);
    teko(ctx, 'karttamestari', 'd');
    expect(muistot(stats, pelaajia)).toEqual([
      { id: 'vitsiniekka', uids: ['a'], n: 6, teksti: 'Kiuas karkasi' },
      { id: 'tietopankki', uids: ['c'], n: 4 },
      { id: 'haukansilma', uids: ['a'], n: 5 },
    ]);
  });
  it('jokainen peli pääsee loppuun ja muistot kuuluvat pelaajille', () => {
    for (const mode of LEIRIPELIT) {
      const { g } = loppuun(peli([{ mode, count: 3 }], 5));
      const m = (nakyma(g).muistot ?? []) as { uids: string[]; n: number }[];
      expect(m.length, mode).toBeLessThanOrEqual(4);
      for (const x of m) for (const u of x.uids) expect(g.players[u], mode).toBeTruthy();
    }
  });
});

describe('Ajatustenlukija', () => {
  it('sama sana päättää parin pelin ja kumpikin saa pisteet', () => {
    let g = asti(peli([{ mode: 'aalto', count: 1 }]), 'l-aalto-sana');
    // yhden kirjaimen ero olisi kirjoitusvirhe, joten sanojen pitää erota selvästi
    const eri = (u: string, a: string) => `${a.repeat(4)} ${u.endsWith('0') ? 'kivi' : 'pilvilinna'} ${u.slice(0, 3)}`;
    const parit = nakyma(g).parit.map((r: any) => r.uids) as string[][];
    expect(parit.map((x) => x.length)).toEqual([2, 2, 2]);
    const [eka, toka, kolmas] = parit;
    g = laita(g, (u) => (eka.includes(u) ? 'Karhu' : eri(u, 'x')));
    expect(expectedResponders(g)).toHaveLength(4);
    expect(validateInput(g, toka[0], eri(toka[1], 'X'))).toEqual({ ok: false, reason: 'used' });
    g = laita(g, (u) => (toka.includes(u) ? 'Jäätelö' : eri(u, 'y')));
    for (let i = 0; i < 5; i++) g = laita(g, (u) => eri(u, 'abcde'[i]));
    expect(g.phase!.view.kind).toBe('l-aalto-reveal');
    expect(g.omat).toEqual(Object.fromEntries([...eka.map((u) => [u, 150]), ...toka.map((u) => [u, 120]), ...kolmas.map((u) => [u, 0])]));
  });
  it('parissa on aina kaksi ja parittomalla määrällä yksi on vuorollaan tauolla', () => {
    for (const l of [[1, 1, 1], [3, 1, 2], [2, 1, 1], [5, 1, 4], [1, 0, 1], [3, 1, 1], [4, 2, 1]]) {
      const n = l.reduce((a, b) => a + b);
      for (let seed = 1; seed <= 5; seed++) {
        const { g, nahty } = loppuun(peli([{ mode: 'aalto', count: n }], seed, l));
        const alut = nahty.filter((x) => x.phase!.view.kind === 'l-aalto-sana' && nakyma(x).yritys === 1);
        expect(alut).toHaveLength(n);
        for (const x of alut) {
          for (const r of nakyma(x).parit) expect(new Set(r.uids).size).toBe(2);
          const kaikki = [...nakyma(x).parit.flatMap((r: any) => r.uids), ...(nakyma(x).tauolla ? [nakyma(x).tauolla] : [])];
          expect(kaikki.sort()).toEqual(Object.keys(g.players).sort());
          expect(Boolean(nakyma(x).tauolla)).toBe(n % 2 === 1);
          expect(expectedResponders(x)).not.toContain(nakyma(x).tauolla);
        }
        // kun kierroksia on yhtä monta kuin pelaajia, jokainen on tauolla täsmälleen kerran
        if (n % 2) expect(new Set(alut.map((x) => nakyma(x).tauolla)).size).toBe(n);
      }
    }
  });
});

describe('Kierroksilla', () => {
  it('samat sanat pelataan kolmesti ja kesken oleva vuoro ei päätä vaihetta', () => {
    let g = asti(peli([{ mode: 'kolme', count: 6 }]), 'l-kolme-selita');
    const { uid } = tila(g);
    expect(g.phase!.durationMs).toBe(uid.startsWith('lapset') ? KOLME_MS.kids : KOLME_MS.adults);
    expect(Object.keys(g.phase!.secrets!)).toEqual([uid]);
    expect(isPhaseComplete(g, { [uid]: '0ab' })).toBe(false);
    expect(isPhaseComplete(g, { [uid]: '1ab' })).toBe(true);
    for (const x of ['0aa', '1g', '2a', 'ab', 5]) expect(validateInput(g, uid, x).ok).toBe(false);
    // aika loppui kesken: siihen mennessä arvatut lasketaan
    g = advance(g, { [uid]: { value: '0ab', ms: 1 } });
    expect(tila(g).saalis).toEqual([2, 0, 0]);
    expect(nakyma(g).loydetyt).toEqual(tila(g).viime.sanat);
    expect(nakyma(g)).toMatchObject({ kind: 'l-kolme-vuoro', jaljella: 4, osa: 0 });
    const osat: Record<number, string[]> = { 0: [], 1: [], 2: [] };
    osat[0].push(...tila(g).viime.sanat);
    for (let i = 0; i < 40 && g.phase!.view.kind !== 'l-kolme-reveal'; i++) {
      const osa = nakyma(g).osa;
      const selita = g.phase!.name === 'selita';
      g = laita(g, () => (selita ? '1ab'.slice(0, 1 + Math.min(2, tila(g).kasi.length)) : true));
      if (selita) osat[osa].push(...tila(g).viime.sanat);
    }
    const sanat = tila(g).sanat.map((x: any) => x.text).sort();
    for (const o of [0, 1, 2]) expect(osat[o].sort()).toEqual(sanat);
    expect(nakyma(advance(g)).yhteiset).toEqual([{ mode: 'kolme', n: 18, max: 18 }]);
  });
  it('pakka tyhjenee kesken vuoron: sama selittäjä jatkaa jäljellä olevalla ajalla', () => {
    const g = asti(peli([{ mode: 'kolme', count: 3 }]), 'l-kolme-selita');
    const { uid } = tila(g);
    const taysi = g.phase!.durationMs;
    const valmis = (ms: number) => advance(g, { [uid]: { value: '1abc', ms } });
    const h = valmis(taysi - 32_000);
    expect(nakyma(h)).toMatchObject({ kind: 'l-kolme-vuoro', osa: 1, uid, jatko: 30_000 });
    const j = laita(h, () => true);
    expect(j.phase!.durationMs).toBe(30_000);
    // jatkovuoron jälkeen on seuraavan vuoro täydellä ajalla
    const k = advance(j, { [uid]: { value: '0a', ms: 30_000 } });
    expect(nakyma(k)).toMatchObject({ kind: 'l-kolme-vuoro', osa: 1, jaljella: 2, jatko: null });
    expect(nakyma(k).uid).not.toBe(uid);
    expect([KOLME_MS.kids, KOLME_MS.adults]).toContain(laita(k, () => true).phase!.durationMs);
    // muutamaa sekuntia ei kannata jatkaa
    expect(nakyma(valmis(taysi - 9_000))).toMatchObject({ osa: 1, jatko: null });
    expect(nakyma(valmis(taysi - 9_000)).uid).not.toBe(uid);
  });
  it('televisio näkee arvatut kesken vuoron ja lopussa on useimmin jumiin jäänyt sana', () => {
    let g = asti(peli([{ mode: 'kolme', count: 3 }]), 'l-kolme-selita');
    const kasi = () => tila(g).kasi.map((i: number) => tila(g).sanat[i].text) as string[];
    expect(kolmeArvatut(g.modeState, undefined)).toEqual([]);
    expect(kolmeArvatut(g.modeState, '0b-ac')).toEqual([kasi()[1]]);
    expect(validateInput(g, tila(g).uid, '0b-ac').ok).toBe(true);
    for (const x of ['0a-a', '0a-d', '0a-b-c']) expect(validateInput(g, tila(g).uid, x).ok).toBe(false);
    const vaikein = kasi()[0];
    g = advance(g, { [tila(g).uid]: { value: '1bc-a', ms: 1 } });
    for (let i = 0; i < 20 && g.phase!.view.kind !== 'l-kolme-reveal'; i++) g = laita(g, () => (g.phase!.name === 'selita' ? `1${'abc'.slice(0, tila(g).kasi.length)}` : true));
    expect(nakyma(g).vaikein).toMatchObject({ text: vaikein, n: 1 });
  });
});

describe('Salainen sääntö', () => {
  const alku = (seed = 1) => asti(peli([{ mode: 'saanto', count: 1 }], seed), 'l-saanto-read');
  it('kaikki muut näkevät saman säännön, eikä se vuoda televisioon tai arvaajalle ennen loppua', () => {
    let g = alku();
    const { arvaaja, saanto } = tila(g);
    for (const kind of ['read', 'ask', 'arvaus', 'guess']) {
      expect(nakyma(g).kind).toBe(`l-saanto-${kind}`);
      expect(Object.keys(g.phase!.secrets!).sort()).toEqual(Object.keys(g.players).filter((u) => u !== arvaaja).sort());
      for (const x of Object.values(g.phase!.secrets!)) expect(x).toEqual({ text: saanto.text, pic: saanto.pic, esim: saanto.esim });
      if (kind !== 'guess') expect(julkinen(g)).not.toContain(saanto.text);
      else expect(nakyma(g)).not.toHaveProperty('text');
      expect(expectedResponders(g).includes(arvaaja)).toBe(kind !== 'read');
      // vaihtoehdot tulevat näkyviin vain, kun arvaaja pyytää ne
      g = kind === 'arvaus' ? advance(g, { [arvaaja]: { value: 'vaihtoehdot', ms: 0 } }) : laita(g, () => (kind === 'guess' ? tila(g).correct : true));
    }
    expect(nakyma(g)).toMatchObject({ kind: 'l-saanto-reveal', text: saanto.text, oikein: true, apu: true, yhteensa: 1 });
    expect(nakyma(advance(g))).toMatchObject({ kind: 'podium', yhteiset: [{ mode: 'saanto', n: 1, max: 1 }] });
  });

  it('arvaus sanotaan ääneen ja vastaajien enemmistö merkitsee, osuiko se', () => {
    const g = asti(alku(), 'l-saanto-arvaus');
    const { arvaaja } = tila(g);
    const muut = Object.keys(g.players).filter((u) => u !== arvaaja);
    expect(nakyma(g)).not.toHaveProperty('options');
    expect(validateInput(g, arvaaja, 'oikein').ok).toBe(false);
    expect(validateInput(g, muut[0], 'vaihtoehdot').ok).toBe(false);
    const aanet = (n: number, x: string) => Object.fromEntries(muut.slice(0, n).map((u) => [u, x]));
    expect(muut).toHaveLength(5);
    expect(isPhaseComplete(g, aanet(2, 'oikein'))).toBe(false);
    expect(isPhaseComplete(g, aanet(3, 'oikein'))).toBe(true);
    expect(isPhaseComplete(g, { ...aanet(4, 'vaarin'), [muut[0]]: 'oikein', [muut[1]]: 'oikein' })).toBe(false);
    const syotteet = (x: Record<string, string>) => Object.fromEntries(Object.entries(x).map(([u, value]) => [u, { value, ms: 0 }]));
    expect(nakyma(advance(g, syotteet(aanet(3, 'oikein'))))).toMatchObject({ kind: 'l-saanto-reveal', oikein: true, apu: false, yhteensa: 1 });
    // väärästä palataan kysymään ja kolmas väärä päättää kierroksen
    let h = g;
    for (const n of [1, 2]) {
      h = advance(h, syotteet(aanet(3, 'vaarin')));
      expect(nakyma(h)).toMatchObject({ kind: 'l-saanto-ask', vaarin: n });
      expect(tila(h).saanto.id).toBe(tila(g).saanto.id);
      h = asti(h, 'l-saanto-arvaus');
    }
    expect(nakyma(advance(h, syotteet(aanet(3, 'vaarin'))))).toMatchObject({ kind: 'l-saanto-reveal', oikein: false, yhteensa: 0 });
    // arvaaja voi palata kysymään ilman, että arvaus kuluu
    expect(isPhaseComplete(g, { [arvaaja]: 'lisaa' })).toBe(true);
    expect(nakyma(advance(g, syotteet({ [arvaaja]: 'lisaa' })))).toMatchObject({ kind: 'l-saanto-ask', vaarin: 0 });
  });

  it('väärä ja puuttuva arvaus eivät tuo osumaa', () => {
    const v = asti(alku(), 'l-saanto-arvaus');
    const g = advance(v, { [tila(v).arvaaja]: { value: 'vaihtoehdot', ms: 0 } });
    expect(nakyma(laita(g, () => (tila(g).correct + 1) % nakyma(g).options.length))).toMatchObject({ oikein: false, yhteensa: 0 });
    expect(nakyma(advance(g))).toMatchObject({ oikein: false, arvaus: '' });
    expect(validateInput(g, tila(g).arvaaja, 99).ok).toBe(false);
    // arvaaja voi samalla kertoa, kenen vastaus paljasti säännön
    const { arvaaja, correct } = tila(g);
    const [vastaaja] = Object.keys(g.players).filter((u) => u !== arvaaja);
    expect(nakyma(laita(g, () => ({ n: correct, uid: vastaaja })))).toMatchObject({ oikein: true, paljasti: vastaaja });
    expect(nakyma(laita(g, () => ({ n: (correct + 1) % 4, uid: vastaaja })))).toMatchObject({ oikein: false, paljasti: null });
    for (const x of [{ n: 99, uid: vastaaja }, { n: 0, uid: arvaaja }, { n: 0, uid: 'x' }, { n: 0 }]) expect(validateInput(g, arvaaja, x).ok).toBe(false);
  });

  it('lapsi saa helpon säännön ja neljä vaihtoehtoa, aikuinen kahdeksan, joista osa on samaa lajia', () => {
    const nahty = new Set<string>();
    for (let seed = 1; seed < 25; seed++) {
      const g = alku(seed);
      const { arvaaja, options, correct, saanto } = tila(g);
      const lapsi = leirinOf(arvaaja) === 'lapset';
      nahty.add(arvaaja);
      expect(options).toHaveLength(lapsi ? SAANTO_LAPSELLE : SAANTO_VAIHTOEHTOJA);
      expect(new Set(options.map((x: any) => x.text)).size).toBe(options.length);
      expect(options[correct].text).toBe(saanto.text);
      expect(new Set(options.map((x: any) => x.pic)).size).toBe(options.length);
      const laji = (t: string) => pack.leiri!.saannot.find((x) => x.text === t)!;
      if (lapsi) expect(options.every((x: any) => laji(x.text).helppo)).toBe(true);
      else expect(options.filter((x: any) => laji(x.text).laji === saanto.laji)).toHaveLength(4);
    }
    // aloittava arvaaja arvotaan
    expect(nahty.size).toBeGreaterThan(3);
  });

  it('arvaaja vaihtuu joka kierroksella, eikä sääntö toistu', () => {
    const { nahty } = loppuun(peli([{ mode: 'saanto', count: 6 }], 4));
    const luvut = nahty.filter((x) => x.phase!.view.kind === 'l-saanto-read');
    expect(new Set(luvut.map((x) => tila(x).arvaaja)).size).toBe(6);
    expect(new Set(luvut.map((x) => tila(x).saanto.id)).size).toBe(6);
  });
});

it('uudet pelit: leirien pisteet eivät muutu ja yksikin leiri riittää (paitsi Peiteoperaatiossa)', () => {
  for (const mode of LEIRIPELIT.filter(onLeiriton)) {
    const { g } = loppuun(peli([{ mode, count: 1 }]));
    expect(g.teamScores, mode).toEqual({ lapset: 0, miehet: 0, naiset: 0 });
    expect(JSON.stringify(g.phase!.view), mode).not.toContain('teams');
    expect('yhteiset' in nakyma(g), mode).toBe(onYhteispeli(mode));
    expect('henkilot' in nakyma(g), mode).toBe(!onYhteispeli(mode));
    expect(loppuun(peli([{ mode, count: 1 }], 1, [6])).g.skipped, mode).toEqual(tarvitseeLeirit(mode) ? [0] : []);
  }
});

it('yhden hengen leirit: uudet pelit toimivat kahdella ja kolmella laitteella', () => {
  for (const l of [[1, 1, 0], [1, 1, 1], [3, 0, 1]]) {
    for (const mode of ['vakooja', 'porukka', 'potypuhe', 'puhelin', 'peitesanat', 'koodikuvat', 'koodipari', 'samavihje', 'pommi', 'aalto', 'kolme', 'saanto'] as const) {
      for (let seed = 1; seed < 5; seed++) expect(loppuun(createGame({ seed, plan: [{ mode, count: 2 }], pack, players: pelaajat(l) })).g.stage, `${mode} ${l}`).toBe('podium');
    }
  }
});
