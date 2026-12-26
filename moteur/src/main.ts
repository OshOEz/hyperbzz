import { t } from '../../commun/i18n.ts';
import en from '../../traductions/en.json' with { type: 'json' };
import fr from '../../traductions/fr.json' with { type: 'json' };
import { createRenderer, fitToWindow } from './renderer.ts';

// Any other browser language gets English (choix de l'agent).
const language = navigator.language.startsWith('fr') ? 'fr' : 'en';
const texts = { fr, en }[language];
document.documentElement.lang = language;

const engine = document.querySelector<HTMLElement>('#engine')!;
try {
  const { renderer, backend } = await createRenderer(document.querySelector<HTMLCanvasElement>('#stage')!);
  addEventListener('resize', () => fitToWindow(renderer));
  engine.textContent = t(texts, `engine.${backend}`);
} catch (error) {
  console.error(error);
  engine.textContent = t(texts, 'engine.none');
}
