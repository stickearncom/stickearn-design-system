# Decisions

The choices made so far, why, and what they cost. Newest information wins. If you change one, edit this file in the same pull request.

| # | Decision | Date |
|---|---|---|
| 1 | React 19, shadcn/ui on Base UI, Tailwind v4 | 2026-12 |
| 2 | Frontend only: no Figma sync, no Code Connect | 2026-12 |
| 3 | Scope `@stickearn`. Playlog is a brand | 2026-12-14 |
| 4 | One brand file per product. Brands differ in colour, font, radius and density | 2026-12-14 |
| 5 | Publish to public npm. The source repository is public too | 2026-12-14, updated 2026-12-16 |
| 6 | Versioning with Changesets. `ui` and `tokens` share one version | 2026-12-14 |
| 7 | Prototypes: Claude Code uses A, browser tools use a built single file (B), fallback C | 2026-12-14, updated 2026-12-16 |
| 8 | Storybook on Cloudflare Pages, public, crawlers blocked | 2026-12-14, updated 2026-12-16 |
| 9 | This repository lives on GitHub. CI is GitHub Actions | 2026-12-14 |
| 10 | Neutral token prefix `--ds-` | 2026-12 |
| 11 | Density means spacing, not type | 2026-12 |
| 12 | Publish with npm trusted publishing (OIDC), no npm token | 2026-12-15 |

## 1. React 19, shadcn/ui on Base UI, Tailwind v4

The design team already works with the latest shadcn on React. AI agents write React and shadcn well, and shadcn components are copied source, so we own them. Base UI gives accessible behaviour. Radix UI and React Aria are not allowed in this library.

## 2. Frontend only

This repository does not read or write Figma. Token names and values in code are the source of truth. Figma Code Connect and the Figma config were removed in Phase 0.

## 3. Scope `@stickearn`, Playlog is a brand

Packages: `@stickearn/ui`, `@stickearn/tokens` and (Phase 3) `@stickearn/catalog`. Stickearn is the company group and Playlog is one product. Naming packages after one product would force a rename when the second product arrives.

## 4. One brand file per product

Each product adds one folder under `packages/tokens/brands/` (Phase 1). A brand may change:

- colour
- font family
- radius
- density (the spacing scale)

A brand may not change token names, component structure or accessibility rules. The brand check enforces contrast.

**Density:** a brand sets `--ds-spacing` (one Tailwind spacing step). It was measured in Phase 1: spacing, control heights and icon sizes follow it. Type sizes do not. See decision 11.

## 5. Public npm, public repository

**Decision:** publish the built packages to public npm under `@stickearn`. Anyone can read the compiled UI code. The team accepted this. The source repository became public as well, which turns on npm provenance (decision 12).

**Why:** it is the easiest option. Consumers need no token and no `.npmrc` change. CI, developer laptops and agents install the same way. It costs nothing and has no storage cap to watch. It also makes option B (CDN loading for browser artifacts) possible.

**Costs:**

- The UI code, token names and the Playlog colours and fonts are visible. Colours and fonts are already public on the website.
- No secrets, API URLs, internal names or business logic may ever enter the packages. See [SECURITY.md](../../SECURITY.md).
- A brand that must stay secret before launch is kept in that product's own repository, not in the public package.
- The source code is public too. Everything in the repository must be safe to show.
- The licence is "all rights reserved" for now. `LICENSE` says so, the packages use `"license": "SEE LICENSE IN LICENSE"`, and the private root package uses `"UNLICENSED"`. Change it on purpose if you want others to reuse the code.

**If a private package is needed later:** npm Teams (paid), or Bitbucket Packages (the group is on a Bitbucket Standard plan, which must be billed monthly for Packages to work).

## 6. Changesets, one shared version

Every pull request that changes a published package adds a changeset file. A bot opens a "Version Packages" pull request. Merging it publishes. `@stickearn/ui` and `@stickearn/tokens` move together, so a consumer never has to match two numbers. Details: [RELEASING.md](../05-release/RELEASING.md).

## 7. How POs and PMs prototype

| Tool | Option |
|---|---|
| Claude Code | **A**: catalog and starter template, installs the real packages |
| Claude and ChatGPT in the browser | **B**: a single built HTML file with the real components inside, from the `starter` project |
| Any tool that cannot use the single file | **C**: look-alike recipes (inline CSS variables and HTML patterns) |

**Result of the CDN test (2026-12-16).** Loading the packages from a CDN with an import map did not work in the Claude artifact sandbox. jsDelivr serves its own copy of React inside `@stickearn/ui`, and `@base-ui/react` and `react-dom` want others, so two React versions ran together and hooks failed (`Cannot read properties of null (reading 'useContext')`). Pinning versions did not fix it. So B became a Vite project that builds one self-contained HTML file with pinned versions: `docs/07-adopt/agents/starter/`. It was tested in the Claude artifact sandbox only. A test with ChatGPT and with real POs is still open. Details: [PROTOTYPING.md](../07-adopt/PROTOTYPING.md).

## 8. Storybook hosting

Cloudflare Pages (free: 500 builds a month, 20,000 files, 25 MiB per file). The site is public on purpose, because it only shows the design system, which is already public code. Crawlers are blocked with `robots.txt`, an `X-Robots-Tag` header and a meta tag. Cloudflare Access (free under 50 users) can be added later without changing the build. The current static build is about 400 files and 13 MB, with the largest file under 1 MB. Netlify is not used: password protection needs a paid plan.

## 9. GitHub and GitHub Actions

This repository lives on GitHub, with CI in GitHub Actions. The group's product code stays on Bitbucket. The two do not need to talk to each other: consumers install from npm.

## 10. Neutral token prefix `--ds-`

Shared tokens (including constants such as `--ds-duration-fast` and `--ds-border-width`) use `--ds-`. shadcn names and Tailwind class names did not change. `--pl-` stays only for the Playlog palette and Playlog-only tokens. The stale `tokens.css` was deleted: `theme.css` is the one CSS file. Brand values (palette, colours, font, radius, density) and Playlog-only tokens live in `packages/tokens/brands/playlog/brand.css`. `theme.css` keeps only the shared part. Playlog is the default brand when no `data-brand` is set; a brand is scoped with `[data-brand="<name>"]`. The contract and contrast rules: [BRANDS.md](../02-design/BRANDS.md). Reason: do it at `0.x`, when a rename breaks no one. Details: [TOKEN-CLASSIFICATION.md](../02-design/TOKEN-CLASSIFICATION.md).

## 11. Density means spacing, not type

A brand changes density with `--ds-spacing`. Everything built from Tailwind spacing scales with it: control heights, padding, gaps, icon sizes. Type sizes and line heights stay shared, so one type scale covers all brands. A brand that needs smaller text needs a new decision. Proof: [ROADMAP.md](ROADMAP.md#phase-1-multi-brand).

## 12. npm trusted publishing

**Decision:** the release workflow publishes with npm trusted publishing (OIDC). There is no `NPM_TOKEN` in GitHub. Each package on npm names this repository and the `release.yml` workflow as its trusted publisher. The `npm-release` environment needs reviewers to approve a run.

**Why:** a stored token can leak and can publish from anywhere. A short-lived OIDC token can only be issued to this workflow. The public repository also makes provenance possible.

**Costs:** the workflow needs npm 11.5.1 or newer, so it updates npm first. Adding a package means setting its trusted publisher on npmjs.com before the first publish. Flow: [RELEASING.md](../05-release/RELEASING.md).

## Open questions

- **Licence.** Keep "all rights reserved", or pick an open licence?
- **CODEOWNERS.** All rules are commented out until the owner team exists. Who owns tokens and the public API?
- **Agent starter.** Does it work for POs with ChatGPT and in daily use? Decided by the test in [PHASE-3.md](PHASE-3.md). A machine-readable `catalog.json` is added only if the test shows the agent rules are not enough.
