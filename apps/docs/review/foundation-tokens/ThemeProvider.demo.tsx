/**
 * Review snippet — ThemeProvider (install path B).
 * Not a runnable app stub; paste into a React host that imports styles.css.
 */
import { ThemeProvider } from '@tdr/foundation';
import '@tdr/foundation/styles.css';
import type { ReactNode } from 'react';

export function DemoApp({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      colorMode="dark"
      brand="lead"
      radius="relaxed"
      spacing="large"
      scope="document"
    >
      {children}
    </ThemeProvider>
  );
}

/** Nested preview with local scope — does not clobber document theme */
export function DemoPreview({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider brand="internal" radius="default" scope="local">
      {children}
    </ThemeProvider>
  );
}
