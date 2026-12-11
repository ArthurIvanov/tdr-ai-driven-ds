import { forwardRef, type MouseEvent, type KeyboardEvent } from 'react';
import { Spinner } from '../icons/Spinner';
import type { ButtonProps } from './Button.types';
import styles from './Button.module.css';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Button — Figma v1.0.0 / docs/api-matrix.md § Button.
 * Styles: CSS custom-property recipes via `data-appearance` / `data-size`.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      children,
      start,
      end,
      appearance = 'primary',
      size = 'base',
      disabled = false,
      loading = false,
      className,
      type = 'button',
      onClick,
      onKeyDown,
      ...rest
    },
    ref,
  ) {
    const isLoading = Boolean(loading);
    const isDisabled = Boolean(disabled);
    const blocksActivation = isDisabled || isLoading;
    const hasLabel = children != null && children !== false && children !== true;

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (blocksActivation) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      if (
        blocksActivation &&
        (event.key === 'Enter' || event.key === ' ')
      ) {
        event.preventDefault();
        return;
      }
      onKeyDown?.(event);
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled || undefined}
        aria-disabled={isLoading && !isDisabled ? true : undefined}
        aria-busy={isLoading || undefined}
        data-appearance={appearance}
        data-size={size}
        data-loading={isLoading ? 'true' : undefined}
        className={cx(styles.root, className)}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {start ? (
          <span
            className={styles.slot}
            aria-hidden={hasLabel ? true : undefined}
          >
            {start}
          </span>
        ) : null}
        {hasLabel ? <span className={styles.label}>{children}</span> : null}
        {isLoading ? (
          <span className={styles.spinner} aria-hidden="true">
            <Spinner />
          </span>
        ) : null}
        {end ? (
          <span
            className={styles.slot}
            aria-hidden={hasLabel ? true : undefined}
          >
            {end}
          </span>
        ) : null}
      </button>
    );
  },
);

Button.displayName = 'Button';
