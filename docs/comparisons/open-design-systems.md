# Comparison with open design systems

We align hypotheses with known systems, then adopt patterns — not copy APIs 1:1.

## Atlassian Design System

**Take:** layered token architecture (primitive → semantic → component); disciplined naming; design tokens as a first-class product.

**Apply in TDR:** token layers live in `@tdr/foundation`; components consume semantics only.

**Skip:** Atlassian-specific component inventory and naming as a hard requirement.

## Base UI

**Take:** accessible behavior patterns, predictable interaction models, separation of behavior from visuals.

**Apply in TDR:** a11y/behavior patterns inside `@tdr/components` (primitives package deferred).

**Skip:** adopting Base UI as a mandatory runtime dependency on day one; evaluate per-widget later.

## ShadCN UI

**Take:** composition-friendly APIs, code ownership, clarity for humans and AI agents.

**Apply in TDR:** composable component APIs; agents implement and own code in-repo.

**Skip:** copy-paste registry workflow as the only distribution model; we ship versioned packages.

## Chakra UI

**Take:** semantic tokens and theme recipes for multi-brand / theming.

**Apply in TDR:** brand packs as CSS variable overrides in `@tdr/foundation` themes.

**Skip:** Chakra runtime and style-props system as the default styling model (we use CSS Modules + CSS variables).

## Ant Design

**Take:** coverage of dense product patterns as a reference for what product UIs need.

**Apply in TDR:** backlog / coverage inspiration for components.

**Skip:** Ant Design as a runtime dependency or API clone.

## Component anatomy (cross-cutting)

**Take:** ShadCN colocation; Base UI `forwardRef` + a11y-first props; Atlassian-level public contract discipline.  
**Apply in TDR:** `{Name}.types.ts` + `{Name}.tsx` + CSS Module + tests — see [`docs/component-structure.md`](../component-structure.md).  
**Skip:** Single opaque `index.tsx`-only components; Chakra style-props; Ant Design API clones.

## Explicitly rejected defaults

- Monolithic single package for everything
- CSS-in-JS as the default styling approach
- Blind 1:1 API copying from any external system
- Inventing visuals or tokens without Figma alignment
