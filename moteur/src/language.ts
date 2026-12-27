// The words of the page, in the language of the browser. Any other language gets English (choix de l'agent).
import type { Texts } from '../../commun/i18n.ts';
import en from '../../traductions/en.json' with { type: 'json' };
import fr from '../../traductions/fr.json' with { type: 'json' };
import type { Language } from './ui/format.ts';

export const language: Language = navigator.language.startsWith('fr') ? 'fr' : 'en';
export const texts: Texts = { fr, en }[language];
document.documentElement.lang = language;
