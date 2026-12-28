import { useState, type ReactNode } from 'react';
import { KATEGORIAT } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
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
export const valikonNimi = (x: Valikko) => (x === 'kaikki' ? t.host.kaikkiPelit : x === 'kokoelma' ? t.host.kokoelmalla : t.kategoriat[x].nimi);

/** Pelien luokat: merkki, nimi ja montako peliä luokassa on juuri nyt. */
export function Luokat({ valikot = VALIKOT, sivu, aseta, maara }: { valikot?: Valikko[]; sivu: Valikko; aseta: (x: Valikko) => void; maara: (x: Valikko) => number }) {
  return (
    <div role="tablist" aria-label={t.host.plan} className={`grid grid-cols-3 gap-1.5 ${valikot.length > 5 ? '@3xl:grid-cols-6' : '@3xl:grid-cols-5'}`}>
      {valikot.map((x) => {
        const on = sivu === x;
        return (
          <button key={x} type="button" role="tab" aria-selected={on} aria-label={valikonNimi(x)} data-luokka={x} onClick={() => aseta(x)} className={`flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-2 text-center text-sm leading-tight font-bold transition-colors @xl:text-base [&_svg]:h-7 [&_svg]:w-7 ${on ? 'bg-accent text-muste' : 'bg-white/8 text-white/90 hover:bg-white/14 [&_svg]:text-accent'}`}>
            {MERKIT[x]()}
            <span className="text-balance">{valikonNimi(x)} <span className={`font-semibold ${on ? 'opacity-70' : 'text-white/55'}`}>{maara(x)}</span></span>
          </button>
        );
      })}
    </div>
  );
}

function Rivi<T extends string | number>({ nimi, merkki, vari, arvot, valittu, aseta }: { nimi: string; merkki: ReactNode; vari: string; arvot: [T, string, string?][]; valittu: T | null; aseta: (x: T | null) => void }) {
  return (
    <div role="group" aria-label={nimi} className="flex items-center gap-1.5">
      <span title={nimi} className="grid w-7 shrink-0 place-items-center [&_svg]:h-6 [&_svg]:w-6" style={{ color: vari }}>{merkki}</span>
      <span className="flex flex-wrap gap-1.5">
        {arvot.map(([x, teksti, selitys]) => (
          <button key={x} type="button" aria-pressed={valittu === x} aria-label={selitys ?? teksti} onClick={() => aseta(valittu === x ? null : x)} className={`min-h-10 min-w-10 rounded-lg px-2.5 font-bold ${valittu === x ? 'bg-paperi text-muste' : 'bg-white/10 hover:bg-white/18'}`}>{teksti}</button>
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
        <button type="button" aria-expanded={auki} onClick={() => setAuki(!auki)} className={`flex min-h-12 shrink-0 items-center gap-2 rounded-xl px-4 font-bold @3xl:hidden ${n ? 'bg-paperi text-muste' : 'bg-white/12'}`}><Icon.rajaa /> {t.haku.rajaa}{n > 0 && ` (${n})`}</button>
      </div>
      <div className={`${auki ? 'flex' : 'hidden'} flex-wrap items-center gap-x-6 gap-y-2.5 px-1 @3xl:flex`}>
        <Rivi nimi={t.haku.pelaajia} merkki={<Icon.users />} vari="var(--color-tieto-pelaajat)" arvot={PELAAJIA.map((x) => [x, x === PELAAJIA.at(-1) ? `${x}+` : String(x), t.haku.pelaajaa(x)])} valittu={s.pelaajia} aseta={(pelaajia) => aseta({ ...s, pelaajia })} />
        <Rivi nimi={t.haku.kesto} merkki={<Icon.kello />} vari="var(--color-tieto-kesto)" arvot={(Object.keys(KESTOT) as Kestoluokka[]).map((x) => [x, t.haku.kestot[x]])} valittu={s.kesto} aseta={(kesto) => aseta({ ...s, kesto })} />
        <Rivi nimi={t.haku.tyyli} merkki={<Icon.tyyli />} vari="var(--color-tieto-tyyli)" arvot={(Object.keys(TYYLIT) as Tyyli[]).map((x) => [x, t.haku.tyylit[x]])} valittu={s.tyyli} aseta={(tyyli) => aseta({ ...s, tyyli })} />
        <button type="button" aria-pressed={s.lukematta} data-testid="lukematta" onClick={() => aseta({ ...s, lukematta: !s.lukematta })} className={`flex min-h-10 items-center gap-1.5 rounded-lg pr-3 pl-1.5 font-bold [&_svg]:h-7 [&_svg]:w-7 ${s.lukematta ? 'bg-paperi text-muste' : 'bg-white/10 hover:bg-white/18 [&_svg]:text-tieto-lukematta'}`}><Icon.lukematta /> {t.host.lukematta}</button>
      </div>
      {(n > 0 || s.haku.trim()) && (
        <p className="flex flex-wrap items-center gap-x-3 px-1 text-white/85" role="status">
          {t.haku.osumia(osumia)}
          <button type="button" onClick={() => aseta(TYHJA)} className="min-h-9 font-bold underline underline-offset-4">{t.haku.tyhjenna}</button>
        </p>
      )}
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
