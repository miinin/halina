import { useState } from 'react';
import type { Team } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Button, Varmistus } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { luePoistetut, type AulaRow, type KomentoTyyppi, type PlayerRow } from '../lib/shared.ts';
import { TiedotArkki } from './Tiedot.tsx';

type Laheta = (tyyppi: KomentoTyyppi, arvo?: string) => void;
type Pelaajat = Record<string, PlayerRow>;

export const jarjestyksessa = (players: Pelaajat) => Object.entries(players).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0));

/** Kesken pelin tiimin viimeinen pelaaja ei voi vaihtaa tiimiä: peli jäisi vajaaksi. */
const viimeinen = (players: Pelaajat, u: string) => !Object.entries(players).some(([v, p]) => v !== u && p.team === players[u]?.team);

function TiimiLista({ tiimit, arvo, vaihda, nimi, lukossa, className }: { tiimit: Team[]; arvo?: string; vaihda: (id: string) => void; nimi: string; lukossa: boolean; className: string }) {
  const oma = tiimit.find((x) => x.id === arvo);
  return (
    <select value={oma?.id ?? ''} disabled={lukossa} onChange={(e) => vaihda(e.target.value)} aria-label={`${t.host.team}: ${nimi}`} className={`min-h-11 rounded-lg px-2 font-bold text-ink disabled:opacity-60 ${className}`} style={{ background: oma?.color ?? '#9fb3b6' }}>
      <option value="" disabled>{t.host.team}…</option>
      {tiimit.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
    </select>
  );
}

export interface HallintaTiedot {
  laheta: Laheta;
  /** vetäjä itse */
  uid: string;
  players: Pelaajat;
  /** tiimit, joihin pelaajan voi siirtää; null, kun peliä ei pelata tiimeinä */
  tiimit: Team[] | null;
  /** peli on käynnissä */
  kesken: boolean;
}

/** Yksi rivi vetäjän pelaajaluettelossa. Nimi avaa pelaajan tiedot, tiimi vaihtuu suoraan rivistä. poisto = ruksi poistaa heti (aula). */
export function PelaajaRivi({ u, h, muokkaa, poisto }: { u: string; h: HallintaTiedot; muokkaa: (u: string) => void; poisto?: boolean }) {
  const p = h.players[u];
  return (
    <li className={`flex items-center gap-2 ${p.connected === false ? 'opacity-60' : ''}`}>
      <button type="button" onClick={() => muokkaa(u)} className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white/8 px-2.5 text-left font-bold">
        <span className="sr-only">{t.vetaja.muokkaaNimi} </span><span className="min-w-0 truncate">{p.name}</span>
        {p.lapsi && <Ikoni n="kid-slide" className="h-5 w-5 shrink-0" />}
        {u === h.uid && <Ikoni n="crown" className="h-5 w-5 shrink-0 text-accent" />}
        <span className="ml-auto text-white/60"><Icon.edit /></span>
      </button>
      {h.tiimit && <TiimiLista tiimit={h.tiimit} arvo={p.team} nimi={p.name} lukossa={h.kesken && viimeinen(h.players, u)} vaihda={(team) => h.laheta('leiri', JSON.stringify({ uid: u, team }))} className={poisto ? 'max-w-[34%]' : 'max-w-[42%]'} />}
      {poisto && (u !== h.uid ? <button type="button" onClick={() => h.laheta('poista', u)} aria-label={t.ovi.poista(p.name)} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/12"><Icon.close /></button> : <span className="w-11 shrink-0" />)}
    </li>
  );
}

/** Pelaajan tiedot vetäjän puhelimessa: nimi, hahmo ja tiimi sekä vetäjyyden siirto ja poisto. */
export function PelaajaMuokkaus({ u, h, sulje }: { u: string; h: HallintaTiedot; sulje: () => void }) {
  const p = h.players[u];
  const [tiimi, setTiimi] = useState(p?.team);
  if (!p) return null;
  const lukossa = h.kesken && viimeinen(h.players, u);
  const tee = (tyyppi: KomentoTyyppi) => {
    h.laheta(tyyppi, u);
    sulje();
  };
  return (
    <TiedotArkki
      varatut={Object.entries(h.players).filter(([v]) => v !== u).map(([, x]) => x.avatar)}
      otsikko={t.vetaja.muokkaa(p.name)}
      me={p}
      peliKesken={h.kesken}
      tallenna={(x) => h.laheta('tiedot', JSON.stringify({ uid: u, ...x }))}
      myosTallenna={() => tiimi && tiimi !== p.team && h.laheta('leiri', JSON.stringify({ uid: u, team: tiimi }))}
      sulje={sulje}
      tiimi={h.tiimit && (
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-white/70">{t.host.team}</span>
          <TiimiLista tiimit={h.tiimit} arvo={tiimi} nimi={p.name} lukossa={lukossa} vaihda={setTiimi} className="min-h-12 w-full text-lg" />
          {lukossa && <p className="text-sm leading-snug text-white/75">{t.vetaja.viimeinenTiimissa}</p>}
        </div>
      )}
      lisat={u !== h.uid && (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" className="!px-2 leading-tight" onClick={() => tee('vetaja')}><Ikoni n="crown" className="h-6 w-6 shrink-0" /> {t.vetaja.siirra}</Button>
          <Varmistus className="!px-2 leading-tight" onClick={() => tee('poista')} varmista={t.vetaja.poistaVarmista}>{t.vetaja.poista}</Varmistus>
        </div>
      )}
    />
  );
}

/** Vahingossa poistetun saa takaisin: hän liittyy sen jälkeen uudelleen omalla puhelimellaan. */
export function Poistetut({ aula, laheta }: { aula?: AulaRow | null; laheta: Laheta }) {
  const poistetut = luePoistetut(aula?.poistetut);
  if (!poistetut.length) return null;
  return (
    <section aria-label={t.vetaja.poistetut} className="flex flex-col gap-1.5 border-t border-white/15 pt-3">
      <h3 className="text-sm font-bold text-white/80">{t.vetaja.poistetut}</h3>
      <ul className="flex flex-col gap-1.5">
        {poistetut.map((x) => (
          <li key={x.uid} className="flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate px-2.5 font-bold text-white/80">{x.nimi}</span>
            <button type="button" onClick={() => laheta('palauta', x.uid)} className="min-h-11 shrink-0 rounded-lg bg-white/12 px-3 font-bold"><span className="sr-only">{x.nimi}: </span>{t.vetaja.palauta}</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
