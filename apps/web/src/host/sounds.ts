import { useEffect, useRef } from 'react';
import { animaatiotOn, SAHKE_MS } from '../lib/animaatiot.ts';
import { kellotilanne } from '../leiri/kellarikello.tsx';
import { sfx } from '../lib/sound.ts';
import { esilataaTehosteet, soitaTehoste, tehosteetVaiti } from '../lib/tehosteet.ts';
import type { HostLike as HostController } from './controller.ts';

/** Vaiheen ääni. Palauttaa false, jos pelillä ei ole tähän omaa ääntä. */
function pelinAani(kind: string, v: Record<string, any>, vuoro: number): boolean {
  const tulos = (ok: boolean) => (ok ? sfx.ilo() : sfx.pettymys());
  if (soitaTehoste(v, vuoro)) return true;
  switch (kind) {
    case 'l-pommi-purku': v.viime === 'oikein' ? sfx.oikein() : v.viime === 'vaarin' ? sfx.vaarin() : sfx.whoosh(); return true;
    case 'l-pommi-reveal': v.purettu ? sfx.ilo() : sfx.rajahdys(); return true;
    case 'l-vakooja-reveal':
      if (!v.arvaus) return false;
      setTimeout(() => tulos(v.arvaus === v.paikka), animaatiotOn() ? SAHKE_MS : 0);
      return true;
    case 'l-samavihje-reveal':
    case 'l-saanto-reveal': tulos(!!v.oikein); return true;
    case 'l-huijari-reveal': tulos(!!v.kiinni); return true;
    case 'l-peite-vihje':
    case 'l-peite-arvaa':
      if (!v.viime) return false;
      v.viime.vari === v.viime.puoli ? sfx.oikein() : sfx.vaarin();
      return true;
    case 'l-peite-reveal': v.viime?.vari === 'musta' ? sfx.rajahdys() : sfx.ilo(); return true;
    case 'l-pari-vihje':
    case 'l-pari-arvaa':
      if (!v.viime) return false;
      v.viime.laji === 'oma' ? sfx.oikein() : sfx.vaarin();
      return true;
    case 'l-pari-reveal': v.loppu === 'musta' ? sfx.rajahdys() : tulos(v.loppu === 'voitto'); return true;
    case 'l-valhe-reveal':
      if (!animaatiotOn()) return false;
      sfx.jannitys();
      return true;
    case 'l-lahin-reveal':
      if (!animaatiotOn()) return false;
      sfx.nousu();
      return true;
    case 'l-susi-yo': sfx.ulvonta(); return true;
    case 'l-susi-aamu': sfx.aamu(); return true;
    case 'l-koe': case 'l-ovi': sfx.kummitus(); return true;
    case 'l-veri-varoitus': case 'l-veri-alku': case 'l-veri-ansa': case 'l-veri-koe': case 'l-veri-ovi': sfx.kauhu(); return true;
    case 'l-veri-vastaus': v.kellarissa?.length ? sfx.doom() : sfx.oikein(); return true;
    case 'l-veri-tulos': {
      const kohtalot = Object.values((v.kohtalot ?? {}) as Record<string, { elossa: boolean; sormi?: number }>);
      kohtalot.some((k) => !k.elossa || k.sormi !== undefined) ? sfx.isku() : sfx.ilo();
      return true;
    }
    case 'l-veri-pako-tulos': v.vaihdot?.length ? sfx.kauhu() : sfx.whoosh(); return true;
    case 'l-veri-loppu': sfx.fanfare(); return true;
    case 'l-harakka-ask': sfx.raakunta(); return true;
    // maistaminen alkaa aina samalla äänellä: tulos kuuluu vasta, kun se näkyy
    case 'l-sammakko-hups': sfx.pop(); return true;
    case 'l-sammakko-nam': sfx.pop(); setTimeout(() => sfx.oikein(), animaatiotOn() ? 1100 : 0); return true;
    case 'l-puhelin-avaus': sfx.pop(); return true;
    case 'l-vaisto-taso': v.lapi ? sfx.oikein() : sfx.whoosh(); return true;
    // jokainen laskettu kortti naksahtaa: television katsominen ei ole ainoa tapa seurata pinoa
    case 'l-vaisto-peli': if (v.pino || v.tahdella) sfx.pop(); return true;
    case 'l-tikki-peli': if (v.poyta?.length) sfx.pop(); return true;
    case 'l-tikki-ohi': v.tehtavat.some((x: { tila: string }) => x.tila === 'pieleen') ? sfx.vaarin() : v.muuttui?.length ? sfx.oikein() : sfx.pop(); return true;
    case 'l-tikki-vaihto': sfx.whoosh(); return true;
    case 'l-tikki-tulos': v.lapi ? sfx.oikein() : sfx.whoosh(); return true;
    case 'l-tikki-loppu': tulos(v.onnistui > 0); return true;
    case 'l-pokka-vaite': if (v.vaite) sfx.pop(); else sfx.whoosh(); return true;
    // tulos kuuluu samalla hetkellä, kun se näkyy
    case 'l-pokka-tulos': setTimeout(() => (v.piti ? sfx.oikein() : sfx.vaarin()), animaatiotOn() ? 1500 : 0); return true;
    case 'l-kaappi-koodi': sfx.whoosh(); return true;
    case 'l-kaappi-arvaus': if (v.kierros) sfx.pop(); return true;
    case 'l-kaappi-auki': setTimeout(() => tulos(v.avasi.length > 0), animaatiotOn() ? 900 : 0); return true;
    case 'l-karkuri-etsinta': v.vilahti !== null ? sfx.reveal() : sfx.pop(); return true;
    case 'l-karkuri-tulos': v.loytaja ? sfx.oikein() : sfx.ilo(); return true;
    case 'l-hiiri-tulos': setTimeout(() => tulos(Object.values(v.valinnat).includes(v.loppu[v.kysymys])), animaatiotOn() ? 700 : 0); return true;
    case 'l-apinoi-esitys': sfx.pop(); return true;
    case 'l-apinoi-tulos': v.onnistui ? sfx.oikein() : sfx.reveal(); return true;
    case 'l-kymppi-vuoro': case 'l-kymppi-tulos': !v.viime || v.viime.k === undefined ? sfx.whoosh() : v.viime.oikein ? sfx.oikein() : sfx.vaarin(); return true;
    case 'l-sahke-vihje': sfx.whoosh(); return true;
    case 'l-sahke-tulos': sfx.reveal(); return true;
    case 'l-sahke-loppu': sfx.ilo(); return true;
    case 'l-lonkero-vuoro': !v.viime ? sfx.whoosh() : v.viime.putosi ? sfx.reveal() : sfx.pop(); return true;
    case 'l-lonkero-tulos': sfx.ilo(); return true;
    case 'l-vaisto-virhe': sfx.vaarin(); return true;
    case 'l-vaisto-loppu': tulos(!!v.voitto); return true;
    default: return false;
  }
}

/** Äänet isolla näytöllä vaiheen vaihtuessa ja viimeisillä sekunneilla. */
export function useHostSounds(ctrl: HostController) {
  const lastStep = useRef('');
  const lastTick = useRef(-1);
  const roster = useRef(0);

  // äänten järjestys vaihtelee illasta toiseen
  const arpa = useRef(Math.floor(Math.random() * 60));

  const step = ctrl.state?.stepKey ?? '';
  const kind = (ctrl.game?.phase?.view.kind as string | undefined) ?? 'lobby';
  const players = Object.keys(ctrl.roster).length;

  const ohjelma = ctrl.game?.plan;
  const nyt = ohjelma?.[ctrl.game?.roundIndex ?? 0]?.mode;
  const seuraava = ohjelma?.[(ctrl.game?.roundIndex ?? 0) + 1]?.mode;
  useEffect(() => void esilataaTehosteet(nyt, seuraava), [nyt, seuraava]);

  useEffect(() => {
    if (players > roster.current && kind === 'lobby') sfx.join();
    roster.current = players;
  }, [players, kind]);

  useEffect(() => {
    if (!step || step === lastStep.current) return;
    lastStep.current = step;
    // edellisen vaiheen ääni ei jää soimaan, kun peli jatkuu; Kuoppajaisvisassa kellot ja kirkaisut saavat soida loppuun
    if (!kind.startsWith('l-veri')) tehosteetVaiti();
    if (pelinAani(kind, (ctrl.game?.phase?.view ?? {}) as Record<string, any>, (ctrl.game?.step ?? 0) + arpa.current)) return;
    // palkintojenjaolla on omat äänensä, eikä fanfaaria soiteta sen jälkeen toiseen kertaan
    if (kind === 'palkinnot' || (kind === 'podium' && ctrl.game?.phase?.view.juhlittu)) return;
    if (kind === 'podium') sfx.fanfare();
    else if (kind === 'cellar' || kind === 'cellar-verdict') sfx.doom();
    else if (kind.endsWith('reveal') || kind === 'l-susi-loppu' || kind === 'duel-result' || kind === 'scoreboard') sfx.reveal();
    else sfx.whoosh();
  }, [step, kind]);

  useEffect(() => {
    const id = setInterval(() => {
      const s = ctrl.state;
      if (!s || s.paused || !s.input || s.durationMs <= 0) return;
      const jaljella = s.deadline - ctrl.now();
      // pommi tikittää koko ajan ja kiihtyy lopussa
      if (ctrl.game?.phase?.view.kind === 'l-pommi-purku') {
        const vali = jaljella < 10_000 ? 250 : jaljella < 30_000 ? 500 : 1000;
        const n = Math.floor(jaljella / vali);
        if (jaljella > 0 && n !== lastTick.current) {
          lastTick.current = n;
          sfx.tikitys(jaljella < 30_000);
        }
        return;
      }
      // kellarin kello: tikitys alkaa hiljaa, voimistuu koko ajan ja tihenee lopussa
      const kello = ctrl.game?.phase?.view.kello as { aika: number; johdanto: number } | undefined;
      if (kello) {
        const { ms, osa, kay } = kellotilanne(kello, jaljella, s.durationMs);
        const vali = ms < 5000 ? 250 : ms < 12_000 ? 500 : 1000;
        const n = Math.floor(ms / vali);
        if (kay && ms > 0 && n !== lastTick.current) {
          lastTick.current = n;
          sfx.kello(osa, n % 2 === 0);
        }
        return;
      }
      const secs = Math.ceil(jaljella / 1000);
      if (secs <= 5 && secs > 0 && secs !== lastTick.current) {
        lastTick.current = secs;
        sfx.tick();
      }
    }, 100);
    return () => clearInterval(id);
  }, [ctrl]);
}
