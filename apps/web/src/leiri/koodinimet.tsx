import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { tekstinVari } from '../components/ui.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import type { LeiriCtx } from './puhelinosat.tsx';

/**
 * Koodinimien ja Koodikuvien pöytä. Televisio ja puhelimet piirtävät saman ruudukon ja samat kortit samassa järjestyksessä.
 * Sanakortit ovat leveitä (viisi riviä, neljä rinnakkain), kuvakortit neliöitä (neljä riviä, viisi rinnakkain).
 * Puolen tunnistaa väristä ja kuviosta: a on ympyrä, b on vinoneliö.
 */
export type Merkki = 'a' | 'b' | 'ei' | 'musta';
export interface PoydanKortti {
  text: string;
  pic: string;
  /** Koodikuvat: kuvan tunnus */
  kuva?: string;
  auki: boolean;
  vari: string | null;
}

export function Kuvio({ m, className = 'h-6 w-6', style }: { m: Merkki; className?: string; style?: React.CSSProperties }) {
  if (m === 'musta') return <Ikoni n="skull-crossed-bones" className={className} style={style} />;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`} style={style} fill="currentColor">
      {m === 'a' ? <circle cx="12" cy="12" r="10" /> : m === 'b' ? <path d="M12 .8 23.2 12 12 23.2.8 12z" /> : <rect x="3" y="10" width="18" height="4.5" rx="2.2" />}
    </svg>
  );
}

/** Koodikuvien kuvat: src/assets/koodikuvat/<tunnus>.webp, tuodaan skriptillä scripts/koodikuvat.py. */
const TIEDOSTOT = import.meta.glob('../assets/koodikuvat/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const koodikuva = (id: string | undefined): string | undefined => TIEDOSTOT[`../assets/koodikuvat/${id}.webp`] || undefined;
/** Kuva tai siluetti, jos kuvaa ei ole vielä tehty. Täyttää kehyksensä. */
export const Koodikuva = ({ k, className = '' }: { k: Pick<PoydanKortti, 'pic' | 'kuva'>; className?: string }) => {
  const src = koodikuva(k.kuva);
  return src ? <img src={src} alt="" draggable={false} decoding="async" className={`h-full w-full object-contain ${className}`} /> : <span className={`grid h-full w-full place-items-center text-[#35251a] ${className}`}><Ikoni n={k.pic} className={`h-[58%] w-[58%] ${k.pic === 'photo-camera' ? 'opacity-25' : ''}`} /></span>;
};

/** Kortin etupuoli: lämmin vaaleanruskea liukuväri, keskeltä vaaleampi, jotta kuva erottuu. Lähes valkoinen häikäisi ja harmaa tuntui kylmältä (käyttäjä 28.12.2026). */
export const KORTTIPOHJA = 'radial-gradient(circle at 50% 40%, #e8d4b2, #bb996f)';
const NEUTRAALI = '#5d4b3b';
/** Puolen väri isona pintana: tummennettuna, jotta pöytä ei huuda ja kuvat pääsevät esiin. */
export const himmea = (vari: string) => sekoita(vari, '#17222a', 0.74);
/** Kahden heksavärin sekoitus oklab-avaruudessa kuten CSS:n color-mix, mutta tulos on heksana: siitä voi laskea tekstin värin. */
function sekoita(a: string, b: string, osuus: number): string {
  const lab = (vari: string) => {
    const [r, g, s] = [1, 3, 5].map((i) => parseInt(vari.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    const [l, m, t] = [0.4122 * r + 0.5363 * g + 0.0514 * s, 0.2119 * r + 0.6807 * g + 0.1074 * s, 0.0883 * r + 0.2817 * g + 0.63 * s].map(Math.cbrt);
    return [0.2105 * l + 0.7936 * m - 0.0041 * t, 1.978 * l - 2.4286 * m + 0.4506 * t, 0.0259 * l + 0.7828 * m - 0.8087 * t];
  };
  const [x, y] = [lab(a), lab(b)];
  const [L, A, B] = x.map((v, i) => v * osuus + y[i] * (1 - osuus));
  const [l, m, t] = [L + 0.3963 * A + 0.2158 * B, L - 0.1056 * A - 0.0639 * B, L - 0.0895 * A - 1.2915 * B].map((v) => v ** 3);
  return '#' + [4.0767 * l - 3.3077 * m + 0.231 * t, -1.2684 * l + 2.6098 * m - 0.3413 * t, -0.0042 * l - 0.7034 * m + 1.7076 * t]
    .map((v) => Math.min(1, Math.max(0, v))).map((v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055))
    .map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}
const MUSTA = '#0a0d10';

/** Teksti on aina yhdellä rivillä ja mahtuu korttiin: leveys jaetaan koko tekstin pituudella. */
const kirjasin = (text: string) => `${Math.min(17, 158 / Math.max(6, text.length))}cqw`;

/** Vihjeen antajan kartta: omat, vastustajan ja musta. Samat värit molemmilla puolilla, tiimin väristä riippumatta. */
export const OMA_VARI = '#35e07f';
export const VIHU_VARI = '#ff4a4f';
export const Rasti = ({ ok, className = '' }: { ok: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"><path d={ok ? 'M5 12.5l5 5L19 7' : 'M6 6l12 12M18 6 6 18'} /></svg>
);

type Karttalaji = 'oma' | 'vihu' | 'musta';
const KARTTAVARI: Record<Karttalaji, string> = { oma: OMA_VARI, vihu: VIHU_VARI, musta: '#050709' };
const Kulma = ({ laji }: { laji: Karttalaji }) => (
  <span className="absolute top-[3px] left-[3px] grid h-[11px] w-[11px] place-items-center rounded-full" style={{ background: KARTTAVARI[laji], color: laji === 'oma' ? '#06331a' : '#fff' }}>
    {laji === 'musta' ? <Ikoni n="skull-crossed-bones" className="h-2.5 w-2.5" /> : <Rasti ok={laji === 'oma'} className="h-2 w-2" />}
  </span>
);
/**
 * Antajan kortti: sisältö pysyy täysikokoisena ja kirkkaana ja puoli näkyy vain hiusviivasta ja himmeästä hehkusta. Käyttäjä on pyytänyt kevennystä kahdesti: älä vahvista.
 * Kulman pieni merkki kertoo saman niille, jotka eivät erota vihreää ja punaista.
 * Palauttaa null, kun korttia ei piirretä kartalle.
 */
function antajanKortti(merkki: Merkki | null, antaja: 'a' | 'b' | undefined, auki: boolean, sade: string, sisalto: ReactNode) {
  if (!antaja || !merkki || auki) return null;
  const laji = merkki === 'musta' ? 'musta' : merkki === 'ei' ? null : merkki === antaja ? 'oma' : 'vihu';
  return (
    <div className="absolute inset-0 [container-type:inline-size]" data-kartta={laji ?? 'ei'}>
      <div className={`absolute inset-0 overflow-hidden ${sade}`} style={{ background: laji === 'musta' ? KARTTAVARI.musta : KORTTIPOHJA, color: laji === 'musta' ? '#fff' : '#35251a' }}>{sisalto}</div>
      {laji && <div className={`pointer-events-none absolute inset-0 ${sade}`} style={{ boxShadow: laji === 'musta' ? 'inset 0 0 0 1px rgb(255 255 255 / .35)' : `inset 0 0 0 1.5px ${KARTTAVARI[laji]}, 0 0 6px 0 ${KARTTAVARI[laji]}99` }} />}
      {laji && <Kulma laji={laji} />}
    </div>
  );
}

/** Yksi sanakortti. merkki = kortin puoli, jos se tiedetään. antaja = kenen vihjeen antaja katsoo. */
export function KorttiPinta({ k, merkki, varit, antaja, valittu = false }: { k: PoydanKortti; merkki: Merkki | null; varit: Record<'a' | 'b', string>; antaja?: 'a' | 'b'; valittu?: boolean }) {
  const puoli = merkki === 'a' || merkki === 'b' ? varit[merkki] : null;
  const sana = <span className="max-w-full whitespace-nowrap" style={{ fontSize: kirjasin(k.text) }}>{k.text}</span>;
  const kartalla = antajanKortti(merkki, antaja, k.auki, 'rounded-[8cqw]', (
    <span className="flex h-full flex-col items-center justify-center gap-[1.5cqw] px-[4cqw] text-center leading-none font-extrabold"><Ikoni n={k.pic} className="h-[29cqw] w-[29cqw]" />{sana}</span>
  ));
  if (kartalla) return kartalla;
  const tyyli = !merkki
    ? { background: KORTTIPOHJA, color: '#35251a' }
    : merkki === 'musta'
      ? { background: MUSTA, color: '#fff', boxShadow: 'inset 0 0 0 2.6cqw #e5484d' }
      : merkki === 'ei' ? { background: NEUTRAALI, color: 'rgb(255 255 255 / .85)' } : { background: himmea(puoli!), color: tekstinVari(himmea(puoli!)) };
  // avattu kortti näyttää puolensa kuvion isona kuvan paikalla: tilanteen näkee lukematta sanoja
  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-[1.5cqw] overflow-hidden rounded-[8cqw] px-[4cqw] text-center leading-none font-extrabold ${antaja && k.auki ? 'opacity-25' : ''} ${valittu ? 'outline-4 outline-accent' : ''}`} style={tyyli}>
        {merkki && k.auki ? <Kuvio m={merkki} className="h-[26cqw] w-[26cqw]" /> : <Ikoni n={k.pic} className="h-[29cqw] w-[29cqw]" />}
        {sana}
      </div>
    </div>
  );
}

/** Kuvakortti. Kuva täyttää aina koko kortin; avattu kortti näyttää vain puolensa värin ja kuvion. */
export function KuvaPinta({ k, merkki, varit, antaja, valittu = false }: Parameters<typeof KorttiPinta>[0]) {
  const kartalla = antajanKortti(merkki, antaja, k.auki, 'rounded-[9cqw]', <Koodikuva k={k} />);
  if (kartalla) return kartalla;
  const puoli = merkki === 'a' || merkki === 'b' ? varit[merkki] : null;
  const vari = merkki === 'musta' ? MUSTA : puoli ? himmea(puoli) : NEUTRAALI;
  const avattu = merkki && k.auki;
  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      <div className={`absolute inset-0 grid place-items-center overflow-hidden rounded-[9cqw] ${antaja && k.auki ? 'opacity-25' : ''} ${valittu ? 'outline-4 outline-accent' : ''}`} style={{ background: avattu ? vari : KORTTIPOHJA, color: merkki === 'musta' ? '#fff' : avattu && puoli ? tekstinVari(vari) : '#14222d', boxShadow: avattu && merkki === 'musta' ? 'inset 0 0 0 3cqw #e5484d' : undefined }}>
        {avattu ? <Kuvio m={merkki} className={`h-[52cqw] w-[52cqw] ${merkki === 'ei' ? 'text-white/70' : ''}`} /> : <Koodikuva k={k} />}
        {/* kierroksen lopussa televisio näyttää avaamattomien puolen reunasta ja kulmasta */}
        {merkki && !k.auki && <span className="absolute inset-0 rounded-[9cqw]" style={{ boxShadow: `inset 0 0 0 2cqw ${vari}` }} />}
        {merkki && merkki !== 'ei' && !k.auki && <span className="absolute top-0 left-0 grid h-[19cqw] w-[19cqw] place-items-center rounded-br-[8cqw]" style={{ background: vari }}><Kuvio m={merkki} className={`h-[11cqw] w-[11cqw] ${merkki === 'musta' ? 'text-[#ff6b6b]' : ''}`} /></span>}
      </div>
    </div>
  );
}

/** Puolen laita television pöydän vieressä. Vuorossa oleva erottuu valoisampana ja värillisestä yläviivasta, ei täytetystä pinnasta. */
export const Laita = ({ nimi, vari, nyt, children }: { nimi: string; vari: string; nyt: boolean; children: ReactNode }) => (
  <section aria-label={nimi} data-vuorossa={nyt || undefined} className={`relative flex min-w-0 flex-1 flex-col items-center gap-[2.4cqh] self-stretch overflow-hidden rounded-3xl px-[2cqh] py-[3.2cqh] text-center text-white transition-colors duration-300 ${nyt ? 'bg-[#22313d]/90 shadow-xl' : 'bg-[#0b141b]/65'}`}>
    <span aria-hidden className={`absolute inset-x-0 top-0 ${nyt ? 'h-[1.1cqh]' : 'h-[.4cqh] opacity-50'}`} style={{ background: vari }} />
    {children}
  </section>
);

/** Ruudukko: sanakortin leveys ja korkeus ovat aina 8:5, kuvakortti on neliö. */
export const Poyta = ({ children, kuvina, className = '' }: { children: ReactNode; kuvina?: boolean; className?: string }) => <div data-testid="koodinimet-poyta" className={`grid ${kuvina ? 'grid-cols-5' : 'grid-cols-4'} ${className}`}>{children}</div>;

/** Television pöytä: kortti kääntyy, kun se avataan. */
export function TvPoyta({ lauta, varit, reveal, viime, kuvina }: { kuvina?: boolean; lauta: PoydanKortti[]; varit: Record<'a' | 'b', string>; reveal: boolean; viime?: string }) {
  const Pinta = kuvina ? KuvaPinta : KorttiPinta;
  return (
    <Poyta kuvina={kuvina} className="gap-[1.2cqh]">
      {lauta.map((k, i) => {
        const auki = k.auki || reveal;
        return (
          <div key={i} className={`relative ${kuvina ? 'aspect-square h-[21.8cqh]' : 'aspect-[8/5] h-[17.2cqh]'} [perspective:900px] ${reveal && !k.auki ? 'opacity-90' : ''}`}>
            <motion.div initial={false} animate={{ rotateY: auki ? 180 : 0, scale: k.auki && k.text === viime ? [1, 1.18, 1] : 1 }} transition={{ duration: 0.55, delay: reveal && !k.auki ? (i % (kuvina ? 5 : 4)) * 0.04 : 0, ease: 'easeInOut' }} className="absolute inset-0 [transform-style:preserve-3d]">
              {[false, true].map((takana) => (
                <div key={String(takana)} aria-hidden={takana !== auki} className={`absolute inset-0 [backface-visibility:hidden] ${takana ? '[transform:rotateY(180deg)]' : ''}`}>
                  <Pinta k={k} merkki={takana ? (k.vari as Merkki | null) : null} varit={varit} />
                </div>
              ))}
            </motion.div>
          </div>
        );
      })}
    </Poyta>
  );
}

/** Vihjeen antajan kenttä: yksi sana ja luku. Sanan voi myös sanoa ääneen, jolloin lähtee vain luku. */
export function VihjeKentta({ c, kuvina }: { c: LeiriCtx; kuvina: boolean }) {
  const [teksti, setTeksti] = useState('');
  const [n, setN] = useState(2);
  return (
    <>
      <div className="flex items-center gap-1.5">
        <input value={teksti} onChange={(e) => setTeksti(e.target.value.slice(0, 30))} placeholder="Yksi sana" aria-label="Vihje" autoComplete="off" disabled={!c.canAnswer} className="h-13 min-w-0 flex-1 rounded-xl bg-paperi px-3 text-xl font-bold text-muste shadow-xl" />
        <Nappi disabled={n <= 1} onClick={() => setN(n - 1)} aria-label="Vähemmän" className="!min-h-11 w-11 !px-0">−</Nappi>
        <output className="w-9 text-center text-2xl leading-none font-black">{n}<span className="block text-xs font-bold text-white/80">{kuvina ? (n === 1 ? 'kuva' : 'kuvaa') : n === 1 ? 'sana' : 'sanaa'}</span></output>
        <Nappi disabled={n >= 9} onClick={() => setN(n + 1)} aria-label="Enemmän" className="!min-h-11 w-11 !px-0">+</Nappi>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Nappi disabled={!c.canAnswer} onClick={() => c.send({ s: '', n })}>Sanon ääneen</Nappi>
        <Nappi paa disabled={!c.canAnswer || !teksti.trim()} onClick={() => c.send({ s: teksti.trim(), n })}>Lähetä</Nappi>
      </div>
    </>
  );
}

/** Puhelimen pöytä. merkit = vihjeen antajan salainen kartta. */
export function PuhelinPoyta({ lauta, varit, merkit, antaja, valittu, valitse, lukossa, kuvina }: { kuvina?: boolean; lauta: PoydanKortti[]; varit: Record<'a' | 'b', string>; merkit?: (string | null)[] | null; antaja?: 'a' | 'b'; valittu?: string; valitse?: (i: number) => void; lukossa?: boolean }) {
  const Pinta = kuvina ? KuvaPinta : KorttiPinta;
  return (
    <Poyta kuvina={kuvina} className={`${kuvina ? '-mx-2.5' : '-mx-2'} ${merkit ? 'gap-2' : 'gap-1'}`}>
      {lauta.map((k, i) => (
        <button key={i} type="button" aria-label={`${kuvina ? `Kuva ${i + 1}` : k.text}${k.auki ? ', avattu' : merkit?.[i] && antaja ? `, ${merkit[i] === 'musta' ? 'musta kortti' : merkit[i] === antaja ? 'oma' : merkit[i] === 'ei' ? 'ei kenenkään' : 'vastustajan'}` : ''}`} disabled={!valitse || lukossa || k.auki} aria-pressed={valittu === String(i)} onClick={() => valitse?.(i)} className={`relative w-full rounded-lg ${kuvina ? 'aspect-square' : 'aspect-[8/5]'}`} lang="fi">
          <Pinta k={k} merkki={((k.auki ? k.vari : merkit?.[i]) ?? null) as Merkki | null} varit={varit} antaja={merkit ? antaja : undefined} valittu={valittu === String(i)} />
        </button>
      ))}
    </Poyta>
  );
}
