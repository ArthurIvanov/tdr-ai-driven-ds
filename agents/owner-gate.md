# Owner gate

Before merging **strong or breaking** changes (public API rename/removal, token rename/removal, new hard consumer deps, package boundary shifts):

1. **Stop** — do not implement silently.
2. Document why, consumer/brand impact, and migration.
3. Get **Product Owner** decision (accept / reject / defer).
4. Tech Lead reviews architecture fit when boundaries change.

See `docs/governance.md` and role `agents/roles/product-owner.md`.
