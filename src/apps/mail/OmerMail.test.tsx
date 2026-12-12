import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mail } from '@/content/content';
import { OmerMail } from './OmerMail';
import type { MailServices } from './useOmerMail';

function setup(overrides: Partial<MailServices> = {}) {
  const opened: string[] = [];
  let respond: (response: Response) => void = () => undefined;
  const fetchImpl: typeof fetch = () =>
    new Promise<Response>((resolve) => {
      respond = resolve;
    });
  const services: MailServices = {
    formId: 'form123',
    to: 'omer@example.com',
    fetchImpl,
    openUrl: (url) => opened.push(url),
    ...overrides,
  };
  render(<OmerMail services={services} isMobile={false} />);
  return {
    opened,
    respond: (response: Response) => {
      respond(response);
    },
  };
}

async function fillIn(): Promise<void> {
  await userEvent.type(screen.getByLabelText('From:'), 'dana@example.com');
  await userEvent.type(screen.getByRole('textbox', { name: 'Message' }), 'Hello!');
}

describe('OmerMail', () => {
  it('starts the message with the opening lines, and won’t send them unfinished', async () => {
    setup();
    const message = screen.getByRole('textbox', { name: 'Message' });
    expect(message).toHaveValue(mail.starterMessage);
    await userEvent.type(screen.getByLabelText('From:'), 'dana@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(message).toHaveFocus();
    expect(message).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/finish the sentence after “because”/)).toBeInTheDocument();
  });

  it('validates on submit and moves focus to the first problem', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    const from = screen.getByLabelText('From:');
    expect(from).toHaveFocus();
    expect(from).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/enter your e-mail address/)).toBeInTheDocument();
  });

  it('validates a field when leaving it, and clears the error once fixed', async () => {
    setup();
    await userEvent.type(screen.getByLabelText('From:'), 'dana@');
    await userEvent.tab();
    expect(screen.getByText('That e-mail address doesn’t look right.')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('From:'), 'example.com');
    expect(screen.getByLabelText('From:')).toHaveAttribute('aria-invalid', 'false');
  });

  it('goes from sending to sent, then back to a blank message', async () => {
    const { respond } = setup();
    await fillIn();
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    expect(screen.getByText('Sending your message…')).toBeInTheDocument();
    respond(new Response('{}', { status: 200 }));
    expect(await screen.findByText('Message sent!')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Write another' }));
    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveValue(mail.starterMessage);
  });

  it('offers a retry and the mail app when sending fails', async () => {
    const { respond, opened } = setup();
    await fillIn();
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    respond(new Response('', { status: 500 }));
    const dialog = await screen.findByRole('alertdialog');
    expect(dialog).toHaveTextContent('couldn’t be sent');
    await userEvent.click(screen.getByRole('button', { name: 'Use my e-mail app' }));
    expect(opened[0]).toMatch(/^mailto:omer@example\.com\?/);
    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
  });

  it('keeps focus inside the error dialog', async () => {
    const { respond } = setup();
    await fillIn();
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    respond(new Response('', { status: 500 }));
    await screen.findByRole('alertdialog');
    const retry = screen.getByRole('button', { name: 'Try again' });
    expect(retry).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    await userEvent.tab();
    expect(retry).toHaveFocus();
  });

  it('sends once, however fast Send is pressed twice', async () => {
    let calls = 0;
    setup({
      fetchImpl: () => {
        calls += 1;
        return new Promise<Response>(() => undefined);
      },
    });
    await fillIn();
    // Two submits in the same tick, before React re-renders with the disabled Send button.
    const form = document.querySelector('form');
    form?.requestSubmit();
    form?.requestSubmit();
    await screen.findByText('Sending your message…');
    expect(calls).toBe(1);
  });

  it('opens the mail app when no Formspree form is configured', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { opened } = setup({ formId: undefined });
    await fillIn();
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(opened).toHaveLength(1);
    expect(screen.getByText('Your e-mail app should open with this message.')).toBeInTheDocument();
    warn.mockRestore();
  });
});
