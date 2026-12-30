import { useLayoutEffect, type RefObject } from 'react';

/** Pienin koko, johon sisältö kutistetaan. Tätä pidempi sisältö vierii, jotta teksti pysyy luettavana. */
const PIENIN = 0.6;

/**
 * Pelissä ei vieritetä: jos sisältö on ruutua korkeampi, se kutistuu juuri sen verran, että kaikki valinnat näkyvät.
 * Mitataan aina, kun sisältö tai ruutu muuttuu. Tulos on ruudun data-koko-tiedossa testejä varten.
 */
export function useMahtuu(ruutu: RefObject<HTMLElement | null>, sisalto: RefObject<HTMLElement | null>, paalla: boolean, vaihe: string) {
  useLayoutEffect(() => {
    const r = ruutu.current;
    const s = sisalto.current;
    if (r && s) return sovittaja(r, s, paalla, () => r.scrollHeight > r.clientHeight + 1);
  }, [ruutu, sisalto, paalla, vaihe]);
}

/**
 * Sama televisiolle: jos tiimejä on monta tai otsikko on pitkä, näkymä kutistuu juuri sen verran, ettei mikään jää ruudun alle.
 * Alaraja on television alareuna tai kokeilusivulla pienoistelevision alareuna.
 */
export function useMahtuuTv(sisalto: RefObject<HTMLElement | null>, vaihe: string) {
  useLayoutEffect(() => {
    const s = sisalto.current;
    const r = s?.closest<HTMLElement>('[data-paaalue]');
    if (!r || !s) return;
    const tv = s.closest<HTMLElement>('[style*="--tvh"]');
    return sovittaja(r, s, true, () => {
      const ala = r.getBoundingClientRect().bottom;
      return tv ? ala > tv.getBoundingClientRect().bottom + 1 : ala + scrollY > innerHeight + 1;
    });
  }, [sisalto, vaihe]);
}

function sovittaja(r: HTMLElement, s: HTMLElement, paalla: boolean, yli: () => boolean) {
  let koko = 1;
  const aseta = (k: number) => {
    koko = k;
    s.style.zoom = k === 1 ? '' : String(k);
    r.dataset.koko = k.toFixed(2);
  };
  const sovita = () => {
    if (koko === 1 && !yli()) return;
    aseta(1);
    for (let n = 1; yli() && 1 - n * 0.04 >= PIENIN; n++) aseta(1 - n * 0.04);
  };
  aseta(1);
  if (!paalla) return;
  sovita();
  // kirjoitettaessa näppäimistö voi madaltaa ruutua: kenttä ei saa silloin muuttua sormen alla
  const kirjoittaa = () => !!s.querySelector('input:not([type=range]):not([type=checkbox]):focus, textarea:focus');
  const tarkista = () => void (kirjoittaa() || sovita());
  const koot = new ResizeObserver(tarkista);
  koot.observe(r);
  koot.observe(s);
  const muutokset = new MutationObserver(tarkista);
  muutokset.observe(s, { childList: true, subtree: true, characterData: true });
  const jalkeen = () => setTimeout(tarkista, 50);
  s.addEventListener('focusout', jalkeen);
  void document.fonts?.ready.then(tarkista);
  return () => {
    koot.disconnect();
    muutokset.disconnect();
    s.removeEventListener('focusout', jalkeen);
  };
}
