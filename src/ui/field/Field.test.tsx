import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Field } from './Field';

describe('Field', () => {
  it('is found by its label and accepts typing', async () => {
    render(
      <>
        <label htmlFor="run-open">Open:</label>
        <Field id="run-open" defaultValue="" />
      </>,
    );
    const field = screen.getByLabelText('Open:');
    await userEvent.type(field, 'secret.html');
    expect(field).toHaveValue('secret.html');
  });
});
