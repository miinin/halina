import { useState, type ReactNode } from 'react';
import { t } from './i18n/fi.ts';
import { Varmistus } from './components/ui.tsx';
import { Logo } from './components/Logo.tsx';

const Osa = ({ otsikko, children }: { otsikko: string; children: ReactNode }) => (
  <section className="flex flex-col gap-2">
    <h2 className="font-display text-xl font-extrabold text-accent">{otsikko}</h2>
    {children}
  </section>
);
const Lista = ({ kohdat }: { kohdat: ReactNode[] }) => <ul className="flex list-disc flex-col gap-1.5 pl-5">{kohdat.map((x, i) => <li key={i}>{x}</li>)}</ul>;
const Linkki = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} className="font-bold underline underline-offset-4">{children}</a>;

type Tila = 'valmis' | 'poistetaan' | 'poistettu' | 'osittain';

/** Mitä peli tallentaa, kuka sen näkee ja miten sen saa pois. Pidä sivu ajan tasalla, kun tallennettavat tiedot muuttuvat. */
export default function Tietosuoja() {
  const [tila, setTila] = useState<Tila>('valmis');
  const poista = async () => {
    setTila('poistetaan');
    const { unohdaLaite } = await import('./lib/unohda.ts');
    setTila((await unohdaLaite()) ? 'poistettu' : 'osittain');
  };
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-7 px-5 py-8 text-lg leading-relaxed">
      <header className="flex flex-col gap-3">
        <a href="/" className="flex min-h-11 items-center gap-3 self-start font-display text-xl font-extrabold"><Logo className="h-12 w-auto" />{t.appName}</a>
        <h1 className="font-display text-4xl leading-tight font-extrabold">Tietosuoja</h1>
        <p>Pelissä ei ole tilejä, mainoksia eikä kävijäseurantaa. Se ei kysy sähköpostia eikä puhelinnumeroa. Pelin tiedot poistetaan, kun ilta on ohi.</p>
      </header>

      <Osa otsikko="Mitä peli tallentaa">
        <Lista kohdat={[
          'Nimimerkin, jonka kirjoitat itse. Oikeaa nimeä ei tarvita.',
          'Merkinnän siitä, että laitteella pelaa lapsi, jos valitset sen. Lapsi saa sillä helpompia tehtäviä.',
          'Tunnusvärin, tiimin ja pisteet.',
          'Vastaukset, arvaukset ja piirrokset.',
          'Satunnaisen tunnuksen, jolla peli erottaa laitteet toisistaan. Siitä ei näe, kuka olet.',
        ]} />
      </Osa>

      <Osa otsikko="Kuka tiedot näkee">
        <p>Samassa huoneessa olevat näkevät toistensa nimimerkin, lapsimerkinnän, värin, tiimin ja pisteet. Vastaukset menevät isolle näytölle, joka paljastaa ne pelin sääntöjen mukaan. Muut eivät näe huoneen pelaajia, vaikka arvaisivat huonekoodin. Jos joku liittyy koodilla, hän näkyy heti isolla näytöllä, josta hänet voi poistaa. Kun huoneen ovi on kiinni, tulija koputtaa: vetäjä ja iso näyttö näkevät hänen nimimerkkinsä ja päättävät, pääseekö hän sisään. Peli siirtyy toiselle isolle näytölle vain, kun vetäjä hyväksyy sen puhelimestaan. Jos vetäjän puhelin on kiinni, joku muu pelaajista voi hyväksyä sen.</p>
      </Osa>

      <Osa otsikko="Missä tiedot ovat ja kuinka kauan">
        <Lista kohdat={[
          'Huone tallentuu Googlen Firebase-tietokantaan Belgiaan.',
          'Huone tietoineen poistuu heti, kun iso näyttö lopettaa illan asetuksista (Lopeta ilta) tai luo uuden huoneen.',
          'Unohtuneet huoneet siivotaan kerran päivässä: yli vuorokauden vanha huone poistetaan, jos iso näyttö ei ole enää auki. Viikon vanha poistetaan aina.',
          'Laitteen satunnainen tunnus poistetaan, kun sitä ei ole käytetty noin kuukauteen.',
          <>Google tallentaa palvelun toimintaa varten laitteen IP-osoitteen ja selaimen tyypin. Googlen mukaan ne säilyvät tietokannassa muutaman päivän, kirjautumisessa muutaman viikon ja sivujen jakelussa muutaman kuukauden. Kirjautumisen palvelimet ovat Yhdysvalloissa. <Linkki href="https://firebase.google.com/support/privacy">Googlen kuvaus (englanniksi)</Linkki></>,
        ]} />
      </Osa>

      <Osa otsikko="Mitä jää tälle laitteelle">
        <p>Selain muistaa nimimerkkisi, viimeisimmän huoneen, asetukset ja jo pelatut tehtävät, jotta samat eivät tule heti uudelleen. Peli ei käytä mainosevästeitä.</p>
        {tila === 'poistettu' || tila === 'osittain' ? (
          <p role="status" className="rounded-xl bg-white/12 p-3 font-bold">{tila === 'poistettu' ? 'Pelin tiedot on poistettu tältä laitteelta ja palvelimelta.' : 'Pelin tiedot on poistettu tältä laitteelta. Palvelimeen ei saatu yhteyttä, joten siellä olevat tiedot poistuvat vasta siivouksessa.'}</p>
        ) : (
          <Varmistus className="self-start" disabled={tila === 'poistetaan'} onClick={() => void poista()} varmista="Poistetaanko? Paina uudelleen">{tila === 'poistetaan' ? 'Poistetaan…' : 'Poista pelin tiedot tältä laitteelta'}</Varmistus>
        )}
        <p className="text-base text-white/80">Jos tämä laite on avannut huoneen, nappi poistaa senkin. Jos olet mukana jonkun muun huoneessa, poistut sieltä.</p>
      </Osa>

      <Osa otsikko="Kun lapsi pelaa">
        <p>Kirjoittakaa lapselle keksitty nimi oikean nimen sijaan. Aikuinen voi poistaa lapsen tiedot milloin vain: puhelimessa napautetaan omaa nimeä ja valitaan Poistu pelistä.</p>
      </Osa>

      <Osa otsikko="Kysyttävää?">
        <p>Peli on tehty oman väen ja kavereiden iltoihin. Kysy siltä, joka kutsui sinut mukaan: hän voi myös lopettaa illan ja poistaa kaikki tiedot.</p>
      </Osa>

      <a href="/" className="flex min-h-13 items-center justify-center self-start rounded-lg bg-accent px-6 text-lg font-bold text-ink">{t.common.etusivulle}</a>
    </main>
  );
}
