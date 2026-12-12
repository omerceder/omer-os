import type { ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TableColumn<Row> {
  id: string;
  header: string;
  /** Width and any per-column styling, e.g. `w-[44%]`. */
  className?: string;
  render: (row: Row) => ReactNode;
}

export interface TableProps<Row> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  getRowKey: (row: Row) => string;
  /** Read by screen readers only. */
  caption?: string;
  className?: string;
}

/** Explorer-style details table (Recycle Bin): raised grey headers, plain rows. */
export function Table<Row>({
  columns,
  rows,
  getRowKey,
  caption,
  className,
}: TableProps<Row>): ReactElement {
  return (
    <table
      className={cn('w-full border-separate border-spacing-0 overflow-clip text-12', className)}
    >
      {caption && <caption className="sr-only">{caption}</caption>}
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={column.id}
              scope="col"
              className={cn('bg-face px-8 py-5 text-left font-normal bevel-thin', column.className)}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={getRowKey(row)}>
            {columns.map((column) => (
              <td key={column.id} className="px-8 py-5">
                {column.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
