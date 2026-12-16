# Releasing

How a change becomes a published version of `@stickearn/ui` and `@stickearn/tokens`.

**Status.** Both packages are on public npm. Version `0.1.2` was published with npm trusted publishing and provenance. No npm token is stored in GitHub.

## The flow

```mermaid
flowchart TD
    A["1. Change a published package<br/>packages/ui or packages/tokens"]:::code --> B["2. Add a changeset<br/>pnpm changeset"]:::release
    B --> C["3. Pull request<br/>CI runs the quality gates"]:::check
    C --> D["4. Merge to main"]:::people
    D --> E["Release workflow runs on main<br/>only if RELEASE_ENABLED is true"]:::check
    E --> F["5. Version Packages pull request<br/>new version numbers and changelog"]:::release
    F --> G["6. A code owner merges it"]:::people
    G --> H["Release workflow runs again<br/>lint and typecheck first"]:::check
    H --> I{"7. Reviewer approves the<br/>npm-release environment?"}:::approve
    I -- yes --> J["8. Build, publish to npm<br/>with provenance, tags and GitHub releases"]:::release
    I -- no --> K["Nothing is published"]:::approve

    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
    classDef check fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef people fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef approve fill:#fee2e2,stroke:#b91c1c,color:#450a0a
```

1. **Change a published package** in a pull request.
2. **Add a changeset** in the same pull request. Choose the bump and write one or two plain sentences for the changelog. Commit the new file in `.changeset/`.

   ```bash
   pnpm changeset
   ```

3. **CI checks the pull request** ([QUALITY-GATES](../04-verify/QUALITY-GATES.md)).
4. **Merge to `main`.**
5. **The release workflow opens or updates a "Version Packages" pull request.** It holds the new version numbers and the changelog. The workflow job waits for the `npm-release` environment before it starts, so this step also needs an approval.
6. **A code owner merges the version pull request.** There are now no pending changesets.
7. **The workflow runs again on `main`.** It runs `pnpm lint` and `pnpm typecheck`, then waits for a reviewer to approve the `npm-release` environment.
8. **After approval it runs `pnpm release`:** it builds, publishes both packages to npm with provenance, and creates the git tags and the GitHub releases.

A change that only touches `apps/`, `docs/` or `.github/` does not need a changeset.

## Who approves what

| Gate | Who | What it stops |
|---|---|---|
| Pull request review | A code owner. A pull request author cannot approve their own pull request | A change reaching `main` |
| Merging the Version Packages pull request | A code owner | A version number being chosen without a person |
| `npm-release` environment | Two required reviewers | Anything being published. The job does not start until they approve |
| `RELEASE_ENABLED` repository variable | A repository admin | The whole workflow. It does nothing unless the variable is `true` |

An agent or a script never approves the `npm-release` environment. A person does.

## Trusted publishing

npm trusted publishing replaces a stored token with a short-lived one.

```mermaid
flowchart LR
    W["Release workflow<br/>on main"]:::check -- "asks GitHub for an OIDC token<br/>permission: id-token write" --> GH["GitHub"]:::people
    GH -- "token that names this<br/>repository and workflow" --> W
    W -- "npm publish with the OIDC token" --> N["npm registry"]:::release
    N -- "checks the trusted publisher<br/>set on each package" --> OK{"Matches?"}:::approve
    OK -- yes --> P["Publishes the version<br/>and attaches provenance"]:::release
    OK -- no --> R["Rejected"]:::approve

    classDef check fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef people fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
    classDef approve fill:#fee2e2,stroke:#b91c1c,color:#450a0a
```

- There is no `NPM_TOKEN` secret. A leaked repository secret cannot publish.
- Each package has a trusted publisher on npmjs.com that names this repository and the `release.yml` workflow. A different repository or workflow cannot publish.
- npm needs version 11.5.1 or newer for this, so the workflow runs `npm install -g npm@latest` first.
- The repository is public, so `NPM_CONFIG_PROVENANCE` produces provenance. Provenance proves which commit and workflow built the package.

## Choosing the bump

While the version is `0.x`, breaking changes may go in a **minor**. From `1.0.0`, follow this table.

| Change | Bump |
|---|---|
| Fix a visual bug, an accessibility bug or a typo in a story | patch |
| Add a component, a variant, a size or a token | minor |
| Rename or remove a token, a prop, a variant or a component | **major** |
| Change what a prop value does, or the DOM structure that consumers target in tests | **major** |
| Make a brand look different (new colour values for an existing brand) | minor, and say so |

A token rename is always major, because every product breaks. Ask before doing one.

## One version for both packages

`@stickearn/ui` and `@stickearn/tokens` are `fixed` in `.changeset/config.json`: they always get the same version number. A consumer installs two packages and uses one number. The apps `web` and `@stickearn/storybook` are in `ignore`, so they never get a version.

## Checks that protect a release

- `pnpm check:package` runs in CI. It packs both packages and checks the file list, the exports, and searches every text file for tokens, e-mail addresses, internal host names and unlisted URLs. It fails if the test brand is packed.
- The workflow runs `pnpm lint` and `pnpm typecheck` again before it publishes.
- A person checks that the sample data in stories is fake. The script cannot know.

## If a bad version is published

1. Do not delete it. Others may already use it.
2. Run `npm deprecate "@stickearn/ui@<bad version>" "Use <fixed version>"`, and the same for `@stickearn/tokens` if it is affected.
3. Fix the problem and release a new patch.
4. If a secret was published, rotate the secret first, then follow the steps above.

## Commands

| Command | What it does |
|---|---|
| `pnpm changeset` | Add a changeset |
| `pnpm changeset status` | Show pending changesets and the bumps they cause |
| `pnpm version-packages` | Apply changesets to versions and changelogs (the workflow runs this) |
| `pnpm release` | Build, then publish (the workflow runs this) |

How the repository, the environment and the npm organisation were set up: [REPOSITORY-SETUP](../06-operate/REPOSITORY-SETUP.md).
