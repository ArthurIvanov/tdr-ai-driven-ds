# Props

Applies when working on `packages/components`.

- Predictable naming for humans and AI agents; avoid clever aliases.
- Support `forwardRef`; document polymorphic `as` only when required.
- Prefer controlled/uncontrolled patterns consistent with React norms.
- Variants via explicit props (or a single `variant`) — map to tokens, not one-off CSS.
- Do not expose raw style escape hatches that bypass the token system without strong reason.
- Breaking prop changes → **Product Owner** gate.
- Public props must match `docs/api-matrix.md`.
- Scaffold Interface/Component files per `docs/component-structure.md` (`{Name}.types.ts` + `{Name}.tsx`).
- Compare widget patterns with Base UI / ShadCN / Atlassian (Take/Skip), do not copy APIs 1:1.
