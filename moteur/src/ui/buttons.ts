// The buttons of the game, and the view they choose. Later lots add theirs here.
import { t, type Texts } from '../../../commun/i18n.ts';
import type { View } from '../scene/scene.ts';
import { weatherLink } from './credits.ts';
import { lookSwitch } from './look.ts';

const TUBE = 'hyperbzz.tube'; // on this device: is the tube shown over the landscape? (choix de l'agent)
// A private window, or an isolated frame, may refuse the storage: the tube is then hidden at each opening.
const remembered = (): boolean => { try { return localStorage.getItem(TUBE) === '1'; } catch { return false; } };
const remember = (shown: boolean): void => { try { localStorage.setItem(TUBE, shown ? '1' : '0'); } catch { /* it lasts as long as the page */ } };

/**
 * The game opens on the tunnel view. `openLogbook`, `openTrunk`, `openPlateau`: absent where there is no server to ask. `plateau` shows or hides the last one.
 * style.css reads `data-view` on the body to show what goes with each view.
 */
export function createButtons(texts: Texts, openCredits: () => void, openLogbook?: () => void, openTrunk?: () => void, openPlateau?: () => void): { readonly view: View; toggle(): void; plateau(open: boolean): void } {
  const nav = document.body.appendChild(document.createElement('nav'));
  const add = (id: string, act: () => void) => {
    const button = nav.appendChild(document.createElement('button'));
    Object.assign(button, { id, textContent: t(texts, `buttons.${id}`) }).onclick = () => { act(); draw(); };
    return button;
  };
  let outside = false, tube = remembered(), landed = false;
  nav.setAttribute('aria-label', t(texts, 'buttons.label'));
  // The sky, the clouds and the wind of the landscape are weather too: the licence wants the link beside them. In the tunnel view the deck has its own.
  nav.append(weatherLink(texts));
  add('credits', openCredits);
  const tunnelOnly = [openLogbook && add('logbook', openLogbook), openTrunk && add('trunk', openTrunk)], ground = openPlateau && add('plateau', openPlateau);
  const dress = nav.appendChild(lookSwitch(texts));
  const wall = add('tube', () => { tube = !tube; remember(tube); }), toggle = () => { outside = !outside; draw(); }, look = add('vision', toggle);
  wall.setAttribute('role', 'switch');
  wall.append(document.createElement('i'));
  const draw = () => {
    document.body.dataset.view = outside ? 'vision' : 'tunnel';
    look.textContent = t(texts, outside ? 'buttons.deck' : 'buttons.vision');
    wall.hidden = dress.hidden = !outside; // both are about the landscape
    for (const button of tunnelOnly) if (button) button.hidden = outside; // buttons of the tunnel view (rules, section 5.4)
    if (ground) ground.hidden = outside || !landed;
    wall.setAttribute('aria-checked', String(tube));
  };
  draw();
  return { toggle, plateau(open) { if (open !== landed) { landed = open; draw(); } }, get view() { return outside ? (tube ? 'vision-tube' : 'vision') : 'tunnel'; } };
}
