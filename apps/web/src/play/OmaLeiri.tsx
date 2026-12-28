import { useEffect, useState } from 'react';
import type { Team } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Paita } from '../leiri/osat.tsx';
import { joukkue, NIMI_MAX, TIIMEJA_ENINTAAN, VARIT, type Joukkueet } from '../lib/joukkueet.ts';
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
      <Paita color={leiri.color} size={42} />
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

/** Aulassa ennen tiimipeliä: oma tiimi, sen nimi ja jäsenet. Tiimiä voi vaihtaa itse. */
export function OmaLeiri({ leiri, uid, players, nimea, joukkueet, vaihda }: { leiri: Team; uid: string; players: Record<string, PlayerRow>; nimea: (nimi: string) => void; joukkueet?: Joukkueet | null; vaihda?: (id: string) => void }) {
  const [auki, setAuki] = useState(false);
  const koko = (id: string) => Object.values(players).filter((p) => p.team === id).length;
  // muut tiimit, joissa on pelaajia, ja vapaat paidat uutta tiimiä varten
  const muut = VARIT.filter((v) => v.id !== leiri.id && koko(v.id));
  const vapaat = VARIT.filter((v) => !koko(v.id));
  const uusia = VARIT.length - vapaat.length < TIIMEJA_ENINTAAN;
  const kaverit = Object.entries(players).filter(([u, p]) => p.team === leiri.id && u !== uid).map(([, p]) => p.name);
  return (
    <section aria-label={t.play.omaLeiri} className="flex w-full flex-col gap-2 rounded-2xl bg-black/35 p-3 text-left text-base font-normal" style={{ boxShadow: `inset 0 0 0 3px ${leiri.color}` }}>
      <div className="text-sm font-semibold text-white/75">{t.play.omaLeiri}</div>
      <LeirinNimi leiri={leiri} tallenna={nimea} />
      {kaverit.length > 0 && <p className="text-sm text-white/80">{t.play.leirissa(kaverit.join(', '))}</p>}
      {vaihda && (
        <button type="button" aria-expanded={auki} onClick={() => setAuki(!auki)} className="min-h-11 self-start rounded-xl bg-white/12 px-3 font-bold">{t.play.vaihdaLeiri}</button>
      )}
      {vaihda && auki && (
        <ul className="flex flex-col gap-1.5">
          {muut.map((v) => (
            <li key={v.id}>
              <button type="button" onClick={() => { vaihda(v.id); setAuki(false); }} className="flex min-h-12 w-full items-center gap-2.5 rounded-xl bg-white/10 px-3 text-left font-bold">
                <Paita color={v.color} size={34} />
                <span className="min-w-0 flex-1 truncate" style={{ color: v.color }}>{joukkue(v.id, joukkueet).name}</span>
                <span className="truncate text-sm font-normal text-white/75">{Object.values(players).filter((p) => p.team === v.id).map((p) => p.name).join(', ')}</span>
              </button>
            </li>
          ))}
          {uusia && (
            <li className="rounded-xl bg-white/10 p-2">
              <span className="block px-1 text-sm font-bold">{t.play.uusiTiimi}</span>
              <span className="flex flex-wrap gap-1.5 pt-1">
                {vapaat.map((v) => (
                  <button key={v.id} type="button" onClick={() => { vaihda(v.id); setAuki(false); }} aria-label={`${t.play.uusiTiimi}: ${v.nimi}`} title={v.nimi} className="grid h-12 w-12 place-items-center rounded-lg bg-black/25 hover:bg-white/15">
                    <Paita color={v.color} size={42} />
                  </button>
                ))}
              </span>
            </li>
          )}
        </ul>
      )}
    </section>
  );
}
