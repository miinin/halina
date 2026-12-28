import { useEffect, useState } from 'react';
import type { StateRow } from '../lib/shared.ts';
import { suoja } from '../lib/jatkuu.ts';

/** Vaiheen alussa Jatka ei vielä toimi: vahinkopainallus ei hyppää juuri vaihtuneen ruudun yli. */
export function useSuoja(state: StateRow | null): boolean {
  const [vapaa, setVapaa] = useState('');
  const step = state?.stepKey ?? '';
  const ms = state ? suoja(state) : 0;
  useEffect(() => {
    const id = setTimeout(() => setVapaa(step), ms);
    return () => clearTimeout(id);
  }, [step, ms]);
  return vapaa !== step;
}

/** Jatka-napin tausta täyttyy, kunnes peli jatkuu itsestään. Tauolla täyttö pysyy paikallaan. */
export function JatkoTaytto({ state, now, paalla }: { state: StateRow; now: () => number; paalla: boolean }) {
  if (!paalla || !state.jatkoMs || !state.jatkuu) return null;
  return <Taytto key={`${state.stepKey}-${state.paused}-${state.jatkuu}`} kesto={state.jatkoMs} jaljella={state.paused ? state.remainingMs : state.jatkuu - now()} tauko={state.paused} />;
}

function Taytto({ kesto, jaljella, tauko }: { kesto: number; jaljella: number; tauko: boolean }) {
  // kohta lasketaan kerran: selain hoitaa liikkeen loppuun ilman uudelleenpiirtoja
  const [kulunut] = useState(() => Math.max(0, kesto - jaljella));
  return <span aria-hidden data-testid="jatko-taytto" className="aina absolute inset-0 -z-10 origin-left bg-black/20" style={{ animation: `jatko ${kesto}ms linear -${kulunut}ms both ${tauko ? 'paused' : 'running'}` }} />;
}
