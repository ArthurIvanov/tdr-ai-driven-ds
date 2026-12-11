import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import { THEME_DEFAULTS, type ThemeConfig } from './types.js';

const ThemeContext = createContext<Required<
  Pick<ThemeConfig, 'colorMode' | 'brand' | 'radius' | 'spacing'>
> &
  Pick<ThemeConfig, 'density'>>(THEME_DEFAULTS);

export interface ThemeContextProviderProps {
  value: ThemeConfig;
  children?: ReactNode;
}

export function ThemeContextProvider({
  value,
  children,
}: ThemeContextProviderProps) {
  const resolved = useMemo(
    () => ({
      ...THEME_DEFAULTS,
      ...value,
    }),
    [value],
  );
  return (
    <ThemeContext.Provider value={resolved}>{children}</ThemeContext.Provider>
  );
}

/** Read resolved theme axes from the nearest ThemeProvider. */
export function useTheme() {
  return useContext(ThemeContext);
}
