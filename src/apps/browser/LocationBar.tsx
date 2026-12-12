import { useId, useState, type SubmitEvent, type ReactElement, type Ref } from 'react';
import { Field } from '@/ui';

export interface LocationBarProps {
  /** The current page's address. */
  address: string;
  /** Enter in the field: go to what the visitor typed. */
  onGo: (address: string) => void;
  inputRef: Ref<HTMLInputElement>;
}

/**
 * The Location row. Editable: Enter goes to a known address, and
 * anything else ends on the blue screen. Remount with `key={address}` so a new
 * page replaces whatever was typed.
 */
export function LocationBar({ address, onGo, inputRef }: LocationBarProps): ReactElement {
  const inputId = useId();
  const [typed, setTyped] = useState(address);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    onGo(typed);
  }

  return (
    <form className="flex items-center gap-6 px-6 pt-3 pb-4" onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="text-12 font-bold">
        Location:
      </label>
      <Field
        ref={inputRef}
        id={inputId}
        value={typed}
        spellCheck={false}
        autoComplete="off"
        className="grow"
        onChange={(event) => {
          setTyped(event.target.value);
        }}
      />
    </form>
  );
}
