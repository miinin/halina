import { describe, expect, it } from 'vitest';
import { TUNTI, vanhatHuoneet, vanhatTunnukset, VRK } from './siivous.mjs';

const nyt = Date.parse('2026-12-29T12:00:00Z');
const koodi = (ika) => ({ hostUid: 'h', createdAt: nyt - ika });

describe('palvelimen siivous', () => {
  it('poistaa vanhentuneen huoneen, kun iso näyttö ei ole auki', () => {
    const koodit = { UUSI: koodi(2 * TUNTI), VANHA: koodi(25 * TUNTI), AUKI: koodi(30 * TUNTI), IKI: koodi(8 * VRK) };
    const metat = { UUSI: { hostConnected: false }, VANHA: { hostConnected: false }, AUKI: { hostConnected: true }, IKI: { hostConnected: true } };
    expect(vanhatHuoneet(koodit, metat, [], nyt).sort()).toEqual(['IKI', 'VANHA']);
  });
  it('poistaa jäänteet, joilla ei ole varausta tai huonetta', () => {
    expect(vanhatHuoneet({ TYHJA: koodi(2 * VRK) }, { ORPO: null, JAANNE: { createdAt: nyt - 3 * VRK }, TUORE: { createdAt: nyt - TUNTI } }, ['VAIN'], nyt).sort()).toEqual(['JAANNE', 'ORPO', 'TYHJA', 'VAIN']);
    expect(vanhatHuoneet(null, null, [], nyt)).toEqual([]);
  });
  it('poistaa vain kauan käyttämättä olleet nimettömät tunnukset', () => {
    const vanha = String(nyt - 40 * VRK);
    const kayttajat = [
      { localId: 'vanha', createdAt: vanha, lastLoginAt: vanha, lastRefreshAt: new Date(nyt - 35 * VRK).toISOString() },
      { localId: 'aktiivinen', createdAt: vanha, lastLoginAt: vanha, lastRefreshAt: new Date(nyt - 2 * VRK).toISOString() },
      { localId: 'uusi', createdAt: String(nyt - VRK) },
      { localId: 'tili', createdAt: vanha, email: 'x@example.com' },
      { localId: 'toinen', createdAt: vanha, providerUserInfo: [{ providerId: 'google.com' }] },
      { localId: 'outo' },
    ];
    expect(vanhatTunnukset(kayttajat, nyt)).toEqual(['vanha']);
  });
});
