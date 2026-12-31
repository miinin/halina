import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { t } from '../i18n/fi.ts';
import { vertaa, type Vastattu } from '../lib/vertailu.ts';
import { Ikoni, Kartta, karttaKoko, karttaPiste, leiritOf, Nasta, Nousu } from './osat.tsx';
import { luku, Rasti } from './palikat.tsx';
import { Tayttokuva, type LeiriCtx } from './puhelinosat.tsx';
import { Saunamittari } from './saunamittari.tsx';

/** Paljastus puhelimessa: omat pisteet, oikea vastaus ja oma vastaus. */

const OIKEA = '#7fe0a8';
const s = t.vertailu;

/** Televisio paljastaa ensin: puhelin ei saa kertoa vastausta ennen sitä. */
const VIIVE: Record<string, number> = { 'l-lahin-reveal': 1.1, 'l-valhe-reveal': 1.3 };
const Paljastus = ({ kind, className, children }: { kind: string; className: string; children: ReactNode }) => (
  <motion.div data-testid="oma-vastaus" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: VIIVE[kind] ?? 0.4, duration: 0.25 }} className={className}>{children}</motion.div>
);

/** Pisin sana ratkaisee koon: selain ei osaa tavuttaa suomea, eikä sana saa katketa kesken. */
const koko = (x: string) => {
  const sana = Math.max(...x.split(/[\s-]/).map((y) => y.length));
  return sana > 15 ? 'text-sm' : sana > 12 ? 'text-base' : sana > 10 || x.length > 24 ? 'text-lg matala:text-base' : x.length > 10 ? 'text-xl matala:text-lg' : 'text-2xl matala:text-xl';
};
function Kortti({ otsikko, x, hyva, vaalea, testi }: { otsikko: string; x: Vastattu | null; /** vihreä kehys ja väkänen */ hyva: boolean; vaalea: boolean; testi: string }) {
  return (
    <section data-testid={testi} className="row-span-2 grid min-w-0 grid-rows-subgrid justify-items-center gap-0">
      <h3 className={`z-10 -mb-3.5 flex self-end max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-center text-sm leading-tight font-extrabold shadow-md ${hyva ? 'bg-good text-muste' : 'bg-ink2 text-white'}`}>{hyva && <Rasti className="h-4 w-4" />}<span className="min-w-0 break-words">{otsikko}</span></h3>
      <div className={`flex min-h-44 w-full flex-col items-center justify-center gap-1.5 rounded-2xl px-2 pt-5 pb-3 text-center matala:min-h-24 ${vaalea ? 'kortti' : 'bg-black/45'} ${hyva ? 'outline-4 outline-good' : ''}`}>
        {x?.kuva && <Ikoni n={x.kuva} className="h-20 w-20 matala:h-10 matala:w-10" />}
        <span className={`max-w-full leading-tight font-extrabold text-balance break-words hyphens-auto ${x ? koko(x.teksti) : 'text-lg text-white/75'}`}>{x ? x.teksti : s.eiVastausta}</span>
        {x?.lisa && <span className="text-base leading-tight font-semibold opacity-85">{x.lisa}</span>}
      </div>
    </section>
  );
}

function KarttaVertailu({ c }: { c: LeiriCtx }) {
  const { view: v } = c;
  const map = v.map as string;
  const oma = ((v.merkit ?? []) as { uid: string; at: [number, number]; km: number }[]).find((m) => m.uid === c.uid);
  const [w, h] = karttaKoko(map);
  const [x0, y0] = karttaPiste(map, v.at);
  const [x1, y1] = oma ? karttaPiste(map, oma.at) : [x0, y0];
  // lähennetään niin, että kumpikin merkki mahtuu kuvaan
  const zoom = Math.max(1, Math.min(2, w / (Math.abs(x1 - x0) * 2.4 + 1), h / (Math.abs(y1 - y0) * 2.4 + 1)));
  const keski: [number, number] = oma ? [(v.at[0] + oma.at[0]) / 2, (v.at[1] + oma.at[1]) / 2] : v.at;
  const color = leiritOf(c.teams)[c.me.team ?? '']?.color ?? '#fff';
  const r = (map === 'suomi' ? 26 : 28) / zoom;
  return (
    <Paljastus kind={v.kind} className="flex flex-1 flex-col gap-3 matala:gap-2">
      <h2 className="text-center text-xl leading-tight font-extrabold">{v.name}</h2>
      <Tayttokuva suhde={w / h} className={map === 'suomi' ? 'min-h-48 max-h-[30rem]' : 'min-h-40 max-h-80'}>
        <Kartta map={map} zoom={zoom} center={keski} className="h-full w-full">
          {oma && <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={r / 3} strokeLinecap="round" />}
          {oma && <Nasta map={map} at={oma.at} color={color} r={r} />}
          <Nasta map={map} at={v.at} color={OIKEA} r={r * 1.25} />
        </Kartta>
      </Tayttokuva>
      <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-lg leading-tight font-bold matala:text-base">
        <span className="flex items-center gap-2"><i aria-hidden className="h-4 w-4 rounded-full" style={{ background: OIKEA }} />{s.oikeaPaikka}</span>
        <span className="flex items-center gap-2">{oma ? <><i aria-hidden className="h-4 w-4 rounded-full" style={{ background: color }} />{oma.km ? s.merkkisi(luku(oma.km)) : s.merkkiOsui}</> : s.eiVastausta}</span>
      </p>
    </Paljastus>
  );
}

function MittariVertailu({ c }: { c: LeiriCtx }) {
  const { view: v } = c;
  const tavara = v.kind === 'l-keskitie-reveal';
  const oma = ((tavara ? v.merkit : v.arvaukset) as { uid: string; n: number }[] | undefined)?.find((x) => x.uid === c.uid);
  return (
    <Paljastus kind={v.kind} className="flex flex-1 flex-col gap-2">
      {/* asteikon päät ja se, mitä mitattiin */}
      <h2 className="text-center text-xl leading-tight font-extrabold text-balance">{tavara ? v.esine.n : v.vihje || (v.uid === c.uid ? s.annoitVihjeen : s.vihjeAaneen)}</h2>
      <Saunamittari ala={v.ala} yla={v.yla} kohta={tavara ? v.keski : v.kohta} kohtaNimi={tavara ? s.muut : s.oikea} oma={oma?.n} omaNimi={s.sina} className="shrink-0 grow basis-0 !min-h-56 max-h-[30rem]" />
      {!oma && <p className="text-center font-semibold text-white/85">{!tavara && v.uid === c.uid ? s.annoitVihjeen : s.eiVastausta}</p>}
    </Paljastus>
  );
}

/** Oikea vastaus ja oma vastaus. Null peleissä, joissa ei ole mitään verrattavaa. */
export function omaVastaus(c: LeiriCtx, lapsi: boolean): ReactNode {
  const { view: v } = c;
  if (v.kind === 'l-kartta-reveal') return <KarttaVertailu c={c} />;
  if (v.kind === 'l-mittari-reveal' || v.kind === 'l-keskitie-reveal') return <MittariVertailu c={c} />;
  const x = vertaa(v, c.uid, lapsi, (u) => c.players[u]?.name ?? '');
  if (!x) return null;
  return (
    <Paljastus kind={v.kind} className="flex flex-col gap-3">
      {x.kysymys && <h2 className="text-center text-lg leading-snug font-semibold text-balance text-white/90 matala:text-base matala:leading-snug">{x.kysymys}</h2>}
      <div className="grid grid-cols-2 grid-rows-[auto_1fr] gap-x-3 gap-y-0 px-1">
        <Kortti testi="puhelimen-oikea" otsikko={x.otsikko} x={x.oikea} hyva={!x.eiOikeaa} vaalea />
        <Kortti testi="puhelimen-oma" otsikko={x.omaOtsikko} x={x.oma} hyva={!!x.osui} vaalea={!!x.oma && x.osui !== false} />
      </div>
      {x.huomio && <p className="text-center text-lg leading-tight font-bold">{x.huomio}</p>}
    </Paljastus>
  );
}

/** Mitä oma valinta teki loppujuoksussa: oikea oli askel eteenpäin ja väärä taaksepäin. */
export const Askelmerkki = ({ oikein }: { oikein: boolean }) => (
  <span className={`shrink-0 rounded-full px-2.5 py-1 text-sm whitespace-nowrap ${oikein ? 'bg-muste text-white' : 'bg-[#b3202f] text-white'}`}>{s.valitsit} {oikein ? '+1' : '−1'}</span>
);

/** Kummitusmökin loppujuoksu: mitkä sopivat aiheeseen ja mitkä itse valitsi. */
export function JuoksuVertailu({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v } = c;
  const a = v[lapsi ? 'kids' : 'adults'] as { prompt: string; items: { e?: string; n: string }[]; oikein: boolean[] };
  const valinta = v.vastaukset?.[c.uid] as number | undefined;
  return (
    <Paljastus kind={v.kind} className="flex flex-col gap-2.5 matala:gap-2">
      <h2 className="text-center text-lg leading-tight font-bold text-balance text-white/90">{a.prompt}</h2>
      {a.items.map((x, i) => (
        <div key={x.n} className={`flex min-h-14 items-center gap-3 rounded-2xl px-3 py-2 text-lg leading-tight font-extrabold matala:min-h-12 ${a.oikein[i] ? 'bg-good text-muste' : 'bg-black/45'}`}>
          {x.e && <Ikoni n={x.e} className="h-9 w-9 shrink-0" />}
          <span className={`min-w-0 flex-1 break-words ${a.oikein[i] ? '' : 'line-through opacity-80'}`}>{x.n}</span>
          {!!(valinta && valinta & (1 << i)) && <Askelmerkki oikein={a.oikein[i]} />}
          {a.oikein[i] && <Rasti className="h-6 w-6" />}
        </div>
      ))}
      {valinta === undefined && <p className="text-center font-semibold text-white/85">{s.eiVastausta}</p>}
    </Paljastus>
  );
}

/** Omat pisteet ylhäällä ja vastaukset niiden alla. Ilman verrattavaa pisteet saavat koko ruudun. */
export function Tulosruutu({ pisteita, vastaus, children }: { pisteita: number; vastaus: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-5 matala:gap-3">
      <div className={`flex flex-col items-center gap-1 text-center text-lg leading-snug font-bold ${vastaus ? '' : 'gap-3 text-2xl'}`}>
        <div className={`font-display leading-none font-black tabular-nums ${vastaus ? 'text-6xl matala:text-4xl' : 'text-7xl'} ${pisteita ? 'text-good' : 'text-white/60'}`}>+<Nousu n={pisteita} /></div>
        {children}
      </div>
      {vastaus}
    </div>
  );
}
