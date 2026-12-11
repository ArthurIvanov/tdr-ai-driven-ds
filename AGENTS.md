# Agent team guide

This design system is a **product**. AI agents work as members of the product team. Pick a role from the matrix, load its persona under `.cursor/rules/roles/`, follow subject rules, and meet that role’s Definition of Done before handing off.

**Source of truth:** Figma. **Owner gate:** Product Owner for strong / breaking changes (`docs/governance.md`).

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

1. Do not mix roles in one session without an explicit task switch.
2. Finish your role’s **DoD** before claiming done.
3. If another role’s DoD is affected, **handoff** — do not silently expand scope.
4. Compare patterns with Atlassian / ShadCN / Chakra / AntD / Base UI; do not copy APIs 1:1.
5. Subject rules: accessibility, architecture, figma-mcp, tests, props, libraries (`.cursor/rules/`).

## Personas

Full Experience (10+ years), Skills, Working style, DoD, Handoff:

- [Product Owner](.cursor/rules/roles/product-owner.mdc)
- [Product Designer](.cursor/rules/roles/product-designer.mdc)
- [Tech Lead](.cursor/rules/roles/tech-lead.mdc)
- [Design System Engineer](.cursor/rules/roles/ds-engineer.mdc)
- [Foundations Engineer](.cursor/rules/roles/foundations-engineer.mdc)
- [Icon Engineer](.cursor/rules/roles/icon-engineer.mdc)
- [QA Engineer](.cursor/rules/roles/qa-engineer.mdc)
- [Accessibility Specialist](.cursor/rules/roles/a11y-specialist.mdc)
