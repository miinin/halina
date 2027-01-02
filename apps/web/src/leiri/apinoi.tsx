import { motion } from 'motion/react';
import { apinoitava } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import { Nimi, Ohje, Otsikko, Tehtava, Vastaus, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Apinoi!: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/apinoi.ts */

/** Jokaisella kuvalla on oma väri, joten ne erottaa vilkaisulla. */
export const ApinaKuva = ({ id, className = 'h-16 w-16' }: { id: string; className?: string }) => <Ikoni n={apinoitava(id).pic} className={className} style={{ color: apinoitava(id).vari }} />;

// ---------- televisio ----------

export function ApinoiTv({ c }: { c: C }) {
  const { v, g } = c;
  const nimi = <Nimi>{g.players[v.uid]?.name}</Nimi>;
  if (v.kind === 'l-apinoi-valinta')
    return <Tehtava peli="apinoi" kuva="monkey" otsikko={<>{nimi} valitsee, mitä esittää</>}>Kuva on salaisuus. Älkää kurkkiko!</Tehtava>;
  if (v.kind === 'l-apinoi-tulos') {
    const osui = (v.osui as string[]).filter((u) => g.players[u]);
    const arvaajia = Object.keys(v.valinnat).length;
    return (
      <>
        <Otsikko>{!arvaajia ? <>{nimi} esitti tämän</> : !osui.length ? 'Tämä oli vaikea!' : osui.length === arvaajia ? (arvaajia > 1 ? 'Kaikki arvasivat oikein!' : 'Oikein!') : v.onnistui ? 'Hienosti arvattu!' : 'Joku sentään arvasi oikein!'}</Otsikko>
        <Vastaus lahikuva={<ApinaKuva id={v.oikea} className="h-28 w-28 @3xl:h-56 @3xl:w-56" />}>{apinoitava(v.oikea).n}</Vastaus>
        {osui.length > 0 && <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-3xl bg-black/40 px-7 py-3 text-xl font-bold @3xl:text-3xl">Oikein arvasi{osui.length > 1 ? 'vat' : ''}{osui.map((u) => <span key={u} className="flex items-center gap-2 font-extrabold"><Kasvot id={g.players[u].avatar} className="h-9 w-9 @3xl:h-12 @3xl:w-12" />{g.players[u].name}</span>)}</div>}
      </>
    );
  }
  return (
    <>
      <Otsikko pieni>{nimi} esittää. Mikä näistä se on?</Otsikko>
      <div className="grid w-full max-w-[min(100%,calc(var(--tvh,1vh)*165))] flex-1 grid-cols-3 grid-rows-2 gap-4 @3xl:gap-6">
        {(v.kuvat as string[]).map((id, i) => (
          <motion.div key={id} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25, delay: i * 0.06 }} className="kortti flex min-h-32 flex-col items-center justify-center gap-2 p-3">
            <ApinaKuva id={id} className="min-h-0 w-auto flex-1 basis-0" />
            <span className="text-center text-xl leading-tight font-extrabold @3xl:text-3xl">{apinoitava(id).n}</span>
          </motion.div>
        ))}
      </div>
      <Ohje>Esittäjä saa äännellä mutta ei puhua.</Ohje>
    </>
  );
}

// ---------- puhelin ----------

export function ApinoiPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid, players } = c;
  const esittaja = v.uid === uid;
  const nimi = players[v.uid]?.name ?? '';
  if (v.kind === 'l-apinoi-tulos') {
    const oma = v.valinnat[uid] as string | undefined;
    return (
      <Iso>
        <span className="kortti grid place-items-center p-5"><ApinaKuva id={v.oikea} className="h-36 w-36 matala:h-28 matala:w-28" /></span>
        {apinoitava(v.oikea).n}
        <Pieni>{esittaja ? (v.osui.length ? 'Hyvin esitetty!' : 'Tämä oli vaikea esittää!') : oma === v.oikea ? 'Arvasit oikein!' : oma ? `Arvasit: ${apinoitava(oma).n}` : 'Tämä oli oikea kuva'}</Pieni>
      </Iso>
    );
  }
  if (v.kind === 'l-apinoi-valinta') {
    if (!esittaja) return <Iso><Merkki n="tv" />{nimi} valitsee kuvan<Pieni>Kohta saat arvata!</Pieni></Iso>;
    return (
      <>
        <Kehote>Minkä näistä esität?</Kehote>
        <Vihje>Älä näytä puhelinta muille!</Vihje>
        <div className="grid flex-1 grid-rows-3 gap-3 matala:gap-2">
          {((secret?.kuvat ?? []) as string[]).map((id) => (
            <Nappi key={id} disabled={!c.canAnswer} valittu={c.sent === id} onClick={() => c.send(id)} className="!justify-start !bg-paperi !px-6 !text-muste">
              <span className="flex items-center gap-5 text-left text-2xl leading-tight font-extrabold"><ApinaKuva id={id} className="h-24 w-24 matala:h-20 matala:w-20" />{apinoitava(id).n}</span>
            </Nappi>
          ))}
        </div>
      </>
    );
  }
  if (esittaja)
    return (
      <Iso>
        <span>Esitä tämä!</span>
        {secret?.oikea && <span className="kortti flex flex-col items-center gap-3 p-6 text-3xl font-extrabold"><ApinaKuva id={secret.oikea} className="h-48 w-48 matala:h-36 matala:w-36" />{apinoitava(secret.oikea).n}</span>}
        <Pieni>Saat liikkua ja äännellä mutta et puhua.</Pieni>
      </Iso>
    );
  return (
    <>
      <Kehote>Mitä {nimi} esittää?</Kehote>
      <div className="grid flex-1 grid-cols-2 grid-rows-3 gap-2.5 matala:gap-2">
        {(v.kuvat as string[]).map((id) => (
          <Nappi key={id} disabled={!c.canAnswer} valittu={c.sent === id} onClick={() => c.send(id)} className={`!px-1 !text-muste ${c.sent === id ? '' : '!bg-paperi'}`}>
            <span className="flex flex-col items-center gap-1 text-base leading-tight font-bold hyphens-auto"><ApinaKuva id={id} className="h-24 w-24 matala:h-[4.5rem] matala:w-[4.5rem]" />{apinoitava(id).n}</span>
          </Nappi>
        ))}
      </div>
    </>
  );
}
