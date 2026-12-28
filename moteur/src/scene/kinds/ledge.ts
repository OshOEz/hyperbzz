// The ledge: a rail from the platform down to a slope. Not drawn yet: with the pieces of a clearing, and it hangs as before until it is `ready`.
import { CLEARING } from './clearing.ts';
import type { Look } from './index.ts';

export const LEDGE: Look = { ...CLEARING, ready: false, slides: true, homes: undefined, hive: undefined };
