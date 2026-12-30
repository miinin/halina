import { useEffect, useState, useSyncExternalStore } from 'react';

/** Äänet syntetisoidaan WebAudiolla – ei äänitiedostoja ladattavaksi. */
/** freq 0 = kohina (räjähdys, tuuli); loppu = taajuus, johon ääni liukuu */
type Note = [freq: number, startS: number, durS: number, type?: OscillatorType, gain?: number, loppu?: number];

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

/** Yhteinen äänilähtö myös äänitetyille tehosteille (tehosteet.ts). */
export function aanikonteksti(): AudioContext {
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
        void aanikonteksti().resume().catch(() => {});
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
    const c = aanikonteksti();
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
    for (const [f, s, d, type = 'sine', g = 0.15, loppu] of notes) {
      const v = ctx.createGain();
      let o: OscillatorNode | AudioBufferSourceNode;
      if (f) {
        o = ctx.createOscillator();
        o.type = type;
        o.frequency.setValueAtTime(f, t0 + s);
        if (loppu) o.frequency.exponentialRampToValueAtTime(loppu, t0 + s + d);
      } else {
        const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * (d + 0.1)), ctx.sampleRate);
        const x = b.getChannelData(0);
        // tummennettu kohina: jokainen näyte on osin edellisen jatkoa
        for (let i = 1; i < x.length; i++) x[i] = x[i - 1] * 0.94 + (Math.random() * 2 - 1) * 0.3;
        o = ctx.createBufferSource();
        o.buffer = b;
      }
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
  oikein: () => play([[784, 0, 0.12, 'triangle'], [1175, 0.09, 0.3, 'triangle']]),
  vaarin: () => play([[175, 0, 0.16, 'square', 0.06], [131, 0.16, 0.3, 'square', 0.06]]),
  ilo: () => play([[523, 0, 0.14, 'triangle'], [659, 0.1, 0.14, 'triangle'], [784, 0.2, 0.14, 'triangle'], [1047, 0.3, 0.5, 'triangle', 0.18]]),
  pettymys: () => play([[330, 0, 0.24, 'triangle', 0.12, 311], [294, 0.22, 0.24, 'triangle', 0.12, 277], [247, 0.44, 0.6, 'triangle', 0.13, 175]]),
  /** jännitys ennen totuutta (Pötypuhetta): totuus syttyy 1,3 sekunnin kohdalla */
  jannitys: () => play([...Array.from({ length: 13 }, (_, i): Note => [98, i * 0.1, 0.09, 'triangle', 0.05 + i * 0.008]), [523, 1.3, 0.2], [659, 1.34, 0.2], [784, 1.38, 0.5]]),
  /** luku juoksee ylös (Lähimmäs) */
  nousu: () => play([...Array.from({ length: 9 }, (_, i): Note => [330 + i * 48, i * 0.1, 0.05, 'triangle', 0.07]), [1047, 1, 0.45, 'triangle', 0.16]]),
  pop: () => play([[330, 0, 0.12, 'triangle', 0.16, 700]]),
  /** pommin kello: viimeisillä sekunneilla kovempi */
  tikitys: (kova: boolean) => play([[kova ? 1320 : 980, 0, 0.035, 'square', kova ? 0.07 : 0.03], [kova ? 990 : 740, 0.05, 0.03, 'square', kova ? 0.05 : 0.02]]),
  /** Kellarin kello: tik ja tak, joiden alla on matala sydämenlyönti. `osa` on kulunut aika 0–1, ja ääni voimistuu sen mukana. */
  kello: (osa: number, tak: boolean) => { const g = 0.02 + 0.14 * osa * osa; play([[tak ? 760 : 1080, 0, 0.04, 'square', g], [tak ? 88 : 112, 0, 0.12, 'sine', g * 2, 55]]); },
  rajahdys: () => play([[0, 0, 1.6, 'sine', 0.7], [110, 0, 0.9, 'sawtooth', 0.16, 30]]),
  ulvonta: () => play([[290, 0, 0.7, 'sine', 0.13, 560], [560, 0.65, 1.1, 'sine', 0.13, 330], [292, 0.03, 0.7, 'triangle', 0.04, 566]]),
  kummitus: () => play([[420, 0, 0.6, 'sine', 0.1, 620], [620, 0.55, 0.9, 'sine', 0.1, 300]]),
  /** Kuoppajaisvisa: matala, hieman epävireinen humina */
  kauhu: () => play([[58, 0, 1.9, 'sawtooth', 0.09, 49], [61.5, 0, 1.9, 'sawtooth', 0.07, 51], [0, 0.1, 1.3, 'sine', 0.12]]),
  /** kirves osuu pöytään samalla hetkellä kuin ruudulla */
  isku: () => play([[1500, 0.6, 0.05, 'square', 0.04, 500], [0, 0.63, 0.3, 'sine', 0.7], [95, 0.63, 0.4, 'square', 0.16, 38], [58, 0.9, 1.3, 'sawtooth', 0.07, 47]]),
  aamu: () => play([[2093, 0, 0.07, 'sine', 0.06, 2600], [2093, 0.13, 0.07, 'sine', 0.06, 2600], [1760, 0.42, 0.12, 'sine', 0.06, 2349], [2349, 0.6, 0.1, 'sine', 0.06, 1900]]),
  raakunta: () => play([0, 0.13, 0.26, 0.39].map((s): Note => [620, s, 0.09, 'sawtooth', 0.06, 380])),
  fanfare: () =>
    play([
      [523, 0, 0.18, 'triangle'], [659, 0.18, 0.18, 'triangle'], [784, 0.36, 0.18, 'triangle'],
      [1047, 0.54, 0.6, 'triangle', 0.2], [784, 0.54, 0.6, 'sine', 0.1],
    ]),
};
