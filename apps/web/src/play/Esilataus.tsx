import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { esilataaKuvat, ESILATAUS_ON, KUVIA_MT, useEsilataus } from '../lib/esilataus.ts';

/** Pelin kuvien lataus valmiiksi. `hiljaa`: aikaisemmin ladatuista kuvista ei kerrota (aulassa tila on kortilla). */
export function Esilataus({ hiljaa = false }: { hiljaa?: boolean }) {
  const { tila, osuus } = useEsilataus();
  if (!ESILATAUS_ON || (hiljaa && tila === 'valmis' && !osuus)) return null;
  if (tila === 'valmis') return <p role="status" className="flex items-center gap-2 font-semibold text-white/85"><span className="text-good [&_svg]:h-5 [&_svg]:w-5"><Icon.check /></span>{t.esilataus.valmis}</p>;
  if (tila === 'kesken') {
    const pros = Math.round(osuus * 100);
    return (
      <div className="flex w-full flex-col gap-1.5 text-left text-sm font-semibold text-white/85">
        <span className="flex justify-between gap-3"><span>{t.esilataus.kesken}</span><span className="tabular-nums">{pros} %</span></span>
        <span role="progressbar" aria-label={t.esilataus.kesken} aria-valuenow={pros} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${pros}%` }} /></span>
      </div>
    );
  }
  return (
    <button type="button" onClick={() => void esilataaKuvat()} className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-white/10 px-3.5 py-2 text-left text-sm leading-snug font-semibold">
      <span>{tila === 'katkesi' ? t.esilataus.katkesi : t.esilataus.lataa}{!hiljaa && tila === 'ei' && <span className="mt-0.5 block font-normal text-white/75">{t.esilataus.ohje}</span>}</span>
      <span className="shrink-0 text-white/75">{t.esilataus.koko(KUVIA_MT)}</span>
    </button>
  );
}
