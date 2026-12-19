import '@testing-library/jest-dom/vitest';

// jsdom has no matchMedia. Tests stub it with vi.stubGlobal and undo that in their own afterEach, which runs before
// Testing Library unmounts the page. React can still flush a passive effect in that gap (motionAllowed in
// usePageReady, Looks…), and with no matchMedia at all it threw and failed a random test. This default is what
// vi.unstubAllGlobals puts back: a media query list that never matches.
if (typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }),
  });
}
