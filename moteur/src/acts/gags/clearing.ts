// "No flying": she floats in, the cabin goes down without her, and she dives after it.
import { RIDES, aboard, reaches, roundInn, type Place } from '../act.ts';
import type { Gag } from './index.ts';

export const CLEARING: Gag = (site, out) => {
  const { top, foot, high } = aboard(site), lasts = RIDES.ride(high), floats: Place = [top[0], top[1] + 0.42, top[2]], comes = out + reaches(floats), begins = comes + 0.7, landed = begins + lasts, stands = { yaw: 2.6, posture: 'hover' as const, view: roundInn(site).aboard };
  return { landed, way: [ // the shares of the two halves make their speeds meet: 0.37 of the way in 0.37 of the time
    { ...stands, at: comes, place: floats },
    { ...stands, at: begins, place: floats, posture: 'puzzled', say: 'act.exit.left' },
    { ...stands, at: begins + lasts * 0.37, place: floats, posture: 'cruise', ride: true, lift: 0.37, winch: 'in' },
    { ...stands, at: landed, place: foot, ride: true, lift: 1, winch: 'out', say: 'act.exit.at' }] };
};
