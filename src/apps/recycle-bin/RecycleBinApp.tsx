import type { ReactElement } from 'react';
import { emptyBinMessage, recycledFiles } from '@/content/content';
import type { RecycledFile } from '@/content/types';
import { useSessionFlag } from '@/hooks/useSessionFlag';
import { Button, PixelIcon, StatusBar, StatusBarCell, Table, type TableColumn } from '@/ui';

const COLUMNS: readonly TableColumn<RecycledFile>[] = [
  {
    id: 'name',
    header: 'Name',
    className: 'w-[44%]',
    render: (file) => (
      <span className="flex items-center gap-6">
        <PixelIcon kind={file.icon} size={16} />
        {file.name}
      </span>
    ),
  },
  {
    id: 'location',
    header: 'Original location',
    className: 'w-[34%]',
    render: (file) => file.location,
  },
  { id: 'deleted', header: 'Date deleted', className: 'w-[22%]', render: (file) => file.deleted },
];

/** Recycle Bin. Emptying it lasts for the browser session. */
export function RecycleBinApp(): ReactElement {
  const [isEmpty, emptyBin] = useSessionFlag('omer-os:recycle-bin-emptied');
  const files = isEmpty ? [] : recycledFiles;

  return (
    <div className="flex min-h-0 grow flex-col">
      <div className="flex gap-6 px-6 pt-4 pb-6">
        <Button
          disabled={isEmpty}
          onClick={emptyBin}
          className="flex h-28 items-center gap-6 px-12 text-12"
        >
          <PixelIcon kind="trash" size={16} />
          Empty Recycle Bin
        </Button>
      </div>
      <div className="mx-2 min-h-0 grow overflow-auto bg-white bevel-field">
        {isEmpty ? (
          <p className="m-0 p-16 text-13 text-muted">{emptyBinMessage}</p>
        ) : (
          <Table
            columns={COLUMNS}
            rows={files}
            getRowKey={(file) => file.name}
            caption="Deleted files"
          />
        )}
      </div>
      <StatusBar>
        <StatusBarCell isFlexible>{files.length} object(s)</StatusBarCell>
      </StatusBar>
    </div>
  );
}
