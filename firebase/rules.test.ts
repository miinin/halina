import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { get, ref, remove, serverTimestamp, set, update } from 'firebase/database';

let env: RulesTestEnvironment;
const CODE = 'KDRT';

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-halina',
    database: { rules: readFileSync('firebase/database.rules.json', 'utf8'), host: '127.0.0.1', port: 9000 },
  });
});
afterAll(() => env.cleanup());

const db = (uid: string | null) => (uid ? env.authenticatedContext(uid).database() : env.unauthenticatedContext().database());

async function seedRoom(phase: { stepKey: string; paused?: boolean; deadline?: number; durationMs?: number; input?: string } = { stepKey: 's1' }) {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const d = ctx.database();
    await set(ref(d), {
      codes: { [CODE]: { hostUid: 'host', createdAt: Date.now() } },
      rooms: {
        [CODE]: {
          meta: { hostUid: 'host', status: 'playing', vetaja: 'alice' },
          state: { stepKey: phase.stepKey, paused: phase.paused ?? false, deadline: phase.deadline ?? Date.now() + 30_000, durationMs: phase.durationMs ?? 30_000, input: phase.input ?? 'mc' },
          secret: { alice: { stepKey: phase.stepKey, data: '{"title":"Hevonen hississä"}' } },
          players: { alice: { name: 'Alice', avatar: 'fox', score: 100, alive: true, connected: true } },
        },
      },
      hostOnly: { [CODE]: { answerKey: { s1: 2 } } },
    });
  });
}

beforeEach(async () => {
  await env.clearDatabase();
  await seedRoom();
});

describe('huonekoodit', () => {
  it('vapaan koodin voi varata itselleen', async () => {
    await assertSucceeds(set(ref(db('h2'), 'codes/ABCD'), { hostUid: 'h2', createdAt: serverTimestamp() }));
  });
  it('varattua koodia ei voi viedä', async () => {
    await assertFails(set(ref(db('h2'), `codes/${CODE}`), { hostUid: 'h2', createdAt: serverTimestamp() }));
  });
  it('yli 24 h vanhan koodin voi varata uudelleen', async () => {
    await env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), 'codes/WXYZ'), { hostUid: 'old', createdAt: Date.now() - 25 * 3600_000 }));
    await assertSucceeds(set(ref(db('h2'), 'codes/WXYZ'), { hostUid: 'h2', createdAt: serverTimestamp() }));
  });
  it('koodissa ei saa olla sekoittuvia kirjaimia', async () => {
    await assertFails(set(ref(db('h2'), 'codes/ABCO'), { hostUid: 'h2', createdAt: serverTimestamp() }));
  });
  it('koodin tiedot lukee vain sen varannut host', async () => {
    await assertFails(get(ref(db(null), `codes/${CODE}`)));
    await assertFails(get(ref(db('bob'), `codes/${CODE}`)));
    await assertFails(get(ref(db('bob'), 'codes')));
    await assertSucceeds(get(ref(db('host'), `codes/${CODE}/hostUid`)));
  });
});

describe('huone', () => {
  it('huoneeseen liittyneet lukevat tilan, vain host kirjoittaa', async () => {
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/state`)));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/state/phase`), 'hacked'));
    await assertSucceeds(set(ref(db('host'), `rooms/${CODE}/state/phase`), 'reveal'));
  });
  it('koodin arvannut ulkopuolinen ei näe pelaajia eikä peliä', async () => {
    for (const x of ['', '/players', '/players/alice', '/state', '/progress', '/aula', '/joukkueet', '/kicked', '/secret', '/inputs', '/ohjaus']) await assertFails(get(ref(db('mallory'), `rooms/${CODE}${x}`)));
    await assertFails(get(ref(db('mallory'), 'rooms')));
    // liittymislomake tarvitsee vain nämä: onko huone olemassa ja onko minut poistettu
    await assertSucceeds(get(ref(db('mallory'), `rooms/${CODE}/meta`)));
    await assertSucceeds(get(ref(db('mallory'), `rooms/${CODE}/kicked/mallory`)));
    await assertSucceeds(get(ref(db('mallory'), `rooms/${CODE}/players/mallory`)));
    await assertFails(get(ref(db('mallory'), `rooms/${CODE}/kicked/alice`)));
  });
  it('host poistaa illan päätteeksi huoneen kaikkine tietoineen', async () => {
    const kaikki = { [`rooms/${CODE}`]: null, [`hostOnly/${CODE}`]: null, [`codes/${CODE}`]: null };
    await assertFails(update(ref(db('alice')), kaikki));
    await assertSucceeds(update(ref(db('host')), kaikki));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/players/alice`), { name: 'Alice', avatar: 'fox', score: 0, alive: true }));
  });
  it('salaista tilaa lukee vain host', async () => {
    await assertFails(get(ref(db('alice'), `hostOnly/${CODE}`)));
    await assertSucceeds(get(ref(db('host'), `hostOnly/${CODE}`)));
  });
});

describe('ruudun vaihto', () => {
  const pyynto = (uid: string) => ({ uid, numero: 42, at: serverTimestamp() });
  const hyvaksy = (kuka: string, uusi: string) => update(ref(db(kuka)), { [`codes/${CODE}/hostUid`]: uusi, [`rooms/${CODE}/siirto/vastaus`]: 'kylla' });
  const lisaaBob = (vetajaPaikalla: boolean) =>
    env.withSecurityRulesDisabled((ctx) =>
      update(ref(ctx.database(), `rooms/${CODE}/players`), { bob: { name: 'Bob', avatar: 'cat', score: 0, alive: true, connected: true }, 'alice/connected': vetajaPaikalla }),
    );

  it('uusi ruutu saa huoneen vasta vetäjän luvalla', async () => {
    await assertFails(update(ref(db('uusi'), `codes/${CODE}`), { hostUid: 'uusi' }));
    await assertSucceeds(set(ref(db('uusi'), `rooms/${CODE}/siirto`), pyynto('uusi')));
    await assertFails(update(ref(db('uusi'), `codes/${CODE}`), { hostUid: 'uusi' }));
    await assertFails(get(ref(db('uusi'), `hostOnly/${CODE}`)));
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/siirto`)));
    await assertSucceeds(hyvaksy('alice', 'uusi'));
    await assertSucceeds(get(ref(db('uusi'), `hostOnly/${CODE}`)));
    await assertSucceeds(update(ref(db('uusi'), `rooms/${CODE}`), { 'meta/hostUid': 'uusi', siirto: null }));
    // vanha ruutu ei enää ohjaa peliä eikä näe salaista tilaa
    await assertFails(set(ref(db('host'), `rooms/${CODE}/state/phase`), 'reveal'));
    await assertFails(get(ref(db('host'), `hostOnly/${CODE}`)));
  });
  it('vetäjä voi antaa huoneen vain sille, joka sitä pyysi, eikä koodin ikä muutu', async () => {
    await assertFails(hyvaksy('alice', 'uusi'));
    await assertSucceeds(set(ref(db('uusi'), `rooms/${CODE}/siirto`), pyynto('uusi')));
    await assertFails(hyvaksy('alice', 'mallory'));
    await assertFails(update(ref(db('alice')), { [`codes/${CODE}`]: { hostUid: 'uusi', createdAt: serverTimestamp() } }));
    await assertFails(remove(ref(db('alice'), `codes/${CODE}`)));
  });
  it('muu pelaaja hyväksyy vain, jos vetäjän puhelin on kiinni', async () => {
    await assertSucceeds(set(ref(db('uusi'), `rooms/${CODE}/siirto`), pyynto('uusi')));
    await assertFails(hyvaksy('mallory', 'uusi'));
    await lisaaBob(true);
    await assertFails(hyvaksy('bob', 'uusi'));
    await lisaaBob(false);
    await assertSucceeds(hyvaksy('bob', 'uusi'));
  });
  it('vanhentunutta pyyntöä ei voi hyväksyä', async () => {
    await env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), `rooms/${CODE}/siirto`), { uid: 'uusi', numero: 42, at: Date.now() - 6 * 60_000 }));
    await assertFails(hyvaksy('alice', 'uusi'));
  });
  it('pyynnön tekee ja peruu vain pyytäjä itse, eikä se syrjäytä toista kesken olevaa', async () => {
    await assertFails(set(ref(db('uusi'), `rooms/${CODE}/siirto`), pyynto('joku-muu')));
    await assertFails(set(ref(db('uusi'), `rooms/${CODE}/siirto`), { ...pyynto('uusi'), numero: 'x' }));
    await assertFails(set(ref(db('uusi'), 'rooms/WXYZ/siirto'), pyynto('uusi')));
    await assertSucceeds(set(ref(db('uusi'), `rooms/${CODE}/siirto`), pyynto('uusi')));
    await assertFails(set(ref(db('mallory'), `rooms/${CODE}/siirto`), pyynto('mallory')));
    await assertFails(remove(ref(db('mallory'), `rooms/${CODE}/siirto`)));
    await assertFails(get(ref(db('mallory'), `rooms/${CODE}/siirto`)));
    await assertSucceeds(remove(ref(db('uusi'), `rooms/${CODE}/siirto`)));
  });
});

describe('pelaajat', () => {
  it('pelaaja luo oman rivinsä nollapisteillä', async () => {
    await assertSucceeds(
      set(ref(db('bob'), `rooms/${CODE}/players/bob`), { name: 'Bob', avatar: 'cat', score: 0, alive: true, connected: true }),
    );
  });
  it('pelaaja ei voi antaa itselleen pisteitä', async () => {
    await assertFails(
      set(ref(db('bob'), `rooms/${CODE}/players/bob`), { name: 'Bob', avatar: 'cat', score: 5000, alive: true }),
    );
    await assertFails(update(ref(db('alice'), `rooms/${CODE}/players/alice`), { score: 9999 }));
    await assertSucceeds(update(ref(db('alice'), `rooms/${CODE}/players/alice`), { name: 'Liisa', connected: false }));
    await assertSucceeds(update(ref(db('alice'), `rooms/${CODE}/players/alice`), { lapsi: true }));
    await assertFails(update(ref(db('alice'), `rooms/${CODE}/players/alice`), { lapsi: 'kyllä' }));
    await assertFails(update(ref(db('bob'), `rooms/${CODE}/players/alice`), { lapsi: false }));
  });
  it('toisen pelaajan riviä ei voi muokata, oman voi poistaa', async () => {
    await assertFails(update(ref(db('bob'), `rooms/${CODE}/players/alice`), { name: 'Hölmö' }));
    await assertFails(remove(ref(db('bob'), `rooms/${CODE}/players/alice`)));
    await assertSucceeds(remove(ref(db('alice'), `rooms/${CODE}/players/alice`)));
    // yhteyden katkeaminen lähtemisen jälkeen ei jätä puolikasta riviä
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/players/alice/connected`), false));
  });
  it('nimi 1–24 merkkiä', async () => {
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/players/bob`), { name: 'x'.repeat(25), avatar: 'cat', score: 0, alive: true }));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/players/bob`), { name: '', avatar: 'cat', score: 0, alive: true }));
  });
  it('poistettu pelaaja ei voi palata', async () => {
    await env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), `rooms/${CODE}/kicked/bob`), true));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/players/bob`), { name: 'Bob', avatar: 'cat', score: 0, alive: true }));
  });
  it('host voi asettaa pisteet ja poistaa pelaajan', async () => {
    await assertSucceeds(update(ref(db('host'), `rooms/${CODE}/players/alice`), { score: 1234, alive: false }));
    await assertSucceeds(remove(ref(db('host'), `rooms/${CODE}/players/alice`)));
  });
});

describe('leirit', () => {
  it('laite valitsee leirinsä', async () => {
    await assertSucceeds(set(ref(db('bob'), `rooms/${CODE}/players/bob`), { name: 'Bob', avatar: 'cat', score: 0, alive: true, connected: true, team: 'miehet' }));
    await assertFails(update(ref(db('bob'), `rooms/${CODE}/players/bob`), { team: 'x'.repeat(17) }));
    await assertFails(update(ref(db('bob'), `rooms/${CODE}/players/alice`), { team: 'miehet' }));
    await assertSucceeds(update(ref(db('host'), `rooms/${CODE}/players/alice`), { team: 'lapset' }));
  });
  it('salaisen kortin näkee vain oma laite, ja sen kirjoittaa vain host', async () => {
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/secret/alice`)));
    await assertFails(get(ref(db('bob'), `rooms/${CODE}/secret/alice`)));
    await assertFails(get(ref(db('bob'), `rooms/${CODE}/secret`)));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/secret/alice`), { stepKey: 's1', data: '{}' }));
    await assertSucceeds(set(ref(db('host'), `rooms/${CODE}/secret/bob`), { stepKey: 's1', data: '{}' }));
  });
});

describe('syötteet', () => {
  const input = (v: unknown) => ({ value: v, at: serverTimestamp() });

  it('pelaaja kirjoittaa omaan syötteeseensä nykyisessä vaiheessa', async () => {
    await assertSucceeds(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(2)));
  });
  it('ei toisen puolesta', async () => {
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/inputs/s1/alice`), input(2)));
  });
  it('ei vanhaan vaiheeseen', async () => {
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s0/alice`), input(2)));
  });
  it('ei tauolla', async () => {
    await seedRoom({ stepKey: 's1', paused: true });
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(2)));
  });
  it('ei aikarajan jälkeen (1 s armonaika)', async () => {
    await seedRoom({ stepKey: 's1', deadline: Date.now() - 5000 });
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(2)));
  });
  it('aikaleima tulee palvelimelta', async () => {
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), { value: 2, at: 1 }));
  });
  it('vapaateksti enintään 60 merkkiä', async () => {
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input('x'.repeat(61))));
  });
  it('piirros saa olla pitkä, mutta vain piirtämisvaiheessa', async () => {
    const kuva = `0${'7f'.repeat(5000)}`;
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(kuva)));
    await seedRoom({ stepKey: 's1', input: 'draw' });
    await assertSucceeds(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(kuva)));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input('0'.repeat(12_001))));
  });
  it('leiripelien vaiheissa ei ole aikarajaa', async () => {
    await seedRoom({ stepKey: 's1', deadline: 0, durationMs: 0 });
    await assertSucceeds(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(1)));
  });
  it('kaikki leiripelien vastausmuodot kelpaavat', async () => {
    for (const v of [true, [24.94, 60.17], { d: 'k1', s: 't1' }, 'vaihda', 1324]) await assertSucceeds(set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input(v)));
  });
  it('muut eivät näe toistensa syötteitä, host näkee', async () => {
    await set(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`), input('salainen bluffi'));
    await assertFails(get(ref(db('bob'), `rooms/${CODE}/inputs/s1/alice`)));
    await assertFails(get(ref(db('bob'), `rooms/${CODE}/inputs/s1`)));
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/inputs/s1/alice`)));
    await assertSucceeds(get(ref(db('host'), `rooms/${CODE}/inputs/s1`)));
  });
  it('liittymätön ei voi vastata', async () => {
    await assertFails(set(ref(db('mallory'), `rooms/${CODE}/inputs/s1/mallory`), input(1)));
  });
});

describe('vetäjä', () => {
  const komento = (tyyppi: string, arvo?: string) => ({ tyyppi, ...(arvo !== undefined ? { arvo } : {}), at: serverTimestamp() });

  it('vetäjä lähettää komentoja, muut eivät', async () => {
    await assertSucceeds(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k1`), komento('jatka', 's1')));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/ohjaus/k2`), komento('jatka', 's1')));
    await assertFails(set(ref(db(null), `rooms/${CODE}/ohjaus/k3`), komento('jatka', 's1')));
  });
  it('jokainen pelaaja saa vaihtaa matkaa, ulkopuolinen ei', async () => {
    await env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), `rooms/${CODE}/players/bob`), { name: 'Bob', avatar: 'bear', score: 0, alive: true, connected: true }));
    await assertSucceeds(set(ref(db('bob'), `rooms/${CODE}/ohjaus/k1`), komento('matka', '17')));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/ohjaus/k5`), komento('jatka', '17')));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/ohjaus/k2`), komento('matka', 'pitkä')));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/ohjaus/k3`), komento('matka')));
    await assertFails(set(ref(db('mallory'), `rooms/${CODE}/ohjaus/k4`), komento('matka', '17')));
  });
  it('komentoa ei voi muuttaa eikä lukea jälkikäteen, host lukee ja poistaa', async () => {
    await set(ref(db('alice'), `rooms/${CODE}/ohjaus/k1`), komento('aloita'));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k1`), komento('lopeta')));
    await assertFails(get(ref(db('alice'), `rooms/${CODE}/ohjaus`)));
    await assertSucceeds(get(ref(db('host'), `rooms/${CODE}/ohjaus`)));
    await assertSucceeds(remove(ref(db('host'), `rooms/${CODE}/ohjaus/k1`)));
  });
  it('komennon muoto tarkistetaan', async () => {
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k1`), { tyyppi: 'jatka', at: 1 }));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k2`), komento('x'.repeat(17))));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k3`), komento('plan', 'x'.repeat(4001))));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k4`), { ...komento('jatka'), muuta: 1 }));
  });
  it('vetäjyyttä ei voi ottaa itse, ja poistettu vetäjä ei voi ohjata', async () => {
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/meta/vetaja`), 'bob'));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/meta/vetaja`), 'alice'));
    await assertSucceeds(set(ref(db('host'), `rooms/${CODE}/meta/vetaja`), 'bob'));
    await env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), `rooms/${CODE}/meta/vetaja`), 'alice'));
    await env.withSecurityRulesDisabled((ctx) => remove(ref(ctx.database(), `rooms/${CODE}/players/alice`)));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/ohjaus/k1`), komento('jatka', 's1')));
  });
  it('aulan asetukset näkyvät pelaajille, kirjoittaa vain host', async () => {
    await assertSucceeds(set(ref(db('host'), `rooms/${CODE}/aula`), { plan: '[]', joulu: false, puhe: true }));
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/aula`)));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/aula/joulu`), true));
  });
});

describe('joukkueet', () => {
  const omaan = () => update(ref(db('alice'), `rooms/${CODE}/players/alice`), { team: 'pinkki' });
  it('leirin jäsen nimeää leirinsä ja valitsee tason, pelaajat näkevät', async () => {
    await omaan();
    await assertSucceeds(set(ref(db('alice'), `rooms/${CODE}/joukkueet/pinkki`), { nimi: 'Tontut', taso: 'kids' }));
    await assertSucceeds(update(ref(db('alice'), `rooms/${CODE}/joukkueet/pinkki`), { taso: 'adults' }));
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/joukkueet`)));
  });
  it('toisen leiriä ei voi muuttaa, host voi', async () => {
    await omaan();
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/joukkueet/sininen`), { nimi: 'Hölmöt' }));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/joukkueet/pinkki`), { nimi: 'Hölmöt' }));
    await assertSucceeds(set(ref(db('host'), `rooms/${CODE}/joukkueet/sininen`), { taso: 'kids' }));
  });
  it('nimen pituus ja taso tarkistetaan', async () => {
    await omaan();
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/joukkueet/pinkki`), { nimi: 'x'.repeat(21) }));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/joukkueet/pinkki`), { nimi: '' }));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/joukkueet/pinkki`), { taso: 'vauvat' }));
    await assertFails(set(ref(db('alice'), `rooms/${CODE}/joukkueet/pinkki`), { nimi: 'Tontut', pisteet: 9 }));
  });
});

describe('ovi', () => {
  const rivi = { name: 'Bob', avatar: 'cat', score: 0, alive: true, connected: true };
  const kiinni = () => env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), `rooms/${CODE}/meta/ovi`), 'kiinni'));
  const koputus = (uid: string) => set(ref(db(uid), `rooms/${CODE}/koputus/${uid}`), { name: 'Bob', at: serverTimestamp() });

  it('kiinni olevasta ovesta pääsee vain luvalla', async () => {
    await kiinni();
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/players/bob`), rivi));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/paasy/bob`), true));
    await assertFails(set(ref(db('bob'), `rooms/${CODE}/meta/ovi`), null));
    await assertSucceeds(koputus('bob'));
    await assertSucceeds(update(ref(db('host')), { [`rooms/${CODE}/paasy/bob`]: true, [`rooms/${CODE}/koputus/bob`]: null }));
    await assertSucceeds(get(ref(db('bob'), `rooms/${CODE}/paasy/bob`)));
    await assertSucceeds(set(ref(db('bob'), `rooms/${CODE}/players/bob`), rivi));
  });
  it('mukana oleva päivittää omaa riviään, vaikka ovi on kiinni', async () => {
    await kiinni();
    await assertSucceeds(update(ref(db('alice'), `rooms/${CODE}/players/alice`), { connected: true, name: 'Alice' }));
  });
  it('koputukset näkee vetäjä ja host, ja oman koputuksen voi perua', async () => {
    await assertFails(koputus('bob'));
    await kiinni();
    await assertSucceeds(koputus('bob'));
    await assertSucceeds(get(ref(db('alice'), `rooms/${CODE}/koputus`)));
    await assertSucceeds(get(ref(db('host'), `rooms/${CODE}/koputus`)));
    await assertFails(get(ref(db('mallory'), `rooms/${CODE}/koputus`)));
    await assertFails(set(ref(db('mallory'), `rooms/${CODE}/koputus/bob`), { name: 'X', at: serverTimestamp() }));
    await assertFails(set(ref(db('mallory'), `rooms/${CODE}/koputus/mallory`), { name: 'x'.repeat(25), at: serverTimestamp() }));
    await assertSucceeds(remove(ref(db('bob'), `rooms/${CODE}/koputus/bob`)));
  });
  it('hylätty ei voi koputtaa uudelleen', async () => {
    await kiinni();
    await env.withSecurityRulesDisabled((ctx) => set(ref(ctx.database(), `rooms/${CODE}/kicked/bob`), true));
    await assertFails(koputus('bob'));
  });
});
