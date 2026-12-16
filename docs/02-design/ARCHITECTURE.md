# Architecture

How the workspace is put together, how a design decision reaches a screen, and which rules keep the pieces honest.

## Workspace layout

```text
stickearn-design-system/
├── apps/
│   ├── storybook/        @stickearn/storybook   The documentation site: foundations, components, guides
│   └── web/              web                    Playground app: every component on one page, and the shadcn CLI target
├── packages/
│   ├── tokens/           @stickearn/tokens      Design tokens as data and CSS, plus the icon data (no React)
│   └── ui/               @stickearn/ui          The React component library (shadcn/ui on Base UI)
├── docs/                 Documentation, by stage of the life cycle (see docs/README.md)
├── scripts/              Repository checks (see 04-verify/QUALITY-GATES.md)
├── .changeset/           Changesets config (release notes and versions)
└── .github/              CI and release workflows, Dependabot, issue and pull request templates, code owners
```

`@stickearn/tokens` and `@stickearn/ui` are the two published packages. The two apps are not published.

## Dependency direction

Each box depends only on the boxes it points to. Nothing in `packages/` depends on anything in `apps/`.

```mermaid
flowchart LR
    TOK["@stickearn/tokens<br/>tokens.json, theme.css, brands, icon data"]:::design
    UI["@stickearn/ui<br/>components, Icon, globals.css"]:::code
    WEB["apps/web<br/>playground and shadcn CLI target"]:::app
    SB["apps/storybook<br/>documentation site"]:::docs

    UI --> TOK
    WEB --> UI
    SB --> UI
    SB -. "reads tokens.json and theme.css<br/>for the Foundations pages" .-> TOK
    SB -. "@playground alias<br/>long composed examples" .-> WEB

    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef app fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef docs fill:#ccfbf1,stroke:#0f766e,color:#042f2e
```

- `tokens` knows nothing about React. Any app, remote or tool can import `@stickearn/tokens/theme.css`.
- `ui` depends on `tokens` and on nothing in `apps/`.
- `apps/storybook` imports the long, composed examples from `apps/web/src` through the `@playground` alias, so there is one copy of each example. This is why the playground must not be deleted.

## The three layers

The system has three layers. Each layer only knows the one below it.

```mermaid
flowchart TB
    subgraph L1["Layer 1: brand files, one per product"]
        direction LR
        B1["Playlog<br/>packages/tokens/brands/playlog"]:::design
        B2["Test brand, a demo<br/>packages/tokens/brands/test"]:::demo
        B3["Next product<br/>adds one folder"]:::future
    end
    L2["Layer 2: semantic tokens, fixed names<br/>--primary  --background  --border  --ring  --radius<br/>and the ink, surface, success, warning and danger families"]:::token
    L3["Layer 3: components, token names only<br/>Button, Dialog, Table, charts, AI elements"]:::code
    O1["npm packages<br/>apps and remotes"]:::out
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

| Layer | What it holds | Who changes it |
|---|---|---|
| **Brand file** (one per product) | Palette, font family, radius, density (spacing scale), and the value of each token in light and dark mode | The product team. System owners review it |
| **Semantic tokens** | The fixed names: `--primary`, `--background`, `--border`, `--ring`, `--radius`, and the `ink`, `surface`, `success`, `warning`, `danger` families | System owners only. Renaming one breaks every product |
| **Components** | Button, Dialog, Table, charts, AI elements. They use token names only | System owners |

A brand gives values to the token names. Components only use the names, never raw colours. So the same component looks right in every brand.

**Add a new product:** copy the Playlog brand folder, set the new colours, font, radius and density, run `pnpm check:brands` (it fails on a missing token or on contrast below WCAG AA), and look at every component in Storybook with the new brand. No component code changes. The steps are in [BRANDS](BRANDS.md#add-a-brand).

**Where we are.** Playlog is the only product brand. It lives in `packages/tokens/brands/playlog/brand.css`. The shared names, constants and Tailwind mapping are in `theme.css`. Playlog is also the default brand when no `data-brand` is set. The brand contract and `pnpm check:brands` exist ([BRANDS](BRANDS.md)). A test brand (`brands/test`, a demo, never published) and a Storybook brand switch prove the mechanism ([Phase 1](../01-plan/ROADMAP.md#phase-1-multi-brand)).

**Density.** A brand sets `--ds-spacing`. Spacing, control heights and icon sizes scale with it. Type sizes do not: there is one shared type scale. This was measured in Phase 1.

## Who uses what

| Person | What they use |
|---|---|
| Engineer (microfrontend or new app) | The npm packages `@stickearn/ui` and `@stickearn/tokens` ([CONSUMING](../07-adopt/CONSUMING.md)) |
| Designer | Storybook |
| PO or PM | Storybook, and their own agent ([PROTOTYPING](../07-adopt/PROTOTYPING.md)) |
| Agent | [AGENT-RULES](../07-adopt/agents/AGENT-RULES.md) and the [starter](../07-adopt/agents/starter/README.md). A machine-readable component catalog is planned ([Phase 3](../01-plan/PHASE-3.md)) |

## From design to a screen

```mermaid
flowchart LR
    F["Figma variables<br/>design team, the design reference"]:::design
    J["tokens.json<br/>values as data"]:::token
    BR["brands/playlog/brand.css<br/>light and .dark values"]:::design
    TH["theme.css<br/>constants and @theme inline"]:::token
    UI["packages/ui<br/>components use semantic tokens only"]:::code
    SB["Storybook<br/>renders the real components"]:::docs
    PK["npm packages"]:::release

    F -. "names mirror the CSS variable names<br/>no sync with this repository" .-> J
    J --> BR
    J --> TH
    BR --> UI
    TH --> UI
    UI --> SB
    UI --> PK
    J -. "Foundations pages read it" .-> SB

    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef token fill:#ccfbf1,stroke:#0f766e,color:#042f2e
    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef docs fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
```

1. **The design team's Figma variables** are the design reference. Their names mirror the CSS variable names. This repository does not sync with Figma.
2. **`packages/tokens/tokens.json`** holds the same values as data. **`brands/playlog/brand.css`** holds the brand values as CSS variables (light and `.dark`). **`theme.css`** holds the shared constants and the Tailwind `@theme inline` block.
3. **`packages/ui`** components use semantic tokens only (`bg-primary`, `text-muted-foreground`). The brand look lives in the variables, not in component code.
4. **Storybook** renders the real components and reads `tokens.json` and `theme.css` for the Foundations pages, so those pages cannot drift from the code.

Code is the source of truth for token values and names.

## Tokens

| File | Role |
|---|---|
| `packages/tokens/tokens.json` | Values as data (palette, light and dark colours, type, radius, spacing, motion, shadows, `figmaOnly`) |
| `packages/tokens/brand-contract.json` | What a brand must set, and the colour pairs that need contrast. Details: [BRANDS](BRANDS.md) |
| `packages/tokens/token-classification.json` | The class of every token: palette, semantic colour, axis, constant, derived or Playlog-only |
| `packages/tokens/theme.css` | The shared part: constants, `@theme inline`, base rules. Same for every brand |
| `packages/tokens/brands/playlog/brand.css` | The Playlog brand: palette, colours, font, radius, density, font faces. `packages/ui/src/styles/globals.css` imports it with `theme.css` |
| `packages/tokens/icons/*` | Icon path data, generated from the design system |

Rules (the full version is in [BRAND](brand/BRAND.md)):

- shadcn variable names stay as they are. Playlog values are assigned to them. shadcn's `--accent` is the hover fill, not Playlog Green (that is `--ds-brand-accent`).
- Shared tokens with no shadcn equivalent are prefixed `--ds-` and exposed to Tailwind without the prefix (`bg-surface-brand`).
- Dark mode is the `.dark` class on `<html>`.
- Adding a token: add it to `tokens.json`, set the value in the brand file (or in `theme.css` for a constant), expose it in `@theme inline`, give it a class, and note it in [BRAND](brand/BRAND.md).

## Components

- `packages/ui/src/components/*.tsx` are shadcn components copied into the repo and restyled. We own them. The public API (prop and variant names) stays stable and matches the Figma component properties.
- Behaviour comes from **Base UI** (`@base-ui/react`). Do not mix in Radix or React Aria.
- Variants use `cva`. Class merging uses the brand-aware `cn` in `lib/utils.ts`, which knows the brand type scale (`text-label`, `text-body-sm`).
- Brand-specific edits carry a `Playlog:` comment so they can be re-applied after a shadcn update.
- Icons come from `Icon` only (`src/icons/icon.tsx`). ESLint blocks Remix icon imports.

## Quality gates and protection of `main`

The checks, what each one enforces and what they do not cover: [QUALITY-GATES](../04-verify/QUALITY-GATES.md).

The release workflow (`.github/workflows/release.yml`) is separate. It runs on `main` only and publishes through npm trusted publishing, with no npm token stored in GitHub ([RELEASING](../05-release/RELEASING.md)). `main` is protected by a branch ruleset. Setup: [REPOSITORY-SETUP](../06-operate/REPOSITORY-SETUP.md).
