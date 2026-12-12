import {
  EMPTY_DRAFT,
  STARTER_DRAFT,
  hasErrors,
  mailtoHref,
  resolveFormId,
  sendDraft,
  validateDraft,
  validateField,
  type MailDraft,
} from './logic';

const DRAFT: MailDraft = {
  from: ' dana@example.com ',
  subject: 'Hello',
  message: 'Nice site!',
  website: '',
};

function fakeFetch(response: Response | Error) {
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  const impl: typeof fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    calls.push({ url, init });
    return response instanceof Error ? Promise.reject(response) : Promise.resolve(response);
  };
  return { impl, calls };
}

function bodyOf(init: RequestInit | undefined): string {
  return typeof init?.body === 'string' ? init.body : '';
}

describe('validation', () => {
  it('needs a plausible e-mail and a message', () => {
    expect(validateDraft(EMPTY_DRAFT)).toEqual({
      from: 'Please enter your e-mail address, so Omer can reply.',
      message: 'Please write a message before sending.',
    });
    expect(validateField('from', { ...DRAFT, from: 'dana@' })).toBe(
      'That e-mail address doesn’t look right.',
    );
    expect(hasErrors(validateDraft(DRAFT))).toBe(false);
  });

  it('asks for the rest of the sentence when the starter is sent unchanged', () => {
    const unfinished = 'Please finish the sentence after “because”, so Omer knows what you need.';
    expect(validateField('message', STARTER_DRAFT)).toBe(unfinished);
    expect(
      validateField('message', { ...STARTER_DRAFT, message: `${STARTER_DRAFT.message}  \n` }),
    ).toBe(unfinished);
    expect(
      validateField('message', {
        ...STARTER_DRAFT,
        message: `${STARTER_DRAFT.message}I'm hiring.`,
      }),
    ).toBeNull();
  });
});

describe('mailtoHref', () => {
  it('fills subject and body, with spaces encoded', () => {
    expect(mailtoHref('omer@example.com', DRAFT)).toBe(
      'mailto:omer@example.com?subject=Hello&body=Nice%20site%21',
    );
  });
});

describe('sendDraft', () => {
  it('posts JSON to Formspree', async () => {
    const { impl, calls } = fakeFetch(new Response('{}', { status: 200 }));
    await expect(sendDraft(DRAFT, 'abc123', impl)).resolves.toBe('sent');
    expect(calls[0]?.url).toBe('https://formspree.io/f/abc123');
    expect(calls[0]?.init?.headers).toMatchObject({ Accept: 'application/json' });
    expect(JSON.parse(bodyOf(calls[0]?.init))).toEqual({
      email: 'dana@example.com',
      _subject: 'Hello',
      message: 'Nice site!',
      _gotcha: '',
    });
    expect(calls[0]?.init?.signal).toBeInstanceOf(AbortSignal);
  });

  it('fails on an error status or a network error', async () => {
    await expect(
      sendDraft(DRAFT, 'x', fakeFetch(new Response('', { status: 422 })).impl),
    ).resolves.toBe('failed');
    await expect(sendDraft(DRAFT, 'x', fakeFetch(new TypeError('offline')).impl)).resolves.toBe(
      'failed',
    );
  });

  it("passes the honeypot to Formspree as _gotcha, so it drops the bot's message", async () => {
    const { impl, calls } = fakeFetch(new Response('{}'));
    await sendDraft({ ...DRAFT, website: 'spam.example' }, 'x', impl);
    expect(JSON.parse(bodyOf(calls[0]?.init))).toMatchObject({ _gotcha: 'spam.example' });
  });

  it('fails when the send times out', async () => {
    const timeout = new DOMException('The operation timed out.', 'TimeoutError');
    await expect(sendDraft(DRAFT, 'x', fakeFetch(timeout).impl)).resolves.toBe('failed');
  });
});

describe('resolveFormId', () => {
  it('prefers a valid override, and ignores an empty or malformed one', () => {
    expect(resolveFormId('test1234', 'mqpbpdgq')).toBe('test1234');
    expect(resolveFormId('', 'mqpbpdgq')).toBe('mqpbpdgq');
    expect(resolveFormId('   ', 'mqpbpdgq')).toBe('mqpbpdgq');
    expect(resolveFormId('https://formspree.io/f/x', 'mqpbpdgq')).toBe('mqpbpdgq');
    expect(resolveFormId(undefined, 'mqpbpdgq')).toBe('mqpbpdgq');
  });

  it('has no form when neither is usable', () => {
    expect(resolveFormId(undefined, '')).toBeUndefined();
  });
});
