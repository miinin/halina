import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { luettele, type HenkiloRow, type TeamRow } from '@halina/engine';
import { Avatar } from '../components/ui.tsx';
import { t } from '../i18n/fi.ts';
import { juhlavaihe, JUHLAPUHE, voittajanLause } from '../lib/juhla.ts';
import { AVATARS } from '../lib/shared.ts';
import { sfx } from '../lib/sound.ts';
import { taputukset } from '../lib/tehosteet.ts';
import { speak } from '../lib/speech.ts';
import { Ilotulitus, Paita } from './osat.tsx';
import { luku } from './palikat.tsx';

/** Yksi palkittava: tiimi paidallaan tai pelaaja omalla merkillään. */
interface Palkittu {
  id: string;
  nimi: string;
  pisteet: number;
  sija: number;
  vari: string;
  tiimi: boolean;
  avatar?: string;
}
type Nakyma = { sijat: number[]; kokoelma?: boolean; teams?: TeamRow[]; henkilot?: HenkiloRow[] };

const palkittavat = (v: Nakyma): Palkittu[] =>
  v.teams
    ? v.teams.map((x) => ({ id: x.id, nimi: x.name, pisteet: x.score, sija: x.rank, vari: x.color, tiimi: true }))
    : (v.henkilot ?? []).map((x) => ({ id: x.uid, nimi: x.name, pisteet: x.score, sija: x.rank, vari: AVATARS[x.avatar] ?? '#ffb931', tiimi: false, avatar: x.avatar }));

export const voittajatOtsikko = (nimet: string[], tiimi: boolean): string => `${luettele(nimet)} ${tiimi || nimet.length > 1 ? 'voittavat!' : 'voittaa!'}`;

/** Täyttää ympärillään olevan laatikon (.palkittu). */
const Hahmo = ({ x }: { x: Palkittu }) => (x.tiimi ? <Paita color={x.vari} size={200} /> : <Avatar id={x.avatar!} name={x.nimi} size="taysi" />);

/** Korokkeen askelmat: korkeus osuutena koko alueesta ja metallin sävy. */
const ASKELMAT: Record<number, { h: number; pinta: string }> = {
  1: { h: 36, pinta: 'linear-gradient(#f0c257, #b9802a)' },
  2: { h: 27, pinta: 'linear-gradient(#c3ced4, #7f8f99)' },
  3: { h: 22, pinta: 'linear-gradient(#d19c6e, #8c5a35)' },
};
const NAKYVIA = 3;

function Askelma({ sija, rivit, auki }: { sija: number; rivit: Palkittu[]; auki: boolean }) {
  const { h, pinta } = ASKELMAT[sija];
  const voitto = sija === 1;
  const koko = rivit.length > 2 ? 'calc(var(--tvh, 1vh) * 9)' : rivit.length > 1 ? 'calc(var(--tvh, 1vh) * 16)' : voitto ? 'calc(var(--tvh, 1vh) * 23)' : 'calc(var(--tvh, 1vh) * 18)';
  return (
    <div className="relative h-full min-w-0" data-sija={sija} data-auki={auki || undefined}>
      {voitto && (
        // salko, johon voittajan paita nostetaan
        <div className="absolute left-1/2 w-3 -translate-x-1/2 rounded-t-full bg-gradient-to-r from-[#f4e3c8] to-[#a98d6a]" style={{ bottom: `${h}%`, top: '1%' }}>
          <span className="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-[#f0c257]" />
        </div>
      )}
      {auki && (
        <motion.div
          className="absolute inset-x-0 flex items-end justify-center gap-2"
          initial={voitto ? { bottom: `${h}%`, opacity: 0 } : { bottom: `${h}%`, opacity: 0, y: -40 }}
          animate={voitto ? { bottom: `calc(97% - ${koko})`, opacity: 1 } : { bottom: `${h}%`, opacity: 1, y: 0 }}
          transition={voitto ? { bottom: { duration: 1.3, ease: [0.3, 0.1, 0.2, 1] }, opacity: { duration: 0.2 } } : { type: 'spring', stiffness: 260, damping: 18 }}
        >
          {rivit.slice(0, NAKYVIA).map((x) => <span key={x.id} className="palkittu min-w-0" style={{ height: koko, aspectRatio: 1 }}><Hahmo x={x} /></span>)}
        </motion.div>
      )}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-start gap-0.5 overflow-hidden rounded-t-2xl px-3 pt-2 text-center text-[#1c1508] shadow-[inset_0_2px_0_rgb(255_255_255/.45),0_12px_30px_rgb(0_0_0/.35)]" style={{ height: `${h}%`, background: pinta }}>
        <span className="font-display leading-none font-extrabold" style={{ fontSize: `calc(var(--tvh, 1vh) * ${voitto ? 6.5 : 4.5})` }}>{sija}</span>
        {auki && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="w-full min-w-0">
            <div className="leading-[1.1] font-extrabold text-balance break-words" style={{ fontSize: `calc(var(--tvh, 1vh) * ${rivit.length > 1 ? 2.7 : 3.6})` }}>{rivit.slice(0, NAKYVIA).map((x) => x.nimi).join(', ')}{rivit.length > NAKYVIA && ` +${rivit.length - NAKYVIA}`}</div>
            <div className="font-bold tabular-nums opacity-85" style={{ fontSize: 'calc(var(--tvh, 1vh) * 2.4)' }}>{luku(rivit[0].pisteet)}</div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/** Televisio: sijat kolmannesta ensimmäiseen ja voittajan paita salkoon. */
export function Palkintojenjako({ view, kulunut, kesto, otsikko }: { view: Nakyma; kulunut: number; kesto: number; /** kokoelman nimi */ otsikko?: string }) {
  const rivit = palkittavat(view);
  const { nakyvat, jannitys } = juhlavaihe(view.sijat, kulunut, kesto);
  const voittajat = rivit.filter((x) => x.sija === 1);
  const nimet = voittajat.map((x) => x.nimi);
  const voitto = nakyvat.includes(1);
  // jokainen ääni kerran, vaikka näkymä piirretään uudelleen kellon mukana
  const soitetut = useRef(new Set<string>());
  useEffect(() => {
    const kerran = (id: string, fn: () => void) => {
      if (soitetut.current.has(id)) return;
      soitetut.current.add(id);
      fn();
    };
    if (view.kokoelma && !voitto) kerran('alku', () => speak(JUHLAPUHE.alku));
    if (jannitys) kerran('jannitys', sfx.jannitys);
    else if (voitto) {
      kerran('voitto', () => {
        sfx.fanfare();
        taputukset();
        speak(voittajanLause(nimet));
      });
    } else if (nakyvat.length) kerran(`sija${nakyvat.at(-1)}`, sfx.pop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nakyvat.length, jannitys]);
  // toinen sija vasemmalla, voittaja keskellä ja kolmas oikealla
  const paikat = [2, 1, 3].filter((s) => view.sijat.includes(s));
  return (
    <div data-testid="palkinnot" className="relative flex min-h-[26rem] flex-1 flex-col gap-4 pt-2">
      {voitto && <Ilotulitus varit={voittajat.map((x) => x.vari).concat('#fff1c4')} koko={1.6} />}
      <h1 className="varjo text-center font-display text-3xl leading-tight font-extrabold text-balance @3xl:text-6xl">
        {voitto ? voittajatOtsikko(nimet, !!view.teams) : jannitys ? (view.teams || nimet.length > 1 ? t.palkinnot.voittajatOvat : t.palkinnot.voittajaOn) : otsikko ? `${otsikko}: ${t.palkinnot.otsikko.toLowerCase()}` : t.palkinnot.otsikko}
      </h1>
      <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }} className="mx-auto grid w-full flex-1 gap-2" style={{ gridTemplateColumns: `repeat(${paikat.length}, minmax(0, 1fr))`, maxWidth: `${paikat.length * 26}rem` }}>
        {paikat.map((s) => <Askelma key={s} sija={s} rivit={rivit.filter((x) => x.sija === s)} auki={nakyvat.includes(s)} />)}
      </motion.div>
    </div>
  );
}

/** Puhelin: oma sija samalla hetkellä kuin se näkyy televisiossa. */
export function OmaPalkinto({ view, oma, kulunut, kesto }: { view: Nakyma; /** pelaajan tai tiimin tunnus */ oma: string; kulunut: number; kesto: number }) {
  const x = palkittavat(view).find((r) => r.id === oma);
  const { nakyvat } = juhlavaihe(view.sijat, kulunut, kesto);
  if (!x || !nakyvat.includes(x.sija) || (x.sija > 1 && x.pisteet <= 0))
    return (
      <>
        <h2 className="font-display text-3xl font-extrabold text-balance">{t.palkinnot.otsikko}</h2>
        <p className="text-lg font-bold text-white/85">{t.palkinnot.katso}</p>
      </>
    );
  return (
    <>
      {x.sija === 1 && <Ilotulitus varit={[x.vari, '#fff1c4']} koko={0.8} />}
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }}><span className="palkittu block h-40 w-40 matala:h-28 matala:w-28"><Hahmo x={x} /></span></motion.div>
      <h2 className="font-display text-4xl font-extrabold text-balance">{x.sija === 1 ? (x.tiimi ? t.palkinnot.tiimiVoitti : t.palkinnot.voitit) : t.palkinnot.sija(x.sija)}</h2>
      <p className="text-2xl font-extrabold">{x.nimi}</p>
    </>
  );
}
