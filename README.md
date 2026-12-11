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

Agents act as a product team. See [`AGENTS.md`](AGENTS.md) for task → role matrix and [`.cursor/rules/roles`](.cursor/rules/roles) for personas (10+ years expert profiles, DoD, handoffs).

Breaking / strong API changes require **Product Owner** approval — see [`docs/governance.md`](docs/governance.md).

## Docs

- [Architecture](docs/architecture.md)
- [Governance](docs/governance.md)
- [Open design systems comparison](docs/comparisons/open-design-systems.md)

## Development

```bash
pnpm install
pnpm build
pnpm typecheck
```

Requires Node 20+ and pnpm 9+.
