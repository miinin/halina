import { useState } from 'react';
import { t } from '../i18n/fi.ts';
import { Avatar, Button } from '../components/ui.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { AVATAR_IDS, NIMI_PITUUS, type OmatTiedot, type PlayerRow } from '../lib/shared.ts';
import { Arkki } from './Arkki.tsx';

export function LapsiKytkin({ value, onChange, lukossa = false }: { value: boolean; onChange: (v: boolean) => void; lukossa?: boolean }) {
  return (
    <label className={`flex min-h-14 items-center gap-3 rounded-xl px-3 py-2 font-bold ${value ? 'bg-accent/20 ring-2 ring-accent' : 'bg-white/10'} ${lukossa ? 'opacity-60' : ''}`}>
      <Ikoni n="kid-slide" className="h-8 w-8 shrink-0" />
      <span className="min-w-0 flex-1 leading-tight">
        {t.join.lapsi}
        <span className="mt-0.5 block text-sm leading-snug font-normal text-white/75">{lukossa ? t.play.lapsiLukossa : t.join.lapsiOhje}</span>
      </span>
      <input type="checkbox" checked={value} disabled={lukossa} onChange={(e) => onChange(e.target.checked)} className="h-6 w-6 shrink-0" />
    </label>
  );
}

/** Nimen, värin ja helpotusten vaihto: omat tai vetäjän korjaamat. */
export function TiedotArkki({ otsikko, me, varatut, tallenna, sulje, peliKesken = false }: { otsikko: string; me: PlayerRow; /** muiden värit */ varatut: string[]; tallenna: (x: OmatTiedot) => void; sulje: () => void; peliKesken?: boolean }) {
  const [nimi, setNimi] = useState(me.name);
  const [lapsi, setLapsi] = useState(!!me.lapsi);
  const [avatar, setAvatar] = useState(me.avatar);
  const valmis = () => {
    const name = nimi.trim();
    if (!name) return;
    const muutos: OmatTiedot = { ...(name !== me.name ? { name } : {}), ...(avatar !== me.avatar ? { avatar } : {}), ...(lapsi !== !!me.lapsi ? { lapsi } : {}) };
    if (Object.keys(muutos).length) tallenna(muutos);
    sulje();
  };
  return (
    <Arkki
      otsikko={otsikko}
      sulje={sulje}
      alaosa={
        <div className="flex gap-2">
          <Button variant="ghost" onClick={sulje}>{t.play.peruuta}</Button>
          <Button className="flex-1" disabled={!nimi.trim()} onClick={valmis}>{t.host.save}</Button>
        </div>
      }
    >
      <form
        className="flex flex-col gap-1"
        onSubmit={(e) => {
          e.preventDefault();
          valmis();
        }}
      >
        <label className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-white/70">{t.join.name}</span>
          <input value={nimi} onChange={(e) => setNimi(e.target.value)} maxLength={NIMI_PITUUS} autoComplete="off" enterKeyHint="done" className="h-14 w-full rounded-xl bg-white px-4 text-2xl font-bold text-ink" />
        </label>
      </form>
      <LapsiKytkin value={lapsi} onChange={setLapsi} lukossa={peliKesken} />
      <fieldset>
        <legend className="mb-1 text-sm font-semibold text-white/70">{t.join.avatar}</legend>
        <div className="grid grid-cols-8 gap-1">
          {AVATAR_IDS.map((id, i) => (
            <button key={id} type="button" aria-label={t.join.vari(i + 1)} aria-pressed={avatar === id} disabled={varatut.includes(id) && id !== me.avatar} onClick={() => setAvatar(id)} className={`grid min-h-11 place-items-center rounded-lg border-2 disabled:opacity-20 ${avatar === id ? 'border-accent' : 'border-transparent'}`}>
              <Avatar id={id} name={nimi} size="sm" />
            </button>
          ))}
        </div>
      </fieldset>
    </Arkki>
  );
}
