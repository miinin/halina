/** Kartta-aineisto ladataan vasta, kun karttapeli on tulossa: se on yhtä iso kuin puhelimen koko muu koodi. */
export interface KarttaData {
  w: number;
  h: number;
  lon0: number;
  lat1: number;
  kx: number;
  ky: number;
  paths: { d: string; fi?: boolean }[];
}

let kartat: Record<string, KarttaData> | null = null;
let haku: Promise<void> | null = null;
export function lataaKartat(): Promise<void> {
  haku ??= (async () => {
    for (let yritys = 0; ; yritys++) {
      try {
        kartat = (await import('@halina/content/maps.json')).default as Record<string, KarttaData>;
        return;
      } catch {
        await new Promise((r) => setTimeout(r, Math.min(10_000, 1000 * 2 ** yritys)));
      }
    }
  })();
  return haku;
}
/** Kartta nimen mukaan. Jos aineisto on vielä matkalla, lähin Suspense odottaa sen. */
export function kartta(nimi: string): KarttaData {
  if (!kartat) throw lataaKartat();
  return kartat[nimi];
}
