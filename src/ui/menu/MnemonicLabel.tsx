import type { ReactElement } from 'react';
import { splitMnemonic } from './menuLogic';

export interface MnemonicLabelProps {
  label: string;
  mnemonic?: string | undefined;
}

/** A label with its accelerator letter underlined: `<u>F</u>ile`. */
export function MnemonicLabel({ label, mnemonic }: MnemonicLabelProps): ReactElement {
  const parts = splitMnemonic(label, mnemonic);
  if (!parts) return <>{label}</>;
  return (
    <>
      {parts.before}
      <u>{parts.letter}</u>
      {parts.after}
    </>
  );
}
