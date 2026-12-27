import { useSyncExternalStore } from 'react';
import perus from './ikonit-perus.json';

/**
 * Siluettikuvat. Valikoiden ja pelien omat kuvat ovat mukana heti, ja tehtävien kuvat (yli megatavu) ladataan
 * taustalla, jotta sivu avautuu odottamatta niitä.
 */
let kuvat: Record<string, string> = perus;
const kuuntelijat = new Set<() => void>();

function lataa(yritys = 0) {
  import('./ikonit.json').then(
    (m) => {
      kuvat = m.default as Record<string, string>;
      kuuntelijat.forEach((f) => f());
    },
    () => void setTimeout(() => lataa(yritys + 1), Math.min(20_000, 1000 * 2 ** yritys)),
  );
}
lataa();

export const useIkonit = () =>
  useSyncExternalStore(
    (fn) => {
      kuuntelijat.add(fn);
      return () => void kuuntelijat.delete(fn);
    },
    () => kuvat,
  );
