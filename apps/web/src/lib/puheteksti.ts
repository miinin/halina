/**
 * Teksti siihen muotoon, jossa se sanotaan ääneen. Ruudulla näkyvät aina alkuperäiset numerot ja lyhenteet;
 * puheäänet arvaavat niiden taivutuksen väärin ("100 metrin" → "sata metrin", lauseen lopun "50." → "viideskymmenes").
 */
type Sija = 'nom' | 'gen' | 'part' | 'ine' | 'ela' | 'ill' | 'ade' | 'abl' | 'all' | 'ess' | 'tra';

/** nominatiivi, genetiivi, partitiivi, illatiivi, essiivi ja vartalo, johon muut päätteet liitetään */
type Muodot = readonly [string, string, string, string, string, string];
const YKKOSET: readonly Muodot[] = [
  ['nolla', 'nollan', 'nollaa', 'nollaan', 'nollana', 'nolla'],
  ['yksi', 'yhden', 'yhtä', 'yhteen', 'yhtenä', 'yhde'],
  ['kaksi', 'kahden', 'kahta', 'kahteen', 'kahtena', 'kahde'],
  ['kolme', 'kolmen', 'kolmea', 'kolmeen', 'kolmena', 'kolme'],
  ['neljä', 'neljän', 'neljää', 'neljään', 'neljänä', 'neljä'],
  ['viisi', 'viiden', 'viittä', 'viiteen', 'viitenä', 'viide'],
  ['kuusi', 'kuuden', 'kuutta', 'kuuteen', 'kuutena', 'kuude'],
  ['seitsemän', 'seitsemän', 'seitsemää', 'seitsemään', 'seitsemänä', 'seitsemä'],
  ['kahdeksan', 'kahdeksan', 'kahdeksaa', 'kahdeksaan', 'kahdeksana', 'kahdeksa'],
  ['yhdeksän', 'yhdeksän', 'yhdeksää', 'yhdeksään', 'yhdeksänä', 'yhdeksä'],
];
const KYMMENEN: Muodot = ['kymmenen', 'kymmenen', 'kymmentä', 'kymmeneen', 'kymmenenä', 'kymmene'];
const SATA: Muodot = ['sata', 'sadan', 'sataa', 'sataan', 'satana', 'sada'];
const TUHAT: Muodot = ['tuhat', 'tuhannen', 'tuhatta', 'tuhanteen', 'tuhantena', 'tuhanne'];
const MILJOONA: Muodot = ['miljoona', 'miljoonan', 'miljoonaa', 'miljoonaan', 'miljoonana', 'miljoona'];

const PAATE = { ine: 'ssa', ela: 'sta', ade: 'lla', abl: 'lta', all: 'lle', tra: 'ksi' } as const;
/** Pääte vartalon mukaan: kahde + lla, mutta neljä + llä */
const liita = (vartalo: string, sija: keyof typeof PAATE) => vartalo + (/[aou]/.test(vartalo) || vartalo === 'kolme' ? PAATE[sija] : PAATE[sija].replace('a', 'ä'));
const muoto = (m: Muodot, sija: Sija): string => {
  const i = { nom: 0, gen: 1, part: 2, ill: 3, ess: 4 }[sija as 'nom'];
  return i === undefined ? liita(m[5], sija as 'ine') : m[i];
};
/** Kerrottu yksikkö: kaksisataa ja kahdensadan, mutta pelkkä sata ilman kertojaa */
const kerrottu = (n: number, m: Muodot, sija: Sija, vali = '') => (n === 1 ? muoto(m, sija) : `${lukuna(n, sija)}${vali}${sija === 'nom' ? m[2] : muoto(m, sija)}`);

/** Luku sanoina halutussa sijassa. Isot luvut jaetaan sanoiksi, koska äänet sotkeutuvat pitkiin yhdyssanoihin. */
export function lukuna(n: number, sija: Sija = 'nom'): string {
  if (n < 10) return muoto(YKKOSET[n], sija);
  if (n === 10) return muoto(KYMMENEN, sija);
  if (n < 20) return `${muoto(YKKOSET[n - 10], sija)}toista`;
  const osat: string[] = [];
  const milj = Math.floor(n / 1_000_000);
  if (milj) osat.push(kerrottu(milj, MILJOONA, sija, ' '));
  const tuh = Math.floor((n % 1_000_000) / 1000);
  if (tuh) osat.push(kerrottu(tuh, TUHAT, sija, tuh > 20 ? ' ' : ''));
  const sad = Math.floor((n % 1000) / 100);
  if (sad) osat.push(kerrottu(sad, SATA, sija));
  const loput = n % 100;
  if (loput >= 20) osat.push(kerrottu(Math.floor(loput / 10), KYMMENEN, sija) + (loput % 10 ? muoto(YKKOSET[loput % 10], sija) : ''));
  else if (loput) osat.push(lukuna(loput, sija));
  return osat.join(' ');
}

const JARJESTYS = ['', 'yhde', 'kahde', 'kolma', 'neljä', 'viide', 'kuude', 'seitsemä', 'kahdeksa', 'yhdeksä'];
const jarj = (vartalo: string, sija: Sija) => {
  if (sija === 'nom') return `${vartalo}s`;
  if (sija === 'gen') return `${vartalo}nnen`;
  if (sija === 'part') return `${vartalo}tt${/[aou]/.test(vartalo) ? 'a' : 'ä'}`;
  if (sija === 'ill') return `${vartalo}nteen`;
  if (sija === 'ess') return `${vartalo}nten${/[aou]/.test(vartalo) ? 'a' : 'ä'}`;
  return `${vartalo}nne${liita(vartalo, sija).slice(vartalo.length)}`;
};
/** Järjestysluku 1–99: kolmastoista, kahdennestakymmenennestäviidennestä */
export function jarjestysluku(n: number, sija: Sija = 'nom'): string {
  if (n === 1 || n === 2) {
    const [nom, v, part] = n === 1 ? ['ensimmäinen', 'ensimmäise', 'ensimmäistä'] : ['toinen', 'toise', 'toista'];
    return sija === 'nom' ? nom : sija === 'gen' ? `${v}n` : sija === 'part' ? part : sija === 'ill' ? `${v}en` : sija === 'ess' ? `${v}n${n === 1 ? 'ä' : 'a'}` : v + liita(n === 1 ? 'e' : 'o', sija).slice(1);
  }
  if (n < 10) return jarj(JARJESTYS[n], sija);
  if (n === 10) return jarj('kymmene', sija);
  if (n < 20) return `${jarj(JARJESTYS[n - 10], sija)}toista`;
  const kymmenet = jarj(JARJESTYS[Math.floor(n / 10)], sija) + jarj('kymmene', sija);
  return n % 10 ? kymmenet + jarj(JARJESTYS[n % 10], sija) : kymmenet;
}

/** Luvun sija pääsanan päätteestä: "metrin" → genetiivi, "dollarilla" → adessiivi, "metriä" → perusmuoto */
function sijaSanasta(sana: string | undefined): Sija {
  if (!sana || /^(vastaan|kun|kuin|niin|sitten|vain|ihan|aivan|noin|ennen|eteen|yhteen)$/.test(sana)) return 'nom';
  if (/ss[aä]$/.test(sana)) return 'ine';
  if (/st[aä]$/.test(sana)) return 'ela';
  if (/ll[aä]$/.test(sana)) return 'ade';
  if (/lt[aä]$/.test(sana)) return 'abl';
  if (/lle$/.test(sana)) return 'all';
  if (/ksi$/.test(sana)) return 'tra';
  if (/(aan|ään|iin|oon|uun|yyn|öön|vuoteen)$/.test(sana)) return 'ill';
  if (/n$/.test(sana)) return 'gen';
  return 'nom';
}
/** Kaksoispisteen jälkeinen pääte: 11:n, 112:ta, 1999:ssä */
const sijaPaatteesta = (p: string): Sija => (p === 'n' ? 'gen' : /^(t?t?[aä])$/.test(p) ? 'part' : /^(een|aan|ään|iin|hin)$/.test(p) ? 'ill' : /^n[aä]$/.test(p) ? 'ess' : sijaSanasta(p));

const ROOMA = 'I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII'.split(' ');
const numerona = (s: string) => Number(s.replace(/\s/g, ''));
/** Vuosiluku ei taivu: "vuodesta kaksituhatta kuusi" */
const onVuosi = (s: string) => /^\d{4}$/.test(s) && Number(s) >= 1000 && Number(s) < 2100;
const luku = (s: string, sija: Sija) => (numerona(s) > 999_999_999 ? [...s].join(' ') : lukuna(numerona(s), onVuosi(s) ? 'nom' : sija));

/** Lyhenteet ja nimet, joita puheäänet lukevat väärin. Pidemmät ensin. */
const AANTAMINEN: readonly [RegExp, string][] = [
  [/Formula 1:n(?![\p{L}])/gu, 'Formula ykkösen'],
  [/Formula 1 -(?=\p{L})/gu, 'Formula ykkös-'],
  [/Formula 1(?![\d:])/gu, 'Formula ykkönen'],
  [/6110:stä/g, 'kuusi yksi yksi nollasta'],
  [/Nokia 3310/g, 'Nokia kolme kolme yksi nolla'],
  [/112:ta/g, 'yksi yksi kahta'],
  [/R2-D2/g, 'Artuu Dituu'],
  [/Yle TV2/g, 'Yle teevee kakkonen'],
  [/MTV3/g, 'ämteevee kolmonen'],
  [/E\.T\.:n/g, 'Ii Tiin'],
  [/E\.T\./g, 'Ii Tii'],
  [/T\. rex/gi, 'Tee reks'],
  [/J\. K\. Rowling/g, 'Jii Koo Rouling'],
  [/wifi/gi, 'vaifai'],
];
/** Kirjain kerrallaan luettavat lyhenteet. Muut isoilla kirjoitetut sanat luetaan sanoina (NASA, ABBA, VEDÄ). */
const KIRJAIMITTAIN = new Set(['MM', 'SM', 'EM', 'NBA', 'NHL', 'TV', 'MTV', 'BBC', 'CIA', 'FBI', 'GSM', 'USB', 'DNA', 'FA', 'KLF', 'DJ', 'BMI', 'CD', 'DVD', 'EU', 'USA', 'LED', 'PC', 'VR', 'AB', 'AC', 'YK']);
const KIRJAIN: Record<string, string> = {
  A: 'aa', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'äf', G: 'gee', H: 'hoo', I: 'ii', J: 'jii', K: 'koo', L: 'äl', M: 'äm', N: 'än', O: 'oo', P: 'pee', Q: 'kuu', R: 'är', S: 'äs', T: 'tee', U: 'uu', V: 'vee', W: 'kaksoisvee', X: 'äks', Y: 'yy', Z: 'tset', Å: 'ruotsalainen oo', Ä: 'ää', Ö: 'öö',
};
const POIKKEUS: Record<string, string> = { DJ: 'diidžei', TV: 'teevee', LED: 'led' };
const lyhenne = (s: string) => POIKKEUS[s] ?? [...s].map((c) => KIRJAIN[c]).join(' ');

const YKSIKKO: Record<string, [string, string]> = {
  'km/h': ['kilometriä tunnissa', 'kilometrin tunnissa'], 'm/s': ['metriä sekunnissa', 'metrin sekunnissa'], km: ['kilometriä', 'kilometrin'], cm: ['senttiä', 'sentin'], mm: ['millimetriä', 'millimetrin'], m: ['metriä', 'metrin'], kg: ['kiloa', 'kilon'], g: ['grammaa', 'gramman'], l: ['litraa', 'litran'], '%': ['prosenttia', 'prosentin'], '€': ['euroa', 'euron'], '°': ['astetta', 'asteen'],
};
const LUKU = String.raw`\d{1,3}(?:[  ]\d{3})+(?!\d)|\d+`;

/** Koko teksti puhuttavaan muotoon. */
export function puheeksi(teksti: string): string {
  let s = teksti.replace(/\p{Extended_Pictographic}(?<!\d)|\uFE0F|\u00AD/gu, '').replace(/[”“"«»]/g, '');
  for (const [mista, mihin] of AANTAMINEN) s = s.replace(mista, mihin);
  // täydennettävä kohta kuuluu piippauksena, ja kerroin 1:____ luetaan suhteena
  s = s.replace(/(\d):(?=_{2,}|\d)/g, '$1 vastaan ').replace(/_{2,}/g, 'piip');
  // laskut
  s = s.replace(/(?<=\d) ?\+ ?(?=\d)/g, ' plus ').replace(/(^|[\s(])[−-](?=\d)/g, '$1miinus ').replace(/\+/g, ' ja ');
  // välit: vuodet ja määrät viivalla, ottelutulokset (iso luku ensin) ilman
  s = s.replace(/(\d+) ?[–-] ?(\d+)(?=\D|$)/g, (_, a: string, b: string) => {
    const kausi = a.length === 4 && b.length === 2;
    const vali = Number(a) > Number(b) && !kausi ? ' ' : ' viiva ';
    return `${luku(a, 'nom')}${vali}${luku(b, 'nom')}`;
  });
  // desimaalit
  s = s.replace(/(\d+),(\d+)/g, (_, a: string, b: string) => `${lukuna(Number(a))} pilkku ${[...b].map((x) => lukuna(Number(x))).join(' ')}`);
  // yksiköiden lyhenteet luvun tai desimaalin perässä
  s = s.replace(new RegExp(`(${LUKU}|pilkku(?: \\p{L}+)+) ?(km/h|m/s|km|cm|mm|kg|m|g|l|%|€|°)(?![\\p{L}\\d])( \\p{L}+n(?![\\p{L}]))?`, 'gu'), (_, n: string, y: string, gen: string | undefined) => `${n} ${YKSIKKO[y][gen ? 1 : 0]}${gen ?? ''}`);
  // järjestysluvut: "13. joulukuuta", "25. luukusta". Kuukauden edellä perusmuoto.
  s = s.replace(/(?<!\d)(\d{1,2})\. (?=(\p{Ll}+))/gu, (_, n: string, sana: string) => `${jarjestysluku(Number(n), /kuuta$/.test(sana) ? 'nom' : sijaSanasta(sana))} `);
  // pääte kaksoispisteellä: "Apollo 11:n"
  s = s.replace(new RegExp(`(${LUKU}):(\\p{Ll}+)`, 'gu'), (_, n: string, p: string) => lukuna(numerona(n), sijaPaatteesta(p)));
  // mallinimet: A4-arkki, Airbus A380
  s = s.replace(/(\p{Lu})(\d+)/gu, (_, k: string, n: string) => `${KIRJAIN[k] ?? k} ${lukuna(Number(n))}`);
  // yhdyssanat: "1990-luvulla", "7-vuotias"
  s = s.replace(new RegExp(`(${LUKU})-(?=\\p{L})`, 'gu'), (_, n: string) => luku(n, 'nom'));
  // "numero 150 ensimmäisessä sukupolvessa": numero ei taivu
  s = s.replace(/(?<=numero )\d+/gi, (n) => lukuna(Number(n)));
  // muut luvut taipuvat seuraavan sanan mukaan
  s = s.replace(new RegExp(`(${LUKU})(?=(?: (\\p{Ll}+))?)`, 'gu'), (_, n: string, sana?: string) => luku(n, sijaSanasta(sana)));
  // hallitsijat: "Kaarle VI" on kuudes, "Kustaa III:n" kolmannen
  s = s.replace(/(?<=\p{Lu}\p{Ll}+ )([IVX]+)(:n)?(?![\p{L}:])/gu, (koko, r: string, n?: string) => (ROOMA.includes(r) ? jarjestysluku(ROOMA.indexOf(r) + 1, n ? 'gen' : 'nom') : koko));
  // lyhenteet ja isoilla kirjoitetut sanat
  s = s.replace(/(?<![\p{L}])(\p{Lu}{2,})(?::(\p{Ll}+)|(\p{Ll}{1,3}))?(?![\p{L}])/gu, (koko, iso: string, paate?: string, perassa?: string) =>
    KIRJAIMITTAIN.has(iso) ? lyhenne(iso) + (paate ?? '') : perassa || iso.length > 1 ? iso[0] + iso.slice(1).toLowerCase() + (paate ?? perassa ?? '') : koko);
  return s.replace(/–/g, ', ').replace(/ {2,}/g, ' ').trim();
}
