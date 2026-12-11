export type TdrColorMode = 'light' | 'dark';
export type TdrBrand = 'default' | 'lead' | 'internal';
export type TdrRadius = 'default' | 'relaxed';
export type TdrSpacing = 'default' | 'large';
export type TdrDensity = 'XL' | 'MD' | 'XS';

export interface ThemeConfig {
  /** @default 'light' */
  colorMode?: TdrColorMode;
  /** @default 'default' (blue → --tdr-brand-*) */
  brand?: TdrBrand;
  /** @default 'default' */
  radius?: TdrRadius;
  /** @default 'default' */
  spacing?: TdrSpacing;
  /** Optional typography density; omit to keep density-xl.css defaults on :root */
  density?: TdrDensity;
}

export type ThemeScope = 'document' | 'local';

export const THEME_ATTR = {
  colorMode: 'data-tdr-color-mode',
  brand: 'data-tdr-brand',
  radius: 'data-tdr-radius',
  spacing: 'data-tdr-spacing',
  density: 'data-tdr-density',
} as const;

export const THEME_DEFAULTS: Required<
  Pick<ThemeConfig, 'colorMode' | 'brand' | 'radius' | 'spacing'>
> = {
  colorMode: 'light',
  brand: 'default',
  radius: 'default',
  spacing: 'default',
};
