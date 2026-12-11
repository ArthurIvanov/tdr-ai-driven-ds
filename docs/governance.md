# Governance

## Ownership

The design system is a **product**. The **Product Owner** owns roadmap, prioritization, and approval of strong / breaking changes.

## Semantic versioning

Follow semver for published `@tdr/*` packages:

| Change | Version | Examples |
|--------|---------|----------|
| Patch | `0.0.x` | bugfix, a11y fix without API change, token value tweak within same name |
| Minor | `0.x.0` | new component, new optional prop, new semantic token (additive) |
| Major | `x.0.0` | remove/rename public export, change prop meaning, rename/remove token used by consumers |

Until `1.0.0`, treat breaking changes as requiring the same **owner gate** as majors.

## Owner gate (strong / breaking changes)

**Stop and get Product Owner approval** before merging when any of the following apply:

- Public API rename, removal, or behavioral change of an existing prop/export
- Token rename/removal that consumers rely on
- New hard dependency that products must install
- Cross-package boundary change (e.g. moving API between packages)
- Theme contract change that breaks brand packs

Process:

1. Acting role documents proposal (why, impact on brands/consumers/agents, migration).
2. Tech Lead reviews architecture fit.
3. Product Owner decides: **accept / reject / defer**.
4. Decision recorded (PR description or changelog note). Only then implement breaking change.

Visual-only changes aligned with Figma still need Product Designer sign-off on intent; they are not automatically “breaking” unless the public contract changes.

## Changelog

- Record user-facing and consumer-facing changes per package.
- Call out migrations explicitly for breaking changes.

## AI agents

Agents must not silently ship owner-gate changes. Escalate with a short impact summary and wait for Product Owner confirmation in the session or documented decision.
