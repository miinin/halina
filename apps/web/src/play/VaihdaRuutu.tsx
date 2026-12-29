import { useEffect, useState } from 'react';
import { ref, update, type Database } from 'firebase/database';
import { paths, SIIRTO_VOIMASSA_MS, type SiirtoRow } from '../lib/room.ts';
import { varise } from '../lib/mukavuus.ts';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Arkki } from './Arkki.tsx';

/** Ohje: miten peli jatkuu toisella koneella. */
export const VaihdaRuutuOhje = ({ code, sulje }: { code: string; sulje: () => void }) => (
  <Arkki otsikko={t.siirto.vaihda} sulje={sulje}>
    <ol className="flex flex-col gap-3 text-lg leading-snug">
      {t.siirto.vaiheet(location.host).map((x, i) => (
        <li key={i} className="flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent font-extrabold text-ink">{i + 1}</span>
          <span className="pt-0.5">{x}</span>
        </li>
      ))}
    </ol>
    <p className="rounded-2xl bg-white/8 p-4 text-center"><span className="block text-sm font-semibold text-white/80">{t.join.code}</span><span className="font-display text-5xl leading-tight font-extrabold tracking-[0.1em] text-accent">{code}</span></p>
    <p className="text-white/80">{t.siirto.pisteetTallessa}</p>
  </Arkki>
);

/** Nappien esto hetkeksi: kysymys voi tulla juuri, kun sormi on menossa vastausnappiin. */
const SUOJA_MS = 700;

/** Toinen ruutu pyytää peliä itselleen. Näytetään vetäjälle (tai muille, jos vetäjän puhelin on kiinni). */
export function SiirtoKysely({ db, code, siirto, nyt }: { db: Database; code: string; siirto: SiirtoRow; nyt: number }) {
  const [valmis, setValmis] = useState(false);
  const [virhe, setVirhe] = useState(false);
  useEffect(() => {
    varise([90, 70, 90]);
    const id = setTimeout(() => setValmis(true), SUOJA_MS);
    return () => clearTimeout(id);
  }, []);
  if (siirto.vastaus || nyt - siirto.at > SIIRTO_VOIMASSA_MS) return null;
  const vastaa = (kylla: boolean) => {
    setVirhe(false);
    void update(ref(db), {
      ...(kylla ? { [`${paths.code(code)}/hostUid`]: siirto.uid } : {}),
      [`${paths.siirto(code)}/vastaus`]: kylla ? 'kylla' : 'ei',
    }).catch(() => setVirhe(true));
  };
  return (
    <Arkki
      otsikko={t.siirto.kysymys}
      sulje={() => {}}
      alaosa={
        <div className="flex flex-col gap-3">
          <Button disabled={!valmis} onClick={() => vastaa(true)} className="min-h-14 text-xl">{t.siirto.kylla}</Button>
          <Button variant="ghost" disabled={!valmis} onClick={() => vastaa(false)}>{t.siirto.ei}</Button>
        </div>
      }
    >
      <p className="text-lg leading-snug">{t.siirto.tarkistaLuku}</p>
      <p className="text-center font-display text-7xl leading-none font-extrabold text-accent tabular-nums">{siirto.numero}</p>
      {virhe && <p role="alert" className="rounded-xl bg-accent2 p-3 font-bold text-ink">{t.siirto.virhe}</p>}
    </Arkki>
  );
}
