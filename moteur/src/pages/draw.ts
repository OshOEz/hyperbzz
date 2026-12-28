// What the maintainer's panel builds its page with.
export const SVG = 'http://www.w3.org/2000/svg';
type Child = (tag: string, text?: string, attributes?: Record<string, string | number>) => Element;
/** Adds pieces to a drawing. */
export const drawer = (parent: Element): Child => (tag, text = '', attributes = {}) => {
  const node = parent.appendChild(document.createElementNS(SVG, tag));
  if (text) node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  return node;
};
export const make = <K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, text = '', className = ''): HTMLElementTagNameMap[K] => Object.assign(parent.appendChild(document.createElement(tag)), { textContent: text, className });
