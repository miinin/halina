import { tekstinVari } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { t } from '../i18n/fi.ts';
import { HAHMOJA_ON, hahmokuva, HAHMOT } from '../lib/hahmot.ts';
import { AVATAR_IDS, AVATARS } from '../lib/shared.ts';

/** Oman hahmon valinta. Toisen pelaajan hahmoa ei voi ottaa. Jos hahmokuvia ei ole, valitaan pelkkä väri. */
export function HahmoValinta({ valittu, varatut, valitse, tiivis = false }: { valittu: string; varatut: string[]; valitse: (id: string) => void; tiivis?: boolean }) {
  const ids = HAHMOJA_ON ? Object.keys(HAHMOT) : AVATAR_IDS;
  return (
    <div data-testid="hahmot" className={`grid ${HAHMOJA_ON ? `grid-cols-5 ${tiivis ? 'gap-1' : 'gap-1.5'}` : 'grid-cols-7 gap-1'}`}>
      {ids.map((id, i) => {
        const oma = valittu === id;
        return (
          <button key={id} type="button" aria-label={HAHMOJA_ON ? HAHMOT[id].nimi : t.join.vari(i + 1)} aria-pressed={oma} disabled={!oma && varatut.includes(id)} onClick={() => valitse(id)} className={`grid min-h-11 min-w-0 place-items-center rounded-xl disabled:opacity-20 ${HAHMOJA_ON ? 'aspect-square p-0.5' : ''} ${oma ? 'bg-accent' : ''}`}>
            {HAHMOJA_ON ? (
              <span className="grid h-full w-full place-items-center rounded-[.6rem]" style={{ background: AVATARS[id] }}><img src={hahmokuva(id)} alt="" draggable={false} className="h-[90%] w-[90%] object-contain" /></span>
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: AVATARS[id], color: tekstinVari(AVATARS[id]) }}>{oma && <Icon.check />}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
