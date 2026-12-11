# Component creation structure

**Role:** Design System Engineer (Tech Lead for package boundaries; Product Owner for public props via [api-matrix](./api-matrix.md)).

How to scaffold a component in `@tdr/components`: folders, **Interface / types**, **Component**, styles, tests. Naming of paths: [naming.md](./naming.md).

## Comparison with open design systems

| System | Take | Skip / Adapt |
|--------|------|----------------|
| **ShadCN** | Colocated folder per component; clear ownership; composition-friendly | No copy-paste registry as distribution; we ship `@tdr/components` |
| **Base UI** | Behavior/a11y first; props map to real DOM/ARIA; `forwardRef` | No mandatory headless runtime dep on day one |
| **Atlassian DS** | Strict public contract; tokens only for visuals; documented API | Not their package inventory or prop names 1:1 |
| **Chakra** | Explicit variant props | No style-props / runtime theme object on components |
| **Ant Design** | Dense product patterns as backlog inspiration | Not Ant API or classnames |

**TDR default:** one folder = one public component; **types file + component file** (better for agents and api-matrix sync than a single mega-file).

---

## Folder anatomy

Example: public API `Button` → folder `button/`.

```
packages/components/src/button/
  Button.types.ts       # Interface / public + internal prop types
  Button.tsx            # Component implementation (forwardRef)
  Button.module.css     # CSS Module — semantic tokens only
  Button.test.tsx       # Behavior + a11y contracts
  Button.stories.tsx    # Later (Storybook)
  index.ts              # Barrel: export component + public types
```

Root barrel:

```ts
// packages/components/src/index.ts
export { Button } from './button';
export type { ButtonProps } from './button';
```

Folder barrel:

```ts
// packages/components/src/button/index.ts
export { Button } from './Button';
export type { ButtonProps } from './Button.types';
```

Optional later (only when needed):

| File | When |
|------|------|
| `Button.context.ts(x)` | Compound components / shared state |
| `Button.utils.ts` | Pure helpers used only by this component |
| `useButton.ts` | Non-trivial behavior hook (Base UI–style split) |

Do **not** create empty stubs for stories/utils ahead of need. Do create **types + component + module css + test + index** for every new interactive component.

---

## 1. Interface / types — `ComponentName.types.ts`

```ts
import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';

/** Public props — must match docs/api-matrix.md (shared + component rows). */
export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  children?: ReactNode;
  /** Leading slot — matrix: ReactElement */
  start?: ReactElement;
  /** Trailing slot — matrix: ReactElement */
  end?: ReactElement;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  className?: string;
}

/** Non-exported helpers if needed (variants maps, etc.). */
export type ButtonSize = NonNullable<ButtonProps['size']>;
```

Rules:

- Public interface name: `{ComponentName}Props`.
- Only props listed in [api-matrix](./api-matrix.md) (and native DOM attrs intentionally forwarded).
- Figma `_…` → no prop; Figma `:…` → CSS/ARIA, not props.
- Prefer `interface` for props objects (extendable); `type` for unions/aliases.
- Export public types from package entry; keep internal types unexported or prefixed clearly.

---

## 2. Component — `ComponentName.tsx`

```tsx
import { forwardRef } from 'react';
import clsx from /* or local cx */ '…';
import styles from './Button.module.css';
import type { ButtonProps } from './Button.types';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      children,
      start,
      end,
      size = 'md',
      variant = 'primary',
      disabled = false,
      className,
      type = 'button',
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={clsx(
          styles.root,
          styles[`size_${size}`],
          styles[`variant_${variant}`],
          className,
        )}
        {...rest}
      >
        {start}
        {children}
        {end}
      </button>
    );
  },
);

Button.displayName = 'Button';
```

Rules:

- `forwardRef` by default for host elements.
- `displayName` set for DevTools.
- Map variants/sizes to CSS Module classes; values from foundation tokens inside CSS.
- Technical matrix: merge `className` with root module class; no token bypass for color/spacing.
- Native semantics first; ARIA only when required ([accessibility](../agents/accessibility.md)).

---

## 3. Styles — `ComponentName.module.css`

**Preferred (Button pattern):** CSS custom-property recipes + `data-*` attributes — not one class per variant×state.

```css
.root {
  /* paint from live vars */
  background: var(--tdr-button-bg);
  color: var(--tdr-button-fg);
  --tdr-button-bg: var(--tdr-button-bg-enabled);
}

.root[data-appearance='primary'] {
  --tdr-button-bg-enabled: var(--tdr-bg-lead-loud-enabled);
  --tdr-button-bg-hover: var(--tdr-bg-lead-loud-hover);
  --tdr-button-bg-active: var(--tdr-bg-lead-loud-active);
}

/* shared once — not per appearance */
.root:hover:not(:disabled) {
  --tdr-button-bg: var(--tdr-button-bg-hover);
}
```

| Do | Don't |
|----|-------|
| `.root` + structural (`.slot`, `.label`) | `.appearance_primary:hover`, `.size_base`, … explosion |
| `data-appearance` / `data-size` set recipe vars | Class-per-variant×state nesting |
| Shared `:hover` / `:active` / `:disabled` remap live vars | Duplicate hover rules under every appearance |

- No hard-coded palette/spacing that should be tokens.
- Open DS: Take Chakra/ADS recipe idea; Adapt to CSS Modules + custom properties (Skip style-props runtime).

---

## 4. Tests — `ComponentName.test.tsx`

- Testing Library: roles, keyboard, disabled, slots (`start`/`end`).
- Assert public contract, not private class strings where avoidable.
- Owner mindset: QA Engineer ([agents/tests.md](../agents/tests.md)).

---

## 5. Creation checklist (agents)

1. Role: **DS Engineer**; load [naming](./naming.md) + this doc + [api-matrix](./api-matrix.md).
2. Compare intent with Base UI / ShadCN / Atlassian for the widget type (note Take/Skip in review).
3. Isolated review copy first ([mcp-workflow](./mcp-workflow.md)) — e.g. `apps/docs/review/button/`.
4. Propose api-matrix rows if Figma props are new → Product Owner.
5. Scaffold: `types` → `tsx` → `module.css` → `test` → `index` → root `src/index.ts` export.
6. **A11y (mandatory):** apply [`agents/a11y-development.md`](../agents/a11y-development.md) (+ [`a11y-general.md`](../agents/a11y-general.md) G-04 Accessibility block); record P0/P1 in the review README.
7. **Typography + spacing (mandatory):** [`typography-agent-rules.md`](../agents/typography-agent-rules.md), [`spacing-agent-rules.md`](../agents/spacing-agent-rules.md) — tokens only; mismatches in review table.
8. **Missing icons (mandatory):** if Figma/`start`/`end` (or any slot) needs an icon that is **not** in `@tdr/icons` — do **not** inline ad-hoc SVG in the component. Implement the icon for `@tdr/icons`, put it in an isolated **review** package, get approval (Icon Engineer + Product Designer for metaphor), then add the export to the icons library and use it from the component.
9. DoD: public API documented; tokens only (incl. type/space); a11y P0; no foundation/icons leakage; required icons in `@tdr/icons`.

---

## Missing icon workflow

```text
Component layout needs Icon X
        ↓
Exists in @tdr/icons? ──yes──→ import and use
        │ no
        ↓
Implement Icon X (naming: docs/naming.md)
        ↓
Isolated review (apps/docs/review/… or chat proposal)
        ↓
Approve: Icon Engineer + Product Designer
        ↓
Merge into packages/icons → use from @tdr/components
```

Forbidden: one-off SVG only inside the component; inventing icon metaphor without Designer.

---

## Anti-patterns

- Props invented outside api-matrix
- `Button/index.tsx` as the only implementation file (harder for agents to find Interface vs Component)
- Style props / inline colors bypassing `@tdr/foundation`
- Copying Ant/Chakra/ShadCN prop names 1:1 without Figma + matrix
- Inline SVG for a missing library icon instead of adding it to `@tdr/icons` via review
