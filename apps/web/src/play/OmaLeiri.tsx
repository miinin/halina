import { useEffect, useState } from 'react';
import type { Level } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Ikoni, Nappi, Teltta } from '../leiri/osat.tsx';
import { joukkue, kaikkiLeirit, NIMI_MAX, onVari, type JoukkueRow, type Joukkueet } from '../lib/joukkueet.ts';
import type { PlayerRow } from '../lib/shared.ts';

/** Leirin valinta värin mukaan. Näyttää leirien itse valitsemat nimet. */
export function LeiriValinta({ value, onChange, joukkueet, otsikko }: { value: string | undefined; onChange: (id: string) => void; joukkueet: Joukkueet | null | undefined; otsikko: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-white/75">{otsikko}</legend>
      <div className="grid grid-cols-3 gap-2">
        {kaikkiLeirit(joukkueet).map((x) => {
          const taso = joukkueet?.[x.id]?.taso;
          return (
            <button
              key={x.id}
              type="button"
              aria-pressed={value === x.id}
              onClick={() => onChange(x.id)}
              className={`flex min-h-20 min-w-0 flex-col items-center justify-center gap-1 rounded-xl border-4 bg-white/10 px-1 py-1.5 text-sm leading-tight font-bold matala:min-h-16 matala:gap-0.5 matala:py-1 ${value === x.id ? '' : 'border-transparent'}`}
              style={value === x.id ? { borderColor: x.color } : undefined}
            >
              <Teltta color={x.color} size={30} />
              <span className="w-full text-center break-words">{x.name}</span>
              {taso && <span className="text-xs font-semibold text-white/70">{taso === 'kids' ? t.host.lapset : t.host.aikuiset}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Aulassa: oman leirin nimi, lapset vai aikuiset, leiriläiset ja leirin vaihto. */
export function OmaLeiri({
  me, players, joukkueet, vaihdaLeiri, muokkaa,
}: {
  me: PlayerRow;
  players: Record<string, PlayerRow>;
  joukkueet: Joukkueet | null | undefined;
  vaihdaLeiri: (team: string) => void;
  muokkaa: (row: JoukkueRow) => void;
}) {
  const id = onVari(me.team) ? me.team : null;
  const l = id ? joukkue(id, joukkueet) : null;
  const taso = id ? joukkueet?.[id]?.taso : undefined;
  const [nimi, setNimi] = useState(l?.name ?? '');
  const [muokkaus, setMuokkaus] = useState(false);
  const [vaihto, setVaihto] = useState(false);
  // toisen leiriläisen tekemä muutos näkyy, kun omaa muokkausta ei ole kesken
  useEffect(() => {
    if (!muokkaus) setNimi(l?.name ?? '');
  }, [l?.name, muokkaus]);
  const tallenna = () => {
    setMuokkaus(false);
    const n = nimi.trim().slice(0, NIMI_MAX);
    if (n && n !== l?.name) muokkaa({ nimi: n });
    else setNimi(l?.name ?? '');
  };
  const kaverit = Object.values(players).filter((p) => p.team === id && p.name !== me.name);

  return (
    <div className="flex w-full flex-col gap-4 text-left text-base font-normal matala:gap-2.5">
      {l && (
        <section className="flex flex-col gap-3 rounded-2xl bg-black/35 p-3 matala:gap-2 matala:p-2.5" style={{ boxShadow: `inset 0 0 0 3px ${l.color}` }}>
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              tallenna();
              (document.activeElement as HTMLElement | null)?.blur();
            }}
          >
            <Teltta color={l.color} size={36} />
            <label className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-white/70">{t.play.leirinNimi}</span>
              <input
                value={nimi}
                maxLength={NIMI_MAX}
                onFocus={() => setMuokkaus(true)}
                onChange={(e) => setNimi(e.target.value)}
                onBlur={tallenna}
                enterKeyHint="done"
                className="w-full min-w-0 rounded-lg bg-white/12 px-2 py-1.5 text-xl font-extrabold"
                style={{ color: l.color }}
              />
            </label>
          </form>
          <div className="flex flex-col gap-2">
            <div className={`font-bold ${taso ? '' : 'text-accent'}`}>{taso ? t.play.keitaOlette : t.play.valitkaaTaso}</div>
            <div className="grid grid-cols-2 gap-2">
              {(['kids', 'adults'] as Level[]).map((x) => (
                <Nappi key={x} valittu={taso === x} onClick={() => muokkaa({ taso: x })} className="min-w-0 !px-2" aria-label={x === 'kids' ? t.play.olemmeLapsia : t.play.olemmeAikuisia}>
                  <Ikoni n={x === 'kids' ? 'kid-slide' : 'beard'} className="h-7 w-7 shrink-0" />
                  {x === 'kids' ? t.host.lapset : t.host.aikuiset}
                </Nappi>
              ))}
            </div>
            <p className="text-sm text-white/75">{t.host.tasoOhje}</p>
          </div>
          {kaverit.length > 0 && <p className="text-sm text-white/80">{t.play.leirissa(kaverit.map((p) => p.name).join(', '))}</p>}
        </section>
      )}
      {/* leirin vaihto on harvinaista: värit näkyvät heti vain, jos leiriä ei ole vielä valittu */}
      {l && !vaihto ? (
        <button type="button" onClick={() => setVaihto(true)} className="mx-auto min-h-11 rounded-full bg-white/10 px-4 text-sm font-bold">{t.play.vaihdaLeiri}</button>
      ) : (
        <LeiriValinta value={id ?? undefined} onChange={(x) => { vaihdaLeiri(x); setVaihto(false); }} joukkueet={joukkueet} otsikko={l ? t.play.vaihdaLeiri : t.play.valitseLeiri} />
      )}
    </div>
  );
}
