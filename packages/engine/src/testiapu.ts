/** Testien yhteiset apurit: pelaajat, botit ja vaiheesta toiseen eteneminen. */
import { leiriPerus } from '../../content/src/packs/leiri.ts';
import { advance, answerKey, botAnswer, createGame, expectedResponders, onK18, type GameState, type PlanItem, type Player, type QuestionPack } from './index.ts';

export const pack: QuestionPack = { id: 't', name: 't', language: 'fi', leiri: leiriPerus };
export const LEIRI = ['lapset', 'miehet', 'naiset'];

export function pelaajat(laitteita = [2, 2, 2]): Record<string, Player> {
  const out: Record<string, Player> = {};
  laitteita.forEach((n, t) => {
    for (let i = 0; i < n; i++) out[`${LEIRI[t]}${i}`] = { uid: `${LEIRI[t]}${i}`, name: `${LEIRI[t]} ${i}`, avatar: 'fox', score: 0, alive: true, connected: true, team: LEIRI[t] };
  });
  return out;
}
/** Samat pelaajat, mutta kaikki aikuisia: K-18-peliä ei voi pelata, jos mukana on lapsi. */
export const aikuisina = (players: Record<string, Player>): Record<string, Player> => Object.fromEntries(Object.entries(players).map(([u, p]) => [u, { ...p, lapsi: false }]));
export const peli = (plan: PlanItem[], seed = 1, laitteita?: number[], joulu = false) =>
  createGame({ seed, plan, pack, players: plan.some((x) => onK18(x.mode)) ? aikuisina(pelaajat(laitteita)) : pelaajat(laitteita), joulu });
export const botit = (g: GameState) => {
  const key = answerKey(g);
  return Object.fromEntries(expectedResponders(g).map((u) => [u, { value: botAnswer(g.phase!.input!, g.phase!.view, u, 0, key, 1), ms: 0 }]));
};
/** Pelaa loppuun; palauttaa nähdyt vaiheet. */
export function loppuun(g: GameState, vastaa: (g: GameState) => ReturnType<typeof botit> = botit) {
  const nahty: GameState[] = [];
  for (let i = 0; i < 600 && g.stage !== 'podium'; i++) {
    g = advance(g, g.phase?.input ? vastaa(g) : {});
    nahty.push(g);
  }
  return { g, nahty };
}
/** Etenee annettuun vaiheeseen. */
export function asti(g: GameState, kind: string): GameState {
  for (let i = 0; i < 60; i++) {
    if (g.phase?.view.kind === kind) return g;
    g = advance(g, g.phase?.input ? botit(g) : {});
  }
  throw new Error(`ei löytynyt: ${kind}`);
}
export const laita = (g: GameState, f: (uid: string) => unknown) => advance(g, Object.fromEntries(expectedResponders(g).map((u) => [u, { value: f(u), ms: 0 }])));
