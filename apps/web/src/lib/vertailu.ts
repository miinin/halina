import { luettele } from '@halina/engine';
import { t } from '../i18n/fi.ts';

type V = Record<string, any>;
export interface Vastattu {
  teksti: string;
  kuva?: string;
  lisa?: string;
}
/** Paljastus puhelimessa: oikea vastaus ja oma vastaus vierekkäin. */
export interface Vertailu {
  /** mihin vastattiin */
  kysymys?: string;
  otsikko: string;
  oikea: Vastattu;
  omaOtsikko: string;
  /** null = ei vastannut */
  oma: Vastattu | null;
  /** puuttuu, kun vastaus ei ole oikein eikä väärin */
  osui?: boolean;
  /** ensimmäinenkään kortti ei ole oikea vastaus */
  eiOikeaa?: boolean;
  huomio?: string;
}

const s = t.vertailu;
const luku = (n: number) => n.toLocaleString('fi-FI');
/** Vaihtoehto, jota tämä laite äänesti: äänet ovat muodossa vaihtoehto → äänestäjät. */
const omaAani = (aanet: Record<string, string[]> | undefined, uid: string) => Object.entries(aanet ?? {}).find(([, u]) => u.includes(uid))?.[0];

/**
 * Mitä oli oikein ja mitä tämä laite vastasi. Null, jos pelissä ei ole vastausta, jota verrata: silloin pelin oma näkymä riittää.
 * Kartta ja mittari piirretään kuvina (leiri/omavastaus.tsx).
 */
export function vertaa(v: V, uid: string, lapsi: boolean, nimi: (uid: string) => string): Vertailu | null {
  const vastaus = v.vastaukset?.[uid] as number | undefined;
  const perus = { otsikko: t.oikeaVastaus, omaOtsikko: s.sinun };
  switch (v.kind) {
    case 'l-harakka-reveal':
    case 'l-suurennus-reveal': {
      const o = v.options as { e: string; n: string }[];
      const n = v.kind === 'l-harakka-reveal' ? vastaus : (v.lukitukset?.[uid]?.n as number | undefined);
      const x = (i: number): Vastattu => ({ teksti: o[i].n, kuva: o[i].e });
      return { ...perus, kysymys: v.kysymys ?? s.mikaKuvassa, oikea: x(v.correct), oma: n === undefined ? null : x(n), osui: n === v.correct };
    }
    case 'l-visa-reveal': {
      const taso = lapsi ? 'kids' : 'adults';
      const q = v[taso] as { prompt: string; options: string[]; pics?: string[] };
      const x = (i: number): Vastattu => ({ teksti: q.options[i], ...(q.pics ? { kuva: q.pics[i] } : {}) });
      return { ...perus, kysymys: q.prompt, oikea: x(v.correct[taso]), oma: vastaus === undefined ? null : x(vastaus), osui: vastaus === v.correct[taso] };
    }
    case 'l-veri-vastaus': {
      if (v.muoto === 'arvio') {
        const n = vastaus === undefined ? null : Math.abs(vastaus - v.vastaus);
        return { ...perus, kysymys: v.prompt, oikea: { teksti: `${luku(v.vastaus)} ${v.yksikko}` }, oma: n === null ? null : { teksti: `${luku(vastaus!)} ${v.yksikko}`, lisa: n ? s.ero(luku(n)) : s.tasan }, osui: (v.tiesivat as string[]).includes(uid) };
      }
      if (v.muoto === 'kuka') return { ...perus, kysymys: v.prompt, oikea: { teksti: v.vastaus }, oma: v.vastaukset?.[uid] ? { teksti: v.vastaukset[uid] } : null, osui: (v.tiesivat as string[]).includes(uid) };
      if (v.muoto === 'tuomio') return { kysymys: `Kuka teistä ${v.prompt}`, otsikko: s.porukanValinta, oikea: { teksti: luettele((v.valitut as string[]).map(nimi)) || s.eriMielta }, omaOtsikko: s.sinunAanesi, oma: v.vastaukset?.[uid] ? { teksti: nimi(v.vastaukset[uid]) } : null, osui: (v.tiesivat as string[]).includes(uid) };
      const o = v.options as string[];
      return { ...perus, kysymys: v.prompt, oikea: { teksti: o[v.correct] }, oma: vastaus === undefined ? null : { teksti: o[vastaus] }, osui: vastaus === v.correct };
    }
    case 'l-lahin-reveal': {
      const arvaukset = (v.arvaukset ?? []) as { uid: string; n: number }[];
      const oma = arvaukset.find((x) => x.uid === uid);
      const ero = oma ? Math.abs(oma.n - v.answer) : 0;
      const lahin = !!oma && (ero === 0 || (arvaukset.length > 1 && (v.lahimmat as string[]).includes(uid)));
      return { ...perus, kysymys: v.prompt, oikea: { teksti: `${luku(v.answer)} ${v.unit}` }, oma: oma ? { teksti: `${luku(oma.n)} ${v.unit}`, lisa: ero === 0 ? s.tasan : lahin ? s.lahimpana : s.ero(luku(ero)) } : null, osui: lahin };
    }
    case 'l-eniten-reveal': {
      const ketka = v.henkilot as { id: string; name: string }[];
      const valitut = (v.valitut ?? []) as string[];
      const oma = omaAani(v.aanet, uid);
      return {
        kysymys: s.kukaMeista(v.prompt), otsikko: s.porukanValinta, oikea: { teksti: valitut.length ? luettele(ketka.filter((h) => valitut.includes(h.id)).map((h) => h.name)) : s.eriMielta },
        omaOtsikko: s.sinunAanesi, oma: oma === undefined ? null : { teksti: ketka.find((h) => h.id === oma)?.name ?? '' }, osui: oma !== undefined && valitut.includes(oma),
      };
    }
    case 'l-sutkaus-reveal': {
      const o = v.options as { id: string; text: string }[];
      const aania = (id: string) => (v.aanet?.[id]?.length ?? 0) as number;
      const eniten = Math.max(0, ...o.map((x) => aania(x.id)));
      if (!eniten) return null;
      const parhaat = o.filter((x) => aania(x.id) === eniten);
      const oma = omaAani(v.aanet, uid);
      return {
        kysymys: v.prompt, otsikko: s.enitenAania, oikea: { teksti: parhaat.length > 2 ? s.tasapeli(parhaat.length) : parhaat.map((x) => x.text).join(' / '), lisa: s.aania(eniten) },
        omaOtsikko: s.sinunAanesi, oma: oma === undefined ? null : { teksti: o.find((x) => x.id === oma)?.text ?? '' },
      };
    }
    case 'l-huijari-reveal': {
      const loppu = v.kiinni ? s.jaiKiinni : s.paasiPakoon;
      if (v.huijari === uid) {
        const aanet = Object.values((v.aanet ?? {}) as Record<string, string[]>).flat().length;
        return { kysymys: v.task, otsikko: s.huijariOli, oikea: { teksti: s.sina, kuva: 'spy' }, omaOtsikko: s.sinuaEpaili, oma: { teksti: `${v.aanet?.[uid]?.length ?? 0} / ${aanet}`, lisa: loppu }, osui: !v.kiinni };
      }
      const oma = omaAani(v.aanet, uid);
      return { kysymys: v.task, otsikko: s.huijariOli, oikea: { teksti: nimi(v.huijari), kuva: 'spy', lisa: loppu }, omaOtsikko: s.sinaEpailit, oma: oma === undefined ? null : { teksti: nimi(oma) }, osui: oma === v.huijari };
    }
    case 'l-valhe-reveal': {
      const o = v.options as { id: string; text: string; uids?: string[]; truth?: boolean }[];
      const totta = o.find((x) => x.truth);
      const oma = o.find((x) => x.id === omaAani(v.aanet, uid));
      const uskoi = o.filter((x) => x.uids?.includes(uid)).reduce((n, x) => n + (v.aanet?.[x.id]?.length ?? 0), 0);
      return {
        ...perus, kysymys: v.prompt, oikea: { teksti: totta?.text ?? '' },
        oma: oma ? { teksti: oma.text, ...(oma.truth ? {} : { lisa: oma.uids?.length ? s.keksija(luettele(oma.uids.map(nimi))) : s.pelinKeksima }) } : null,
        osui: !!oma?.truth, ...(uskoi ? { huomio: s.uskottiin(uskoi) } : {}),
      };
    }
    case 'l-porukka-reveal': {
      const arvaukset = (v.arvaukset ?? {}) as Record<string, unknown>;
      const oma = arvaukset[uid];
      if (v.laji === 'moni') return { ...perus, kysymys: v.prompt, oikea: { teksti: `${v.oikea} / ${v.kaikki}` }, oma: oma === undefined ? null : { teksti: `${oma}` }, osui: oma === v.oikea };
      const oikein = v.laji === 'mita' ? v.oikea : v.uid;
      const x = (a: unknown): Vastattu => ({ teksti: v.laji === 'mita' ? (v.options as string[])[a as number] : nimi(a as string) });
      const otsikko = v.laji === 'mita' ? t.oikeaVastaus : s.kirjoittaja;
      if (v.uid === uid) {
        const muut = Object.entries(arvaukset).filter(([u]) => u !== uid);
        return { kysymys: v.prompt, otsikko: s.sinaVastasit, oikea: { teksti: v.laji === 'mita' ? x(oikein).teksti : v.vastaus }, omaOtsikko: s.sinutTunsi, oma: { teksti: `${muut.filter(([, a]) => a === oikein).length} / ${muut.length}` } };
      }
      return { kysymys: v.prompt, otsikko, oikea: x(oikein), omaOtsikko: s.sinun, oma: oma === undefined ? null : x(oma), osui: oma === oikein };
    }
    case 'l-aalto-reveal': {
      const pari = (v.parit as { uids: string[]; sanat?: Record<string, string>[]; sana: string }[]).find((x) => x.uids.includes(uid));
      const viime = pari?.sanat?.at(-1);
      if (!pari || !viime) return null;
      const toinen = pari.uids.find((u) => u !== uid)!;
      const osui = !!pari.sana;
      return { otsikko: s.parinSana(nimi(toinen)), oikea: { teksti: viime[toinen] ?? s.tyhja }, omaOtsikko: s.sinunSanasi, oma: { teksti: viime[uid] ?? s.tyhja }, ...(osui ? { osui } : { eiOikeaa: true }), huomio: osui ? s.samaSana : s.eriSana };
    }
    default:
      return null;
  }
}
