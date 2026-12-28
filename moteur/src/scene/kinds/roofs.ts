// The roofs: a village on those of a town. Not drawn yet: with the pieces of a clearing, and it hangs as before until it is `ready`.
import { CLEARING } from './clearing.ts';
import type { Look } from './index.ts';

export const ROOFS: Look = { ...CLEARING, ready: false, homes: undefined, hive: undefined };
