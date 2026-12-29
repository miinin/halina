import perus from './ikonit-perus.json';
import { kaikkiKuvat, lisaaKuvat } from './kuvavarasto.ts';

/** Television siluettikuvat: valikoiden kuvat ovat mukana heti ja tehtävien kuvat tulevat perässä, ennen kuin peli alkaa. */
lisaaKuvat(perus);
void kaikkiKuvat();
