import { useEffect, useState } from 'react';
import type { Team } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Teltta } from '../leiri/osat.tsx';
import { NIMI_MAX } from '../lib/joukkueet.ts';
import type { PlayerRow } from '../lib/shared.ts';

/** Leirin nimi, jonka voi kirjoittaa uudelleen. Muiden tekemä muutos näkyy, kun omaa muokkausta ei ole kesken. */
export function LeirinNimi({ leiri, tallenna }: { leiri: Team; tallenna: (nimi: string) => void }) {
  const [nimi, setNimi] = useState(leiri.name);
  const [muokkaus, setMuokkaus] = useState(false);
  useEffect(() => {
    if (!muokkaus) setNimi(leiri.name);
  }, [leiri.name, muokkaus]);
  const valmis = () => {
    setMuokkaus(false);
    const n = nimi.trim().slice(0, NIMI_MAX);
    if (n && n !== leiri.name) tallenna(n);
    else setNimi(leiri.name);
  };
  return (
    <form
      className="flex min-w-0 flex-1 items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
      }}
    >
      <Teltta color={leiri.color} size={32} />
      <input
        value={nimi}
        maxLength={NIMI_MAX}
        aria-label={t.play.leirinNimi}
        onFocus={() => setMuokkaus(true)}
        onChange={(e) => setNimi(e.target.value)}
        onBlur={valmis}
        enterKeyHint="done"
        className="w-full min-w-0 flex-1 rounded-lg bg-white/12 px-2 py-1.5 text-lg font-extrabold"
        style={{ color: leiri.color }}
      />
    </form>
  );
}

/** Aulassa ennen leirien kisaa: oma leiri, sen nimi ja leiriläiset. Jaon tekee peli, ja vetäjä voi muuttaa sitä. */
export function OmaLeiri({ leiri, uid, players, nimea }: { leiri: Team; uid: string; players: Record<string, PlayerRow>; nimea: (nimi: string) => void }) {
  const kaverit = Object.entries(players).filter(([u, p]) => p.team === leiri.id && u !== uid).map(([, p]) => p.name);
  return (
    <section aria-label={t.play.omaLeiri} className="flex w-full flex-col gap-2 rounded-2xl bg-black/35 p-3 text-left text-base font-normal" style={{ boxShadow: `inset 0 0 0 3px ${leiri.color}` }}>
      <div className="text-sm font-semibold text-white/75">{t.play.omaLeiri}</div>
      <LeirinNimi leiri={leiri} tallenna={nimea} />
      {kaverit.length > 0 && <p className="text-sm text-white/80">{t.play.leirissa(kaverit.join(', '))}</p>}
    </section>
  );
}
