// What the page runs first: small, so that the loading screen has its words while the engine is still on its way.
import { takeKey } from './key.ts';
import { texts } from './language.ts';
import { createLoading } from './ui/loading.ts';

export const key = takeKey(); // of a passport: out of the address before anything is asked for
export const loading = createLoading(texts, document.querySelector<HTMLElement>('#loading')!);
loading.arrived('words');
import('./main.ts').catch(error => { console.error(error); loading.fail(); });
