/**
 * @tdr/foundation — tokens, themes, ThemeProvider.
 * CSS: import '@tdr/foundation/styles.css'
 * HTML boot: '@tdr/foundation/tdr-theme-boot.js'
 */

export type {
  TdrBrand,
  TdrColorMode,
  TdrDensity,
  TdrRadius,
  TdrSpacing,
  ThemeConfig,
  ThemeScope,
} from './theme/types.js';
export {
  THEME_ATTR,
  THEME_DEFAULTS,
} from './theme/types.js';
export {
  applyTheme,
  resolveThemeConfig,
  themeConfigToDataset,
  type ThemeDataset,
} from './theme/applyTheme.js';
export {
  ThemeProvider,
  type ThemeProviderProps,
} from './theme/ThemeProvider.js';
export { useTheme } from './theme/ThemeContext.js';
