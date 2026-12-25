import type { Rooli } from '@halina/engine';

/** Uusien pelien tekstit ja värit, joita sekä televisio että puhelin käyttävät. */
export type { Rooli };

export const ROOLIT: Record<Rooli, { nimi: string; kuva: string; ohje: string }> = {
  susi: { nimi: 'Ihmissusi', kuva: 'werewolf', ohje: 'Esitä tavallista mökkiläistä. Voitat, jos muut eivät löydä sinua.' },
  tietaja: { nimi: 'Tietäjä', kuva: 'crystal-ball', ohje: 'Saat joka yö tietää yhdestä pelaajasta, onko hän ihmissusi.' },
  tonttu: { nimi: 'Saunatonttu', kuva: 'shield', ohje: 'Suojelet joka yö yhtä pelaajaa ihmissudelta. Voit valita myös itsesi.' },
  mokkilainen: { nimi: 'Mökkiläinen', kuva: 'wood-cabin', ohje: 'Etsi ihmissusi puhumalla ja äänestämällä.' },
};

export const KOLME_OSAT = [
  { nimi: 'Selitä vapaasti', kuva: 'conversation', saanto: 'Selitä sana omin sanoin. Itse sanaa ei saa sanoa.' },
  { nimi: 'Yksi sana', kuva: 'lips', saanto: 'Sano vain yksi sana jokaisesta kortista.' },
  { nimi: 'Esitä', kuva: 'drama-masks', saanto: 'Esitä sana ilman ääntä.' },
];

/** Peitesanojen kortit, jotka eivät ole kummankaan puolen */
export const KORTIN_VARIT: Record<string, string> = { ei: '#d8cbb4', musta: '#0c1216' };
