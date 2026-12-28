import { useSyncExternalStore } from 'react';
import { jaaPaloihin, type Pala } from './puhepalat.ts';
import { puheeksi } from './puheteksti.ts';
import { AUTOMAATTI, isMuted } from './sound.ts';
import { aanenOsoite, kuunteleValmiita, luetteloLadattu, onValmis, valmiitaOn } from './valmiitAanet.ts';

/**
 * Ääneen lukeminen. Pelin omat tekstit soitetaan kertojan valmiina ääninä, jotka kuulostavat samalta joka laitteella.
 * Pelaajien nimet ja vastaukset lukee selaimen oma puhesynteesi, jos laitteessa on suomenkielinen ääni;
 * muulla kielellä ei lueta, koska suomi kuulostaisi siltä käsittämättömältä.
 */
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

export function finnishVoice(): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  // vain suomi: pelkkä alku "fi" osuisi myös filipinoon (fil-PH)
  const fi = all.filter((v) => /^fi([-_]|$)/i.test(v.lang));
  return fi.find((v) => /natural|online|premium|enhanced/i.test(v.name)) ?? fi[0] ?? null;
}
// Chrome lataa äänet vasta pyydettäessä
synth?.getVoices();

const PUHE = 'halina.puhe';
let puhe = (() => {
  try {
    return localStorage.getItem(PUHE) !== '0';
  } catch {
    return true;
  }
})();

/** Luetaanko pelien kysymykset ja tehtävät ääneen tällä laitteella. Säännöillä on oma kytkimensä. */
export function puheOn() {
  return puhe;
}

const puheKuuntelijat = new Set<() => void>();
/** Kuuntelee ääneen lukemisen muutoksia (esim. vetäjä vaihtaa sen puhelimesta). */
export function kuunteleePuhe(fn: () => void): () => void {
  puheKuuntelijat.add(fn);
  return () => void puheKuuntelijat.delete(fn);
}

export function setPuhe(on: boolean) {
  if (puhe === on) return;
  puhe = on;
  if (!on) stopSpeaking();
  try {
    localStorage.setItem(PUHE, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  puheKuuntelijat.forEach((f) => f());
}

/** Ääneen lukemisen tila Reactille. */
export function usePuhe(): boolean {
  return useSyncExternalStore(kuunteleePuhe, puheOn);
}

/** Luetaanko pelien säännöt ja esittelyt ääneen. Ei riipu kysymysten lukemisesta. */
const OHJEET = 'halina.ohjeet';
let ohjeet = (() => {
  try {
    return localStorage.getItem(OHJEET) !== '0';
  } catch {
    return true;
  }
})();
export const ohjeetOn = () => ohjeet;
export function setOhjeet(on: boolean) {
  if (ohjeet === on) return;
  ohjeet = on;
  try {
    localStorage.setItem(OHJEET, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  puheKuuntelijat.forEach((f) => f());
}
export function useOhjeet(): boolean {
  return useSyncExternalStore(kuunteleePuhe, ohjeetOn);
}

let viimeisin = 0;
/** teksti, jonka selain esti: luetaan, kun lupa tulee */
let estetty: { text: string; at: number; tapa: Puhetapa; laji: Puhelaji } | null = null;

/** Mitä luetaan: säännöillä ja esittelyillä on eri kytkin kuin kysymyksillä. */
export type Puhelaji = 'ohje' | 'kysymys';
/** kertoja: hitaampi ja matalampi ääni (Mökin ihmissusi) */
export type Puhetapa = 'tavallinen' | 'kertoja';

/** Yksi soitin kaikille äänille: puhelin sallii äänen vain soittimelle, jota on kerran käytetty napista. */
let soitin: HTMLAudioElement | null = null;
/** puhe on alkanut eikä ole vielä lopussa */
let kesken = false;

const vaiti = () => {
  if (soitin) {
    soitin.onended = soitin.onerror = null;
    soitin.pause();
  }
  // turha keskeytys voi Chromessa hukata myös uuden tekstin
  if (synth && (synth.speaking || synth.pending)) synth.cancel();
};

/** force = pyydetty napista: luetaan aina, olivatpa kytkimet missä asennossa tahansa. */
export function speak(text: string | undefined, force = false, tapa: Puhetapa = 'tavallinen', laji: Puhelaji = 'kysymys') {
  if (AUTOMAATTI || !text || (!force && (isMuted() || !(laji === 'ohje' ? ohjeet : puhe)))) return;
  const vuoro = ++viimeisin;
  vaiti();
  kesken = true;
  const esta = () => {
    kesken = false;
    estetty = { text, at: Date.now(), tapa, laji };
  };
  const aloita = () => vuoro === viimeisin && lue(jaaPaloihin(text, onValmis), 0, vuoro, tapa, esta);
  // luettelo on yleensä jo ladattu, ja silloin aloitetaan heti: puhelin sallii äänen vain suoraan napin painalluksesta
  if (valmiitaOn()) aloita();
  else void luetteloLadattu.then(aloita);
}

/** Lukee palan ja sen jälkeen loput. */
function lue(palat: Pala[], i: number, vuoro: number, tapa: Puhetapa, esta: () => void) {
  if (vuoro !== viimeisin) return;
  const pala = palat[i];
  if (!pala) {
    kesken = false;
    return;
  }
  let siirretty = false;
  const seuraava = () => {
    if (siirretty) return;
    siirretty = true;
    lue(palat, i + 1, vuoro, tapa, esta);
  };
  if (!pala.avain) return laitteella(pala.teksti, vuoro, tapa, seuraava, esta);
  soitin ??= new Audio();
  const s = soitin;
  const omalla = () => {
    if (siirretty || vuoro !== viimeisin) return;
    siirretty = true;
    laitteella(pala.teksti, vuoro, tapa, () => lue(palat, i + 1, vuoro, tapa, esta), esta);
  };
  s.onended = seuraava;
  s.onerror = omalla;
  s.src = aanenOsoite(pala.avain);
  s.play().catch((e: unknown) => {
    if (vuoro !== viimeisin) return;
    if ((e as DOMException)?.name === 'NotAllowedError') esta();
    // AbortError: soitto keskeytettiin itse
    else if ((e as DOMException)?.name !== 'AbortError') omalla();
  });
  // seuraava pala valmiiksi välimuistiin, jotta väliin ei tule taukoa
  const jatko = palat[i + 1]?.avain;
  if (jatko) void fetch(aanenOsoite(jatko)).catch(() => {});
}

/** Laitteen oma ääni. Jos sitä ei ole, pala jää lukematta ja jatketaan seuraavasta. */
function laitteella(teksti: string, vuoro: number, tapa: Puhetapa, valmis: () => void, esta: () => void) {
  const voice = finnishVoice();
  if (!synth || !voice) {
    // äänet latautuvat sivun avaamisen jälkeen: ensimmäinen teksti odottaa niitä
    if (synth && !synth.getVoices().length && !valmiitaOn()) {
      kesken = false;
      synth.addEventListener('voiceschanged', () => vuoro === viimeisin && finnishVoice() && laitteella(teksti, vuoro, tapa, valmis, esta), { once: true });
    } else valmis();
    return;
  }
  const u = new SpeechSynthesisUtterance(puheeksi(teksti));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = tapa === 'kertoja' ? 0.82 : 0.95;
  u.pitch = tapa === 'kertoja' ? 0.7 : 1;
  u.onend = () => vuoro === viimeisin && valmis();
  u.onerror = (e) => {
    if (vuoro !== viimeisin) return;
    if (e.error === 'not-allowed') esta();
    else valmis();
  };
  synth.speak(u);
}

/** Selain salli äänet: äsken estetty teksti luetaan nyt. */
export function puheSallittu() {
  const e = estetty;
  estetty = null;
  if (e && Date.now() - e.at < 60_000) speak(e.text, false, e.tapa, e.laji);
}

/** Kuuluuko puhe: kertojan valmiit äänet ovat saatavilla tai laitteessa on suomenkielinen ääni. */
export function useSuomiAani(): boolean {
  return useSyncExternalStore(
    (fn) => {
      synth?.addEventListener('voiceschanged', fn);
      const pois = kuunteleValmiita(fn);
      return () => {
        synth?.removeEventListener('voiceschanged', fn);
        pois();
      };
    },
    () => valmiitaOn() || !!finnishVoice(),
  );
}

export function stopSpeaking() {
  viimeisin++;
  estetty = null;
  kesken = false;
  vaiti();
}

/** Onko lukeminen kesken. */
export const puhuuko = () => kesken;
