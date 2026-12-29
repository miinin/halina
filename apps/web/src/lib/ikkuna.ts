import { useEffect, useRef, useState, type RefObject } from 'react';

/** Auki olevat ikkunat järjestyksessä: näppäimiin vastaa vain päällimmäinen. */
const pino: HTMLElement[] = [];
const KOHDISTETTAVAT = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]';

/**
 * Ikkunan näppäimistö ja ruudunlukija: kohdistus siirtyy ikkunaan, pysyy siinä ja palaa lopuksi nappiin, josta se avattiin.
 * Escape sulkee. Ikkunan juureen tarvitaan role="dialog" ja tabIndex={-1}.
 */
export function useIkkuna<T extends HTMLElement>(sulje?: () => void): RefObject<T | null> {
  const ref = useRef<T>(null);
  const viimeisin = useRef(sulje);
  viimeisin.current = sulje;
  // luetaan ennen kuin ikkunan oma autoFocus ehtii siirtää kohdistuksen
  const [avaaja] = useState(() => document.activeElement as HTMLElement | null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    pino.push(el);
    if (!el.contains(document.activeElement)) el.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (pino.at(-1) !== el) return;
      if (e.key === 'Escape' && viimeisin.current) {
        e.preventDefault();
        e.stopPropagation();
        viimeisin.current();
      } else if (e.key === 'Tab') {
        const kohteet = [...el.querySelectorAll<HTMLElement>(KOHDISTETTAVAT)].filter((x) => x.getClientRects().length > 0);
        const nyt = document.activeElement;
        const reuna = e.shiftKey ? kohteet[0] : kohteet.at(-1);
        if (kohteet.length && el.contains(nyt) && nyt !== reuna && nyt !== el) return;
        e.preventDefault();
        (e.shiftKey ? kohteet.at(-1) : kohteet[0])?.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      pino.splice(pino.indexOf(el), 1);
      if (avaaja?.isConnected) avaaja.focus({ preventScroll: true });
    };
  }, [avaaja]);
  return ref;
}
