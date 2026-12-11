# Figma export → foundation contract

## Raw input

| | |
|--|--|
| Path | `packages/foundation/raw/figma-tokens.css` |
| Format | `@tdr-export version` ≥ 2 + `layer` / `mode` markers |

### Interim delivery (active)

Plugin **PR sync is deferred**. Updates arrive via chat / manual file drop:

1. Replace `packages/foundation/raw/figma-tokens.css` with the new dump.
2. `pnpm tokens:normalize` (or `pnpm --filter @tdr/foundation tokens:normalize`).
3. Commit raw + generated `src/**` + `normalize-report.md` together.

### Future PR delivery (paused)

When re-enabled:

- PR title: `chore(foundation): sync figma tokens [tdr-export]`
- Label: `tdr-tokens-sync`
- Diff only: `raw/figma-tokens.css` (+ optional `figma-tokens.meta.json`)
- Agent runs normalize and commits generated CSS before merge

## Normalize

```bash
pnpm tokens:normalize
```

Writes `src/tokens/*`, `src/themes/*`, `src/styles.css`, `raw/normalize-report.md`.

## Product selectors

| Export mode | Product attribute |
|-------------|-------------------|
| `light` / `dark` | `data-tdr-color-mode` |
| `lead` / `internal` | `data-tdr-brand` |
| `relaxed` | `data-tdr-radius` |
| `large` | `data-tdr-spacing` |
| `density-XL\|MD\|XS` | `data-tdr-density` (`XL` / `MD` / `XS`) → files `density-xl.css` / `density-md.css` / `density-xs.css` |
