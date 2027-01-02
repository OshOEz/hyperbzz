// For the tests: the few pieces of a page that the sheets and the birth use. It draws nothing.
import { setMaxListeners } from 'node:events';

class FakeNode extends EventTarget {
  readonly tag: string; children: (FakeNode | string)[] = []; parent: FakeNode | null = null;
  id = ''; hidden = false; open = false; disabled = false; checked = false; value = ''; className = ''; innerHTML = ''; ariaBusy: string | null = null; ariaPressed: string | null = null; ariaLabel: string | null = null; dataset: Record<string, string> = {}; style: Record<string, string> = {};
  onclick: ((event: { target: FakeNode; clientX?: number; clientY?: number }) => void) | null = null;
  onclose: (() => void) | null = null;
  onchange: (() => void) | null = null;
  onsubmit: ((event: { preventDefault(): void }) => void) | null = null;
  constructor(tag: string) { super(); this.tag = tag; }
  get textContent(): string { return this.children.map(c => (typeof c === 'string' ? c : c.textContent)).join(''); }
  set textContent(text: string) { this.children = text ? [text] : []; }
  append(...nodes: (FakeNode | string)[]) { for (const node of nodes) { if (typeof node !== 'string') { if (node.parent?.children.includes(node)) node.remove(); node.parent = this; } this.children.push(node); } }
  appendChild(node: FakeNode) { this.append(node); return node; }
  replaceChildren(...nodes: (FakeNode | string)[]) { this.children = []; this.append(...nodes); }
  remove() { this.parent?.children.splice(this.parent.children.indexOf(this), 1); }
  setPointerCapture() {}
  before(node: FakeNode) { const { parent } = this; node.parent = parent; parent!.children.splice(parent!.children.indexOf(this), 0, node); }
  getBoundingClientRect() { return { left: 0, top: 0, width: 390, height: 600 }; }
  scrollIntoView() { page.shown = this; }
  /** `innerHTML` is not read: two nodes stand for what a drawing holds. */
  querySelectorAll(_selector?: string) { return [new FakeNode('text'), new FakeNode('text')]; }
  readonly attributes: Record<string, string> = {}; setAttribute(name: string, value: string) { this.attributes[name] = value; }
  focus() { page.activeElement = this; }
  contains(node: FakeNode | null): boolean { return node === this || (!!node?.parent && this.contains(node.parent)); }
  blur() { page.activeElement = null; }
  showModal() { this.open = true; }
  close() { if (this.open) { this.open = false; this.onclose?.(); this.dispatchEvent(new Event('close')); } }
  click(at: { clientX?: number; clientY?: number } = {}) { if (!this.disabled) this.onclick?.({ target: this, ...at }); }
  submit() { this.onsubmit?.({ preventDefault() {} }); }
  /** Knows `tag`, `tag.class` and `.class`. */
  querySelector(selector: string): FakeNode | null { const [tag, name] = selector.split('.'); return this.all(tag).find(node => !name || (node.attributes.class ?? node.className).split(' ').includes(name)) ?? null; }
  /** Every node below that has this tag, or all of them for ''. */
  all(tag: string): FakeNode[] { return this.children.flatMap(c => (typeof c === 'string' ? [] : [...(!tag || c.tag === tag ? [c] : []), ...c.all(tag)])); }
}
export type { FakeNode };
const page = Object.assign(new EventTarget(), { createElement: (tag: string) => new FakeNode(tag), createElementNS: (_: string, tag: string) => new FakeNode(tag), body: new FakeNode('body'),
  /** Knows `dialog[open]`, `#id` and `#id:not([hidden])`, separated by commas: the first one in the page. */
  querySelector: (selectors: string): FakeNode | null => selectors === 'dialog[open]' ? page.body.all('dialog').find(({ open }) => open) ?? null : page.body.all('button').find(({ id, hidden }) => selectors.split(', ').some(one => one === `#${id}` || (one === `#${id}:not([hidden])` && !hidden))) ?? null,
  activeElement: null as FakeNode | null, /** The last one brought into view. */ shown: null as FakeNode | null, hidden: false });
setMaxListeners(0, page); // it stays from one test to the next
/** Puts the page in place, empty, with an empty `localStorage` that counts its writes. */
export function fakePage() {
  const kept = new Map<string, string>(), storage = { writes: 0, getItem: (key: string) => kept.get(key) ?? null, setItem(key: string, value: string) { storage.writes++; kept.set(key, value); } };
  page.body = new FakeNode('body'); page.activeElement = page.shown = null;
  Object.assign(globalThis, { addEventListener: page.addEventListener.bind(page), matchMedia: () => ({ matches: true }), location: { hash: '' }, ResizeObserver: class { observe() {} } }); // the window hears what the page hears; what moves jumps
  Object.defineProperty(globalThis, 'document', { value: page, configurable: true });
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });
  return { page, storage };
}
