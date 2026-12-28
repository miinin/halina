import { luettele, type Muisto, type Player } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { AVATARS } from '../lib/shared.ts';
import { Pop } from '../components/ui.tsx';
import { Ikoni } from './osat.tsx';

/** Illan muistot lopputulosten alla: enintään neljä pientä kunniamainintaa. */
export function Muistot({ muistot, players }: { muistot?: Muisto[]; players: Record<string, Player> }) {
  if (!muistot?.length) return null;
  return (
    <section aria-label={t.muistotOtsikko} data-testid="muistot" className="relative mx-auto w-full max-w-[100rem]">
      <ul className="flex items-stretch justify-center gap-3 @3xl:gap-4">
        {muistot.map((m, i) => {
          const x = t.muistot[m.id];
          return (
            <li key={m.id} className="flex min-w-0 max-w-md flex-1">
              <Pop delay={0.5 + i * 0.12} className="flex min-w-0 flex-1">
                <div className="kortti flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5 @3xl:gap-4 @3xl:px-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full @3xl:h-20 @3xl:w-20" style={{ background: AVATARS[players[m.uids[0]]?.avatar] ?? '#ffb931' }}>
                    <Ikoni n={x.kuva} className="h-9 w-9 text-white @3xl:h-13 @3xl:w-13" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm leading-tight font-bold opacity-80 @3xl:text-lg">{x.nimi}</span>
                    <span className={`line-clamp-2 leading-tight font-extrabold ${m.uids.length > 1 ? 'text-base @3xl:text-2xl' : 'text-lg @3xl:text-3xl'}`}>{luettele(m.uids.map((u) => players[u]?.name))}</span>
                    <span className="line-clamp-2 text-sm leading-tight font-semibold @3xl:text-lg">{m.teksti ? `”${m.teksti}”` : x.miksi(m.n)}</span>
                  </span>
                </div>
              </Pop>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Oma muisto puhelimessa lopputulosten alla. */
export function OmaMuisto({ muistot, uid }: { muistot?: Muisto[]; uid: string }) {
  const m = muistot?.find((x) => x.uids.includes(uid));
  if (!m) return null;
  const x = t.muistot[m.id];
  return (
    <div className="kortti mt-2 flex w-full items-center gap-3 p-3 text-left text-base">
      <Ikoni n={x.kuva} className="h-12 w-12 shrink-0" />
      <span className="min-w-0 leading-tight"><span className="block text-lg font-extrabold">{x.nimi}</span><span className="font-semibold">{m.teksti ? `”${m.teksti}”` : x.miksi(m.n)}</span></span>
    </div>
  );
}
