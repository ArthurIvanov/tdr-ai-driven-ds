# Libraries

Applies when changing dependencies / `package.json`.

- Peer: `react` / `react-dom` for UI packages; keep versions aligned across the monorepo.
- Behavior references: Base UI / Radix patterns — evaluate before adding runtime deps.
- Do **not** take Ant Design or Chakra as wholesale runtime dependencies.
- Prefer composition and owned code (ShadCN-style ownership) inside `@tdr/components`.
- New hard dependencies that products must install → **Product Owner** + Tech Lead.
- Align hypotheses with Atlassian/ShadCN/Chakra/AntD/Base UI; never copy APIs 1:1.
