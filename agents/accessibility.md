# Accessibility

- Target **WCAG 2.2 AA** for interactive components.
- Prefer native semantics; ARIA only when needed (APG patterns).
- Full keyboard support and visible focus; do not remove outlines without a replacement.
- Contrast via foundation tokens — do not hard-code colors that break themes.
- Icons: decorative → `aria-hidden`; meaningful → accessible name.
- Escalate complex widgets to **Accessibility Specialist**; implementation with **DS Engineer**.

## Document set (mandatory)

| Audience | File |
|----------|------|
| Process / DoD / manual check | [`a11y-general.md`](./a11y-general.md) (G-*) |
| Design / Figma handoff | [`a11y-design.md`](./a11y-design.md) (D-*) |
| Code / React components | [`a11y-development.md`](./a11y-development.md) (R-*) |
| AI agents (short) | [`a11y-agent-rules.md`](./a11y-agent-rules.md) |

For **any** new or changed UI component (including isolated review): apply **R-*** P0 items; record an **Accessibility** block in the review/docs (G-04: role, keys, ARIA, focus).

DoD: applicable P0 from `a11y-development.md` met or deferred with A11y Specialist / PO sign-off.
