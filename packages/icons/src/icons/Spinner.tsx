import type { SVGProps } from 'react';

/**
 * Spinner (Stroke) — Figma Button loading / progress.
 * Decorative by default (`aria-hidden`). Pass `aria-label` when meaningful.
 */
export function Spinner({
  title,
  'aria-hidden': ariaHidden,
  'aria-label': ariaLabel,
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  const decorative = ariaLabel == null && title == null;
  return (
    <svg
      viewBox="0 0 16 16"
      width={16}
      height={16}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={decorative ? true : ariaHidden}
      aria-label={ariaLabel}
      role={decorative ? undefined : 'img'}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M8 2C4.68629 2 2 4.68629 2 8C2 8.55228 1.55228 9 1 9C0.447715 9 0 8.55228 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16C7.44772 16 7 15.5523 7 15C7 14.4477 7.44772 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2Z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
