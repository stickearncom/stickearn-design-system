# Decisions

The choices made so far, why, and what they cost. Newest information wins. If you change one, edit this file in the same pull request.

| # | Decision | Date |
|---|---|---|
| 1 | React 19, shadcn/ui on Base UI, Tailwind v4 | 2026-12 |
| 2 | Frontend only: no Figma sync, no Code Connect | 2026-12 |
| 3 | Scope `@stickearn`. Playlog is a brand | 2026-12-14 |
| 4 | One brand file per product. Brands differ in colour, font, radius and density | 2026-12-14 |
| 5 | Publish to public npm. The source repository stays private | 2026-12-14 |
| 6 | Versioning with Changesets. `ui` and `tokens` share one version | 2026-12-14 |
| 7 | Prototypes: Claude Code uses A, browser tools try B, fallback C | 2026-12-14 |
| 8 | Storybook on Cloudflare Pages behind Cloudflare Access | 2026-12-14 |
| 9 | This repository lives on GitHub. CI is GitHub Actions | 2026-12-14 |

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

## 5. Public npm, private repository

**Decision:** publish the built packages to public npm under `@stickearn`. Anyone can read the compiled UI code. The team accepted this.

**Why:** it is the easiest option. Consumers need no token and no `.npmrc` change. CI, developer laptops and agents install the same way. It costs nothing and has no storage cap to watch. It also makes option B (CDN loading for browser artifacts) possible.

**Costs:**

- The UI code, token names and the Playlog colours and fonts are visible. Colours and fonts are already public on the website.
- No secrets, API URLs, internal names or business logic may ever enter the packages. See [SECURITY.md](../SECURITY.md).
- A brand that must stay secret before launch is kept in that product's own repository, not in the public package.
- npm provenance only works when the GitHub repository is public, so it stays off.
- The licence is "all rights reserved" for now (`LICENSE`, `"license": "UNLICENSED"`). Change it on purpose if you want others to reuse the code.

**If a private package is needed later:** npm Teams (paid), or Bitbucket Packages (the group is on a Bitbucket Standard plan, which must be billed monthly for Packages to work).

## 6. Changesets, one shared version

Every pull request that changes a published package adds a changeset file. A bot opens a "Version Packages" pull request. Merging it publishes. `@stickearn/ui` and `@stickearn/tokens` move together, so a consumer never has to match two numbers. Details: [RELEASING.md](RELEASING.md).

## 7. How POs and PMs prototype

| Tool | Option |
|---|---|
| Claude Code | **A**: catalog and starter template, installs the real packages |
| Claude and ChatGPT in the browser | **B** after a one-day test: load the package from a CDN |
| Any tool that fails the test for B | **C**: look-alike recipes (inline CSS variables and HTML patterns) |

Option B is on only if the test passes. Details and the test: [PROTOTYPING.md](PROTOTYPING.md).

## 8. Storybook hosting

Cloudflare Pages (free: 500 builds a month, 20,000 files, 25 MiB per file) behind Cloudflare Access (free under 50 users). The current static build is about 400 files and 13 MB, with the largest file under 1 MB. Netlify is not used: password protection needs a paid plan.

## 9. GitHub and GitHub Actions

This repository lives on GitHub, with CI in GitHub Actions. The group's product code stays on Bitbucket. The two do not need to talk to each other: consumers install from npm.

## 10. Neutral token prefix `--ds-`

Shared tokens (including constants such as `--ds-duration-fast` and `--ds-border-width`) use `--ds-`. shadcn names and Tailwind class names did not change. `--pl-` stays only for the Playlog palette and Playlog-only tokens. The stale `tokens.css` was deleted: `theme.css` is the one CSS file. Brand values (palette, colours, font, radius, density) and Playlog-only tokens live in `packages/tokens/brands/playlog/brand.css`. `theme.css` keeps only the shared part. Playlog is the default brand when no `data-brand` is set; a brand is scoped with `[data-brand="<name>"]`. The contract and contrast rules: [BRANDS.md](BRANDS.md). Reason: do it at `0.x`, when a rename breaks no one. Details: [TOKEN-CLASSIFICATION.md](TOKEN-CLASSIFICATION.md).

## 11. Density means spacing, not type

A brand changes density with `--ds-spacing`. Everything built from Tailwind spacing scales with it: control heights, padding, gaps, icon sizes. Type sizes and line heights stay shared, so one type scale covers all brands. A brand that needs smaller text needs a new decision. Proof: [ROADMAP.md](ROADMAP.md#phase-1-multi-brand).

## Open questions

- **Licence.** Keep "all rights reserved", or pick an open licence?

- **CODEOWNERS team.** Who owns tokens and the public API?
- **Option B.** Do the POs' browser tools allow loading from a CDN? Decided by the Phase 3 test.
