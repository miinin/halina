import { luettele } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { useIkkuna } from '../lib/ikkuna.ts';
import type { OmaIltaMuisto, Uni } from '../lib/shared.ts';
import { Avatar, Button, Pop } from '../components/ui.tsx';
import { Kuva } from './kuvat.tsx';
import { Ikoni } from './osat.tsx';
import { PYSTYKUVA, taustakuva, usePysty } from './taustat.ts';

/** Lapset nukkumaan: hyvän yön toivotus televisiossa ja lapsen omassa puhelimessa. */

/** Avoin taivas kuvassa mansikkaniemi (1280 × 720): puiden päällä ei ole tähtiä. */
const TAHDET = [[492, 34], [530, 92], [566, 20], [598, 128], [548, 168], [636, 58], [676, 22], [668, 206], [612, 236], [742, 38], [784, 138], [806, 66], [838, 186], [872, 24], [896, 112], [934, 58], [962, 204], [560, 262], [748, 252], [884, 256]] as const;

/** Mansikkaniemi kuutamolla: sama järvikuva yön väreissä. */
export function YoMaisema({ himmea = 0, kuu: [kx, ky] = [905, 118] }: { himmea?: number; /** kuun paikka kuvassa */ kuu?: readonly [number, number] }) {
  const pysty = usePysty() ? taustakuva('mansikkaniemi-pysty') : undefined;
  const kuva = pysty ?? taustakuva('mansikkaniemi');
  return (
    <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="yo-taivas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d2036" /><stop offset=".6" stopColor="#2c4c66" /><stop offset="1" stopColor="#0f2233" /></linearGradient>
        <radialGradient id="yo-kuu"><stop offset="0" stopColor="#fff3cf" stopOpacity=".5" /><stop offset=".4" stopColor="#fff3cf" stopOpacity=".14" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1280" height="720" fill="#10253a" />
      {kuva && <image href={kuva} {...(pysty ? PYSTYKUVA : { width: 1280, height: 720 })} preserveAspectRatio="xMidYMid slice" style={{ filter: 'saturate(.5) brightness(.62)' }} />}
      <rect width="1280" height="720" fill="url(#yo-taivas)" style={{ mixBlendMode: 'multiply' }} opacity=".92" />
      <rect width="1280" height="720" fill="#0d2540" opacity=".28" />
      <g fill="#fff6df">{TAHDET.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.2 + (i % 3) * 0.7} opacity={0.9 - (i % 4) * 0.12} className={i % 3 ? undefined : 'tuike'} style={{ animationDelay: `${-i * 0.7}s` }} />)}</g>
      <g transform={`translate(${kx} ${ky})`}>
        <circle r="190" fill="url(#yo-kuu)" />
        <circle r="38" fill="#fff3cf" />
        <g fill="#e6d3a2" opacity=".7"><circle cx="-12" cy="-10" r="7" /><circle cx="12" cy="10" r="10" /><circle cx="6" cy="-22" r="4.500" /></g>
      </g>
      {/* kuunsilta järvellä */}
      <g fill="#fff3cf" className="valke">{[34, 58, 46, 80, 62, 96, 70].map((w, i) => <rect key={i} x={kx - w / 2 + (i % 2 ? 9 : -7)} y={530 + i * 13} width={w} height="2.500" rx="1.250" opacity={0.42 - i * 0.045} />)}</g>
      {himmea > 0 && <rect width="1280" height="720" fill="#081521" opacity={himmea} />}
    </svg>
  );
}

const Muistorivi = ({ m }: { m: OmaIltaMuisto }) => {
  const x = t.muistot[m.id];
  if (!x) return null;
  return (
    <span className="flex items-center gap-3 text-left">
      <Ikoni n={x.kuva} className="h-10 w-10 shrink-0" />
      <span className="min-w-0 leading-tight"><b className="block text-lg">{x.nimi}</b><span className="block text-base font-semibold opacity-85">{m.teksti ? `”${m.teksti}”` : x.miksi(m.n)}</span></span>
    </span>
  );
};

/** Lapsen puhelin: oma loppukuva, joka jää ruudulle. */
export function HyvaaYota({ uni }: { uni: Uni }) {
  return (
    <main data-testid="hyvaa-yota" className="relative isolate mx-auto flex min-h-full max-w-md flex-col items-center justify-center gap-5 px-5 py-8 text-center matala:gap-3 matala:py-4">
      <div className="fixed inset-0 -z-10"><YoMaisema himmea={0.2} kuu={[738, 88]} /></div>
      <Kuva n="sanky" ikoni="bed" className="h-44 w-auto drop-shadow-2xl matala:h-28" ikoniin="h-28 w-28" />
      <div role="status" className="flex flex-col items-center gap-2">
        <h1 className="varjo font-display text-4xl leading-tight font-extrabold text-balance break-words matala:text-3xl">{t.yo.toivotus(uni.nimi)}</h1>
        <p className="varjo text-xl leading-snug font-semibold text-balance">{t.yo.lapselle}</p>
      </div>
      <section className="kortti flex w-full flex-col gap-3 p-4">
        <h2 className="flex items-center justify-center gap-2.5 text-xl font-extrabold"><Avatar id={uni.avatar} name={uni.nimi} />{uni.pelit ? t.yo.pelit(uni.pelit) : t.yo.kiitos}</h2>
        {uni.muistot.map((m) => <Muistorivi key={m.id} m={m} />)}
      </section>
    </main>
  );
}

/** Televisio: toivotus kaikille lapsille yhdessä. Sulkeutuu napista tai kun seuraava peli valitaan. */
export function HyvaaYotaTv({ lapset, sulje }: { lapset: Uni[]; sulje: () => void }) {
  const ikkuna = useIkkuna<HTMLDivElement>(sulje);
  return (
    <div ref={ikkuna} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="hyvaa-yota-otsikko" data-testid="hyvaa-yota-tv" className="fixed inset-0 isolate z-40 flex flex-col items-center justify-center gap-[3vh] overflow-y-auto bg-ink p-[3vw] text-center outline-none">
      <div className="absolute inset-0 -z-10"><YoMaisema himmea={0.12} /></div>
      <Kuva n="sanky" ikoni="bed" className="h-[22vh] w-auto drop-shadow-2xl" ikoniin="h-[16vh] w-[16vh]" />
      <div className="flex flex-col gap-3">
        <h1 id="hyvaa-yota-otsikko" className="varjo font-display text-5xl leading-tight font-extrabold text-balance lg:text-7xl">{t.yo.toivotus(luettele(lapset.map((x) => x.nimi)))}</h1>
        <p className="varjo text-2xl font-semibold text-balance lg:text-3xl">{t.yo.kaikille}</p>
      </div>
      <ul className="flex w-full max-w-[110rem] flex-wrap items-stretch justify-center gap-4">
        {lapset.map((x, i) => (
          <li key={i} className="flex w-full max-w-md min-w-72 flex-1">
            <Pop delay={0.2 + i * 0.12} className="flex min-w-0 flex-1">
              <div className="kortti flex min-w-0 flex-1 flex-col justify-center gap-3 p-4">
                <span className="flex items-center gap-3 text-left"><Avatar id={x.avatar} name={x.nimi} size="lg" /><span className="min-w-0 leading-tight"><b className="block truncate text-2xl font-extrabold">{x.nimi}</b><span className="text-lg font-semibold opacity-80">{x.pelit ? t.yo.pelit(x.pelit) : t.yo.kiitos}</span></span></span>
                {x.muistot.at(-1) && <Muistorivi m={x.muistot.at(-1)!} />}
              </div>
            </Pop>
          </li>
        ))}
      </ul>
      <Button className="min-h-16 px-10 text-2xl" onClick={sulje}>{t.yo.jatketaan}</Button>
    </div>
  );
}
