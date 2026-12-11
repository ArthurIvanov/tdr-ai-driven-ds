# MCP workflow (Figma → review → code)

Rules for AI agents transferring design via Figma MCP into this repository. Goal: maximum sync with Figma **without** silently changing the product packages.

Related: [api-matrix](./api-matrix.md), [governance](./governance.md), [open design systems](./comparisons/open-design-systems.md), [`agents/figma-mcp.md`](../agents/figma-mcp.md).

## Do not implement straight into the project

1. Read the target node via Figma MCP (`create_session`, then design context / metadata / screenshot as needed).
2. Apply [api-matrix](./api-matrix.md) mapping (`_` local, `:` state, approved public props only).
3. **Do not** write the first version into `packages/*` as the final implementation.
4. Produce an **isolated copy** for review and approval, for example:
   - a sandbox path under `apps/docs` / a review folder agreed in the session, **or**
   - a self-contained proposal in chat (API surface, structure, key CSS Module sketch) when a file copy is not yet needed
5. Hand the isolated copy to the owning role(s) for agreement (Product Designer for visual intent, Product Owner if public API / matrix, Tech Lead if boundaries).
6. Only after explicit approval merge the work into the real package paths.

Silent “drive-by” commits into `@tdr/components` / `@tdr/foundation` / `@tdr/icons` from a raw MCP dump are forbidden.

## Discrepancies: highlight and propose

When Figma, the api-matrix, tokens, a11y, or open-DS practice disagree:

| Step | Required |
|------|----------|
| **Highlight** | Call out each gap explicitly (what Figma has vs what code/matrix/tokens imply) |
| **Propose** | Offer one preferred resolution and acceptable alternatives |
| **Do not guess** | Do not invent tokens, props, or visuals to paper over the gap |
| **Escalate** | Designer for visual/token intent; Product Owner for public API / matrix rows; a11y specialist for interaction contracts |
| **Missing icon** | Icon used in the component but absent from `@tdr/icons` → **implement for the icons library**, isolated review, then add export — do not leave ad-hoc SVG only in the component ([component-structure](./component-structure.md)) |

Use a short discrepancy list in the review message, for example:

```md
### Расхождения
1. Figma: … | Matrix/code: … | Предложение: …
2. …
```

## Component reviews: always compare open DS

If the review or implementation is about a **component** (new or props/behavior change), always cross-check against the systems listed in [open-design-systems.md](./comparisons/open-design-systems.md):

- Atlassian Design System
- Base UI
- ShadCN UI
- Chakra UI
- Ant Design

For each relevant concern (API shape, composition, a11y/behavior, variants), note briefly: **Take / Skip / Adapt** — adopt intent, **do not** copy APIs 1:1. Record the comparison in the review package so reviewers see why TDR chose a given shape.

## Agent checklist

- [ ] Figma node read via MCP
- [ ] api-matrix applied; no `_` / `:` leaked into public API
- [ ] Isolated copy prepared — **not** direct final write to product packages
- [ ] Discrepancies listed with proposed resolutions
- [ ] Open DS comparison done (component work)
- [ ] Missing icons implemented → reviewed → added to `@tdr/icons` (no component-only inline SVG)
- [ ] [`agents/a11y-development.md`](../agents/a11y-development.md) applied; P0 gaps listed or fixed; G-04 Accessibility block in review
- [ ] [`typography-agent-rules.md`](../agents/typography-agent-rules.md) + [`spacing-agent-rules.md`](../agents/spacing-agent-rules.md) applied; mismatches tabled
- [ ] Approvals obtained before merging into `@tdr/*`
