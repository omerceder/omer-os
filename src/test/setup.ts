import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { installFakeMatchMedia } from './fakeMatchMedia';

// jsdom has no pointer capture; the drag hooks only need the calls to exist.
Element.prototype.setPointerCapture = () => undefined;
Element.prototype.releasePointerCapture = () => undefined;
Element.prototype.hasPointerCapture = () => false;

beforeEach(() => {
  window.innerWidth = 1440;
  window.innerHeight = 900;
  installFakeMatchMedia();
});

afterEach(() => {
  cleanup();
});
