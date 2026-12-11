# TDR AI-Driven Design System

Flexible multi-brand design system for building products with AI agents.  
**Stack:** React + TypeScript + CSS (custom properties + CSS Modules).  
**Source of truth:** Figma (design-driven).

## Packages

| Package | Description |
|---------|-------------|
| [`@tdr/foundation`](packages/foundation) | Design tokens + brand themes |
| [`@tdr/components`](packages/components) | Product UI components |
| [`@tdr/icons`](packages/icons) | Icon system |
| [`@tdr/utils`](packages/utils) | Shared utilities |

Tooling: `@tdr/tsconfig`, `@tdr/eslint-config`. Docs app stub: [`apps/docs`](apps/docs).

## Team roles (AI agents)

Agents act as a product team. Universal entry: [`AGENTS.md`](AGENTS.md). Rules and personas (SoT): [`agents/`](agents/). Tool adapters (Cursor, Claude, Copilot) only point there.

Breaking / strong API changes require **Product Owner** approval — see [`docs/governance.md`](docs/governance.md).

## Docs

- [Architecture](docs/architecture.md)
- [Naming & folder structure](docs/naming.md)
- [Component structure (Interface / Component)](docs/component-structure.md)
- [Governance](docs/governance.md)
- [API properties matrix](docs/api-matrix.md)
- [MCP workflow](docs/mcp-workflow.md)
- [Open design systems comparison](docs/comparisons/open-design-systems.md)
- [Agent rules](agents/README.md)
- [Tokens & theming](docs/tokens.md)
- [Foundation tokens review](apps/docs/review/foundation-tokens/README.md)
- [Figma export contract](packages/foundation/raw/EXPORT_CONTRACT.md)

```bash
pnpm tokens:normalize   # raw/figma-tokens.css → foundation CSS packs
```

## Development

```bash
pnpm install
pnpm build
pnpm typecheck
```

Requires Node 20+ and pnpm 9+.
