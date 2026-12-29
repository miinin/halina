// Poistaa palvelimelta vanhentuneet pelihuoneet ja käyttämättömät nimettömät tunnukset.
// Ajetaan kerran päivässä: .github/workflows/siivous.yml. Ei riippuvuuksia, jotta ajo ei tarvitse asennusta.
//
// Ympäristö: FIREBASE_SERVICE_ACCOUNT (palvelutilin JSON), DATABASE_URL ja KUIVA=1 (vain laskee, ei poista).
// Ajojen loki on julkinen: tänne tulostetaan vain lukumääriä, ei koskaan koodeja, nimiä eikä tunnuksia.
import { createSign } from 'node:crypto';
import { pathToFileURL } from 'node:url';

export const TUNTI = 3600_000;
export const VRK = 24 * TUNTI;
/** Vanhentunut huone poistetaan, kun iso näyttö ei ole enää auki; viikon vanha poistetaan aina. */
export const HUONE_MS = VRK;
export const HUONE_AINA_MS = 7 * VRK;
export const TUNNUS_MS = 30 * VRK;

/**
 * Poistettavien huoneiden koodit.
 * koodit = codes-haara, metat = { koodi: rooms/koodi/meta tai null }, muut = hostOnly-haaran koodit.
 */
export function vanhatHuoneet(koodit, metat, muut, nyt) {
  const kaikki = new Set([...Object.keys(koodit ?? {}), ...Object.keys(metat ?? {}), ...(muut ?? [])]);
  return [...kaikki].filter((k) => {
    const luotu = koodit?.[k]?.createdAt ?? metat?.[k]?.createdAt;
    // ei varausta eikä luontiaikaa: jäänne, johon kukaan ei enää pääse
    if (typeof luotu !== 'number') return true;
    const ika = nyt - luotu;
    return ika > HUONE_AINA_MS || (ika > HUONE_MS && metat?.[k]?.hostConnected !== true);
  });
}

/** Nimettömät tunnukset, joita ei ole käytetty kuukauteen. Tiliä, jolla on sähköposti tai muu kirjautumistapa, ei kosketa. */
export function vanhatTunnukset(kayttajat, nyt) {
  return kayttajat
    .filter((u) => !u.email && !u.phoneNumber && !u.passwordHash && !u.customAttributes && !(u.providerUserInfo ?? []).length)
    .filter((u) => {
      const viimeksi = Math.max(Number(u.createdAt) || 0, Number(u.lastLoginAt) || 0, Date.parse(u.lastRefreshAt ?? '') || 0);
      return viimeksi > 0 && nyt - viimeksi > TUNNUS_MS;
    })
    .map((u) => u.localId);
}

async function valtuus(tili) {
  const b = (x) => Buffer.from(JSON.stringify(x)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const osa = `${b({ alg: 'RS256', typ: 'JWT' })}.${b({
    iss: tili.client_email,
    scope: 'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/identitytoolkit',
    aud: 'https://oauth2.googleapis.com/token',
    iat,
    exp: iat + 600,
  })}`;
  const assertion = `${osa}.${createSign('RSA-SHA256').update(osa).sign(tili.private_key, 'base64url')}`;
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) });
  if (!r.ok) throw new Error(`Valtuutus epäonnistui (${r.status})`);
  return (await r.json()).access_token;
}

async function aja() {
  const tili = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  const tietokanta = process.env.DATABASE_URL.replace(/\/+$/, '');
  const kuiva = process.env.KUIVA === '1';
  const headers = { Authorization: `Bearer ${await valtuus(tili)}` };
  // virheestä kerrotaan vain tila ja haara: osoitteessa voi olla huonekoodi
  const kutsu = async (nimi, osoite, init = {}) => {
    const r = await fetch(osoite, { ...init, headers: { ...headers, ...init.headers } });
    if (!r.ok) throw new Error(`${nimi} epäonnistui (${r.status})`);
    return r.json();
  };
  const lue = (polku, kysely = '') => kutsu(`Luku ${polku.split('/')[0] || 'juuri'}`, `${tietokanta}/${polku}.json${kysely}`);
  const nyt = Date.now();

  const juuri = Object.keys((await lue('', '?shallow=true')) ?? {});
  console.log(`Tietokannan haarat: ${juuri.join(', ') || 'tyhjä'}`);
  const [koodit, huoneet, hostOnly] = await Promise.all([lue('codes'), lue('rooms', '?shallow=true'), lue('hostOnly', '?shallow=true')]);
  const tunnetut = Object.keys(huoneet ?? {});
  const lueMetat = async (koodilista) => {
    const metat = {};
    for (let i = 0; i < koodilista.length; i += 20) await Promise.all(koodilista.slice(i, i + 20).map(async (k) => void (metat[k] = await lue(`rooms/${k}/meta`))));
    return metat;
  };
  let poistettavat = vanhatHuoneet(koodit, await lueMetat(tunnetut), Object.keys(hostOnly ?? {}), nyt);
  // haarat luettiin eri hetkinä: juuri luotu huone voi näyttää jäänteeltä, joten ehdokkaat tarkistetaan uudelleen
  if (poistettavat.length) {
    const [uudet, metat] = [await lue('codes'), await lueMetat(poistettavat)];
    const ehdolla = new Set(poistettavat);
    poistettavat = vanhatHuoneet(uudet, metat, poistettavat, Date.now()).filter((k) => ehdolla.has(k));
  }
  console.log(`Huoneita ${tunnetut.length}, vanhentuneita ${poistettavat.length}`);
  if (!kuiva && poistettavat.length) {
    const muutos = Object.fromEntries(poistettavat.flatMap((k) => [`rooms/${k}`, `hostOnly/${k}`, `codes/${k}`].map((p) => [p, null])));
    await kutsu('Huoneiden poisto', `${tietokanta}/.json`, { method: 'PATCH', body: JSON.stringify(muutos) });
  }

  const juuriOsoite = `https://identitytoolkit.googleapis.com/v1/projects/${tili.project_id}/accounts`;
  const kayttajat = [];
  for (let sivu = ''; ; ) {
    const r = await kutsu('Tunnusten luku', `${juuriOsoite}:batchGet?maxResults=500${sivu && `&nextPageToken=${encodeURIComponent(sivu)}`}`);
    kayttajat.push(...(r.users ?? []));
    if (!r.nextPageToken || !r.users?.length) break;
    sivu = r.nextPageToken;
  }
  const tunnukset = vanhatTunnukset(kayttajat, nyt);
  console.log(`Tunnuksia ${kayttajat.length}, käyttämättömiä nimettömiä ${tunnukset.length}`);
  for (let i = 0; !kuiva && i < tunnukset.length; i += 500)
    await kutsu('Tunnusten poisto', `${juuriOsoite}:batchDelete`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ localIds: tunnukset.slice(i, i + 500), force: true }) });
  console.log(kuiva ? 'Kuiva-ajo: mitään ei poistettu.' : 'Siivottu.');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href)
  aja().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
