import { afterEach } from 'vitest';

/**
 * Raskaat testit pelaavat satoja pelejä yhteen menoon. Jokaisen testin jälkeen annetaan vuoro vitestin omille viesteille:
 * muuten hidas kone (GitHub) ehtii luulla testiajon jumittuneen, vaikka kaikki testit menevät läpi.
 */
afterEach(() => new Promise<void>((valmis) => setTimeout(valmis, 0)));
