import type { Koputtaja } from '../lib/shared.ts';
import { t } from '../i18n/fi.ts';
import { Icon } from './icons.tsx';

/** Huoneen ovi: yksi painallus avaa tai sulkee sen. Sama nappi televisiossa ja vetäjän puhelimessa. */
export const OviNappi = ({ kiinni, vaihda, className = '' }: { kiinni: boolean; vaihda: (kiinni: boolean) => void; className?: string }) => (
  <button type="button" data-testid="ovi" onClick={() => vaihda(!kiinni)} className={`flex min-h-12 items-center gap-2 rounded-xl px-3 py-1 text-left leading-tight ${kiinni ? 'bg-accent text-muste' : 'bg-white/12 text-white'} ${className}`}>
    {kiinni ? <Icon.oviKiinni /> : <Icon.oviAuki />}
    <span><b className="block whitespace-nowrap">{kiinni ? t.ovi.kiinni : t.ovi.auki}</b><span className="text-sm whitespace-nowrap underline underline-offset-3">{kiinni ? t.ovi.avaa : t.ovi.sulje}</span></span>
  </button>
);

/** Oven takana odottavat: ensimmäinen näkyy nimellä, muut lukuna. */
export function Koputukset({ koputtajat, paasta, hylkaa, className = '' }: { koputtajat: Koputtaja[]; paasta: (uid: string) => void; hylkaa: (uid: string) => void; className?: string }) {
  const [eka] = koputtajat;
  if (!eka) return null;
  const muita = koputtajat.length - 1;
  return (
    <section role="status" aria-label={t.ovi.ovella} data-testid="koputus" className={`flex flex-col gap-1.5 rounded-xl bg-paperi p-2 text-muste ${className}`}>
      <p className="flex min-w-0 items-center gap-2 px-1 leading-tight">
        <Icon.oviKiinni /><span className="min-w-0 truncate"><b>{eka.name}</b> {t.ovi.koputtaa}</span>
        {muita > 0 && <span className="shrink-0 text-sm font-bold">{t.ovi.muita(muita)}</span>}
      </p>
      <div className="flex gap-1.5 font-extrabold">
        <button type="button" onClick={() => paasta(eka.uid)} className="min-h-11 min-w-0 flex-1 rounded-lg bg-ink px-3 text-white">{t.ovi.paasta}</button>
        <button type="button" onClick={() => hylkaa(eka.uid)} className="min-h-11 min-w-0 flex-1 rounded-lg bg-muste/12 px-3">{t.ovi.ei}</button>
        {muita > 0 && <button type="button" onClick={() => hylkaa('*')} className="min-h-11 min-w-0 flex-1 rounded-lg bg-muste/12 px-2 leading-tight">{t.ovi.eiKaikille}</button>}
      </div>
    </section>
  );
}
