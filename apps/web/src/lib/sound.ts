import { useEffect, useState, useSyncExternalStore } from 'react';

/** Äänet syntetisoidaan WebAudiolla – ei äänitiedostoja ladattavaksi. */
type Note = [freq: number, startS: number, durS: number, type?: OscillatorType, gain?: number];

const KEY = 'halina.muted';
/** Automaattitesti ajaa selainta: ei ääntä eikä puhetta, ettei testi kuulu kenenkään kaiuttimista. */
export const AUTOMAATTI = typeof navigator !== 'undefined' && navigator.webdriver === true;
let ctx: AudioContext | null = null;
let muted = (() => {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
})();

export function isMuted() {
  return muted;
}

const kuuntelijat = new Set<() => void>();
const ilmoita = () => kuuntelijat.forEach((f) => f());
const kuuntele = (fn: () => void) => {
  kuuntelijat.add(fn);
  return () => void kuuntelijat.delete(fn);
};
export const useMykistetty = () => useSyncExternalStore(kuuntele, isMuted);

export function setMuted(m: boolean) {
  if (muted === m) return;
  muted = m;
  ilmoita();
  try {
    localStorage.setItem(KEY, m ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
}

function konteksti(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
    ctx.onstatechange = ilmoita;
  }
  return ctx;
}

/**
 * Selain estää kaikki äänet, myös puheen, kunnes sivua on kerran napautettu. Näin käy, kun iso näyttö avataan suoraan
 * osoitteestaan tai päivitetään ja peliä ohjataan puhelimesta. Palauttaa true, kun äänet ovat estettyinä.
 */
export function useAanetEstetty(): boolean {
  const kaynnissa = useSyncExternalStore(kuuntele, () => ctx?.state === 'running');
  // sallittukin ääni käynnistyy pienellä viiveellä: ilmoitus ei saa välähtää turhaan
  const [odotettu, setOdotettu] = useState(false);
  useEffect(() => {
    const avaa = () => {
      try {
        void konteksti().resume().catch(() => {});
      } catch {
        /* selaimessa ei ole ääntä */
      }
    };
    avaa();
    const id = setTimeout(() => setOdotettu(true), 1200);
    window.addEventListener('click', avaa);
    window.addEventListener('keydown', avaa);
    return () => {
      clearTimeout(id);
      window.removeEventListener('click', avaa);
      window.removeEventListener('keydown', avaa);
    };
  }, []);
  return odotettu && !kaynnissa && typeof AudioContext !== 'undefined';
}

function play(notes: Note[]) {
  if (muted || AUTOMAATTI) return;
  try {
    const c = konteksti();
    if (c.state === 'running') return soita(c, notes);
    // estetyt äänet eivät saa kasaantua: vanhentunutta ei soiteta, kun lupa lopulta tulee
    const nyt = Date.now();
    void c.resume().then(() => Date.now() - nyt < 500 && soita(c, notes)).catch(() => {});
  } catch {
    /* ei ääntä */
  }
}

function soita(ctx: AudioContext, notes: Note[]) {
  try {
    const t0 = ctx.currentTime + 0.02;
    for (const [f, s, d, type = 'sine', g = 0.15] of notes) {
      const o = ctx.createOscillator();
      const v = ctx.createGain();
      o.type = type;
      o.frequency.value = f;
      v.gain.setValueAtTime(0, t0 + s);
      v.gain.linearRampToValueAtTime(g, t0 + s + 0.01);
      v.gain.exponentialRampToValueAtTime(0.0001, t0 + s + d);
      o.connect(v).connect(ctx.destination);
      o.start(t0 + s);
      o.stop(t0 + s + d + 0.05);
    }
  } catch {
    /* ei ääntä */
  }
}

export const sfx = {
  tick: () => play([[880, 0, 0.06, 'square', 0.05]]),
  whoosh: () => play([[220, 0, 0.25, 'sawtooth', 0.04], [330, 0.05, 0.25, 'sine', 0.08]]),
  reveal: () => play([[523, 0, 0.15], [659, 0.1, 0.15], [784, 0.2, 0.3]]),
  join: () => play([[660, 0, 0.08, 'triangle'], [990, 0.07, 0.12, 'triangle']]),
  doom: () => play([[196, 0, 0.4, 'sawtooth', 0.08], [147, 0.3, 0.6, 'sawtooth', 0.08]]),
  fanfare: () =>
    play([
      [523, 0, 0.18, 'triangle'], [659, 0.18, 0.18, 'triangle'], [784, 0.36, 0.18, 'triangle'],
      [1047, 0.54, 0.6, 'triangle', 0.2], [784, 0.54, 0.6, 'sine', 0.1],
    ]),
};
