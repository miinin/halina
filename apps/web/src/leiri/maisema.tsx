import { memo } from 'react';
import type { LeiriModeId } from '@halina/engine';
import { NAYTTAMOT } from './nayttamot.tsx';
import { useIlta } from './ilta.ts';
import { Hamara, Kuu } from './iltavalo.tsx';
import { mansikkaniemi, PYSTYKUVA, taustakuva, usePysty } from './taustat.ts';

/**
 * Pelien maisemat: jokaisella pelillä on oma kerroksellinen iltamaisemansa. Kaikki piirretään koodilla
 * kolmesta taivaan väristä, valosta ja tummimmasta sävystä; kerrokset sekoitetaan niistä.
 */
export interface Teema {
  taivas: [string, string, string];
  valo: string;
  /** auringon tai kuun paikka (0–1280, 0–720) */
  x: number;
  y: number;
  tumma: string;
  vuoret?: boolean;
  piirre: 'linnut' | 'tahdet' | 'tulikarpaset' | 'sade' | 'revontulet' | 'jarvi';
  /** pelin tunnuskuva */
  merkki: string;
}

export type MaisemaId = LeiriModeId | 'leiri';

export const TEEMAT: Record<MaisemaId, Teema> = {
  leiri: { taivas: ['#1d3749', '#8a5444', '#ffab7c'], valo: '#ffe2b0', x: 900, y: 420, tumma: '#10202b', vuoret: true, piirre: 'linnut', merkki: 'campfire' },
  harakka: { taivas: ['#2d4b60', '#c6704f', '#ffc38d'], valo: '#fff0cf', x: 330, y: 400, tumma: '#142632', vuoret: true, piirre: 'linnut', merkki: 'raven' },
  tasovisa: { taivas: ['#0b2a38', '#1f6d73', '#a6dcb8'], valo: '#f5fbdc', x: 300, y: 190, tumma: '#08222a', piirre: 'tahdet', merkki: 'podium' },
  lahin: { taivas: ['#0f3434', '#3d8763', '#f2d680'], valo: '#fff6cf', x: 360, y: 410, tumma: '#0a2221', vuoret: true, piirre: 'linnut', merkki: 'bullseye' },
  sutkaus: { taivas: ['#1a2768', '#588cb2', '#ffb08a'], valo: '#ffe6e2', x: 980, y: 400, tumma: '#112534', piirre: 'tahdet', merkki: 'microphone' },
  suurennus: { taivas: ['#07202b', '#14505a', '#57a58f'], valo: '#eafbe2', x: 1010, y: 170, tumma: '#051820', piirre: 'tulikarpaset', merkki: 'magnifying-glass' },
  huijari: { taivas: ['#0e1220', '#2b3a57', '#8793ab'], valo: '#dfe7f5', x: 940, y: 170, tumma: '#080b15', piirre: 'sade', merkki: 'duality-mask' },
  kartta: { taivas: ['#0a1f42', '#256f9b', '#b9e6df'], valo: '#f3fffb', x: 1040, y: 230, tumma: '#07172f', vuoret: true, piirre: 'revontulet', merkki: 'treasure-map' },
  kummitus: { taivas: ['#0b1a25', '#234259', '#48667c'], valo: '#eaf6fe', x: 1020, y: 160, tumma: '#071118', vuoret: true, piirre: 'tulikarpaset', merkki: 'ghost' },
  eniten: { taivas: ['#234259', '#d4664a', '#ffd193'], valo: '#fff2d0', x: 640, y: 390, tumma: '#112533', piirre: 'linnut', merkki: 'crown' },
  mittari: { taivas: ['#15242f', '#a3432f', '#ffb469'], valo: '#ffe6b8', x: 320, y: 420, tumma: '#1c0c0e', piirre: 'jarvi', merkki: 'thermometer-hot' },
  vakooja: { taivas: ['#0c2430', '#2f6072', '#c9b98a'], valo: '#fbf0cf', x: 980, y: 190, tumma: '#081820', vuoret: true, piirre: 'tulikarpaset', merkki: 'spy' },
  potypuhe: { taivas: ['#59242a', '#d9803f', '#ffe08a'], valo: '#fff7d0', x: 350, y: 390, tumma: '#2a1012', piirre: 'linnut', merkki: 'lips' },
  porukka: { taivas: ['#33261f', '#8a4f4a', '#f0bf8a'], valo: '#ffeccb', x: 640, y: 395, tumma: '#1a1310', piirre: 'linnut', merkki: 'photo-camera' },
  puhelin: { taivas: ['#123a4a', '#3c93a0', '#ffd0a0'], valo: '#fff1dc', x: 930, y: 400, tumma: '#0b232d', vuoret: true, piirre: 'linnut', merkki: 'paint-brush' },
  koodikuvat: { taivas: ['#12323a', '#b0623f', '#f3c98a'], valo: '#ffe9c0', x: 640, y: 395, tumma: '#0d1a25', vuoret: true, piirre: 'linnut', merkki: 'photo-camera' },
  koodipari: { taivas: ['#173a3c', '#8a6a35', '#f3d08a'], valo: '#fff0c4', x: 640, y: 395, tumma: '#0d1a25', vuoret: true, piirre: 'linnut', merkki: 'high-five' },
  peitesanat: { taivas: ['#10283a', '#b4533f', '#f6bd84'], valo: '#ffedc9', x: 640, y: 395, tumma: '#0d1a25', vuoret: true, piirre: 'linnut', merkki: 'domino-mask' },
  samavihje: { taivas: ['#0f3a35', '#4d9a78', '#ffe4a0'], valo: '#fffbe0', x: 960, y: 400, tumma: '#0a2320', piirre: 'linnut', merkki: 'talk' },
  ihmissusi: { taivas: ['#060d14', '#1a3040', '#44596a'], valo: '#f4efd8', x: 960, y: 170, tumma: '#04090d', vuoret: true, piirre: 'tahdet', merkki: 'werewolf' },
  pommi: { taivas: ['#1d0f10', '#8e2f20', '#ffa04d'], valo: '#ffe0a0', x: 340, y: 420, tumma: '#170a0a', piirre: 'jarvi', merkki: 'time-bomb' },
  aalto: { taivas: ['#0b2d4a', '#3a86a8', '#cfeedd'], valo: '#f8fff0', x: 900, y: 400, tumma: '#08202f', piirre: 'jarvi', merkki: 'sound-waves' },
  kolme: { taivas: ['#2b3a1c', '#96963c', '#ffdf90'], valo: '#fff8d2', x: 620, y: 400, tumma: '#18210f', vuoret: true, piirre: 'linnut', merkki: 'card-pick' },
  verivisa: { taivas: ['#0a0706', '#1d0e0b', '#3a130d'], valo: '#ffd7a0', x: 640, y: 250, tumma: '#060403', piirre: 'tahdet', merkki: 'deer-head' },
  sammakko: { taivas: ['#17495a', '#5fa58c', '#ffe3a3'], valo: '#fffbe0', x: 960, y: 380, tumma: '#0c2a2a', piirre: 'jarvi', merkki: 'frog' },
  hukkasana: { taivas: ['#0a1822', '#2a5058', '#d8b27c'], valo: '#f4efd8', x: 960, y: 180, tumma: '#07121a', vuoret: true, piirre: 'tahdet', merkki: 'wolf-howl' },
  vaisto: { taivas: ['#0c2532', '#2c6c80', '#efc98a'], valo: '#fff3d0', x: 640, y: 380, tumma: '#081b25', vuoret: true, piirre: 'jarvi', merkki: 'brain' },
  pokka: { taivas: ['#2a1a14', '#8a4a2c', '#f0b06a'], valo: '#ffe6b8', x: 940, y: 400, tumma: '#170d0a', piirre: 'tahdet', merkki: 'dice-six-faces-five' },
  kaappi: { taivas: ['#14242c', '#3d5a5c', '#c9b27a'], valo: '#fff0c4', x: 330, y: 190, tumma: '#0b171d', vuoret: true, piirre: 'tulikarpaset', merkki: 'padlock' },
  karkuri: { taivas: ['#10233a', '#3a6484', '#cfe2e8'], valo: '#f4fbff', x: 980, y: 180, tumma: '#0b1826', vuoret: true, piirre: 'tahdet', merkki: 'footprint' },
  hiiri: { taivas: ['#3a2418', '#9a5f34', '#f3cf8e'], valo: '#fff0c4', x: 960, y: 260, tumma: '#1d110a', piirre: 'tulikarpaset', merkki: 'mouse' },
  apinoi: { taivas: ['#12403c', '#3f8f6a', '#f6dc8c'], valo: '#fffbe0', x: 330, y: 230, tumma: '#0a2420', vuoret: true, piirre: 'tulikarpaset', merkki: 'monkey' },
  kymppi: { taivas: ['#14264a', '#2f6fa0', '#f6c667'], valo: '#fff1c2', x: 620, y: 380, tumma: '#0c1930', piirre: 'tahdet', merkki: 'podium' },
  sahke: { taivas: ['#1c2a30', '#4c6a68', '#dcc697'], valo: '#fff3d6', x: 330, y: 210, tumma: '#101a1e', vuoret: true, piirre: 'tahdet', merkki: 'envelope' },
  lonkero: { taivas: ['#061c22', '#12564a', '#86c8a2'], valo: '#dcffe8', x: 960, y: 190, tumma: '#04161a', piirre: 'tahdet', merkki: 'giant-squid' },
  kuutamo: { taivas: ['#07131f', '#1c3f5c', '#8fb0b8'], valo: '#fff6da', x: 960, y: 190, tumma: '#050d15', vuoret: true, piirre: 'tahdet', merkki: 'rocket' },
  syvyys: { taivas: ['#06222b', '#17606a', '#7cc4b4'], valo: '#eafff4', x: 640, y: 170, tumma: '#04171d', piirre: 'jarvi', merkki: 'submarine' },
  saanto: { taivas: ['#10303a', '#5a8f7a', '#ffc98f'], valo: '#fff3d0', x: 330, y: 400, tumma: '#0a2028', vuoret: true, piirre: 'tulikarpaset', merkki: 'secret-book' },
};

// ---------- piirtäminen ----------

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Sekoittaa kaksi heksaväriä; t = 0 → a, t = 1 → b */
export const sekoitus = (a: string, b: string, t: number) => {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

const arpa = (siemen: number) => {
  let s = siemen;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
const W = 1280;

function harju(siemen: number, y: number, vaihtelu: number, n = 8): string {
  const r = arpa(siemen);
  const p = Array.from({ length: n + 1 }, (_, i) => [(i * (W + 80)) / n - 40, y + (r() - 0.5) * vaihtelu]);
  let d = `M-40 760V${p[0][1].toFixed(0)}`;
  for (let i = 0; i < n; i++) {
    const m = ((p[i][0] + p[i + 1][0]) / 2).toFixed(0);
    d += `C${m} ${p[i][1].toFixed(0)} ${m} ${p[i + 1][1].toFixed(0)} ${p[i + 1][0].toFixed(0)} ${p[i + 1][1].toFixed(0)}`;
  }
  return `${d}V760Z`;
}

/** Vuorijono: siluetti ja valon puolelta poispäin olevat varjorinteet. */
function vuoristo(siemen: number, y: number, korkeus: number): [string, string] {
  const r = arpa(siemen);
  let d = `M-40 760V${y}`;
  let varjo = '';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5 + (r() - 0.5) * 0.5) * W) / n;
    const h = y - korkeus * (0.4 + r() * 0.6);
    const x2 = ((i + 1) * W) / n + 20;
    const y2 = y - korkeus * 0.14 * r();
    const mx = x + (x2 - x) * 0.42;
    const my = h + (y2 - h) * 0.3;
    d += `L${(x - 26).toFixed(0)} ${(h + 34).toFixed(0)}L${x.toFixed(0)} ${h.toFixed(0)}L${mx.toFixed(0)} ${(my - 8).toFixed(0)}L${x2.toFixed(0)} ${y2.toFixed(0)}`;
    varjo += `M${x.toFixed(0)} ${h.toFixed(0)}L${mx.toFixed(0)} ${(my - 8).toFixed(0)}L${x2.toFixed(0)} ${y2.toFixed(0)}V${y + 40}H${(x + 34).toFixed(0)}L${(x + 10).toFixed(0)} ${(h + 92).toFixed(0)}L${(x + 26).toFixed(0)} ${(h + 60).toFixed(0)}Z`;
  }
  return [`${d}V760Z`, varjo];
}

function kuusi(x: number, y: number, h: number): string {
  const w = h * 0.34;
  const k = 6;
  const oikea: string[] = [];
  const vasen: string[] = [];
  for (let i = 1; i <= k; i++) {
    const r = (w / 2) * (i / k);
    const yy = y - h + h * 0.94 * (i / k);
    oikea.push(`L${(x + r).toFixed(1)} ${yy.toFixed(1)}L${(x + r * 0.5).toFixed(1)} ${(yy - h * 0.025).toFixed(1)}`);
    vasen.unshift(`L${(x - r * 0.5).toFixed(1)} ${(yy - h * 0.025).toFixed(1)}L${(x - r).toFixed(1)} ${yy.toFixed(1)}`);
  }
  return `M${x} ${(y - h).toFixed(1)}${oikea.join('')}L${(x + h * 0.02).toFixed(1)} ${y + 12}H${(x - h * 0.02).toFixed(1)}${vasen.join('')}Z`;
}
function metsa(siemen: number, y: number, h: number, vali: number, aukko: [number, number] = [1, 0]): string {
  const r = arpa(siemen);
  let d = '';
  for (let x = -30; x < W + 40; x += vali * (0.55 + r() * 0.9)) if (!(x > aukko[0] && x < aukko[1])) d += kuusi(Math.round(x), y + r() * 16, h * (0.55 + r() * 0.65));
  return d;
}

const polut = new Map<MaisemaId, ReturnType<typeof laske>>();
function laske(id: MaisemaId) {
  const s = 7 + Object.keys(TEEMAT).indexOf(id) * 31;
  return {
    vuoret: vuoristo(s, 480, 230),
    h1: harju(s + 1, 440, 90),
    h2: harju(s + 2, 505, 60),
    m2: metsa(s + 3, 520, 62, 17),
    h3: harju(s + 4, 560, 44),
    m3: metsa(s + 5, 585, 120, 34),
    h4: harju(s + 6, 668, 34),
    m4: metsa(s + 7, 690, 290, 62, [230, 1050]),
  };
}
const polku = (id: MaisemaId) => polut.get(id) ?? (polut.set(id, laske(id)), polut.get(id)!);

const pisteet = (siemen: number, n: number, ymax: number, ymin = 0) => {
  const r = arpa(siemen);
  return Array.from({ length: n }, () => ({ x: r() * W, y: ymin + r() * (ymax - ymin), s: r(), d: r() }));
};
const TAHDET = pisteet(77, 70, 330);
const KARPASET = pisteet(13, 16, 660, 430);
const PISARAT = pisteet(29, 60, 720);

const Karpaset = () => (
  <g fill="#ffe58a">
    {KARPASET.map((s, i) => (
      <circle key={i} cx={s.x} cy={s.y} r={1.4 + s.s * 1.5} className="karpanen" style={{ animationDelay: `${-s.d * 9}s`, animationDuration: `${6 + s.s * 6}s` }} />
    ))}
  </g>
);
const Sade = () => (
  <g stroke="#c9d6ee" strokeWidth="1.6" strokeLinecap="round" opacity=".35" className="sade">
    {PISARAT.map((s, i) => (
      <path key={i} d={`M${s.x.toFixed(0)} ${s.y.toFixed(0)}l-9 ${26 + s.s * 20}M${s.x.toFixed(0)} ${(s.y - 720).toFixed(0)}l-9 ${26 + s.s * 20}`} />
    ))}
  </g>
);

/** Koko ruudun maisema. `aurinko={false}` jättää valon pois, kun tunnuskuva piirretään sen paikalle. */
/** Ihmissuden päivä: sama kylä aamun valossa. */
const PAIVA: Teema = { ...TEEMAT.ihmissusi, taivas: ['#3f7fa6', '#93c4d4', '#ffe2b0'], valo: '#fff6d8', x: 960, y: 210, tumma: '#1d3a3a', piirre: 'linnut' };

export const Maisema = memo(function Maisema({ id, aurinko = true, himmea = 0, paiva = false, voitto = false, takana = false, kohtaus }: { /** saman pelin toinen tausta: taustat/<peli>-<kohtaus>.webp */ kohtaus?: string; /** lopputulokset: ilotulitus järvellä */ voitto?: boolean; /** kuvan päällä on paljon sisältöä: kuva pehmenee, tummuu ja haalistuu, jotta se ei vie huomiota */ takana?: boolean; id: MaisemaId; aurinko?: boolean; himmea?: number; paiva?: boolean }) {
  const t = paiva ? PAIVA : TEEMAT[id];
  const lavaste = NAYTTAMOT[id as LeiriModeId];
  const { hamara, talvi } = useIlta();
  const kapea = usePysty();
  const omaKuva = (voitto && taustakuva('voitto')) || (paiva && taustakuva(`${id}-paiva`)) || (kohtaus && taustakuva(`${id}-${kohtaus}`)) || (id !== 'leiri' && taustakuva(id));
  // Mansikkaniemi elää illan mukana; pystyssä puhelimessa siitä näkyy vain keskiosa, joten sille on oma kevyt tiedosto
  const { kuva, pysty } = omaKuva ? { kuva: omaKuva, pysty: false } : id === 'leiri' ? mansikkaniemi(talvi, kapea && !takana) : { kuva: undefined, pysty: false };
  const p = polku(id);
  const k = (a: number) => sekoitus(sekoitus(t.taivas[2], t.taivas[1], 0.65), t.tumma, a);
  const g = `m-${id}${paiva ? '-p' : ''}`;
  const yo = t.piirre === 'tahdet' || t.piirre === 'tulikarpaset' || t.piirre === 'revontulet';
  return (
    <>
    <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice" className="maisema pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${g}-t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.taivas[0]} />
          <stop offset=".42" stopColor={t.taivas[1]} />
          <stop offset=".72" stopColor={t.taivas[2]} />
        </linearGradient>
        <radialGradient id={`${g}-v`}>
          <stop offset="0" stopColor={t.valo} stopOpacity=".55" />
          <stop offset=".35" stopColor={t.valo} stopOpacity=".2" />
          <stop offset="1" stopColor={t.valo} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${g}-u`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.taivas[2]} stopOpacity="0" />
          <stop offset="1" stopColor={t.taivas[2]} stopOpacity=".28" />
        </linearGradient>
      </defs>
      {kuva ? (<>
        <rect width={W} height="720" fill={sekoitus(t.taivas[0], t.tumma, 0.5)} />
        {/* pehmennetty kuva on vähän ruutua isompi, jotta sumennus ei näy reunoissa */}
        {takana
          ? <image href={kuva} x={-24} y={-14} width={W + 48} height="748" preserveAspectRatio="xMidYMid slice" style={{ filter: 'blur(3px) saturate(0.62) brightness(0.62)' }} />
          : pysty ? <image href={kuva} {...PYSTYKUVA} />
          : <image href={kuva} width={W} height="720" preserveAspectRatio="xMidYMid slice" />}
        {!takana && !lavaste?.sisa && ((id === 'leiri' && !talvi) || id === 'samavihje' || t.piirre === 'tulikarpaset') && <Karpaset />}
        {t.piirre === 'sade' && <Sade />}
      </>) : lavaste?.sisa ? lavaste.piirra(t) : (<>
      <rect width={W} height="720" fill={`url(#${g}-t)`} />
      {yo && (
        <g fill="#fff">
          {TAHDET.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={0.7 + s.s * 1.5} opacity={0.25 + s.s * 0.6} className={i % 5 ? undefined : 'tuike'} style={{ animationDelay: `${s.d * 4}s` }} />
          ))}
        </g>
      )}
      {t.piirre === 'revontulet' && (
        <g className="revontuli" fill="none" strokeLinecap="round">
          <path d="M-60 250C200 90 380 260 640 150S1060 60 1340 190" stroke="#7dffc8" strokeWidth="90" opacity=".16" />
          <path d="M-60 210C240 60 420 210 700 110S1100 30 1340 130" stroke="#8fd8ff" strokeWidth="46" opacity=".2" />
        </g>
      )}
      <circle cx={t.x} cy={t.y} r="420" fill={`url(#${g}-v)`} />
      {aurinko && <circle cx={t.x} cy={t.y} r={yo ? 46 : 64} fill={t.valo} />}
      {t.piirre !== 'sade' && (
        <g fill={t.valo} opacity=".13" className="pilvet">
          <path d="M80 210h250a22 22 0 0 0 0-44h-34a46 46 0 0 0-86-14 34 34 0 0 0-58 14H80a22 22 0 0 0 0 44Z" />
          <path d="M760 130h210a18 18 0 0 0 0-36h-40a38 38 0 0 0-70-10 28 28 0 0 0-48 10h-52a18 18 0 0 0 0 36Z" />
          <path d="M1080 290h170a15 15 0 0 0 0-30h-30a30 30 0 0 0-56-8 22 22 0 0 0-38 8h-46a15 15 0 0 0 0 30Z" />
        </g>
      )}
      {t.vuoret ? (
        <>
          <path d={p.vuoret[0]} fill={k(0.16)} />
          <path d={p.vuoret[1]} fill={k(0.34)} opacity=".55" />
        </>
      ) : (
        <path d={p.h1} fill={k(0.18)} />
      )}
      <rect y="330" width={W} height="190" fill={`url(#${g}-u)`} />
      <path d={p.h2 + p.m2} fill={k(0.42)} />
      {t.piirre === 'jarvi' && (
        <g>
          <rect y="545" width={W} height="175" fill={sekoitus(t.taivas[1], t.tumma, 0.25)} />
          <rect y="545" width={W} height="60" fill={`url(#${g}-u)`} />
          <g fill={t.valo} className="valke">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={t.x - 70 + i * 9} y={556 + i * 17} width={140 - i * 18} height="4" rx="2" opacity={0.75 - i * 0.1} />
            ))}
          </g>
        </g>
      )}
      <rect y="440" width={W} height="160" fill={`url(#${g}-u)`} opacity=".7" />
      {t.piirre !== 'jarvi' && <path d={p.h3 + p.m3} fill={k(0.68)} />}
      {t.piirre === 'linnut' && (
        <g className="linnut" fill="none" stroke={k(0.7)} strokeWidth="4" strokeLinecap="round">
          <path d="M520 220q14-14 26 0q12-14 26 0" />
          <path d="M590 250q11-11 20 0q9-11 20 0" />
          <path d="M480 262q9-9 17 0q8-9 17 0" />
        </g>
      )}
      {t.piirre === 'tulikarpaset' && <Karpaset />}
      <path d={lavaste ? p.h4 : p.h4 + p.m4} fill={k(0.94)} />
      {lavaste?.piirra({ tumma: t.tumma, valo: t.valo, paiva })}
      {t.piirre === 'sade' && <Sade />}
      </>)}
      {/* päällä on aina tekstiä ja himmennys, joten yö jää vaaleammaksi kuin hyvän yön ruudussa */}
      {id === 'leiri' && <Hamara maara={hamara * 0.7} id={g} />}
      {/* hyvin leveällä näytöllä taivaasta näkyy vain alaosa, joten kuu on matalalla */}
      {id === 'leiri' && !takana && !kapea && hamara > 0.5 && <Kuu x={905} y={232} maara={hamara * 2 - 1} />}
      {himmea > 0 && <rect width={W} height="720" fill={t.tumma} opacity={himmea} className="himmennys" />}
    </svg>
    </>
  );
});

/** Puhelimen tausta: sama taivas ja metsänreuna pohjalla, mutta rauhallisempi. */
export const PuhelinTausta = memo(function PuhelinTausta({ id }: { id: MaisemaId }) {
  const t = TEEMAT[id];
  const reuna = polku(id);
  if (id === 'verivisa') return <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(120% 60% at 50% 100%, #3b0f0a, transparent), linear-gradient(180deg, #0b0807, #170d0a)' }} />;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ background: `linear-gradient(180deg, ${sekoitus(t.taivas[0], t.tumma, 0.35)}, ${sekoitus(t.taivas[1], t.tumma, 0.5)} 75%, ${sekoitus(t.taivas[2], t.tumma, 0.5)})` }}>
      <svg viewBox="250 420 560 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-56 w-full">
        <path d={reuna.h3 + reuna.m3} fill={sekoitus(t.taivas[1], t.tumma, 0.72)} />
        <path d={reuna.h4} fill={t.tumma} />
      </svg>
    </div>
  );
});
