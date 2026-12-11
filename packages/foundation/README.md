# @tdr/foundation

Design tokens and multi-brand themes (CSS custom properties).

## Structure

- `src/tokens/` — primitive and semantic token layers
- `src/themes/` — brand packs (semantic overrides only)

## Public contract

- Import CSS: `@tdr/foundation/tokens.css`, `@tdr/foundation/themes/default.css`
- Components must consume semantic tokens, not hard-coded values
- Brand switch = theme CSS override; no component forks
- Figma variables are the source of truth for values and naming

Owner role: **Foundations Engineer** (+ Product Designer for values).
