// The buttons of the game, and the view they choose. Later lots add theirs here.
import { t, type Texts } from '../../../commun/i18n.ts';
import type { View } from '../scene/scene.ts';
import { settingsButton } from './settings.ts';

const TUBE = 'hyperbzz.tube'; // on this device: is the tube shown over the landscape? (choix de l'agent)
// A private window, or an isolated frame, may refuse the storage: the tube is then hidden at each opening.
const remembered = (): boolean => { try { return localStorage.getItem(TUBE) === '1'; } catch { return false; } };
const remember = (shown: boolean): void => { try { localStorage.setItem(TUBE, shown ? '1' : '0'); } catch { /* it lasts as long as the page */ } };

// An original drawing: the handle, the bag, its flap and its pocket.
const BAG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M12.500 6V5a3.500 3.500 0 0 1 7 0v1" /><path class="cloth" d="M6 15c0-6 4-9 10-9s10 3 10 9v10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" /><path d="M6 14.500c6 3 14 3 20 0M3.500 18v6M28.500 18v6" /><path class="pocket" d="M10.500 20.500h11V28h-11zM16 20.500v3" /></svg>';

// The profile, an original drawing too: a bee seen from the front, in her medallion.
const FACE = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle class="disc" cx="16" cy="16" r="14" /><path d="M13 9c0-3-1-4-3-5M19 9c0-3 1-4 3-5" /><circle class="face" cx="16" cy="17.500" r="8.500" /><path d="M9 21.500c5 2.500 9 2.500 14 0M13 15.500v2.500M19 15.500v2.500" /></svg>';

/**
 * The game opens on the tunnel view. `openLogbook`, `openTrunk`, `openPlateau`, `openProfile`: absent where there is no server to ask. `plateau` shows or hides the button of the plateau, `ground`, which the game puts among the portraits.
 * The row reads from the right: the button of the view, then the bag, at the same place in both views; what is proper to one view comes before them (OshOEz, 2026-12-27).
 * style.css reads `data-view` on the body to show what goes with each view.
 */
export function createButtons(texts: Texts, openCredits: () => void, openLogbook?: () => void, openTrunk?: () => void, openPlateau?: () => void, openProfile?: () => void): { readonly view: View; readonly ground?: HTMLElement; toggle(): void; plateau(open: boolean): void } {
  const nav = document.body.appendChild(document.createElement('nav'));
  const add = (id: string, act: () => void) => {
    const button = nav.appendChild(document.createElement('button'));
    Object.assign(button, { id, textContent: t(texts, `buttons.${id}`) }).onclick = () => { act(); draw(); };
    return button;
  };
  let outside = false, tube = remembered(), landed = false;
  nav.setAttribute('aria-label', t(texts, 'buttons.label'));
  const credits = add('credits', openCredits), ground = openPlateau && add('plateau', openPlateau);
  const profile = openProfile && add('profile', openProfile);
  if (profile) Object.assign(profile, { ariaLabel: profile.textContent, className: 'gear', innerHTML: FACE });
  const tunnelOnly = [credits, profile, openLogbook && add('logbook', openLogbook), nav.appendChild(Object.assign(settingsButton(texts), { id: 'settings' }))];
  const wall = add('tube', () => { tube = !tube; remember(tube); }), toggle = () => { outside = !outside; draw(); };
  if (openTrunk) { // in both views (OshOEz, 2026-12-27)
    const bag = add('trunk', openTrunk);
    bag.ariaLabel = bag.textContent;
    bag.innerHTML = `${BAG}<span>${bag.textContent}</span>`; // the word goes where the row has no room for it: see style.css
  }
  const look = add('vision', toggle);
  look.replaceChildren();
  for (const name of ['vision', 'deck']) look.appendChild(document.createElement('span')).textContent = t(texts, `buttons.${name}`); // one over the other, one of them unseen: the button is as wide as the longer name in both views
  wall.setAttribute('role', 'switch');
  wall.append(document.createElement('i'));
  const draw = () => {
    document.body.dataset.view = outside ? 'vision' : 'tunnel';
    wall.hidden = !outside; // it is about the landscape
    for (const button of tunnelOnly) if (button) button.hidden = outside; // buttons of the tunnel view (rules, section 5.4)
    if (ground) ground.hidden = outside || !landed;
    wall.setAttribute('aria-checked', String(tube));
  };
  draw();
  return { toggle, ground, plateau(open) { if (open !== landed) { landed = open; draw(); } }, get view() { return outside ? (tube ? 'vision-tube' : 'vision') : 'tunnel'; } };
}
