# Architecture

## Principles

- **Design-driven:** Figma is the source of truth for visual language, tokens, and component intent.
- **Multi-brand:** brands are theme packs (CSS variable overrides), not component forks.
- **Modular libraries:** clear package boundaries; no circular dependencies.
- **AI-consumable:** public APIs must be predictable for both humans and AI agents.

File and folder naming for all packages: [`docs/naming.md`](./naming.md).

## Package layers

```
@tdr/utils          shared helpers (no UI)
@tdr/foundation     tokens + themes (CSS custom properties)
@tdr/icons          icon components / exports
@tdr/components     product UI (CSS Modules + tokens + icons)
```

Allowed dependency direction:

- `utils` → (none of the other product packages)
- `foundation` → `utils`
- `icons` → `utils` (and foundation tokens for size/color when needed)
- `components` → `foundation`, `icons`, `utils`

Forbidden: `foundation` → `components`, `icons` → `components`, cycles of any kind.

## Styling

- **Tokens / themes:** CSS custom properties in `@tdr/foundation`
- **Components:** CSS Modules; values reference semantic tokens only
- No CSS-in-JS as the default approach

## Token layers (inside foundation)

1. **Primitive** — color ramps + raw scales (`src/tokens/primitives.css`, space scale in `defaults.css`)
2. **Defaults** — brand→blue, layout gaps, radius scale, font primitives (`defaults.css`)
3. **Semantic color** — light/dark packs (`color-mode-*.css`) using `--tdr-bg-*` / `--tdr-fg-*` / `--tdr-br-*`
4. **Config packs** — orthogonal overrides under `src/themes/` as `{axis}-{value}.css` (value **lowercase** in filenames: `density-xl.css`):
   - `brand`: `lead` \| `internal` (default = blue in defaults)
   - `radius`: `relaxed` (default in defaults)
   - `spacing`: `large` (default layout in defaults)
   - `density`: attr `XL` \| `MD` \| `XS` → files `density-xl|md|xs.css`

Components bind to semantic tokens, never primitives directly (unless documenting scales).

### Theme install (isomorphic)

CSS listens only to `data-tdr-*` attributes. Configure via:

1. Static attributes on `<html>` + `@tdr/foundation/styles.css`
2. `tdr-theme-boot.js` + JSON config (no React)
3. `ThemeProvider` props (`colorMode`, `brand`, `radius`, `spacing`, optional `density`)

See [`docs/tokens.md`](./tokens.md), [`packages/foundation/README.md`](../packages/foundation/README.md), and review demos under `apps/docs/review/foundation-tokens/`.

### Figma → code pipeline

Dump lands in `packages/foundation/raw/figma-tokens.css` (interim: via chat; PR sync deferred) → `pnpm tokens:normalize` → generated `src/tokens` + `src/themes`. Contract: [`packages/foundation/raw/EXPORT_CONTRACT.md`](../packages/foundation/raw/EXPORT_CONTRACT.md).

## Headless / a11y behavior

Lives inside `@tdr/components` for now. A separate primitives package may be extracted later if shared behavior grows.

## Tooling

- Monorepo: pnpm workspaces + Turborepo
- Shared TS: `@tdr/tsconfig`
- Shared ESLint: `@tdr/eslint-config` (stub)
- Docs app: `apps/docs` (Storybook later)
