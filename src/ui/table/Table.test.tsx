import { render, screen, within } from '@testing-library/react';
import { Table, type TableColumn } from './Table';

interface DeletedFile {
  name: string;
  location: string;
}

const columns: TableColumn<DeletedFile>[] = [
  { id: 'name', header: 'Name', render: (file) => file.name },
  { id: 'location', header: 'Original location', render: (file) => file.location },
];

describe('Table', () => {
  it('renders column headers and one row per item', () => {
    render(
      <Table
        caption="Deleted files"
        columns={columns}
        rows={[
          { name: 'flash_intro.swf', location: 'C:\\Website' },
          { name: 'guestbook.cgi', location: 'C:\\cgi-bin' },
        ]}
        getRowKey={(file) => file.name}
      />,
    );
    const table = screen.getByRole('table', { name: 'Deleted files' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Name', 'Original location']);
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(within(table).getByRole('cell', { name: 'guestbook.cgi' })).toBeInTheDocument();
  });
});
