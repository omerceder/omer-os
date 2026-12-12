export interface MnemonicParts {
  before: string;
  letter: string;
  after: string;
}

/** Splits `Format` + `o` into `F`, `o`, `rmat` so the letter can be underlined. */
export function splitMnemonic(label: string, mnemonic: string | undefined): MnemonicParts | null {
  if (!mnemonic) return null;
  const index = label.toLowerCase().indexOf(mnemonic.toLowerCase());
  if (index === -1) return null;
  return {
    before: label.slice(0, index),
    letter: label.slice(index, index + 1),
    after: label.slice(index + 1),
  };
}

export type MenuNavigationKey = 'ArrowDown' | 'ArrowUp' | 'Home' | 'End';

export function isMenuNavigationKey(key: string): key is MenuNavigationKey {
  return key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End';
}

/**
 * Index of the item to focus after a navigation key, skipping disabled items and wrapping
 * around. `current` is -1 when nothing is focused yet. Returns -1 if nothing is enabled.
 */
export function nextEnabledIndex(
  enabled: readonly boolean[],
  current: number,
  key: MenuNavigationKey,
): number {
  const count = enabled.length;
  if (!enabled.some(Boolean)) return -1;
  const step = key === 'ArrowUp' || key === 'End' ? -1 : 1;
  let index = key === 'Home' ? -1 : key === 'End' ? count : current;
  for (let tries = 0; tries < count; tries += 1) {
    index = (index + step + count) % count;
    if (enabled[index]) return index;
  }
  return -1;
}
