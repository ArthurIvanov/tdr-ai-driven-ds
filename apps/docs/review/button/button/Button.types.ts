import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';

/** Figma `appearance` — matrix § Button */
export type ButtonAppearance =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'tertiary'
  | 'danger';

/** Figma `size` — matrix § Button */
export type ButtonSize = 'small' | 'base' | 'large' | 'extraLarge';

/**
 * Public props — docs/api-matrix.md § Button (PO accept 2026-12-11).
 * `:state` from Figma → CSS only.
 * Icon-only: set `aria-label` / `aria-labelledby` (a11y-development R-05).
 */
export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  /** Label / content — matrix: ReactNode */
  children?: ReactNode;
  start?: ReactElement;
  end?: ReactElement;
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}
