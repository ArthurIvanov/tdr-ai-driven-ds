# Figma MCP / Design-driven

- **Figma is the source of truth** for visuals, tokens, and component intent.
- Do not invent tokens, spacing, or UI that contradicts the design file.
- Prefer Figma MCP (or equivalent design APIs) to read nodes, variables, and screenshots before coding.
- Map Figma variables → `@tdr/foundation` CSS custom properties; document renames.
- Gaps or ambiguities → handoff to **Product Designer**, do not silently guess.
- Design-to-code changes that break public contracts still need **Product Owner** approval.
- **Do not** implement design output straight into `packages/*`. Create an **isolated review copy**, highlight discrepancies with proposed fixes, get approval — full process in `docs/mcp-workflow.md`.
- Component reviews: always compare with Atlassian / Base UI / ShadCN / Chakra / AntD per `docs/comparisons/open-design-systems.md` (take intent, not 1:1 APIs).
- If the design uses an icon absent from `@tdr/icons`: implement it, review, add to the icons library — do not leave ad-hoc SVG only in the component (`docs/component-structure.md`).
