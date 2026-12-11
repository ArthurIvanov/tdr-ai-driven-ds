# Architecture

## Principles

- **Design-driven:** Figma is the source of truth for visual language, tokens, and component intent.
- **Multi-brand:** brands are theme packs (CSS variable overrides), not component forks.
- **Modular libraries:** clear package boundaries; no circular dependencies.
- **AI-consumable:** public APIs must be predictable for both humans and AI agents.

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

1. **Primitive** — raw scales (color ramps, space steps, type sizes)
2. **Semantic** — intent (`--tdr-color-bg-default`, `--tdr-space-inset-md`)
3. **Brand packs** — semantic overrides per brand under `src/themes/`

Components bind to semantic tokens, never primitives directly (unless documenting scales).

## Headless / a11y behavior

Lives inside `@tdr/components` for now. A separate primitives package may be extracted later if shared behavior grows.

## Tooling

- Monorepo: pnpm workspaces + Turborepo
- Shared TS: `@tdr/tsconfig`
- Shared ESLint: `@tdr/eslint-config` (stub)
- Docs app: `apps/docs` (Storybook later)
