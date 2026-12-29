/**
 * Pelaajien hahmot: sama tunnus kuin tunnusvärillä (AVATARS). Kuvat ovat kansiossa assets/hahmot ja ne tuodaan
 * skriptillä apps/web/scripts/hahmot.py. Kun kuvia ei ole, pelaajan merkkinä ovat nimikirjaimet tunnusvärillä.
 */
export const HAHMOT: Record<string, { nimi: string; kuva: string }> = {
  fox: { nimi: 'Kettu', kuva: 'kettu' },
  octopus: { nimi: 'Hauki', kuva: 'hauki' },
  tiger: { nimi: 'Saunatonttu', kuva: 'saunatonttu' },
  mopo: { nimi: 'Mummon mopo', kuva: 'mopo' },
  bear: { nimi: 'Karhu', kuva: 'karhu' },
  unicorn: { nimi: 'Hirvi', kuva: 'hirvi' },
  dog: { nimi: 'Majava', kuva: 'majava' },
  hedgehog: { nimi: 'Siili', kuva: 'siili' },
  owl: { nimi: 'Pöllö', kuva: 'pollo' },
  monkey: { nimi: 'Lokki', kuva: 'lokki' },
  frog: { nimi: 'Sammakko', kuva: 'sammakko' },
  orava: { nimi: 'Orava', kuva: 'orava' },
  penguin: { nimi: 'Joutsen', kuva: 'joutsen' },
  panda: { nimi: 'Norppa', kuva: 'norppa' },
  chick: { nimi: 'Kukko', kuva: 'kukko' },
  cat: { nimi: 'Ilves', kuva: 'ilves' },
  koala: { nimi: 'Hyttynen', kuva: 'hyttynen' },
  makkara: { nimi: 'Grillimakkara', kuva: 'makkara' },
  whale: { nimi: 'Kahvipannu', kuva: 'kahvipannu' },
  saapas: { nimi: 'Kumisaapas', kuva: 'kumisaapas' },
};

const PIENET = import.meta.glob<string>('../assets/hahmot/pieni/*.webp', { eager: true, query: '?url', import: 'default' });
const ISOT = import.meta.glob<string>('../assets/hahmot/*.webp', { eager: true, query: '?url', import: 'default' });

/** Hahmon kuva tai undefined, jos sitä ei ole vielä tuotu. */
export function hahmokuva(id: string, iso = false): string | undefined {
  const k = HAHMOT[id]?.kuva;
  return k && (iso ? ISOT[`../assets/hahmot/${k}.webp`] : PIENET[`../assets/hahmot/pieni/${k}.webp`]);
}
/** Hahmot otetaan käyttöön vasta, kun jokaisella on kuva: muuten osa pelaajista olisi hahmoja ja osa kirjaimia. */
export const HAHMOJA_ON = Object.keys(HAHMOT).every((id) => hahmokuva(id) && hahmokuva(id, true));
