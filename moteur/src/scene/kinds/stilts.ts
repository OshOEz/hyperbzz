// The stilts: a village over the water. Not drawn yet: with the pieces of a clearing, and it hangs as before until it is `ready`.
import { CLEARING } from './clearing.ts';
import type { Look } from './index.ts';

export const STILTS: Look = { ...CLEARING, ready: false, homes: undefined, hive: undefined };
