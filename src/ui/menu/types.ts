export interface MenuCommand {
  kind: 'command';
  id: string;
  label: string;
  /** Letter to underline (the keyboard accelerator look). */
  mnemonic?: string;
  isDisabled?: boolean;
  onSelect?: () => void;
}

export interface MenuSeparator {
  kind: 'separator';
  id: string;
}

export type MenuEntry = MenuCommand | MenuSeparator;

export interface MenuBarMenu {
  id: string;
  label: string;
  mnemonic: string;
  /** Without entries the title is decorative: chrome only, no popup. */
  entries?: readonly MenuEntry[];
}
