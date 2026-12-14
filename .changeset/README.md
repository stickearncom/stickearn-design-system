# Changesets

A changeset is a small file that says what changed in a package and how big the change is. When a pull request changes `@stickearn/ui` or `@stickearn/tokens`, add one:

```bash
pnpm changeset
```

Pick the packages, pick the bump (`patch`, `minor` or `major`) and write one or two plain sentences. Commit the new file in `.changeset/` with your pull request.

`@stickearn/ui` and `@stickearn/tokens` share one version number (`fixed` in `config.json`).

How the bump is chosen, and how releases work: [docs/RELEASING.md](../docs/RELEASING.md).

> Releases are **not active yet**. The packages are still private and source-only. See the activation checklist in `docs/RELEASING.md`.
