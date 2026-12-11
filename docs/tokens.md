# Tokens & theming (`@tdr/foundation`)

## Delivery of Figma dumps (interim)

PR auto-sync from the exporter plugin is **deferred**. Until it is re-enabled:

1. Paste or attach the full `@tdr-export` CSS dump in chat (or drop the file into the workspace).
2. Agent / engineer replaces [`packages/foundation/raw/figma-tokens.css`](../packages/foundation/raw/figma-tokens.css).
3. Run `pnpm tokens:normalize`.
4. Review `raw/normalize-report.md` and generated `src/tokens` + `src/themes`.

Canonical path for the dump stays `packages/foundation/raw/figma-tokens.css` (same file the future plugin PR will touch).

See also [`packages/foundation/raw/EXPORT_CONTRACT.md`](../packages/foundation/raw/EXPORT_CONTRACT.md).

## Layers

| Layer | Location | Role |
|-------|----------|------|
| Primitives | `src/tokens/primitives.css` | Color ramps |
| Defaults | `src/tokens/defaults.css` | Space scale, default brand→blue, layout, radius, fonts, paddings/heights |
| Color mode | `src/tokens/color-mode-*.css` | Semantic `bg` / `fg` / `br` |
| Packs | `src/themes/{axis}-{value}.css` | Opt-in brand / radius / spacing / density; **file value lowercase** (`density-xl.css`) |
| Utilities | `src/tokens/typography-utilities.css` | `.tdr-text-*` |
| Runtime API | `src/theme/` | `ThemeProvider`, `useTheme` (folder ≠ `themes/`) |

Entry: `@tdr/foundation/styles.css`. Naming: [`docs/naming.md`](./naming.md).

## Theme axes

| Axis | Prop | Attribute | Default | Opt-in values |
|------|------|-----------|---------|---------------|
| Color mode | `colorMode` | `data-tdr-color-mode` | `light` | `dark` |
| Brand | `brand` | `data-tdr-brand` | blue ramp in defaults | `lead`, `internal` |
| Radius | `radius` | `data-tdr-radius` | `xs`…`full` in defaults | `relaxed` |
| Spacing | `spacing` | `data-tdr-spacing` | layout gaps in defaults | `large` |
| Density | `density` | `data-tdr-density` | XL type mapping on `:root` | `MD`, `XS` |

Install paths: static HTML attributes · `tdr-theme-boot.js` · `ThemeProvider` / `useTheme`.

## Review demos

[`apps/docs/review/foundation-tokens/`](../apps/docs/review/foundation-tokens/)
