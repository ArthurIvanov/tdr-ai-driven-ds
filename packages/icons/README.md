# @tdr/icons

Icon system for TDR products.

## Public contract

- Tree-shakeable named exports
- Clear decorative vs meaningful (labelled) a11y contract
- Size/color via foundation tokens where applicable
- Source: Figma icon library (no ad-hoc icons without Product Designer)

## Layout

Icons under `src/icons/ArrowRight.tsx` (PascalCase = export name). See [`docs/naming.md`](../../docs/naming.md).

## Current exports

| Icon | Source |
|------|--------|
| `Placeholder` | Figma placeholder glyph (Button slots) |
| `Spinner` | Figma Spinner (Stroke) for Button `loading` |

## Missing icon from a component

If layout of a `@tdr/components` piece needs an icon that is not exported here:

1. Implement the icon (from Figma; no invented metaphor without Product Designer).
2. Isolated review (`apps/docs/review/…` or session proposal).
3. After approval → add to `src/icons/` + barrel export.
4. Component imports from `@tdr/icons` — no one-off inline SVG left only in the component.

See [`docs/component-structure.md`](../../docs/component-structure.md).

Owner role: **Icon Engineer**.
