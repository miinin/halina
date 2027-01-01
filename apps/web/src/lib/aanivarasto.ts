import { aanenOsoite } from './valmiitAanet.ts';

/**
 * Kertojan äänitteet muistissa. Äänite haetaan kokonaan ennen soittamista ja tärkeänä: muuten selain asettaa sen jonon
 * viimeiseksi ja se odottaa kymmenien valikkokuvien latautumista.
 */
const MUISTISSA = 80;
const haut = new Map<string, Promise<Blob | null>>();
const valmiit = new Map<string, Blob>();

export const muistissa = (avain: string): Blob | undefined => valmiit.get(avain);

/** Hakee äänitteen muistiin. Ratkeaa aina; null = ei saatu ja seuraava pyyntö yrittää uudelleen. */
export function lataaAani(avain: string): Promise<Blob | null> {
  const vanha = haut.get(avain);
  if (vanha) return vanha;
  const haku = fetch(aanenOsoite(avain), { priority: 'high', signal: AbortSignal.timeout?.(15_000) })
    .then(async (r) => (r.ok && !r.headers.get('content-type')?.includes('html') ? await r.blob() : null))
    .catch(() => null)
    .then((b) => {
      if (!b) haut.delete(avain);
      else {
        valmiit.set(avain, b);
        const [vanhin] = valmiit.keys();
        if (valmiit.size > MUISTISSA) {
          valmiit.delete(vanhin);
          haut.delete(vanhin);
        }
      }
      return b;
    });
  haut.set(avain, haku);
  return haku;
}

const pituudet = new Map<string, number>();
/** Puheen pituus sekunteina ilman äänitteen lopussa olevaa hiljaisuutta. null = ei saada selville. */
export async function aanenPituus(avain: string): Promise<number | null> {
  const tiedetty = pituudet.get(avain);
  if (tiedetty) return tiedetty;
  const b = await lataaAani(avain);
  if (!b) return null;
  try {
    const a = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await b.arrayBuffer());
    const naytteet = a.getChannelData(0);
    let n = naytteet.length;
    while (n > 0 && Math.abs(naytteet[n - 1]) < 0.008) n--;
    const s = n / a.sampleRate;
    if (s > 0) pituudet.set(avain, s);
    return s || null;
  } catch {
    return null;
  }
}

/**
 * Kolmasosasekunti lähes äänetöntä kohinaa samassa mp3-muodossa kuin äänitteet. Television tai Bluetooth-kaiuttimen
 * äänilähtö nukahtaa hiljaisuudessa ja herää vasta äänestä, jolloin ensimmäinen tavu jää kuulumatta: nyt herätys osuu tähän.
 */
const HERATYS = Uint8Array.from(atob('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'), (c) => c.charCodeAt(0));
/** Herätyksen pituus sekunteina: sen verran puhe alkaa soiton alkua myöhemmin. */
export const HERATYS_S = 0.34;
export const aaneksi = (b: Blob, ensimmainen: boolean): string => URL.createObjectURL(new Blob(ensimmainen ? [HERATYS, b] : [b], { type: 'audio/mpeg' }));
