# @tdr/foundation

Design tokens and multi-brand themes (CSS custom properties) + isomorphic theme config.

## Install theme CSS

```ts
import '@tdr/foundation/styles.css';
```

Or in HTML:

```html
<link rel="stylesheet" href="node_modules/@tdr/foundation/styles.css" />
```

## Configure axes (brand / radius / spacing / colorMode)

Same `data-tdr-*` attributes for HTML and React.

### A1 — static HTML

```html
<html
  data-tdr-color-mode="light"
  data-tdr-brand="lead"
  data-tdr-radius="relaxed"
  data-tdr-spacing="large"
>
```

### A2 — boot script (no React)

```html
<script type="application/json" id="tdr-theme-config">
  {"brand":"lead","radius":"relaxed","spacing":"large","colorMode":"dark"}
</script>
<script src="node_modules/@tdr/foundation/tdr-theme-boot.js"></script>
```

### B — ThemeProvider

```tsx
import '@tdr/foundation/styles.css';
import { ThemeProvider } from '@tdr/foundation';

<ThemeProvider colorMode="dark" brand="lead" radius="relaxed" spacing="large">
  <App />
</ThemeProvider>;
```

`useTheme()` reads the resolved axes from context. Axes are independent: changing `brand` does not reset `radius` / `spacing`.

| Prop | Attribute | Values |
|------|-----------|--------|
| `colorMode` | `data-tdr-color-mode` | `light` \| `dark` |
| `brand` | `data-tdr-brand` | `default` \| `lead` \| `internal` |
| `radius` | `data-tdr-radius` | `default` \| `relaxed` |
| `spacing` | `data-tdr-spacing` | `default` \| `large` |
| `density` | `data-tdr-density` | `XL` \| `MD` \| `XS` (optional) |

## Figma sync pipeline

**Interim:** PR auto-sync is deferred — paste the dump in chat or replace [`raw/figma-tokens.css`](./raw/figma-tokens.css), then normalize.

```bash
pnpm tokens:normalize
```

Commit raw + generated `src/tokens`, `src/themes`, `src/styles.css`, `raw/normalize-report.md` together.

Future PR contract (paused): title `chore(foundation): sync figma tokens [tdr-export]`, label `tdr-tokens-sync`. Details: [`raw/EXPORT_CONTRACT.md`](./raw/EXPORT_CONTRACT.md), [`docs/tokens.md`](../../docs/tokens.md).

## Structure

- `raw/` — Figma dump (SoT for values) + normalize report
- `src/tokens/` — primitives, defaults, color-mode, typography utilities
- `src/themes/` — CSS packs named `{axis}-{value}.css` with **lowercase** value (`brand-lead.css`, `density-xl.css`)
- `src/theme/` — React/TS API (`ThemeConfig`, `applyTheme`, `ThemeProvider`) — not the same as `themes/`
- `scripts/normalize-figma-css.mjs` — dump → packs

Pack files use kebab-case lowercase (`density-xl`); DOM attrs may use product casing (`data-tdr-density="XL"`). Full naming contract: [`docs/naming.md`](../../docs/naming.md).

Owner role: **Foundations Engineer** (+ Product Designer for values).
