import { expect, it, vi } from 'vitest';

// Regression: effects that run after a test's afterEach used to find no matchMedia (see setup.ts).
it('keeps a working matchMedia after a test removes its stub', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
  vi.unstubAllGlobals();
  expect(typeof window.matchMedia).toBe('function');
  expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(false);
});
