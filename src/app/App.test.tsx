import { act, fireEvent, render, screen } from '@testing-library/react';
import { projects } from '@/content/content';
import { App } from './App';

// Reads the featured project from content.ts, so editing the content doesn't break this test.
const featured = projects[0];
if (!featured) throw new Error('content.ts lists no projects');

function visit(path: string): void {
  window.history.replaceState(null, '', path);
}

beforeEach(() => {
  window.sessionStorage.clear();
  visit('/');
});

afterEach(() => {
  vi.useRealTimers();
});

describe('App', () => {
  it('first visit: boot, then splash, then the desktop with the browser open', () => {
    vi.useFakeTimers();
    render(<App />);
    expect(screen.getByRole('button', { name: 'Skip the boot screen' })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByRole('progressbar', { name: 'Starting Omer OS' })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByRole('main', { name: 'Omer OS desktop' })).toBeInTheDocument();
    expect(
      screen.getByRole('dialog', { name: "Omer's Homepage — StarSurfer Navigator" }),
    ).toBeInTheDocument();
  });

  it('any key skips the boot and the splash; the next visit goes straight to the desktop', () => {
    const { unmount } = render(<App />);
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'x' });
    expect(screen.getByRole('main', { name: 'Omer OS desktop' })).toBeInTheDocument();
    unmount();

    render(<App />);
    expect(screen.getByRole('main', { name: 'Omer OS desktop' })).toBeInTheDocument();
  });

  it('browser shortcuts do not skip the boot', () => {
    render(<App />);
    fireEvent.keyDown(window, { key: 'r', ctrlKey: true });
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(screen.getByRole('button', { name: 'Skip the boot screen' })).toBeInTheDocument();
  });

  it('an unknown address shows the blue screen; any key returns to the desktop', () => {
    window.sessionStorage.setItem('omer-os:booted', '1');
    visit('/no/such/page');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'OMER OS' })).toBeInTheDocument();
    expect(document.title).toBe('Fatal exception 404 — Omer OS');

    fireEvent.keyDown(window, { key: ' ' });
    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('main', { name: 'Omer OS desktop' })).toBeInTheDocument();
  });

  it('a case-study address opens the desktop and names the page', () => {
    window.sessionStorage.setItem('omer-os:booted', '1');
    visit(`/projects/${featured.slug}`);
    render(<App />);
    expect(screen.getByRole('main', { name: 'Omer OS desktop' })).toBeInTheDocument();
    expect(document.title).toBe(`${featured.name} — Omer OS`);
  });

  it('Shut Down replays the boot; Screen Saver opens and wakes', () => {
    window.sessionStorage.setItem('omer-os:booted', '1');
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.pointerEnter(screen.getByRole('menuitem', { name: 'Settings' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Screen Saver' }));
    expect(screen.getByRole('heading', { name: 'Omer OS screen saver' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Wake up and return to the desktop' }));
    expect(screen.queryByRole('heading', { name: 'Omer OS screen saver' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Shut Down…' }));
    expect(screen.getByRole('button', { name: 'Skip the boot screen' })).toBeInTheDocument();
  });
});
