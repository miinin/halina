import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useIkkuna } from '../lib/ikkuna.ts';
import { nelionKoko, parasRuudukko } from '../lib/ruudukko.ts';
import { Koodikuva, koodikuva, KORTTIPOHJA, type PoydanKortti } from './koodinimet.tsx';
import { Nappi } from './osat.tsx';

/**
 * Kuvapelien pöytä: kuvat ovat aina niin isoja kuin ruutuun mahtuu. Puhelimessa on aina neljä
 * rinnakkain, jotta kuvat pysyvät paikoillaan koko pelin ajan. Televisiossa on viisi ja ekstraleveässä näytössä seitsemän.
 */

/** Televisiossa kuvat vievät koko korkeuden: otsikkoriviä ei ole ja kaikki tieto on pöydän laidoissa. Puhelimessa kuittaus on vihjeen rivillä. */
export const onKuvapoyta = (v: Record<string, unknown>) => !!v.kuvina && /^l-(peite|pari)-(?!valinta)/.test(String(v.kind));
/** Tiiviit välit: pöytä saa kaiken tilan, joka muilta osilta jää. Kuvapöytä ottaa myös ruudun ylä- ja alareunan. */
export const pino = (kuvina: boolean) => `flex flex-1 flex-col gap-2.5 matala:gap-1.5 ${kuvina ? '-my-2 matala:-my-1.5' : ''}`;
/** Arvaajan ohjerivi: ensin mitä tehdään, valinnan jälkeen ketä odotetaan. */
export const kuvanOhje = (sent: unknown, odotus?: string) => sent === undefined || sent === null ? 'Napauta kuvaa: se aukeaa isona ja voit valita sen.' : `Valittu. ${odotus ?? 'Voit vielä vaihtaa.'}`;

/** Elementin sisätila pikseleinä. */
function useTila() {
  const ref = useRef<HTMLDivElement>(null);
  const [tila, setTila] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current!;
    const mittaa = () => setTila((x) => (x.w === el.clientWidth && x.h === el.clientHeight ? x : { w: el.clientWidth, h: el.clientHeight }));
    mittaa();
    const ro = new ResizeObserver(mittaa);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, tila] as const;
}

/** Kuvia rinnakkain puhelimessa: 4 × 5 kuten sanapöydässä. */
const PUHELIMESSA = 4;

/**
 * laidat: sisältö pöydän vasemmalle ja oikealle puolelle (televisio). Niille jää aina vähintään kapea kaista.
 * rinnakkain: kiinteä määrä. Ilman sitä määrä valitaan ruudun muodon mukaan.
 */
export function KuvaRuudukko({ n, vali, rinnakkain, laidat, className = '', children }: { n: number; vali: number; rinnakkain?: number; laidat?: [ReactNode, ReactNode]; className?: string; children: (i: number) => ReactNode }) {
  const [ref, { w, h }] = useTila();
  const laita = laidat ? Math.round(Math.max(h * 0.25, w * 0.1)) + 2 * vali : 0;
  const { cols, koko } = rinnakkain ? { cols: rinnakkain, koko: nelionKoko(w, h, n, vali, rinnakkain) } : parasRuudukko(w - 2 * laita, h, n, vali);
  return (
    <div ref={ref} className={`flex w-full flex-1 basis-0 items-center justify-center overflow-hidden ${className}`} style={{ gap: 2 * vali }}>
      {laidat?.[0]}
      {koko > 0 && (
        <div data-testid="koodinimet-poyta" data-kuvan-koko={koko} className="flex shrink-0 flex-wrap justify-center" style={{ width: cols * koko + (cols - 1) * vali, gap: vali }}>
          {Array.from({ length: n }, (_, i) => <div key={i} className="relative shrink-0" style={{ width: koko, height: koko }}>{children(i)}</div>)}
        </div>
      )}
      {laidat?.[1]}
    </div>
  );
}

/** Isot kuvat haetaan vasta, kun kuva avataan. Osoite on tyhjä, jos kuvaa ei ole (selaindemo). */
const ISOT = import.meta.glob('../assets/koodikuvat/isot/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const isoKuva = (id: string | undefined): string | undefined => ISOT[`../assets/koodikuvat/isot/${id}.webp`] || undefined;

export interface Katseltava {
  /** kortin paikka pöydällä */
  i: number;
  k: Pick<PoydanKortti, 'pic' | 'kuva'>;
  /** vihjeen antajan tieto kortista, esim. oma tai vastustajan */
  tieto?: ReactNode;
  /** tätä ei voi valita juuri nyt */
  lukossa?: boolean;
}

/** Yksi kuva koko ruudulla. Seuraavaan pääsee pyyhkäisemällä tai nuolista, ja kuvan voi valita suoraan tästä. */
function IsoKuvat({ kuvat, alku, sulje, valitse, valittu }: { kuvat: Katseltava[]; alku: number; sulje: () => void; valitse?: (i: number) => void; valittu?: number }) {
  const ikkuna = useIkkuna<HTMLDivElement>(sulje);
  const nauha = useRef<HTMLDivElement>(null);
  const [nyt, setNyt] = useState(() => Math.max(0, kuvat.findIndex((x) => x.i === alku)));
  const [ladattu, setLadattu] = useState<Record<string, boolean>>({});
  useLayoutEffect(() => {
    const el = nauha.current!;
    el.scrollLeft = nyt * el.clientWidth;
    // vain avattaessa: sen jälkeen paikan määrää pyyhkäisy
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const siirry = (n: number) => nauha.current?.scrollTo({ left: n * nauha.current.clientWidth, behavior: 'smooth' });
  const oma = kuvat[Math.min(nyt, kuvat.length - 1)];
  if (!oma) return null;
  const nuoli = 'grid h-12 w-14 place-items-center rounded-xl bg-white/12 text-3xl leading-none font-black disabled:opacity-30';
  return (
    <div ref={ikkuna} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`Kuva ${oma.i + 1}`} className="fixed inset-0 isolate z-40 mx-auto flex max-w-md flex-col gap-2.5 bg-[#0b171f] pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] outline-none">
      <div ref={nauha} data-testid="isot-kuvat" onScroll={(e) => setNyt(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))} className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain [scrollbar-width:none]">
        {kuvat.map((x, n) => {
          const iso = Math.abs(n - nyt) <= 1 ? isoKuva(x.k.kuva) : undefined;
          return (
            <div key={x.i} onClick={sulje} className="grid h-full w-full shrink-0 snap-center place-items-center px-1.5 [container-type:size]">
              <div className="relative overflow-hidden rounded-3xl" style={{ width: 'min(100cqw, 100cqh)', height: 'min(100cqw, 100cqh)', background: KORTTIPOHJA, color: '#35251a' }}>
                {/* pieni kuva näkyy heti ja tarkka tulee sen päälle, kun se on latautunut */}
                {!(iso && ladattu[iso]) && <Koodikuva k={x.k} />}
                {iso && koodikuva(x.k.kuva) && <img src={iso} alt="" draggable={false} onLoad={() => setLadattu((l) => ({ ...l, [iso]: true }))} className={`absolute inset-0 h-full w-full object-contain ${ladattu[iso] ? '' : 'opacity-0'}`} />}
              </div>
            </div>
          );
        })}
      </div>
      {kuvat.some((x) => x.tieto) && <div className="flex min-h-8 items-center justify-center text-lg font-extrabold">{oma.tieto}</div>}
      <div className="flex items-center justify-between px-3">
        <button type="button" aria-label="Edellinen kuva" disabled={nyt <= 0} onClick={() => siirry(nyt - 1)} className={nuoli}>‹</button>
        <span className="font-bold text-white/80">Pyyhkäise seuraavaan</span>
        <button type="button" aria-label="Seuraava kuva" disabled={nyt >= kuvat.length - 1} onClick={() => siirry(nyt + 1)} className={nuoli}>›</button>
      </div>
      <div className={`grid gap-2 px-3 ${valitse ? 'grid-cols-2' : ''}`}>
        <Nappi onClick={sulje}>Takaisin</Nappi>
        {valitse && <Nappi paa disabled={oma.lukossa} valittu={valittu === oma.i} onClick={() => { valitse(oma.i); sulje(); }}>{valittu === oma.i ? 'Valittu' : 'Valitse tämä'}</Nappi>}
      </div>
    </div>
  );
}

/** Puhelimen kuvapöytä: napautus avaa kuvan isona ja valinta tehdään isosta kuvasta. */
export function KuvaPoyta({ kortit, avattu, nimi, valitse, valittu, children }: {
  kortit: Katseltava[];
  /** kortti on jo avattu: sitä ei voi katsella eikä valita */
  avattu: (i: number) => boolean;
  /** ruudunlukijalle, esim. "Kuva 3, oma" */
  nimi: (i: number) => string;
  valitse?: (i: number) => void;
  valittu?: number;
  children: (i: number) => ReactNode;
}) {
  const [auki, setAuki] = useState<number | null>(null);
  return (
    <>
      <KuvaRuudukko n={kortit.length} vali={3} rinnakkain={PUHELIMESSA} className="-mx-4 min-h-56 !w-auto">
        {(i) => <button type="button" aria-label={nimi(i)} aria-pressed={valitse ? valittu === i : undefined} disabled={avattu(i)} onClick={() => setAuki(i)} className="absolute inset-0 rounded-lg" lang="fi">{children(i)}</button>}
      </KuvaRuudukko>
      {auki !== null && <IsoKuvat kuvat={kortit.filter((x) => !avattu(x.i))} alku={auki} sulje={() => setAuki(null)} valitse={valitse} valittu={valittu} />}
    </>
  );
}
