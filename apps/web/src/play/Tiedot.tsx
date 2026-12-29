import { useState, type ReactNode } from 'react';
import { t } from '../i18n/fi.ts';
import { Button, Varmistus } from '../components/ui.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { HAHMOJA_ON } from '../lib/hahmot.ts';
import { NIMI_PITUUS, type OmatTiedot, type PlayerRow } from '../lib/shared.ts';
import { Arkki } from './Arkki.tsx';
import { HahmoValinta } from './HahmoValinta.tsx';

export function LapsiKytkin({ value, onChange, lukossa = false }: { value: boolean; onChange: (v: boolean) => void; lukossa?: boolean }) {
  return (
    <label className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 font-bold ${value ? 'bg-accent/20 ring-2 ring-accent' : 'bg-white/10'} ${lukossa ? 'opacity-60' : ''}`}>
      <Ikoni n="kid-slide" className="h-8 w-8 shrink-0" />
      <span className="min-w-0 flex-1 leading-tight">
        {t.join.lapsi}
        <span className="mt-0.5 block text-sm leading-snug font-normal text-white/75">{lukossa ? t.play.lapsiLukossa : t.join.lapsiOhje}</span>
      </span>
      <input type="checkbox" checked={value} disabled={lukossa} onChange={(e) => onChange(e.target.checked)} className="kytkin" />
    </label>
  );
}

/** Nimen, hahmon ja helpotusten vaihto: omat tai vetäjän korjaamat. */
export function TiedotArkki({ otsikko, me, varatut, tallenna, sulje, peliKesken = false, poistu, tiimi, lisat, myosTallenna }: { /** vetäjälle: tiimin valinta, muut toiminnot ja niiden tallennus */ tiimi?: ReactNode; lisat?: ReactNode; myosTallenna?: () => void; otsikko: string; me: PlayerRow; /** muiden hahmot */ varatut: string[]; tallenna: (x: OmatTiedot) => void; sulje: () => void; peliKesken?: boolean; /** pelaaja lähtee huoneesta ja hänen tietonsa poistuvat */ poistu?: () => void }) {
  const [nimi, setNimi] = useState(me.name);
  const [lapsi, setLapsi] = useState(!!me.lapsi);
  const [avatar, setAvatar] = useState(me.avatar);
  const valmis = () => {
    const name = nimi.trim();
    if (!name) return;
    const muutos: OmatTiedot = { ...(name !== me.name ? { name } : {}), ...(avatar !== me.avatar ? { avatar } : {}), ...(lapsi !== !!me.lapsi ? { lapsi } : {}) };
    if (Object.keys(muutos).length) tallenna(muutos);
    myosTallenna?.();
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
      {tiimi}
      {lisat}
      <LapsiKytkin value={lapsi} onChange={setLapsi} lukossa={peliKesken} />
      <fieldset>
        <legend className="mb-1 text-sm font-semibold text-white/70">{HAHMOJA_ON ? t.join.hahmo : t.join.avatar}</legend>
        <HahmoValinta valittu={avatar} varatut={varatut} valitse={setAvatar} />
      </fieldset>
      {poistu && (
        <div className="flex flex-col gap-2 border-t border-white/15 pt-3">
          <p className="text-sm leading-snug text-white/80">{t.play.poistuOhje} <a href="/tietosuoja" target="_blank" className="inline-block py-1 font-bold underline underline-offset-4">{t.tietosuoja.linkki}</a></p>
          <Varmistus onClick={poistu} varmista={t.play.poistuVarmista}>{t.play.poistu}</Varmistus>
        </div>
      )}
    </Arkki>
  );
}
