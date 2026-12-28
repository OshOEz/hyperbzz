// "No flying": she floats in, the cabin goes down without her, and she dives after it.
import { ABOARD, RIDES, aboard, type Place } from '../act.ts';
import type { Gag } from './index.ts';

export const CLEARING: Gag = (site, out) => {
  const { top, foot, high } = aboard(site), lasts = RIDES.ride(high), begins = out + 1.2, landed = begins + lasts, floats: Place = [top[0], top[1] + 0.42, top[2]], stands = { yaw: 2.6, posture: 'hover' as const, view: ABOARD };
  return { landed, way: [ // the shares of the two halves make their speeds meet: 0.37 of the way in 0.37 of the time
    { ...stands, at: out + 0.5, place: floats },
    { ...stands, at: begins, place: floats, posture: 'puzzled', say: 'act.exit.left' },
    { ...stands, at: begins + lasts * 0.37, place: floats, posture: 'cruise', ride: true, lift: 0.37, winch: 'in' },
    { ...stands, at: landed, place: foot, ride: true, lift: 1, winch: 'out', say: 'act.exit.at' }] };
};
