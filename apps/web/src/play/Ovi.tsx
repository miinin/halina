import { useEffect, useRef, useState } from 'react';
import { onDisconnect, onValue, ref, remove, serverTimestamp, set, type Database } from 'firebase/database';
import { t } from '../i18n/fi.ts';
import { useValue } from '../lib/hooks.ts';
import { joinRoom, paths, type Meta } from '../lib/room.ts';
import { Button } from '../components/ui.tsx';
import { Ruutu } from '../components/Ruutu.tsx';

/** Huoneen ovi on kiinni: puhelin koputtaa ja odottaa, että vetäjä päästää sisään. Muuta pelaajan ei tarvitse tehdä. */
export function Ovella({ db, uid, code, me, sisaan, takaisin }: { db: Database; uid: string; code: string; me: { name: string; avatar?: string; lapsi?: boolean }; sisaan: () => void; takaisin: () => void }) {
  const meta = useValue<Meta>(db, paths.meta(code));
  const paasy = useValue<boolean>(db, paths.paasy(code, uid));
  const hylatty = useValue<boolean | string>(db, paths.kicked(code, uid));
  const [kerta, setKerta] = useState(0);
  const menossa = useRef(false);

  useEffect(() => {
    const koputus = ref(db, paths.koputus(code, uid));
    return onValue(ref(db, '.info/connected'), (snap) => {
      if (snap.val() !== true) return;
      // sivunsa sulkenut ei jää oven taakse
      void onDisconnect(koputus).remove().then(() => (menossa.current ? undefined : set(koputus, { name: me.name, at: serverTimestamp() }))).catch(() => {});
    });
  }, [db, uid, code, me.name]);

  const auki = paasy === true || (!!meta && meta.ovi !== 'kiinni');
  useEffect(() => {
    if (!auki || menossa.current) return;
    menossa.current = true;
    void joinRoom(db, uid, code, me).then((r) => {
      if (r.ok || r.error === 'nukkumassa') return sisaan();
      // ovi ehti sulkeutua tai verkko katkesi: yritetään hetken päästä uudelleen
      setTimeout(() => {
        menossa.current = false;
        setKerta((x) => x + 1);
      }, 1500);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auki, kerta]);

  const lahde = () => {
    void remove(ref(db, paths.koputus(code, uid))).catch(() => {});
    takaisin();
  };
  const loppu = hylatty ? [t.ovi.eiPaasya, t.ovi.eiPaasyaOhje] : meta === null ? [t.play.paattynyt, t.play.paattynytOhje] : null;
  return (
    <Ruutu otsikko={loppu ? loppu[0] : t.ovi.koputat} teksti={loppu ? loppu[1] : t.ovi.koputatOhje}>
      <Button variant={loppu ? 'primary' : 'ghost'} className="min-h-14 text-xl" onClick={lahde}>{loppu ? t.ovi.takaisin : t.ovi.peru}</Button>
    </Ruutu>
  );
}
