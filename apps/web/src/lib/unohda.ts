import type { Role } from './firebase.ts';
import { firebase, storage } from './firebase.ts';
import { poistaHuone, poistuHuoneesta } from './room.ts';

/** Enintään tämän verran odotetaan palvelinta: laitteen omat tiedot poistuvat, vaikka verkkoa ei olisi. */
const ODOTUS_MS = 6000;
const enintaan = (p: Promise<unknown>) => Promise.race([p, new Promise((_, ei) => setTimeout(() => ei(new Error('aikakatkaisu')), ODOTUS_MS))]);

/**
 * Poistaa kaiken, mitä peli on tallentanut tältä laitteelta: omat huoneet, oman rivin toisen huoneesta, nimettömän tunnuksen
 * ja selaimen muistin. Palauttaa false, jos palvelimen tietoja ei saatu varmasti poistettua (esim. ei verkkoa).
 */
export async function unohdaLaite(): Promise<boolean> {
  let kaikki = true;
  for (const rooli of ['player', 'host'] as Role[]) {
    const fb = firebase(rooli);
    const muisti = storage(fb);
    try {
      await enintaan(fb.auth.authStateReady());
      const kayttaja = fb.auth.currentUser;
      if (!kayttaja) continue;
      const huone = muisti.get<string>('room');
      // jo poistettu huone hylkää poiston: silloin poistettavaa ei ole
      if (rooli === 'player' && huone) await enintaan(poistuHuoneesta(fb.db, kayttaja.uid, huone).catch(() => {}));
      if (rooli === 'host') for (const r of muisti.get<{ code: string }[]>('rooms') ?? []) await enintaan(poistaHuone(fb.db, r.code).catch(() => {}));
      await enintaan(kayttaja.delete()).catch(async () => {
        // vanhaa kirjautumista ei voi poistaa heti: tunnus unohtuu laitteelta ja palvelin siivoaa sen myöhemmin
        await fb.auth.signOut();
      });
    } catch (e) {
      console.error(e);
      kaikki = false;
    }
  }
  for (const muisti of [localStorage, sessionStorage]) for (const avain of Object.keys(muisti)) if (avain.startsWith('halina')) muisti.removeItem(avain);
  return kaikki;
}
