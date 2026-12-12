import type { ReactElement } from 'react';
import { osBrand } from '@/content/content';
import { cn } from '@/lib/cn';
import { PixelIcon, type IconKind } from '@/ui';

const FOLDERS: readonly { icon: IconKind; label: string; className?: string }[] = [
  { icon: 'folder', label: 'Inbox (1)', className: 'font-bold' },
  { icon: 'folder', label: 'Outbox' },
  { icon: 'folder', label: 'Sent Items' },
  { icon: 'trash', label: 'Deleted Items' },
  { icon: 'doc', label: 'Drafts', className: 'bg-navy text-white' },
];

/** The folder tree on the left. For show: only Drafts exists. */
export function MailFolders(): ReactElement {
  return (
    <nav aria-label="Mail folders" className="flex w-168 shrink-0 flex-col bg-white bevel-field">
      <span className="mx-2 mt-2 bg-face px-8 py-3 text-12">Folders</span>
      <ul className="m-0 flex list-none flex-col gap-2 p-6 text-12">
        <li className="flex items-center gap-6 px-4 py-2">
          <PixelIcon kind="mail" size={16} />
          {osBrand.mailName}
        </li>
        {FOLDERS.map((folder) => (
          <li
            key={folder.label}
            className={cn('flex items-center gap-6 py-2 pr-4 pl-18', folder.className)}
          >
            <PixelIcon kind={folder.icon} size={16} />
            {folder.label}
          </li>
        ))}
      </ul>
    </nav>
  );
}
