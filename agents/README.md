# Agent rules (source of truth)

Tool-agnostic rules for **any** AI coding agent (Claude, OpenAI/Codex, Cursor, Gemini, Copilot, etc.).

| Path | Purpose |
|------|---------|
| [`../AGENTS.md`](../AGENTS.md) | **Entry point** — start here in every session |
| [`communication.md`](./communication.md) | Chat language and communication |
| [`accessibility.md`](./accessibility.md) | WCAG 2.2 AA baseline + pointers |
| [`a11y-general.md`](./a11y-general.md) | Shared a11y process (G-*) |
| [`a11y-design.md`](./a11y-design.md) | Designer a11y checklist (D-*) |
| [`a11y-development.md`](./a11y-development.md) | **Mandatory** developer a11y checklist (R-*) |
| [`a11y-agent-rules.md`](./a11y-agent-rules.md) | **Mandatory** short a11y rules for AI agents |
| [`typography-agent-rules.md`](./typography-agent-rules.md) | **Mandatory** typography tokens / Figma ↔ code (T-*) |
| [`spacing-agent-rules.md`](./spacing-agent-rules.md) | **Mandatory** spacing tokens, gap vs padding, layers (S-*) |
| [`architecture.md`](./architecture.md) | Packages and styling |
| [`figma-mcp.md`](./figma-mcp.md) | Figma MCP / design-driven workflow |
| [`owner-gate.md`](./owner-gate.md) | Strong / breaking change gate |
| [`libraries.md`](./libraries.md) | Dependencies |
| [`props.md`](./props.md) | Public props API |
| [`tests.md`](./tests.md) | Test contracts |
| [`roles/`](./roles/) | Product-team personas |

## How agents should load rules

1. Read `AGENTS.md` at the repo root.
2. **Mandatory:** on every new task, pick a primary role from the task matrix → open `agents/roles/<role>.md` and name the role in the reply.
3. Follow subject rules listed in `AGENTS.md` for the task.
4. **Mandatory when relevant** (UI / API / tokens / components / a11y): consult [`docs/comparisons/open-design-systems.md`](../docs/comparisons/open-design-systems.md) — Take / Skip / Adapt, never 1:1 API copy.
5. **New/changed component:** [`a11y-development.md`](./a11y-development.md) + [`typography-agent-rules.md`](./typography-agent-rules.md) + [`spacing-agent-rules.md`](./spacing-agent-rules.md); design handoff also [`a11y-design.md`](./a11y-design.md) / [`a11y-general.md`](./a11y-general.md).
6. Prefer `docs/*` for long-form product docs.
7. Roles consult [`docs/naming.md`](../docs/naming.md) and [`docs/architecture.md`](../docs/architecture.md) when creating or moving packages/folders/files.
8. New components: **DS Engineer** + [`docs/component-structure.md`](../docs/component-structure.md) + open DS + a11y/typography/spacing checklists.

## Cursor adapters

Files under `.cursor/rules/` are **thin adapters** that point here. Do not treat them as a second source of truth — edit `agents/**` first.
