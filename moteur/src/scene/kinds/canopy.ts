// The canopy: a cable from the platform down into the crowns of the trees. Not drawn yet: with the pieces of a clearing, and it hangs as before until it is `ready`.
import { CLEARING } from './clearing.ts';
import type { Look } from './index.ts';

export const CANOPY: Look = { ...CLEARING, ready: false, slides: true, homes: undefined, hive: undefined };
