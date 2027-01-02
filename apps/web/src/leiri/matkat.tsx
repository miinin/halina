import { useState, type ReactNode } from 'react';
import { TIKKIMATKAT, type Matka, type TikkiPeli } from '@halina/engine';
import { AsetusIkkuna, AsetusRivi } from '../host/Asetukset.tsx';
import { Icon } from '../components/icons.tsx';
import { Button } from '../components/ui.tsx';
import { t } from '../i18n/fi.ts';
import { Arkki } from '../play/Arkki.tsx';
import { asetaKorttinimet, useKorttinimet } from '../lib/korttinimet.ts';
import { Ikoni } from './osat.tsx';

/** Kuutamokeikan ja Syvissä vesissä -pelin matkan valinta. Minkä tahansa matkan voi valita milloin vain. */

const radioTeksti = (r: Matka['radio']) => (r === 'hiljaa' ? 'Ei vihjeitä' : r === 'ratina' ? 'Vihjeen merkitys ei näy' : r ? `Vihjeet alkavat tikistä ${r}` : '');
const piirteet = (m: Matka): string[] => [
  m.jako === 'kapteeni' ? 'Kapteeni jakaa tehtävät' : m.jako === 'yhdelle' ? 'Yksi saa kaikki tehtävät' : '',
  radioTeksti(m.radio), m.vaihto ? 'Kortteja vaihtuu' : '', m.mykka ? 'Yksi on ilman vihjeitä' : '', m.aika ? 'Aikaraja' : '',
].filter(Boolean);

/** Kaikki matkat. Aikarajalliset tunnistaa kellosta. */
export const MatkaLista = ({ peli, nyt, valittu, valitse, className = 'grid-cols-2' }: { peli: TikkiPeli; /** meneillään tai ehdolla oleva */ nyt?: number; valittu?: number | null; valitse: (n: number) => void; className?: string }) => (
  <ol className={`grid gap-1.5 ${className}`} aria-label="Matkat">
    {TIKKIMATKAT[peli].map((m, i) => (
      <li key={m.nimi} className="grid">
        <button type="button" data-matka={i + 1} aria-pressed={valittu === i + 1} onClick={() => valitse(i + 1)} className={`nappi flex min-h-12 items-center gap-2 rounded-xl px-2 py-1 text-left text-sm leading-tight font-bold ${valittu === i + 1 ? 'bg-accent text-muste' : i + 1 === nyt ? 'bg-white/10 ring-2 ring-accent' : 'bg-white/10'}`}>
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-extrabold tabular-nums ${valittu === i + 1 ? 'bg-muste text-accent' : 'bg-black/35'}`}>{i + 1}</span>
          <span className="min-w-0 flex-1 break-words hyphens-auto" lang="fi">{m.nimi}</span>
          {m.aika && <Ikoni n="stopwatch" className="h-5 w-5 shrink-0" />}
        </button>
      </li>
    ))}
  </ol>
);

/** Valittu matka ennen vahvistusta: tarina ja erikoissäännöt. */
const Tiedot = ({ peli, n }: { peli: TikkiPeli; n: number }) => {
  const m = TIKKIMATKAT[peli][n - 1];
  return (
    <div data-testid="matkan-tiedot" className="flex flex-col gap-2 rounded-2xl bg-white/10 px-4 py-3">
      <b className="text-lg leading-tight">Matka {n}: {m.nimi}</b>
      <span className="leading-snug">{m.tarina}</span>
      {piirteet(m).length > 0 && <span className="flex flex-wrap gap-1.5">{piirteet(m).map((x) => <span key={x} className="rounded-full bg-black/35 px-3 py-1 text-sm font-bold">{x}</span>)}</span>}
    </div>
  );
};

/** Matkan tulosten jälkeen ehdotettu jatko, sama teksti televisiossa ja puhelimessa. */
export const tuloksenNappi = (v: { lapi?: boolean; rajaton?: boolean; seuraava?: unknown }): string => (v.seuraava ? (v.lapi ? 'Seuraava matka' : 'Yritä uudestaan') : v.rajaton ? 'Lopeta' : 'Seuraava peli');

/** Puhelin: matkan valinta. Lista vaihtuu tiedoiksi, joten vahinkopainallus ei vaihda matkaa. */
export function MatkaArkki({ peli, nyt, kesken, valitse, sulje, alku }: { peli: TikkiPeli; nyt: number; /** matka on meneillään ja jää kesken */ kesken: boolean; valitse: (n: number) => void; sulje: () => void; alku?: ReactNode }) {
  const [valittu, setValittu] = useState<number | null>(null);
  return (
    <Arkki
      otsikko={valittu ? 'Pelataanko tämä?' : 'Valitse matka'}
      sulje={sulje}
      alaosa={valittu
        ? <div className="flex gap-2"><Button variant="ghost" onClick={() => setValittu(null)}>Takaisin</Button><Button className="flex-1" onClick={() => { valitse(valittu); sulje(); }}><Icon.play /> Pelataan</Button></div>
        : undefined}
    >
      {valittu ? <><Tiedot peli={peli} n={valittu} />{kesken && <p className="leading-snug font-semibold text-accent">Nykyinen matka jää kesken kaikilta.</p>}</> : <>{alku}<MatkaLista peli={peli} nyt={nyt} valitse={setValittu} /></>}
    </Arkki>
  );
}

/** Televisio: samat matkat leveänä taulukkona. */
export function MatkaIkkuna({ peli, nyt, valitse, sulje }: { peli: TikkiPeli; nyt: number; valitse: (n: number) => void; sulje: () => void }) {
  const [valittu, setValittu] = useState<number | null>(null);
  return (
    <AsetusIkkuna otsikko="Valitse matka" kuvake={<Icon.play />} valmis={t.play.close} sulje={sulje} leveys="max-w-6xl">
      {valittu && <div className="flex items-stretch gap-3"><div className="flex-1"><Tiedot peli={peli} n={valittu} /></div><Button className="text-lg" onClick={() => { valitse(valittu); sulje(); }}><Icon.play /> Pelataan</Button></div>}
      <MatkaLista peli={peli} nyt={nyt} valittu={valittu} valitse={setValittu} className="grid-cols-3 lg:grid-cols-5" />
    </AsetusIkkuna>
  );
}

/** Merkitäänkö omiin kortteihin, kenen on voitettava ne. Jokainen valitsee omasta puhelimestaan. */
export const KorttinimiRivi = () => {
  const paalla = useKorttinimet();
  return <AsetusRivi tila={paalla} muuta={asetaKorttinimet} teksti="Nimet korteissa" ohje="Kortissasi lukee, kenen on voitettava se." testid="korttinimet" />;
};
