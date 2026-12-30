import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { KIELTAYTYY, NOPPA_RAJA, noppasumma, type Kellarikoe, type Kellarilaji } from '@halina/engine';
import { Ikoni } from './osat.tsx';
import type { V } from './palikat.tsx';

/**
 * Kuoppajaisvisan (K-18) kuvat ja osat, joita sekä televisio että puhelin käyttävät. Kuvat on mallinnettu 3D:nä (kansio verivisa/).
 * Jos kuvaa ei ole (selaindemo), sen tilalla on siluetti.
 */
const tiedostot = import.meta.glob('./verivisa/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const VARALLA: Record<string, string> = {
  isanta: 'deer-head', puukko: 'bowie-knife', kirves: 'meat-cleaver', malja: 'wine-glass', 'malja-kaatunut': 'skull-crossed-bones', 'luukku-kiinni': 'locked-chest', 'luukku-auki': 'open-chest', 'luukku-isanta': 'deer-head',
  'ovi-kiinni': 'exit-door', 'ovi-auki': 'exit-door', 'ovi-isanta': 'deer-head', 'hissi-kiinni': 'elevator', 'hissi-auki': 'elevator', 'hissi-pudonnut': 'skull-crossed-bones', salkku: 'briefcase', vieras: 'spy',
};
export const verikuva = (n: string): string | undefined => tiedostot[`./verivisa/${n}.webp`] || undefined;
export const Veri = ({ n, className = '', style }: { n: string; className?: string; style?: CSSProperties }) =>
  verikuva(n) ? <img src={verikuva(n)} alt="" draggable={false} className={`object-contain ${className}`} style={n === 'isanta' ? { maskImage: 'linear-gradient(#000 78%, transparent)', ...style } : style} /> : <Ikoni n={VARALLA[n] ?? 'hand'} className={className} style={style} />;

let haettu = false;
/** Televisio hakee kuvat valmiiksi pelin alussa: kokeet alkavat ilman välähdystä. */
export function esilataaVeri() {
  if (haettu) return;
  haettu = true;
  void (async () => {
    for (const src of Object.values(tiedostot)) {
      if (!src) continue;
      const kuva = new Image();
      kuva.src = src;
      await kuva.decode().catch(() => undefined);
    }
  })();
}

// ---------- esitysten kestot ----------

export const ALKU = 2600;
export const PUUKKO = 850;
export const VIERAS = 1900;
const RIVI = 3000;
const KIRJE = 8000;
/** Esityksen kesto (ms). Uhrin puhelin ottaa vastauksen vasta sen jälkeen. */
export function kellarinKesto(v: V): number {
  switch (v.laji as Kellarilaji) {
    case 'puukko': return ALKU + (v.jono?.length ?? 0) * PUUKKO + 300;
    case 'epaillyt': return ALKU + (v.rivit?.length ?? 0) * RIVI;
    case 'vieraat': return ALKU + (v.tapahtumat?.length ?? 0) * VIERAS;
    case 'lunnas': return ALKU + KIRJE;
    default: return 0;
  }
}
/** Ajastaa esityksen askeleet. */
export function useAskel(viiveet: number[]): number {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= viiveet.length) return;
    const id = setTimeout(() => setN(n + 1), viiveet[n]);
    return () => clearTimeout(id);
  }, [n, viiveet.length]); // eslint-disable-line react-hooks/exhaustive-deps
  return n;
}

// ---------- käsi ----------

export const KIRJAIMET = 'ABCDEFGHI';
export const SORMET = ['etusormi', 'keskisormi', 'nimetön', 'pikkurilli'];
export const SORMEN = ['etusormen', 'keskisormen', 'nimettömän', 'pikkurillin'];

/** Käden mitat mallin yksiköissä (sama kuin kuvan mallinnuksessa): sormien tyvet, suunnat ja pituudet. */
const TYVET = [[-0.335, 0.36], [-0.105, 0.46], [0.135, 0.42], [0.35, 0.27]];
const SUUNNAT = [[-0.36, 1], [-0.09, 1], [0.17, 1], [0.46, 1]];
const PITUUDET = [0.8, 0.9, 0.83, 0.66];
const TILA = 2.8;
export const KADEN_SUHDE = 0.8;
/** Mallin piste prosentteina kuvasta. */
const kohta = (x: number, y: number) => ({ left: `${((x + 1.17) / (TILA * KADEN_SUHDE)) * 100}%`, top: `${((1.59 - y) / TILA) * 100}%` });
/** Piste sormen varrella: 0 = tyvi, 1 = pää. */
const sormenPiste = (i: number, t: number, sivuun = 0): [number, number] => {
  const p = Math.hypot(...SUUNNAT[i]);
  const [dx, dy] = SUUNNAT[i].map((a) => a / p);
  return [TYVET[i][0] + dx * PITUUDET[i] * t + dy * sivuun, TYVET[i][1] + dy * PITUUDET[i] * t - dx * sivuun];
};
/** Sormenpään merkin paikka: menetetyn sormen merkki on tyngän päällä. */
export const sormenMerkki = (i: number, poissa: boolean) => kohta(...sormenPiste(i, poissa ? 0.62 : 1.19));
/** Välit, joihin puukko iskee. */
const valiPiste = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const VALIT: [number, number][] = [[-0.71, 0.7], valiPiste(sormenPiste(0, 0.66), sormenPiste(1, 0.62)), valiPiste(sormenPiste(1, 0.6), sormenPiste(2, 0.62)), valiPiste(sormenPiste(2, 0.56), sormenPiste(3, 0.82)), [0.83, 0.52]];
export const valinPaikka = (i: number) => kohta(...VALIT[i]);

/** Pelaajan käsi: menetetyt sormet ovat poissa. Täyttää kehyksensä leveyden. */
export function Kasi({ sormet = [], className = '', style, children }: { sormet?: readonly number[]; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const maski = sormet.reduce((a, i) => a | (1 << i), 0);
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: KADEN_SUHDE, ...style }}>
      {verikuva(`kasi-${maski}`) ? <img src={verikuva(`kasi-${maski}`)} alt="" draggable={false} className="absolute inset-0 h-full w-full" /> : <Ikoni n="hand" className="absolute inset-0 h-full w-full" />}
      {children}
    </div>
  );
}
/** Vastausvaihtoehtojen kirjaimet sormenpäissä. */
export const Sormikirjaimet = ({ sormet = [], className = 'h-8 w-8 text-lg' }: { sormet?: readonly number[]; className?: string }) => (
  <>
    {SORMET.map((_, i) => (
      <span key={i} className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display leading-none ${sormet.includes(i) ? 'bg-accent text-muste line-through' : 'bg-paperi text-muste'} ${className}`} style={sormenMerkki(i, sormet.includes(i))}>{KIRJAIMET[i]}</span>
    ))}
  </>
);
/** Pieni merkki siitä, mitkä sormet pelaajalla on jäljellä. */
export const Sormimerkki = ({ sormet, className = 'h-6' }: { sormet: readonly number[]; className?: string }) => (
  <svg viewBox="0 0 40 28" className={`w-auto shrink-0 ${className}`} role="img" aria-label={sormet.length ? `Sormi poissa: ${sormet.map((i) => SORMET[i]).join(', ')}` : 'Kaikki sormet tallella'}>
    {[17, 22, 19, 13].map((h, i) => (sormet.includes(i)
      ? <rect key={i} x={2 + i * 10} y={21} width="7" height="6" rx="2" fill="#e8452f" />
      : <rect key={i} x={2 + i * 10} y={26 - h} width="7" height={h + 1} rx="3.5" fill="currentColor" />))}
  </svg>
);

// ---------- piirretyt esineet ----------

/** Kiristyskirje: jokainen kirjain on leikattu eri lehdestä. */
const LEIKKEET = [
  { background: '#e8dcc3', color: '#17110e', fontFamily: "'Anton'" }, { background: '#17110e', color: '#e8dcc3', fontFamily: "'Special Elite'" }, { background: '#b3291c', color: '#f6ead2', fontFamily: 'Georgia, serif' },
  { background: '#cfc0a0', color: '#5c140d', fontFamily: "'Anton'" }, { background: '#f1e8d4', color: '#17110e', fontFamily: 'Georgia, serif' }, { background: '#8d9b86', color: '#14120f', fontFamily: "'Special Elite'" },
  { background: '#d9a441', color: '#17110e', fontFamily: "'Anton'" },
];
export const Kiristyskirje = ({ teksti, className = '' }: { teksti: string; className?: string }) => (
  <p className={`relative flex flex-wrap items-center justify-center gap-x-[.55em] gap-y-[.3em] leading-none ${className}`}>
    <span className="sr-only">{teksti}</span>
    {teksti.split(' ').map((sana, s) => (
      <span key={s} aria-hidden className="inline-flex gap-[.05em] whitespace-nowrap">
        {[...sana].map((k, i) => {
          const n = (k.charCodeAt(0) * 7 + i * 5 + s * 3) % LEIKKEET.length;
          return <span key={i} className="inline-block px-[.16em] py-[.12em] shadow-[0_.05em_.12em_rgb(0_0_0/.6)]" style={{ ...LEIKKEET[n], rotate: `${((k.charCodeAt(0) + i * 13 + s * 7) % 9) - 4}deg` }}>{(i + s) % 3 ? k : k.toLocaleUpperCase('fi')}</span>;
        })}
      </span>
    ))}
  </p>
);

/** Veripussi: täyttyy alhaalta ja halkeaa, jos mennään yli. */
export function Veripussi({ maara, raja, peitossa = false, className = 'h-64' }: { maara: number; raja?: number; /** pinta ei näy lopussa: määrä pitää arvioida */ peitossa?: boolean; className?: string }) {
  const y = (n: number) => 232 - Math.min(n, 100) * 1.72;
  const yli = maara > 100;
  const piilossa = peitossa && maara >= 50;
  return (
    <svg viewBox="0 0 190 290" className={`w-auto ${className}`} role="img" aria-label="Veripussi">
      <defs>
        <clipPath id="pussin-sisus"><path d="M28 46Q95 34 162 46Q172 140 160 226Q95 246 30 226Q18 140 28 46Z" /></clipPath>
        <linearGradient id="pussin-veri" x1="0" x2="1"><stop offset="0" stopColor="#5d0a08" /><stop offset=".35" stopColor="#a3160f" /><stop offset=".7" stopColor="#7d0f0b" /><stop offset="1" stopColor="#430605" /></linearGradient>
        <linearGradient id="pussin-kiilto" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".22" stopColor="#fff" stopOpacity=".04" /><stop offset="1" stopColor="#fff" stopOpacity=".12" /></linearGradient>
      </defs>
      <path d="M95 2v34" stroke="#8b8378" strokeWidth="5" /><path d="M78 236v34M95 238v44M112 236v34" stroke="#7d0f0b" strokeWidth="7" strokeLinecap="round" />
      <path d="M22 40Q95 26 168 40Q180 140 166 232Q95 254 24 232Q10 140 22 40Z" fill="#cfc7b6" opacity=".34" stroke="#d9d0bd" strokeWidth="2.5" />
      <g clipPath="url(#pussin-sisus)">
        <rect x="10" y="30" width="170" height="220" fill="#0e0a08" opacity=".72" />
        <rect x="10" y={y(maara)} width="170" height="240" fill="url(#pussin-veri)" />
        <path d={`M10 ${y(maara)}q42 7 85 0t85 0`} fill="none" stroke="#d6453a" strokeWidth="3" opacity=".8" />
        {piilossa && <rect x="10" y="30" width="170" height="122" fill="#d8cdb8" />}
        {piilossa && <text x="95" y="98" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="17" fill="#17110e">Pinta ei näy</text>}
        <rect x="10" y="30" width="170" height="220" fill="url(#pussin-kiilto)" />
      </g>
      {raja !== undefined && <g><path d={`M14 ${y(raja)}H176`} stroke="#f1e8d4" strokeWidth="3" strokeDasharray="9 6" /><text x="180" y={y(raja) - 6} textAnchor="end" fontFamily="'Anton', sans-serif" fontSize="19" fill="#f1e8d4">{raja} %</text></g>}
      {yli && <g><path d="M60 60l22 40-18 26 30 34-14 40 26 34" fill="none" stroke="#0c0908" strokeWidth="7" strokeLinejoin="round" /><path d="M80 236q-34 14-44 46M112 236q26 16 34 44" stroke="#a3160f" strokeWidth="11" strokeLinecap="round" fill="none" /></g>}
    </svg>
  );
}

/** Luusta veistetty noppa. */
export function Luunoppa({ n, className = 'h-16 w-16' }: { n: number; className?: string }) {
  const kohdat: Record<string, [number, number]> = { a: [27, 27], b: [73, 27], c: [27, 50], d: [50, 50], e: [73, 50], f: [27, 73], g: [73, 73] };
  const silmat = ['', 'd', 'ag', 'adg', 'abfg', 'abdfg', 'abcefg'][n] ?? '';
  return (
    <svg viewBox="0 0 100 100" className={`shrink-0 ${className}`} role="img" aria-label={`Noppa ${n}`}>
      <rect x="4" y="4" width="92" height="92" rx="17" fill="#d8c8a4" /><path d="M10 26Q8 10 26 9h52Q90 10 90 24" fill="none" stroke="#f6ecd4" strokeWidth="5" strokeLinecap="round" opacity=".8" /><path d="M92 40v36q0 18-18 18H28" fill="none" stroke="#8f7c58" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      <path d="M18 62l9 8-3 9M70 20l7 5 6-3" fill="none" stroke="#8f7c58" strokeWidth="2" opacity=".6" />
      {[...silmat].map((x) => <circle key={x} cx={kohdat[x][0]} cy={kohdat[x][1]} r="9" fill="#6d0f0a" />)}
    </svg>
  );
}

/** Verellä seinään kirjoitettu sana. */
export const Verikirjaimet = ({ teksti, className = '' }: { teksti: string; className?: string }) => (
  <p className={`verikirjain text-center leading-none tracking-[.12em] text-[#c3190f] ${className}`}>{teksti}</p>
);

/** Kuoleman tai selviämisen leima. */
export const Leima = ({ elossa, sinulle = false, className = 'text-3xl' }: { elossa: boolean; /** pelaajan oma puhelin */ sinulle?: boolean; className?: string }) => (
  <motion.span initial={{ scale: 1.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5, duration: 0.18 }} className={`inline-block rounded border-[.12em] px-[.35em] py-[.05em] font-display leading-none ${elossa ? 'border-good text-good' : 'border-accent text-accent'} ${className}`} style={{ rotate: '-5deg' }}>
    {elossa ? 'Selvisi' : 'Kuoli'}{sinulle && 't'}
  </motion.span>
);

// ---------- vastaukset sanoina ----------

export const euroa = (n: number) => `${n.toLocaleString('fi-FI')} €`;
/** Uhrin vastaus tulosruutua varten. Televisio puhuu hänestä ja puhelin hänelle. */
export function vastausSanoina(k: Kellarikoe, raw: unknown, uid: string, sinulle = false): string {
  const t = sinulle ? 't' : '';
  if (raw === undefined || raw === null) return `${sinulle ? 'Et' : 'Ei'} vastannut${k.laji === 'sormi' ? ': Isäntä valitsi itse' : ''}`;
  const n = raw as number;
  switch (k.laji) {
    case 'sormi': return n === KIELTAYTYY ? (sinulle ? 'Kieltäydyit' : 'Kieltäytyi') : `${sinulle ? 'Annoit' : 'Antoi'} ${SORMEN[n]}`;
    case 'puukko': {
      const virheita = (raw as number[]).filter((x, i) => x !== k.jono[i]).length;
      return virheita ? (virheita === 1 ? 'Yksi virhe' : `${virheita} virhettä`) : 'Kaikki iskut oikein';
    }
    case 'ovet': return `Ovi ${n + 1}`;
    case 'epaillyt': return (raw as number[]).map((x, i) => k.kysymykset[i].options[x].n).join(', ');
    case 'salkku': return `${n ? 'Otti' : 'Jätti'} salkun`.replace(' ', `${t} `);
    case 'hissit': return `Hissi ${KIRJAIMET[n]}`;
    case 'maljat': return `Joi${t} maljan ${KIRJAIMET[n]}`;
    case 'luukut': return `Avasi${t}: ${(raw as number[]).map((x) => x + 1).join(', ')}`;
    case 'vieraat': return `Vastasi${t} ${n}`;
    case 'ehdot': return [...(raw as number[])].map((i) => k.ruudut[i].luku).sort((a, b) => a - b).join(', ');
    case 'verta': return n > 100 ? 'Pussi halkesi' : `${n} %`;
    case 'nopat': {
      const summa = noppasumma(k.nopat[uid] ?? [], n);
      return summa > NOPPA_RAJA ? `${summa}, meni yli` : `${summa}`;
    }
    default: return String(raw) || (sinulle ? 'Et keksinyt' : 'Ei keksinyt');
  }
}
