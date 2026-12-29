/** Nimi saa vaihtaa riviä vain sanojen välistä ja plussan jälkeen (Anni+Eetu), ei keskeltä nimeä. */
export const rivitettava = (nimi: string) => nimi.replace(/\+(?=\S)/g, '+\u200b');
/** Sekunnit puheena: "6 minuuttia 41 sekuntia". */
export function kestona(s: number): string {
  const [min, sek] = [Math.floor(s / 60), Math.round(s % 60)];
  return [min ? `${min} ${min === 1 ? 'minuutti' : 'minuuttia'}` : '', sek || !min ? `${sek} ${sek === 1 ? 'sekunti' : 'sekuntia'}` : ''].filter(Boolean).join(' ');
}
/** Pisin pala, joka ei voi jakautua riveille. Tällä mitoitetaan kirjasimen koko. */
export const pisinPala = (teksti: string) => Math.max(1, ...rivitettava(teksti).split(/[\s\u200b]+/).map((x) => x.length));
