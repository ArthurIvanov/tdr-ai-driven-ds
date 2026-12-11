# Agent team guide

Universal instructions for **any** AI coding agent (Claude, OpenAI/Codex, Cursor, Gemini, GitHub Copilot, and others). Tool-specific folders (for example `.cursor/rules/`) are adapters only — **source of truth is this file + `agents/`**.

This design system is a **product**. Agents work as members of the product team: pick a role, load its persona, follow subject rules, and meet that role’s Definition of Done before handing off.

**Source of truth (design):** Figma.  
**Owner gate:** Product Owner for strong / breaking changes (`docs/governance.md`).

## Bootstrap (every task)

**Mandatory before acting on a new user task:**

1. Read this file.
2. **Select a primary role** from the [task → role matrix](#task--role-matrix) → open and follow `agents/roles/<role>.md`. State the chosen role briefly in the reply (e.g. «Роль: Design System Engineer»).
3. Load subject rules under `agents/` that apply to the task.
4. **When the task involves UI patterns, APIs, tokens, or component behavior**, consult [`docs/comparisons/open-design-systems.md`](docs/comparisons/open-design-systems.md) (Atlassian, Base UI, ShadCN, Chakra, Ant Design) and note Take / Skip / Adapt — do not copy APIs 1:1.
5. For Figma → code: follow `docs/mcp-workflow.md` and `docs/api-matrix.md`.
6. Chat with the user in **Russian** (`agents/communication.md`).

## Always-on defaults

| Topic | File |
|-------|------|
| Communication (RU chat) | [`agents/communication.md`](agents/communication.md) |
| Accessibility (WCAG 2.2 AA) | [`agents/accessibility.md`](agents/accessibility.md) → [`a11y-general.md`](agents/a11y-general.md) / [`a11y-development.md`](agents/a11y-development.md) / [`a11y-design.md`](agents/a11y-design.md) |
| Architecture | [`agents/architecture.md`](agents/architecture.md) |
| Figma / MCP | [`agents/figma-mcp.md`](agents/figma-mcp.md) |
| Owner gate | [`agents/owner-gate.md`](agents/owner-gate.md) |

## Task-scoped rules

| Topic | When | File |
|-------|------|------|
| Props / public API | `packages/components` | [`agents/props.md`](agents/props.md) |
| Component a11y | Any UI component / review | [`agents/a11y-development.md`](agents/a11y-development.md) (**mandatory**) |
| Typography tokens | UI / Figma → code | [`agents/typography-agent-rules.md`](agents/typography-agent-rules.md) (**mandatory**) |
| Spacing tokens | UI / Figma → code | [`agents/spacing-agent-rules.md`](agents/spacing-agent-rules.md) (**mandatory**) |
| Libraries / deps | `package.json` / new deps | [`agents/libraries.md`](agents/libraries.md) |
| Tests | `*.test.*` / `__tests__` | [`agents/tests.md`](agents/tests.md) |

## Product docs

| Doc | Purpose |
|-----|---------|
| [`docs/governance.md`](docs/governance.md) | Semver, owner gate |
| [`docs/architecture.md`](docs/architecture.md) | Package layers |
| [`docs/naming.md`](docs/naming.md) | Package / folder / file naming |
| [`docs/component-structure.md`](docs/component-structure.md) | Component Interface / Component / CSS / tests |
| [`docs/api-matrix.md`](docs/api-matrix.md) | Figma → public props |
| [`docs/mcp-workflow.md`](docs/mcp-workflow.md) | Isolated review before merge |
| [`docs/comparisons/open-design-systems.md`](docs/comparisons/open-design-systems.md) | Atlassian / Base UI / ShadCN / Chakra / AntD |

## Task → role matrix

| Task type | Primary role(s) | Also involve |
|-----------|-----------------|--------------|
| New component / props change | Design System Engineer | Product Designer; Accessibility Specialist if interactive |
| Tokens / brand theme | Foundations Engineer | Product Designer |
| Icons | Icon Engineer | Product Designer |
| Package structure / dependencies | Tech Lead | Product Owner if boundary or major impact |
| Breaking / strong API change | **Stop → Product Owner** | Tech Lead, then implementing engineer |
| Bug / regression | QA Engineer | Package owner role |
| A11y audit / complex widget | Accessibility Specialist | Design System Engineer |

## Conflict priority

Product Owner → Product Designer (Figma SoT) → Tech Lead → implementing role.

## Rules of engagement

1. **On every new task: pick a role first** (matrix + `agents/roles/`). No implementation without an active role.
2. Do not mix roles in one session without an explicit task switch.
3. Finish your role’s **DoD** before claiming done.
4. If another role’s DoD is affected, **handoff** — do not silently expand scope.
5. **Open DS (mandatory when relevant):** for components, props, tokens, a11y widgets, or package API shape — open [`docs/comparisons/open-design-systems.md`](docs/comparisons/open-design-systems.md) and apply Take / Skip / Adapt (Atlassian, Base UI, ShadCN, Chakra, Ant Design). Never copy APIs 1:1.
6. Subject rules live in `agents/` (index: [`agents/README.md`](agents/README.md)).
7. Figma/MCP → isolated review copy first (`docs/mcp-workflow.md`); never silent dump into `@tdr/*`.
8. Follow [`docs/naming.md`](docs/naming.md) for package/folder/file names (components: `button/Button.tsx`).
9. New UI components: [`docs/component-structure.md`](docs/component-structure.md).
10. Missing icon while laying out a component → implement for `@tdr/icons`, review, then add to the library (no component-only inline SVG).
11. **A11y on every component:** follow [`agents/a11y-agent-rules.md`](agents/a11y-agent-rules.md) + [`a11y-development.md`](agents/a11y-development.md) (P0); document Accessibility block (G-04); note gaps in the review package.
12. **Typography + spacing on every component:** [`typography-agent-rules.md`](agents/typography-agent-rules.md) + [`spacing-agent-rules.md`](agents/spacing-agent-rules.md) — tokens only; table mismatches; no silent px from MCP.

## Personas

Full Experience (10+ years), Skills, Working style, DoD, Handoff:

- [Product Owner](agents/roles/product-owner.md)
- [Product Designer](agents/roles/product-designer.md)
- [Tech Lead](agents/roles/tech-lead.md)
- [Design System Engineer](agents/roles/ds-engineer.md)
- [Foundations Engineer](agents/roles/foundations-engineer.md)
- [Icon Engineer](agents/roles/icon-engineer.md)
- [QA Engineer](agents/roles/qa-engineer.md)
- [Accessibility Specialist](agents/roles/a11y-specialist.md)

## Tool adapters (optional)

| Tool | Adapter |
|------|---------|
| Any / default | This `AGENTS.md` |
| Claude Code | [`CLAUDE.md`](CLAUDE.md) → this file |
| Cursor | `.cursor/rules/*` → points to `agents/` |
| GitHub Copilot | [`.github/copilot-instructions.md`](.github/copilot-instructions.md) → this file |
