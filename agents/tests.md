# Tests

Applies when writing or changing tests.

- Prefer Testing Library: behavior and accessibility, not implementation details.
- Interactive components: keyboard + basic a11y checks (e.g. axe) as contracts evolve.
- Visual regression may come later via docs/Storybook — leave hooks, do not invent heavy infra early.
- Public API changes must update or add contract tests.
- Flaky tests are failures; fix or quarantine with an explicit note.
- Owner mindset: **QA Engineer**.
