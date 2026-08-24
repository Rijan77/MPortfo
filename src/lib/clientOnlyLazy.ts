import { lazy, type ComponentType } from 'react';

// Skips the dynamic import during SSR/prerendering — matches the `null` Suspense
// fallback already used at every call site — so client-only libs like three.js /
// @react-three/fiber never execute under Node. No-op in the browser: `window` is
// always defined there, so the real component always loads exactly as before.
export function clientOnlyLazy<P extends object>(loader: () => Promise<{ default: ComponentType<P> }>) {
  return lazy(() =>
    typeof window === 'undefined'
      ? Promise.resolve({ default: (() => null) as unknown as ComponentType<P> })
      : loader()
  );
}
