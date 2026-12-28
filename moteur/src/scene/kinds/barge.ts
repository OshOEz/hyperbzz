// The barge: a boat of planks under the station. Not drawn yet: with the pieces of a clearing, and it hangs as before until it is `ready`.
import { CLEARING } from './clearing.ts';
import type { Look } from './index.ts';

export const BARGE: Look = { ...CLEARING, ready: false, homes: undefined, hive: undefined };
