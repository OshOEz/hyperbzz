// The network of France, as referentiel/reseau.json tells it: what there is and where, and how far each leg is made.

/** To do, its line drawn, its tiles made, read again by someone else, and flown by the players. */
export const STATES = ['todo', 'traced', 'built', 'reviewed', 'online'] as const;
export type State = (typeof STATES)[number];
export type Leg = { from: string; to: string; km: number; state: State };
export type Route = { number: number; name: string; legs: Leg[] };
/** `towns`: longitude and latitude of each one. The way of a route is its towns, in a straight line from each to the next. */
export type Network = { towns: Record<string, [number, number]>; routes: Route[] };

/** The state of all its legs, or `underway` when they differ (choix de l'agent). */
export function stateOf({ legs }: Route): State | 'underway' {
  return legs.every(({ state }) => state === legs[0].state) ? legs[0].state : 'underway';
}
