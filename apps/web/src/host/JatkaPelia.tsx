import { useEffect, useRef, useState } from 'react';
import { get, onDisconnect, onValue, ref, remove, serverTimestamp, set, type Database } from 'firebase/database';
import { normalizeCode, paths, SIIRTO_VOIMASSA_MS, type AulaRow, type Meta, type SiirtoRow } from '../lib/room.ts';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Ruutu } from '../components/Ruutu.tsx';
import { HostController } from './controller.ts';
import { kayttoonAsetukset } from './Lobby.tsx';

/**
 * Kesken oleva peli tälle ruudulle: huonekoodi, luku ja vetäjän hyväksyntä puhelimesta. Luvusta vetäjä näkee, että
 * pyyntö tulee samassa huoneessa olevasta ruudusta eikä koodin arvanneelta.
 */
export function JatkaPelia({ db, uid, alku = '', peru, valmis }: { db: Database; uid: string; alku?: string; peru: () => void; valmis: (c: HostController, luotu: number) => void }) {
  const [code, setCode] = useState(alku);
  const [virhe, setVirhe] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pyynto, setPyynto] = useState<{ code: string; numero: number } | null>(null);
  const kentta = useRef<HTMLInputElement>(null);
  const tuoreet = useRef({ valmis });
  tuoreet.current = { valmis };

  const ota = async (koodi: string) => {
    const aula = (await get(ref(db, paths.aula(koodi)))).val() as AulaRow | null;
    if (aula) kayttoonAsetukset(aula);
    const luotu = Number((await get(ref(db, `${paths.code(koodi)}/createdAt`))).val()) || Date.now();
    const c = await HostController.otaHuone(db, uid, koodi);
    if (!c) throw new Error('Huonetta ei saatu tälle ruudulle');
    tuoreet.current.valmis(c, luotu);
  };

  const kysy = async () => {
    if (code.length !== 4) {
      kentta.current?.focus();
      return setVirhe(t.join.codeRequired);
    }
    setBusy(true);
    setVirhe(null);
    try {
      const meta = (await get(ref(db, paths.meta(code)))).val() as Meta | null;
      if (!meta) return setVirhe(t.join.notFound);
      // sama laite on jo huoneen ruutu: lupaa ei tarvita
      if (meta.hostUid === uid) return await ota(code);
      if (!meta.vetaja) return setVirhe(t.siirto.tyhja);
      const numero = 10 + (crypto.getRandomValues(new Uint32Array(1))[0] % 90);
      const rivi = ref(db, paths.siirto(code));
      try {
        await set(rivi, { uid, numero, at: serverTimestamp() });
      } catch {
        return setVirhe(t.siirto.varattu);
      }
      setPyynto({ code, numero });
    } catch (e) {
      console.error(e);
      setVirhe(t.siirto.virhe);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (!pyynto) return;
    const rivi = ref(db, paths.siirto(pyynto.code));
    let loppu = false;
    const palaa = (syy: string | null) => {
      if (loppu) return;
      loppu = true;
      setPyynto(null);
      setVirhe(syy);
    };
    // sivun sulkeutuessa kysymys häviää vetäjän puhelimesta
    void onDisconnect(rivi).remove().catch(() => {});
    const irti = onValue(
      rivi,
      (snap) => {
        const r = snap.val() as SiirtoRow | null;
        if (loppu) return;
        if (!r || r.uid !== uid) return palaa(t.siirto.vanheni);
        if (r.vastaus === 'ei') return palaa(t.siirto.eiLupaa);
        if (r.vastaus !== 'kylla') return;
        loppu = true;
        void onDisconnect(rivi)
          .cancel()
          .then(() => ota(pyynto.code))
          .catch((e) => {
            console.error(e);
            setPyynto(null);
            setVirhe(t.siirto.virhe);
          });
      },
      () => palaa(t.siirto.vanheni),
    );
    const raja = setTimeout(() => palaa(t.siirto.vanheni), SIIRTO_VOIMASSA_MS);
    return () => {
      irti();
      clearTimeout(raja);
      if (loppu) return;
      loppu = true;
      void onDisconnect(rivi).cancel().catch(() => {});
      void remove(rivi).catch(() => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, uid, pyynto]);

  if (pyynto)
    return (
      <Ruutu otsikko={t.siirto.odottaa} teksti={t.siirto.odottaaOhje}>
        <p className="font-display text-8xl leading-none font-extrabold text-accent tabular-nums" data-testid="siirto-numero">{pyynto.numero}</p>
        <Button variant="ghost" onClick={() => setPyynto(null)}>{t.play.peruuta}</Button>
      </Ruutu>
    );
  return (
    <Ruutu otsikko={t.siirto.otsikko} teksti={t.siirto.ohje} ilmoitus={false}>
      <form
        className="flex flex-col gap-3 text-left"
        onSubmit={(e) => {
          e.preventDefault();
          void kysy();
        }}
      >
        <label htmlFor="jatka-koodi" className="text-sm font-semibold text-white/85">{t.join.code}</label>
        <input
          id="jatka-koodi"
          ref={kentta}
          autoFocus
          value={code}
          onChange={(e) => {
            setCode(normalizeCode(e.target.value));
            setVirhe(null);
          }}
          placeholder="ABCD"
          autoCapitalize="characters"
          autoComplete="off"
          className="h-16 rounded-xl bg-white px-4 text-center text-4xl font-black tracking-[0.4em] text-ink uppercase"
        />
        {virhe && <p role="alert" className="rounded-xl bg-accent2 p-3 font-bold text-ink">{virhe}</p>}
        <Button type="submit" disabled={busy} className="min-h-14 text-xl">{t.siirto.kysy}</Button>
      </form>
      <Button variant="ghost" onClick={peru}>{t.play.peruuta}</Button>
    </Ruutu>
  );
}
