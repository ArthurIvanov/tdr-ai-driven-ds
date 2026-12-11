# Architecture

- Packages: `@tdr/utils` → `@tdr/foundation` / `@tdr/icons` → `@tdr/components`.
- No circular dependencies. Foundation must not import components.
- Styles: CSS custom properties (foundation) + CSS Modules (components). No CSS-in-JS default.
- Multi-brand = theme CSS overrides via orthogonal `data-tdr-*` (brand / radius / spacing / colorMode), not component forks.
- Theme install: `styles.css` + HTML attrs, `tdr-theme-boot.js`, or `ThemeProvider` — same attributes.
- Figma dump → `pnpm tokens:normalize` (`packages/foundation/raw/figma-tokens.css`); see `docs/architecture.md`.
- Naming / folders: `docs/naming.md` (PascalCase components, kebab-case folders/CSS, `themes/` vs `theme/`).
- Strong boundary or public API changes → Product Owner gate (`docs/governance.md`).
