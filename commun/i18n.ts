export type Texts = Record<string, string>;

/** Throws on an unknown key or a missing value, so that a test finds it and never a player (choix de l'agent). */
export function t(texts: Texts, key: string, values: Record<string, string | number> = {}): string {
  if (!Object.hasOwn(texts, key)) throw new Error(`unknown text key: ${key}`);
  return texts[key].replace(/\{(\w+)\}/g, (hole, name) => {
    if (!Object.hasOwn(values, name)) throw new Error(`text ${key}: no value for ${hole}`);
    return String(values[name]);
  });
}
