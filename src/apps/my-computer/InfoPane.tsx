import type { ReactElement } from 'react';
import { osName } from '@/content/content';
import type { ComputerItem } from '@/content/types';

export interface InfoPaneProps {
  /** The selected item, or `null` for the folder's own description. */
  item: ComputerItem | null;
  onOpenAbout: () => void;
}

/** The Web-view panel on the left of My Computer. */
export function InfoPane({ item, onOpenAbout }: InfoPaneProps): ReactElement {
  return (
    <div className="flex w-190 shrink-0 flex-col gap-10 px-14 py-16">
      <span className="font-pixel text-24 leading-[1.1] font-bold text-navy">My Computer</span>
      <span aria-hidden="true" className="h-3 title-rule" />
      <span className="text-12 font-bold">{item?.label ?? 'My Computer'}</span>
      <span aria-live="polite" className="text-12 leading-[1.5]">
        {item?.description ?? 'Select an item to view its description.'}
      </span>
      <button
        type="button"
        onClick={onOpenAbout}
        className="cursor-pointer self-start border-0 bg-transparent p-0 font-inherit text-12 text-link underline focus-dotted"
      >
        About {osName}
      </button>
    </div>
  );
}
