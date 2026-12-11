# Review: foundation tokens

Isolated review package for Figma → `@tdr/foundation` token architecture (Foundations Engineer).

## Расхождения (dump v2 → product)

| Figma / export | Problem | Resolution in normalizer / CSS |
|----------------|---------|--------------------------------|
| Opt-in `lead` on `:root` | Default brand became green | Emit only `[data-tdr-brand="lead"]` |
| Duplicate `lead` blocks | Noise | Dedup by declaration |
| Paddings inside `density-XL` | Wrong layer | Moved to `defaults.css` |
| Single `data-theme` historically | Could not combine axes | Orthogonal `data-tdr-*` |

Open DS: Atlassian-style layers; Chakra-like theme axes — intent only, not 1:1 APIs.

## Pipeline

1. **Interim:** paste dump in chat → replace `packages/foundation/raw/figma-tokens.css` (optional copy under `raw/` here). PR sync deferred.
2. `pnpm tokens:normalize`
3. Consume `@tdr/foundation/styles.css` + HTML attrs, boot script, or `ThemeProvider` / `useTheme`.

## Demos

| File | Install path |
|------|----------------|
| [html-static.html](./html-static.html) | A1 — static `data-tdr-*` on `<html>` |
| [html-boot.html](./html-boot.html) | A2 — JSON + `tdr-theme-boot.js` |

Open via local static server so relative CSS paths resolve, e.g.:

```bash
npx --yes serve apps/docs/review/foundation-tokens -p 5179
```

## Mapping prop ↔ attribute ↔ CSS

| Prop (`ThemeProvider`) | HTML attribute | CSS selector |
|------------------------|----------------|--------------|
| `colorMode` | `data-tdr-color-mode` | `[data-tdr-color-mode="light\|dark"]` |
| `brand` | `data-tdr-brand` | `[data-tdr-brand="lead\|internal"]` |
| `radius` | `data-tdr-radius` | `[data-tdr-radius="relaxed"]` |
| `spacing` | `data-tdr-spacing` | `[data-tdr-spacing="large"]` |
| `density` | `data-tdr-density` | `[data-tdr-density="XL\|MD\|XS"]` |
