# Changesets

A changeset is a small file that says what changed in a package and how big the change is. When a pull request changes `@stickearn/ui` or `@stickearn/tokens`, add one:

```bash
pnpm changeset
```

Pick the packages, pick the bump (`patch`, `minor` or `major`) and write one or two plain sentences. Commit the new file in `.changeset/` with your pull request.

`@stickearn/ui` and `@stickearn/tokens` share one version number (`fixed` in `config.json`).

How the bump is chosen, and how releases work: [docs/05-release/RELEASING.md](../docs/05-release/RELEASING.md).

> Both packages are published on public npm. A merged changeset leads to a "Version Packages" pull request. Publishing needs a reviewer to approve the `npm-release` environment.
