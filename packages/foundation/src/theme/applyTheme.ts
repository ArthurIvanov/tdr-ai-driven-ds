import {
  THEME_ATTR,
  THEME_DEFAULTS,
  type ThemeConfig,
} from './types.js';

export type ThemeDataset = Partial<
  Record<(typeof THEME_ATTR)[keyof typeof THEME_ATTR], string>
>;

/**
 * Map ThemeConfig → data-tdr-* attribute values.
 * Default axes omit the attribute (CSS :root defaults apply), except colorMode
 * which is set explicitly so light/dark switching is predictable.
 */
export function themeConfigToDataset(config: ThemeConfig = {}): ThemeDataset {
  const colorMode = config.colorMode ?? THEME_DEFAULTS.colorMode;
  const brand = config.brand ?? THEME_DEFAULTS.brand;
  const radius = config.radius ?? THEME_DEFAULTS.radius;
  const spacing = config.spacing ?? THEME_DEFAULTS.spacing;
  const density = config.density;

  const dataset: ThemeDataset = {
    [THEME_ATTR.colorMode]: colorMode,
  };

  if (brand !== 'default') {
    dataset[THEME_ATTR.brand] = brand;
  }
  if (radius !== 'default') {
    dataset[THEME_ATTR.radius] = radius;
  }
  if (spacing !== 'default') {
    dataset[THEME_ATTR.spacing] = spacing;
  }
  if (density) {
    dataset[THEME_ATTR.density] = density;
  }

  return dataset;
}

const ALL_ATTRS = Object.values(THEME_ATTR);

/**
 * Apply theme axes as data attributes on an element (html or local wrapper).
 */
export function applyTheme(
  el: Element,
  config: ThemeConfig = {},
): ThemeDataset {
  const dataset = themeConfigToDataset(config);

  for (const attr of ALL_ATTRS) {
    const value = dataset[attr];
    if (value == null) {
      el.removeAttribute(attr);
    } else {
      el.setAttribute(attr, value);
    }
  }

  return dataset;
}

/**
 * Merge bag + axis overrides. Explicit axis props win over `theme` bag keys.
 */
export function resolveThemeConfig(
  theme: ThemeConfig | undefined,
  axes: ThemeConfig,
): ThemeConfig {
  return {
    ...THEME_DEFAULTS,
    ...theme,
    ...Object.fromEntries(
      Object.entries(axes).filter(([, v]) => v !== undefined),
    ),
  };
}
