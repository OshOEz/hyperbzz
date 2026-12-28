// The great mast: a tower over 60 m high, that is the village itself. Not drawn yet: with the pieces of a clearing, and it hangs as before until it is `ready`.
import { CLEARING } from './clearing.ts';
import type { Look } from './index.ts';

export const MAST: Look = { ...CLEARING, ready: false, homes: undefined, hive: undefined };
