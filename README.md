# Stickearn Design System

The React design system for Stickearn product UI: brand tokens, a component library (shadcn/ui on Base UI) and a Storybook that documents all of it. **Playlog is the first brand.** Other Stickearn products will add their own brand file and reuse the same components.

- **Stack:** React 19, TypeScript, Tailwind CSS v4, Base UI, Vite 8, Storybook 11, pnpm 11, Turborepo
- **First brand (Playlog):** Dark Blue and Green, Reddit Sans, square-cut radius (2, 4, 8px), light and dark mode
- **Packages:** `@stickearn/ui` and `@stickearn/tokens`. The library build and the package checks exist (Phase 2). They are **not published yet** and still `private`. Apps in this monorepo use the source directly.
- **Status:** Phase 0 done, Phase 1 (multi-brand) next. See [Roadmap](#roadmap).

## Quick start

Requirements: Node 20.19 or newer (CI uses 22, see `.nvmrc`) and pnpm 11 (`corepack enable` picks the version from `package.json`).

```bash
pnpm install
pnpm storybook          # documentation site: http://localhost:6006
pnpm --filter web dev   # playground app: http://localhost:5173
```

## Commands

Run from the repository root.

| Command | What it does |
|---|---|
| `pnpm storybook` | Starts Storybook (port 6006) |
| `pnpm build:storybook` | Builds the static Storybook into `apps/storybook/storybook-static` |
| `pnpm dev` | Starts every app with a `dev` script (Storybook and the playground) |
| `pnpm lint` | Type-token, hardcoded-value, token-classification and brand checks, then ESLint in every package |
| `pnpm typecheck` | `tsc --noEmit` in every package, stories included |
| `pnpm build` | Builds the playground and the static Storybook |
| `pnpm check:type-tokens` | Checks that `tokens.json` and the stylesheet agree on type tokens |
| `pnpm check:hardcoded` | Fails on hardcoded colours and fixed sizes in components and examples |
| `pnpm check:brands` | Checks every brand against the contract: required tokens, scope, WCAG AA contrast (`--list` shows every pair) |
| `pnpm check:classification` | Fails when a token has no class in `token-classification.json`, or is set in the wrong file |
| `pnpm format` | Prettier (with the Tailwind class sorter) |
| `pnpm changeset` | Adds a changeset for a published package ([docs/RELEASING.md](docs/RELEASING.md)) |

## What is in the repository

```
apps/
  storybook/     @stickearn/storybook   Documentation site (Storybook 11)
  web/           web                    Playground: all components on one page; shadcn CLI target
packages/
  tokens/        @stickearn/tokens      tokens.json, token-classification.json, theme.css, brands/playlog/brand.css, icon data
  ui/            @stickearn/ui          Components, AI elements, the Icon component, globals.css
docs/                                   Architecture, roadmap, decisions, guides, brand rules, component specs
scripts/                                check-type-tokens.mjs
.changeset/                             Changesets config (releases)
.github/                                CI, release workflow, Dependabot, issue and PR templates, code owners
```

How the parts depend on each other, and how a design value reaches a screen: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Architecture in one picture

```
   Brand files (one per product)      Playlog now. Others later: colour, font, radius, density
              │
              ▼
   Semantic tokens (fixed names)      --primary  --background  --border  --ring  --radius
              │
              ▼
   Components (use token names only)  Button, Dialog, Table, charts, AI elements
              │
      ┌───────┼──────────────┬───────────────────┐
      ▼       ▼              ▼                   ▼
   npm packages        Storybook          Component catalog
   (apps, remotes)     (people look)      (agents read, Phase 3)
```

Components never use raw colours. They use token names, so they look right in every brand. Adding a product means adding a brand file, not changing components. The brand layer is **not built yet** (Phase 1): today the Playlog values and the shared tokens sit in the same files.

## Roadmap

| Phase | Goal | Status |
|---|---|---|
| 0. Cleanup | React-only repository, docs, CI, `@stickearn` names | **Done** |
| 1. Multi-brand | Split brand values from semantic tokens, brand folder, brand check, test brand | **Done** (Playlog and a test brand) |
| 2. Shippable | Library build, Changesets, publish to public npm, Storybook hosting | **Built, not published** (owner steps left) |
| 3. Agent-ready | Component catalog, starter template, prototype options for POs | Planned |
| 4. First consumer | First React microfrontend runs on the package | Planned |

Details, risks and the "done when" test for each phase: [docs/ROADMAP.md](docs/ROADMAP.md). The choices already made and why: [docs/DECISIONS.md](docs/DECISIONS.md).

## Storybook

Storybook is the documentation. It has:

- **Foundations:** colours (with a computed WCAG contrast table, light and dark), typography, spacing and radius, motion and a searchable icon gallery. They read `tokens.json` and `theme.css`, so they match the code.
- **Components:** a story file per component, with controls and a docs page for the core ones, and every variant, size and state shown.
- **Charts, AI elements and Examples:** the chart set, the chat and agent parts, and larger compositions.
- **Guides:** getting started, consuming the library, contributing, writing stories, architecture, roadmap, decisions, releasing and prototyping.
- A **Theme** switch in the toolbar (light and dark) and an **Accessibility** panel.

More: [docs/STORYBOOK.md](docs/STORYBOOK.md).

## Design tokens

Tokens are CSS variables. Components use semantic names (`bg-primary`, `text-muted-foreground`, `rounded-md`) and never raw values.

| File | Role |
|---|---|
| `packages/tokens/tokens.json` | Values as data |
| `packages/tokens/theme.css` | Shared part: constants, Tailwind `@theme inline` (names, type scale), base rules |
| `packages/tokens/brands/playlog/brand.css` | The Playlog brand: palette, light and `.dark` colours, font, radius, density, font faces |
| `packages/tokens/token-classification.json` | The class of every token (brand value, constant, ...) |
| `packages/tokens/brand-contract.json` | What a brand must set, and the colour pairs that need contrast |

Key rules: shadcn variable names are unchanged; Playlog Green is `--ds-brand-accent` (shadcn's `--accent` is the hover fill); dark mode is the `.dark` class on `<html>`; Reddit Sans is the only UI font for the Playlog brand. Full rules: [docs/brand/BRAND.md](docs/brand/BRAND.md). Sizes, colours and states per component: [docs/brand/COMPONENT-SPECS.md](docs/brand/COMPONENT-SPECS.md).

Shared tokens use the neutral prefix `--ds-` (and the shadcn names). `--pl-` is kept only for the Playlog palette and Playlog-only tokens.

## Using the components

Inside this monorepo:

```tsx
// entry point, once
import "@stickearn/ui/globals.css"

import { Button } from "@stickearn/ui/components/button"
import { Icon } from "@stickearn/ui/icons/icon"

export function Save() {
  return (
    <Button>
      <Icon name="check" data-icon="inline-start" />
      Save changes
    </Button>
  )
}
```

Setup for an app, for a Module Federation remote, and for taking only the tokens: [docs/CONSUMING.md](docs/CONSUMING.md).

## Adding and changing things

- **Add a component:** `pnpm dlx shadcn@latest add <name> -c apps/web` from the root, one at a time. Never pass `--overwrite`. Then restyle with tokens, swap icons for `Icon`, add a story. Steps: [CONTRIBUTING.md](CONTRIBUTING.md).
- **Change a token:** edit `tokens.json` and the brand file (or `theme.css` for a constant) together, give a new token a class in `token-classification.json`, run `pnpm lint`, check the Foundations pages.
- **Add a story:** [docs/STORYBOOK.md](docs/STORYBOOK.md#writing-a-story).
- **Release a change:** add a changeset with `pnpm changeset`. Releases are not active yet: [docs/RELEASING.md](docs/RELEASING.md).

## Quality gates

CI (`.github/workflows/ci.yml`) runs `pnpm lint` (which includes the type-token and hardcoded-value checks), `pnpm typecheck` and `pnpm build` on every pull request, then uploads the static Storybook as an artifact. CI has no secrets and no deploy step. The release workflow (`.github/workflows/release.yml`) is the only workflow with a secret. It runs on `main` only and is switched off until Phase 2.

## Conventions

- Tokens only. No hardcoded colours, radius, spacing, font sizes or shadows. `pnpm check:hardcoded` fails on raw colours and fixed sizes (it does not cover inline style numbers).
- Icons from `Icon` only. ESLint blocks Remix and other icon libraries.
- Base UI only. No Radix or React Aria.
- Public API (prop and variant names) stays stable.
- Every component supports keyboard use, a 2px focus ring with 2px offset, a 40% disabled state and dark mode.
- Every new component, variant or state ships with a story.
- No secrets, API URLs, internal names or business logic in this repository: the built packages will be public.

## Limitations

- **Not published yet.** The packages build and pass a consume test and a legacy Vue test on local tarballs ([docs/PHASE-2.md](docs/PHASE-2.md)). Publishing needs the owner: npm org, token, `RELEASE_ENABLED`. Plan: [docs/CONSUMING.md](docs/CONSUMING.md#distribution) and [docs/RELEASING.md](docs/RELEASING.md).
- **One real brand.** Playlog is the only product brand. The Test brand is a demo that proves the mechanism.
- **Density covers spacing, control heights and icon sizes, not type.** We measured it with the test brand ([docs/ROADMAP.md](docs/ROADMAP.md#phase-1-multi-brand)). Type sizes are shared by all brands.
- **No automated tests yet.** Quality gates are lint, types, build and Storybook. Next: Storybook interaction tests, visual regression and axe checks in CI (the a11y panel is warning-only today). Planned for Phase 4.
- **Fonts are served from `/fonts`.** The host app must serve them at that path.
- **Some examples are composed in `apps/web`.** Stories import them from there, so do not delete the playground.

## More

| | |
|---|---|
| [CONTRIBUTING.md](CONTRIBUTING.md) | Workflow, add a component, PR checklist |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Layout, layers, dependency direction, design to code |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Phases, work and "done when" tests |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Choices made, why, and the open questions |
| [docs/BRANDS.md](docs/BRANDS.md) | The brand contract, contrast rules, how to add a brand |
| [docs/TOKEN-CLASSIFICATION.md](docs/TOKEN-CLASSIFICATION.md) | Brand or shared: the class of every token, and what Phase 1 found |
| [docs/CONSUMING.md](docs/CONSUMING.md) | Use in apps and Module Federation remotes |
| [docs/PHASE-2.md](docs/PHASE-2.md) | Phase 2 status: build, CSS scoping, tests, limits |
| [docs/RELEASING.md](docs/RELEASING.md) | Changesets, versioning, the Phase 2 checklist |
| [docs/REPOSITORY-SETUP.md](docs/REPOSITORY-SETUP.md) | One-time GitHub, npm and Cloudflare setup |
| [docs/PROTOTYPING.md](docs/PROTOTYPING.md) | How POs and PMs prototype with agents |
| [docs/STORYBOOK.md](docs/STORYBOOK.md) | Storybook structure and story rules |
| [docs/brand/BRAND.md](docs/brand/BRAND.md) | Brand rules and token mapping (Playlog) |
| [docs/brand/COMPONENT-SPECS.md](docs/brand/COMPONENT-SPECS.md) | Component specs |
| [CLAUDE.md](CLAUDE.md) | Rules for AI coding agents in this repository |
| [SECURITY.md](SECURITY.md) | How to report a security problem |
