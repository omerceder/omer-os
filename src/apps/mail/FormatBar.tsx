import type { ReactElement } from 'react';
import { ToolbarSeparator } from '@/ui';

function Dropdown({ value, className }: { value: string; className: string }): ReactElement {
  return (
    <span
      className={`box-border flex h-22 items-center justify-between bg-white pr-2 pl-6 bevel-status ${className}`}
    >
      {value}
      <span className="flex h-18 w-16 items-center justify-center bg-face text-8 bevel-thin-raised">
        ▼
      </span>
    </span>
  );
}

/** Font and style controls above the message, only for show. */
export function FormatBar(): ReactElement {
  return (
    <div aria-hidden="true" className="flex items-center gap-4 py-2 text-12">
      <Dropdown value="Tahoma" className="w-120" />
      <Dropdown value="10" className="w-44" />
      <ToolbarSeparator className="mx-2 h-20" />
      <span className="w-22 text-center font-bold">B</span>
      <span className="w-22 text-center font-serif text-14 italic">I</span>
      <span className="w-22 text-center underline">U</span>
      <span className="w-22 border-0 border-b-3 border-solid border-site-alert text-center font-bold">
        A
      </span>
    </div>
  );
}
