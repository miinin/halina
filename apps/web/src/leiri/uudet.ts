import type { Rooli } from '@halina/engine';

/** Uusien pelien tekstit ja värit, joita sekä televisio että puhelin käyttävät. */
export type { Rooli };

export const ROOLIT: Record<Rooli, { nimi: string; kuva: string; ohje: string }> = {
  susi: { nimi: 'Ihmissusi', kuva: 'werewolf', ohje: 'Esitä tavallista mökkiläistä. Voitat, jos muut eivät löydä sinua.' },
  kaksonen: { nimi: 'Kaksonen', kuva: 'shaking-hands', ohje: 'Mökissä on kaksi kaksosta, ja te tunnette toisenne. Voit siis luottaa häneen.' },
  naapuri: { nimi: 'Utelias naapuri', kuva: 'spyglass', ohje: 'Vahdit joka yö yhtä pelaajaa ja saat aamulla tietää, liikkuiko hän yöllä.' },
  narri: { nimi: 'Mökin narri', kuva: 'clown', ohje: 'Olet yksin omalla puolellasi. Voitat, jos muut äänestävät sinut saunaan!' },
  tietaja: { nimi: 'Tietäjä', kuva: 'crystal-ball', ohje: 'Saat joka yö tietää yhdestä pelaajasta, onko hän ihmissusi.' },
  tonttu: { nimi: 'Saunatonttu', kuva: 'shield', ohje: 'Suojelet joka yö yhtä pelaajaa ihmissudelta. Voit valita myös itsesi.' },
  mokkilainen: { nimi: 'Mökkiläinen', kuva: 'wood-cabin', ohje: 'Etsi ihmissusi puhumalla ja äänestämällä.' },
};

/** Pommin värit (POMMI_VARIT) sanan ”montako” kanssa */
export const VARI_PARTITIIVI = ['punaista', 'keltaista', 'sinistä', 'vihreää'];

export const KOLME_OSAT = [
  { nimi: 'Selitä vapaasti', kuva: 'conversation', saanto: 'Selitä sana omin sanoin. Itse sanaa ei saa sanoa.' },
  { nimi: 'Yksi sana', kuva: 'lips', saanto: 'Sano vain yksi sana jokaisesta kortista.' },
  { nimi: 'Esitä', kuva: 'drama-masks', saanto: 'Esitä sana ilman ääntä.' },
];

/** Peitesanojen kortit, jotka eivät ole kummankaan puolen */
export const KORTIN_VARIT: Record<string, string> = { ei: '#d8cbb4', musta: '#0c1216' };
