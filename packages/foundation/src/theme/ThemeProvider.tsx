import {
  useEffect,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  applyTheme,
  resolveThemeConfig,
  themeConfigToDataset,
} from './applyTheme.js';
import { ThemeContextProvider } from './ThemeContext.js';
import type {
  TdrBrand,
  TdrColorMode,
  TdrDensity,
  TdrRadius,
  TdrSpacing,
  ThemeConfig,
  ThemeScope,
} from './types.js';

export interface ThemeProviderProps extends ThemeConfig {
  children?: ReactNode;
  /** Shorthand bag; per-axis props take precedence */
  theme?: ThemeConfig;
  /** @default 'document' */
  scope?: ThemeScope;
  className?: string;
  style?: CSSProperties;
}

export function ThemeProvider({
  children,
  theme,
  scope = 'document',
  className,
  style,
  colorMode,
  brand,
  radius,
  spacing,
  density,
}: ThemeProviderProps) {
  const config = useMemo(
    () =>
      resolveThemeConfig(theme, {
        colorMode,
        brand,
        radius,
        spacing,
        density,
      }),
    [theme, colorMode, brand, radius, spacing, density],
  );

  const dataset = useMemo(() => themeConfigToDataset(config), [config]);

  useEffect(() => {
    if (scope !== 'document') return;
    if (typeof document === 'undefined') return;
    applyTheme(document.documentElement, config);
  }, [scope, config]);

  const tree =
    scope === 'local' ? (
      <div className={className} style={style} {...attrProps(dataset)}>
        {children}
      </div>
    ) : (
      <>{children}</>
    );

  return <ThemeContextProvider value={config}>{tree}</ThemeContextProvider>;
}

function attrProps(
  dataset: ReturnType<typeof themeConfigToDataset>,
): Record<string, string> {
  const props: Record<string, string> = {};
  for (const [key, value] of Object.entries(dataset)) {
    if (value != null) props[key] = value;
  }
  return props;
}

export type {
  TdrBrand,
  TdrColorMode,
  TdrDensity,
  TdrRadius,
  TdrSpacing,
  ThemeConfig,
  ThemeScope,
};
