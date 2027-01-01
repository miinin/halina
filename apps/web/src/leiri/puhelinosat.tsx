import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Team } from '@halina/engine';
import type { PlayerRow } from '../lib/shared.ts';
import { esilataaPuhe, luettavissa, speak, useLuettavissa } from '../lib/speech.ts';
import { Icon } from '../components/icons.tsx';
import { Kasvot } from '../components/ui.tsx';
import { Kuva, omaKuva, type KuvaNimi } from './kuvat.tsx';
import { Ikoni, Nappi } from './osat.tsx';

export type V = Record<string, any>;
export interface LeiriCtx {
  uid: string;
  me: PlayerRow;
  players: Record<string, PlayerRow>;
  view: V;
  teams: Team[];
  secret: V | null;
  /** tämän laitteen vuoro vastata */
  minun: boolean;
  canAnswer: boolean;
  sent: unknown;
  send: (v: unknown) => void;
  error: string | null;
  /** ajastetun vaiheen jäljellä oleva aika (ms) */
  aikaa?: number;
  /** ketä vielä odotetaan; näytetään samalla rivillä lähetyskuittauksen kanssa */
  odotus?: string;
}

export const Iso = ({ children }: { children: ReactNode }) => <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-2xl font-bold">{children}</div>;
/** Tilannetta kuvaava iso merkki. */
export const Merkki = ({ n, oma }: { n: string; /** oma kuva siluetin tilalle */ oma?: KuvaNimi }) => oma && omaKuva(oma) ? <Kuva n={oma} ikoni={n} className="h-36 w-auto max-w-full matala:h-24" /> : <span className="kortti grid h-28 w-28 place-items-center !rounded-full matala:h-20 matala:w-20"><Ikoni n={n} className="h-16 w-16 matala:h-12 matala:w-12" /></span>;
/** Kuva, joka täyttää muilta osilta jäävän tilan kokonaisena. suhde = leveys / korkeus */
export const Tayttokuva = ({ suhde = 1, className = 'min-h-40', children }: { suhde?: number; className?: string; children: ReactNode }) => (
  <div className={`grid w-full shrink-0 grow basis-0 place-items-center [container-type:size] ${className}`}>
    <div className="relative" style={{ aspectRatio: suhde, width: `min(100cqw, ${100 * suhde}cqh)` }}>{children}</div>
  </div>
);
export const Kehote = ({ children }: { children: ReactNode }) => <h2 className="text-center text-xl leading-tight font-black text-balance">{children}</h2>;
/** Kertoja lukee tekstin ääneen: lapsille, jotka eivät vielä lue. Nappia ei ole, jos tekstille ei ole äänitettä. */
export function Kuuntele({ text, className = '' }: { text: string; className?: string }) {
  const saatavilla = useLuettavissa(text);
  useEffect(() => {
    if (saatavilla) void esilataaPuhe([text], 'ohje', true);
  }, [saatavilla, text]);
  if (!saatavilla) return null;
  return (
    <button type="button" onClick={() => speak(text, true)} className={`mx-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-white/12 px-4 font-semibold matala:min-h-9 matala:text-sm ${className}`}>
      <Icon.sound /> Kuuntele
    </button>
  );
}

export const Pieni = ({ children }: { children: ReactNode }) => <div className="text-lg font-normal text-white/85">{children}</div>;
export const Vihje = ({ children }: { children: ReactNode }) => <p className="text-center text-white/80 matala:text-sm">{children}</p>;

/** Salainen kortti pysyy piilossa, kunnes sitä painaa: vieressä istuva ei näe vahingossa. */
export function Piilokortti({ children, nimi, tiivis = false }: { children: ReactNode; nimi: string; tiivis?: boolean }) {
  const [auki, setAuki] = useState(false);
  return (
    <button type="button" aria-expanded={auki} onClick={() => setAuki(!auki)} className={`kortti flex w-full flex-col items-center justify-center gap-2 p-4 text-center matala:p-2.5 ${tiivis ? 'min-h-20' : 'min-h-60 matala:min-h-44'}`}>
      {auki ? children : <><Ikoni n="padlock" className={tiivis ? 'h-8 w-8' : 'h-16 w-16'} /><span className="text-xl font-extrabold">Näytä {nimi}</span></>}
      <span className="text-sm font-semibold opacity-70">{auki ? 'Piilota painamalla' : 'Varmista, ettei kukaan muu näe'}</span>
    </button>
  );
}

/** Pelaajan valinta. Itseään ei voi valita, ellei omaKay. */
export function Pelaajat({ c, uids, omaKay = false, lisa }: { c: LeiriCtx; uids: string[]; omaKay?: boolean; lisa?: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {uids.filter((u) => omaKay || u !== c.uid).map((u) => (
        <Nappi key={u} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)} className="!px-2"><span className="inline-flex max-w-full items-center justify-center gap-2"><Kasvot id={c.players[u]?.avatar} className="h-[1.9em] w-[1.9em]" /><span className="min-w-0">{c.players[u]?.name}{u === c.uid ? ' (sinä)' : ''}</span></span></Nappi>
      ))}
      {lisa}
    </div>
  );
}

export function Kuvanapit({ c, options, pics, cols = 2 }: { c: LeiriCtx; options: string[]; pics?: string[]; cols?: 1 | 2 }) {
  return (
    <div className={`grid flex-1 content-center gap-3 matala:gap-2 ${cols === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {options.map((o, i) => (
        <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className={pics ? 'min-h-28 flex-col matala:min-h-16 matala:flex-row matala:!gap-2 matala:!px-2 matala:text-left matala:hyphens-auto matala:!text-base max-[359px]:!text-sm' : 'min-h-16 matala:min-h-12'}>
          {pics && <Ikoni n={pics[i]} className="h-16 w-16 shrink-0 matala:h-9 matala:w-9" />}
          <span>{o}</span>
        </Nappi>
      ))}
    </div>
  );
}

/** Kirjoitettaessa näkyy jo lopullinen asu: ensimmäinen kirjain isolla, muut pienellä. */
const samaAsu = (s: string) => {
  const x = s.replace(/^\s+/, '').toLocaleLowerCase('fi');
  return x.charAt(0).toLocaleUpperCase('fi') + x.slice(1);
};

/** Teksti kirjoittamalla tai valmiista paloista (lapset). Palan voi valita yhdellä painalluksella. */
/** Näin paljon ennen ajan loppua keskeneräinen vastaus lähtee itsestään, jotta se ehtii perille. */
const VIIME_HETKI_MS = 900;
/** Aikarajallisessa vaiheessa se, mitä ehdittiin tehdä, lähtee ajan loppuessa. `luonnos` on undefined, jos lähetettävää ei ole. */
export function useAjanLoppu(c: LeiriCtx, luonnos: unknown, lopuksi?: () => void) {
  const lahetetty = useRef(false);
  const nyt = c.aikaa !== undefined && c.aikaa <= VIIME_HETKI_MS && c.canAnswer && (c.sent === undefined || c.sent === null);
  useEffect(() => {
    if (!nyt || lahetetty.current || luonnos === undefined) return;
    lahetetty.current = true;
    lopuksi?.();
    c.send(luonnos);
  }, [nyt, luonnos]); // eslint-disable-line react-hooks/exhaustive-deps
}
export function Tekstikentta({ c, max, vihje, muotoile = false, rivi = false }: { c: LeiriCtx; max: number; vihje: string; muotoile?: boolean; /** kenttä ja nappi vierekkäin */ rivi?: boolean }) {
  const [text, setText] = useState(typeof c.sent === 'string' ? c.sent : '');
  const palat = (c.secret?.palat ?? []) as string[];
  useAjanLoppu(c, text.trim() || undefined);
  return (
    <form
      className={rivi ? 'grid grid-cols-[minmax(0,1fr)_auto] gap-2' : 'flex flex-col gap-3 matala:gap-2'}
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) c.send(text.trim());
      }}
    >
      {palat.length > 0 && (
        <>
          <p className="text-center text-white/75">Valitkaa valmis tai keksikää oma. Näppäimistön mikrofonilla voi sanella.</p>
          <div className="grid grid-cols-2 gap-2">
            {palat.map((p) => (
              <Nappi key={p} disabled={!c.canAnswer} valittu={c.sent === p} onClick={() => { setText(p); if (luettavissa(`${p}.`)) speak(`${p}.`, true); c.send(p); }} className="min-h-16 !text-base">
                {p}
              </Nappi>
            ))}
          </div>
        </>
      )}
      <input
        value={text}
        onChange={(e) => setText((muotoile ? samaAsu(e.target.value) : e.target.value).slice(0, max))}
        maxLength={max}
        placeholder={vihje}
        aria-label={vihje}
        disabled={!c.canAnswer}
        autoComplete="off"
        className={`rounded-xl bg-paperi px-4 text-xl font-bold text-muste shadow-xl ${rivi ? 'h-13 min-w-0' : 'h-16 matala:h-14'}`}
      />
      <button type="submit" disabled={!c.canAnswer || !text.trim()} className="min-h-13 nappi rounded-2xl bg-accent px-4 text-xl font-bold text-muste disabled:opacity-40">
        Lähetä
      </button>
    </form>
  );
}
