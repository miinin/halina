import { useState, type ReactNode } from 'react';
import { KATEGORIAT, type LeiriModeId } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { luokkakuva, pohja } from '../leiri/pelikuvat.tsx';
import type { Valikko } from '../lib/shared.ts';
import { KESTOT, PELAAJIA, rajauksia, TYHJA, TYYLIT, type Kestoluokka, type Suodatin, type Tyyli } from '../lib/suodatin.ts';

/** Rajaukset säilyvät, kun aulaan palataan pelin jälkeen. */
let muisti: Suodatin = TYHJA;
export function useSuodatin(): [Suodatin, (s: Suodatin) => void] {
  const [s, set] = useState(muisti);
  return [s, (x) => { muisti = x; set(x); }];
}

export const VALIKOT: Valikko[] = ['kaikki', ...KATEGORIAT, 'kokoelma'];
const MERKIT: Record<Valikko, () => ReactNode> = { kaikki: Icon.kaikki, tiimi: Icon.tiimi, yksin: Icon.yksin, yhteistyo: Icon.yhteistyo, lapset: Icon.lapset, kokoelma: Icon.kokoelma };
/** Luokan korttipohjan sävy. Ei violettia. */
const LUOKAN_SAVY: Record<Valikko, number> = { kaikki: 245, tiimi: 35, yksin: 85, yhteistyo: 205, lapset: 145, kokoelma: 65 };
export const valikonNimi = (x: Valikko) => (x === 'kaikki' ? t.host.kaikkiPelit : x === 'kokoelma' ? t.host.kokoelmalla : t.kategoriat[x].nimi);

/** Pelien luokat: tarrakuva, nimi ja montako peliä luokassa on juuri nyt. */
export function Luokat({ valikot = VALIKOT, sivu, aseta, maara }: { valikot?: Valikko[]; sivu: Valikko; aseta: (x: Valikko) => void; maara: (x: Valikko) => number }) {
  return (
    <div role="tablist" aria-label={t.host.plan} className={`grid grid-cols-3 gap-1.5 ${valikot.length > 5 ? '@3xl:grid-cols-6' : '@3xl:grid-cols-5'}`}>
      {valikot.map((x) => {
        const on = sivu === x;
        const kuva = luokkakuva(x);
        return (
          <button key={x} type="button" role="tab" aria-selected={on} aria-label={valikonNimi(x)} data-luokka={x} onClick={() => aseta(x)} style={{ background: pohja(LUOKAN_SAVY[x], on ? 1.25 : 0.7) }} className={`pelikortti flex min-h-20 flex-col items-center overflow-hidden rounded-2xl text-center text-sm leading-tight font-bold @xl:text-base ${on ? 'ring-3 ring-accent' : ''}`}>
            <span aria-hidden className="grid w-full flex-1 place-items-center px-1.5 pt-2 pb-1">
              {kuva ? <img src={kuva} alt="" draggable={false} className="h-14 w-full object-contain drop-shadow-[0_3px_4px_rgb(0_0_0/0.45)] @xl:h-[4.5rem]" /> : <span className="py-1 text-accent [&_svg]:h-9 [&_svg]:w-auto">{MERKIT[x]()}</span>}
            </span>
            <span className={`flex min-h-11 w-full items-center justify-center px-1 py-1 ${on ? 'bg-accent text-muste' : 'bg-black/35 text-white'}`}>
              <span className="text-balance">{valikonNimi(x)} <span className={`font-semibold ${on ? 'opacity-70' : 'text-white/60'}`}>{maara(x)}</span></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Saman pelin muunnelmat yhdessä kehyksessä. Kaksi peliä vie kaksi saraketta, kolme koko rivin. */
export const Koodiperhe = ({ pelit, valittu = false, leveys, ruudukko, children }: { pelit: LeiriModeId[]; /** jokin perheen peli on auki: kehys koko rivin levyiseksi */ valittu?: boolean; leveys: string; ruudukko: string; children: ReactNode }) => (
  <li data-perhe="koodi" className={`rounded-[1.35rem] bg-[#c79a4b]/16 p-2 ring-2 ring-[#d9b36a]/60 ring-inset ${pelit.length > 2 || valittu ? 'col-span-full' : leveys}`}>
    <p className="flex flex-wrap items-center gap-x-2 px-2 pt-0.5 pb-2 leading-tight text-[#f0d6a0] [&_svg]:h-5 [&_svg]:w-5"><Icon.avain /><b className="text-lg">{t.koodipelit.nimi}</b><span className="text-[0.95rem] text-white/80">{pelit.includes('koodipari') ? t.koodipelit.kuvaus : t.koodipelit.kuvausTiimi}</span></p>
    <ul aria-label={t.koodipelit.nimi} className={`grid gap-3 ${pelit.length > 2 ? ruudukko : 'grid-cols-1 @xl:grid-cols-2'}`}>{children}</ul>
  </li>
);

/**
 * Valintanappi. Valittu on täynnä korostusväriä ja saa väkäsen, valitsematon on pelkkä ääriviiva: ero näkyy muodostakin,
 * ei vain väristä. Väkänen on kulmassa, jotta napin leveys ei muutu.
 */
function Valinta({ on, onClick, children, ...muut }: { on: boolean; onClick: () => void; children: ReactNode; 'aria-label'?: string; 'data-testid'?: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} {...muut} className={`relative flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border-2 px-2.5 font-bold transition-colors [&_svg]:h-6 [&_svg]:w-6 ${on ? 'border-accent bg-accent text-muste' : 'border-white/22 text-white/75 hover:border-white/50 hover:text-white'}`}>
      {children}
      {on && <span aria-hidden className="absolute -top-2 -right-2 grid h-5 w-5 place-items-center rounded-full bg-paperi text-muste shadow [&_svg]:!h-3.5 [&_svg]:!w-3.5 [&_svg]:stroke-[3.5]"><Icon.check /></span>}
    </button>
  );
}

/** Yksi rajaus: samalta riviltä voi valita useamman. */
function Rivi<T extends string | number>({ nimi, merkki, vari, arvot, valitut, aseta }: { nimi: string; merkki: ReactNode; vari: string; arvot: [T, string, string?][]; valitut: T[]; aseta: (x: T[]) => void }) {
  return (
    <div role="group" aria-label={nimi} className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-sm leading-none font-semibold text-white/80 [&_svg]:h-4.5 [&_svg]:w-4.5"><span aria-hidden style={{ color: vari }}>{merkki}</span>{nimi}</span>
      <span className="flex flex-wrap gap-2">
        {arvot.map(([x, teksti, selitys]) => (
          <Valinta key={x} on={valitut.includes(x)} aria-label={selitys ?? teksti} onClick={() => aseta(valitut.includes(x) ? valitut.filter((y) => y !== x) : [...valitut, x])}>{teksti}</Valinta>
        ))}
      </span>
    </div>
  );
}

/** Hakukenttä ja rajaukset. Leveällä ruudulla rajaukset näkyvät aina, puhelimessa napin takaa. */
export function Haku({ s, aseta, osumia }: { s: Suodatin; aseta: (s: Suodatin) => void; osumia: number }) {
  const [auki, setAuki] = useState(false);
  const n = rajauksia(s);
  return (
    <div role="search" className="flex flex-col gap-2.5 rounded-2xl bg-black/25 p-2.5">
      <div className="flex gap-2">
        <label className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-xl bg-ink2 px-3 focus-within:ring-2 focus-within:ring-accent [&_svg]:shrink-0 [&_svg]:text-white/60">
          <Icon.haku />
          {/* hakukentän oma tyhjennysruksi on piilossa: vieressä on isompi */}
          <input type="search" value={s.haku} onChange={(e) => aseta({ ...s, haku: e.target.value.slice(0, 40) })} placeholder={t.haku.kentta} aria-label={t.haku.kentta} autoComplete="off" className="min-w-0 flex-1 bg-transparent py-2 text-lg font-semibold outline-none placeholder:font-medium placeholder:text-white/50 [&::-webkit-search-cancel-button]:hidden" />
          {s.haku && <button type="button" aria-label={t.haku.tyhjennaHaku} onClick={() => aseta({ ...s, haku: '' })} className="-mr-2 grid h-10 w-10 place-items-center"><Icon.close /></button>}
        </label>
        <button type="button" aria-expanded={auki} onClick={() => setAuki(!auki)} className={`flex min-h-12 shrink-0 items-center gap-2 rounded-xl px-4 font-bold @3xl:hidden ${n ? 'bg-accent text-muste' : 'border-2 border-white/22'}`}><Icon.rajaa /> {t.haku.rajaa}{n > 0 && ` (${n})`}</button>
      </div>
      <div className={`${auki ? 'flex' : 'hidden'} flex-wrap items-end gap-x-7 gap-y-3.5 px-1 pt-1 @3xl:flex`}>
        <Rivi nimi={t.haku.pelaajia} merkki={<Icon.users />} vari="var(--color-tieto-pelaajat)" arvot={PELAAJIA.map((x) => [x, x === PELAAJIA.at(-1) ? `${x}+` : String(x), t.haku.pelaajaa(x)])} valitut={s.pelaajia} aseta={(pelaajia) => aseta({ ...s, pelaajia })} />
        <Rivi nimi={t.haku.kesto} merkki={<Icon.kello />} vari="var(--color-tieto-kesto)" arvot={(Object.keys(KESTOT) as Kestoluokka[]).map((x) => [x, t.haku.kestot[x]])} valitut={s.kesto} aseta={(kesto) => aseta({ ...s, kesto })} />
        <Rivi nimi={t.haku.tyyli} merkki={<Icon.tyyli />} vari="var(--color-tieto-tyyli)" arvot={(Object.keys(TYYLIT) as Tyyli[]).map((x) => [x, t.haku.tyylit[x]])} valitut={s.tyyli} aseta={(tyyli) => aseta({ ...s, tyyli })} />
        <Valinta on={s.lukematta} data-testid="lukematta" onClick={() => aseta({ ...s, lukematta: !s.lukematta })}><Icon.lukematta /> {t.host.lukematta}</Valinta>
      </div>
      {/* rivi on aina paikallaan, jotta pelit eivät hypähdä, kun ensimmäinen valinta tehdään */}
      <p className="flex min-h-9 flex-wrap items-center gap-x-4 px-1 text-white/85" role="status">
        <span><b className="text-white">{t.haku.osumia(osumia)}</b>{s.pelaajia.length > 1 && osumia > 0 && <span className="text-white/75">. {t.haku.kaikilleMaarille}.</span>}</span>
        {(n > 0 || s.haku.trim()) && <button type="button" onClick={() => aseta(TYHJA)} className="min-h-9 font-bold underline underline-offset-4">{t.haku.tyhjenna}</button>}
      </p>
    </div>
  );
}

/** Pelin tärkeimmät tiedot yhdellä silmäyksellä: merkki ja luku, kullakin oma värinsä. */
export const Pikatiedot = ({ tarvitaan, kesto, lukematta }: { tarvitaan: number; kesto: number; lukematta: boolean }) => (
  <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg leading-none font-extrabold tabular-nums [&_svg]:h-[1.35rem] [&_svg]:w-[1.35rem]">
    <span role="img" title={t.host.pelaajia(tarvitaan)} aria-label={t.host.pelaajia(tarvitaan)} className="inline-flex items-center gap-1.5 text-tieto-pelaajat"><Icon.users /> {tarvitaan}+</span>
    <span role="img" title={t.host.kesto(kesto)} aria-label={t.host.kesto(kesto)} className="inline-flex items-center gap-1.5 text-tieto-kesto"><Icon.kello /> {kesto} min</span>
    {lukematta && <span role="img" title={t.host.lukematta} aria-label={t.host.lukematta} className="inline-flex text-tieto-lukematta [&_svg]:!h-7 [&_svg]:!w-7"><Icon.lukematta /></span>}
  </span>
);
