/**
 * Suurennuslasin oikeat lähikuvat: src/assets/lahikuvat/<tunnus>.webp, neliö. Sisällössä tehtävän `kuva` on sama tunnus.
 * Kaikki kuvat ovat vapaita (CC0 tai public domain); lähteet: src/assets/lahikuvat/LAHTEET.md.
 */
const TIEDOSTOT = import.meta.glob('../assets/lahikuvat/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
// esittelytiedostossa osa kuvista puuttuu (vite.demo.config.ts), ja niiden tilalla on siluetti
const KUVAT = Object.fromEntries(Object.entries(TIEDOSTOT).filter(([, url]) => url).map(([p, url]) => [p.split('/').pop()!.replace('.webp', ''), url]));

export const onLahikuva = (id: string | undefined): id is string => !!id && id in KUVAT;
export const Lahikuva = ({ id, className = '' }: { id: string; className?: string }) => <img src={KUVAT[id]} alt="" draggable={false} className={`block object-cover ${className}`} />;
