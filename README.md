# Stickearn Design System

[![CI](https://github.com/stickearncom/stickearn-design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/stickearncom/stickearn-design-system/actions/workflows/ci.yml)
[![npm: @stickearn/ui](https://img.shields.io/npm/v/@stickearn/ui?label=%40stickearn%2Fui)](https://www.npmjs.com/package/@stickearn/ui)
[![npm: @stickearn/tokens](https://img.shields.io/npm/v/@stickearn/tokens?label=%40stickearn%2Ftokens)](https://www.npmjs.com/package/@stickearn/tokens)

The React design system for Stickearn product UI. It has brand tokens, a component library built on [shadcn/ui](https://ui.shadcn.com) and [Base UI](https://base-ui.com), and a Storybook that documents all of it. **Playlog is the first brand.** Other Stickearn products add their own brand file and reuse the same components.

**[Open Storybook](https://stickearn-storybook.pages.dev)** · [Documentation](docs/README.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## At a glance

| | |
|---|---|
| **Packages** | [`@stickearn/ui`](https://www.npmjs.com/package/@stickearn/ui) and [`@stickearn/tokens`](https://www.npmjs.com/package/@stickearn/tokens), on public npm. Both share one version number |
| **Stack** | React 19, TypeScript, Tailwind CSS v4, Base UI, Vite 8, Storybook 11, pnpm 11, Turborepo |
| **Brand** | Playlog: Dark Blue and Green, Reddit Sans, square-cut radius (2, 4 and 8 px), light and dark mode |
| **Rules** | Tokens only, `Icon` only, Base UI only, a story for every component, enforced by CI where a script can check it |
| **Releases** | Changesets and npm trusted publishing with provenance. A reviewer approves every publish |

## Quick start

### Use the packages in an app

```bash
pnpm add @stickearn/ui @stickearn/tokens
```

```css
/* app entry stylesheet */
@import "@stickearn/ui/globals.css";
```

```tsx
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

Setup for an app, for a Module Federation remote, and for taking only the tokens: [CONSUMING](docs/07-adopt/CONSUMING.md).

### Work on the library

Requirements: Node 20.19 or newer (CI uses 22, see `.nvmrc`) and pnpm 11 (`corepack enable` picks the version from `package.json`).

```bash
pnpm install
pnpm storybook          # documentation site: http://localhost:6006
pnpm --filter web dev   # playground app: http://localhost:5173
```

Then read [CONTRIBUTING](CONTRIBUTING.md).

## Architecture

Each layer only knows the layer below it. A brand gives values to token names, and components use only the names. So a new product means a new brand file, not new components.

```mermaid
flowchart TB
    subgraph L1["Brand files, one per product"]
        direction LR
        B1["Playlog"]:::design
        B2["Test brand, a demo"]:::demo
        B3["Next product"]:::future
    end
    L2["Semantic tokens with fixed names<br/>--primary  --background  --border  --ring  --radius"]:::token
    L3["Components that use token names only<br/>Button, Dialog, Table, charts, AI elements"]:::code
    O1["npm packages<br/>apps and microfrontends"]:::out
    O2["Storybook<br/>people look"]:::out
    O3["Agent rules and starter<br/>agents read"]:::out

    B1 --> L2
    B2 --> L2
    B3 -.-> L2
    L2 --> L3
    L3 --> O1
    L3 --> O2
    L3 --> O3

    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef demo fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef future fill:#f8fafc,stroke:#64748b,color:#334155,stroke-dasharray:4 3
    classDef token fill:#ccfbf1,stroke:#0f766e,color:#042f2e
    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef out fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
```

More: [ARCHITECTURE](docs/02-design/ARCHITECTURE.md).

## Repository layout

```text
apps/
  storybook/     @stickearn/storybook   Documentation site (Storybook 11)
  web/           web                    Playground: all components on one page, and the shadcn CLI target
packages/
  tokens/        @stickearn/tokens      tokens.json, theme.css, brand files, icon data
  ui/            @stickearn/ui          Components, AI elements, the Icon component, globals.css
docs/                                   Documentation by stage of the life cycle (see below)
scripts/                                Repository checks run by pnpm lint and CI
.changeset/                             Changesets config (releases)
.github/                                CI, release workflow, Dependabot, templates, code owners
```

## Documentation

The docs follow the life of a change. Start at [docs/README.md](docs/README.md).

```mermaid
flowchart LR
    P["01 Plan"]:::plan --> D["02 Design"]:::design --> V["03 Develop"]:::dev --> T["04 Verify"]:::verify --> R["05 Release"]:::release --> O["06 Operate"]:::operate --> A["07 Adopt"]:::adopt

    classDef plan fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef dev fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef verify fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
    classDef operate fill:#fee2e2,stroke:#b91c1c,color:#450a0a
    classDef adopt fill:#ccfbf1,stroke:#0f766e,color:#042f2e
```

| Stage | Read |
|---|---|
| [01 Plan](docs/01-plan/) | [ROADMAP](docs/01-plan/ROADMAP.md), [DECISIONS](docs/01-plan/DECISIONS.md), [PHASE-3](docs/01-plan/PHASE-3.md) |
| [02 Design](docs/02-design/) | [ARCHITECTURE](docs/02-design/ARCHITECTURE.md), [BRANDS](docs/02-design/BRANDS.md), [TOKEN-CLASSIFICATION](docs/02-design/TOKEN-CLASSIFICATION.md), [BRAND](docs/02-design/brand/BRAND.md), [COMPONENT-SPECS](docs/02-design/brand/COMPONENT-SPECS.md) |
| [03 Develop](docs/03-develop/) | [WORKFLOW](docs/03-develop/WORKFLOW.md), [STORYBOOK](docs/03-develop/STORYBOOK.md), [CONTRIBUTING](CONTRIBUTING.md) |
| [04 Verify](docs/04-verify/) | [QUALITY-GATES](docs/04-verify/QUALITY-GATES.md), [PHASE-2](docs/04-verify/PHASE-2.md) |
| [05 Release](docs/05-release/) | [RELEASING](docs/05-release/RELEASING.md) |
| [06 Operate](docs/06-operate/) | [REPOSITORY-SETUP](docs/06-operate/REPOSITORY-SETUP.md) |
| [07 Adopt](docs/07-adopt/) | [CONSUMING](docs/07-adopt/CONSUMING.md), [PROTOTYPING](docs/07-adopt/PROTOTYPING.md), [AGENT-RULES](docs/07-adopt/agents/AGENT-RULES.md) |

Rules for AI coding agents working in this repository: [CLAUDE.md](CLAUDE.md).

## Commands

Run from the repository root.

| Command | What it does |
|---|---|
| `pnpm storybook` | Starts Storybook (port 6006) |
| `pnpm build:storybook` | Builds the static Storybook into `apps/storybook/storybook-static` |
| `pnpm dev` | Starts every app with a `dev` script (Storybook and the playground) |
| `pnpm lint` | Runs every repository check, then ESLint in every package ([QUALITY-GATES](docs/04-verify/QUALITY-GATES.md)) |
| `pnpm typecheck` | `tsc --noEmit` in every package, stories included |
| `pnpm build` | Builds the packages, the playground and the static Storybook |
| `pnpm check:package` | After `pnpm build`: packs both packages and checks what would be published |
| `pnpm check:docs` | Checks every link and anchor in the Markdown files |
| `pnpm check:brands` | Checks every brand against the contract (`--list` shows every contrast pair) |
| `pnpm check:classification` | Fails when a token has no class, or is set in the wrong file |
| `pnpm check:type-tokens` | Checks that `tokens.json` and the stylesheet agree on type tokens |
| `pnpm check:hardcoded` | Fails on hardcoded colours and fixed sizes in components and examples |
| `pnpm check:portals` | Fails when a `Portal` has no `data-slot` |
| `pnpm format` | Prettier (with the Tailwind class sorter) |
| `pnpm changeset` | Adds a changeset for a published package ([RELEASING](docs/05-release/RELEASING.md)) |

## Design rules

- Tokens only. No hardcoded colours, radius, spacing, font sizes or shadows.
- Icons come from `Icon` only. ESLint blocks other icon libraries.
- Base UI only. No Radix or React Aria.
- The public API (prop and variant names) stays stable. A rename is a major version.
- Every component supports keyboard use, a 2 px focus ring with a 2 px offset, a 40% disabled state and dark mode.
- Every new component, variant or state ships with a story.
- No secrets, API URLs, internal names or business logic in this repository. It and the packages are public.

Brand and token rules: [BRAND](docs/02-design/brand/BRAND.md). Sizes, colours and states for each component: [COMPONENT-SPECS](docs/02-design/brand/COMPONENT-SPECS.md).

## Status

| Phase | Goal | Status |
|---|---|---|
| 0. Cleanup | React-only repository, docs, CI, `@stickearn` names | **Done** |
| 1. Multi-brand | A second product reuses every component with only a brand file | **Done** |
| 2. Shippable | Other repositories install the packages from npm | **Done**: published as `0.1.2` |
| 3. Agent-ready | POs and PMs build prototypes with the real components | **In progress**: agent rules and starter built, test with POs open |
| 4. First consumer | A real React microfrontend runs on the package | Planned |

Details: [ROADMAP](docs/01-plan/ROADMAP.md). Choices and why: [DECISIONS](docs/01-plan/DECISIONS.md).

## Limitations

- **One real brand.** Playlog is the only product brand. The test brand is a demo that proves the mechanism and is never published.
- **Density covers spacing, control heights and icon sizes, not type.** Type sizes are shared by all brands ([ROADMAP](docs/01-plan/ROADMAP.md#phase-1-multi-brand)).
- **No automated behaviour or visual tests yet.** The quality gates are lint, types, build and the package check. The Storybook accessibility panel warns but does not fail. Interaction, visual and axe checks are planned for Phase 4.
- **No real consumer yet.** A real Module Federation host, Next.js and React 18 were never tested ([PHASE-2](docs/04-verify/PHASE-2.md#limits-known-not-fixed)).
- **The agent starter is tested in one tool.** It works in the Claude artifact sandbox. ChatGPT and real POs are not tested yet.
- **Some examples are composed in `apps/web`.** Stories import them from there, so do not delete the playground.

## Contributing and security

Read [CONTRIBUTING](CONTRIBUTING.md) first. Report a security problem as described in [SECURITY](SECURITY.md), not in a public issue.

The code is public, but the licence is "all rights reserved" for now: see [LICENSE](LICENSE).
