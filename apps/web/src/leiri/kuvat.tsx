import { Ikoni } from './osat.tsx';

/** Käyttäjän omat hahmot ja esineet (kansio kuvat/, tuodaan skriptillä scripts/logot.py). Selaindemossa ne ovat tyhjiä. */
const tiedostot = import.meta.glob('./kuvat/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export type KuvaNimi = 'susi' | 'tietaja' | 'tonttu' | 'kaksonen' | 'narri' | 'naapuri' | 'mokkilainen' | 'pommi' | 'pommi-purettu' | 'pommi-rajahti' | 'kummitus-nappaa'
  | 'arkku' | 'arkku-auki' | 'kaappi' | 'kaappi-auki' | 'muki' | 'lepakko' | 'hiiri' | 'pipari' | 'vene-keltainen' | 'vene-sininen'
  | 'sanky' | 'tynnyri' | 'piano' | 'amme' | 'verho' | 'takka' | 'kylmio' | 'halkopino' | 'tuoli' | 'mokki' | 'sauna'
  | 'hukka' | 'hukkatietaja' | 'kylalainen' | 'kylanvanhin' | 'kylla' | 'ei' | 'ehka' | 'lahella' | 'kaukana'
  | `matka-${'planeetta' | 'punainenkomeetta' | 'tahti' | 'ufo' | 'kuu' | 'raketti' | 'ahven' | 'rapu' | 'uistin' | 'lumme' | 'simpukka' | 'sukellusvene' | 'lakki' | 'radiopuhelin'}`
  | `koodi-${'avain' | 'sieni' | 'kala' | 'tahti' | 'kuu' | 'omena' | 'ankkuri' | 'kynttila'}` | 'kylakartta' | `kyla-${string}`
  | `lonkero-${'kultisti' | 'meedio' | 'tutkija' | 'suojamerkki' | 'unennakija' | 'muukalainen' | 'kirja' | 'cthulhu' | 'selka'}`
  | 'sydan' | 'tahti' | 'tahtikaari' | 'kadet' | 'kuu' | 'korttiselka'
  | `${'aino' | 'onni' | 'mikko' | 'ritva' | 'susanna'}-${'perus' | 'ilo' | 'huoli' | 'juoni'}${'' | '-asu'}`;
/** Piilosilla-kokeen paikat samassa järjestyksessä kuin moottorin PIILOT */
export const PIILOKUVAT: readonly KuvaNimi[] = ['sanky', 'tynnyri', 'piano', 'amme', 'verho', 'takka', 'kylmio', 'halkopino', 'tuoli'];
/** Tumma lepakko erottuu yötaivaasta vaalealla reunalla. */
export const LEPAKKO = 'brightness-150 drop-shadow-[0_0_5px_rgba(232,220,245,.9)]';
export const omaKuva = (n: KuvaNimi): string | undefined => tiedostot[`./kuvat/${n}.webp`] || undefined;

/** Oma kuva, tai siluetti, jos kuvaa ei ole. */
export function Kuva({ n, ikoni, className = '', ikoniin = className }: { n: KuvaNimi; ikoni: string; className?: string; /** siluetin luokat, jos ne eroavat kuvan luokista */ ikoniin?: string }) {
  const src = omaKuva(n);
  return src ? <img src={src} alt="" draggable={false} className={`object-contain ${className}`} /> : <Ikoni n={ikoni} className={ikoniin} />;
}
