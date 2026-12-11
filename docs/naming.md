# Library naming & folder structure

Predictable naming for humans and AI agents across `@tdr/*` packages.  
Intent aligned with Atlassian (layer discipline) and ShadCN (component colocation) — not 1:1 API copies.

Related: [architecture](./architecture.md), [tokens](./tokens.md), [agents/architecture](../agents/architecture.md).

## Global rules

| Kind | Convention | Example |
|------|------------|---------|
| npm scope | `@tdr/<package>` | `@tdr/components` |
| Package folder | `packages/<package>/` kebab-case = npm name without scope | `packages/foundation` |
| Source root | `src/` only | — |
| Public entry | `src/index.ts` (+ CSS via `package.json` `exports`) | — |
| React components / public types | **PascalCase** | `Button.tsx`, `ButtonProps` |
| Hooks / utils / non-UI modules | **camelCase** | `applyTheme.ts`, `useTheme` |
| CSS / CSS Modules / assets | **kebab-case** | `button.module.css`, `brand-lead.css` |
| Tests | colocated `*.test.ts(x)` | `Button.test.tsx` |
| Stories (later) | colocated `*.stories.tsx` | `Button.stories.tsx` |
| Review sandboxes | `apps/docs/review/<topic-kebab>/` | `foundation-tokens` |

**Forbidden:** spaces or Cyrillic in paths; nesting `src/components/`; using only `index.tsx` as the component implementation without a PascalCase file.

Token / utility prefixes from Figma: `--tdr-*`, `.tdr-*`.

---

## `@tdr/utils`

```
packages/utils/
  src/
    index.ts
    <name>.ts           # one responsibility per file
    <name>.test.ts
```

- File names: camelCase (`clamp.ts`, `cx.ts`).
- No React UI.
- Subfolders only after ~8+ files: e.g. `src/dom/`, `src/string/`.

---

## `@tdr/foundation`

```
packages/foundation/
  raw/
    figma-tokens.css            # stable dump name
    normalize-report.md         # generated
    EXPORT_CONTRACT.md
  scripts/
    normalize-figma-css.mjs
  src/
    index.ts
    styles.css                  # aggregate CSS entry
    tdr-theme-boot.js
    tokens/                     # value layers
      primitives.css
      defaults.css
      color-mode-light.css
      color-mode-dark.css
      typography-utilities.css
    themes/                     # CSS packs: {axis}-{value}.css
      brand-{default,lead,internal}.css
      radius-{default,relaxed}.css
      spacing-{default,large}.css
      density-{xl,md,xs}.css     # file names lowercase
    theme/                      # React/TS runtime (≠ themes/)
      types.ts
      applyTheme.ts
      ThemeContext.tsx
      ThemeProvider.tsx
```

| Folder | Meaning |
|--------|---------|
| `tokens/` | Primitive / default / semantic CSS layers |
| `themes/` | Opt-in axis packs (`brand-lead.css`, …) |
| `theme/` | TypeScript/React theme API |

Pack file rule: **`{axis}-{value}.css`** with **lowercase** value segment (`density-xl`, not `density-XL`).  
DOM attribute values may stay uppercase where product API defines them (`data-tdr-density="XL"`).

---

## `@tdr/icons`

```
packages/icons/
  src/
    index.ts
    icons/
      ArrowRight.tsx            # PascalCase = export name
      ArrowRight.svg            # optional source
    generated/                  # optional Figma pipeline output
```

- Do not prefix files with `Icon` unless disambiguation is required.
- Product composites like `IconButton` live in `@tdr/components`.

---

## `@tdr/components`

One component = one folder (colocation). **Full anatomy (Interface / Component / CSS / tests):** [component-structure.md](./component-structure.md).

```
packages/components/
  src/
    index.ts                    # export { Button } from './button'
    button/
      Button.types.ts           # Interface / public props
      Button.tsx                # Component (forwardRef)
      Button.module.css
      Button.test.tsx
      Button.stories.tsx        # later
      index.ts                  # export { Button }, type { ButtonProps }
    text-field/
      TextField.types.ts
      TextField.tsx
      TextField.module.css
      ...
    _internal/                  # optional shared private helpers
      cx.ts
```

| Public API | Folder | Types | Component | CSS Module |
|------------|--------|-------|-----------|------------|
| `Button` | `button/` | `Button.types.ts` | `Button.tsx` | `Button.module.css` |
| `TextField` | `text-field/` | `TextField.types.ts` | `TextField.tsx` | `TextField.module.css` |
| `IconButton` | `icon-button/` | `IconButton.types.ts` | `IconButton.tsx` | `IconButton.module.css` |

- Folder: **kebab-case**.
- Symbol: **PascalCase** = Figma component name without `_` / `:` prefixes.
- Props interface: `{Name}Props` in `{Name}.types.ts`.
- CSS Module: short class names (`.root`, `.label`); TS access via camelCase (`styles.root`).
- Public import: `import { Button } from '@tdr/components'`.
- Do not create empty component folders ahead of implementation.

---

## Apps & tooling

```
apps/docs/
  review/<topic-kebab>/
packages/tsconfig/
packages/eslint-config/
```

Review topic examples: `foundation-tokens`, `button`.
