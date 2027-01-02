import { teko } from '../../muistot.ts';
import type { GameMode, Rng, RoundContext, Uid } from '../../types.ts';
import { arvo, bottiavain, hyvaksy, hylkaa, kierto, osallistujat, vaihe } from './yhteiset.ts';

/**
 * Apinoi! Esittäjä valitsee puhelimestaan yhden kolmesta kuvasta ja esittää sen ilman sanoja. Muut katsovat ja painavat
 * puhelimestaan kuvaa, jota he luulevat oikeaksi. Kaikki ovat samalla puolella eikä kiirettä ole: kierros onnistuu, kun
 * vähintään puolet arvaajista osuu oikeaan.
 */
type Ryhma = 'elain' | 'tekeminen' | 'soitin' | 'kulku' | 'hahmo';
export interface Apinoitava { id: string; n: string; pic: string; r: Ryhma; /** kuvan oma väri */ vari: string }
const V = { ruskea: '#7a4a22', harmaa: '#4d5a66', vihrea: '#2f7d3b', sininen: '#1f66a3', punainen: '#b8352b', oranssi: '#c05a12', pinkki: '#b83f6e', musta: '#2b2b30', turkoosi: '#14747a', kulta: '#96690a' };
const rivi = (r: Ryhma) => ([n, pic, vari]: readonly [string, string, keyof typeof V]): Apinoitava => ({ id: pic, n, pic, r, vari: V[vari] });
export const APINOITAVAT: readonly Apinoitava[] = [
  ...([
    ['Kissa', 'cat', 'oranssi'], ['Koira', 'sitting-dog', 'ruskea'], ['Sammakko', 'frog', 'vihrea'], ['Käärme', 'snake', 'vihrea'], ['Norsu', 'elephant', 'harmaa'],
    ['Apina', 'monkey', 'ruskea'], ['Pöllö', 'owl', 'ruskea'], ['Pingviini', 'penguin', 'musta'], ['Kenguru', 'kangaroo', 'oranssi'], ['Rapu', 'crab', 'punainen'],
    ['Leijona', 'lion', 'kulta'], ['Kukko', 'rooster', 'punainen'], ['Ankka', 'duck', 'kulta'], ['Kala', 'double-fish', 'sininen'], ['Hevonen', 'horse-head', 'ruskea'],
    ['Pupu', 'rabbit', 'harmaa'], ['Karhu', 'bear-face', 'ruskea'], ['Possu', 'pig', 'pinkki'], ['Lehmä', 'cow', 'musta'], ['Hiiri', 'mouse', 'harmaa'],
    ['Flamingo', 'flamingo', 'pinkki'], ['Dinosaurus', 'dinosaur-rex', 'vihrea'], ['Mehiläinen', 'bee', 'kulta'], ['Kilpikonna', 'turtle', 'vihrea'],
    ['Hämähäkki', 'spider-alt', 'musta'], ['Orava', 'squirrel', 'oranssi'],
  ] as const).map(rivi('elain')),
  ...([
    ['Hiihtäminen', 'skier', 'sininen'], ['Jalkapallo', 'soccer-kick', 'vihrea'], ['Pyöräily', 'cycling', 'punainen'], ['Hyppynaru', 'jumping-rope', 'pinkki'],
    ['Nukkuminen', 'night-sleep', 'sininen'], ['Hampaiden pesu', 'toothbrush', 'turkoosi'], ['Maalaaminen', 'paint-brush', 'oranssi'], ['Suihku', 'shower', 'sininen'],
    ['Lakaiseminen', 'broom', 'ruskea'], ['Jäätelön syöminen', 'ice-cream-cone', 'pinkki'], ['Valokuvaaminen', 'photo-camera', 'musta'], ['Koripallo', 'basketball-ball', 'oranssi'],
    ['Luisteleminen', 'ice-skate', 'turkoosi'], ['Imuroiminen', 'vacuum-cleaner', 'punainen'], ['Melominen', 'canoe', 'vihrea'], ['Painonnosto', 'weight-lifting-up', 'musta'],
    ['Nyrkkeily', 'boxing-glove', 'punainen'], ['Uimahyppy', 'pool-dive', 'sininen'], ['Lukeminen', 'read', 'turkoosi'], ['Puhelimessa puhuminen', 'rotary-phone', 'punainen'],
  ] as const).map(rivi('tekeminen')),
  ...([
    ['Kitara', 'guitar', 'oranssi'], ['Rummut', 'drum-kit', 'punainen'], ['Piano', 'grand-piano', 'musta'], ['Viulu', 'violin', 'ruskea'], ['Trumpetti', 'trumpet', 'kulta'],
  ] as const).map(rivi('soitin')),
  ...([
    ['Lentokone', 'airplane', 'sininen'], ['Juna', 'steam-locomotive', 'musta'], ['Helikopteri', 'helicopter', 'vihrea'], ['Auto', 'race-car', 'punainen'], ['Raketti', 'rocket', 'oranssi'],
  ] as const).map(rivi('kulku')),
  ...([
    ['Robotti', 'vintage-robot', 'harmaa'], ['Kummitus', 'ghost', 'turkoosi'], ['Lumiukko', 'snowman', 'sininen'], ['Noita', 'witch-flight', 'vihrea'], ['Vauva', 'baby-face', 'pinkki'],
    ['Kuningas', 'king', 'kulta'], ['Merirosvo', 'pirate-captain', 'punainen'], ['Ritari', 'mounted-knight', 'harmaa'],
  ] as const).map(rivi('hahmo')),
];
export const apinoitava = (id: string): Apinoitava => APINOITAVAT.find((x) => x.id === id)!;
/** Esittäjän vaihtoehdot ja arvaajien kuvat. */
export const APINOI_VALITTAVIA = 3;
export const APINOI_KUVIA = 6;
/** Näin moni väärä kuva on samaa lajia kuin oikea. */
const SAMAA_LAJIA = 2;
/** Montako esitystä pelissä on: jokainen esittää yhtä monta kertaa. */
export const esityksia = (pelaajia: number): number => pelaajia * (pelaajia <= 2 ? 3 : pelaajia <= 4 ? 2 : 1);

export const apinoiLause = (x: Apinoitava): string => `Se oli ${x.n.charAt(0).toLocaleLowerCase('fi')}${x.n.slice(1)}!`;
export const APINOI_SANOO = {
  valitse: 'Esittäjä, valitse puhelimesta kuva. Älä näytä sitä muille!',
  seuraava: 'Seuraava esittäjä, valitse kuva!',
  esita: 'Esitä kuva ilman sanoja. Muut etsivät puhelimesta saman kuvan!',
  katsokaa: 'Mikähän tämä on? Katsokaa tarkasti!',
} as const;

/** Oikea kuva ja harhat: osa samaa lajia, jotta pitää oikeasti katsoa. */
export function apinoiKuvat(rng: Rng, oikea: string): string[] {
  const muut = rng.shuffle(APINOITAVAT.filter((x) => x.id !== oikea));
  const r = apinoitava(oikea).r;
  const samat = muut.filter((x) => x.r === r).slice(0, SAMAA_LAJIA);
  const loput = muut.filter((x) => x.r !== r).slice(0, APINOI_KUVIA - 1 - samat.length);
  return rng.shuffle([oikea, ...[...samat, ...loput].map((x) => x.id)]);
}

interface ApinoiState {
  n: number;
  i: number;
  stage: 'start' | 'valinta' | 'esitys' | 'tulos';
  uid: Uid;
  tarjolla: string[];
  oikea: string;
  kuvat: string[];
  valinnat: Record<Uid, string>;
  /** jo tarjotut ja esitetyt */
  kaytetyt: string[];
  pelattu: number;
  onnistui: number;
}
const arvaajat = (s: ApinoiState, ctx: RoundContext) => osallistujat(ctx).filter((u) => u !== s.uid);

export const apinoi: GameMode<ApinoiState> = {
  id: 'apinoi',
  minPlayers: 2,
  init: () => ({ n: 0, i: -1, stage: 'start', uid: '', tarjolla: [], oikea: '', kuvat: [], valinnat: {}, kaytetyt: [], pelattu: 0, onnistui: 0 }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, uid: s.uid });
    if (s.stage === 'valinta' && ctx.players[s.uid]) {
      s.stage = 'esitys';
      s.kuvat = apinoiKuvat(ctx.rng, s.oikea);
      return vaihe('esitys', { kind: 'l-apinoi-esitys', ...base(), kuvat: s.kuvat, say: s.i ? APINOI_SANOO.katsokaa : APINOI_SANOO.esita }, { input: 'choice', audience: arvaajat(s, ctx), secrets: { [s.uid]: { oikea: s.oikea } } });
    }
    if (s.stage === 'esitys') {
      s.stage = 'tulos';
      const osui = Object.keys(s.valinnat).filter((u) => s.valinnat[u] === s.oikea);
      return vaihe('tulos', { kind: 'l-apinoi-tulos', ...base(), kuvat: s.kuvat, oikea: s.oikea, valinnat: s.valinnat, osui, onnistui: onnistuiko(s), say: apinoiLause(apinoitava(s.oikea)) });
    }
    if (s.stage === 'start') s.n = esityksia(Math.max(2, osallistujat(ctx).filter((u) => ctx.players[u].connected).length));
    if (++s.i >= s.n || osallistujat(ctx).length < 2) return 'round-end';
    s.stage = 'valinta';
    s.uid = kierto(ctx, s.i) ?? osallistujat(ctx)[s.i % osallistujat(ctx).length];
    s.valinnat = {};
    // kolme keskenään erilaista: jokaiselle löytyy jotain, minkä uskaltaa esittää
    let vapaat = APINOITAVAT.filter((x) => !s.kaytetyt.includes(x.id));
    if (vapaat.length < APINOI_KUVIA) { s.kaytetyt = []; vapaat = [...APINOITAVAT]; }
    const jono = ctx.rng.shuffle(vapaat);
    const elain = jono.find((x) => x.r === 'elain') ?? jono[0];
    const tekeminen = jono.find((x) => x.r === 'tekeminen' && x !== elain) ?? jono.find((x) => x !== elain)!;
    const muu = jono.find((x) => x.r !== 'elain' && x.r !== 'tekeminen') ?? jono.find((x) => x !== elain && x !== tekeminen)!;
    s.tarjolla = ctx.rng.shuffle([elain, tekeminen, muu].map((x) => x.id));
    s.kaytetyt.push(...s.tarjolla);
    s.oikea = s.tarjolla[0];
    return vaihe('valinta', { kind: 'l-apinoi-valinta', ...base(), say: s.i ? APINOI_SANOO.seuraava : APINOI_SANOO.valitse }, { input: 'choice', audience: [s.uid], secrets: { [s.uid]: { kuvat: s.tarjolla } } });
  },
  validateInput(s, phase, raw) {
    if (phase.input !== 'choice') return hylkaa('no-input');
    return typeof raw === 'string' && (phase.name === 'valinta' ? s.tarjolla : s.kuvat).includes(raw) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'valinta') {
      // ohitetun valinnan tekee peli
      const v = arvo(inputs, s.uid);
      s.oikea = typeof v === 'string' ? v : s.tarjolla[0];
    }
    if (phase.name === 'esitys') {
      s.valinnat = Object.fromEntries(arvaajat(s, ctx).filter((u) => inputs[u]).map((u) => [u, arvo(inputs, u) as string]));
      // ohitettua esitystä ei lasketa epäonnistumiseksi
      if (!Object.keys(s.valinnat).length) return { deltas: {} };
      s.pelattu++;
      if (onnistuiko(s)) s.onnistui++;
      teko(ctx, 'nayttelija', s.uid, Object.values(s.valinnat).filter((x) => x === s.oikea).length);
    }
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: s.onnistui, max: Math.max(1, s.pelattu) }),
  answerKey: bottiavain((s, p, _u, ctx) => (p.name === 'valinta' ? ctx.rng.pick(s.tarjolla) : ctx.rng.next() < 0.7 ? s.oikea : ctx.rng.pick(s.kuvat))),
};
function onnistuiko(s: ApinoiState): boolean {
  const v = Object.values(s.valinnat);
  return v.length > 0 && v.filter((x) => x === s.oikea).length * 2 >= v.length;
}
