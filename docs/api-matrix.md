# API properties matrix

Source of truth for **which Figma component properties become public React props**, and which stay design-only or technical. AI agents use this matrix when transferring and laying out components from Figma (MCP) into `@tdr/components`, so design and code stay synchronized.

Related: [governance](./governance.md) (owner gate), [architecture](./architecture.md), [`agents/props.md`](../agents/props.md), [`agents/figma-mcp.md`](../agents/figma-mcp.md).

## Purpose

| Consumer | Use |
|----------|-----|
| AI agent (Figma → code) | Map only matrix-approved properties into the public TypeScript API; ignore or remap the rest per rules below |
| DS Engineer | Implement and document props exactly as listed |
| Product Owner | Approve additions, renames, removals, and meaning changes |
| Product Designer | Name Figma properties so they map cleanly; keep `_` / `:` conventions |

## Governance

- The matrix is **extended only with Product Owner approval**.
- Adding, renaming, removing, or changing the meaning of a **public** row is an owner-gate change ([governance](./governance.md)).
- Technical-matrix rows may be refined by Tech Lead / DS Engineer without a public API bump, unless they leak into the published package API.
- Per-component sections are additive: propose → PO accept / reject / defer → then implement in Figma + code together.

## Figma naming rules (mandatory for agents)

| Figma property name | Meaning | Public API? | Agent action |
|---------------------|---------|-------------|--------------|
| Starts with `_` | Local / design-only property | **No** | Keep in Figma only. Do **not** generate a React prop, export, or Storybook control. |
| Starts with `:` | Interaction / visual **state** | **No** | Express via CSS / data attributes / ARIA in implementation. Do **not** add to the public props type. |
| No special prefix | Candidate public property | **Only if listed** in this matrix (shared or component section) | Map name → code prop as documented; do not invent synonyms. |

If Figma exposes a property that is not in the matrix and has no `_` / `:` prefix: **stop**, propose a matrix row, get Product Owner decision — do not silently add a prop.

## Column definitions

| Column | Description |
|--------|-------------|
| **Property** | Canonical public (or technical) name in code. Prefer the same name as Figma when it is already PO-approved. |
| **Type** | TypeScript type consumers / implementers must use. |
| **Values** | Allowed literals, enums, or value constraints. Empty / `—` when unconstrained beyond the type. |
| **Scope** | Where the property applies (`shared`, component name, family). |
| **Usage in component** | How the property is consumed in layout/behavior (slot, variant token, boolean attribute, etc.). |

---

## Public API matrix (shared)

Cross-cutting properties allowed on components that opt into them. Component-specific matrices may narrow **Scope** further; they must not contradict types or values without PO approval.

| Property | Type | Values | Scope | Usage in component |
|----------|------|--------|-------|--------------------|
| `children` | `React.ReactNode` | — | Components with a content slot | Primary content / label region |
| `start` | `React.ReactElement` | Single React element (e.g. icon) | Components with leading adornment | Leading slot before main content; do not pass plain strings/numbers |
| `end` | `React.ReactElement` | Single React element (e.g. icon) | Components with trailing adornment | Trailing slot after main content; do not pass plain strings/numbers |
| `size` | union of approved tokens | Per component matrix (e.g. `'sm' \| 'md' \| 'lg'`) | Sized controls | Maps to semantic size tokens / CSS Module modifiers |
| `variant` | union of approved tokens | Per component matrix | Variant-driven UI | Maps to semantic appearance tokens / modifiers — not one-off CSS |
| `disabled` | `boolean` | `true` / `false` | Interactive controls | Disables interaction; style via tokens / `:disabled` patterns, not a public `:` Figma state prop |
| `className` | `string` | — | Shared (escape hatch) | Optional consumer class on the root element |

> **Note on `start` / `end`:** both are **`React.ReactElement`**, not `ReactNode`. Agents must type and document them as elements (typically icons from `@tdr/icons`).

### Public matrix — component sections

#### `Button`

PO accept 2026-12-11. Figma: `appearance` (not shared `variant`). `:state` → CSS only.

| Property | Type | Values | Scope | Usage in component |
|----------|------|--------|-------|--------------------|
| `appearance` | union | `'primary' \| 'accent' \| 'secondary' \| 'tertiary' \| 'danger'` | `Button` | Visual recipe; CSS Module modifier |
| `size` | union | `'small' \| 'base' \| 'large' \| 'extraLarge'` | `Button` | Height, padding, type, icon size |
| `start` | `React.ReactElement` | Single element (e.g. icon) | `Button` | Leading slot |
| `end` | `React.ReactElement` | Single element (e.g. icon) | `Button` | Trailing slot |
| `loading` | `boolean` | `true` / `false` | `Button` | Busy: spinner, blocks activation; a11y via `aria-busy` / `aria-disabled` (focus kept) |
| `disabled` | `boolean` | `true` / `false` | `Button` | Native `disabled` |
| `children` | `React.ReactNode` | — | `Button` | Label / content region (strings allowed) |
| `className` | `string` | — | `Button` | Root class merge |

#### Template

```md
#### `ComponentName`

| Property | Type | Values | Scope | Usage in component |
|----------|------|--------|-------|--------------------|
| … | … | … | `ComponentName` | … |
```

---

## Technical properties matrix (development)

Internal / implementation contract for engineers and agents. These support transfer and layout from Figma but are **not** a mirror of Figma variant properties and are **not** automatically part of the documented product API unless also listed above.

| Property | Type | Values | Scope | Usage in component |
|----------|------|--------|-------|--------------------|
| `ref` | `React.Ref<…>` | Host element type per component | All interactive / focusable roots | `forwardRef` to the focusable or root DOM node |
| `id` | `string` | — | When labeling / a11y wiring needed | DOM `id`; wire to `label` / `aria-labelledby` as needed |
| CSS Module root / `className` merge | `string` (with module class) | — | Implementation (all styled roots) | Compose CSS Module root class with consumer `className`; do not bypass tokens for color/spacing without strong reason |
| `style` | `React.CSSProperties` | — | Shared (restricted) | Avoid for tokens; allowed only for layout escapes approved in review |
| `data-*` | `string` (dataset) | — | Shared | Test hooks / analytics; do not encode visual variants that belong in public props |
| `aria-*` | per ARIA | Per APG / a11y specialist | Interactive components | Accessibility only; never replace a missing public prop for visuals |
| `asChild` / slot composition | implementation-defined | — | Composition-heavy widgets | Prefer when Base UI / Radix-style composition is chosen; public exposure needs PO if shipped |
| State attrs from Figma `:`* | DOM / CSS only | e.g. hover, focus, pressed, disabled visuals | Implementation | Implement with CSS Module states, `:hover` / `:focus-visible`, `[data-state]`, or ARIA — **not** public props |
| Local Figma `_`* | — | — | Design file only | Ignored in code generation |

### Mapping checklist for agents (Figma MCP → code)

1. Read component properties from Figma (MCP).
2. Drop every property whose name starts with `_`.
3. Treat every property whose name starts with `:` as a **state** → implement in styles/behavior, not in the public props interface.
4. For remaining properties, look up **Public API matrix** (shared + component section).
5. Implement only matrix rows; map `start` / `end` as `React.ReactElement`.
6. Apply **Technical matrix** for `ref`, a11y, and state wiring.
7. If a Figma property is missing from the matrix → propose a row and wait for Product Owner — do not invent API.

---

## Change log (matrix)

| Date | Decision | Change | Owner |
|------|----------|--------|-------|
| 2026-12-11 | accept | Initial shared public matrix + technical matrix; Figma `_` / `:` rules; `start`/`end` as `React.ReactElement` | Product Owner (seed) |
| 2026-12-11 | accept | CSS Module root / `className` merge + token bypass rule moved to technical matrix | Product Owner |
| 2026-12-11 | accept | Button section: `appearance`, Figma `size` values, `loading`, `start`/`end`, `children` as `ReactElement`, `disabled`, `className` | Product Owner |
| 2026-12-11 | accept | Button `children` → `React.ReactNode` (strings allowed) | Product Owner |
